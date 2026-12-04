import { useCallback, useEffect, useState } from 'react';
import type {
  BuyerSession,
  Currency,
  GameMode,
  GameState,
  Language,
  ModeProgress,
  NegotiationSession,
  OutcomeType,
  SellableItem,
} from '../types/game';

const STORAGE_KEY = 'baraholka_pro_state_v2';

function createEmptyProgress(): ModeProgress {
  return {
    favorites: [],
    sessions: {},
    unlockedOutcomes: [],
    completedItemIds: [],
    totalSavedUah: 0,
    dealsClosed: 0,
    careerCapitalUah: 0,
    careerCommissionUah: 0,
    buyerSessions: {},
    totalResellProfitUah: 0,
    customSellables: [],
  };
}

const DEFAULT_STATE: GameState = {
  language: 'uk',
  currency: 'UAH',
  mode: 'free',
  free: createEmptyProgress(),
  career: createEmptyProgress(),
};

function loadInitialState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      free: { ...createEmptyProgress(), ...(parsed.free ?? {}) },
      career: { ...createEmptyProgress(), ...(parsed.career ?? {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function recomputeStats(
  sessions: Record<string, NegotiationSession>,
  prevOutcomes: OutcomeType[],
  prevCompleted: string[]
) {
  const outcomeSet = new Set<OutcomeType>(prevOutcomes);
  const completedSet = new Set<string>(prevCompleted);
  let totalSavedUah = 0;
  let dealsClosed = 0;
  let careerCommissionUah = 0;

  for (const s of Object.values(sessions)) {
    if (s.status === 'finished' && s.outcome) {
      outcomeSet.add(s.outcome.type);
      completedSet.add(s.itemId);
      totalSavedUah += s.outcome.savedUah;
      careerCommissionUah += s.outcome.commissionEarnedUah ?? 0;
      if (s.outcome.type !== 'blocked' && s.outcome.type !== 'snatched') {
        dealsClosed += 1;
      }
    }
  }

  return {
    unlockedOutcomes: Array.from(outcomeSet),
    completedItemIds: Array.from(completedSet),
    totalSavedUah,
    dealsClosed,
    careerCapitalUah: careerCommissionUah,
    careerCommissionUah,
  };
}

export function useGameState() {
  const [state, setState] = useState<GameState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const setCurrency = useCallback((currency: Currency) => {
    setState((prev) => ({ ...prev, currency }));
  }, []);

  const setMode = useCallback((mode: GameMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const toggleFavorite = useCallback((itemId: string) => {
    setState((prev) => {
      const m = prev.mode;
      const cur = prev[m];
      const exists = cur.favorites.includes(itemId);
      const favorites = exists
        ? cur.favorites.filter((id) => id !== itemId)
        : [...cur.favorites, itemId];
      return { ...prev, [m]: { ...cur, favorites } };
    });
  }, []);

  const upsertSession = useCallback((session: NegotiationSession) => {
    setState((prev) => {
      const m = prev.mode;
      const cur = prev[m];
      const nextSessions = {
        ...cur.sessions,
        [session.itemId]: session,
      };
      const stats = recomputeStats(
        nextSessions,
        cur.unlockedOutcomes,
        cur.completedItemIds
      );
      return {
        ...prev,
        [m]: {
          ...cur,
          sessions: nextSessions,
          ...stats,
        },
      };
    });
  }, []);

  const upsertBuyerSession = useCallback((buyerSession: BuyerSession) => {
    setState((prev) => {
      const m = prev.mode;
      const cur = prev[m];
      const nextBuyerSessions = {
        ...(cur.buyerSessions ?? {}),
        [buyerSession.id]: buyerSession,
      };
      let totalResellProfitUah = 0;
      for (const bs of Object.values(nextBuyerSessions)) {
        if (bs.status === 'sold' || bs.status === 'busted') {
          totalResellProfitUah += bs.profitUah ?? 0;
        }
      }
      const nextCapital = Math.max(
        0,
        cur.careerCommissionUah + totalResellProfitUah
      );
      return {
        ...prev,
        [m]: {
          ...cur,
          buyerSessions: nextBuyerSessions,
          totalResellProfitUah,
          careerCapitalUah: nextCapital,
        },
      };
    });
  }, []);

  const addCustomSellable = useCallback((item: SellableItem) => {
    setState((prev) => {
      const m = prev.mode;
      const cur = prev[m];
      return {
        ...prev,
        [m]: {
          ...cur,
          customSellables: [item, ...(cur.customSellables ?? [])],
        },
      };
    });
  }, []);

  const resetCurrentMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      [prev.mode]: createEmptyProgress(),
    }));
  }, []);

  const activeProgress = state[state.mode];

  return {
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
  };
}
