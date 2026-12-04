import type {
  ChatMessage,
  Currency,
  DialogueChoice,
  GameMode,
  LocalizedText,
  MarketplaceItem,
  NegotiationSession,
  OutcomeType,
  SellerPersonality,
} from '../types/game';
import { formatPrice } from '../utils/currency';
import {
  getSellerReactionText,
  maybeRollMidEvent,
  rollInspectionFinding,
  seededRandom,
} from './proceduralEngine';

function nowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function roundPriceUah(price: number): number {
  if (price <= 0) return 0;
  if (price >= 1000000) return Math.round(price / 25000) * 25000;
  if (price >= 100000) return Math.round(price / 2500) * 2500;
  if (price >= 10000) return Math.round(price / 200) * 200;
  if (price >= 2000) return Math.round(price / 50) * 50;
  if (price >= 500) return Math.round(price / 25) * 25;
  return Math.round(price / 10) * 10;
}

export function clampPatience(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

const BLOCK_MESSAGES: Record<SellerPersonality, LocalizedText> = {
  reseller: {
    uk: 'За такі копійки йди на базар, братику. Усе, не трать мій час. ЧС.',
    en: 'For pennies like that go hit a flea bin, bro. Stop wasting my time. Blocked.',
  },
  student: {
    uk: 'Бро, я і так на мілині, куди ще дешевше?? Все, я спати, удачі.',
    en: 'Bro I’m already broke, how much lower?? I’m out, blocked.',
  },
  grandma: {
    uk: 'Ой, молодий чоловіче, совісті у вас нема! Не буду я з вами балакати. Прощавайте!',
    en: 'Oh my word, have you no shame! I won’t talk to rude folks. Goodbye!',
  },
  geek: {
    uk: 'Ти явно не розумієшся на ринковій вартості. Діалог закрито. Бан.',
    en: 'You clearly have zero grasp of market value. Thread closed. Blocked.',
  },
  tired: {
    uk: 'Мені простіше залишити це собі, ніж далі переписуватись. До побачення.',
    en: 'Honestly it’s easier to keep it than keep texting. Bye.',
  },
  weirdo: {
    uk: 'Твоя аура мені не підходить. Ця річ не хоче до тебе йти. Прощавай.',
    en: 'Your aura is completely off. This item refuses to go to you. Farewell.',
  },
  parent: {
    uk: 'У мене дитина плаче, а ви тут копійки торгуєте! Все, не пишіть сюди більше.',
    en: 'My toddler is screaming and you’re lowballing me?! Do not message me again.',
  },
  hipster: {
    uk: 'Сорі, але цей вайб занадто токсичний. Краще залишу собі в колекцію.',
    en: 'Sorry, this energy is way too toxic. I’ll just keep it in my archive.',
  },
  aggressive: {
    uk: 'Ти кого лічиш, розумник?! Іди нафіг з такими пропозиціями, не пиши сюди більше! ЧС!',
    en: 'Who do you think you’re talking to?! Get lost with that nonsense, blocked!',
  },
};

const SNATCHED_MESSAGES: Record<SellerPersonality, LocalizedText> = {
  reseller: {
    uk: 'Поки ти думав, нормальний клієнт уже дав завдаток без торгу. Бувай!',
    en: 'While you hesitated, another buyer paid a deposit at asking price. Later!',
  },
  student: {
    uk: 'Ой, сорі! Тільки що написав знайомий і забрав прямо зараз без торгу 😅',
    en: 'Oops sorry! A friend just texted and grabbed it for asking price right now 😅',
  },
  grandma: {
    uk: 'Ой, сусідка щойно зайшла на чай і забрала онукові. Вибачте, не встигли!',
    en: 'Oh dear, my neighbor just popped in and bought it! Sorry, too late!',
  },
  geek: {
    uk: 'Лот продано на профільному форумі за повний прайс. Треба було вирішувати швидше.',
    en: 'Sold on a forum for full asking price. Should have moved faster.',
  },
  tired: {
    uk: 'Хтось щойно мовчки натиснув «Купити» без жодного повідомлення. Рай. Продано.',
    en: 'Someone just silently clicked Buy without a single message. Bliss. Sold.',
  },
  weirdo: {
    uk: 'Всесвіт прислав іншого покупця — він навіть не питав про знижку. Річ пішла до нього.',
    en: 'The universe sent another buyer who didn’t even haggle. It belongs to them now.',
  },
  parent: {
    uk: 'Вибачте, вже забрали без зайвих питань!',
    en: 'Sorry, someone just picked it up with zero hassle!',
  },
  hipster: {
    uk: 'Сорі, знайомий щойно перехопив. Хто перший — того й річ.',
    en: 'Sorry, a friend just claimed it. First come, first served.',
  },
  aggressive: {
    uk: 'Поки ти тут м’явся і торгувався, нормальний пацан приїхав і мовчки забрав. Гуляй!',
    en: 'While you were whining about the price, a real buyer came and paid cash. Beat it!',
  },
};

const ACCEPT_MESSAGES: Record<SellerPersonality, LocalizedText> = {
  reseller: {
    uk: 'Ладно, забирай, ти реально жорсткий перемовник. Оформляємо, поки я не передумав!',
    en: 'Fine, take it, you drive a hard bargain. Let’s close before I change my mind!',
  },
  student: {
    uk: 'Ех, по руках! Закриваємо угоду, відправляю/зустрічаємось сьогодні!',
    en: 'Deal! Let’s wrap this up today!',
  },
  grandma: {
    uk: 'Добре, сонечко, нехай вам служить! Добра людина — не шкода й поступитися.',
    en: 'Alright sweetheart, may it serve you well! Happy to give a discount to a nice person.',
  },
  geek: {
    uk: 'Окей, аргументована ціна. Бачу, річ потрапить у правильні руки. Домовились.',
    en: 'Alright, fair valuation. Glad it’s going to someone who appreciates it. Deal.',
  },
  tired: {
    uk: 'Згода. Просто закриваємо угоду нарешті, я вже пакую/готую документи.',
    en: 'Agreed. Let’s just finalize this already.',
  },
  weirdo: {
    uk: 'Цікава цифра... у ній є гармонія. Добре, забирай!',
    en: 'Interesting number... it has good energy. Fine, it’s yours!',
  },
  parent: {
    uk: 'Домовились! Раді, що так швидко і по суті вирішили.',
    en: 'Deal! Glad we settled this quickly and cleanly.',
  },
  hipster: {
    uk: 'По руках. Головне, щоб річ жила далі, а не припадала пилом.',
    en: 'You got it. All that matters is that it gets a second life.',
  },
  aggressive: {
    uk: 'Добре, забирай, тільки без зайвих питань на пошті й оглядів по дві години!',
    en: 'Fine, take it, just don’t waste two hours inspecting every millimeter!',
  },
};

export function createInitialSession(item: MarketplaceItem): NegotiationSession {
  const seed = Math.floor(Math.random() * 1000000) + 1;
  const rng = seededRandom(seed);

  // Replay variability: +/- 10 patience, +/- 5% floor variance
  const urgencyBonus = Math.round((rng() - 0.5) * 16);
  const floorVariance = 0.95 + rng() * 0.1; // 0.95..1.05
  const effectiveMinPriceUah = roundPriceUah(item.minPriceUah * floorVariance);

  const startNode = item.dialogue[item.startNodeId];
  const messages: ChatMessage[] = [
    {
      id: makeId('sys'),
      sender: 'system',
      text: {
        uk: `Ви відкрили чат щодо «${item.title.uk}»`,
        en: `You started a chat about "${item.title.en}"`,
      },
      timestamp: nowTime(),
    },
    {
      id: makeId('sel'),
      sender: 'seller',
      text: startNode.sellerMessage,
      timestamp: nowTime(),
    },
  ];

  if (startNode.sellerFollowUp) {
    messages.push({
      id: makeId('sel2'),
      sender: 'seller',
      text: startNode.sellerFollowUp,
      timestamp: nowTime(),
    });
  }

  return {
    itemId: item.id,
    seed,
    stage: 1,
    turns: 0,
    urgencyBonus,
    inspectionDone: false,
    effectiveMinPriceUah,
    currentNodeId: item.startNodeId,
    currentPriceUah: item.priceUah,
    patience: clampPatience(item.seller.initialPatience + urgencyBonus),
    offersMade: 0,
    messages,
    status: 'active',
    updatedAt: Date.now(),
  };
}

function calculateCommissionUah(
  item: MarketplaceItem,
  type: OutcomeType,
  savedUah: number
): number {
  if (type === 'blocked' || type === 'snatched') return 0;
  if (type === 'exposed') {
    return Math.max(500, Math.round(item.priceUah * 0.12));
  }
  if (type === 'steal' || type === 'secret') {
    return Math.round(savedUah * 1.15);
  }
  return Math.max(0, Math.round(savedUah));
}

function buildOutcomeSummary(
  item: MarketplaceItem,
  type: OutcomeType,
  title: LocalizedText,
  summary: LocalizedText,
  finalPriceUah: number,
  bonusValueUah = 0,
  mode: GameMode = 'free'
): NonNullable<NegotiationSession['outcome']> {
  let savedUah = 0;
  if (
    type === 'steal' ||
    type === 'deal' ||
    type === 'bonus' ||
    type === 'barter' ||
    type === 'secret'
  ) {
    savedUah = Math.max(0, item.priceUah - finalPriceUah) + bonusValueUah;
  } else if (type === 'exposed') {
    savedUah = Math.round(item.priceUah * 0.35);
  }

  const discountPct =
    type === 'blocked' || type === 'snatched' || type === 'exposed'
      ? 0
      : Math.max(
          0,
          Math.round(((item.priceUah - finalPriceUah) / item.priceUah) * 100)
        );

  const commissionEarnedUah =
    mode === 'career' ? calculateCommissionUah(item, type, savedUah) : 0;

  return {
    type,
    title,
    summary,
    finalPriceUah,
    savedUah,
    discountPct,
    commissionEarnedUah,
    completedAt: Date.now(),
  };
}

export function runInspectionOnSession(
  item: MarketplaceItem,
  session: NegotiationSession
): NegotiationSession {
  if (session.inspectionDone) return session;
  const finding = rollInspectionFinding(item, session.seed);
  const sysMsg: ChatMessage = {
    id: makeId('insp'),
    sender: 'system',
    text: {
      uk: `🔍 ${finding.title.uk} — ${finding.detail.uk}`,
      en: `🔍 ${finding.title.en} — ${finding.detail.en}`,
    },
    timestamp: nowTime(),
  };

  return {
    ...session,
    inspectionDone: true,
    revealedFinding: finding,
    messages: [...session.messages, sysMsg],
    updatedAt: Date.now(),
  };
}

export function applyDialogueChoice(
  item: MarketplaceItem,
  session: NegotiationSession,
  choice: DialogueChoice,
  mode: GameMode = 'free'
): { updatedSession: NegotiationSession; sellerReplies: ChatMessage[] } {
  const playerMsg: ChatMessage = {
    id: makeId('usr'),
    sender: 'player',
    text: choice.playerMessage,
    timestamp: nowTime(),
    isRead: true,
  };

  const newPatience = clampPatience(session.patience + (choice.patienceDelta ?? 0));
  let newPriceUah = session.currentPriceUah;

  if (choice.priceDeltaPct) {
    newPriceUah = roundPriceUah(newPriceUah * (1 + choice.priceDeltaPct / 100));
  }

  const nextNode = item.dialogue[choice.nextNodeId];
  if (!nextNode) {
    throw new Error(`Missing dialogue node "${choice.nextNodeId}" in item "${item.id}"`);
  }

  if (nextNode.setPricePct !== undefined) {
    newPriceUah = roundPriceUah(item.priceUah * (nextNode.setPricePct / 100));
  }

  const sellerReplies: ChatMessage[] = [];
  const nextTurns = session.turns + 1;
  const nextStage = Math.min(5, session.stage + 1);

  if (newPatience <= 0 && !nextNode.outcome) {
    sellerReplies.push({
      id: makeId('sel-blk'),
      sender: 'seller',
      text: BLOCK_MESSAGES[item.seller.personality],
      timestamp: nowTime(),
    });

    const outcome = buildOutcomeSummary(
      item,
      'blocked',
      { uk: 'Вас заблоковано!', en: 'You Got Blocked!' },
      {
        uk: 'Терпіння продавця лопнуло. Іноді краще трохи пом’якшити тон!',
        en: 'The seller ran out of patience. Sometimes a softer approach pays off!',
      },
      item.priceUah,
      0,
      mode
    );

    return {
      updatedSession: {
        ...session,
        turns: nextTurns,
        stage: nextStage,
        currentNodeId: choice.nextNodeId,
        currentPriceUah: newPriceUah,
        patience: 0,
        messages: [...session.messages, playerMsg],
        status: 'finished',
        outcome,
        updatedAt: Date.now(),
      },
      sellerReplies,
    };
  }

  sellerReplies.push({
    id: makeId('sel'),
    sender: 'seller',
    text: nextNode.sellerMessage,
    timestamp: nowTime(),
  });

  if (nextNode.sellerFollowUp) {
    sellerReplies.push({
      id: makeId('sel2'),
      sender: 'seller',
      text: nextNode.sellerFollowUp,
      timestamp: nowTime(),
    });
  }

  if (nextNode.outcome) {
    const finalPrice =
      nextNode.outcome.finalPriceUah !== undefined
        ? nextNode.outcome.finalPriceUah
        : newPriceUah;
    const outcome = buildOutcomeSummary(
      item,
      nextNode.outcome.type,
      nextNode.outcome.title,
      nextNode.outcome.summary,
      finalPrice,
      nextNode.outcome.bonusValueUah ?? 0,
      mode
    );

    return {
      updatedSession: {
        ...session,
        turns: nextTurns,
        stage: nextStage,
        currentNodeId: choice.nextNodeId,
        currentPriceUah: finalPrice,
        patience: newPatience,
        messages: [...session.messages, playerMsg],
        status: 'finished',
        outcome,
        updatedAt: Date.now(),
      },
      sellerReplies,
    };
  }

  return {
    updatedSession: {
      ...session,
      turns: nextTurns,
      stage: nextStage,
      currentNodeId: choice.nextNodeId,
      currentPriceUah: newPriceUah,
      patience: newPatience,
      messages: [...session.messages, playerMsg],
      status: 'active',
      updatedAt: Date.now(),
    },
    sellerReplies,
  };
}

export interface DynamicActionInput {
  kind:
    | 'confront_finding'
    | 'polite'
    | 'funny'
    | 'bold'
    | 'barter'
    | 'walkaway'
    | 'accept';
  playerMessage: LocalizedText;
}

export function applyDynamicAction(
  item: MarketplaceItem,
  session: NegotiationSession,
  action: DynamicActionInput,
  mode: GameMode = 'free'
): { updatedSession: NegotiationSession; sellerReplies: ChatMessage[] } {
  const playerMsg: ChatMessage = {
    id: makeId('usr-dyn'),
    sender: 'player',
    text: action.playerMessage,
    timestamp: nowTime(),
    isRead: true,
  };

  const nextTurns = session.turns + 1;
  const nextStage = Math.min(5, session.stage + 1);
  const rng = seededRandom(session.seed + nextTurns * 97);
  const sellerReplies: ChatMessage[] = [];

  // Accept current price
  if (action.kind === 'accept') {
    const finalPrice = session.currentPriceUah;
    const isSteal = finalPrice <= item.stealPriceUah;
    const type: OutcomeType = isSteal ? 'steal' : 'deal';
    sellerReplies.push({
      id: makeId('sel-acc'),
      sender: 'seller',
      text: ACCEPT_MESSAGES[item.seller.personality],
      timestamp: nowTime(),
    });
    const outcome = buildOutcomeSummary(
      item,
      type,
      isSteal
        ? { uk: 'Снайпер ціни!', en: 'Price Sniper!' }
        : { uk: 'Угоду закрито!', en: 'Deal Closed!' },
      isSteal
        ? {
            uk: 'Багатоетапний торг витиснув максимум можливого!',
            en: 'Multi-round negotiation squeezed out maximum savings!',
          }
        : {
            uk: 'Впевнено дотисли до комфортної знижки і закрили угоду.',
            en: 'Locked in a solid discount after smart negotiation.',
          },
      finalPrice,
      0,
      mode
    );
    return {
      updatedSession: {
        ...session,
        turns: nextTurns,
        stage: nextStage,
        messages: [...session.messages, playerMsg],
        status: 'finished',
        outcome,
        updatedAt: Date.now(),
      },
      sellerReplies,
    };
  }

  let newPatience = session.patience;
  let newPriceUah = session.currentPriceUah;
  let confrontedFinding = session.confrontedFinding;
  let walkawayUsed = session.walkawayUsed;
  let eventFired = session.eventFired;

  if (action.kind === 'confront_finding' && session.revealedFinding) {
    confrontedFinding = true;
    const finding = session.revealedFinding;
    newPatience = clampPatience(newPatience - (finding.severity === 'clean' ? 0 : 8));
    const dropPct = finding.leveragePct;
    newPriceUah = Math.max(
      session.effectiveMinPriceUah,
      roundPriceUah(newPriceUah * (1 - dropPct / 100))
    );

    sellerReplies.push({
      id: makeId('sel-fnd'),
      sender: 'seller',
      text: finding.sellerReaction,
      timestamp: nowTime(),
    });

    if (finding.severity === 'scam') {
      const outcome = buildOutcomeSummary(
        item,
        'exposed',
        { uk: 'Підступ викрито!', en: 'Scam Exposed!' },
        {
          uk: 'Перевірка виявила критичний обман — ви зберегли гроші клієнта!',
          en: 'Inspection uncovered a critical scam — saved your client’s money!',
        },
        0,
        0,
        mode
      );
      return {
        updatedSession: {
          ...session,
          turns: nextTurns,
          stage: nextStage,
          confrontedFinding,
          patience: newPatience,
          messages: [...session.messages, playerMsg],
          status: 'finished',
          outcome,
          updatedAt: Date.now(),
        },
        sellerReplies,
      };
    }
  } else if (action.kind === 'polite') {
    newPatience = clampPatience(newPatience + 8);
    newPriceUah = Math.max(
      session.effectiveMinPriceUah,
      roundPriceUah(newPriceUah * 0.94)
    );
    sellerReplies.push({
      id: makeId('sel-pol'),
      sender: 'seller',
      text: getSellerReactionText(item, 'polite'),
      timestamp: nowTime(),
    });
  } else if (action.kind === 'funny') {
    newPatience = clampPatience(newPatience + 15);
    // 25% chance on high patience to grant bonus gift!
    if (newPatience >= 85 && rng() < 0.35) {
      const gift = item.bonusGiftName ?? {
        uk: 'приємний аксесуар у подарунок',
        en: 'a free accessory bundle',
      };
      newPriceUah = Math.max(
        session.effectiveMinPriceUah,
        roundPriceUah(newPriceUah * 0.92)
      );
      sellerReplies.push({
        id: makeId('sel-bon'),
        sender: 'seller',
        text: {
          uk: `Ахаха, обожнюю таких покупців! Забирай за поточною зниженою ціною та ще й ${gift.uk} у подарунок! 🎁`,
          en: `Hahaha love buyers like you! Take the discounted price PLUS ${gift.en} for free! 🎁`,
        },
        timestamp: nowTime(),
      });
      const outcome = buildOutcomeSummary(
        item,
        'bonus',
        { uk: 'Харизма + Подарунок!', en: 'Charm + Free Bonus!' },
        {
          uk: 'Гарний настрій продавця приніс знижку та цінний бонус у комплекті.',
          en: 'Winning over the seller unlocked a discount plus a free bonus!',
        },
        newPriceUah,
        Math.round(item.priceUah * 0.08),
        mode
      );
      return {
        updatedSession: {
          ...session,
          turns: nextTurns,
          stage: nextStage,
          patience: newPatience,
          currentPriceUah: newPriceUah,
          messages: [...session.messages, playerMsg],
          status: 'finished',
          outcome,
          updatedAt: Date.now(),
        },
        sellerReplies,
      };
    }

    newPriceUah = Math.max(
      session.effectiveMinPriceUah,
      roundPriceUah(newPriceUah * 0.93)
    );
    sellerReplies.push({
      id: makeId('sel-fun'),
      sender: 'seller',
      text: getSellerReactionText(item, 'funny'),
      timestamp: nowTime(),
    });
  } else if (action.kind === 'barter') {
    const succeeds = newPatience >= 50 && rng() < 0.55;
    if (succeeds) {
      const cashPart = roundPriceUah(newPriceUah * 0.55);
      sellerReplies.push({
        id: makeId('sel-bar'),
        sender: 'seller',
        text: {
          uk: 'Слухай, а це реально цікава ідея! Погоджуюсь на обмін з доплатою — по руках! 🔄',
          en: 'Wait, that actually sounds super useful! I’m down for that trade + cash — deal! 🔄',
        },
        timestamp: nowTime(),
      });
      const outcome = buildOutcomeSummary(
        item,
        'barter',
        { uk: 'Майстер бартеру!', en: 'Barter Master!' },
        {
          uk: 'Вигідно обміняли свої речі та зекономили значну суму готівки.',
          en: 'Closed a creative trade deal and saved big on cash!',
        },
        cashPart,
        Math.round(item.priceUah * 0.15),
        mode
      );
      return {
        updatedSession: {
          ...session,
          turns: nextTurns,
          stage: nextStage,
          currentPriceUah: cashPart,
          messages: [...session.messages, playerMsg],
          status: 'finished',
          outcome,
          updatedAt: Date.now(),
        },
        sellerReplies,
      };
    } else {
      newPatience = clampPatience(newPatience - 10);
      newPriceUah = Math.max(
        session.effectiveMinPriceUah,
        roundPriceUah(newPriceUah * 0.95)
      );
      sellerReplies.push({
        id: makeId('sel-nobar'),
        sender: 'seller',
        text: {
          uk: 'Ні, обмін не цікавить — потрібні живі гроші. Але за кретив трохи скину від ціни!',
          en: 'No trades right now — need cash. I’ll knock a tiny bit off the price though!',
        },
        timestamp: nowTime(),
      });
    }
  } else if (action.kind === 'walkaway') {
    walkawayUsed = true;
    const bluffWorks = newPatience >= 35 && rng() < 0.72;
    if (bluffWorks) {
      newPatience = clampPatience(newPatience - 12);
      newPriceUah = Math.max(
        session.effectiveMinPriceUah,
        roundPriceUah(newPriceUah * 0.89)
      );
      sellerReplies.push({
        id: makeId('sel-bluff'),
        sender: 'seller',
        text: {
          uk: 'Зачекай, не поспішай! Якщо забираєш саме у мене — віддам ще дешевше, ось моя крайня цифра!',
          en: 'Wait, hold on! If you buy from me instead, I’ll drop it more — here’s my final cut!',
        },
        timestamp: nowTime(),
      });
    } else {
      sellerReplies.push({
        id: makeId('sel-walkfail'),
        sender: 'seller',
        text: SNATCHED_MESSAGES[item.seller.personality],
        timestamp: nowTime(),
      });
      const outcome = buildOutcomeSummary(
        item,
        'snatched',
        { uk: 'Блеф не спрацював!', en: 'Bluff Called!' },
        {
          uk: 'Продавець не повівся на блеф, і лот миттєво забрав інший покупець.',
          en: 'The seller called your bluff and another buyer grabbed the listing.',
        },
        item.priceUah,
        0,
        mode
      );
      return {
        updatedSession: {
          ...session,
          turns: nextTurns,
          stage: nextStage,
          walkawayUsed,
          messages: [...session.messages, playerMsg],
          status: 'finished',
          outcome,
          updatedAt: Date.now(),
        },
        sellerReplies,
      };
    }
  } else if (action.kind === 'bold') {
    newPatience = clampPatience(newPatience - 24);
    if (newPatience <= 0) {
      sellerReplies.push({
        id: makeId('sel-blk'),
        sender: 'seller',
        text: BLOCK_MESSAGES[item.seller.personality],
        timestamp: nowTime(),
      });
      const outcome = buildOutcomeSummary(
        item,
        'blocked',
        { uk: 'Перетиснули — ЧС!', en: 'Pushed Too Hard — Blocked!' },
        {
          uk: 'Жорсткий тиск остаточно вичерпав терпіння продавця.',
          en: 'Hardball pressure finally broke the seller’s patience.',
        },
        item.priceUah,
        0,
        mode
      );
      return {
        updatedSession: {
          ...session,
          turns: nextTurns,
          stage: nextStage,
          patience: 0,
          messages: [...session.messages, playerMsg],
          status: 'finished',
          outcome,
          updatedAt: Date.now(),
        },
        sellerReplies,
      };
    }
    newPriceUah = Math.max(
      session.effectiveMinPriceUah,
      roundPriceUah(newPriceUah * 0.9)
    );
    sellerReplies.push({
      id: makeId('sel-bld'),
      sender: 'seller',
      text: getSellerReactionText(item, 'bold'),
      timestamp: nowTime(),
    });
  }

  // Maybe trigger a random mid-chat event
  const draftSession: NegotiationSession = {
    ...session,
    turns: nextTurns,
    stage: nextStage,
    patience: newPatience,
    currentPriceUah: newPriceUah,
    confrontedFinding,
    walkawayUsed,
    eventFired,
    messages: [...session.messages, playerMsg],
    status: 'active',
    updatedAt: Date.now(),
  };

  const midEvent = maybeRollMidEvent(draftSession);
  if (midEvent) {
    eventFired = true;
    newPatience = clampPatience(newPatience + midEvent.patienceDelta);
    if (midEvent.priceDeltaPct !== 0) {
      newPriceUah = Math.max(
        session.effectiveMinPriceUah,
        roundPriceUah(newPriceUah * (1 + midEvent.priceDeltaPct / 100))
      );
    }
    sellerReplies.push({
      id: makeId('sel-evt'),
      sender: 'seller',
      text: midEvent.text,
      timestamp: nowTime(),
    });
  }

  // If 6+ turns reached without closing, another buyer might snatch it if patience < 45
  if (nextTurns >= 6 && newPatience < 45) {
    sellerReplies.push({
      id: makeId('sel-timeout'),
      sender: 'seller',
      text: SNATCHED_MESSAGES[item.seller.personality],
      timestamp: nowTime(),
    });
    const outcome = buildOutcomeSummary(
      item,
      'snatched',
      { uk: 'Затягнули переписку!', en: 'Took Too Long!' },
      {
        uk: 'Переписка тривала надто довго — лот перехопили.',
        en: 'You dragged negotiations out too long and lost the listing.',
      },
      item.priceUah,
      0,
      mode
    );
    return {
      updatedSession: {
        ...draftSession,
        patience: newPatience,
        currentPriceUah: newPriceUah,
        eventFired,
        status: 'finished',
        outcome,
      },
      sellerReplies,
    };
  }

  return {
    updatedSession: {
      ...draftSession,
      patience: newPatience,
      currentPriceUah: newPriceUah,
      eventFired,
    },
    sellerReplies,
  };
}

export function applyCustomOffer(
  item: MarketplaceItem,
  session: NegotiationSession,
  offerUah: number,
  displayCurrency: Currency,
  mode: GameMode = 'free'
): { updatedSession: NegotiationSession; sellerReplies: ChatMessage[] } {
  const cleanOfferUah = Math.max(10, Math.round(offerUah));
  const shown = formatPrice(cleanOfferUah, displayCurrency);

  const playerMsg: ChatMessage = {
    id: makeId('usr-offer'),
    sender: 'player',
    offerPriceUah: cleanOfferUah,
    text: {
      uk: `Пропоную ${shown} — заберу без зайвих питань. Домовились?`,
      en: `I can offer ${shown} — quick, painless deal. Shake on it?`,
    },
    timestamp: nowTime(),
    isRead: true,
  };

  const offersMade = session.offersMade + 1;
  const nextTurns = session.turns + 1;
  const nextStage = Math.min(5, session.stage + 1);

  const patienceFactor = (session.patience - 50) / 100;
  const effectiveFloor = Math.round(
    session.effectiveMinPriceUah * (1 - patienceFactor * 0.14)
  );

  // Case 1: Offer is at or above effective floor -> Accepted!
  if (cleanOfferUah >= effectiveFloor || cleanOfferUah >= session.currentPriceUah) {
    const finalPrice = Math.min(cleanOfferUah, session.currentPriceUah);
    const isSteal = finalPrice <= item.stealPriceUah;
    const outcomeType: OutcomeType = isSteal ? 'steal' : 'deal';

    const reply: ChatMessage = {
      id: makeId('sel-acc'),
      sender: 'seller',
      text: ACCEPT_MESSAGES[item.seller.personality],
      timestamp: nowTime(),
    };

    const outcome = buildOutcomeSummary(
      item,
      outcomeType,
      isSteal
        ? { uk: 'Ідеальний торг! Снайпер ціни', en: 'Price Sniper! Insane Deal' }
        : { uk: 'Угоду закрито!', en: 'Deal Closed!' },
      isSteal
        ? {
            uk: 'Ви точно відчули межу продавця і забрали лот за мінімум!',
            en: 'You read the seller like a book and nailed their rock-bottom price!',
          }
        : {
            uk: 'Продавець погодився на вашу ціну. Солідна економія!',
            en: 'The seller accepted your custom offer. Nice savings!',
          },
      finalPrice,
      0,
      mode
    );

    return {
      updatedSession: {
        ...session,
        turns: nextTurns,
        stage: nextStage,
        currentPriceUah: finalPrice,
        offersMade,
        messages: [...session.messages, playerMsg],
        status: 'finished',
        outcome,
        updatedAt: Date.now(),
      },
      sellerReplies: [reply],
    };
  }

  // Case 2: Insultingly lowball offer
  const lowballRatio = cleanOfferUah / session.effectiveMinPriceUah;
  const patiencePenalty = lowballRatio < 0.65 ? 55 : lowballRatio < 0.8 ? 28 : 16;
  const newPatience = clampPatience(session.patience - patiencePenalty);

  if (newPatience <= 0 || lowballRatio < 0.5) {
    const reply: ChatMessage = {
      id: makeId('sel-low'),
      sender: 'seller',
      text: BLOCK_MESSAGES[item.seller.personality],
      timestamp: nowTime(),
    };

    const outcome = buildOutcomeSummary(
      item,
      'blocked',
      { uk: 'Занадто нахабна ставка — ЧС!', en: 'Lowballed Into a Block!' },
      {
        uk: 'Ваша пропозиція виявилась надто низькою — продавець образився і заблокував вас.',
        en: 'Your offer was way too low — the seller got offended and blocked you.',
      },
      item.priceUah,
      0,
      mode
    );

    return {
      updatedSession: {
        ...session,
        turns: nextTurns,
        stage: nextStage,
        patience: 0,
        offersMade,
        messages: [...session.messages, playerMsg],
        status: 'finished',
        outcome,
        updatedAt: Date.now(),
      },
      sellerReplies: [reply],
    };
  }

  // Case 3: Dragged out with 3+ unsuccessful custom offers
  if (offersMade >= 3) {
    const reply: ChatMessage = {
      id: makeId('sel-snatch'),
      sender: 'seller',
      text: SNATCHED_MESSAGES[item.seller.personality],
      timestamp: nowTime(),
    };

    const outcome = buildOutcomeSummary(
      item,
      'snatched',
      { uk: 'Лот перехопили!', en: 'Snatched by Another Buyer!' },
      {
        uk: 'Поки ви тричі збивали ціну, хтось купив без торгу.',
        en: 'While you kept haggling, someone else paid asking price.',
      },
      item.priceUah,
      0,
      mode
    );

    return {
      updatedSession: {
        ...session,
        turns: nextTurns,
        stage: nextStage,
        patience: newPatience,
        offersMade,
        messages: [...session.messages, playerMsg],
        status: 'finished',
        outcome,
        updatedAt: Date.now(),
      },
      sellerReplies: [reply],
    };
  }

  // Case 4: Counter-offer!
  const targetCounter = Math.max(
    effectiveFloor,
    roundPriceUah((session.currentPriceUah + Math.max(cleanOfferUah, effectiveFloor)) / 2)
  );
  const counterPrice = Math.min(session.currentPriceUah, targetCounter);
  const shownCounter = formatPrice(counterPrice, displayCurrency);

  const reply: ChatMessage = {
    id: makeId('sel-cnt'),
    sender: 'seller',
    text: {
      uk: `Ні, це замало. Але якщо реально налаштовані — можу скинути до ${shownCounter}. Нижче вже важко.`,
      en: `Nah, that’s too low. If you’re serious though, I can come down to ${shownCounter}. Hard to go lower.`,
    },
    timestamp: nowTime(),
  };

  return {
    updatedSession: {
      ...session,
      turns: nextTurns,
      stage: nextStage,
      currentPriceUah: counterPrice,
      patience: newPatience,
      offersMade,
      messages: [...session.messages, playerMsg],
      status: 'active',
      updatedAt: Date.now(),
    },
    sellerReplies: [reply],
  };
}

export function buyAtCurrentPrice(
  item: MarketplaceItem,
  session: NegotiationSession,
  mode: GameMode = 'free'
): { updatedSession: NegotiationSession; sellerReplies: ChatMessage[] } {
  const finalPrice = session.currentPriceUah;
  const isSteal = finalPrice <= item.stealPriceUah;
  const outcomeType: OutcomeType = isSteal ? 'steal' : 'deal';

  const playerMsg: ChatMessage = {
    id: makeId('usr-buy'),
    sender: 'player',
    text: {
      uk: 'Добре, беру за вашу поточну ціну! Оформляємо.',
      en: 'Alright, I’ll take it at your current price! Let’s close.',
    },
    timestamp: nowTime(),
    isRead: true,
  };

  const reply: ChatMessage = {
    id: makeId('sel-buy'),
    sender: 'seller',
    text: {
      uk: 'Супер! Ось би всі покупці були такі адекватні. Домовились!',
      en: 'Awesome! Wish every buyer was this easy. Deal!',
    },
    timestamp: nowTime(),
  };

  const outcome = buildOutcomeSummary(
    item,
    outcomeType,
    isSteal
      ? { uk: 'Снайпер ціни!', en: 'Price Sniper!' }
      : { uk: 'Швидка покупка', en: 'Quick Purchase' },
    finalPrice < item.priceUah
      ? {
          uk: 'Ви зафіксували вигідну ціну вчасно, поки продавець не передумав.',
          en: 'You locked in the discounted price before the seller changed their mind.',
        }
      : {
          uk: 'Куплено за стартову ціну без торгу — без ризику, але й без економії.',
          en: 'Bought at full asking price — zero risk, zero savings.',
        },
    finalPrice,
    0,
    mode
  );

  return {
    updatedSession: {
      ...session,
      messages: [...session.messages, playerMsg],
      status: 'finished',
      outcome,
      updatedAt: Date.now(),
    },
    sellerReplies: [reply],
  };
}
