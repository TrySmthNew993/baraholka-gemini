import type { MarketplaceItem } from '../../types/game';

export const HOBBY_ITEMS: MarketplaceItem[] = [
  {
    id: 'city-bike',
    title: {
      uk: 'Міський велосипед • «Треба підкачати колесо»',
      en: 'City Commuter Bike • "Just Needs Air"',
    },
    category: 'hobby',
    priceUah: 6400,
    minPriceUah: 4700,
    stealPriceUah: 5000,
    condition: 'fair',
    location: { uk: 'Київ, Голосієво', en: 'Kyiv, Holosiivo' },
    postedAt: { uk: '1 год тому', en: '1 hr ago' },
    views: 165,
    tags: ['negotiable', 'pickup_only'],
    description: {
      uk: 'Класний легкий міський ровер, 7 швидкостей Shimano, є багажник і крила. Стояв на балконі 2 роки — треба просто підкачати заднє колесо і трохи змастити ланцюг, і можна їхати хоч до Карпат!',
      en: 'Nice lightweight city commuter, 7-speed Shimano, rear rack & fenders. Sat on my balcony for 2 years — just needs air in the rear tire and a drop of chain oil, ready to ride!',
    },
    clueHint: {
      uk: '«Просто підкачати після 2 років на балконі» майже завжди означає пробиту камеру, засохлі тросики й ТО на 1500 грн!',
      en: '"Just needs air after 2 years on a balcony" always means cracked tubes + full tune-up!',
    },
    image: './images/items/city-bike.jpg',
    seller: {
      name: { uk: 'Юрій Балкон', en: 'Yurii Balcony' },
      avatarColor: '#15803d',
      initials: 'ЮБ',
      rating: 4.7,
      dealsCount: 9,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'tired',
      badge: { uk: 'Звільняє балкон', en: 'Clearing balcony' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Велик ще стоїть на балконі, вже задовбався через нього переступати, щоб повісити білизну 😅',
          en: 'Hey! Bike is still on the balcony, honestly tired of climbing over it to hang laundry 😅',
        },
        allowOffer: true,
        choices: [
          {
            id: 'bike-service-math',
            tone: 'detective',
            label: { uk: 'Порахувати ТО після 2 років простою', en: 'Itemize the tune-up cost after 2 years' },
            playerMessage: {
              uk: 'Після 2 зим на балконі там точно заміна камери, змазка втулок і налаштування гальм — це ~1500 грн у веломайстерні. Заберу сьогодні за 4 850, звільню вам балкон!',
              en: 'Two winters on a balcony means cracked inner tubes, new cables, and a full tune-up (~€35). I’ll clear your balcony today for 24% off!',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 10,
          },
          {
            id: 'ask-lock-pump',
            tone: 'polite',
            label: { uk: 'Попросити замок, насос і ліхтарики в комплект', en: 'Ask for U-lock, pump & lights included' },
            playerMessage: {
              uk: 'Добрий день! А замок, насос чи ліхтарики до нього залишились? За 5 500 заберу все разом сьогодні ввечері!',
              en: 'Hi! Any lock, pump, or bike lights left with it? I’ll grab the whole bundle tonight for 14% off!',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ох, ну ти по фактах розклав. Дружина сказала, якщо сьогодні винесу його з балкона — зробить мені млинці. Забирай за 4 850!',
          en: 'Oof, fair math. My wife promised pancakes if I clear the balcony today. Take it for 24% off!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Велоексперт (-24%)!', en: 'Bike Mechanic Math (-24%)!' },
          summary: {
            uk: 'Точний розрахунок ТО і бажання продавця звільнити балкон зекономили 1 550 грн!',
            en: 'Factoring in tune-up costs plus balcony urgency saved you 24%!',
          },
          finalPriceUah: 4850,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Так! Важкий U-lock замок, насос, дзвіночок і 2 USB-ліхтарики! За 5 500 забирай весь вело-арсенал!',
          en: 'Yep! Heavy U-lock, pump, bell, and USB lights! Take the whole cycling kit for 14% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Велосипед + замок + насос + світло!', en: 'Bike + U-Lock + Pump + Lights!' },
          summary: {
            uk: 'Знижка 900 грн плюс повний набір велоаксесуарів безкоштовно!',
            en: '14% off plus a complete commuter accessory bundle for free!',
          },
          finalPriceUah: 5500,
          bonusValueUah: 1300,
        },
      },
    },
  },

  {
    id: 'acoustic-guitar',
    title: {
      uk: 'Акустична гітара Yamaha • З автографом барда',
      en: 'Yamaha Acoustic Guitar • Signed by Mystery Guy',
    },
    category: 'hobby',
    priceUah: 4600,
    minPriceUah: 3300,
    stealPriceUah: 3500,
    condition: 'good',
    location: { uk: 'Одеса, Центр', en: 'Odesa, Center' },
    postedAt: { uk: '4 год тому', en: '4 hrs ago' },
    views: 109,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Чудова дзвінка Yamaha F310, гриф рівний, струни стоять Elixir (правда ставив рік тому). На деці маркером чийсь автограф з фестивалю 2019 року — наче якогось відомого інді-музиканта, але забув ім’я. Можна стерти спиртом або хвалитись друзям!',
      en: 'Warm-sounding Yamaha F310, straight neck, Elixir strings (about a year old). Signed in Sharpie on the body by some indie musician at a 2019 festival — forgot who. Wipe it with rubbing alcohol or brag to friends!',
    },
    clueHint: {
      uk: 'Спробуйте запропонувати бартер або збити ціну за «автограф ноунейма» та нові струни!',
      en: 'Try pitching a barter trade or haggling down for the random Sharpie signature + new strings!',
    },
    image: './images/items/acoustic-guitar.jpg',
    seller: {
      name: { uk: 'Ілля Акорд', en: 'Illia Chord' },
      avatarColor: '#7c2d12',
      initials: 'ІА',
      rating: 4.9,
      dealsCount: 11,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'hipster',
      badge: { uk: 'Музикант', en: 'Musician' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Yamaha ще тут, звучить дуже тепло, тільки струни вже просять заміни.',
          en: 'Hey! The Yamaha is still here, sounds super warm, just needs a fresh set of strings.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'sharpie-haggle',
            tone: 'funny',
            label: { uk: 'Пожартувати, що автограф ноунейма здешевлює гітару', en: 'Joke that a mystery Sharpie drops the value' },
            playerMessage: {
              uk: 'Нові струни Elixir 700 грн + спирт відтирати «відомого невідомого» 😂 За 3 450 заберу і зіграю біля вогнища!',
              en: 'Fresh Elixir strings + rubbing alcohol to erase "Mystery Indie Guy" 😂 How about 25% off?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 15,
          },
          {
            id: 'barter-speaker',
            tone: 'barter',
            label: { uk: 'Обмін на колонку JBL Charge + доплата', en: 'Offer trade: JBL speaker + cash' },
            playerMessage: {
              uk: 'Якщо перестав грати, може обмін на портативну колонку JBL Charge 4 в ідеалі + 1 500 грн від мене?',
              en: 'If you’re not playing anymore, wanna swap for a mint JBL Charge speaker + €33 cash?',
            },
            nextNodeId: 'end-barter',
            patienceDelta: 20,
          },
          {
            id: 'ask-gigbag',
            tone: 'polite',
            label: { uk: 'Спитати про чохол, тюнер і каподастр', en: 'Ask about gig bag, tuner & capo' },
            playerMessage: {
              uk: 'Добрий день! А утеплений чохол, тюнер чи каподастр є до неї? За 4 000 комплектом заберу!',
              en: 'Hi! Do you have a padded gig bag, tuner, or capo? I’ll take the bundle for 13% off!',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ахах, а раптом він ще стане зіркою Євробачення і ти пошкодуєш, що стер? 😂 Забирай за 3 450!',
          en: 'Haha what if he wins a Grammy someday and you regret wiping it? 😂 Take it for 25% off!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Знижка за автограф (-25%)!', en: 'Mystery Autograph Discount (-25%)!' },
          summary: {
            uk: 'Гумор про автограф і ціну нових струн зекономив 1 150 грн!',
            en: 'Jokes about the Sharpie autograph and new strings saved 25%!',
          },
          finalPriceUah: 3450,
        },
      },
      'end-barter': {
        id: 'end-barter',
        sellerMessage: {
          uk: 'О, JBL на пікніки — це якраз те, що треба замість гітари! По руках, обмін + 1 500!',
          en: 'Oh, a JBL speaker for picnics is way easier to carry than a guitar! Deal, trade + €33!',
        },
        outcome: {
          type: 'barter',
          title: { uk: 'Музичний бартер на JBL!', en: 'Music Trade for a JBL!' },
          summary: {
            uk: 'Обміняли колонку з невеликою доплатою на легендарну Yamaha F310.',
            en: 'Traded a portable speaker + small cash for a Yamaha F310.',
          },
          finalPriceUah: 1500,
          bonusValueUah: 900,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Є крутий чохол, прищіпка-тюнер, каподастр і жменя медіаторів! За 4 000 віддам усе!',
          en: 'Got a padded gig bag, clip-on tuner, capo, and a handful of picks! All yours for 13% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Повний набір гітариста!', en: 'Complete Guitarist Bundle!' },
          summary: {
            uk: 'Знижка 600 грн плюс чохол, тюнер і каподастр у подарунок!',
            en: '13% off plus gig bag, tuner, capo, and picks included!',
          },
          finalPriceUah: 4000,
          bonusValueUah: 950,
        },
      },
    },
  },

  {
    id: 'dumbbells',
    title: {
      uk: 'Розбірні гантелі 2×16 кг • 5 поверх без ліфта',
      en: 'Adjustable Dumbbells 2×16kg • 5th Floor No Lift',
    },
    category: 'hobby',
    priceUah: 2800,
    minPriceUah: 1850,
    stealPriceUah: 2000,
    condition: 'good',
    location: { uk: 'Київ, Солом’янка', en: 'Kyiv, Solomianka' },
    postedAt: { uk: '6 год тому', en: '6 hrs ago' },
    views: 132,
    tags: ['negotiable', 'pickup_only'],
    description: {
      uk: 'Чавунні гантелі, сумарно 32 кг чистої сили! Купив 1 січня на хвилі мотивації «нове життя». З тих пір ними ідеально підпирати балконні двері. ТІЛЬКИ САМОВИВІЗ: хрущовка, 5 поверх, ліфта нема, спина в мене болить.',
      en: 'Cast iron adjustable dumbbells, 32 kg total! Bought Jan 1st during a "New Year New Me" phase. Since then they’ve been a great balcony doorstop. PICKUP ONLY: 5th floor walk-up, no elevator, my back hurts.',
    },
    clueHint: {
      uk: '32 кг з 5-го поверху без ліфта! Жоден інший покупець не захоче їх нести — це ваш головний козир!',
      en: '32 kg down 5 flights of stairs! Nobody else wants to carry them — huge leverage!',
    },
    image: './images/items/dumbbells.jpg',
    seller: {
      name: { uk: 'Віктор ЗОЖ', en: 'Viktor Fitness' },
      avatarColor: '#3f3f46',
      initials: 'ВЗ',
      rating: 4.8,
      dealsCount: 5,
      memberSince: '2023',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'tired',
      badge: { uk: 'Самовивіз', en: 'Pickup only' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Гантелі на місці, 32 кг чекають свого Геракла. Поштою не шлю, бо я їх сам донизу не дотягну 😅',
          en: 'Hey! Dumbbells are here, 32 kg awaiting Hercules. Zero chance I’m carrying these down to ship 😅',
        },
        allowOffer: true,
        choices: [
          {
            id: 'stairs-discount',
            tone: 'funny',
            label: { uk: '«Спуск з 5 поверху — це вже перше тренування!»', en: '"Carrying them down 5 floors IS workout #1!"' },
            playerMessage: {
              uk: 'Знести 32 кг пішки з 5-го поверху — це робота вантажника на 800 грн! 😂 За 1 950 приїду з другом і винесемо їх мовчки сьогодні ввечері!',
              en: 'Hauling 32 kg down 5 flights is mover’s pay! 😂 Give me 30% off and I’ll bring a buddy to haul them away tonight!',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 25,
          },
          {
            id: 'ask-more-gym',
            tone: 'polite',
            label: { uk: 'Спитати, що ще залишилось від «нового життя 1 січня»', en: 'Ask what else is left from Jan 1st resolution' },
            playerMessage: {
              uk: 'Знайома історія з 1 січня! За 2 200 заберу з 5-го поверху — а там ще килимка для йоги чи турніка випадково нема?',
              en: 'Classic Jan 1st vibe! I’ll climb the 5 floors for 21% off — any yoga mat or pull-up bar collecting dust too?',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 20,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ахаха, погоджуюсь! Перший підхід безкоштовно на сходах 😂 Забирай за 1 950 грн, тільки не впусти на ногу!',
          en: 'Hahaha fair! First deadlift set is free on the stairs 😂 30% off, deal — don’t drop them on your toe!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Знижка за 5 поверхів (-30%)!', en: '5-Flight Walk-Up Discount (-30%)!' },
          summary: {
            uk: 'Ви перетворили відсутність ліфта на економію 850 грн!',
            en: 'Turned a 5th-floor walk-up into a 30% discount!',
          },
          finalPriceUah: 1950,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Є новий каремат, скакалка і резинки для фітнесу — усе ще з бірками! За 2 200 забирай весь мій «ЗОЖ-2026»!',
          en: 'Got a brand-new yoga mat, jump rope, and resistance bands — tags still on! Take my entire "2026 Fitness Era" for 21% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Весь домашній спортзал у подарунок!', en: 'Entire Home Gym Thrown In!' },
          summary: {
            uk: 'Знижка 600 грн + новий килимок, скакалка і фітнес-резинки безкоштовно!',
            en: '21% off plus a new yoga mat, jump rope, and resistance bands!',
          },
          finalPriceUah: 2200,
          bonusValueUah: 900,
        },
      },
    },
  },

  {
    id: 'skateboard',
    title: {
      uk: 'Скейтборд компліт • Купив у 30, впав 1 раз',
      en: 'Complete Skateboard • Bought at 30, Fell Once',
    },
    category: 'hobby',
    priceUah: 2200,
    minPriceUah: 1400,
    stealPriceUah: 1550,
    condition: 'like_new',
    location: { uk: 'Київ, ВДНГ', en: 'Kyiv, VDNH' },
    postedAt: { uk: '2 год тому', en: '2 hrs ago' },
    views: 241,
    tags: ['urgent', 'negotiable'],
    description: {
      uk: 'Криза середнього віку підказала купити скейт. Проїхав 40 метрів на ВДНГ, зробив ефектне сальто спиною в асфальт, полежав, подумав про життя і вирішив продати. Дека 8.0, підшипники ABEC-7, майже новий!',
      en: 'Midlife crisis told me to buy a skateboard. Rolled 40 meters, executed a spectacular backflip onto concrete, lay there contemplating life, and decided to sell. 8.0 deck, ABEC-7 bearings, practically new!',
    },
    clueHint: {
      uk: 'Продавець із чудовим почуттям гумору! Підтримайте тему «30+ і болить спина» — може статися диво.',
      en: 'Seller has a great sense of humor! Lean into the "30+ back pain" solidarity!',
    },
    image: './images/items/skateboard.jpg',
    seller: {
      name: { uk: 'Дмитро 30+', en: 'Dmytro 30+' },
      avatarColor: '#0284c7',
      initials: 'Д3',
      rating: 5.0,
      dealsCount: 8,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 1 хв', en: 'Replies in 1 min' },
      personality: 'weirdo',
      badge: { uk: 'Травмпункт', en: 'Survived' },
      initialPatience: 90,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Скейт ще є, пишу лежачи з маззю від синців 😂 Скільки тобі років, друже? Я несу моральну відповідальність!',
          en: 'Hey! Board is still here, texting you lying down with an ice pack 😂 How old are you? I feel morally responsible!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'age-solidarity',
            tone: 'funny',
            label: { uk: '«Мені 32, купую разом з ібупрофеном!»', en: '"I’m 32, buying it along with ibuprofen!"' },
            playerMessage: {
              uk: 'Мені 32, і в мене теж криза середнього віку! Обіцяю носити шолом і купити тобі пачку знеболювального + каву, якщо віддаси за символічну ціну 😂',
              en: 'I’m 32 and also mid-crisis! I promise to wear a helmet and bring you coffee + ibuprofen if you pass the torch cheap 😂',
            },
            nextNodeId: 'end-secret',
            patienceDelta: 25,
          },
          {
            id: 'normal-haggle',
            tone: 'polite',
            label: { uk: 'Попросити знижку до 1 550 грн', en: 'Ask for 30% off' },
            playerMessage: {
              uk: 'Одужуй! Мені 19, кістки ще гумові 😅 За 1 550 заберу сьогодні біля ВДНГ!',
              en: 'Get well soon! I’m 19, still made of rubber 😅 Could you do 30% off near the park today?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 15,
          },
        ],
      },
      'end-secret': {
        id: 'end-secret',
        sellerMessage: {
          uk: 'АХАХАХА БРАТ ПО СПИНІ! 😂 Забирай його за 400 грн + великий капучино, але обіцяй скинути фото після перших 40 метрів! Шолом у подарунок!',
          en: 'AHAHAHA FELLOW BAD-BACK BROTHER! 😂 Take it for €9 + a large cappuccino, just text me after your first 40 meters! Free helmet included!',
        },
        outcome: {
          type: 'secret',
          title: { uk: 'Братство 30+: скейт за 400 грн і каву!', en: '30+ Club: Board for €9 & Coffee!' },
          summary: {
            uk: 'Ваша іронія про ібупрофен розсмішила продавця до сліз — скейт майже задарма + шолом!',
            en: 'Ibuprofen solidarity made the seller’s day — practically free skateboard + helmet!',
          },
          finalPriceUah: 400,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ех, 19 років... золоті часи! Забирай за 1 550 грн, зроби за мене хоча б одне оллі!',
          en: 'Ah, to be 19 again... Take it for 30% off, land one ollie for me!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Молодіжна знижка (-30%)!', en: 'Youth Discount (-30%)!' },
          summary: {
            uk: 'Забрали майже новий компліт зі знижкою 650 грн.',
            en: 'Grabbed a nearly brand-new complete board at 30% off.',
          },
          finalPriceUah: 1550,
        },
      },
    },
  },

  {
    id: 'camping-tent',
    title: {
      uk: 'Намет 2-місний • Пережив 1 фестиваль',
      en: '2-Person Camping Tent • Survived 1 Festival',
    },
    category: 'hobby',
    priceUah: 2900,
    minPriceUah: 2050,
    stealPriceUah: 2200,
    condition: 'good',
    location: { uk: 'Львів, Левандівка', en: 'Lviv, Levandivka' },
    postedAt: { uk: '9 год тому', en: '9 hrs ago' },
    views: 83,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Легкий двошаровий намет, ставиться за 5 хвилин. Був на одному музичному фестивалі під зливою — не протік! Правда, два кілочки залишились у карпатському ґрунті, тому в комплекті 8 замість 10.',
      en: 'Lightweight double-wall tent, sets up in 5 minutes. Survived a torrential music festival completely dry! Lost 2 tent pegs in the mud, so 8 out of 10 pegs included.',
    },
    clueHint: {
      uk: 'Немає 2 кілочків — гарний привід попросити знижку або спальник/каремат у комплект!',
      en: 'Missing 2 stakes — great reason to ask for a discount or extra camping gear!',
    },
    image: './images/items/camping-tent.jpg',
    seller: {
      name: { uk: 'Катя Туристка', en: 'Katia Camper' },
      avatarColor: '#166534',
      initials: 'КТ',
      rating: 4.9,
      dealsCount: 15,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 10 хв', en: 'Replies in 10 min' },
      personality: 'hipster',
      badge: { uk: 'Туризм', en: 'Outdoors' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Намет чистенький, просушений на балконі, пахне лісом і пригодами 🌲',
          en: 'Hey! Tent is clean, dried out nicely, still smells like pine forest and adventure 🌲',
        },
        allowOffer: true,
        choices: [
          {
            id: 'pegs-discount',
            tone: 'detective',
            label: { uk: 'Збити ціну через загублені кілочки', en: 'Haggle down over missing tent pegs' },
            playerMessage: {
              uk: 'Класний намет! Але набір алюмінієвих кілочків коштує ще 350 грн + доставка. Давайте 2 150 і забираю!',
              en: 'Great tent! Replacement alloy pegs cost extra plus shipping. How about 26% off?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 5,
          },
          {
            id: 'camping-bundle',
            tone: 'polite',
            label: { uk: 'Спитати про каремат чи ліхтарик у подарунок', en: 'Ask for a sleeping pad or headlamp bonus' },
            playerMessage: {
              uk: 'Їду вперше в похід! Якщо докинете каремат або налобний ліхтарик — заберу за 2 500!',
              en: 'Going on my first camping trip! Throw in a foam mat or headlamp and I’ll buy for 14% off!',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 20,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Справедливо, за кілочки мій косяк! За 2 150 віддам, гарного походу!',
          en: 'Fair enough, my bad on the lost pegs! 26% off works, happy camping!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Похідна економія (-26%)!', en: 'Trail Bargain (-26%)!' },
          summary: {
            uk: 'Зауваження про неповний комплект принесло знижку 750 грн.',
            en: 'Noting the missing stakes shaved 26% off the price.',
          },
          finalPriceUah: 2150,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Ой, для першого походу обов’язково допоможу! За 2 500 кладу і каремат, і налобний ліхтарик, і нові кілочки куплю по дорозі на пошту! 🏕️',
          en: 'Aww for your first trip I got you! For 14% off I’ll pack a sleeping mat AND a headlamp! 🏕️',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Повний туристичний стартер-пак!', en: 'Full Camping Starter Pack!' },
          summary: {
            uk: 'Знижка 400 грн + каремат та налобний ліхтарик у подарунок!',
            en: '14% off plus a free sleeping pad and headlamp!',
          },
          finalPriceUah: 2500,
          bonusValueUah: 800,
        },
      },
    },
  },
];
