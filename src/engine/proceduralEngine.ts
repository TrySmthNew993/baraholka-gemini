import type {
  CategoryId,
  DialogueChoice,
  InspectionFinding,
  InspectionType,
  LocalizedText,
  MarketplaceItem,
  NegotiationSession,
  SellerPersonality,
} from '../types/game';

/** Deterministic-per-session PRNG (Mulberry32) */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getInspectionType(
  category: Exclude<CategoryId, 'all'>
): InspectionType {
  if (category === 'cars') return 'vin';
  if (category === 'real_estate') return 'registry';
  if (category === 'electronics') return 'tech_diag';
  return 'detail_scan';
}

const DEFAULT_FINDINGS: Record<InspectionType, InspectionFinding[]> = {
  vin: [
    {
      id: 'vin-rollback',
      severity: 'major',
      title: {
        uk: 'VIN-звіт: пробіг скручено на ~85 000 км!',
        en: 'VIN Report: Odometer rolled back ~85,000 km!',
      },
      detail: {
        uk: 'За даними техогляду 2 роки тому пробіг уже був більший, ніж зараз в оголошенні.',
        en: 'Service records from 2 years ago already show higher mileage than listed.',
      },
      leveragePct: 16,
      confrontMessage: {
        uk: 'Я пробив VIN-код! Два роки тому на СТО зафіксовано пробіг на 85 тис. більше, ніж ви вказали. Як це поясните?',
        en: 'I ran the VIN! Service records from 2 years ago show 85,000 km MORE than your listing. Care to explain?',
      },
      sellerReaction: {
        uk: 'Емм... ну я брав її вже такою, чесно не знав! Ладно, бачу ти серйозно копаєш — скину ще 14% за такий нюанс.',
        en: 'Uhh... I bought it like that honestly! Fine, you did your homework — I’ll knock 14% off for the mileage discrepancy.',
      },
    },
    {
      id: 'vin-repaint',
      severity: 'minor',
      title: {
        uk: 'VIN-звіт: дрібне ДТП (фарбоване крило та бампер)',
        en: 'VIN Report: Minor fender-bender (repainted wing & bumper)',
      },
      detail: {
        uk: 'Подушки безпеки не стріляли, геометрія рівна, але є косметичний підкрас.',
        en: 'Airbags intact, frame straight, but front wing and bumper were repainted.',
      },
      leveragePct: 10,
      confrontMessage: {
        uk: 'У базі страхових світиться косметичний ремонт переднього крила і бампера. «Не бита не фарбована» вже не працює — скинете на полірування?',
        en: 'Insurance log shows a repainted front wing and bumper. "100% original paint" is off the table — discount for that?',
      },
      sellerReaction: {
        uk: 'Ну то дрібниця на парковці була, навіть шпаклівки нема! Але окей, 10% скину, бо ти реально перевіряв.',
        en: 'That was just a tiny parking scrape, zero filler! Alright fine, 10% off since you actually checked.',
      },
    },
    {
      id: 'vin-clean',
      severity: 'clean',
      title: {
        uk: 'VIN-звіт: історія чиста, пробіг рідний!',
        en: 'VIN Report: Clean history, verified mileage!',
      },
      detail: {
        uk: 'Жодних ДТП чи скруток. Можна тиснути тільки на швидку угоду або витратники (ТО/гума).',
        en: 'Zero accidents or rollbacks. Leverage maintenance/tires or fast cash instead.',
      },
      leveragePct: 4,
      confrontMessage: {
        uk: 'Пробив VIN — машина реально чиста, поважаю! Але планове ТО і фільтри треба робити одразу. Зробите знижку на обслуговування?',
        en: 'Ran the VIN — super clean history, respect! Still needs routine oil & filters right away. Small service discount?',
      },
      sellerReaction: {
        uk: 'Бачиш, не брехав! Ну на мастило й фільтри пару відсотків скину, приємно мати справу.',
        en: 'See, I wasn’t lying! I’ll knock a few percent off for fresh oil and filters, pleasure dealing with you.',
      },
    },
  ],
  registry: [
    {
      id: 'reg-debt',
      severity: 'major',
      title: {
        uk: 'Реєстр ЖКГ: борг за опалення та ОСББ!',
        en: 'Utility Check: Unpaid heating & HOA bills!',
      },
      detail: {
        uk: 'За квартирою тягнеться заборгованість по комуналці, яку доведеться закривати перед угодою.',
        en: 'There are unpaid utility arrears tied to the unit that need clearing.',
      },
      leveragePct: 12,
      confrontMessage: {
        uk: 'Перевірив нарахування по квартирі — там висить чималий борг по комуналці й опаленню! Або закриваєте до задатку, або мінус ця сума з ціни.',
        en: 'Checked the utility ledger — there’s a hefty unpaid heating & HOA balance! Clear it or deduct it from the price.',
      },
      sellerReaction: {
        uk: 'Ох, хотів закрити з задатку... Добре, щоб не тягнути у нотаріуса, роблю хорошу знижку прямо від ціни!',
        en: 'Ugh, meant to pay it out of the deposit... Fine, to keep closing smooth I’ll drop the asking price directly!',
      },
    },
    {
      id: 'reg-wet',
      severity: 'minor',
      title: {
        uk: 'Перевірка будинку: скарги на стояк / шумних сусідів',
        en: 'Building Check: Old plumbing risers / lively neighbors',
      },
      detail: {
        uk: 'Документи чисті, але сусіди на форумі ЖК пишуть про старі труби та ремонт за стіною.',
        en: 'Title is clean, though local building chats mention aging pipes and nearby renovations.',
      },
      leveragePct: 8,
      confrontMessage: {
        uk: 'По документах чисто, але в чаті будинку пишуть, що труби старі й зверху шумлять. Треба закласти бюджет на шумоізоляцію і сантехніку.',
        en: 'Title looks clean, though neighbors mention aging pipes and noise upstairs. Need a discount for soundproofing & plumbing.',
      },
      sellerReaction: {
        uk: 'Та ті сусіди скоро закінчать ремонт! Але за підготовку до угоди трохи поступлюсь.',
        en: 'They’re almost done renovating! Fair enough though, I can budge a bit on the price.',
      },
    },
    {
      id: 'reg-clean',
      severity: 'clean',
      title: {
        uk: 'Реєстр прав: 1 власник, без арештів і боргів',
        en: 'Property Registry: 1 owner, zero liens or debts',
      },
      detail: {
        uk: 'Юридично ідеальна квартира, готова до швидкої угоди у нотаріуса.',
        en: 'Legally spotless title, ready for fast closing at the notary.',
      },
      leveragePct: 4,
      confrontMessage: {
        uk: 'Документи супер чисті! Оскільки у мене живі гроші без іпотеки — можемо закрити у нотаріуса хоч завтра, якщо скинете за швидкість.',
        en: 'Clean title! Since I’m a cash buyer with no mortgage delays, can we shave a little off for a fast closing?',
      },
      sellerReaction: {
        uk: 'Кеш без іпотечних черг — це музика для вух! Окей, за швидкість трохи скину.',
        en: 'Cash with zero bank delays is music to my ears! Sure, small fast-close discount.',
      },
    },
  ],
  tech_diag: [
    {
      id: 'tech-cycles',
      severity: 'major',
      title: {
        uk: 'Діагностика: 680+ циклів батареї / сліди розбору',
        en: 'Diagnostics: 680+ battery cycles / signs of opening',
      },
      detail: {
        uk: 'Акумулятор на межі зносу, скоро знадобиться заміна або чистка системи охолодження.',
        en: 'Battery is heavily worn and will soon need replacement or thermal service.',
      },
      leveragePct: 15,
      confrontMessage: {
        uk: 'Запустив перевірку серійника — тут уже 680+ циклів і батарея просить заміни! Треба закласти вартість сервісу в ціну.',
        en: 'Checked diagnostics — 680+ charge cycles, battery is near end-of-life! Price needs to reflect service cost.',
      },
      sellerReaction: {
        uk: 'Та воно ще день тримає... ну, може пів дня 😅 Окей, на нову батарею і чистку скину!',
        en: 'It still lasts a day... well, half a day 😅 Fine, I’ll knock off the battery replacement cost!',
      },
    },
    {
      id: 'tech-minor',
      severity: 'minor',
      title: {
        uk: 'Діагностика: дрібні подряпини / неоригінальний кабель',
        en: 'Diagnostics: Micro-scratches / third-party cable',
      },
      detail: {
        uk: 'Залізо в порядку, але комплект не зовсім рідний.',
        en: 'Hardware checks out, though accessories aren’t original.',
      },
      leveragePct: 9,
      confrontMessage: {
        uk: 'Бачу по фото й серійнику, що блок/кабель не рідні й є мікроподряпини. Можемо скинути ~9%?',
        en: 'Looks like the charger/cable is third-party and there’s minor wear. Knock ~9% off?',
      },
      sellerReaction: {
        uk: 'Ого, ти прямо з лупою дивишся! Ладно, кабель і справді не рідний — скину.',
        en: 'Whoa, eagle eyes! Alright, the cable isn’t original — I’ll drop it a bit.',
      },
    },
    {
      id: 'tech-clean',
      severity: 'clean',
      title: {
        uk: 'Діагностика: 100% оригінал, мінімальний знос',
        en: 'Diagnostics: 100% genuine, minimal wear',
      },
      detail: {
        uk: 'Техніка справді у чудовому стані. Торгуйтеся через терміновість або комплект.',
        en: 'Hardware is genuinely mint. Negotiate via urgency or bundle deals.',
      },
      leveragePct: 5,
      confrontMessage: {
        uk: 'Тест пройшло на ура! Якщо заберу сьогодні без довгих перевірок на пошті — скинете трохи на доставку?',
        en: 'Passed diagnostics cleanly! If I buy today with zero hassle, can you cover shipping / small discount?',
      },
      sellerReaction: {
        uk: 'Одразу видно адекватного покупця! На доставку точно скину.',
        en: 'Love a decisive buyer! I’ll gladly knock off shipping.',
      },
    },
  ],
  detail_scan: [
    {
      id: 'scan-flaw',
      severity: 'major',
      title: {
        uk: 'Огляд деталей: прихована потертість / неповний комплект',
        en: 'Detail Scan: Hidden wear / missing original parts',
      },
      detail: {
        uk: 'На збільшенні видно сліди активного використання, про які промовчали в описі.',
        en: 'Zooming in reveals heavier wear than the ad description admits.',
      },
      leveragePct: 14,
      confrontMessage: {
        uk: 'Придивився уважніше до деталей на фото — там є потертість і не вистачає рідного кріплення/упаковки. Давайте чесну знижку!',
        en: 'Zoomed in on the photos — there’s clear wear and missing original parts not mentioned in the ad. Fair discount?',
      },
      sellerReaction: {
        uk: 'Блін, думав на фото не видно 😅 Окей, за уважність скидаю ціну!',
        en: 'Dang, thought the camera hid that 😅 Alright, fair discount for sharp eyes!',
      },
    },
    {
      id: 'scan-clean',
      severity: 'clean',
      title: {
        uk: 'Огляд деталей: стан відповідає опису',
        en: 'Detail Scan: Matches description accurately',
      },
      detail: {
        uk: 'Підступу не знайдено — найкраще спрацюють шарм, бартер або швидка оплата.',
        en: 'No red flags found — charm, barter, or fast pickup will work best.',
      },
      leveragePct: 5,
      confrontMessage: {
        uk: 'Усе чесно і гарно збережено! Якщо заберу прямо сьогодні — зробите приємну знижку?',
        en: 'Everything looks super honest and clean! Any friendly discount if I grab it today?',
      },
      sellerReaction: {
        uk: 'Дякую! Приємно, коли цінують чесні оголошення. Трохи поступлюсь!',
        en: 'Thanks! Love when buyers appreciate honest listings. I’ll knock a bit off!',
      },
    },
  ],
};

export function rollInspectionFinding(
  item: MarketplaceItem,
  seed: number
): InspectionFinding {
  const rng = seededRandom(seed + 777);
  if (item.customFindings && item.customFindings.length > 0) {
    const idx = Math.floor(rng() * item.customFindings.length);
    return item.customFindings[idx];
  }
  const type = getInspectionType(item.category);
  const pool = DEFAULT_FINDINGS[type];
  const idx = Math.floor(rng() * pool.length);
  return pool[idx];
}

export interface RandomMidChatEvent {
  text: LocalizedText;
  patienceDelta: number;
  priceDeltaPct: number;
}

const MID_EVENTS: RandomMidChatEvent[] = [
  {
    text: {
      uk: '📱 (Повідомлення під час чату): «Ой, вибачте, щойно подзвонив ще один клієнт — каже, готовий їхати дивитися ввечері. Якщо вирішите зараз, залишу за вами!»',
      en: '📱 (Mid-chat update): "Oh heads up, another buyer just called asking to see it tonight. If we close now, I’ll hold it for you!"',
    },
    patienceDelta: -8,
    priceDeltaPct: 0,
  },
  {
    text: {
      uk: '💬 (Продавець подумав): «Слухайте, родина вже просить швидше розібратися з цим до вихідних — можу ще трохи поступитися, якщо не затягнемо.»',
      en: '💬 (Seller thought about it): "Honestly my family wants this sorted before the weekend — I can budge a little more if we wrap up soon."',
    },
    patienceDelta: 10,
    priceDeltaPct: -5,
  },
  {
    text: {
      uk: '📦 (Приємна знахідка): «О! Заглянув у шафу/багажник — там ще лежить додатковий аксесуар, можу докинути в угоду!»',
      en: '📦 (Nice surprise): "Oh! Just checked my closet/trunk — found an extra accessory I can toss into the deal!"',
    },
    patienceDelta: 8,
    priceDeltaPct: -2,
  },
  {
    text: {
      uk: '💸 (Терміновість): «Тільки що прийшла платіжка/рахунок — гроші реально потрібні сьогодні! Готовий скинути ще пару відсотків за оплату зараз.»',
      en: '💸 (Urgent bill): "Just got an unexpected bill — actually need cash today! Willing to knock a bit more off for instant payment."',
    },
    patienceDelta: 14,
    priceDeltaPct: -6,
  },
  {
    text: {
      uk: '😒 (Зміна настрою): «Щось я глянув ціни в конкурентів — у мене й так дешево. Далі торгуватись буде важче!»',
      en: '😒 (Mood shift): "Just checked other listings — mine is already cheap. Gonna be firmer from here!"',
    },
    patienceDelta: -12,
    priceDeltaPct: 0,
  },
  {
    text: {
      uk: '☕ (Гарний вайб): «Слухайте, настрій сьогодні супер! Якщо нормально домовимось — ще й каву поставлю при зустрічі.»',
      en: '☕ (Good vibes): "Honestly in a great mood today! If we close smoothly, coffee’s on me at pickup."',
    },
    patienceDelta: 12,
    priceDeltaPct: -3,
  },
];

export function maybeRollMidEvent(
  session: NegotiationSession
): RandomMidChatEvent | null {
  if (session.turns < 2) return null;
  const rng = seededRandom(session.seed + session.turns * 43);
  if (rng() > 0.52) return null;
  const idx = Math.floor(rng() * MID_EVENTS.length);
  return MID_EVENTS[idx];
}

const PERSONALITY_REACTIONS: Record<
  SellerPersonality,
  { polite: LocalizedText; bold: LocalizedText; funny: LocalizedText }
> = {
  reseller: {
    polite: {
      uk: 'Приємно мати справу з культурним клієнтом, а не «заберу за сотку». Трохи скину, але маржа в мене й так мінімальна.',
      en: 'Nice to talk to someone polite instead of lowballers. I’ll shave a bit off, though my margin is already thin.',
    },
    bold: {
      uk: 'Ого, ти жорстко тиснеш! Ну я сам перекуп, поважаю хватку — давай рухатись ближче, але не наглій.',
      en: 'Whoa, driving a hard bargain! I respect the hustle though — I’ll come down a bit, just don’t push your luck.',
    },
    funny: {
      uk: 'Ахаха, нормальний підкат 😂 За хороший настрій зріжу ще пару відсотків!',
      en: 'Hahaha good one 😂 Taking a few percent off just for the good vibes!',
    },
  },
  student: {
    polite: {
      uk: 'Дякую за адекватність! Чесно, мені зараз кожна гривня на стипендію/оренду важлива, але трохи поступлюся.',
      en: 'Thanks for being chill! Every euro helps with rent right now, though I can drop it a little.',
    },
    bold: {
      uk: 'Бро, ну це вже жорстко 😅 Але мені реально треба гроші до вечора, тому ще трохи скину...',
      en: 'Bro that’s brutal 😅 Still, I really need cash by tonight so I’ll come down a bit more...',
    },
    funny: {
      uk: 'Ахах, врятував мені день! За такий мем реально не шкода ще скинути 😄',
      en: 'Haha made my day! Honestly worth a few extra percent off for that joke 😄',
    },
  },
  grandma: {
    polite: {
      uk: 'Яка ж ви вихована людина! Дай Боже здоров’я. Онук казав не скидати, але вам потихеньку поступлюсь.',
      en: 'What lovely manners you have! My grandson told me to hold firm, but for you I’ll knock a bit off.',
    },
    bold: {
      uk: 'Ой, ну що ж ви так різко торгуєтесь... Я вже й так ціну поставила по-божому! Ну гаразд, ще капельку...',
      en: 'Oh my, why so pushy... My price is already very fair! Well alright, just a tiny bit more...',
    },
    funny: {
      uk: 'Ой, розсмішили стареньку! 😊 За добре слово ще трошки скину!',
      en: 'Oh, you made this old lady smile! 😊 A little extra discount for your kindness!',
    },
  },
  geek: {
    polite: {
      uk: 'Ціную конструктивний підхід. Якщо розумієш, що береш — можемо скоригувати ціну.',
      en: 'Appreciate the structured approach. Since you know what you’re buying, I can adjust the price.',
    },
    bold: {
      uk: 'Аргумент сумнівний, але ти впертий. Скину ще трохи, тільки без демпінгу.',
      en: 'Questionable math, but you’re persistent. Dropping a bit more, no absurd lowballs though.',
    },
    funny: {
      uk: 'Хах, +10 до харизми! Гаразд, зроблю невеличкий апдейт ціни.',
      en: 'Haha +10 charisma roll! Alright, applying a small price patch.',
    },
  },
  tired: {
    polite: {
      uk: 'Ох, хоч хтось пише без «актуально?» і зникає. Забирай дешевше, мені лиш би закрити це питання.',
      en: 'Finally someone who doesn’t just text "available?" and ghost. Dropping the price just to wrap this up.',
    },
    bold: {
      uk: 'Слухай, у мене нема сил сперечатись... Бери ще дешевше, тільки не винось мозок.',
      en: 'Look, I’m too tired to argue... Take a bit more off, just make it quick.',
    },
    funny: {
      uk: 'Ахах, вперше за день посміхнувся. За це скидаю ще трохи!',
      en: 'Haha first smile I’ve had all day. Knocking a bit more off for that!',
    },
  },
  weirdo: {
    polite: {
      uk: 'Твоя ввічливість резонує з правильними вібраціями. Ціна стає легшою.',
      en: 'Your politeness resonates with good vibrations. The price becomes lighter.',
    },
    bold: {
      uk: 'Сміливий виклик! Всесвіт любить нахабних, але не жадібних. Трохи скину.',
      en: 'A bold challenge! The universe rewards nerve, not greed. Dropping a bit.',
    },
    funny: {
      uk: 'Ооо, ти пройшов перевірку на почуття гумору! Мінус ще трохи від ціни 🌀',
      en: 'Ohhh you passed the vibe check! Shaving a bit more off 🌀',
    },
  },
  parent: {
    polite: {
      uk: 'Дякую за розуміння! Між садочком і роботою реально ніколи торгуватись — трохи поступлюсь.',
      en: 'Thanks for understanding! Between daycare and work I have zero time — I’ll drop it a bit.',
    },
    bold: {
      uk: 'Ох, не тисніть так, я й так ледве встигаю відповідати! Ну окей, ще трохи скину.',
      en: 'Oof please don’t push so hard, I’m barely keeping up! Fine, a tiny bit lower.',
    },
    funny: {
      uk: 'Хах, ми з чоловіком/дружиною посміялись! Забирайте трохи дешевше 😄',
      en: 'Haha my partner and I laughed at that! Knocking a bit more off 😄',
    },
  },
  hipster: {
    polite: {
      uk: 'Супер приємний вайб спілкування. Для хорошої людини не шкода трохи скинути.',
      en: 'Super pleasant energy in this chat. Happy to drop the price a touch.',
    },
    bold: {
      uk: 'Ого, жорсткий капіталізм! Але ладно, трохи посунусь, якщо це піде в гарні руки.',
      en: 'Whoa, ruthless capitalism! Fine, I’ll budge a bit if it goes to a good home.',
    },
    funny: {
      uk: 'Іронія — це топ! За класний жарт ще мінус пара відсотків ✨',
      en: 'Top-tier irony! Shaving a couple more percent off for the joke ✨',
    },
  },
  aggressive: {
    polite: {
      uk: 'Та не треба мені тут солодких розмов! По ділу кажи: береш чи ні? Трохи скину, але не наглій.',
      en: 'Save the sweet talk! Get to the point: buying or not? I’ll knock a tiny bit off, don’t push it.',
    },
    bold: {
      uk: 'Ого, зухвалий знайшовся! Ще одне таке слово — і полетиш у ЧС. Але гаразд, крайній раз трохи посунусь.',
      en: 'Oh, we’ve got a tough guy! One more crack like that and you’re blocked. Fine, last small drop.',
    },
    funny: {
      uk: 'Тобі тут цирк чи барахолка?! Хоча... ладно, трохи розсмішив, скину пару відсотків.',
      en: 'Is this a circus or a marketplace?! Okay... fine, kind of funny, knocking a tiny bit off.',
    },
  },
};

export function getSellerReactionText(
  item: MarketplaceItem,
  tone: 'polite' | 'bold' | 'funny'
): LocalizedText {
  return PERSONALITY_REACTIONS[item.seller.personality][tone];
}

export function buildDynamicChoices(
  item: MarketplaceItem,
  session: NegotiationSession
): {
  id: string;
  tone: DialogueChoice['tone'];
  label: LocalizedText;
  playerMessage: LocalizedText;
  kind:
    | 'confront_finding'
    | 'polite'
    | 'funny'
    | 'bold'
    | 'barter'
    | 'walkaway'
    | 'accept';
}[] {
  const choices: {
    id: string;
    tone: DialogueChoice['tone'];
    label: LocalizedText;
    playerMessage: LocalizedText;
    kind:
      | 'confront_finding'
      | 'polite'
      | 'funny'
      | 'bold'
      | 'barter'
      | 'walkaway'
      | 'accept';
  }[] = [];

  // 1. If inspection revealed a finding and player hasn't confronted yet -> top priority!
  if (session.revealedFinding && !session.confrontedFinding) {
    choices.push({
      id: `confront-${session.turns}`,
      tone: 'detective',
      label: {
        uk: `Пред’явити звіт: ${session.revealedFinding.title.uk}`,
        en: `Confront with report: ${session.revealedFinding.title.en}`,
      },
      playerMessage: session.revealedFinding.confrontMessage,
      kind: 'confront_finding',
    });
  }

  // 2. Polite / Logical argument
  const politeLabel: LocalizedText =
    item.category === 'cars'
      ? { uk: 'Попросити знижку на переоформлення та ТО', en: 'Ask discount for registration & service' }
      : item.category === 'real_estate'
      ? { uk: 'Аргументувати витратами на нотаріуса і косметику', en: 'Factor in closing fees & touch-ups' }
      : { uk: 'Ввічливо попросити ще трохи скинути за швидкість', en: 'Politely ask a bit more off for fast deal' };

  const politeMsg: LocalizedText =
    item.category === 'cars'
      ? {
          uk: 'Машина цікава, але переоформлення, страховка і перше ТО після покупки теж тягнуть бюджет. Можемо ще трохи посунутись по ціні?',
          en: 'Solid car, though title transfer, insurance, and initial fluid service add up. Any room to budge a bit more?',
        }
      : item.category === 'real_estate'
      ? {
          uk: 'Квартира подобається! Оформлення у нотаріуса, податки й дрібні покращення — це ще витрати. Підете на невелику поступку?',
          en: 'Really like the place! Notary fees, taxes, and minor touch-ups add up. Could you come down a bit more?',
        }
      : {
          uk: 'Дуже подобається ваш лот! Якщо трохи поступитесь ще — готовий прямо зараз переходити до оформлення.',
          en: 'Really like your listing! If you can budge just a bit more, I’m ready to close right now.',
        };

  choices.push({
    id: `polite-${session.turns}`,
    tone: 'polite',
    label: politeLabel,
    playerMessage: politeMsg,
    kind: 'polite',
  });

  // 3. Humor / Charm or Barter on Stage 2-3
  if (session.turns % 2 === 1) {
    choices.push({
      id: `funny-${session.turns}`,
      tone: 'funny',
      label: {
        uk: 'Розрядити обстановку жартом і попросити бонус',
        en: 'Use charm/humor to ask for a bonus or cut',
      },
      playerMessage: {
        uk: 'Слухайте, ми так душевно спілкуємось, що гріх не зробити символічну знижку «для свого» або докинути приємний бонус 😄',
        en: 'Honestly this is the nicest chat I’ve had on here all week — surely that’s worth a friendly discount or bonus 😄',
      },
      kind: 'funny',
    });
  } else {
    const barterItem = item.barterTargetName ?? {
      uk: 'доплату + корисну техніку',
      en: 'cash + useful tech trade',
    };
    choices.push({
      id: `barter-${session.turns}`,
      tone: 'barter',
      label: {
        uk: `Запропонувати бартер (${barterItem.uk})`,
        en: `Pitch a creative trade (${barterItem.en})`,
      },
      playerMessage: {
        uk: `А якщо замість повної суми зробимо частковий обмін на ${barterItem.uk} з моєю доплатою?`,
        en: `What if instead of all cash we do a partial trade with ${barterItem.en}?`,
      },
      kind: 'barter',
    });
  }

  // 4. Hardball / Walkaway Bluff in later stages
  if (session.turns >= 2 && !session.walkawayUsed) {
    choices.push({
      id: `walkaway-${session.turns}`,
      tone: 'walkaway',
      label: {
        uk: 'Блеф: «Маю інший варіант дешевше, але ваш ближче»',
        en: 'Bluff: "Have a cheaper option lined up, last call"',
      },
      playerMessage: {
        uk: 'Чесно кажучи, я паралельно дивлюсь ще один варіант трохи дешевше. Якщо не зійдемось — візьму той, але ваш мені симпатичніший.',
        en: 'Honestly I’m looking at another cheaper listing right now. If we can’t meet closer, I’ll probably grab that one.',
      },
      kind: 'walkaway',
    });
  } else {
    choices.push({
      id: `bold-${session.turns}`,
      tone: 'bold',
      label: {
        uk: 'Натиснути жорстко: «Ринок зараз стоїть, скидайте!»',
        en: 'Hardball: "Market is slow, drop the price!"',
      },
      playerMessage: {
        uk: 'Зараз ринок стоїть, черги з покупців немає. Скидайте ще 10%, і закриваємо угоду прямо зараз!',
        en: 'Market is super slow right now, buyers aren’t lining up. Knock another 10% off and we close today!',
      },
      kind: 'bold',
    });
  }

  // 5. Accept & Close once at least 1 turn passed or discount achieved
  if (session.turns >= 1) {
    choices.push({
      id: `accept-${session.turns}`,
      tone: 'accept',
      label: {
        uk: 'Зафіксувати поточну ціну і закрити угоду!',
        en: 'Lock in current price & close the deal!',
      },
      playerMessage: {
        uk: 'Окей, мене влаштовує ваша поточна ціна! Давайте оформлювати угоду 🤝',
        en: 'Alright, your current price works for me! Let’s close the deal 🤝',
      },
      kind: 'accept',
    });
  }

  return choices;
}
