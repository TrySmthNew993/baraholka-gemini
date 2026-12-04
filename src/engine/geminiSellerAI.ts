import { GoogleGenAI } from '@google/genai';
import type {
  BuyerSession,
  ChatMessage,
  Currency,
  GameMode,
  Language,
  MarketplaceItem,
  NegotiationSession,
  OutcomeType,
  SellableItem,
} from '../types/game';
import { UAH_PER_EUR } from '../utils/currency';
import { clampPatience } from './negotiationEngine';
import { getPostSaleQuestionChance } from './sellingEngine';

export type AIProviderId = 'gemini' | 'groq' | 'openrouter' | 'openai' | 'custom';

export interface AIConfig {
  provider: AIProviderId;
  apiKey: string;
  model: string;
  customBaseUrl?: string;
}

const AI_CONFIG_STORAGE = 'baraholka_ai_config_v1';
const LEGACY_GEMINI_KEY_STORAGE = 'baraholka_gemini_api_key_v1';

export const PROVIDER_DEFAULTS: Record<
  AIProviderId,
  { label: string; baseUrl: string; defaultModel: string; keyHint: string; keyUrl: string }
> = {
  gemini: {
    label: 'Google Gemini',
    baseUrl: '',
    defaultModel: 'gemini-4-hydrogen',
    keyHint: 'AIza...',
    keyUrl: 'https://aistudio.google.com/apikey',
  },
  groq: {
    label: 'Groq (Free & Fast)',
    baseUrl: 'https://api.groq.com/openai/v1',
    defaultModel: 'openai/gpt-oss-120b',
    keyHint: 'gsk_...',
    keyUrl: 'https://console.groq.com/keys',
  },
  openrouter: {
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    defaultModel: 'google/gemini-2.5-flash',
    keyHint: 'sk-or-...',
    keyUrl: 'https://openrouter.ai/keys',
  },
  openai: {
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    keyHint: 'sk-...',
    keyUrl: 'https://platform.openai.com/api-keys',
  },
  custom: {
    label: 'Custom OpenAI-API',
    baseUrl: 'http://localhost:11434/v1',
    defaultModel: 'llama3.2',
    keyHint: 'Optional / sk-...',
    keyUrl: '',
  },
};

export function getSavedAIConfig(): AIConfig {
  try {
    const raw = localStorage.getItem(AI_CONFIG_STORAGE);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AIConfig>;
      const provider: AIProviderId =
        parsed.provider && parsed.provider in PROVIDER_DEFAULTS
          ? parsed.provider
          : 'gemini';
      return {
        provider,
        apiKey: parsed.apiKey?.trim() || '',
        model: parsed.model?.trim() || PROVIDER_DEFAULTS[provider].defaultModel,
        customBaseUrl: parsed.customBaseUrl?.trim() || '',
      };
    }
    const legacyKey = localStorage.getItem(LEGACY_GEMINI_KEY_STORAGE)?.trim();
    if (legacyKey) {
      return {
        provider: 'gemini',
        apiKey: legacyKey,
        model: PROVIDER_DEFAULTS.gemini.defaultModel,
      };
    }
  } catch {
    // ignore storage errors
  }
  const envKey = (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_GEMINI_API_KEY;
  return {
    provider: 'gemini',
    apiKey: envKey?.trim() || '',
    model: PROVIDER_DEFAULTS.gemini.defaultModel,
  };
}

export function saveAIConfig(config: AIConfig): void {
  try {
    localStorage.setItem(AI_CONFIG_STORAGE, JSON.stringify(config));
  } catch {
    // ignore
  }
}

export function getSavedGeminiApiKey(): string {
  return getSavedAIConfig().apiKey;
}

export function saveGeminiApiKey(key: string): void {
  const cur = getSavedAIConfig();
  saveAIConfig({ ...cur, apiKey: key.trim() });
}

interface GeminiTurnResult {
  reply: string;
  patienceDelta: number;
  newPriceUah: number;
  outcome: OutcomeType | 'none';
  outcomeTitle?: string;
  outcomeSummary?: string;
  finalPriceUah?: number;
  bonusValueUah?: number;
}

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description: 'Natural in-character marketplace chat message from the seller.',
    },
    patienceDelta: {
      type: 'integer',
      description: 'Change in seller patience from -40 to +25.',
    },
    newPriceUah: {
      type: 'integer',
      description: 'Seller current asking price in UAH (never higher than previous price).',
    },
    outcome: {
      type: 'string',
      enum: [
        'none',
        'deal',
        'steal',
        'bonus',
        'barter',
        'exposed',
        'secret',
        'blocked',
        'snatched',
      ],
      description: 'Set to "none" while negotiation continues, or an ending type when concluded.',
    },
    outcomeTitle: {
      type: 'string',
      description: 'Short punchy title if outcome != none.',
    },
    outcomeSummary: {
      type: 'string',
      description: '1-sentence summary if outcome != none.',
    },
    finalPriceUah: {
      type: 'integer',
      description: 'Final agreed price in UAH if outcome is deal/steal/bonus/barter/secret.',
    },
    bonusValueUah: {
      type: 'integer',
      description: 'Estimated value in UAH of any free gift/bonus included.',
    },
  },
  required: ['reply', 'patienceDelta', 'newPriceUah', 'outcome'],
};

export function buildSellerSystemPrompt(
  item: MarketplaceItem,
  session: NegotiationSession,
  lang: Language,
  currency: Currency
): string {
  const inspectionInfo = session.revealedFinding
    ? `INSPECTION ALREADY RUN BY BUYER:
- Finding: "${session.revealedFinding.title[lang]}" (${session.revealedFinding.detail[lang]})
- Severity: ${session.revealedFinding.severity}`
    : `INSPECTION: Buyer has not run VIN/registry/tech scan yet.`;

  return `You are roleplaying as a real human seller on an online second-hand marketplace (like OLX / AutoRia / Facebook Marketplace).

LISTING DETAILS:
- Title: ${item.title[lang]}
- Category: ${item.category} ${item.itemClass ? `(${item.itemClass})` : ''}
- Condition: ${item.condition}
- Location: ${item.location[lang]}
- Description: ${item.description[lang]}
- Hidden Clue (don't blurt out unless pressed!): ${item.clueHint[lang]}
- Original Listed Price: ${item.priceUah} UAH (~${Math.round(item.priceUah / UAH_PER_EUR)} EUR)
- Current Asking Price: ${session.currentPriceUah} UAH (~${Math.round(session.currentPriceUah / UAH_PER_EUR)} EUR)
- SECRET Rock-Bottom Floor (NEVER reveal directly): ${session.effectiveMinPriceUah} UAH (~${Math.round(session.effectiveMinPriceUah / UAH_PER_EUR)} EUR)
- Steal Threshold: ${item.stealPriceUah} UAH
- Possible Bonus Gift you own: ${item.bonusGiftName ? item.bonusGiftName[lang] : 'small accessory / free shipping'}
- Possible Barter Interest: ${item.barterTargetName ? item.barterTargetName[lang] : 'useful electronics or gear'}

SELLER PERSONA:
- Name: ${item.seller.name[lang]}
- Personality archetype: ${item.seller.personality}
- Current Patience (0-100): ${session.patience} (if it drops <= 0, block the buyer!)
- Current Turn: ${session.turns + 1}

${inspectionInfo}

NEGOTIATION & OUTPUT RULES:
1. Language: Reply in the language the buyer uses (default: ${lang === 'uk' ? 'Ukrainian' : 'English'}). Use vivid, realistic, slightly humorous marketplace slang matching your personality.
2. Currency awareness: The UI displays ${currency} (1 EUR = ${UAH_PER_EUR} UAH). If the buyer writes a price in EUR/€, convert mentally by *${UAH_PER_EUR} to compare against UAH prices, and mention prices in ${currency} in your reply!
3. Pacing: Keep replies concise (1–4 sentences) like real mobile chat messages. Don't fold immediately on turn 1 unless the buyer offers close to full price or hits a brilliant angle.
4. Haggling math:
   - Polite/logical/fast-cash arguments: patienceDelta +3..+12, drop newPriceUah by 3–8% (rarely below SECRET floor unless charmed or caught in a lie).
   - Confronting a real inspection finding/flaw: react defensively then concede 8–18% off newPriceUah. If severity is "scam" and buyer rejects the item, set outcome="exposed".
   - Rude insults or absurdly lowball offers (<55% of floor): patienceDelta -25..-45; if patience <= 0, set outcome="blocked".
   - Creative barter or funny charm: can result in outcome="barter", "bonus" (with bonusValueUah), or even "secret" (symbolic price!).
   - If buyer explicitly agrees to buy at your current price or you accept their offer: set outcome="steal" (if finalPriceUah <= ${item.stealPriceUah}) else "deal".
5. Respond ONLY with valid JSON matching:
{"reply": string, "patienceDelta": integer, "newPriceUah": integer, "outcome": "none"|"deal"|"steal"|"bonus"|"barter"|"exposed"|"secret"|"blocked"|"snatched", "outcomeTitle"?: string, "outcomeSummary"?: string, "finalPriceUah"?: integer, "bonusValueUah"?: integer}`;
}

function nowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function extractJson(raw: string): GeminiTurnResult {
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed) as GeminiTurnResult;
  } catch {
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]) as GeminiTurnResult;
    }
    throw new Error('Model did not return valid JSON');
  }
}

async function callGeminiWithFallback(
  config: AIConfig,
  item: MarketplaceItem,
  session: NegotiationSession,
  userText: string,
  lang: Language,
  currency: Currency
): Promise<{ parsed: GeminiTurnResult; interactionId?: string }> {
  const ai = new GoogleGenAI({ apiKey: config.apiKey });

  let inputText = userText;
  if (!session.geminiInteractionId && session.messages.length > 0) {
    const historySnippet = session.messages
      .slice(-6)
      .map((m) => `${m.sender.toUpperCase()}: ${m.text[lang]}`)
      .join('\n');
    inputText = `Recent chat context:\n${historySnippet}\n\nBUYER'S NEW MESSAGE: ${userText}`;
  }

  const candidateModels = Array.from(
    new Set([
      config.model || 'gemini-4-hydrogen',
      'gemini-3.5-flash-lite',
      'gemini-4-argon',
    ])
  );

  let lastErr: unknown;
  for (const modelName of candidateModels) {
    try {
      const response = await ai.interactions.create({
        model: modelName,
        input: inputText,
        previous_interaction_id:
          modelName === candidateModels[0] ? session.geminiInteractionId : undefined,
        system_instruction: buildSellerSystemPrompt(item, session, lang, currency),
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA,
        },
      });
      const parsed = extractJson(response.output_text || '{}');
      return { parsed, interactionId: response.id };
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      // Retry with next model only on transient capacity/rate/unavailable errors
      if (/503|429|high demand|overloaded|unavailable/i.test(msg)) {
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

async function discoverChatModel(
  baseUrl: string,
  headers: Record<string, string>
): Promise<string | null> {
  try {
    const res = await fetch(`${baseUrl}/models`, { headers });
    if (!res.ok) return null;
    const data = (await res.json()) as { data?: { id: string }[] };
    const ids = (data.data ?? [])
      .map((m) => m.id)
      .filter(
        (id) =>
          !/whisper|tts|guard|embed|moderation|audio|image|vision-preview|safeguard|orpheus/i.test(
            id
          )
      );
    if (ids.length === 0) return null;
    const preferred =
      ids.find((id) => /gpt-oss-120b|llama-4|llama-3\.3-70b|qwen/i.test(id)) ||
      ids.find((id) => /llama|gpt|gemma|deepseek|mistral/i.test(id)) ||
      ids[0];
    return preferred ?? null;
  } catch {
    return null;
  }
}

async function callOpenAICompatible(
  config: AIConfig,
  item: MarketplaceItem,
  session: NegotiationSession,
  userText: string,
  lang: Language,
  currency: Currency
): Promise<GeminiTurnResult> {
  const baseUrl =
    config.provider === 'custom'
      ? (config.customBaseUrl || PROVIDER_DEFAULTS.custom.baseUrl).replace(/\/+$/, '')
      : PROVIDER_DEFAULTS[config.provider].baseUrl;

  let model = config.model || PROVIDER_DEFAULTS[config.provider].defaultModel;

  const historyMessages = session.messages
    .filter((m) => m.sender !== 'system')
    .slice(-10)
    .map((m) => ({
      role: m.sender === 'player' ? ('user' as const) : ('assistant' as const),
      content: m.text[lang],
    }));

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (config.apiKey) {
    headers.Authorization = `Bearer ${config.apiKey}`;
  }
  if (config.provider === 'openrouter') {
    headers['HTTP-Referer'] = window.location.origin;
    headers['X-Title'] = 'Baraholka PRO';
  }

  const sendReq = async (targetModel: string, useJsonFormat: boolean) => {
    const body: Record<string, unknown> = {
      model: targetModel,
      temperature: 0.75,
      messages: [
        {
          role: 'system',
          content: buildSellerSystemPrompt(item, session, lang, currency),
        },
        ...historyMessages,
        { role: 'user', content: userText },
      ],
    };
    if (useJsonFormat) {
      body.response_format = { type: 'json_object' };
    }
    return fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
  };

  let res = await sendReq(model, true);

  // If model_not_found / 404, auto-discover an available chat model and retry
  if (res.status === 404 || res.status === 400) {
    const errText = await res.text().catch(() => '');
    if (/model_not_found|does not exist|not found/i.test(errText)) {
      const discovered = await discoverChatModel(baseUrl, headers);
      if (discovered && discovered !== model) {
        model = discovered;
        saveAIConfig({ ...config, model: discovered });
        res = await sendReq(model, true);
      }
    } else if (/response_format|json_object/i.test(errText)) {
      res = await sendReq(model, false);
    } else {
      throw new Error(`${res.status} ${errText.slice(0, 180) || res.statusText}`);
    }
  }

  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    throw new Error(`${res.status} ${errBody.slice(0, 180) || res.statusText}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content || '{}';
  return extractJson(content);
}

export async function sendFreeTextToAI(
  config: AIConfig,
  item: MarketplaceItem,
  session: NegotiationSession,
  userText: string,
  lang: Language,
  currency: Currency,
  mode: GameMode
): Promise<{ updatedSession: NegotiationSession; sellerReply: ChatMessage }> {
  const playerMsg: ChatMessage = {
    id: makeId('usr-ai'),
    sender: 'player',
    text: { uk: userText, en: userText },
    timestamp: nowTime(),
    isRead: true,
  };

  let parsed: GeminiTurnResult;
  let nextInteractionId = session.geminiInteractionId;

  if (config.provider === 'gemini') {
    const res = await callGeminiWithFallback(
      config,
      item,
      session,
      userText,
      lang,
      currency
    );
    parsed = res.parsed;
    nextInteractionId = res.interactionId ?? nextInteractionId;
  } else {
    parsed = await callOpenAICompatible(
      config,
      item,
      session,
      userText,
      lang,
      currency
    );
  }

  const nextTurns = session.turns + 1;
  const nextStage = Math.min(5, session.stage + 1);
  const newPatience = clampPatience(session.patience + (parsed.patienceDelta ?? 0));
  const boundedPrice = Math.max(
    10,
    Math.min(
      session.currentPriceUah,
      Math.round(parsed.newPriceUah || session.currentPriceUah)
    )
  );

  const sellerReply: ChatMessage = {
    id: makeId('sel-ai'),
    sender: 'seller',
    text: { uk: parsed.reply, en: parsed.reply },
    timestamp: nowTime(),
  };

  let outcomeType: OutcomeType | undefined =
    parsed.outcome && parsed.outcome !== 'none' ? parsed.outcome : undefined;

  if (!outcomeType && newPatience <= 0) {
    outcomeType = 'blocked';
  }

  let finishedOutcome: NegotiationSession['outcome'] | undefined;
  if (outcomeType) {
    const finalPrice =
      outcomeType === 'blocked' ||
      outcomeType === 'snatched' ||
      outcomeType === 'exposed'
        ? 0
        : Math.max(0, Math.round(parsed.finalPriceUah ?? boundedPrice));

    const bonusVal = Math.max(0, Math.round(parsed.bonusValueUah ?? 0));
    const savedUah =
      outcomeType === 'exposed'
        ? Math.round(item.priceUah * 0.35)
        : outcomeType === 'blocked' || outcomeType === 'snatched'
        ? 0
        : Math.max(0, item.priceUah - finalPrice) + bonusVal;

    const discountPct =
      outcomeType === 'blocked' ||
      outcomeType === 'snatched' ||
      outcomeType === 'exposed'
        ? 0
        : Math.max(
            0,
            Math.round(((item.priceUah - finalPrice) / item.priceUah) * 100)
          );

    const commissionEarnedUah =
      mode === 'career'
        ? outcomeType === 'blocked' || outcomeType === 'snatched'
          ? 0
          : outcomeType === 'exposed'
          ? Math.max(500, Math.round(item.priceUah * 0.12))
          : outcomeType === 'steal' || outcomeType === 'secret'
          ? Math.round(savedUah * 1.15)
          : savedUah
        : 0;

    const fallbackTitle = parsed.outcomeTitle || outcomeType.toUpperCase();
    const fallbackSummary = parsed.outcomeSummary || parsed.reply;

    finishedOutcome = {
      type: outcomeType,
      title: { uk: fallbackTitle, en: fallbackTitle },
      summary: { uk: fallbackSummary, en: fallbackSummary },
      finalPriceUah: finalPrice,
      savedUah,
      discountPct,
      commissionEarnedUah,
      completedAt: Date.now(),
    };
  }

  const updatedSession: NegotiationSession = {
    ...session,
    geminiInteractionId: nextInteractionId,
    turns: nextTurns,
    stage: nextStage,
    patience: newPatience,
    currentPriceUah: boundedPrice,
    messages: [...session.messages, playerMsg],
    status: finishedOutcome ? 'finished' : 'active',
    outcome: finishedOutcome,
    updatedAt: Date.now(),
  };

  return { updatedSession, sellerReply };
}

interface BuyerAITurnResult {
  reply: string;
  moodDelta: number;
  newOfferUah: number;
  outcome: 'none' | 'sold' | 'walked' | 'busted';
}

const BUYER_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string' },
    moodDelta: { type: 'integer' },
    newOfferUah: { type: 'integer' },
    outcome: { type: 'string', enum: ['none', 'sold', 'walked', 'busted'] },
  },
  required: ['reply', 'moodDelta', 'newOfferUah', 'outcome'],
};

function buildBuyerSystemPrompt(
  bs: BuyerSession,
  item: SellableItem,
  lang: Language,
  currency: Currency
): string {
  const flawNote =
    item.legality === 'gray_sketchy' && !bs.honestListing
      ? `SECRET FLAW THE SELLER IS HIDING: "${item.hiddenFlaw?.[lang]}". If you are a detective/flipper or the seller slips up / sounds shady, you can suspect or bust them (outcome="busted")!`
      : item.legality === 'gray_sketchy' && bs.honestListing
      ? `Seller honestly disclosed: "${item.hiddenFlaw?.[lang]}".`
      : 'Item is legitimate.';

  return `You are roleplaying as a real BUYER messaging a seller on an online second-hand marketplace.

LISTING YOU WANT TO BUY:
- Item: ${bs.title[lang]}
${item.category ? `- Category: ${item.category}` : ''}
${item.condition ? `- Condition: ${item.condition}` : ''}
${item.location ? `- Location: ${item.location[lang]}` : ''}
${item.description ? `- Seller's Description: ${item.description[lang]}` : ''}
- Seller's Asking Price: ${bs.askingPriceUah} UAH (~${Math.round(bs.askingPriceUah / UAH_PER_EUR)} EUR)
- Your Current Offer: ${bs.buyerOfferUah} UAH (~${Math.round(bs.buyerOfferUah / UAH_PER_EUR)} EUR)
- ${flawNote}

YOUR BUYER PERSONA:
- Name: ${bs.buyerName[lang]}
- Archetype: ${bs.buyerType} (flipper = wants cheap deal fast; detective = asks tough inspection questions; student = polite & tight budget; whale = ready to pay near asking if legit; aggressive = pushy & impatient)
- Current Mood (0-100): ${bs.buyerMood}

RULES:
1. Reply in the seller's language (default: ${lang === 'uk' ? 'Ukrainian' : 'English'}), 1–2 short, casual chat sentences.
2. Currency displayed is ${currency} (1 EUR = ${UAH_PER_EUR} UAH).
3. Be an easygoing, fairly trusting everyday buyer: do not overthink or interrogate too hard, and raise newOfferUah quickly when the seller is polite or offers a small discount/bonus. Only set outcome="walked" if the seller is clearly rude or mood <= 10. Almost never set outcome="busted" unless the seller literally confesses to selling a broken/fake scam item right in chat. Set outcome="sold" as soon as you agree on a price!
4. Respond ONLY with valid JSON: {"reply": string, "moodDelta": integer, "newOfferUah": integer, "outcome": "none"|"sold"|"walked"|"busted"}`;
}

export async function sendBuyerFreeTextToAI(
  config: AIConfig,
  bs: BuyerSession,
  item: SellableItem,
  userText: string,
  lang: Language,
  currency: Currency
): Promise<BuyerSession> {
  const playerMsg: ChatMessage = {
    id: makeId('me-ai'),
    sender: 'player',
    text: { uk: userText, en: userText },
    timestamp: nowTime(),
    isRead: true,
  };

  let parsed: BuyerAITurnResult;

  if (config.provider === 'gemini') {
    const ai = new GoogleGenAI({ apiKey: config.apiKey });
    const historySnippet = bs.messages
      .slice(-8)
      .map((m) => `${m.sender === 'player' ? 'SELLER' : 'BUYER'}: ${m.text[lang]}`)
      .join('\n');
    const promptInput = `Recent chat:\n${historySnippet}\n\nSELLER'S NEW MESSAGE: ${userText}`;

    const candidates = Array.from(
      new Set([config.model || 'gemini-4-hydrogen', 'gemini-3.5-flash-lite', 'gemini-4-argon'])
    );
    let lastErr: unknown;
    let result: BuyerAITurnResult | null = null;
    for (const modelName of candidates) {
      try {
        const res = await ai.interactions.create({
          model: modelName,
          input: promptInput,
          system_instruction: buildBuyerSystemPrompt(bs, item, lang, currency),
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: BUYER_SCHEMA,
          },
        });
        result = JSON.parse((res.output_text || '{}').trim()) as BuyerAITurnResult;
        break;
      } catch (err) {
        lastErr = err;
        const msg = err instanceof Error ? err.message : String(err);
        if (/503|429|high demand|overloaded|unavailable/i.test(msg)) continue;
        throw err;
      }
    }
    if (!result) throw lastErr;
    parsed = result;
  } else {
    const baseUrl =
      config.provider === 'custom'
        ? (config.customBaseUrl || PROVIDER_DEFAULTS.custom.baseUrl).replace(/\/+$/, '')
        : PROVIDER_DEFAULTS[config.provider].baseUrl;
    let model = config.model || PROVIDER_DEFAULTS[config.provider].defaultModel;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (config.apiKey) headers.Authorization = `Bearer ${config.apiKey}`;
    if (config.provider === 'openrouter') {
      headers['HTTP-Referer'] = window.location.origin;
      headers['X-Title'] = 'Baraholka PRO';
    }

    const historyMessages = bs.messages
      .filter((m) => m.sender !== 'system')
      .slice(-10)
      .map((m) => ({
        role: m.sender === 'player' ? ('user' as const) : ('assistant' as const),
        content: m.text[lang],
      }));

    const sendReq = (mName: string, useJson: boolean) =>
      fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: mName,
          temperature: 0.75,
          ...(useJson ? { response_format: { type: 'json_object' } } : {}),
          messages: [
            { role: 'system', content: buildBuyerSystemPrompt(bs, item, lang, currency) },
            ...historyMessages,
            { role: 'user', content: userText },
          ],
        }),
      });

    let res = await sendReq(model, true);
    if (res.status === 404 || res.status === 400) {
      const errText = await res.text().catch(() => '');
      if (/model_not_found|does not exist|not found/i.test(errText)) {
        const discovered = await discoverChatModel(baseUrl, headers);
        if (discovered) {
          model = discovered;
          saveAIConfig({ ...config, model: discovered });
          res = await sendReq(model, true);
        }
      } else if (/response_format|json_object/i.test(errText)) {
        res = await sendReq(model, false);
      }
    }
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`${res.status} ${errBody.slice(0, 160) || res.statusText}`);
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const raw = data.choices?.[0]?.message?.content || '{}';
    const match = raw.match(/\{[\s\S]*\}/);
    parsed = JSON.parse(match ? match[0] : raw) as BuyerAITurnResult;
  }

  const nextMood = clampPatience(bs.buyerMood + (parsed.moodDelta ?? 0));
  const nextOffer = Math.max(
    10,
    Math.min(
      Math.round(bs.askingPriceUah * 1.15),
      Math.round(parsed.newOfferUah || bs.buyerOfferUah)
    )
  );

  const buyerMsg: ChatMessage = {
    id: makeId('buy-ai'),
    sender: 'seller',
    text: { uk: parsed.reply, en: parsed.reply },
    timestamp: nowTime(),
  };

  let status: BuyerSession['status'] =
    parsed.outcome && parsed.outcome !== 'none' ? parsed.outcome : 'active';
  if (status === 'active' && nextMood <= 0) status = 'walked';

  const profitUah =
    status === 'sold'
      ? nextOffer - bs.costUah
      : status === 'busted'
      ? -Math.round(bs.costUah * 0.15)
      : undefined;

  const nextMessages: ChatMessage[] = [...bs.messages, playerMsg, buyerMsg];
  let postSaleState: BuyerSession['postSaleState'] = 'none';

  if (
    status === 'sold' &&
    item.legality === 'gray_sketchy' &&
    !bs.honestListing &&
    Math.random() < getPostSaleQuestionChance() / 100
  ) {
    postSaleState = 'questioning';
    const flawUk = bs.hiddenFlaw?.uk ?? item.hiddenFlaw?.uk ?? 'прихований нюанс';
    const flawEn = bs.hiddenFlaw?.en ?? item.hiddenFlaw?.en ?? 'hidden issue';
    nextMessages.push(
      {
        id: makeId('sys-later-ai'),
        sender: 'system',
        text: {
          uk: '⏰ Через 2 години після покупки…',
          en: '⏰ 2 hours after the purchase…',
        },
        timestamp: nowTime(),
      },
      {
        id: makeId('buy-later-ai'),
        sender: 'seller',
        text: {
          uk: `Слухай, я вже вдома все детально перевірив — тут вилізла проблема (${flawUk})! Ти ж казав що все ок, що будемо з цим робити?`,
          en: `Hey, I got home and checked everything closely — there's an issue (${flawEn})! You said it was all good, what are we doing about this?`,
        },
        timestamp: nowTime(),
      }
    );
  }

  return {
    ...bs,
    turns: bs.turns + 1,
    buyerMood: nextMood,
    buyerOfferUah: nextOffer,
    messages: nextMessages,
    status,
    postSaleState,
    profitUah,
    updatedAt: Date.now(),
  };
}
