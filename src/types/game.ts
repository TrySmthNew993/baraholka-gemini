export type Language = 'uk' | 'en';
export type Currency = 'UAH' | 'EUR';
export type GameMode = 'free' | 'career';

export interface LocalizedText {
  uk: string;
  en: string;
}

export type CategoryId =
  | 'all'
  | 'electronics'
  | 'cars'
  | 'real_estate'
  | 'home'
  | 'fashion'
  | 'hobby'
  | 'vintage';

export type ItemClass = 'budget' | 'mid' | 'luxury';
export type ItemTier = 1 | 2 | 3 | 4;

export type ConditionId = 'like_new' | 'good' | 'fair' | 'for_parts';

export type ItemTag =
  | 'negotiable'
  | 'urgent'
  | 'no_haggle'
  | 'delivery'
  | 'pickup_only';

export type SellerPersonality =
  | 'reseller'
  | 'student'
  | 'grandma'
  | 'geek'
  | 'tired'
  | 'weirdo'
  | 'parent'
  | 'hipster'
  | 'aggressive';

export type OutcomeType =
  | 'steal'
  | 'deal'
  | 'bonus'
  | 'barter'
  | 'exposed'
  | 'secret'
  | 'blocked'
  | 'snatched';

export type ChoiceTone =
  | 'polite'
  | 'detective'
  | 'bold'
  | 'funny'
  | 'barter'
  | 'fast'
  | 'walkaway'
  | 'accept';

export type InspectionType = 'vin' | 'registry' | 'tech_diag' | 'detail_scan';

export interface InspectionFinding {
  id: string;
  severity: 'clean' | 'minor' | 'major' | 'scam';
  title: LocalizedText;
  detail: LocalizedText;
  /** Extra discount % unlocked when confronting seller with this finding */
  leveragePct: number;
  /** Player's confrontation message */
  confrontMessage: LocalizedText;
  /** Seller's reaction to being confronted */
  sellerReaction: LocalizedText;
}

export interface SellerProfile {
  name: LocalizedText;
  avatarColor: string;
  initials: string;
  rating: number;
  dealsCount: number;
  memberSince: string;
  responseSpeed: LocalizedText;
  personality: SellerPersonality;
  badge: LocalizedText;
  initialPatience: number; // 0-100
}

export interface DialogueOutcome {
  type: OutcomeType;
  title: LocalizedText;
  summary: LocalizedText;
  finalPriceUah?: number;
  bonusValueUah?: number;
}

export interface DialogueChoice {
  id: string;
  tone: ChoiceTone;
  label: LocalizedText;
  playerMessage: LocalizedText;
  nextNodeId: string;
  patienceDelta?: number;
  priceDeltaPct?: number;
  risky?: boolean;
}

export interface DialogueNode {
  id: string;
  sellerMessage: LocalizedText;
  sellerFollowUp?: LocalizedText;
  choices?: DialogueChoice[];
  allowOffer?: boolean;
  outcome?: DialogueOutcome;
  setPricePct?: number;
}

export interface MarketplaceItem {
  id: string;
  title: LocalizedText;
  category: Exclude<CategoryId, 'all'>;
  itemClass?: ItemClass;
  tier?: ItemTier;
  priceUah: number;
  minPriceUah: number;
  stealPriceUah: number;
  condition: ConditionId;
  location: LocalizedText;
  postedAt: LocalizedText;
  views: number;
  tags: ItemTag[];
  description: LocalizedText;
  clueHint: LocalizedText;
  image: string;
  seller: SellerProfile;
  /** Optional hand-crafted dialogue nodes (used as Opening/Flavor + fallback) */
  dialogue: Record<string, DialogueNode>;
  startNodeId: string;
  /** Optional custom inspection findings for this specific item */
  customFindings?: InspectionFinding[];
  /** Optional bonus item name the seller can throw in */
  bonusGiftName?: LocalizedText;
  /** Optional barter item suggestion */
  barterTargetName?: LocalizedText;
}

export interface ChatMessage {
  id: string;
  sender: 'seller' | 'player' | 'system';
  text: LocalizedText;
  timestamp: string;
  offerPriceUah?: number;
  isRead?: boolean;
}

export interface NegotiationSession {
  itemId: string;
  /** Procedural session seed for replay variety */
  seed: number;
  /** Current stage (1..5+) */
  stage: number;
  /** Total dialogue turns taken */
  turns: number;
  /** Dynamic mood/urgency modifier rolled for this run */
  urgencyBonus: number;
  /** Whether inspection mini-game has been run */
  inspectionDone: boolean;
  /** Finding revealed by the inspection mini-game */
  revealedFinding?: InspectionFinding;
  /** Whether player already confronted seller with the finding */
  confrontedFinding?: boolean;
  /** Whether walk-away bluff was already used */
  walkawayUsed?: boolean;
  /** Whether a random mid-chat event already fired */
  eventFired?: boolean;
  /** Effective floor price for this specific replay run */
  effectiveMinPriceUah: number;
  /** Stateful Gemini Interactions API ID for multi-turn memory */
  geminiInteractionId?: string;
  currentNodeId: string;
  currentPriceUah: number;
  patience: number; // 0-100
  offersMade: number;
  messages: ChatMessage[];
  status: 'active' | 'finished';
  outcome?: {
    type: OutcomeType;
    title: LocalizedText;
    summary: LocalizedText;
    finalPriceUah: number;
    savedUah: number;
    discountPct: number;
    commissionEarnedUah?: number;
    completedAt: number;
  };
  updatedAt: number;
}

export type SellLegality = 'legal_new' | 'legal_old' | 'gray_sketchy';

export interface SellableItem {
  id: string;
  title: LocalizedText;
  legality: SellLegality;
  costUah: number;
  marketValueUah: number;
  image: string;
  hiddenFlaw?: LocalizedText;
  fromPurchased?: boolean;
  isCustom?: boolean;
  category?: Exclude<CategoryId, 'all'>;
  condition?: ConditionId;
  description?: LocalizedText;
  location?: LocalizedText;
}

export interface BuyerSession {
  id: string;
  sellItemId: string;
  title: LocalizedText;
  image: string;
  legality: SellLegality;
  honestListing: boolean;
  askingPriceUah: number;
  costUah: number;
  buyerName: LocalizedText;
  buyerType: 'flipper' | 'detective' | 'student' | 'whale' | 'aggressive';
  buyerMood: number;
  buyerOfferUah: number;
  turns: number;
  messages: ChatMessage[];
  status: 'active' | 'sold' | 'walked' | 'busted';
  postSaleState?: 'none' | 'questioning' | 'resolved';
  hiddenFlaw?: LocalizedText;
  profitUah?: number;
  updatedAt: number;
}

export interface ModeProgress {
  favorites: string[];
  sessions: Record<string, NegotiationSession>;
  unlockedOutcomes: OutcomeType[];
  completedItemIds: string[];
  totalSavedUah: number;
  dealsClosed: number;
  careerCapitalUah: number;
  careerCommissionUah: number;
  buyerSessions: Record<string, BuyerSession>;
  totalResellProfitUah: number;
  customSellables?: SellableItem[];
}

export interface GameState {
  language: Language;
  currency: Currency;
  mode: GameMode;
  free: ModeProgress;
  career: ModeProgress;
}
