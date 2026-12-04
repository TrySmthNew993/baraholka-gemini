import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeDollarSign,
  Briefcase,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  KeyRound,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import type {
  ChoiceTone,
  Currency,
  DialogueChoice,
  GameMode,
  Language,
  MarketplaceItem,
  NegotiationSession,
} from '../types/game';
import { UI, t } from '../i18n/translations';
import {
  currencyToUah,
  formatPrice,
  getOfferStep,
  uahToCurrency,
} from '../utils/currency';
import {
  applyCustomOffer,
  applyDialogueChoice,
  applyDynamicAction,
  buyAtCurrentPrice,
  runInspectionOnSession,
} from '../engine/negotiationEngine';
import {
  buildDynamicChoices,
  getInspectionType,
} from '../engine/proceduralEngine';
import {
  type AIConfig,
  type AIProviderId,
  getSavedAIConfig,
  PROVIDER_DEFAULTS,
  saveAIConfig,
  sendFreeTextToAI,
} from '../engine/geminiSellerAI';
import { InspectionCard } from './InspectionCard';

interface ChatScreenProps {
  item: MarketplaceItem;
  session: NegotiationSession;
  lang: Language;
  currency: Currency;
  mode: GameMode;
  onBack: () => void;
  onUpdateSession: (session: NegotiationSession) => void;
  onReplay: () => void;
  onBrowseMore: () => void;
}

const TONE_STYLES: Record<ChoiceTone, { icon: string; badge: string }> = {
  polite: { icon: '🤝', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
  detective: { icon: '🕵️', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  bold: { icon: '🔥', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
  funny: { icon: '😂', badge: 'bg-violet-50 text-violet-700 border-violet-200' },
  barter: { icon: '🔄', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  fast: { icon: '⚡', badge: 'bg-teal-50 text-teal-800 border-teal-200' },
  walkaway: { icon: '🚶', badge: 'bg-slate-100 text-slate-700 border-slate-200' },
  accept: { icon: '✅', badge: 'bg-green-50 text-green-700 border-green-200' },
};

function getMoodInfo(patience: number, lang: Language) {
  if (patience >= 70) {
    return {
      emoji: '😊',
      label: t(UI.chat.moods.great, lang),
      barClass: 'bg-emerald-400',
      pillClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    };
  }
  if (patience >= 45) {
    return {
      emoji: '😐',
      label: t(UI.chat.moods.ok, lang),
      barClass: 'bg-amber-400',
      pillClass: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
    };
  }
  if (patience >= 20) {
    return {
      emoji: '😤',
      label: t(UI.chat.moods.tense, lang),
      barClass: 'bg-orange-500',
      pillClass: 'bg-orange-500/25 text-orange-200 border-orange-400/40',
    };
  }
  return {
    emoji: '🤬',
    label: t(UI.chat.moods.boiling, lang),
    barClass: 'bg-rose-500',
    pillClass: 'bg-rose-500/30 text-rose-200 border-rose-400/50',
  };
}

export function ChatScreen({
  item,
  session,
  lang,
  currency,
  mode,
  onBack,
  onUpdateSession,
  onReplay,
  onBrowseMore,
}: ChatScreenProps) {
  const [isTyping, setIsTyping] = useState(false);
  const [showOfferDrawer, setShowOfferDrawer] = useState(false);
  const [showQuickChips, setShowQuickChips] = useState(false);
  const [freeText, setFreeText] = useState('');
  const [aiConfig, setAiConfig] = useState<AIConfig>(() => getSavedAIConfig());
  const [showKeyPrompt, setShowKeyPrompt] = useState(false);
  const [draftConfig, setDraftConfig] = useState<AIConfig>(() => getSavedAIConfig());
  const [aiError, setAiError] = useState<string | null>(null);

  const [offerDisplayAmount, setOfferDisplayAmount] = useState(() =>
    uahToCurrency(Math.round(session.currentPriceUah * 0.85), currency)
  );

  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const currentNode = item.dialogue[session.currentNodeId];
  const hasScriptedChoices = Boolean(currentNode?.choices && currentNode.choices.length > 0);
  const dynamicChoices = hasScriptedChoices
    ? []
    : buildDynamicChoices(item, session);

  const isFinished = session.status === 'finished';
  const mood = getMoodInfo(session.patience, lang);
  const inspectionType = getInspectionType(item.category);

  const maxOfferDisplay = uahToCurrency(session.currentPriceUah, currency);
  const minOfferDisplay = Math.max(
    1,
    uahToCurrency(Math.round(item.priceUah * 0.45), currency)
  );
  const stepDisplay = getOfferStep(item.priceUah, currency);

  useEffect(() => {
    setOfferDisplayAmount(
      Math.max(
        minOfferDisplay,
        Math.min(
          maxOfferDisplay,
          uahToCurrency(Math.round(session.currentPriceUah * 0.85), currency)
        )
      )
    );
  }, [session.currentPriceUah, currency, minOfferDisplay, maxOfferDisplay]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages.length, isTyping, isFinished]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const commitTurnWithDelay = (
    immediateSession: NegotiationSession,
    sellerReplies: NegotiationSession['messages']
  ) => {
    setShowOfferDrawer(false);
    onUpdateSession({
      ...immediateSession,
      status: 'active',
      outcome: undefined,
    });
    setIsTyping(true);

    const delay = 480 + Math.floor(Math.random() * 380);
    timerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      onUpdateSession({
        ...immediateSession,
        messages: [...immediateSession.messages, ...sellerReplies],
      });
    }, delay);
  };

  const handleSendFreeText = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = freeText.trim();
    if (!text || isTyping || isFinished) return;

    const currentConfig = getSavedAIConfig();
    if (!currentConfig.apiKey && currentConfig.provider !== 'custom') {
      setDraftConfig(currentConfig);
      setShowKeyPrompt(true);
      return;
    }

    setAiError(null);
    setFreeText('');
    setShowOfferDrawer(false);

    const optimisticMsg = {
      id: `usr-opt-${Date.now()}`,
      sender: 'player' as const,
      text: { uk: text, en: text },
      timestamp: new Date().toTimeString().slice(0, 5),
      isRead: true,
    };
    onUpdateSession({
      ...session,
      messages: [...session.messages, optimisticMsg],
    });
    setIsTyping(true);

    try {
      const { updatedSession, sellerReply } = await sendFreeTextToAI(
        currentConfig,
        item,
        session,
        text,
        lang,
        currency,
        mode
      );
      setIsTyping(false);
      onUpdateSession({
        ...updatedSession,
        messages: [...updatedSession.messages, sellerReply],
      });
    } catch (err) {
      setIsTyping(false);
      const msg = err instanceof Error ? err.message : 'AI API error';
      setAiError(
        lang === 'uk'
          ? `Помилка ${PROVIDER_DEFAULTS[currentConfig.provider].label}: ${msg}. Спробуйте інший провайдер (напр. Groq) у налаштуваннях API.`
          : `${PROVIDER_DEFAULTS[currentConfig.provider].label} error: ${msg}. Try switching provider (e.g. Groq) in API settings.`
      );
      onUpdateSession(session);
      setFreeText(text);
    }
  };

  const handleSaveKey = () => {
    const clean: AIConfig = {
      ...draftConfig,
      apiKey: draftConfig.apiKey.trim(),
      model: draftConfig.model.trim() || PROVIDER_DEFAULTS[draftConfig.provider].defaultModel,
      customBaseUrl: draftConfig.customBaseUrl?.trim(),
    };
    saveAIConfig(clean);
    setAiConfig(clean);
    setShowKeyPrompt(false);
    setAiError(null);
  };

  const handleSelectScriptedChoice = (choice: DialogueChoice) => {
    if (isTyping || isFinished) return;
    const { updatedSession, sellerReplies } = applyDialogueChoice(
      item,
      session,
      choice,
      mode
    );
    commitTurnWithDelay(updatedSession, sellerReplies);
  };

  const handleSelectDynamicChoice = (
    choice: ReturnType<typeof buildDynamicChoices>[number]
  ) => {
    if (isTyping || isFinished) return;
    const { updatedSession, sellerReplies } = applyDynamicAction(
      item,
      session,
      { kind: choice.kind, playerMessage: choice.playerMessage },
      mode
    );
    commitTurnWithDelay(updatedSession, sellerReplies);
  };

  const handleRunInspection = () => {
    if (isTyping || isFinished || session.inspectionDone) return;
    onUpdateSession(runInspectionOnSession(item, session));
  };

  const handleSendOffer = () => {
    if (isTyping || isFinished) return;
    const offerUah = currencyToUah(offerDisplayAmount, currency);
    const { updatedSession, sellerReplies } = applyCustomOffer(
      item,
      session,
      offerUah,
      currency,
      mode
    );
    commitTurnWithDelay(updatedSession, sellerReplies);
  };

  const handleQuickBuy = () => {
    if (isTyping || isFinished) return;
    const { updatedSession, sellerReplies } = buyAtCurrentPrice(
      item,
      session,
      mode
    );
    commitTurnWithDelay(updatedSession, sellerReplies);
  };

  const currentDiscountPct = Math.max(
    0,
    Math.round(((item.priceUah - session.currentPriceUah) / item.priceUah) * 100)
  );

  const offerUahPreview = currencyToUah(offerDisplayAmount, currency);
  const offerDiscountPct = Math.max(
    0,
    Math.round(((item.priceUah - offerUahPreview) / item.priceUah) * 100)
  );

  const hasAIReady = Boolean(aiConfig.apiKey || aiConfig.provider === 'custom');

  const statusText = isTyping
    ? t(UI.chat.typing, lang)
    : session.outcome?.type === 'blocked'
    ? t(UI.chat.blockedStatus, lang)
    : isFinished
    ? t(UI.chat.soldStatus, lang)
    : hasAIReady
    ? `${PROVIDER_DEFAULTS[aiConfig.provider].label} · ${t(UI.chat.online, lang)}`
    : t(UI.chat.online, lang);

  return (
    <div className="flex flex-col h-full bg-[#e8edf0]">
      {/* Chat Header */}
      <header className="bg-[#002f34] text-white px-3 py-2.5 flex items-center gap-2.5 shrink-0 shadow-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="p-1.5 -ml-1 rounded-full hover:bg-white/10 active:scale-90 transition cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white font-extrabold text-[13px] shrink-0 ring-2 ring-white/20"
          style={{ backgroundColor: item.seller.avatarColor }}
        >
          {item.seller.initials}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-bold text-[14px] leading-tight truncate">
            {t(item.seller.name, lang)}
          </p>
          <p
            className={`text-[11px] leading-tight mt-0.5 truncate ${
              isTyping
                ? 'text-[#23e5db] font-semibold'
                : session.outcome?.type === 'blocked'
                ? 'text-rose-300'
                : 'text-slate-300'
            }`}
          >
            {statusText}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setDraftConfig(getSavedAIConfig());
            setShowKeyPrompt((v) => !v);
          }}
          title="AI Provider & Key"
          className={`px-2 py-1 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
            hasAIReady
              ? 'bg-[#23e5db]/20 text-[#23e5db] border-[#23e5db]/40'
              : 'bg-amber-400/20 text-amber-200 border-amber-300/40'
          }`}
        >
          <KeyRound className="w-3 h-3" />
          <span>{hasAIReady ? 'AI ON' : 'API Key'}</span>
        </button>

        <div
          className={`px-2 py-1 rounded-lg border text-[10.5px] font-bold flex flex-col items-end shrink-0 ${mood.pillClass}`}
        >
          <span className="flex items-center gap-1 leading-none">
            <span>{mood.emoji}</span>
            <span>{mood.label}</span>
          </span>
          <div className="w-14 h-1 bg-black/30 rounded-full overflow-hidden mt-1">
            <div
              className={`h-full transition-all duration-500 ${mood.barClass}`}
              style={{ width: `${Math.max(4, session.patience)}%` }}
            />
          </div>
        </div>
      </header>

      {/* Inline Multi-Provider AI Setup Prompt */}
      {showKeyPrompt && (
        <div className="bg-slate-900 text-white px-3.5 py-2.5 border-b border-slate-700 animate-pop-in shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11.5px] text-teal-200 font-semibold">
              {lang === 'uk' ? 'Провайдер ШІ:' : 'AI Provider:'}
            </span>
            <select
              value={draftConfig.provider}
              onChange={(e) => {
                const p = e.target.value as AIProviderId;
                setDraftConfig({
                  ...draftConfig,
                  provider: p,
                  model: PROVIDER_DEFAULTS[p].defaultModel,
                });
              }}
              className="bg-slate-800 border border-slate-600 rounded-lg px-2 py-1 text-[11.5px] font-bold text-white outline-none"
            >
              {(Object.keys(PROVIDER_DEFAULTS) as AIProviderId[]).map((p) => (
                <option key={p} value={p}>
                  {PROVIDER_DEFAULTS[p].label}
                </option>
              ))}
            </select>
          </div>

          {draftConfig.provider === 'custom' && (
            <input
              type="text"
              value={draftConfig.customBaseUrl ?? ''}
              onChange={(e) =>
                setDraftConfig({ ...draftConfig, customBaseUrl: e.target.value })
              }
              placeholder="http://localhost:11434/v1"
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-2.5 py-1.5 text-[11.5px] text-white outline-none focus:border-[#23e5db]"
            />
          )}

          <div className="flex gap-1.5">
            <input
              type="text"
              value={draftConfig.model}
              onChange={(e) =>
                setDraftConfig({ ...draftConfig, model: e.target.value })
              }
              placeholder={PROVIDER_DEFAULTS[draftConfig.provider].defaultModel}
              className="w-[42%] bg-slate-800 border border-slate-600 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 outline-none focus:border-[#23e5db]"
            />
            <input
              type="password"
              value={draftConfig.apiKey}
              onChange={(e) =>
                setDraftConfig({ ...draftConfig, apiKey: e.target.value })
              }
              placeholder={PROVIDER_DEFAULTS[draftConfig.provider].keyHint}
              className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-2.5 py-1.5 text-[12px] text-white outline-none focus:border-[#23e5db]"
            />
            <button
              type="button"
              onClick={handleSaveKey}
              className="px-3 py-1.5 rounded-lg bg-[#23e5db] text-[#002f34] font-bold text-[12px] cursor-pointer"
            >
              {lang === 'uk' ? 'Ок' : 'Save'}
            </button>
          </div>

          {PROVIDER_DEFAULTS[draftConfig.provider].keyUrl && (
            <a
              href={PROVIDER_DEFAULTS[draftConfig.provider].keyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-[10.5px] text-slate-400 underline hover:text-white"
            >
              {lang === 'uk' ? 'Отримати ключ: ' : 'Get API key: '}
              {PROVIDER_DEFAULTS[draftConfig.provider].keyUrl.replace('https://', '')}
            </a>
          )}
        </div>
      )}

      {/* Pinned Item Banner */}
      <div className="bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-2.5 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <img
          src={item.image}
          alt={t(item.title, lang)}
          className="w-11 h-11 rounded-lg object-cover shrink-0 bg-slate-200"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-[12px] font-semibold text-slate-800 truncate">
              {t(item.title, lang)}
            </p>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
              {t(UI.chat.stageLabel, lang)} {session.stage}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
            <span className="text-[14px] font-black text-[#002f34]">
              {formatPrice(session.currentPriceUah, currency)}
            </span>
            {currentDiscountPct > 0 && (
              <>
                <span className="text-[11px] text-slate-400 line-through">
                  {formatPrice(item.priceUah, currency)}
                </span>
                <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                  -{currentDiscountPct}%
                </span>
              </>
            )}
          </div>
        </div>

        {!isFinished && (
          <button
            type="button"
            onClick={handleQuickBuy}
            disabled={isTyping}
            className="text-[11px] font-bold bg-teal-50 hover:bg-teal-100 text-[#002f34] border border-teal-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1 shrink-0 active:scale-95 transition cursor-pointer disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{lang === 'uk' ? 'Забрати' : 'Buy'}</span>
          </button>
        )}
      </div>

      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5">
        {session.messages.map((msg) => {
          if (msg.sender === 'system') {
            return (
              <div key={msg.id} className="flex justify-center my-1">
                <span className="bg-slate-300/70 text-slate-700 text-[11px] font-medium px-3 py-1 rounded-xl text-center max-w-[92%]">
                  {t(msg.text, lang)}
                </span>
              </div>
            );
          }

          const isPlayer = msg.sender === 'player';
          return (
            <div
              key={msg.id}
              className={`flex ${isPlayer ? 'justify-end' : 'justify-start'} animate-pop-in`}
            >
              <div
                className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ${
                  isPlayer
                    ? 'bg-[#002f34] text-white rounded-br-sm'
                    : 'bg-white text-slate-800 rounded-bl-sm border border-slate-200/70'
                }`}
              >
                {msg.offerPriceUah && (
                  <div className="mb-1.5 inline-flex items-center gap-1 bg-[#23e5db]/20 text-[#23e5db] text-[11px] font-bold px-2 py-0.5 rounded-md">
                    <BadgeDollarSign className="w-3.5 h-3.5" />
                    <span>
                      {t(UI.chat.yourOffer, lang)}:{' '}
                      {formatPrice(msg.offerPriceUah, currency)}
                    </span>
                  </div>
                )}
                <p className="text-[13.5px] leading-snug whitespace-pre-wrap">
                  {t(msg.text, lang)}
                </p>
                <div
                  className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                    isPlayer ? 'text-teal-200/80' : 'text-slate-400'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {isPlayer && <CheckCheck className="w-3.5 h-3.5 text-[#23e5db]" />}
                </div>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start animate-pop-in">
            <div className="bg-white border border-slate-200/70 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
              <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
              <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
            </div>
          </div>
        )}

        {aiError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 text-[12px] font-semibold px-3 py-2 rounded-xl">
            {aiError}
          </div>
        )}

        {/* Outcome Card */}
        {isFinished && session.outcome && (
          <div className="pt-2 pb-1 animate-pop-in">
            <div
              className={`rounded-2xl p-4 border shadow-sm ${
                session.outcome.type === 'blocked' || session.outcome.type === 'snatched'
                  ? 'bg-rose-50 border-rose-200'
                  : session.outcome.type === 'exposed'
                  ? 'bg-amber-50 border-amber-200'
                  : 'bg-gradient-to-br from-emerald-50 to-teal-50 border-teal-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl leading-none shrink-0 mt-0.5">
                  {UI.outcomes[session.outcome.type].emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 text-slate-700 mb-1">
                    {t(UI.outcomes[session.outcome.type].name, lang)}
                  </span>
                  <h3 className="text-[16px] font-extrabold text-slate-900 leading-tight">
                    {t(session.outcome.title, lang)}
                  </h3>
                  <p className="text-[12.5px] text-slate-600 mt-1 leading-snug">
                    {t(session.outcome.summary, lang)}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-black/5 grid grid-cols-2 gap-2">
                <div className="bg-white/85 rounded-xl px-3 py-2">
                  <p className="text-[10.5px] text-slate-500 font-medium">
                    {t(UI.chat.finalPriceLabel, lang)}
                  </p>
                  <p className="text-[15px] font-black text-[#002f34]">
                    {session.outcome.type === 'blocked' ||
                    session.outcome.type === 'snatched' ||
                    session.outcome.type === 'exposed'
                      ? '—'
                      : formatPrice(session.outcome.finalPriceUah, currency)}
                  </p>
                </div>
                <div className="bg-white/85 rounded-xl px-3 py-2">
                  <p className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1">
                    {mode === 'career' ? (
                      <Briefcase className="w-3 h-3 text-amber-600" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                    )}
                    {mode === 'career'
                      ? t(UI.chat.commissionLabel, lang)
                      : t(UI.chat.savedLabel, lang)}
                  </p>
                  <p className="text-[15px] font-black text-emerald-700">
                    +
                    {formatPrice(
                      mode === 'career'
                        ? session.outcome.commissionEarnedUah ?? 0
                        : session.outcome.savedUah,
                      currency
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={onReplay}
                  className="flex-1 bg-white hover:bg-slate-50 active:scale-[0.98] transition text-slate-800 border border-slate-300 font-bold text-[12px] py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t(UI.chat.replay, lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={onBrowseMore}
                  className="flex-1 bg-[#002f34] hover:bg-[#004148] active:scale-[0.98] transition text-white font-bold text-[12px] py-2.5 px-3 rounded-xl cursor-pointer"
                >
                  {t(UI.chat.nextItem, lang)}
                </button>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Bottom Interactive Input + Inspection + Offer Drawer */}
      {!isFinished && (
        <div className="bg-white border-t border-slate-200 px-3 pt-2.5 pb-3 shrink-0 shadow-[0_-4px_14px_rgba(0,0,0,0.05)] max-h-[55%] overflow-y-auto">
          {showOfferDrawer ? (
            <div className="animate-pop-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12.5px] font-bold text-slate-800">
                  {t(UI.chat.yourOffer, lang)}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[18px] font-black text-[#002f34]">
                    {currency === 'UAH'
                      ? `${offerDisplayAmount.toLocaleString('uk-UA')} ₴`
                      : `€${offerDisplayAmount.toLocaleString('en-US')}`}
                  </span>
                  {offerDiscountPct > 0 && (
                    <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                      -{offerDiscountPct}% {t(UI.chat.discount, lang)}
                    </span>
                  )}
                </div>
              </div>

              <input
                type="range"
                min={minOfferDisplay}
                max={maxOfferDisplay}
                step={stepDisplay}
                value={offerDisplayAmount}
                onChange={(e) => setOfferDisplayAmount(Number(e.target.value))}
                className="w-full accent-[#002f34] h-2 bg-slate-200 rounded-lg cursor-pointer"
              />

              <div className="flex gap-1.5 mt-2 mb-2.5">
                {[8, 15, 22, 30].map((pct) => {
                  const target = Math.max(
                    minOfferDisplay,
                    uahToCurrency(
                      Math.round(session.currentPriceUah * (1 - pct / 100)),
                      currency
                    )
                  );
                  return (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setOfferDisplayAmount(target)}
                      className="flex-1 py-1 text-[11px] font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-95 transition cursor-pointer"
                    >
                      -{pct}%
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowOfferDrawer(false)}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[12.5px] cursor-pointer"
                >
                  {t(UI.chat.cancel, lang)}
                </button>
                <button
                  type="button"
                  onClick={handleSendOffer}
                  disabled={isTyping}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#002f34] hover:bg-[#004148] text-white font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-[#23e5db]" />
                  <span>{t(UI.chat.sendOffer, lang)}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <InspectionCard
                type={inspectionType}
                lang={lang}
                done={session.inspectionDone}
                finding={session.revealedFinding}
                disabled={isTyping}
                onRunInspection={handleRunInspection}
              />

              {/* Free-Text Gemini AI Message Form */}
              <form onSubmit={handleSendFreeText} className="flex items-center gap-1.5 mb-2">
                <input
                  type="text"
                  value={freeText}
                  onChange={(e) => setFreeText(e.target.value)}
                  disabled={isTyping}
                  placeholder={
                    lang === 'uk'
                      ? 'Напишіть продавцю своїми словами...'
                      : 'Write anything to the seller...'
                  }
                  className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2.5 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#002f34] focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={isTyping || !freeText.trim()}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-xl bg-[#002f34] text-[#23e5db] flex items-center justify-center shrink-0 active:scale-95 transition cursor-pointer disabled:opacity-40"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>

              {/* Action Bar: Quick Offer Slider + Toggle Quick Buttons */}
              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => setShowOfferDrawer(true)}
                  className="flex-1 py-2 px-3 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#002f34] font-bold text-[12px] flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45"
                >
                  <BadgeDollarSign className="w-4 h-4 text-teal-700" />
                  <span>{t(UI.chat.makeOffer, lang)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowQuickChips((v) => !v)}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[12px] flex items-center gap-1 cursor-pointer"
                >
                  <span>{lang === 'uk' ? 'Підказки' : 'Quick'}</span>
                  {showQuickChips ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {showQuickChips && (
                <div className="space-y-1.5 mt-2 pt-2 border-t border-slate-100">
                  {hasScriptedChoices
                    ? currentNode?.choices?.map((choice) => {
                        const style = TONE_STYLES[choice.tone];
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            disabled={isTyping}
                            onClick={() => handleSelectScriptedChoice(choice)}
                            className="w-full text-left px-3 py-2 rounded-xl border border-slate-200 hover:border-[#002f34]/40 hover:bg-slate-50 active:scale-[0.99] transition flex items-start gap-2 cursor-pointer disabled:opacity-45"
                          >
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border shrink-0 mt-0.5 ${style.badge}`}
                            >
                              {style.icon} {t(UI.tones[choice.tone], lang)}
                            </span>
                            <span className="text-[12px] font-semibold text-slate-800 leading-snug">
                              {t(choice.label, lang)}
                            </span>
                          </button>
                        );
                      })
                    : dynamicChoices.map((choice) => {
                        const style = TONE_STYLES[choice.tone];
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            disabled={isTyping}
                            onClick={() => handleSelectDynamicChoice(choice)}
                            className="w-full text-left px-3 py-2 rounded-xl border border-slate-200 hover:border-[#002f34]/40 hover:bg-slate-50 active:scale-[0.99] transition flex items-start gap-2 cursor-pointer disabled:opacity-45"
                          >
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border shrink-0 mt-0.5 ${style.badge}`}
                            >
                              {style.icon} {t(UI.tones[choice.tone], lang)}
                            </span>
                            <span className="text-[12px] font-semibold text-slate-800 leading-snug">
                              {t(choice.label, lang)}
                            </span>
                          </button>
                        );
                      })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
