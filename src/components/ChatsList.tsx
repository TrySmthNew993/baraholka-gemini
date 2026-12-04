import { ChevronRight, MessageCircle } from 'lucide-react';
import type {
  Currency,
  Language,
  MarketplaceItem,
  NegotiationSession,
} from '../types/game';
import { UI, t } from '../i18n/translations';
import { formatPrice } from '../utils/currency';

interface ChatsListProps {
  sessions: Record<string, NegotiationSession>;
  itemsById: Record<string, MarketplaceItem>;
  lang: Language;
  currency: Currency;
  onOpenChat: (item: MarketplaceItem) => void;
  onGoBrowse: () => void;
}

export function ChatsList({
  sessions,
  itemsById,
  lang,
  currency,
  onOpenChat,
  onGoBrowse,
}: ChatsListProps) {
  const sortedSessions = Object.values(sessions)
    .filter((s) => itemsById[s.itemId])
    .sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <div className="flex flex-col h-full bg-[#f2f4f5]">
      <header className="bg-[#002f34] text-white px-4 py-3.5 shrink-0 shadow-sm">
        <h1 className="font-extrabold text-[19px] tracking-tight">
          {t(UI.tabs.chats, lang)}
        </h1>
      </header>

      <div className="flex-1 overflow-y-auto">
        {sortedSessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-6">
            <div className="w-16 h-16 rounded-full bg-teal-100/80 text-[#002f34] flex items-center justify-center mb-3.5">
              <MessageCircle className="w-8 h-8" />
            </div>
            <p className="text-[16px] font-bold text-slate-800 mb-1">
              {t(UI.chat.emptyChats, lang)}
            </p>
            <p className="text-[13px] text-slate-500 max-w-[260px] mb-5">
              {t(UI.chat.emptyChatsSub, lang)}
            </p>
            <button
              type="button"
              onClick={onGoBrowse}
              className="px-5 py-2.5 rounded-xl bg-[#002f34] text-white font-bold text-[13.5px] shadow-xs active:scale-95 transition cursor-pointer"
            >
              {t(UI.chat.goBrowse, lang)}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200/80 bg-white">
            {sortedSessions.map((session) => {
              const item = itemsById[session.itemId];
              const lastMsg = session.messages[session.messages.length - 1];
              const outcome = session.outcome;

              return (
                <button
                  key={session.itemId}
                  type="button"
                  onClick={() => onOpenChat(item)}
                  className="w-full text-left px-3.5 py-3 flex items-center gap-3 hover:bg-slate-50 active:bg-slate-100 transition cursor-pointer"
                >
                  <div className="relative shrink-0">
                    <img
                      src={item.image}
                      alt={t(item.title, lang)}
                      className="w-13 h-13 rounded-xl object-cover bg-slate-200"
                    />
                    {outcome && (
                      <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center text-sm">
                        {UI.outcomes[outcome.type].emoji}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[13.5px] text-slate-900 truncate">
                        {t(item.seller.name, lang)}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">
                        {lastMsg?.timestamp}
                      </span>
                    </div>

                    <p className="text-[12px] font-semibold text-[#002f34] truncate">
                      {t(item.title, lang)} ·{' '}
                      {formatPrice(session.currentPriceUah, currency)}
                    </p>

                    <p className="text-[12px] text-slate-500 truncate mt-0.5">
                      {outcome
                        ? `${UI.outcomes[outcome.type].emoji} ${t(outcome.title, lang)}`
                        : lastMsg
                        ? t(lastMsg.text, lang)
                        : ''}
                    </p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
