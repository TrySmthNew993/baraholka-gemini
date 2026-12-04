import { useState } from 'react';
import { Heart, MessageCircle, Store, Tag, User } from 'lucide-react';
import { ALL_ITEMS, ITEMS_BY_ID } from './data/items';
import { useGameState } from './hooks/useGameState';
import { UI, t } from './i18n/translations';
import type { MarketplaceItem } from './types/game';
import {
  buyAtCurrentPrice,
  createInitialSession,
} from './engine/negotiationEngine';
import { MarketplaceFeed } from './components/MarketplaceFeed';
import { ItemDetailView } from './components/ItemDetailView';
import { ChatScreen } from './components/ChatScreen';
import { ChatsList } from './components/ChatsList';
import { ProfileView } from './components/ProfileView';
import { SellView } from './components/SellView';

type TabId = 'feed' | 'sell' | 'favorites' | 'chats' | 'profile';
type ScreenState =
  | { type: 'tab'; tab: TabId }
  | { type: 'detail'; itemId: string; returnTab: TabId }
  | { type: 'chat'; itemId: string; returnTab: TabId };

export function App() {
  const {
    state,
    activeProgress,
    setLanguage,
    setCurrency,
    setMode,
    toggleFavorite,
    upsertSession,
    upsertBuyerSession,
    addCustomSellable,
    resetCurrentMode,
  } = useGameState();

  const [screen, setScreen] = useState<ScreenState>({ type: 'tab', tab: 'feed' });

  const lang = state.language;
  const currency = state.currency;
  const mode = state.mode;

  const activeChatsCount = Object.values(activeProgress.sessions).filter(
    (s) => s.status === 'active'
  ).length;

  const handleSelectItem = (item: MarketplaceItem, fromTab: TabId) => {
    setScreen({ type: 'detail', itemId: item.id, returnTab: fromTab });
  };

  const handleOpenChat = (item: MarketplaceItem, returnTab: TabId) => {
    if (!activeProgress.sessions[item.id]) {
      upsertSession(createInitialSession(item));
    }
    setScreen({ type: 'chat', itemId: item.id, returnTab });
  };

  const handleBuyInstant = (item: MarketplaceItem, returnTab: TabId) => {
    const base =
      activeProgress.sessions[item.id] ?? createInitialSession(item);
    const { updatedSession, sellerReplies } = buyAtCurrentPrice(
      item,
      base,
      mode
    );
    upsertSession({
      ...updatedSession,
      messages: [...updatedSession.messages, ...sellerReplies],
    });
    setScreen({ type: 'chat', itemId: item.id, returnTab });
  };

  const handleReplay = (item: MarketplaceItem) => {
    upsertSession(createInitialSession(item));
  };

  const toggleLanguage = () => setLanguage(lang === 'uk' ? 'en' : 'uk');
  const toggleCurrency = () => setCurrency(currency === 'UAH' ? 'EUR' : 'UAH');
  const toggleMode = () => setMode(mode === 'free' ? 'career' : 'free');

  const showBottomTabs = screen.type === 'tab';
  const activeTab: TabId = screen.type === 'tab' ? screen.tab : screen.returnTab;

  return (
    <div className="min-h-[100dvh] w-full bg-slate-900 flex items-center justify-center sm:py-4">
      <div className="w-full h-[100dvh] sm:h-[min(860px,94dvh)] sm:max-w-[430px] bg-[#f2f4f5] sm:rounded-[34px] sm:shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:border-[6px] sm:border-slate-800 overflow-hidden flex flex-col relative">
        <main className="flex-1 min-h-0 overflow-hidden">
          {screen.type === 'tab' && screen.tab === 'feed' && (
            <MarketplaceFeed
              items={ALL_ITEMS}
              lang={lang}
              currency={currency}
              mode={mode}
              careerCapitalUah={activeProgress.careerCapitalUah}
              favorites={activeProgress.favorites}
              sessions={activeProgress.sessions}
              totalSavedUah={activeProgress.totalSavedUah}
              onSelectItem={(item) => handleSelectItem(item, 'feed')}
              onToggleFavorite={toggleFavorite}
              onToggleLanguage={toggleLanguage}
              onToggleCurrency={toggleCurrency}
              onToggleMode={toggleMode}
            />
          )}

          {screen.type === 'tab' && screen.tab === 'sell' && (
            <SellView
              lang={lang}
              currency={currency}
              sessions={activeProgress.sessions}
              itemsById={ITEMS_BY_ID}
              buyerSessions={activeProgress.buyerSessions ?? {}}
              customSellables={activeProgress.customSellables ?? []}
              totalResellProfitUah={activeProgress.totalResellProfitUah ?? 0}
              onUpsertBuyerSession={upsertBuyerSession}
              onAddCustomSellable={addCustomSellable}
            />
          )}

          {screen.type === 'tab' && screen.tab === 'favorites' && (
            <MarketplaceFeed
              items={ALL_ITEMS}
              lang={lang}
              currency={currency}
              mode={mode}
              careerCapitalUah={activeProgress.careerCapitalUah}
              favorites={activeProgress.favorites}
              sessions={activeProgress.sessions}
              totalSavedUah={activeProgress.totalSavedUah}
              favoritesOnly
              onSelectItem={(item) => handleSelectItem(item, 'favorites')}
              onToggleFavorite={toggleFavorite}
              onToggleLanguage={toggleLanguage}
              onToggleCurrency={toggleCurrency}
              onToggleMode={toggleMode}
            />
          )}

          {screen.type === 'tab' && screen.tab === 'chats' && (
            <ChatsList
              sessions={activeProgress.sessions}
              itemsById={ITEMS_BY_ID}
              lang={lang}
              currency={currency}
              onOpenChat={(item) => handleOpenChat(item, 'chats')}
              onGoBrowse={() => setScreen({ type: 'tab', tab: 'feed' })}
            />
          )}

          {screen.type === 'tab' && screen.tab === 'profile' && (
            <ProfileView
              lang={lang}
              currency={currency}
              mode={mode}
              progress={activeProgress}
              totalItems={ALL_ITEMS.length}
              onSetLanguage={setLanguage}
              onSetCurrency={setCurrency}
              onSetMode={setMode}
              onResetCurrentMode={resetCurrentMode}
            />
          )}

          {screen.type === 'detail' && ITEMS_BY_ID[screen.itemId] && (
            <ItemDetailView
              item={ITEMS_BY_ID[screen.itemId]}
              lang={lang}
              currency={currency}
              isFavorite={activeProgress.favorites.includes(screen.itemId)}
              session={activeProgress.sessions[screen.itemId]}
              onBack={() => setScreen({ type: 'tab', tab: screen.returnTab })}
              onToggleFavorite={() => toggleFavorite(screen.itemId)}
              onStartChat={() =>
                handleOpenChat(ITEMS_BY_ID[screen.itemId], screen.returnTab)
              }
              onBuyInstant={() =>
                handleBuyInstant(ITEMS_BY_ID[screen.itemId], screen.returnTab)
              }
            />
          )}

          {screen.type === 'chat' &&
            ITEMS_BY_ID[screen.itemId] &&
            activeProgress.sessions[screen.itemId] && (
              <ChatScreen
                item={ITEMS_BY_ID[screen.itemId]}
                session={activeProgress.sessions[screen.itemId]}
                lang={lang}
                currency={currency}
                mode={mode}
                onBack={() =>
                  setScreen({
                    type: 'detail',
                    itemId: screen.itemId,
                    returnTab: screen.returnTab,
                  })
                }
                onUpdateSession={upsertSession}
                onReplay={() => handleReplay(ITEMS_BY_ID[screen.itemId])}
                onBrowseMore={() => setScreen({ type: 'tab', tab: 'feed' })}
              />
            )}
        </main>

        {showBottomTabs && (
          <nav className="bg-white border-t border-slate-200 px-1.5 py-1.5 grid grid-cols-5 shrink-0 pb-[max(0.4rem,env(safe-area-inset-bottom))]">
            {(
              [
                { id: 'feed', icon: Store, label: UI.tabs.feed },
                { id: 'sell', icon: Tag, label: UI.tabs.sell },
                {
                  id: 'favorites',
                  icon: Heart,
                  label: UI.tabs.favorites,
                  badge: activeProgress.favorites.length,
                },
                {
                  id: 'chats',
                  icon: MessageCircle,
                  label: UI.tabs.chats,
                  badge: activeChatsCount,
                },
                { id: 'profile', icon: User, label: UI.tabs.profile },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScreen({ type: 'tab', tab: tab.id })}
                  className={`flex flex-col items-center justify-center py-1 rounded-xl transition cursor-pointer relative ${
                    isActive
                      ? 'text-[#002f34] font-bold'
                      : 'text-slate-400 hover:text-slate-600 font-medium'
                  }`}
                >
                  <div className="relative">
                    <Icon
                      className={`w-5 h-5 ${
                        isActive ? 'stroke-[2.5px]' : 'stroke-[1.9px]'
                      }`}
                    />
                    {'badge' in tab && tab.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9.5px] font-extrabold flex items-center justify-center">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10.5px] mt-0.5 leading-tight">
                    {t(tab.label, lang)}
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}

export default App;
