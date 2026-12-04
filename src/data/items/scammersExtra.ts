import type { MarketplaceItem } from '../../types/game';

export const SCAMMERS_EXTRA_ITEMS: MarketplaceItem[] = [
  {
    id: 'iphone-16-pro-scam',
    title: {
      uk: 'iPhone 16 Pro Max 1TB • ТЕРМІНОВО, передоплата 1000 грн!',
      en: 'iPhone 16 Pro Max 1TB • URGENT, €25 Deposit Only!',
    },
    category: 'electronics',
    tier: 1,
    priceUah: 24000,
    minPriceUah: 19000,
    stealPriceUah: 20000,
    condition: 'like_new',
    location: { uk: 'Одеса, Привоз', en: 'Odesa, Pryvoz' },
    postedAt: { uk: '5 хв тому', en: '5 min ago' },
    views: 540,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Новий запечатаний 16 Pro Max 1TB! Продаєтьс терміново бо треба на білет! Без ОЛХ-доставки і наложки — тільки завдаток 1000 грн на карту, а то вже 10 людей їдуть! Не тратьте час дурними питаннями!',
      en: 'Brand new sealed 16 Pro Max 1TB! Urgent sale for plane ticket! NO buyer protection, NO cash on delivery — €25 card deposit ONLY! Don’t waste my time with dumb questions!',
    },
    clueHint: {
      uk: 'Ціна вдвічі нижча за ринок + жорстка вимога завдатку на карту + агресія = 100% скам! Перевірте IMEI!',
      en: 'Half-price flagship + card deposit demand + aggressive tone = 100% scam! Run diagnostics!',
    },
    image: './images/items/iphone-16-pro-scam.jpg',
    seller: {
      name: { uk: 'Борис Швидкий', en: 'Borys Fast' },
      avatarColor: '#991b1b',
      initials: 'БШ',
      rating: 2.9,
      dealsCount: 1,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Передоплата!', en: 'Deposit first!' },
      initialPatience: 40,
    },
    customFindings: [
      {
        id: 'ip16-scam',
        severity: 'scam',
        title: { uk: 'ТРИВОГА: Фото вкрадено з чужого оголошення, IMEI у чорному списку!', en: 'ALERT: Stolen listing photos & blacklisted IMEI!' },
        detail: { uk: 'Класична схема розводу на передоплату 1000 грн з блокуванням.', en: 'Classic deposit-scam: takes your €25 and blocks you.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Це фото з чужого оголошення за 2025 рік, а IMEI в розшуку! Класичний розвод на передоплату!', en: 'These photos are stolen from an old ad and the IMEI is blacklisted! Classic deposit scam!' },
        sellerReaction: { uk: 'Ти шо, мєнт?! Іди нафіг звідси, розумний найшовся!!', en: 'Who are you, a cop?! Get lost, smartass!!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Короче, мені ніколи балакати! Кидаєш 1000 грн на карту прямо зараз — і я знімаю оголошення. Не кидаєш — іди гуляй!',
          en: 'Look, no time to chat! Send €25 to my card RIGHT NOW and I hold it. Otherwise beat it!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'ip16-scam-no',
            tone: 'detective',
            label: { uk: 'Вимагати безпечну доставку без передоплати', en: 'Insist on buyer-protected shipping, zero deposit' },
            playerMessage: {
              uk: 'Ніяких передоплат на карту! Відправляй безпечною доставкою або зустрінемось вживу в поліції/магазині.',
              en: 'Zero card deposits! Ship with buyer protection or meet inside an Apple store.',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'ip16-scam-haggle',
            tone: 'bold',
            label: { uk: 'Попросити фото коробки з датою і твоїм ім’ям', en: 'Ask for timestamped photo with his name' },
            playerMessage: {
              uk: 'Спочатку сфоткай коробку на фоні сьогоднішньої дати і твого імені, а тоді поговоримо!',
              en: 'Send a timestamped photo with today’s date and your name first!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Ти задовбав зі своїми перевірками!! Лох не мамонт, інший скине! Блок!',
          en: 'Sick of your checks!! Someone else will send the deposit! Blocked!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Шахрая з передоплатою викрито!', en: 'Deposit Scammer Busted!' },
          summary: {
            uk: 'Відмова від завдатку на карту врятувала ваші гроші від 100% скаму.',
            en: 'Refusing the card deposit saved you from an obvious scam.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'dyson-airwrap-fake',
    title: {
      uk: 'Стайлер Dyson Airwrap Complete • «Подарували, не потрібен»',
      en: 'Dyson Airwrap Complete • "Unwanted Gift, Cheap"',
    },
    category: 'home',
    tier: 1,
    priceUah: 8500,
    minPriceUah: 5500,
    stealPriceUah: 6000,
    condition: 'like_new',
    location: { uk: 'Харків, Салтівка', en: 'Kharkiv, Saltivka' },
    postedAt: { uk: '15 хв тому', en: '15 min ago' },
    views: 310,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Подарував хлопець, але в мене коротке волосся! Віддаю за копійки, бо лежить без діла. Коробка красива, насадки всі є, гріє дуже гаряче!',
      en: 'Boyfriend gifted it, but I have short hair! Selling super cheap. Pretty box, all attachments, heats up super hot!',
    },
    clueHint: {
      uk: 'Справжній Dyson НЕ гріє «дуже гаряче» (він контролює температуру) + ціна підозріло низька!',
      en: 'Real Dyson Airwrap regulates heat (never "super hot") + suspiciously cheap!',
    },
    image: './images/items/dyson-airwrap-fake.jpg',
    seller: {
      name: { uk: 'Каріна VIP', en: 'Karina VIP' },
      avatarColor: '#be185d',
      initials: 'КV',
      rating: 3.4,
      dealsCount: 3,
      memberSince: '2025',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Подарунок', en: 'Gift' },
      initialPatience: 45,
    },
    customFindings: [
      {
        id: 'dyson-clone',
        severity: 'scam',
        title: { uk: 'Огляд: Китайська репліка! Болти хрестові замість Torx, вага +200г', en: 'Scan: Counterfeit clone! Phillips screws instead of Torx' },
        detail: { uk: 'Серійний номер на коробці надруковано на звичайній наліпці і не б’ється на сайті Dyson.', en: 'Serial sticker is fake and fails Dyson website lookup.' },
        leveragePct: 0,
        confrontMessage: { uk: 'У справжнього Dyson гвинти Torx-зірочка і магнітні фільтри, а у вас звичайна дешева репліка з Алі за 1500 грн!', en: 'Real Dysons use Torx screws and magnetic filters — this is a €35 knockoff!' },
        sellerReaction: { uk: 'Та звідки ти знаєш про ті гвинти?! Ну й іди в магазин за 25 тисяч, зануда!', en: 'How do you even know about the screws?! Go pay full retail, nerd!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Забираєте без торгу за 8 500? Вже черга стоїть, мені ніколи фоткати кожен гвинтик!',
          en: 'Hey! Taking it firm for asking price? Line of buyers waiting, no time to snap macro pics!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'dyson-check-serial',
            tone: 'detective',
            label: { uk: 'Запросити фото серійного номера і гвинтів фільтра', en: 'Ask for serial number & filter screw photo' },
            playerMessage: {
              uk: 'Надішліть фото серійника на проводі та сіточки фільтра знизу, щоб перевірити на сайті Dyson!',
              en: 'Send a pic of the cord serial tag and bottom filter mesh so I can verify on Dyson.com!',
            },
            nextNodeId: 'open',
            patienceDelta: -20,
          },
        ],
      },
      open: {
        id: 'open',
        sellerMessage: {
          uk: 'Ой, які всі розумні стали! За такі гроші ще на сайті перевіряти? Хочеш — бери так, ні — не мороч голову!',
          en: 'Ugh everyone’s an expert now! Checking websites at this price? Take it as-is or stop wasting my time!',
        },
        allowOffer: true,
      },
    },
  },

  {
    id: 'macbook-m3-icloud',
    title: {
      uk: 'MacBook Pro 14" M3 • «Знайшов у потязі, забув пароль»',
      en: 'MacBook Pro 14" M3 • "Forgot iCloud Password"',
    },
    category: 'electronics',
    tier: 2,
    priceUah: 28000,
    minPriceUah: 21000,
    stealPriceUah: 22500,
    condition: 'for_parts',
    location: { uk: 'Київ, Вокзал', en: 'Kyiv, Central Station' },
    postedAt: { uk: '10 хв тому', en: '10 min ago' },
    views: 420,
    tags: ['urgent', 'pickup_only'],
    description: {
      uk: 'Свіжий M3 Pro! Стоїть пароль на вході та Activation Lock — хазяїн напевно за кордон поїхав, тому скинете самі через програмістів за 500 грн! Зустріч тільки вночі біля вокзалу.',
      en: 'Fresh M3 Pro! Has login password and Activation Lock — owner probably left the country, any tech guy can bypass it for €10! Meetup only at train station.',
    },
    clueHint: {
      uk: 'Activation Lock на Apple Silicon (M1/M2/M3) НЕ розблоковується взагалі! Це крадена цеглина!',
      en: 'Apple Silicon Activation Lock CANNOT be bypassed! It is a stolen brick!',
    },
    image: './images/items/macbook-m3-icloud.jpg',
    seller: {
      name: { uk: 'Сєрий Вокзал', en: 'Seryi Station' },
      avatarColor: '#18181b',
      initials: 'СВ',
      rating: 2.5,
      dealsCount: 2,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Без зарядки', en: 'No charger' },
      initialPatience: 35,
    },
    customFindings: [
      {
        id: 'm3-stolen',
        severity: 'scam',
        title: { uk: 'IMEI/Serial: Статус LOST MODE! Крадений ноутбук із повідомленням власника!', en: 'Serial Check: LOST MODE! Stolen MacBook with owner alert!' },
        detail: { uk: 'На екрані блокування вказано номер справжнього власника.', en: 'Lost Mode screen displays real owner’s contact.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Ало, на ньому висить Lost Mode і він у розшуку! M3 не шиється і не обходиться — це крадена цеглина!', en: 'Yo, it’s in Lost Mode and reported stolen! M3 cannot be bypassed — it’s a stolen brick!' },
        sellerReaction: { uk: 'Тихо будь!! Не хочеш — завали хлібало і йди далі!', en: 'Shut up!! Don’t want it? Keep walking!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Чо треба? Макбук залізо топ, на запчастини або під обхід забереш за 28к. Без тупих питань про документи!',
          en: 'What do you want? Hardware is mint, take it for parts or bypass. No dumb questions about receipts!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'm3-refuse',
            tone: 'detective',
            label: { uk: 'Пояснити що M3 на iCloud — мертва цеглина + Lost Mode', en: 'Call out unbypassable iCloud Lock & Lost Mode' },
            playerMessage: {
              uk: 'M3 на Activation Lock не обходиться навіть у сервісі! Ти продаєш крадену цеглину, удачі з поліцією!',
              en: 'M3 Activation Lock is permanent! You’re fencing a stolen brick, good luck!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Ти кого крадієм назвав?! Попався б ти мені біля вокзалу... Блок!',
          en: 'Who you calling a thief?! Better not catch you at the station... Blocked!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Крадений MacBook викрито!', en: 'Stolen MacBook Exposed!' },
          summary: {
            uk: 'Ви не купилися на «забутий пароль» і врятувалися від краденого заблокованого Макбука.',
            en: 'You dodged a stolen, permanently iCloud-locked MacBook brick.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'bmw-x5-scrap',
    title: {
      uk: 'BMW X5 3.0d 2019 • «Не бита, не фарбована, пригін»',
      en: 'BMW X5 3.0d 2019 • "Mint EU Import, Zero Crashes"',
    },
    category: 'cars',
    itemClass: 'luxury',
    tier: 4,
    priceUah: 1950000,
    minPriceUah: 1550000,
    stealPriceUah: 1650000,
    condition: 'fair',
    location: { uk: 'Львів, Автобазар', en: 'Lviv, AutoMarket' },
    postedAt: { uk: '30 хв тому', en: '30 min ago' },
    views: 780,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Ціна нижче ринку на 400 тисяч! Ідеальний стан, пробіг 112 тис. км, у салоні легкий запах морського бризу (їздила в Італії). VIN дам тільки після завдатку, бо перекупи задовбали!',
      en: '€10k below market! Mint condition, 112k km, faint ocean breeze scent inside (driven in Italy). Won’t share VIN until deposit — tired of tire-kickers!',
    },
    clueHint: {
      uk: '«Запах морського бризу» + відмова дати VIN + ціна на 400к нижче ринку = потопельник зі скрученим пробігом! Запустіть VIN-перевірку!',
      en: '"Ocean breeze scent" + hiding VIN + way below market = flood-damaged car! Run VIN check!',
    },
    image: './images/items/bmw-x5-scrap.jpg',
    seller: {
      name: { uk: 'Руслан Базар', en: 'Ruslan AutoLot' },
      avatarColor: '#7f1d1d',
      initials: 'РБ',
      rating: 3.2,
      dealsCount: 41,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 1 хв', en: 'Replies in 1 min' },
      personality: 'aggressive',
      badge: { uk: 'Тільки сьогодні', en: 'Today only' },
      initialPatience: 45,
    },
    customFindings: [
      {
        id: 'x5-flood',
        severity: 'scam',
        title: { uk: 'VIN: ПОТОПЕЛЬНИК (Flood Salvage) + скручено 220 000 км!', en: 'VIN: FLOOD SALVAGE + 220,000 km odometer rollback!' },
        detail: { uk: 'Авто плавало по дах під час повені, у блоках зелена корозія.', en: 'Submerged up to the roof in a flood, green corrosion in wiring.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Руслан, я знайшов твій Х5 по номерах у базі — це ПОТОПЕЛЬНИК зі скрученими 220 тисячами км! Ось звідки «морський бриз» у салоні!', en: 'Ruslan, pulled the history by plate — it’s a FLOOD SALVAGE with a 220k km rollback! So THAT’S the "ocean breeze"!' },
        sellerReaction: { uk: 'Якого біса ти лізеш в ті бази?! Нормально її просушили і феном продули! Гуляй звідси!', en: 'Why the hell are you digging in databases?! We blow-dried it fine! Get lost!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Слухай, ціна і так халява! Приїжджай з грошима, не трать мій час на дурні перевірки, машина вогонь!',
          en: 'Listen, this price is a gift! Bring cash, don’t waste my time with inspections, car is mint!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'x5-open',
            tone: 'detective',
            label: { uk: 'Спитати про воду під килимами і чому ховає VIN', en: 'Ask about flood smell & hidden VIN' },
            playerMessage: {
              uk: 'Чому ціна на 400к нижче ринку і ви боїтесь дати VIN? У салоні пахне сирістю — вона плавала?',
              en: 'Why €10k below market and hiding the VIN? Smells damp inside — was it flooded?',
            },
            nextNodeId: 'open',
            patienceDelta: -18,
          },
        ],
      },
      open: {
        id: 'open',
        sellerMessage: {
          uk: 'Ти шо, експерт-нюхач?! То хімчистка свіжа була! Бери або не заважай продавати!',
          en: 'What are you, a bloodhound?! That was just fresh detailing! Buy it or buzz off!',
        },
        allowOffer: true,
      },
    },
  },

  {
    id: 'audi-a6-double',
    title: {
      uk: 'Audi A6 C8 2020 • «Без переоформлення, тільки техпаспорт»',
      en: 'Audi A6 C8 2020 • "No Title Transfer, Cash Only"',
    },
    category: 'cars',
    itemClass: 'luxury',
    tier: 4,
    priceUah: 890000,
    minPriceUah: 700000,
    stealPriceUah: 740000,
    condition: 'good',
    location: { uk: 'Дніпро, Окружна', en: 'Dnipro, Ring Road' },
    postedAt: { uk: '1 год тому', en: '1 hr ago' },
    views: 630,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Свіжа A6 за півціни! Їде м’яко, матричні фари. Продаж ТІЛЬКИ по техпаспорту без МРЕО і Дії, бо «хазяїн за кордоном і нема часу на папери». Забрати треба вночі!',
      en: 'Fresh A6 at half price! Selling WITHOUT title transfer or DMV, "owner is abroad and busy." Night pickup only!',
    },
    clueHint: {
      uk: '«Без МРЕО і Дії за півціни» — це або авто-двійник, або в розшуку/лізингу! Перевірте VIN!',
      en: '"Half price, no DMV transfer" = cloned VIN / stolen / repo car! Run VIN check!',
    },
    image: './images/items/audi-a6-double.jpg',
    seller: {
      name: { uk: 'Вася Техпаспорт', en: 'Vasya NoTitle' },
      avatarColor: '#3f3f46',
      initials: 'ВТ',
      rating: 2.8,
      dealsCount: 4,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає за 1 хв', en: 'Replies in 1 min' },
      personality: 'aggressive',
      badge: { uk: 'Без МРЕО!', en: 'No DMV!' },
      initialPatience: 40,
    },
    customFindings: [
      {
        id: 'a6-clone',
        severity: 'scam',
        title: { uk: 'VIN: АРЕШТ ВИКОНАВЧОЇ СЛУЖБИ + ознаки перебитих номерів (двійник)!', en: 'VIN: SEIZED / REPO ORDER + Cloned VIN flags!' },
        detail: { uk: 'Авто заберуть на першому ж блокпосту або камері «Рубіж».', en: 'Police ANPR cameras will impound this car on day one.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Вона під арештом і світиться як двійник у базі МВС! Заберуть на першому ж посту поліції!', en: 'It’s under a repo seizure order and flagged as a cloned VIN! Police will impound it immediately!' },
        sellerReaction: { uk: 'Ти занадто багато базариш! Їздять люди і не паряться! Провалюй!', en: 'You talk too much! People drive them fine! Get lost!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Чо треба? Бачиш ціну — 890 тисяч за С8! Переоформлення нема, сів і погнав. Береш чи ні?',
          en: 'What’s up? Half price for a C8! Zero DMV paperwork, cash and go. In or out?',
        },
        allowOffer: true,
        choices: [
          {
            id: 'a6-refuse',
            tone: 'detective',
            label: { uk: 'Вимагати перевірку через Дію / сервісний центр', en: 'Demand official DMV / title transfer' },
            playerMessage: {
              uk: 'Без офіційного переоформлення через МРЕО або Дію я таку машину не куплю — це 100% двійник або арешт!',
              en: 'No official DMV transfer = 100% cloned or stolen car. Hard pass!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Іди купуй Ланос із документами, теоретик! ЧС!',
          en: 'Go buy a Lanos with paperwork then, coward! Blocked!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Авто-двійник викрито!', en: 'Cloned VIN Car Dodged!' },
          summary: {
            uk: 'Відмова від покупки «по техпаспорту» врятувала вас від втрати 890 000 грн і проблем з поліцією.',
            en: 'Refusing a shady no-title sale saved you from losing a fortune to impoundment.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'studio-fake-rent',
    title: {
      uk: 'Дизайнерська квартира 55 м² у центрі • 950 000 грн (ТЕРМІНОВО!)',
      en: 'Luxury Center Flat 55m² • €21k (URGENT DEAL!)',
    },
    category: 'real_estate',
    itemClass: 'budget',
    tier: 3,
    priceUah: 950000,
    minPriceUah: 800000,
    stealPriceUah: 850000,
    condition: 'like_new',
    location: { uk: 'Київ, Хрещатик', en: 'Kyiv, Khreshchatyk' },
    postedAt: { uk: '12 хв тому', en: '12 min ago' },
    views: 990,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Квартира з євроремонтом прямо біля Хрещатика за ціною гаража! Зараз знаходжусь у Варшаві, прилечу на угоду ТІЛЬКИ якщо скинете бронь 15 000 грн на мій рахунок — бо вчора прилетів, а покупець не прийшов!',
      en: 'Luxury flat right on main street for the price of a garage! Currently abroad, will ONLY fly in to show it if you wire €350 reservation deposit first!',
    },
    clueHint: {
      uk: '«Я в Польщі, скиньте завдаток на квиток, щоб подивитись» — найстаріший шахрайський розвод у нерухомості!',
      en: '"I’m abroad, wire deposit before viewing" — oldest real estate scam in the book!',
    },
    image: './images/items/studio-fake-rent.jpg',
    seller: {
      name: { uk: 'Едуард «Варшава»', en: 'Eduard "Abroad"' },
      avatarColor: '#7c2d12',
      initials: 'ЕВ',
      rating: 2.1,
      dealsCount: 0,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Тільки бронь!', en: 'Deposit first!' },
      initialPatience: 40,
    },
    customFindings: [
      {
        id: 'flat-scam',
        severity: 'scam',
        title: { uk: 'Реєстр: Квартири не існує / фото з Booking готелю!', en: 'Registry: Address invalid & photos stolen from Booking.com!' },
        detail: { uk: 'Продавець вимагає гроші за «перегляд» і зникає.', en: 'Classic advance-fee rental/sale scam using hotel photos.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Ці фото з готелю на Booking.com, а такої квартири в реєстрі на вас взагалі нема! Шахрай!', en: 'These photos are from a hotel on Booking.com and you don’t own anything at this address! Scammer!' },
        sellerReaction: { uk: 'Не лізь не в своє діло!! Блокую!', en: 'Mind your own business!! Blocked!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Так, квартира вільна! Але я не буду кататися туди-сюди з Варшави безкоштовно! Скидайте 15 000 грн задатку зараз або до побачення!',
          en: 'Yes, still available! I’m not flying in for free! Wire €350 deposit right now or goodbye!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'flat-scam-call',
            tone: 'detective',
            label: { uk: 'Відмовитись платити до перегляду та нотаріуса', en: 'Refuse payment before viewing & notary' },
            playerMessage: {
              uk: 'Жодної копійки до перегляду квартири й перевірки документів у нотаріуса! Це класичний розвод!',
              en: 'Not a single cent before seeing the flat and notary verification! Classic scam!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Ну і сидіть без квартири в центрі, розумники! ЧС!',
          en: 'Enjoy missing out on a center flat, smartass! Blocked!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Фейкову квартиру викрито!', en: 'Fake Listing Scam Busted!' },
          summary: {
            uk: 'Ви розпізнали шахрая «з-за кордону», який збирає передоплати за перегляд.',
            en: 'You spotted the classic "owner abroad" advance-fee real estate scam.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'rolex-submariner-fake',
    title: {
      uk: 'Годинник Rolex Submariner • «Від дядька з Монако, кварц»',
      en: 'Rolex Submariner Watch • "Gift From Rich Uncle, Quartz"',
    },
    category: 'fashion',
    tier: 1,
    priceUah: 14500,
    minPriceUah: 9000,
    stealPriceUah: 10000,
    condition: 'like_new',
    location: { uk: 'Київ, Троєщина', en: 'Kyiv, Troieshchyna' },
    postedAt: { uk: '1 год тому', en: '1 hr ago' },
    views: 310,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Справжній Rolex! Дістався у спадок від багатого дядька з Монако. Тільки що поміняв батарейку у переході — цокає голосно і чітко! За 14 500 віддам бо треба гроші!',
      en: '100% real Rolex! Inherited from my rich uncle in Monaco. Just swapped the battery at a kiosk — ticks loud and crisp!',
    },
    clueHint: {
      uk: 'Rolex Submariner — механічний (стрілка пливе, а НЕ цокає від батарейки!) і коштує від €10 000!',
      en: 'Rolex Submariner is mechanical (sweeping hand, NO battery!) and costs €10,000+!',
    },
    image: './images/items/rolex-submariner-fake.jpg',
    seller: {
      name: { uk: 'Жора Монако', en: 'Zhora Monaco' },
      avatarColor: '#ca8a04',
      initials: 'ЖМ',
      rating: 3.1,
      dealsCount: 5,
      memberSince: '2025',
      responseSpeed: { uk: 'Відповідає за 1 хв', en: 'Replies in 1 min' },
      personality: 'aggressive',
      badge: { uk: '«Оригінал»', en: '"Genuine"' },
      initialPatience: 45,
    },
    customFindings: [
      {
        id: 'rolex-quartz',
        severity: 'scam',
        title: { uk: 'Огляд: Кварцова підробка за 500 грн! Стрілка цокає 1 раз/сек', en: 'Scan: €10 Quartz Fake! Second hand ticks 1Hz' },
        detail: { uk: 'У Submariner не буває батарейок, а лупа дати не збільшує 2.5x.', en: 'Submariners don’t take batteries and the cyclops magnifier is flat.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Яка батарейка в Rolex Submariner?! 😂 Там механіка, секундна стрілка пливе! Це дешева паль з переходу!', en: 'A battery in a Rolex Submariner?! 😂 They’re automatic mechanical! This is a €10 street fake!' },
        sellerReaction: { uk: 'Ти шо, годинникар?! Дядько в Монако на батарейці носив і не парився! Іди гуляй!', en: 'What are you, a watchmaker?! My uncle loved that battery! Beat it!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Братуха, це швейцарський люкс! Цокає так, що за метр чути! Забираєш за 14 500 чи ні?',
          en: 'Bro, pure Swiss luxury! Ticks loud enough to hear across the room! Taking it or not?',
        },
        allowOffer: true,
        choices: [
          {
            id: 'rolex-bust',
            tone: 'detective',
            label: { uk: 'Викрити «Rolex на батарейці»', en: 'Call out the "battery-powered Rolex"' },
            playerMessage: {
              uk: 'Справжній Rolex Submariner НЕ буває на батарейці і не «цокає»! Це підробка за 500 грн!',
              en: 'Real Rolex Submariners don’t have batteries or tick! That’s a €10 knockoff!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Не шариш ти в елітних котлах! Пішов геть з чату!',
          en: 'You know nothing about luxury watches! Get out of my chat!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: '«Дядьків Rolex» викрито!', en: 'Fake Quartz Rolex Busted!' },
          summary: {
            uk: 'Ви миттєво спіймали продавця на історії про «батарейку в Submariner».',
            en: 'You instantly caught the "battery inside a Submariner" scam.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'rtx-4090-empty',
    title: {
      uk: 'Відеокарта RTX 4090 24GB • «Ідеал, тільки знята з ПК»',
      en: 'RTX 4090 24GB GPU • "Mint, Pulled From PC"',
    },
    category: 'electronics',
    tier: 2,
    priceUah: 42000,
    minPriceUah: 35000,
    stealPriceUah: 36500,
    condition: 'like_new',
    location: { uk: 'Запоріжжя, Центр', en: 'Zaporizhzhia, Center' },
    postedAt: { uk: '20 хв тому', en: '20 min ago' },
    views: 610,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Найпотужніша карта! Віддаю за півціни, бо подарували другу. Тести не скину, бо продав комп’ютер, роз’єм живлення трохи підкопчений («то пилюка просто»), важить легенько — алюміній полегшений!',
      en: 'Fastest GPU! Half price because I got a second one. Can’t run tests (sold PC), power plug looks slightly melted ("just dust"), feels super light!',
    },
    clueHint: {
      uk: 'Підплавлений 16-піновий роз’єм + «легенька вага» + без тестів = або згорілий 12VHPWR, або випаяний GPU-чіп без пам’яті!',
      en: 'Melted power plug + "feels super light" + no tests = burnt 12VHPWR or stripped PCB with missing GPU die!',
    },
    image: './images/items/rtx-4090-empty.jpg',
    seller: {
      name: { uk: 'Вадік 4090', en: 'Vadik 4090' },
      avatarColor: '#4338ca',
      initials: 'В4',
      rating: 2.7,
      dealsCount: 2,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Без тестів', en: 'No tests' },
      initialPatience: 40,
    },
    customFindings: [
      {
        id: '4090-stripped',
        severity: 'scam',
        title: { uk: 'Діагностика: Слід плавлення 12VHPWR і порожня плата (випаяний чіп AD102)!', en: 'Diagnostics: Melted 12VHPWR & stripped PCB (missing GPU core)!' },
        detail: { uk: 'З карти зняли сам графічний чіп і пам’ять для AI-сервера, залишивши пустий радіатор.', en: 'GPU die and VRAM were desoldered — it’s an empty heatsink.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Там розплавлений 12VHPWR і вона легка, бо з неї випаяли сам чіп і пам’ять! Ти продаєш пустий радіатор за 42 тисячі!', en: 'The 12VHPWR connector is melted and it’s light because the GPU die & VRAM were stripped! You’re selling an empty heatsink!' },
        sellerReaction: { uk: 'Ти шо, рентгеном через фото дивишся?! Задовбав, блок!', en: 'What, do you have X-ray vision?! Screw this, blocked!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Береш за 42к прямо зараз? Ніяких перевірок у тебе вдома і тестів не буде — нема часу!',
          en: 'Taking it for 42k right now? No home testing or benchmarks — zero time!',
        },
        allowOffer: true,
        choices: [
          {
            id: '4090-bust',
            tone: 'detective',
            label: { uk: 'Вказати на підплавлений роз’єм і відмову від тестів', en: 'Call out melted connector & no-test policy' },
            playerMessage: {
              uk: 'Підплавлений роз’єм живлення, без тестів і за півціни? Це 100% дохла або випаяна 4090!',
              en: 'Melted power plug, zero tests, and half price? 100% dead or stripped board!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Та іди ти! Найду того, хто в компах не шарить!',
          en: 'Get lost! I’ll find someone clueless!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Випаяну RTX 4090 викрито!', en: 'Stripped RTX 4090 Scam Busted!' },
          summary: {
            uk: 'Ви не повелися на «халявну 4090 без тестів» і зберегли 42 000 грн.',
            en: 'You avoided buying an empty, burnt-out RTX 4090 shell.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'ps5-pro-prepay',
    title: {
      uk: 'PlayStation 5 Pro 2TB • Нова, 16 000 грн (завдаток на пошту!)',
      en: 'PlayStation 5 Pro 2TB • Brand New, €355 (Ship Deposit!)',
    },
    category: 'electronics',
    tier: 1,
    priceUah: 16000,
    minPriceUah: 13000,
    stealPriceUah: 14000,
    condition: 'like_new',
    location: { uk: 'Миколаїв, Центр', en: 'Mykolaiv, Center' },
    postedAt: { uk: '8 хв тому', en: '8 min ago' },
    views: 495,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Виграв у розіграші, грати ніколи! Відправляю в будь-яке місто, але треба скинути 800 грн на карту «за дорогу в обидві сторони, а то люди не приходять на пошту»! Хто перший скинув — того й консоль!',
      en: 'Won it in a giveaway, no time to play! Will ship anywhere, just send €20 to my card for shipping insurance first!',
    },
    clueHint: {
      uk: 'PS5 Pro за півціни + «виграв у розіграші» + «скиньте на дорогу» = класичний скам!',
      en: 'Half-price PS5 Pro + "won in giveaway" + shipping deposit = classic scam!',
    },
    image: './images/items/ps5-pro-prepay.jpg',
    seller: {
      name: { uk: 'Дімон Розіграш', en: 'Dimon Giveaway' },
      avatarColor: '#1d4ed8',
      initials: 'ДР',
      rating: 2.3,
      dealsCount: 0,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Завдаток 800₴', en: '€20 Deposit' },
      initialPatience: 40,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Так, приставка є! Давай швидше: ось номер карти, кидай 800 грн на доставку — і я побіг на пошту! Не кидаєш — не забирай мій час!',
          en: 'Yep, still here! Hurry up: send €20 to my card for shipping and I’m heading to the post office!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'ps5-scam-no',
            tone: 'detective',
            label: { uk: 'Сказати, що безпечна доставка не потребує переказів на карту', en: 'Point out buyer protection needs zero card transfers' },
            playerMessage: {
              uk: 'Безпечна доставка заморожує гроші без переказів на особисту карту! І ніхто не продає нову PS5 Pro за 16 тисяч!',
              en: 'Buyer-protected shipping holds funds safely — no card transfers needed! Nobody sells a new PS5 Pro for €355!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Та іди ти в магазин тоді! Блокую!',
          en: 'Go buy at retail then! Blocked!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Розводу з «доставкою» не вдалося!', en: 'Shipping Deposit Scam Busted!' },
          summary: {
            uk: 'Ви розкусили фейковий розіграш PS5 Pro з передоплатою на карту.',
            en: 'You dodged the fake giveaway PS5 Pro shipping-fee scam.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },

  {
    id: 'toyota-rav4-pledge',
    title: {
      uk: 'Toyota RAV4 Hybrid 2021 • «Терміново! Гроші на лікування»',
      en: 'Toyota RAV4 Hybrid 2021 • "Urgent! Must Sell Today"',
    },
    category: 'cars',
    itemClass: 'mid',
    tier: 3,
    priceUah: 790000,
    minPriceUah: 680000,
    stealPriceUah: 710000,
    condition: 'like_new',
    location: { uk: 'Київ, Теремки', en: 'Kyiv, Teremky' },
    postedAt: { uk: '18 хв тому', en: '18 min ago' },
    views: 870,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Офіційний гібрид 2021 року на 500 тисяч дешевше ринку! Оформляємо по довіреності сьогодні, бо реєстр Дії «тимчасово глючить», а гроші треба вже! Поспішайте!',
      en: 'Official 2021 Hybrid €11k below market! Doing a power-of-attorney sale today because the DMV system is "down" and I need cash now!',
    },
    clueHint: {
      uk: '«Оформлення по довіреності бо реєстр глючить» = авто в заставі банку або під арештом! Запустіть VIN!',
      en: '"Power of attorney because DMV is down" = bank lien or court seizure! Run VIN check!',
    },
    image: './images/items/toyota-rav4-pledge.jpg',
    seller: {
      name: { uk: 'Григорій Терміново', en: 'Hryhorii Urgent' },
      avatarColor: '#991b1b',
      initials: 'ГТ',
      rating: 3.0,
      dealsCount: 3,
      memberSince: '2025',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'aggressive',
      badge: { uk: 'Довіреність', en: 'POA Only' },
      initialPatience: 40,
    },
    customFindings: [
      {
        id: 'rav4-lien',
        severity: 'scam',
        title: { uk: 'VIN / Реєстр обтяжень: Авто у ЗАСТАВІ БАНКУ (кредит 900к грн) + заборона відчуження!', en: 'VIN / Lien Check: ACTIVE BANK LIEN + Seizure Order!' },
        detail: { uk: 'Купівля по довіреності залишить вас без грошей і без машини, її забере банк.', en: 'Buying via POA leaves you with a repossessed car and zero money.' },
        leveragePct: 0,
        confrontMessage: { uk: 'Я перевірив реєстр обтяжень — ця RAV4 у заставі банку з невиплаченим кредитом і забороною на продаж! Ось чому ви штовхаєте довіреність!', en: 'Checked the lien registry — this RAV4 has an active bank loan lien and sale freeze! That’s why you’re pushing power of attorney!' },
        sellerReaction: { uk: 'Та не лізь у реєстри! Задовбали умніки! Шукай собі далі!', en: 'Stay out of the registry! Sick of know-it-alls! Get lost!' },
      },
    ],
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Слухайте, нема часу на МРЕО! Нотаріус мій знайомий уже чекає, робимо довіреність за 15 хвилин і забираєте RAV4!',
          en: 'Listen, no time for DMV! My notary buddy is waiting, 15-minute power of attorney and you drive away!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'rav4-refuse',
            tone: 'detective',
            label: { uk: 'Вимагати витяг з реєстру обтяжень перед угодою', en: 'Demand lien registry check before any deal' },
            playerMessage: {
              uk: 'Жодних довіреностей без витягу з реєстру обтяжень і офіційного переоформлення — інакше завтра машину забере банк!',
              en: 'Zero power-of-attorney deals without a clean lien registry check — otherwise the bank repossesses it tomorrow!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Параноїки кругом!! Не пиши сюди більше!',
          en: 'Paranoid freaks everywhere!! Do not message me again!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Заставну машину викрито!', en: 'Bank-Lien Trap Dodged!' },
          summary: {
            uk: 'Перевірка обтяжень врятувала вас від покупки кредитної RAV4 по довіреності.',
            en: 'Checking liens saved you from buying a bank-encumbered RAV4 via POA.',
          },
          finalPriceUah: 0,
        },
      },
    },
  },
];
