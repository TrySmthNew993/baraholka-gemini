import { useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Globe,
  KeyRound,
  Lock,
  MessageSquareWarning,
  RotateCcw,
  Sparkles,
  Trophy,
  Wallet,
} from 'lucide-react';
import {
  getPostSaleQuestionChance,
  setPostSaleQuestionChance,
} from '../engine/sellingEngine';
import {
  type AIConfig,
  type AIProviderId,
  getSavedAIConfig,
  PROVIDER_DEFAULTS,
  saveAIConfig,
} from '../engine/geminiSellerAI';
import type {
  Currency,
  GameMode,
  ItemTier,
  Language,
  ModeProgress,
  OutcomeType,
} from '../types/game';
import { CAREER_TIER_REQUIREMENTS, UI, t } from '../i18n/translations';
import { formatPrice, formatSavings } from '../utils/currency';

interface ProfileViewProps {
  lang: Language;
  currency: Currency;
  mode: GameMode;
  progress: ModeProgress;
  totalItems: number;
  onSetLanguage: (lang: Language) => void;
  onSetCurrency: (currency: Currency) => void;
  onSetMode: (mode: GameMode) => void;
  onResetCurrentMode: () => void;
}

const ALL_OUTCOMES: OutcomeType[] = [
  'steal',
  'deal',
  'bonus',
  'barter',
  'exposed',
  'secret',
  'blocked',
  'snatched',
];

const TIERS: ItemTier[] = [1, 2, 3, 4];

export function ProfileView({
  lang,
  currency,
  mode,
  progress,
  totalItems,
  onSetLanguage,
  onSetCurrency,
  onSetMode,
  onResetCurrentMode,
}: ProfileViewProps) {
  const currentRank =
    [...UI.profile.ranks]
      .reverse()
      .find((r) => progress.completedItemIds.length >= r.minDeals) ??
    UI.profile.ranks[0];

  const [aiConfigInput, setAiConfigInput] = useState<AIConfig>(() => getSavedAIConfig());
  const [keySavedFlash, setKeySavedFlash] = useState(false);
  const [postSaleChance, setPostSaleChance] = useState<number>(() =>
    getPostSaleQuestionChance()
  );

  const handleChanceChange = (val: number) => {
    const saved = setPostSaleQuestionChance(val);
    setPostSaleChance(saved);
  };

  const handleSaveApiKey = () => {
    saveAIConfig({
      ...aiConfigInput,
      apiKey: aiConfigInput.apiKey.trim(),
      model:
        aiConfigInput.model.trim() ||
        PROVIDER_DEFAULTS[aiConfigInput.provider].defaultModel,
      customBaseUrl: aiConfigInput.customBaseUrl?.trim(),
    });
    setKeySavedFlash(true);
    window.setTimeout(() => setKeySavedFlash(false), 1800);
  };

  const handleReset = () => {
    if (window.confirm(t(UI.profile.resetConfirm, lang))) {
      onResetCurrentMode();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f2f4f5]">
      <header className="bg-[#002f34] text-white px-4 pt-4 pb-6 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-13 h-13 rounded-2xl bg-[#23e5db] text-[#002f34] flex items-center justify-center shadow-sm shrink-0">
            {mode === 'career' ? (
              <Briefcase className="w-7 h-7" />
            ) : (
              <Trophy className="w-7 h-7" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-teal-200 font-bold">
              {t(UI.profile.rankTitle, lang)} · {t(UI.modes[mode], lang)}
            </p>
            <h1 className="text-[19px] font-extrabold leading-tight truncate">
              {currentRank[lang]}
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="bg-white/10 border border-white/10 rounded-xl p-2.5">
            <p className="text-[10px] text-teal-200 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {mode === 'career'
                ? t(UI.modes.capital, lang)
                : t(UI.profile.stats.saved, lang)}
            </p>
            <p className="text-[14px] font-black text-white mt-0.5 truncate">
              {formatSavings(
                mode === 'career'
                  ? progress.careerCapitalUah
                  : progress.totalSavedUah,
                currency
              )}
            </p>
          </div>
          <div className="bg-white/10 border border-white/10 rounded-xl p-2.5">
            <p className="text-[10px] text-teal-200 font-semibold">
              {t(UI.profile.stats.completed, lang)}
            </p>
            <p className="text-[14px] font-black text-white mt-0.5">
              {progress.completedItemIds.length}/{totalItems}
            </p>
          </div>
          <div className="bg-white/10 border border-white/10 rounded-xl p-2.5">
            <p className="text-[10px] text-teal-200 font-semibold">
              {t(UI.profile.stats.endings, lang)}
            </p>
            <p className="text-[14px] font-black text-white mt-0.5">
              {progress.unlockedOutcomes.length}/{ALL_OUTCOMES.length}
            </p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4">
        {/* Game Mode Switcher */}
        <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" />
            {t(UI.profile.modeSwitch, lang)}
          </h2>

          <div className="grid grid-cols-2 gap-2">
            {(['free', 'career'] as GameMode[]).map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => onSetMode(m)}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    active
                      ? 'bg-[#002f34] text-white border-[#002f34] shadow-xs'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <p className="text-[13px] font-extrabold">
                    {m === 'free' ? '🎮 ' : '💼 '}
                    {t(UI.modes[m], lang)}
                  </p>
                  <p
                    className={`text-[11px] mt-1 leading-snug ${
                      active ? 'text-teal-100' : 'text-slate-500'
                    }`}
                  >
                    {m === 'free'
                      ? t(UI.modes.freeDesc, lang)
                      : t(UI.modes.careerDesc, lang)}
                  </p>
                </button>
              );
            })}
          </div>

          {mode === 'career' && (
            <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
              {TIERS.map((tier) => {
                const req = CAREER_TIER_REQUIREMENTS[tier];
                const unlocked = progress.careerCapitalUah >= req;
                return (
                  <div
                    key={tier}
                    className={`flex items-center justify-between text-[11.5px] px-2.5 py-1.5 rounded-lg ${
                      unlocked
                        ? 'bg-emerald-50 text-emerald-900'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-semibold">
                      {unlocked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      {t(UI.modes.tiers[tier], lang)}
                    </span>
                    <span className="font-bold">{formatPrice(req, currency)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Multi-Provider AI Settings Card */}
        <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
            <KeyRound className="w-4 h-4" />
            {lang === 'uk' ? 'Налаштування ШІ (Gemini / Groq / OpenAI)' : 'AI Provider Settings'}
          </h2>
          <p className="text-[12px] text-slate-500 mb-3 leading-snug">
            {lang === 'uk'
              ? 'Оберіть будь-якого провайдера (якщо Gemini перевантажений 503 — чудово працює безкоштовний Groq). Ключ зберігається лише у вашому браузері.'
              : 'Pick any AI provider (if Gemini hits 503 high demand, free Groq works great). Keys stay in your browser only.'}
          </p>

          <div className="space-y-2">
            <select
              value={aiConfigInput.provider}
              onChange={(e) => {
                const p = e.target.value as AIProviderId;
                setAiConfigInput({
                  ...aiConfigInput,
                  provider: p,
                  model: PROVIDER_DEFAULTS[p].defaultModel,
                });
              }}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] font-bold text-slate-900 outline-none"
            >
              {(Object.keys(PROVIDER_DEFAULTS) as AIProviderId[]).map((p) => (
                <option key={p} value={p}>
                  {PROVIDER_DEFAULTS[p].label}
                </option>
              ))}
            </select>

            {aiConfigInput.provider === 'custom' && (
              <input
                type="text"
                value={aiConfigInput.customBaseUrl ?? ''}
                onChange={(e) =>
                  setAiConfigInput({ ...aiConfigInput, customBaseUrl: e.target.value })
                }
                placeholder="http://localhost:11434/v1"
                className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[12px] text-slate-900 outline-none"
              />
            )}

            <input
              type="text"
              value={aiConfigInput.model}
              onChange={(e) =>
                setAiConfigInput({ ...aiConfigInput, model: e.target.value })
              }
              placeholder={PROVIDER_DEFAULTS[aiConfigInput.provider].defaultModel}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[12px] text-slate-700 outline-none"
            />

            <div className="flex gap-2">
              <input
                type="password"
                value={aiConfigInput.apiKey}
                onChange={(e) =>
                  setAiConfigInput({ ...aiConfigInput, apiKey: e.target.value })
                }
                placeholder={PROVIDER_DEFAULTS[aiConfigInput.provider].keyHint}
                className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] text-slate-900 outline-none focus:border-[#002f34]"
              />
              <button
                type="button"
                onClick={handleSaveApiKey}
                className="px-3.5 py-2 rounded-xl bg-[#002f34] text-white font-bold text-[12px] cursor-pointer"
              >
                {keySavedFlash
                  ? lang === 'uk'
                    ? 'Готово ✓'
                    : 'Saved ✓'
                  : lang === 'uk'
                  ? 'Зберегти'
                  : 'Save'}
              </button>
            </div>
          </div>
        </section>

        {/* Language & Currency Switcher Card */}
        <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Globe className="w-4 h-4" />
            {t(UI.profile.settings, lang)}
          </h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13.5px] font-semibold text-slate-800">
                {t(UI.profile.language, lang)}
              </span>
              <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => onSetLanguage('uk')}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    lang === 'uk'
                      ? 'bg-[#002f34] text-white shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  🇺🇦 Українська
                </button>
                <button
                  type="button"
                  onClick={() => onSetLanguage('en')}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#002f34] text-white shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  🇬🇧 English
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <span className="text-[13.5px] font-semibold text-slate-800 flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-slate-400" />
                {t(UI.profile.currency, lang)}
              </span>
              <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => onSetCurrency('UAH')}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    currency === 'UAH'
                      ? 'bg-[#002f34] text-white shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  ₴ Гривні (UAH)
                </button>
                <button
                  type="button"
                  onClick={() => onSetCurrency('EUR')}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                    currency === 'EUR'
                      ? 'bg-[#002f34] text-white shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  € Euro (EUR)
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-slate-800 flex items-center gap-1.5">
                  <MessageSquareWarning className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    {lang === 'uk'
                      ? 'Шанс питань після продажу'
                      : 'Post-sale question chance'}
                  </span>
                </span>
                <span className="text-[13px] font-black text-[#002f34] bg-teal-50 px-2 py-0.5 rounded-lg border border-teal-200">
                  {postSaleChance}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={postSaleChance}
                onChange={(e) => handleChanceChange(Number(e.target.value))}
                aria-label={
                  lang === 'uk'
                    ? 'Шанс питань після продажу'
                    : 'Post-sale question chance'
                }
                className="w-full accent-[#002f34] cursor-pointer"
              />
              <div className="grid grid-cols-4 gap-1.5">
                {[0, 25, 60, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => handleChanceChange(pct)}
                    className={`py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                      postSaleChance === pct
                        ? 'bg-[#002f34] text-white border-[#002f34]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                {lang === 'uk'
                  ? 'Ймовірність, що покупець проблемного лоту (коли дефект приховано) напише вам з претензією після угоди.'
                  : 'Chance that a buyer of a flawed item (if hidden) messages you after the deal with questions.'}
              </p>
            </div>
          </div>
        </section>

        {/* 8 Outcome Trophies Collection */}
        <section className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            {t(UI.profile.endingsCollection, lang)}
          </h2>

          <div className="grid grid-cols-2 gap-2">
            {ALL_OUTCOMES.map((type) => {
              const unlocked = progress.unlockedOutcomes.includes(type);
              const meta = UI.outcomes[type];
              return (
                <div
                  key={type}
                  className={`rounded-xl p-2.5 border transition ${
                    unlocked
                      ? 'bg-teal-50/70 border-teal-200'
                      : 'bg-slate-50 border-slate-200/70 opacity-60 grayscale'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl leading-none">{meta.emoji}</span>
                    <span className="text-[12px] font-bold text-slate-900 leading-tight">
                      {t(meta.name, lang)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {t(meta.desc, lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={handleReset}
          className="w-full py-3 px-4 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 font-bold text-[13px] flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t(UI.profile.resetProgress, lang)}</span>
        </button>
      </div>
    </div>
  );
}
