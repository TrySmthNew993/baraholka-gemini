import type { MarketplaceItem } from '../../types/game';

export const VINTAGE_ITEMS: MarketplaceItem[] = [
  {
    id: 'vinyl-player',
    title: {
      uk: 'Вініловий програвач ретро • Голка жива',
      en: 'Vintage Vinyl Turntable • Working Needle',
    },
    category: 'vintage',
    priceUah: 4100,
    minPriceUah: 3000,
    stealPriceUah: 3200,
    condition: 'good',
    location: { uk: 'Київ, Печерськ', en: 'Kyiv, Pechersk' },
    postedAt: { uk: '2 год тому', en: '2 hrs ago' },
    views: 184,
    tags: ['negotiable', 'pickup_only'],
    description: {
      uk: 'Справжній теплий аналоговий звук! Прямий привід, важкий диск, прозора кришка має пару подряпин від часу. Голка ще грає чисто. Є ще пачка старих платівок (Pink Floyd, Queen, Івасюк) — лежать поруч.',
      en: 'True warm analog sound! Direct drive, heavy platter, dust cover has a few vintage scuffs. Stylus still sounds crisp. Also have a stack of old records (Pink Floyd, Queen, classics) sitting nearby.',
    },
    clueHint: {
      uk: 'Зверніть увагу на «пачку старих платівок поруч» — справжній скарб, який можна вибити в комплект!',
      en: 'Notice the "stack of old records sitting nearby" — huge hidden value if you ask nicely!',
    },
    image: './images/items/vinyl-player.jpg',
    seller: {
      name: { uk: 'Пан Степан', en: 'Mr. Stepan' },
      avatarColor: '#78350f',
      initials: 'ПС',
      rating: 5.0,
      dealsCount: 14,
      memberSince: '2018',
      responseSpeed: { uk: 'Відповідає за 15 хв', en: 'Replies in 15 min' },
      personality: 'grandma',
      badge: { uk: 'Меломан', en: 'Audiophile' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Доброго дня! Програвач ще є, вчора якраз крутив на ньому Dark Side of the Moon — мурашки по шкірі!',
          en: 'Good day! Turntable is still here, just spun Dark Side of the Moon yesterday — pure goosebumps!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'vinyl-records-bonus',
            tone: 'funny',
            label: { uk: 'Поговорити про Pink Floyd і вибити платівки в подарунок', en: 'Talk Pink Floyd & ask for the vinyl stack' },
            playerMessage: {
              uk: 'Dark Side of the Moon на вінілі — це святе! 🎵 Якщо заберу за 3 700, чи поділитесь кількома платівками, щоб було з чого почати?',
              en: 'Dark Side of the Moon on vinyl is sacred! 🎵 If I buy it for 10% off, could you spare a few records to start my collection?',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 25,
          },
          {
            id: 'stylus-haggle',
            tone: 'detective',
            label: { uk: 'Аргументувати ціну нової голки та полірування кришки', en: 'Factor in new cartridge/stylus cost' },
            playerMessage: {
              uk: 'Дуже достойний апарат! Але нову голку Audio-Technica краще поставити одразу (~1100 грн). За 3 150 заберу сьогодні!',
              en: 'Lovely deck! I should probably fit a fresh Audio-Technica stylus right away (~€25). How about 23% off today?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 5,
          },
        ],
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Ох, радий що молодь ще слухає справжню музику! За 3 700 віддам програвач і ЦІЛУ СТОПКУ з 8 платівок (Pink Floyd і Queen там є)! 🎶',
          en: 'So glad people still love real music! For 10% off take the turntable AND a stack of 8 classic records (Pink Floyd & Queen included)! 🎶',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Програвач + 8 культових платівок!', en: 'Turntable + 8 Classic Vinyls Free!' },
          summary: {
            uk: 'Любов до класичного року принесла знижку і колекцію вінілу вартістю 2 500 грн!',
            en: 'Classic rock appreciation scored 10% off plus 8 rare LPs for free!',
          },
          finalPriceUah: 3700,
          bonusValueUah: 2500,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Видно, що знаєтесь на вінілі! Нова голка справді розкриє звук. 3 150 грн — по руках!',
          en: 'You clearly know turntables! A fresh stylus will make it sing. 23% off — deal!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Аналоговий снайпер (-23%)!', en: 'Analog Sniper (-23%)!' },
          summary: {
            uk: 'Знання вінілової техніки збило майже 1 000 грн без суперечок.',
            en: 'Audio know-how shaved 23% off effortlessly.',
          },
          finalPriceUah: 3150,
        },
      },
    },
  },

  {
    id: 'mystery-cables',
    title: {
      uk: 'Коробка загадкових кабелів 5 кг • Лот-сюрприз',
      en: '5kg Mystery Box of Tangled Cables • Surprise Lot',
    },
    category: 'vintage',
    priceUah: 650,
    minPriceUah: 350,
    stealPriceUah: 400,
    condition: 'for_parts',
    location: { uk: 'Житомир, Центр', en: 'Zhytomyr, Center' },
    postedAt: { uk: '3 год тому', en: '3 hrs ago' },
    views: 312,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Кожен чоловік збирає цю коробку все життя з думкою «а раптом знадобиться». Дружина сказала винести. Всередині: тонка зарядка від Nokia, SCART, VGA, 12 невідомих блоків живлення, 3 перехідники з невідомого на невідоме і, можливо, портал у 2005 рік.',
      en: 'Every dad builds this box thinking "I might need this someday." Wife ordered an eviction. Inside: thin-pin Nokia charger, SCART, VGA, 12 mystery power bricks, 3 adapters from unknown to unknown, and possibly a portal to 2005.',
    },
    clueHint: {
      uk: 'Продавець у відчаї від розлуки зі своїм скарбом! Підіграйте жарту про «священну коробку кабелів»!',
      en: 'The seller is grieving his sacred cable box! Play along with the dad-box lore!',
    },
    image: './images/items/mystery-cables.jpg',
    seller: {
      name: { uk: 'Олександр Кабель', en: 'Oleksandr Cables' },
      avatarColor: '#ca8a04',
      initials: 'ОК',
      rating: 5.0,
      dealsCount: 12,
      memberSince: '2019',
      responseSpeed: { uk: 'Відповідає за 1 хв', en: 'Replies in 1 min' },
      personality: 'weirdo',
      badge: { uk: 'Легенда', en: 'Legend' },
      initialPatience: 95,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Вітаю, шукачу артефактів! Коробка ще тепла, тільки вчора знайшов у ній дріт від факсу, якого в мене ніколи не було 🔌',
          en: 'Greetings, artifact hunter! Box is still here — yesterday I found a fax cord for a fax machine I never owned 🔌',
        },
        allowOffer: true,
        choices: [
          {
            id: 'sacred-oath',
            tone: 'funny',
            label: { uk: 'Поклястись, що збережете священну коробку!', en: 'Swear an oath to guard the sacred cable box!' },
            playerMessage: {
              uk: 'Друже, я розумію твій біль. Клянуся кодексом «А Раптом Знадобиться», що не викину жоден SCART-кабель і дам їм прихисток у своїй шафі! Віддаси по-братськи за символічні 50 грн?',
              en: 'Brother, I feel your pain. I swear by the Sacred Code of "Might Need It Someday" to shelter every SCART cord in my closet! Pass the torch for €1?',
            },
            nextNodeId: 'end-secret',
            patienceDelta: 30,
          },
          {
            id: 'copper-math',
            tone: 'detective',
            label: { uk: 'Оцінити як 5 кг лотереї за 380 грн', en: 'Price it as a 5kg gamble at 42% off' },
            playerMessage: {
              uk: 'Коробка вогонь, але якщо там половина мертвих блоків — ризик! Давай за 380 грн заберу всю цю скарбницю!',
              en: 'Hilarious lot, though half those power bricks might be dead! How about 42% off for the whole gamble?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 10,
          },
        ],
      },
      'end-secret': {
        id: 'end-secret',
        sellerMessage: {
          uk: 'Сльози чоловічої вдячності... 🥹 Коробка знайшла гідного хранителя! Забирай за 50 грн (чисто на проїзд до пошти), і ще старий USB-хаб на 4 порти зверху покладу!',
          en: 'Tears of joy... 🥹 The box has found a worthy guardian! Take it for €1, and I’ll even crown it with my 2008 USB hub!',
        },
        outcome: {
          type: 'secret',
          title: { uk: 'Хранитель священних кабелів (-92%)!', en: 'Guardian of Sacred Cables (-92%)!' },
          summary: {
            uk: 'Клятва вірності старим дротам принесла 5 кг раритетів майже безкоштовно!',
            en: 'Swearing the sacred cable oath won 5kg of retro cords for €1!',
          },
          finalPriceUah: 50,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ладно, 380 грн — і ця капсула часу твоя! Знайдеш там зарядку від Sony Ericsson — пиши!',
          en: 'Deal, 42% off and this time capsule is yours! Let me know if you find a Sony Ericsson charger!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Вдалий аукціон-сюрприз (-42%)!', en: 'Mystery Box Steal (-42%)!' },
          summary: {
            uk: 'Збили майже половину ціни за коробку технологічної археології!',
            en: 'Shaved 42% off a box of tech archaeology!',
          },
          finalPriceUah: 380,
        },
      },
    },
  },

  {
    id: 'tamagotchi',
    title: {
      uk: 'Тамагочі Bandai 1998 • Рідкісний оригінал',
      en: 'Bandai Tamagotchi 1998 • Rare Vintage Toy',
    },
    category: 'vintage',
    priceUah: 1900,
    minPriceUah: 1300,
    stealPriceUah: 1400,
    condition: 'good',
    location: { uk: 'Запоріжжя, Центр', en: 'Zaporizhzhia, Center' },
    postedAt: { uk: '5 год тому', en: '5 hrs ago' },
    views: 149,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Справжній олдовий Тамагочі з 90-х! Кнопки натискаються чітко, звук пищить як у школі під партою. Батарейка сіла ще у 2001 році, але всередині все чисто, без окислення.',
      en: 'Genuine 90s Tamagotchi! Crisp buttons, beeps just like hiding it under a school desk. Battery died back in 2001, inside compartment is clean with zero corrosion.',
    },
    clueHint: {
      uk: 'Без робочої батарейки зараз не перевіриш екран на биті пікселі — чудовий аргумент для торгу!',
      en: 'Dead battery since 2001 means untested LCD screen — strong bargaining point!',
    },
    image: './images/items/tamagotchi.jpg',
    seller: {
      name: { uk: 'Оксана 90-ті', en: 'Oksana 90s' },
      avatarColor: '#e11d48',
      initials: 'О9',
      rating: 4.9,
      dealsCount: 10,
      memberSince: '2022',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'weirdo',
      badge: { uk: 'Ностальгія', en: 'Nostalgia' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Тамагочі ще є, знайшла його у старій коробці разом із фішками Pogs та наклейками Turbo 🥹',
          en: 'Hey! Tamagotchi is still here, found it in an old box with 90s pogs and stickers 🥹',
        },
        allowOffer: true,
        choices: [
          {
            id: 'untested-lcd',
            tone: 'detective',
            label: { uk: 'Вказати на ризик неперевіреного екрана без батарейки', en: 'Point out untested screen risk without battery' },
            playerMessage: {
              uk: 'Ностальгія в око потрапила! Але без батарейки LR44 не видно, чи не потік екран за 25 років. За 1 350 візьму цей ризик на себе!',
              en: 'Pure nostalgia! Without fresh LR44 batteries we can’t verify the LCD hasn’t faded in 25 years. I’ll take the gamble at 29% off!',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 5,
          },
          {
            id: 'pogs-bonus',
            tone: 'funny',
            label: { uk: 'Попросити докинути фішки Pogs і вкладиші Turbo!', en: 'Ask for the 90s pogs & stickers too!' },
            playerMessage: {
              uk: 'Фішки і вкладиші Turbo?! 🤯 Якщо докинете жменю тих скарбів із 90-х — заберу за 1 600 без зайвих розмов!',
              en: '90s pogs and stickers?! 🤯 Throw a handful of those childhood treasures in the parcel and I’ll pay 16% off right now!',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 25,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ну так, я його реально не вмикала років двадцять... Логічно! За 1 350 віддам, хай новий пітомець живе довго!',
          en: 'Fair, I haven’t powered it on in twenty years... Good point! 29% off is yours!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Ретро-ризик окупився (-29%)!', en: 'Retro Gamble Paid Off (-29%)!' },
          summary: {
            uk: 'Аргумент про неперевірений екран збив ціну на 550 грн!',
            en: 'Pointing out the untested LCD shaved 29% off!',
          },
          finalPriceUah: 1350,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Ахаха, обожнюю таких же дітей 90-х! Насиплю тобі 20 фішок, наклейки і ще куплю батарейку по дорозі! 1 600 — домовились!',
          en: 'Hahaha love fellow 90s kids! Throwing in 20 pogs, vintage stickers, AND a fresh battery! 16% off, deal!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Капсула часу з 90-х у подарунок!', en: '90s Time Capsule Bonus!' },
          summary: {
            uk: 'Тамагочі зі знижкою + 20 фішок, наклейки та свіжа батарейка!',
            en: '16% off plus 20 vintage pogs, stickers, and a fresh battery!',
          },
          finalPriceUah: 1600,
          bonusValueUah: 550,
        },
      },
    },
  },

  {
    id: 'lego-box',
    title: {
      uk: 'Контейнер LEGO 3 кг на вагу • Мікс дитинства',
      en: '3kg Bulk LEGO Bin • Childhood Mixed Bricks',
    },
    category: 'vintage',
    priceUah: 3100,
    minPriceUah: 2150,
    stealPriceUah: 2300,
    condition: 'good',
    location: { uk: 'Рівне, Північний', en: 'Rivne, Pivnichnyi' },
    postedAt: { uk: '4 год тому', en: '4 hrs ago' },
    views: 198,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Величезний ящик оригінального LEGO (3 кг без тари)! Збирався років 10: є детальки Star Wars, City, Technic, купа мініфігурок без шоломів. Обережно: наступити босою ногою — біль 10/10.',
      en: 'Massive bin of genuine LEGO (3 kg net)! Collected over 10 years: Star Wars, City, Technic parts, tons of minifigures missing helmets. Warning: stepping on one barefoot is 10/10 pain.',
    },
    clueHint: {
      uk: 'У міксах часто трапляються не-LEGO аналоги і відсутні інструкції — перевірте або запропонуйте обмін на настілку!',
      en: 'Bulk bins often have non-LEGO bricks mixed in — or pitch a board game swap!',
    },
    image: './images/items/lego-box.jpg',
    seller: {
      name: { uk: 'Андрій Батько', en: 'Andrii Dad' },
      avatarColor: '#eab308',
      initials: 'АБ',
      rating: 4.9,
      dealsCount: 17,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'parent',
      badge: { uk: 'Сімейне', en: 'Family' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Добрий день! LEGO ще є, син виріс, перейшов на Minecraft, а я вже втомився наступати на кубики вночі 😂',
          en: 'Hi! LEGO bin is still here, my son switched to Minecraft and my feet are begging for mercy at night 😂',
        },
        allowOffer: true,
        choices: [
          {
            id: 'bulk-rate',
            tone: 'detective',
            label: { uk: 'Порахувати ринкову ціну б/у LEGO за кілограм', en: 'Quote going market rate per kg for unsorted LEGO' },
            playerMessage: {
              uk: 'Без інструкцій і вперемішку ринкова ціна б/у LEGO ~750 грн/кг, плюс там напевно затесались китайські детальки. За 2 250 заберу весь ящик!',
              en: 'Unsorted bulk LEGO without manuals usually goes around €16/kg, plus there’s always a few knockoff bricks mixed in. Take 27% off for the whole bin?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 5,
          },
          {
            id: 'barter-boardgame',
            tone: 'barter',
            label: { uk: 'Запропонувати обмін на настільну гру Catan + доплата', en: 'Offer trade: Catan board game + cash' },
            playerMessage: {
              uk: 'Для підлітка супер зайде настільна гра «Колонізатори (Catan)»! Маю нову — давай обмін + 1 400 грн від мене?',
              en: 'A teen would love Settlers of Catan! I have a crisp copy — trade + €31 cash?',
            },
            nextNodeId: 'end-barter',
            patienceDelta: 20,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Точно, я сам бачив там пару детальок Mega Bloks і одну кнопку від пульта 😅 За 2 250 забирайте, врятуйте мої п’яти!',
          en: 'Haha true, I spotted a few Mega Bloks and a TV remote button in there 😅 27% off, save my heels!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Оптовий снайпер LEGO (-27%)!', en: 'Bulk LEGO Sniper (-27%)!' },
          summary: {
            uk: 'Знання ціни за кілограм б/у LEGO зекономило 850 грн!',
            en: 'Knowing per-kg bulk LEGO pricing saved you 27%!',
          },
          finalPriceUah: 2250,
        },
      },
      'end-barter': {
        id: 'end-barter',
        sellerMessage: {
          uk: 'Ооо, ми якраз хотіли купити Catan на сімейні вечори! Ідеальний обмін + 1 400, по руках!',
          en: 'Ohhh we literally wanted Catan for family game nights! Trade + €31 is a deal!',
        },
        outcome: {
          type: 'barter',
          title: { uk: 'Сімейний бартер на Catan!', en: 'Family Game Night Barter!' },
          summary: {
            uk: 'Обміняли настільну гру з доплатою на 3 кг оригінального LEGO!',
            en: 'Swapped a board game + cash for 3kg of childhood LEGO!',
          },
          finalPriceUah: 1400,
          bonusValueUah: 800,
        },
      },
    },
  },

  {
    id: 'film-camera',
    title: {
      uk: 'Плівковий фотоапарат Zenit-E + Геліос 44-2',
      en: 'Zenit-E 35mm Film SLR + Helios 44-2 Lens',
    },
    category: 'vintage',
    priceUah: 2500,
    minPriceUah: 1750,
    stealPriceUah: 1900,
    condition: 'good',
    location: { uk: 'Чернівці, Центр', en: 'Chernivtsi, Center' },
    postedAt: { uk: '6 год тому', en: '6 hrs ago' },
    views: 162,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Дідусів залізний Zenit-E з легендарним об’єктивом Helios 44-2 (те саме закручене боке!). Шторки цілі, затвор клацає смачно. Експонометр, здається, вже вмер від старості, як і в усіх Зенітів. Шкіряний футляр є.',
      en: 'Grandpa’s all-metal Zenit-E with the legendary Helios 44-2 lens (famous swirly bokeh!). Curtains intact, shutter snaps crisply. Selenium light meter probably retired years ago like all Zenits. Leather case included.',
    },
    clueHint: {
      uk: 'Головна цінність тут — об’єктив Helios 44-2! Перевірте чистоту лінз (грибок/масло) або запропонуйте обмін.',
      en: 'The real gem is the Helios 44-2 lens! Ask about lens fungus/oil on aperture blades!',
    },
    image: './images/items/film-camera.jpg',
    seller: {
      name: { uk: 'Василь Аналог', en: 'Vasyl Analog' },
      avatarColor: '#52525b',
      initials: 'ВА',
      rating: 5.0,
      dealsCount: 21,
      memberSince: '2019',
      responseSpeed: { uk: 'Відповідає за 10 хв', en: 'Replies in 10 min' },
      personality: 'geek',
      badge: { uk: 'Оптика', en: 'Optics' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Вітаю! Зеніт ще є, важкий — справжній метал і скло, не те що сучасний пластик.',
          en: 'Hello! Zenit is still here, solid metal and glass — not like today’s plastic toys.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'helios-check',
            tone: 'detective',
            label: { uk: 'Спитати про масло на пелюстках діафрагми і витримки', en: 'Check for oil on aperture blades & slow shutters' },
            playerMessage: {
              uk: 'Добрий день! Підкажіть, на пелюстках Геліоса немає масла, лінзи без грибка? Бо профілактика затвора (CLA) коштує ще ~700 грн. За 1 850 заберу!',
              en: 'Hi! Any oil on the Helios aperture blades or haze inside? A CLA shutter service costs extra, plus dead light meter. How about 26% off?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 10,
          },
          {
            id: 'film-bundle',
            tone: 'polite',
            label: { uk: 'Спитати про плівку або перехідник M42 у комплект', en: 'Ask for film rolls or an M42 adapter' },
            playerMessage: {
              uk: 'Беру за 2 100! А випадково котушки плівки Kodak або перехідника M42 на цифру до нього нема?',
              en: 'I’ll take it for 16% off! Any chance you have a roll of Kodak film or an M42 adapter to toss in?',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'О, професійне питання! Лінзи чисті без грибка, а легкий блиск на пелюстках є. За 1 850 віддам знавцю!',
          en: 'Ah, a pro question! Glass is clean with zero fungus, tiny sheen on blades. 26% off for a fellow enthusiast!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Оптичний експерт (-26%)!', en: 'Optics Expert (-26%)!' },
          summary: {
            uk: 'Питання про CLA і пелюстки діафрагми принесло крутий Helios за 1 850 грн!',
            en: 'Asking about CLA service and aperture blades landed a Helios 44-2 at 26% off!',
          },
          finalPriceUah: 1850,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Є 2 свіжі плівки Kodak ColorPlus 200 і перехідник M42! За 2 100 віддам усе разом!',
          en: 'Got 2 fresh rolls of Kodak ColorPlus 200 AND an M42 adapter! Take it all for 16% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Zenit + 2 плівки Kodak у подарунок!', en: 'Zenit + 2 Free Kodak Rolls!' },
          summary: {
            uk: 'Знижка 400 грн + 2 котушки дорогої плівки Kodak і перехідник M42!',
            en: '16% off plus 2 rolls of Kodak film and an M42 lens adapter!',
          },
          finalPriceUah: 2100,
          bonusValueUah: 950,
        },
      },
    },
  },
];
