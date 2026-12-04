import { GoogleGenAI } from '@google/genai';
import type {
  ChatMessage,
  Currency,
  GameMode,
  Language,
  MarketplaceItem,
  NegotiationSession,
  OutcomeType,
} from '../types/game';
import { UAH_PER_EUR } from '../utils/currency';
import { clampPatience } from './negotiationEngine';

const GEMINI_KEY_STORAGE = 'baraholka_gemini_api_key_v1';

export function getSavedGeminiApiKey(): string {
  try {
    const local = localStorage.getItem(GEMINI_KEY_STORAGE)?.trim();
    if (local) return local;
  } catch {
    // ignore storage errors
  }
  const envKey = (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_GEMINI_API_KEY;
  return envKey?.trim() || '';
}

export function saveGeminiApiKey(key: string): void {
  try {
    const clean = key.trim();
    if (clean) {
      localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
  } catch {
    // ignore
  }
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
1. Language: Reply in the language the buyer uses (default: ${lang === 'uk' ? 'Ukrainian' : 'English'}). Use vivid, realistic, slightly humorous marketplace slang matching your personality (e.g. reseller = streetwise; grandma = warm/traditional; geek = technical; tired = wants it gone fast; hipster = aesthetic).
2. Currency awareness: The UI displays ${currency} (1 EUR = ${UAH_PER_EUR} UAH). If the buyer writes a price in EUR/€, convert mentally by *${UAH_PER_EUR} to compare against UAH prices, and mention prices in ${currency} in your reply!
3. Pacing: Keep replies concise (1–4 sentences) like real mobile chat messages. Don't fold immediately on turn 1 unless the buyer offers close to full price or hits a brilliant angle.
4. Haggling math:
   - Polite/logical/fast-cash arguments: patienceDelta +3..+12, drop newPriceUah by 3–8% (rarely below SECRET floor unless charmed or caught in a lie).
   - Confronting a real inspection finding/flaw: react defensively then concede 8–18% off newPriceUah. If severity is "scam" and buyer rejects the item, set outcome="exposed".
   - Rude insults or absurdly lowball offers (<55% of floor): patienceDelta -25..-45; if patience <= 0, set outcome="blocked".
   - Creative barter or funny charm: can result in outcome="barter", "bonus" (with bonusValueUah), or even "secret" (symbolic price!).
   - If buyer explicitly agrees to buy at your current price or you accept their offer: set outcome="steal" (if finalPriceUah <= ${item.stealPriceUah}) else "deal".
5. Never break character or mention AI, prompts, or JSON.`;
}

function nowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function sendFreeTextToGemini(
  apiKey: string,
  item: MarketplaceItem,
  session: NegotiationSession,
  userText: string,
  lang: Language,
  currency: Currency,
  mode: GameMode
): Promise<{ updatedSession: NegotiationSession; sellerReply: ChatMessage }> {
  const ai = new GoogleGenAI({ apiKey });

  const playerMsg: ChatMessage = {
    id: makeId('usr-ai'),
    sender: 'player',
    text: { uk: userText, en: userText },
    timestamp: nowTime(),
    isRead: true,
  };

  // Include recent chat context if starting fresh without previous_interaction_id
  let inputText = userText;
  if (!session.geminiInteractionId && session.messages.length > 0) {
    const historySnippet = session.messages
      .slice(-6)
      .map((m) => `${m.sender.toUpperCase()}: ${m.text[lang]}`)
      .join('\n');
    inputText = `Recent chat context:\n${historySnippet}\n\nBUYER'S NEW MESSAGE: ${userText}`;
  }

  const response = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    input: inputText,
    previous_interaction_id: session.geminiInteractionId,
    system_instruction: buildSellerSystemPrompt(item, session, lang, currency),
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: RESPONSE_SCHEMA,
    },
  });

  const rawText = response.output_text || '{}';
  const parsed = JSON.parse(rawText) as GeminiTurnResult;

  const nextTurns = session.turns + 1;
  const nextStage = Math.min(5, session.stage + 1);
  const newPatience = clampPatience(session.patience + (parsed.patienceDelta ?? 0));
  const boundedPrice = Math.max(
    10,
    Math.min(session.currentPriceUah, Math.round(parsed.newPriceUah || session.currentPriceUah))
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
      outcomeType === 'blocked' || outcomeType === 'snatched' || outcomeType === 'exposed'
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
      outcomeType === 'blocked' || outcomeType === 'snatched' || outcomeType === 'exposed'
        ? 0
        : Math.max(0, Math.round(((item.priceUah - finalPrice) / item.priceUah) * 100));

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
    geminiInteractionId: response.id ?? session.geminiInteractionId,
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
