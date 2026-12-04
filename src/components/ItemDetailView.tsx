import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  Heart,
  Lightbulb,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type {
  Currency,
  Language,
  MarketplaceItem,
  NegotiationSession,
} from '../types/game';
import { UI, t } from '../i18n/translations';
import { formatPrice } from '../utils/currency';

interface ItemDetailViewProps {
  item: MarketplaceItem;
  lang: Language;
  currency: Currency;
  isFavorite: boolean;
  session?: NegotiationSession;
  onBack: () => void;
  onToggleFavorite: () => void;
  onStartChat: () => void;
  onBuyInstant: () => void;
}

export function ItemDetailView({
  item,
  lang,
  currency,
  isFavorite,
  session,
  onBack,
  onToggleFavorite,
  onStartChat,
  onBuyInstant,
}: ItemDetailViewProps) {
  const [showClue, setShowClue] = useState(false);

  const isFinished = session?.status === 'finished';
  const isActive = session?.status === 'active';

  return (
    <div className="flex flex-col h-full bg-[#f2f4f5] animate-pop-in">
      {/* Scrollable Detail Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Hero Photo with Overlay Navigation */}
        <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
          <img
            src={item.image}
            alt={t(item.title, lang)}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent" />

          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-slate-900 shadow-md active:scale-90 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label="Save item"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-md active:scale-90 transition cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
              }`}
            />
          </button>

          {/* Bottom Photo Badge */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
            <span className="bg-black/65 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg">
              {t(UI.categories[item.category], lang)}
            </span>
            <span className="bg-white/90 text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg">
              {t(UI.conditions[item.condition], lang)}
            </span>
          </div>
        </div>

        {/* Price & Title Section */}
        <div className="bg-white px-4 py-4 border-b border-slate-200/80">
          <div className="flex items-center justify-between text-[11.5px] text-slate-400 mb-1.5">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {t(item.postedAt, lang)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {item.views} {t(UI.detail.views, lang)}
            </span>
          </div>

          <h1 className="text-[18px] font-bold text-slate-900 leading-snug">
            {t(item.title, lang)}
          </h1>

          <div className="mt-2.5 flex items-baseline gap-2.5 flex-wrap">
            <span className="text-[26px] font-black text-[#002f34] tracking-tight">
              {formatPrice(item.priceUah, currency)}
            </span>
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                  tag === 'urgent'
                    ? 'bg-amber-100 text-amber-900'
                    : tag === 'no_haggle'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-teal-50 text-teal-800'
                }`}
              >
                {t(UI.tags[tag], lang)}
              </span>
            ))}
          </div>

          <div className="mt-2.5 flex items-center gap-1.5 text-[12.5px] text-slate-500">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{t(item.location, lang)}</span>
          </div>

          {/* Outcome Banner if already finished */}
          {isFinished && session.outcome && (
            <div className="mt-3 p-3 rounded-xl bg-teal-50 border border-teal-200 flex items-center gap-2.5">
              <span className="text-2xl">{UI.outcomes[session.outcome.type].emoji}</span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#002f34]">
                  {t(session.outcome.title, lang)}
                </p>
                <p className="text-[11.5px] text-teal-800">
                  {session.outcome.savedUah > 0
                    ? `${t(UI.chat.savedLabel, lang)}: ${formatPrice(session.outcome.savedUah, currency)}`
                    : t(UI.outcomes[session.outcome.type].name, lang)}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Description Card */}
        <div className="bg-white mt-2.5 px-4 py-4 border-y border-slate-200/80">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            {t(UI.detail.description, lang)}
          </h2>
          <p className="text-[14px] text-slate-800 leading-relaxed">
            {t(item.description, lang)}
          </p>

          {/* Collapsible Buyer's Eye Hint */}
          <button
            type="button"
            onClick={() => setShowClue((v) => !v)}
            className="mt-3.5 w-full text-left rounded-xl border border-amber-200/90 bg-amber-50/75 px-3 py-2.5 transition hover:bg-amber-50 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[12px] font-bold text-amber-900">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                {t(UI.detail.tipTitle, lang)}
              </span>
              <span className="text-[11px] font-semibold text-amber-700">
                {showClue
                  ? lang === 'uk'
                    ? 'Сховати'
                    : 'Hide'
                  : lang === 'uk'
                  ? 'Підказка для торгу'
                  : 'Reveal haggle clue'}
              </span>
            </div>
            {showClue && (
              <p className="mt-1.5 text-[12.5px] text-amber-950/90 leading-snug">
                {t(item.clueHint, lang)}
              </p>
            )}
          </button>
        </div>

        {/* Seller Profile Card */}
        <div className="bg-white mt-2.5 mb-6 px-4 py-4 border-y border-slate-200/80">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mb-3">
            {t(UI.detail.seller, lang)}
          </h2>

          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold text-[15px] shrink-0 shadow-xs"
              style={{ backgroundColor: item.seller.avatarColor }}
            >
              {item.seller.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-[15px] text-slate-900">
                  {t(item.seller.name, lang)}
                </span>
                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {t(UI.personalities[item.seller.personality], lang)}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[12px] text-slate-500 mt-0.5 flex-wrap">
                <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {item.seller.rating.toFixed(1)}
                </span>
                <span>
                  {item.seller.dealsCount} {t(UI.detail.deals, lang)}
                </span>
                <span>
                  {t(UI.detail.memberSince, lang)} {item.seller.memberSince}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[11.5px] text-teal-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t(item.seller.responseSpeed, lang)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="bg-white border-t border-slate-200 px-3.5 py-3 flex items-center gap-2.5 shrink-0 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <button
          type="button"
          onClick={onStartChat}
          className="flex-1 bg-[#002f34] hover:bg-[#004148] active:scale-[0.98] transition text-white font-bold text-[14px] py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer"
        >
          <MessageCircle className="w-4.5 h-4.5 text-[#23e5db]" />
          <span>
            {isFinished
              ? t(UI.detail.viewResult, lang)
              : isActive
              ? t(UI.detail.continueChat, lang)
              : t(UI.detail.startChat, lang)}
          </span>
        </button>

        {!isFinished && (
          <button
            type="button"
            onClick={onBuyInstant}
            title={t(UI.detail.buyFullPrice, lang)}
            className="px-3.5 py-3 rounded-xl border-2 border-[#002f34] text-[#002f34] hover:bg-slate-50 active:scale-[0.98] transition font-bold text-[13px] flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{lang === 'uk' ? 'Купити' : 'Buy'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
