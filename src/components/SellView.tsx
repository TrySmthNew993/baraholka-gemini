import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Package,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  Sparkles,
  Tag,
} from 'lucide-react';
import { CreateListingModal } from './CreateListingModal';
import type {
  BuyerSession,
  Currency,
  Language,
  MarketplaceItem,
  NegotiationSession,
  SellableItem,
  SellLegality,
} from '../types/game';
import {
  buildPurchasedSellables,
  READY_TO_SELL_ITEMS,
} from '../data/sellCatalog';
import {
  applyPostSaleAction,
  applySellerAction,
  createBuyerSession,
  type PostSaleReplyAction,
  type SellerReplyAction,
} from '../engine/sellingEngine';
import {
  getSavedAIConfig,
  PROVIDER_DEFAULTS,
  sendBuyerFreeTextToAI,
} from '../engine/geminiSellerAI';
import { formatPrice, getOfferStep, uahToCurrency, currencyToUah } from '../utils/currency';
import { t } from '../i18n/translations';

interface SellViewProps {
  lang: Language;
  currency: Currency;
  sessions: Record<string, NegotiationSession>;
  itemsById: Record<string, MarketplaceItem>;
  buyerSessions: Record<string, BuyerSession>;
  customSellables: SellableItem[];
  totalResellProfitUah: number;
  onUpsertBuyerSession: (bs: BuyerSession) => void;
  onAddCustomSellable: (item: SellableItem) => void;
}

const LEGALITY_META: Record<
  SellLegality | 'all' | 'bought',
  { uk: string; en: string; badgeClass?: string }
> = {
  all: { uk: 'Усі', en: 'All' },
  bought: { uk: 'Куплене мною', en: 'My Purchases' },
  legal_new: {
    uk: '🟢 Нове (легальне)',
    en: '🟢 New (Legal)',
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  legal_old: {
    uk: '🟡 Б/У (легальне)',
    en: '🟡 Used (Legal)',
    badgeClass: 'bg-amber-100 text-amber-800',
  },
  gray_sketchy: {
    uk: '🔴 Сіре / Не дуже',
    en: '🔴 Sketchy / Gray',
    badgeClass: 'bg-rose-100 text-rose-800',
  },
};

export function SellView({
  lang,
  currency,
  sessions,
  itemsById,
  buyerSessions,
  customSellables,
  totalResellProfitUah,
  onUpsertBuyerSession,
  onAddCustomSellable,
}: SellViewProps) {
  const [filter, setFilter] = useState<'all' | 'bought' | SellLegality>('all');
  const [selectedItem, setSelectedItem] = useState<SellableItem | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [askingDisplay, setAskingDisplay] = useState(0);
  const [honestListing, setHonestListing] = useState(true);
  const [activeBuyerId, setActiveBuyerId] = useState<string | null>(null);
  const [freeText, setFreeText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [showQuickChips, setShowQuickChips] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const soldItemIds = useMemo(() => {
    const set = new Set<string>();
    for (const bs of Object.values(buyerSessions)) {
      if (bs.status === 'sold') set.add(bs.sellItemId);
    }
    return set;
  }, [buyerSessions]);

  const purchasedItems = useMemo(
    () =>
      buildPurchasedSellables(sessions, itemsById).filter(
        (i) => !soldItemIds.has(i.id)
      ),
    [sessions, itemsById, soldItemIds]
  );

  const allSellables = useMemo(
    () => [
      ...customSellables.filter((i) => !soldItemIds.has(i.id)),
      ...purchasedItems,
      ...READY_TO_SELL_ITEMS.filter((i) => !soldItemIds.has(i.id)),
    ],
    [customSellables, purchasedItems, soldItemIds]
  );

  const filtered = useMemo(() => {
    if (filter === 'all') return allSellables;
    if (filter === 'bought') return purchasedItems;
    return allSellables.filter((i) => i.legality === filter);
  }, [allSellables, purchasedItems, filter]);

  const activeBuyerSession = activeBuyerId ? buyerSessions[activeBuyerId] : undefined;
  const activeSellItem = activeBuyerSession
    ? [...customSellables, ...buildPurchasedSellables(sessions, itemsById), ...READY_TO_SELL_ITEMS].find(
        (i) => i.id === activeBuyerSession.sellItemId
      ) ?? READY_TO_SELL_ITEMS[0]
    : undefined;

  const openListingSetup = (item: SellableItem) => {
    setSelectedItem(item);
    setAskingDisplay(uahToCurrency(Math.round(item.marketValueUah * 1.05), currency));
    setHonestListing(true);
  };

  const handlePublishListing = () => {
    if (!selectedItem) return;
    const askingUah = currencyToUah(askingDisplay, currency);
    const bs = createBuyerSession(selectedItem, askingUah, honestListing, currency);
    onUpsertBuyerSession(bs);
    setSelectedItem(null);
    setActiveBuyerId(bs.id);
    setAiError(null);
  };

  const handleSellerAction = (action: SellerReplyAction) => {
    if (!activeBuyerSession || !activeSellItem || activeBuyerSession.status !== 'active' || isTyping)
      return;
    const updated = applySellerAction(
      activeBuyerSession,
      activeSellItem,
      action,
      currency
    );
    onUpsertBuyerSession(updated);
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePostSaleAction = (action: PostSaleReplyAction) => {
    if (!activeBuyerSession || activeBuyerSession.postSaleState !== 'questioning') return;
    const updated = applyPostSaleAction(activeBuyerSession, action, currency);
    onUpsertBuyerSession(updated);
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendFreeText = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = freeText.trim();
    if (!text || !activeBuyerSession || !activeSellItem || isTyping || activeBuyerSession.status !== 'active')
      return;

    const config = getSavedAIConfig();
    if (!config.apiKey && config.provider !== 'custom') {
      setAiError(
        lang === 'uk'
          ? 'Додайте API-ключ у вкладці Профіль або у верхній панелі чату купівлі, щоб писати ШІ-покупцю!'
          : 'Add your AI API key in Profile (or in a Buy chat) to text AI buyers!'
      );
      return;
    }

    setAiError(null);
    setFreeText('');
    const prevSnapshot = activeBuyerSession;
    const optimistic = {
      ...activeBuyerSession,
      messages: [
        ...activeBuyerSession.messages,
        {
          id: `opt-${Date.now()}`,
          sender: 'player' as const,
          text: { uk: text, en: text },
          timestamp: new Date().toTimeString().slice(0, 5),
          isRead: true,
        },
      ],
    };
    onUpsertBuyerSession(optimistic);
    setIsTyping(true);

    try {
      const updated = await sendBuyerFreeTextToAI(
        config,
        prevSnapshot,
        activeSellItem,
        text,
        lang,
        currency
      );
      setIsTyping(false);
      onUpsertBuyerSession(updated);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      setIsTyping(false);
      const msg = err instanceof Error ? err.message : 'AI error';
      setAiError(`${PROVIDER_DEFAULTS[config.provider].label}: ${msg}`);
      onUpsertBuyerSession(prevSnapshot);
      setFreeText(text);
    }
  };

  const handleFindAnotherBuyer = () => {
    if (!activeBuyerSession || !activeSellItem) return;
    const nextBs = createBuyerSession(
      activeSellItem,
      activeBuyerSession.askingPriceUah,
      activeBuyerSession.honestListing,
      currency
    );
    onUpsertBuyerSession(nextBs);
    setActiveBuyerId(nextBs.id);
    setAiError(null);
  };

  // ================= SUBVIEW: ACTIVE AI BUYER CHAT =================
  if (activeBuyerSession && activeSellItem) {
    const isFinished = activeBuyerSession.status !== 'active';
    const aiCfg = getSavedAIConfig();
    return (
      <div className="flex flex-col h-full bg-[#e8edf0]">
        <header className="bg-[#002f34] text-white px-3 py-2.5 flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveBuyerId(null)}
            className="p-1.5 -ml-1 rounded-full hover:bg-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-[14px] truncate">
              {t(activeBuyerSession.buyerName, lang)}
            </p>
            <p className="text-[11px] text-teal-200 truncate">
              {isTyping
                ? lang === 'uk'
                  ? 'друкує...'
                  : 'typing...'
                : `${PROVIDER_DEFAULTS[aiCfg.provider].label} · ${lang === 'uk' ? 'Покупець' : 'Buyer'}`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-300">
              {lang === 'uk' ? 'Пропозиція' : 'Offer'}
            </p>
            <p className="text-[13.5px] font-black text-[#23e5db]">
              {formatPrice(activeBuyerSession.buyerOfferUah, currency)}
            </p>
          </div>
        </header>

        <div className="bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-2.5 shrink-0">
          <img
            src={activeBuyerSession.image}
            alt={t(activeBuyerSession.title, lang)}
            className="w-10 h-10 rounded-lg object-cover bg-slate-200 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold text-slate-800 truncate">
              {t(activeBuyerSession.title, lang)}
            </p>
            <p className="text-[11px] text-slate-500">
              {lang === 'uk' ? 'Ваша ціна:' : 'Asking:'}{' '}
              <span className="font-bold text-[#002f34]">
                {formatPrice(activeBuyerSession.askingPriceUah, currency)}
              </span>{' '}
              · {lang === 'uk' ? 'Собівартість:' : 'Cost:'}{' '}
              {formatPrice(activeBuyerSession.costUah, currency)}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5">
          {activeBuyerSession.messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div key={msg.id} className="flex justify-center">
                  <span className="bg-slate-300/70 text-slate-700 text-[11px] font-medium px-3 py-1 rounded-xl text-center">
                    {t(msg.text, lang)}
                  </span>
                </div>
              );
            }
            const isMe = msg.sender === 'player';
            return (
              <div
                key={msg.id}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-pop-in`}
              >
                <div
                  className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 shadow-xs ${
                    isMe
                      ? 'bg-[#002f34] text-white rounded-br-sm'
                      : 'bg-white text-slate-800 rounded-bl-sm border border-slate-200'
                  }`}
                >
                  <p className="text-[13.5px] leading-snug">{t(msg.text, lang)}</p>
                  <p
                    className={`text-[10px] mt-1 text-right ${
                      isMe ? 'text-teal-200/80' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex justify-start animate-pop-in">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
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

          {isFinished && (
            <div
              className={`rounded-2xl p-4 border shadow-sm animate-pop-in ${
                activeBuyerSession.status === 'sold'
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-rose-50 border-rose-200'
              }`}
            >
              <p className="text-[15px] font-black text-slate-900">
                {activeBuyerSession.status === 'sold'
                  ? lang === 'uk'
                    ? '💰 Продано! Предмет знято зі складу.'
                    : '💰 Sold! Removed from stash.'
                  : activeBuyerSession.status === 'busted'
                  ? lang === 'uk'
                    ? '🚨 Вас викрили!'
                    : '🚨 Busted!'
                  : lang === 'uk'
                  ? '🚶 Покупець пішов'
                  : '🚶 Buyer Walked'}
              </p>
              {activeBuyerSession.profitUah !== undefined && (
                <p
                  className={`text-[14px] font-extrabold mt-1 ${
                    activeBuyerSession.profitUah >= 0
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                  }`}
                >
                  {lang === 'uk' ? 'Чистий профіт: ' : 'Net profit: '}
                  {activeBuyerSession.profitUah >= 0 ? '+' : ''}
                  {formatPrice(activeBuyerSession.profitUah, currency)}
                </p>
              )}
              <div className="mt-3 flex gap-2">
                {activeBuyerSession.status !== 'sold' && (
                  <button
                    type="button"
                    onClick={handleFindAnotherBuyer}
                    className="flex-1 py-2 px-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-[12px] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{lang === 'uk' ? 'Інший покупець' : 'Next Buyer'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveBuyerId(null)}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#002f34] text-white font-bold text-[12px] cursor-pointer"
                >
                  {lang === 'uk' ? 'На склад' : 'Back to Stash'}
                </button>
              </div>
            </div>
          )}

          {isFinished && activeBuyerSession.postSaleState === 'questioning' && (
            <div className="rounded-2xl p-3.5 border border-amber-300 bg-amber-50 space-y-2 shadow-sm animate-pop-in">
              <p className="text-[12.5px] font-black text-amber-950">
                {lang === 'uk'
                  ? '⚠️ Покупець повернувся з питаннями! Як відповісти?'
                  : '⚠️ Buyer came back with questions! How to respond?'}
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePostSaleAction('partial_refund')}
                  className="py-2 px-3 rounded-xl bg-white border border-amber-300 text-slate-800 font-bold text-[12px] text-left cursor-pointer hover:bg-amber-100/60"
                >
                  💸{' '}
                  {lang === 'uk'
                    ? 'Скинути 15% компенсації (мирне вирішення)'
                    : 'Send 15% partial refund (settle peacefully)'}
                </button>
                <button
                  type="button"
                  onClick={() => handlePostSaleAction('gaslight_deny')}
                  className="py-2 px-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-[12px] text-left cursor-pointer hover:bg-slate-50"
                >
                  🎭{' '}
                  {lang === 'uk'
                    ? '«У мене все працювало, бачили що брали» (ризик штрафу)'
                    : '"Worked fine for me, sold as-is" (risk dispute)'}
                </button>
                <button
                  type="button"
                  onClick={() => handlePostSaleAction('block_after')}
                  className="py-2 px-3 rounded-xl bg-slate-900 text-white font-bold text-[12px] text-left cursor-pointer hover:bg-slate-800"
                >
                  🚫{' '}
                  {lang === 'uk'
                    ? 'Заблокувати і зникнути (ризик скарги)'
                    : 'Block buyer & ghost (risk report)'}
                </button>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {!isFinished && (
          <div className="bg-white border-t border-slate-200 p-3 space-y-2 shrink-0">
            <form onSubmit={handleSendFreeText} className="flex items-center gap-1.5">
              <input
                type="text"
                value={freeText}
                onChange={(e) => setFreeText(e.target.value)}
                disabled={isTyping}
                placeholder={
                  lang === 'uk'
                    ? 'Відповісти покупцю своїми словами...'
                    : 'Reply to buyer in your own words...'
                }
                className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2.5 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#002f34] focus:bg-white"
              />
              <button
                type="submit"
                disabled={isTyping || !freeText.trim()}
                className="w-10 h-10 rounded-xl bg-[#002f34] text-[#23e5db] flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>

            <div className="flex gap-1.5">
              <button
                type="button"
                disabled={isTyping}
                onClick={() => handleSellerAction('accept_offer')}
                className="flex-1 py-2 px-3 rounded-xl bg-teal-50 border border-teal-200 text-[#002f34] font-bold text-[12px] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-teal-700" />
                <span>
                  {lang === 'uk'
                    ? `Продати за ${formatPrice(activeBuyerSession.buyerOfferUah, currency)}`
                    : `Accept ${formatPrice(activeBuyerSession.buyerOfferUah, currency)}`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowQuickChips((v) => !v)}
                className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-[12px] flex items-center gap-1 cursor-pointer"
              >
                <span>{lang === 'uk' ? 'Швидкі' : 'Quick'}</span>
                {showQuickChips ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showQuickChips && (
              <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-100">
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => handleSellerAction('hold_firm')}
                  className="py-2 px-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-bold text-[12px] cursor-pointer"
                >
                  🔥 {lang === 'uk' ? 'Тримати ціну' : 'Hold Firm'}
                </button>
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => handleSellerAction('small_discount')}
                  className="py-2 px-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-bold text-[12px] cursor-pointer"
                >
                  🤝 {lang === 'uk' ? 'Скинути трохи' : 'Meet Halfway'}
                </button>
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => handleSellerAction('pitch_bonus')}
                  className="py-2 px-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 font-bold text-[12px] cursor-pointer"
                >
                  🎁 {lang === 'uk' ? 'Додати бонус' : 'Offer Bonus'}
                </button>
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() => handleSellerAction('block_buyer')}
                  className="py-2 px-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 font-bold text-[12px] cursor-pointer"
                >
                  🚫 {lang === 'uk' ? 'Послати в ЧС' : 'Block'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // ================= MAIN STASH / LISTING SETUP =================
  const recentBuyerChats = Object.values(buyerSessions).sort(
    (a, b) => b.updatedAt - a.updatedAt
  );

  return (
    <div className="flex flex-col h-full bg-[#f2f4f5] relative">
      <header className="bg-[#002f34] text-white px-4 py-3 shrink-0 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="font-extrabold text-[18px] tracking-tight flex items-center gap-1.5">
            <Tag className="w-4.5 h-4.5 text-[#23e5db]" />
            <span>{lang === 'uk' ? 'Мої продажі' : 'Sell & Resell'}</span>
          </h1>
          <p className="text-[11px] text-teal-200">
            {lang === 'uk'
              ? 'Нове, б/у, легальне і «сіре» — перепродавай і заробляй!'
              : 'New, used, legit & sketchy — flip for profit!'}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="bg-[#23e5db] text-[#002f34] px-2.5 py-1.5 rounded-full text-[11.5px] font-extrabold flex items-center gap-1 cursor-pointer active:scale-95 transition"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5px]" />
            <span>{lang === 'uk' ? 'Свій лот' : 'Add Item'}</span>
          </button>
          <div className="bg-white/10 border border-white/15 px-2.5 py-1 rounded-full text-[11.5px] font-bold text-[#23e5db] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {totalResellProfitUah >= 0 ? '+' : ''}
              {formatPrice(totalResellProfitUah, currency)}
            </span>
          </div>
        </div>
      </header>

      {showCreateModal && (
        <CreateListingModal
          lang={lang}
          currency={currency}
          onClose={() => setShowCreateModal(false)}
          onCreate={(item) => {
            onAddCustomSellable(item);
            setShowCreateModal(false);
          }}
        />
      )}

      <div className="bg-white border-b border-slate-200 flex gap-1.5 overflow-x-auto no-scrollbar px-3 py-2.5 shrink-0">
        {(['all', 'bought', 'legal_new', 'legal_old', 'gray_sketchy'] as const).map(
          (f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition cursor-pointer ${
                filter === f
                  ? 'bg-[#002f34] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t(LEGALITY_META[f], lang)}
            </button>
          )
        )}
      </div>

      {selectedItem && (
        <div className="absolute inset-0 z-30 bg-black/50 flex items-end justify-center p-3">
          <div className="bg-white w-full rounded-2xl p-4 shadow-xl animate-pop-in space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={selectedItem.image}
                alt={t(selectedItem.title, lang)}
                className="w-14 h-14 rounded-xl object-cover bg-slate-200"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-[14px] text-slate-900 leading-snug">
                  {t(selectedItem.title, lang)}
                </p>
                <p className="text-[11.5px] text-slate-500 mt-0.5">
                  {lang === 'uk' ? 'Собівартість:' : 'Cost:'}{' '}
                  {formatPrice(selectedItem.costUah, currency)} ·{' '}
                  {lang === 'uk' ? 'Ринок:' : 'Market:'}{' '}
                  {formatPrice(selectedItem.marketValueUah, currency)}
                </p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[12px] font-bold text-slate-700">
                  {lang === 'uk' ? 'Ваша ціна продажу' : 'Your asking price'}
                </span>
                <span className="text-[17px] font-black text-[#002f34]">
                  {currency === 'UAH'
                    ? `${askingDisplay.toLocaleString('uk-UA')} ₴`
                    : `€${askingDisplay.toLocaleString('en-US')}`}
                </span>
              </div>
              <input
                type="range"
                min={uahToCurrency(Math.round(selectedItem.costUah * 0.8), currency)}
                max={uahToCurrency(Math.round(selectedItem.marketValueUah * 1.45), currency)}
                step={getOfferStep(selectedItem.marketValueUah, currency)}
                value={askingDisplay}
                onChange={(e) => setAskingDisplay(Number(e.target.value))}
                className="w-full accent-[#002f34] cursor-pointer"
              />
            </div>

            {selectedItem.legality === 'gray_sketchy' && (
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-2.5 space-y-2">
                <p className="text-[11.5px] font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{t(selectedItem.hiddenFlaw!, lang)}</span>
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setHonestListing(true)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      honestListing
                        ? 'bg-[#002f34] text-white border-[#002f34]'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    😇 {lang === 'uk' ? 'Описати чесно (0 ризик)' : 'Be Honest (Safe)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHonestListing(false)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      !honestListing
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    😈 {lang === 'uk' ? 'Приховати нюанс (дорого!)' : 'Hide Flaw (Risky!)'}
                  </button>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-[12.5px] cursor-pointer"
              >
                {lang === 'uk' ? 'Скасувати' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handlePublishListing}
                className="flex-1 py-2.5 rounded-xl bg-[#002f34] text-white font-bold text-[13px] cursor-pointer"
              >
                {lang === 'uk' ? 'Виставити на продаж' : 'Post Listing'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        {recentBuyerChats.length > 0 && (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              {lang === 'uk' ? 'Активні та завершені продажі' : 'Your Buyer Chats'}
            </p>
            <div className="space-y-1.5">
              {recentBuyerChats.slice(0, 4).map((bs) => (
                <button
                  key={bs.id}
                  type="button"
                  onClick={() => setActiveBuyerId(bs.id)}
                  className="w-full bg-white rounded-xl p-2.5 border border-slate-200/80 flex items-center gap-2.5 text-left cursor-pointer hover:bg-slate-50"
                >
                  <img
                    src={bs.image}
                    alt=""
                    className="w-10 h-10 rounded-lg object-cover bg-slate-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-bold text-slate-900 truncate">
                      {t(bs.buyerName, lang)} · {t(bs.title, lang)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {bs.postSaleState === 'questioning'
                        ? lang === 'uk'
                          ? '🤨 Питання після продажу!'
                          : '🤨 Post-sale question!'
                        : bs.status === 'active'
                        ? `${lang === 'uk' ? 'Пропонує' : 'Offers'}: ${formatPrice(bs.buyerOfferUah, currency)}`
                        : bs.status === 'sold'
                        ? `💰 +${formatPrice(bs.profitUah ?? 0, currency)}`
                        : bs.status === 'busted'
                        ? `🚨 ${lang === 'uk' ? 'Викрито' : 'Busted'}`
                        : `🚶 ${lang === 'uk' ? 'Пішов' : 'Walked'}`}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
            <Package className="w-3.5 h-3.5" />
            <span>
              {lang === 'uk'
                ? `Товари на складі (${filtered.length})`
                : `Stash Items (${filtered.length})`}
            </span>
          </p>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center text-[13px] text-slate-500 border border-slate-200/70">
              {lang === 'uk'
                ? 'Усі товари з цієї категорії вже продані! Купіть ще у вкладці «Купити».'
                : 'Everything here is sold! Buy more deals in the Buy tab.'}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 pb-4">
              {filtered.map((item) => {
                const meta = LEGALITY_META[item.legality];
                return (
                  <article
                    key={item.id}
                    onClick={() => openListingSetup(item)}
                    className="bg-white rounded-xl overflow-hidden border border-slate-200/70 shadow-xs flex flex-col cursor-pointer active:scale-[0.98] transition"
                  >
                    <div className="relative aspect-[4/3] bg-slate-200">
                      <img
                        src={item.image}
                        alt={t(item.title, lang)}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-1.5 left-1.5 text-[9.5px] font-extrabold px-1.5 py-0.5 rounded ${
                          item.fromPurchased
                            ? 'bg-teal-600 text-white'
                            : meta.badgeClass
                        }`}
                      >
                        {item.fromPurchased
                          ? lang === 'uk'
                            ? '⭐ Куплено'
                            : '⭐ Bought'
                          : t(meta, lang)}
                      </span>
                      {item.legality === 'gray_sketchy' && (
                        <AlertTriangle className="w-4 h-4 text-rose-500 absolute bottom-1.5 right-1.5 bg-white rounded-full p-0.5" />
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="text-[12px] font-bold text-slate-800 line-clamp-2 min-h-[32px]">
                        {t(item.title, lang)}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {lang === 'uk' ? 'Ринок:' : 'Market:'}{' '}
                        <span className="font-extrabold text-[#002f34]">
                          {formatPrice(item.marketValueUah, currency)}
                        </span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
