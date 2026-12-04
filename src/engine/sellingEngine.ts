import type {
  BuyerSession,
  ChatMessage,
  Currency,
  LocalizedText,
  SellableItem,
} from '../types/game';
import { formatPrice } from '../utils/currency';

function nowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function roundOffer(price: number): number {
  if (price >= 100000) return Math.round(price / 5000) * 5000;
  if (price >= 10000) return Math.round(price / 200) * 200;
  if (price >= 2000) return Math.round(price / 50) * 50;
  return Math.round(price / 20) * 20;
}

const BUYER_PROFILES: {
  type: BuyerSession['buyerType'];
  name: LocalizedText;
  openPct: number;
  maxPct: number;
  detectChance: number;
}[] = [
  {
    type: 'flipper',
    name: { uk: 'Ігор Перекуп', en: 'Ihor Flipper' },
    openPct: 0.65,
    maxPct: 0.84,
    detectChance: 0.45,
  },
  {
    type: 'detective',
    name: { uk: 'Олег Допитливий', en: 'Oleg Inspector' },
    openPct: 0.78,
    maxPct: 0.94,
    detectChance: 0.78,
  },
  {
    type: 'student',
    name: { uk: 'Аня Студентка', en: 'Anya Student' },
    openPct: 0.75,
    maxPct: 0.92,
    detectChance: 0.18,
  },
  {
    type: 'whale',
    name: { uk: 'Максим Без Торгу', en: 'Maksym CashBuyer' },
    openPct: 0.92,
    maxPct: 1.05,
    detectChance: 0.12,
  },
  {
    type: 'aggressive',
    name: { uk: 'Віталік Нахаба', en: 'Vitalik Pushy' },
    openPct: 0.55,
    maxPct: 0.78,
    detectChance: 0.35,
  },
];

export function createBuyerSession(
  item: SellableItem,
  askingPriceUah: number,
  honestListing: boolean,
  currency: Currency
): BuyerSession {
  const profile =
    BUYER_PROFILES[Math.floor(Math.random() * BUYER_PROFILES.length)];

  // If honest listing on gray item, buyers expect a discount off full retail
  const effectiveBase =
    item.legality === 'gray_sketchy' && honestListing
      ? Math.min(askingPriceUah, Math.round(item.marketValueUah * 0.78))
      : askingPriceUah;

  const initialOffer = roundOffer(effectiveBase * profile.openPct);
  const shownOffer = formatPrice(initialOffer, currency);

  const greetingMap: Record<BuyerSession['buyerType'], LocalizedText> = {
    flipper: {
      uk: `Здоров! Заберу «${item.title.uk}» сьогодні без зайвих питань за ${shownOffer}. По рукам?`,
      en: `Yo! I’ll grab "${item.title.en}" today zero hassle for ${shownOffer}. Deal?`,
    },
    detective: {
      uk: `Добрий день! Цікавить лот. Усе точно без прихованих дефектів? Готовий обговорити ціну біля ${shownOffer}.`,
      en: `Hello! Interested in your listing. Any hidden defects I should know about? Thinking around ${shownOffer}.`,
    },
    student: {
      uk: `Привіт! Дуже хочу взяти, але бюджет обмежений — чи віддасте за ${shownOffer}? 🥺`,
      en: `Hi! Really want this, just on a tight student budget — could you take ${shownOffer}? 🥺`,
    },
    whale: {
      uk: `Вітаю. Заберу хоч зараз, якщо стан реально топ. Пропоную ${shownOffer} і одразу скидаю оплату.`,
      en: `Hello. Ready to buy right now if condition is solid. Offering ${shownOffer} instant transfer.`,
    },
    aggressive: {
      uk: `Алло! Ціна космос, за ${shownOffer} заберу прямо зараз поки я добрий!`,
      en: `Yo! Price is insane, I’ll give you ${shownOffer} right now take it or leave it!`,
    },
  };

  const messages: ChatMessage[] = [
    {
      id: makeId('sys-sell'),
      sender: 'system',
      text: {
        uk: `Ви виставили «${item.title.uk}» за ${formatPrice(askingPriceUah, currency)}`,
        en: `You listed "${item.title.en}" for ${formatPrice(askingPriceUah, currency)}`,
      },
      timestamp: nowTime(),
    },
    {
      id: makeId('buy-1'),
      sender: 'seller', // reuse left-side bubble for incoming buyer
      text: greetingMap[profile.type],
      timestamp: nowTime(),
    },
  ];

  return {
    id: makeId('bs'),
    sellItemId: item.id,
    title: item.title,
    image: item.image,
    legality: item.legality,
    honestListing,
    askingPriceUah,
    costUah: item.costUah,
    buyerName: profile.name,
    buyerType: profile.type,
    buyerMood: profile.type === 'aggressive' ? 50 : 75,
    buyerOfferUah: initialOffer,
    turns: 0,
    messages,
    status: 'active',
    updatedAt: Date.now(),
  };
}

export type SellerReplyAction =
  | 'hold_firm'
  | 'small_discount'
  | 'pitch_bonus'
  | 'accept_offer'
  | 'block_buyer';

export function applySellerAction(
  session: BuyerSession,
  item: SellableItem,
  action: SellerReplyAction,
  currency: Currency
): BuyerSession {
  const profile =
    BUYER_PROFILES.find((p) => p.type === session.buyerType) ?? BUYER_PROFILES[0];

  const makePlayerBubble = (uk: string, en: string): ChatMessage => ({
    id: makeId('me-sel'),
    sender: 'player',
    text: { uk, en },
    timestamp: nowTime(),
    isRead: true,
  });

  const makeBuyerBubble = (uk: string, en: string): ChatMessage => ({
    id: makeId('buy'),
    sender: 'seller',
    text: { uk, en },
    timestamp: nowTime(),
  });

  if (action === 'block_buyer') {
    const pMsg = makePlayerBubble(
      'За такі копійки шукайте в іншому місці! До побачення.',
      'Go look somewhere else for pennies! Bye.'
    );
    const bMsg = makeBuyerBubble(
      'Ну і сиди зі своїм товаром пів року! ЧС!',
      'Enjoy sitting on it for 6 months! Blocked!'
    );
    return {
      ...session,
      messages: [...session.messages, pMsg, bMsg],
      status: 'walked',
      updatedAt: Date.now(),
    };
  }

  if (action === 'accept_offer') {
    // Check if sketchy hidden flaw gets busted at inspection!
    const busted =
      item.legality === 'gray_sketchy' &&
      !session.honestListing &&
      Math.random() < profile.detectChance * 0.7;

    const pMsg = makePlayerBubble(
      `Домовились! Забирайте за ${formatPrice(session.buyerOfferUah, currency)} 🤝`,
      `Deal! Take it for ${formatPrice(session.buyerOfferUah, currency)} 🤝`
    );

    if (busted) {
      const bMsg = makeBuyerBubble(
        `СТОП! Я пробив серійник/історію перед оплатою: «${item.hiddenFlaw?.uk}»! Ти хотів мене розвести?! Скарга і бан! 🚫`,
        `HOLD ON! I checked the serial/history: "${item.hiddenFlaw?.en}"! Trying to scam me?! Reported & blocked! 🚫`
      );
      return {
        ...session,
        messages: [...session.messages, pMsg, bMsg],
        status: 'busted',
        profitUah: -Math.round(session.costUah * 0.15),
        updatedAt: Date.now(),
      };
    }

    const profitUah = session.buyerOfferUah - session.costUah;
    const bMsg = makeBuyerBubble(
      'Супер, оплатив! Дякую за швидку угоду! 🎉',
      'Awesome, payment sent! Thanks for the fast deal! 🎉'
    );
    return {
      ...session,
      messages: [...session.messages, pMsg, bMsg],
      status: 'sold',
      profitUah,
      updatedAt: Date.now(),
    };
  }

  const nextTurns = session.turns + 1;
  let newMood = session.buyerMood;
  let newOffer = session.buyerOfferUah;
  let pMsg: ChatMessage;

  if (action === 'hold_firm') {
    newMood = Math.max(0, newMood - 20);
    newOffer = Math.min(
      session.askingPriceUah,
      roundOffer(session.buyerOfferUah * 1.09)
    );
    pMsg = makePlayerBubble(
      'Ціна і так чесна, дешевше віддати не можу. Піднімайте ставку!',
      'Price is already fair, can’t go lower. Raise your offer!'
    );
  } else if (action === 'small_discount') {
    newMood = Math.min(100, newMood + 8);
    newOffer = Math.min(
      session.askingPriceUah,
      roundOffer((session.buyerOfferUah + session.askingPriceUah) / 2)
    );
    pMsg = makePlayerBubble(
      `Окей, готовий піти назустріч — забирайте за ${formatPrice(newOffer, currency)}?`,
      `Alright, I can meet you halfway — how about ${formatPrice(newOffer, currency)}?`
    );
  } else {
    // pitch_bonus
    newMood = Math.min(100, newMood + 15);
    newOffer = Math.min(
      session.askingPriceUah,
      roundOffer(session.buyerOfferUah * 1.14)
    );
    pMsg = makePlayerBubble(
      'За цю ціну ще й упакую ідеально та доставку/аксесуар візьму на себе!',
      'At that price I’ll pack it extra safe and cover shipping/accessories!'
    );
  }

  // Random detective bust mid-chat if dishonest gray item
  if (
    item.legality === 'gray_sketchy' &&
    !session.honestListing &&
    nextTurns >= 2 &&
    Math.random() < profile.detectChance * 0.55
  ) {
    const bMsg = makeBuyerBubble(
      `Ей, я щойно перевірив деталі і виявив: «${item.hiddenFlaw?.uk}»! Навіщо приховувати?! Відмовляюсь і кидаю скаргу!`,
      `Hey, I just ran a check and found: "${item.hiddenFlaw?.en}"! Why hide it?! Walking away and reporting!`
    );
    return {
      ...session,
      turns: nextTurns,
      messages: [...session.messages, pMsg, bMsg],
      status: 'busted',
      profitUah: -Math.round(session.costUah * 0.15),
      updatedAt: Date.now(),
    };
  }

  // Buyer walks away if mood drops too low or too many turns
  if (newMood <= 15 || nextTurns >= 5) {
    const bMsg = makeBuyerBubble(
      'Ні, задорого і довго. Знайду інше оголошення, удачі!',
      'Nah, too pricey and taking too long. I’ll find another seller!'
    );
    return {
      ...session,
      turns: nextTurns,
      buyerMood: 0,
      messages: [...session.messages, pMsg, bMsg],
      status: 'walked',
      updatedAt: Date.now(),
    };
  }

  const maxBuyerWilling = roundOffer(session.askingPriceUah * profile.maxPct);
  newOffer = Math.min(newOffer, maxBuyerWilling);

  const bMsg = makeBuyerBubble(
    `Гаразд, піднімаю свою пропозицію до ${formatPrice(newOffer, currency)}. Беремо?`,
    `Alright, bumping my offer up to ${formatPrice(newOffer, currency)}. Deal?`
  );

  return {
    ...session,
    turns: nextTurns,
    buyerMood: newMood,
    buyerOfferUah: newOffer,
    messages: [...session.messages, pMsg, bMsg],
    updatedAt: Date.now(),
  };
}
