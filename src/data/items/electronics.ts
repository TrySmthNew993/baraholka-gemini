import type { MarketplaceItem } from '../../types/game';

export const ELECTRONICS_ITEMS: MarketplaceItem[] = [
  {
    id: 'iphone-13',
    title: {
      uk: 'iPhone 13 128GB Midnight • Батарея 78%',
      en: 'iPhone 13 128GB Midnight • 78% Battery',
    },
    category: 'electronics',
    priceUah: 16500,
    minPriceUah: 13200,
    stealPriceUah: 13800,
    condition: 'good',
    location: { uk: 'Київ, Позняки', en: 'Kyiv, Pozniaky' },
    postedAt: { uk: '18 хв тому', en: '18 min ago' },
    views: 142,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Телефон у чохлі з першого дня, носився дуже акуратно. Батарея 78%, але тримає день спокійно! Усі функції працюють, Face ID ок. Є коробка, кабель трохи замотаний ізолентою. Причина продажу — перейшов на 15 Pro. Пишіть, на дзвінки не відповідаю.',
      en: 'Kept in a case since day one, super clean. Battery is 78% but easily lasts all day! Face ID works great. Comes with box, charging cable has a bit of electrical tape. Selling because I upgraded to 15 Pro. Text only, no calls.',
    },
    clueHint: {
      uk: 'Зверніть увагу на «усі функції працюють» — про True Tone і заміну екрана ні слова.',
      en: 'Notice it says "all functions work" — nothing about True Tone or original display.',
    },
    image: './images/items/iphone-13.jpg',
    seller: {
      name: { uk: 'Валєра Техно', en: 'Valera Tech' },
      avatarColor: '#0f766e',
      initials: 'ВТ',
      rating: 4.4,
      dealsCount: 47,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 1 хв', en: 'Replies in 1 min' },
      personality: 'reseller',
      badge: { uk: 'Топ-продавець', en: 'Frequent Seller' },
      initialPatience: 60,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Вітаю! Айфон ще є, але вже троє питали. Якщо сьогодні заберете — можу скинути 500 грн на каву.',
          en: 'Hey! iPhone is still here, though 3 people already messaged. Grab it today and I’ll knock off €10.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'check-screen',
            tone: 'detective',
            label: { uk: 'Спитати про True Tone і батарею', en: 'Ask about True Tone & battery' },
            playerMessage: {
              uk: 'Привіт! А екран рідний, True Tone працює? Бо заміна батареї 78% ще влетить у 2000 грн.',
              en: 'Hey! Is the screen original with True Tone? Plus replacing a 78% battery costs extra.',
            },
            nextNodeId: 'screen-check',
            patienceDelta: -5,
            priceDeltaPct: -10,
          },
          {
            id: 'lowball',
            tone: 'bold',
            label: { uk: '«Брат, за 9000 заберу зараз»', en: '"Bro, €200 cash right now"' },
            playerMessage: {
              uk: 'Брат, давай по-братськи — 9000 грн і я вже їду на Позняки!',
              en: 'Bro let’s be real — half price cash right now and I’m on my way!',
            },
            nextNodeId: 'angry-reseller',
            patienceDelta: -45,
          },
          {
            id: 'polite-fast',
            tone: 'fast',
            label: { uk: 'Швидка доставка + невеликий торг', en: 'Quick deal + polite discount' },
            playerMessage: {
              uk: 'Добрий день! Готовий забрати сьогодні, якщо зійдемось на приємній ціні з урахуванням акумулятора.',
              en: 'Hi! Ready to buy today if we can meet at a fair price considering the battery.',
            },
            nextNodeId: 'polite-offer',
            patienceDelta: 10,
            priceDeltaPct: -8,
          },
        ],
      },
      'screen-check': {
        id: 'screen-check',
        sellerMessage: {
          uk: 'Ну... якщо чесно, екран мінявся пів року тому на хороший GX OLED, True Tone не перенесли. Але кольори топ! Тому готовий віддати зі знижкою.',
          en: 'Well... to be honest, the screen was swapped 6 months ago to a decent aftermarket OLED, no True Tone. Colors look great though! I’ll drop the price.',
        },
        setPricePct: 86,
        allowOffer: true,
        choices: [
          {
            id: 'expose-walk',
            tone: 'detective',
            label: { uk: 'Відмовитись: це не оригінал!', en: 'Walk away: hidden aftermarket screen!' },
            playerMessage: {
              uk: 'Ага, значить не рідний екран і мертва батарея, а в описі «ідеал»! Дякую, такий конструктор мені не потрібен.',
              en: 'Aha, aftermarket screen AND dead battery when the ad says mint! No thanks, I’m dodging this bullet.',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'squeeze-steal',
            tone: 'bold',
            label: { uk: 'Дотиснути до мінімуму за чесність', en: 'Push to rock-bottom for honesty' },
            playerMessage: {
              uk: 'Ціную, що зізнався! Але з китайським дисплеєм і 78% батареєю це максимум -20%. Заберу прямо зараз.',
              en: 'Appreciate the honesty! With a third-party screen and 78% battery, -20% is the absolute max. Take it or leave it.',
            },
            nextNodeId: 'end-steal',
            patienceDelta: -10,
          },
        ],
      },
      'angry-reseller': {
        id: 'angry-reseller',
        sellerMessage: {
          uk: 'Який я тобі брат? За 9000 купи собі iPhone 8 з розбитою спинкою! Нормальну ціну називай або гуляй.',
          en: 'Who are you calling bro? Go buy a cracked iPhone 8 for that! Give me a real offer or beat it.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'apologize-recover',
            tone: 'funny',
            label: { uk: 'Вибачитись жартом і запропонувати норм ціну', en: 'Laugh it off & offer fair price' },
            playerMessage: {
              uk: 'Окей, окей, вибач, внутрішній перекуп прокинувся 😂 Давай серйозно: заберу за -12% і закину на каву.',
              en: 'Okay fair, my inner lowballer slipped out 😂 Seriously though: -12% and I’ll pick it up right now.',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 20,
          },
          {
            id: 'double-down',
            tone: 'bold',
            label: { uk: '«Ну 9500 і шоколадка, ок?»', en: '"Fine, +€5 and a Snickers?"' },
            playerMessage: {
              uk: 'Ну давай 9500 і снікерс, більше він не коштує!',
              en: 'Fine, add five bucks and a Snickers, that’s all it’s worth!',
            },
            nextNodeId: 'end-blocked',
            patienceDelta: -40,
          },
        ],
      },
      'polite-offer': {
        id: 'polite-offer',
        sellerMessage: {
          uk: 'Приємно спілкуватись з адекватною людиною! Скину 8% і ще покладу новий силіконовий чохол та скло в подарунок.',
          en: 'Refreshingly polite buyer! I’ll knock 8% off AND throw in a brand new silicone case and screen protector.',
        },
        setPricePct: 92,
        allowOffer: true,
        choices: [
          {
            id: 'take-bonus',
            tone: 'accept',
            label: { uk: 'Забрати зі знижкою і подарунками', en: 'Take the discount + freebies' },
            playerMessage: {
              uk: 'О, з чохлом і склом — ідеально! Домовились, оформляю!',
              en: 'Case and glass included? Perfect! Deal, let’s close it!',
            },
            nextNodeId: 'end-bonus',
          },
          {
            id: 'ask-more-discount',
            tone: 'polite',
            label: { uk: 'Відмовитись від чохла заради ще більшої знижки', en: 'Skip freebies for bigger discount' },
            playerMessage: {
              uk: 'Чохли в мене є, краще скиньте ще трохи від ціни — і забираю без перевірок по годині.',
              en: 'I have cases already — knock a bit more off the cash price instead and I’ll buy immediately.',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Та всі зараз такі продають! Ну й шукай свій «оригінал» за 22 тисячі...',
          en: 'Everyone sells them like that! Good luck finding an "original" one then...',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Неоригінальний екран викрито!', en: 'Aftermarket Screen Exposed!' },
          summary: {
            uk: 'Ви розкусили перекупа: за «ідеальним станом» ховався китайський екран без True Tone.',
            en: 'You saw right through the flipper: "mint condition" hid a cheap aftermarket screen.',
          },
          finalPriceUah: 0,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ех, важкий ти клієнт, але гроші потрібні сьогодні. Забирай за 13 500 грн, по руках!',
          en: 'Ugh, tough negotiator, but I need cash today. Take it for 18% off, deal!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Перекупив самого перекупа!', en: 'Out-Flipped the Flipper!' },
          summary: {
            uk: 'Ви збили ціну на 3 000 грн на iPhone 13 — блискуча перемога!',
            en: 'You shaved 18% off an iPhone 13 from a seasoned reseller!',
          },
          finalPriceUah: 13500,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Хах, ладно, оцінив гумор. Забирай зі знижкою 12%, чекаю на Позняках!',
          en: 'Haha alright, good recovery. Take it for 12% off, see you soon!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Врятований торг!', en: 'Recovered the Deal!' },
          summary: {
            uk: 'Після зухвалого старту ви вчасно пожартували і вибили -12%.',
            en: 'You recovered from a risky lowball with humor and scored 12% off.',
          },
          finalPriceUah: 14500,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Супер! Пакую телефон, чохол і 2 захисних скла. Дякую за адекватність!',
          en: 'Awesome! Packing the phone, case, and 2 screen protectors. Thanks!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Знижка + комплект аксесуарів!', en: 'Discount + Free Accessories!' },
          summary: {
            uk: 'Ввічливість окупилась: -8% від ціни плюс чохол і захисне скло у подарунок.',
            en: 'Politeness paid off: 8% off plus a new case and tempered glass for free.',
          },
          finalPriceUah: 15200,
          bonusValueUah: 900,
        },
      },
      'end-blocked': {
        id: 'end-blocked',
        sellerMessage: {
          uk: 'Іди їж свій снікерс сам. ЧС.',
          en: 'Go eat your Snickers yourself. Blocked.',
        },
        outcome: {
          type: 'blocked',
          title: { uk: 'Валєра кинув вас у ЧС!', en: 'Valera Blocked You!' },
          summary: {
            uk: 'Жарти про снікерс з перекупами рідко закінчуються добром.',
            en: 'Snickers jokes rarely fly with seasoned phone flippers.',
          },
          finalPriceUah: 16500,
        },
      },
    },
  },

  {
    id: 'rtx-3070',
    title: {
      uk: 'Відеокарта RTX 3070 8GB • «Не майнилась»',
      en: 'RTX 3070 8GB GPU • "Never Mined"',
    },
    category: 'electronics',
    priceUah: 12800,
    minPriceUah: 9600,
    stealPriceUah: 10200,
    condition: 'fair',
    location: { uk: 'Бровари, Центр', en: 'Brovary, Center' },
    postedAt: { uk: '45 хв тому', en: '45 min ago' },
    views: 318,
    tags: ['urgent', 'negotiable'],
    description: {
      uk: 'Карта стояла в домашньому ПК дівчини, грала тільки в Sims 4 та дивилася YouTube. В наявності 14 однакових штук — друзі попросили продати. Пломби нема, бо чистив від пилу щомісяця з любов’ю.',
      en: 'Was in my girlfriend’s home PC, only played Sims 4 and watched YouTube. I have 14 identical units available — selling for friends. Warranty seal broken because I lovingly dusted them every month.',
    },
    clueHint: {
      uk: '«14 однакових штук від дівчини» — класика криптоферми! Запитайте про тести FurMark.',
      en: '"14 identical units from girlfriend’s PC" — classic mining rig! Ask about FurMark temps.',
    },
    image: './images/items/rtx-3070.jpg',
    seller: {
      name: { uk: 'Крипто-Дімон', en: 'Crypto Dimon' },
      avatarColor: '#4338ca',
      initials: 'КД',
      rating: 4.1,
      dealsCount: 62,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'reseller',
      badge: { uk: '14 в наявності', en: '14 in stock' },
      initialPatience: 65,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Карта вогонь, холодна як серце колишньої. Скільки штук треба — одну чи зразу фер... ой, на два компи?',
          en: 'Yo! Card runs ice cold. How many do you need — one or a whole ri... uh, for two PCs?',
        },
        allowOffer: true,
        choices: [
          {
            id: 'call-out-mining',
            tone: 'detective',
            label: { uk: 'Підколоти про «14 компів дівчини»', en: 'Call out the "14 girlfriends" story' },
            playerMessage: {
              uk: '14 однакових RTX 3070 грали в Sims? 😂 Давай без казок — вона ж з ферми. Які температури хотспоту в FurMark?',
              en: '14 identical RTX 3070s playing Sims? 😂 Drop the story — it’s from a mining rig. What are the FurMark hotspot temps?',
            },
            nextNodeId: 'admits-mining',
            patienceDelta: -10,
            priceDeltaPct: -15,
          },
          {
            id: 'play-dumb',
            tone: 'polite',
            label: { uk: 'Спитати про гарантію та перевірку', en: 'Ask for benchmark video & warranty' },
            playerMessage: {
              uk: 'Добрий день! Зможете скинути відео тесту в FurMark на 10 хвилин і тест пам’яті?',
              en: 'Hi! Could you send a 10-minute FurMark stress test video and VRAM check?',
            },
            nextNodeId: 'test-excuse',
            patienceDelta: -5,
          },
          {
            id: 'bundle-offer',
            tone: 'fast',
            label: { uk: 'Сказати, що берете для ремонту/обслуговування', en: 'Offer quick pickup as-is' },
            playerMessage: {
              uk: 'Мені не страшно, що після майнінгу — сам поміняю термопрокладки. Але й ціна має бути відповідна.',
              en: 'I don’t mind ex-mining cards — I’ll replace thermal pads myself. Price has to reflect that though.',
            },
            nextNodeId: 'respect-offer',
            patienceDelta: 15,
            priceDeltaPct: -18,
          },
        ],
      },
      'admits-mining': {
        id: 'admits-mining',
        sellerMessage: {
          uk: 'Хах, спалив! Окей, стояли в прохолодному підвалі з андервольтом. Але кулер на одній трохи шелестить, а хотспот 94°C.',
          en: 'Haha busted! Fine, they ran in a cool basement undervolted. One fan rattles a tiny bit and hotspot hits 94°C.',
        },
        setPricePct: 82,
        allowOffer: true,
        choices: [
          {
            id: 'exposed-hotspot',
            tone: 'detective',
            label: { uk: '94°C хотспот — відмовитись!', en: '94°C hotspot — walk away!' },
            playerMessage: {
              uk: 'Хотспот 94°C і пожовтілі банки пам’яті — це квиток у сервіс за місяць. Дякую за чесність, пас!',
              en: '94°C hotspot and cooked VRAM — that’s a ticking time bomb. Thanks for the honesty, hard pass!',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'steal-mining',
            tone: 'bold',
            label: { uk: 'Вибити ціну 9 800 грн з урахуванням ремонту', en: 'Demand 24% off for pad/fan fix' },
            playerMessage: {
              uk: 'Нові кулери + термопрокладки — це ще 1500 грн. Заберу за 9 800 прямо зараз, поки ти їх взагалі можеш продати.',
              en: 'New fans + thermal pads cost extra. I’ll take one right now for 24% off before prices drop further.',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'test-excuse': {
        id: 'test-excuse',
        sellerMessage: {
          uk: 'Блін, зараз системник розібраний, можу тільки сфоткати як вона красиво лежить на килимі. Бери так, мамою клянусь працює!',
          en: 'Man, my PC is disassembled right now, I can only send a pic of it on the carpet. Trust me bro, works 100%!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'red-flag',
            tone: 'detective',
            label: { uk: '«Нема тестів — нема грошей»', en: '"No benchmark — no deal"' },
            playerMessage: {
              uk: 'Без тестів і на чесному слові — точно з ферми з відвалом чіпа. Я не граю в лотерею!',
              en: 'No tests and "trust me bro" screams dead VRAM. Not playing Russian roulette today!',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'push-hard',
            tone: 'bold',
            label: { uk: 'Нахабно вимагати перевірку вдома за півціни', en: 'Demand half price without tests' },
            playerMessage: {
              uk: 'Кота в мішку за 12800? За 6000 заберу як донора!',
              en: 'A mystery brick for full price? I’ll give you half as a donor card!',
            },
            nextNodeId: 'end-blocked',
            patienceDelta: -60,
          },
        ],
      },
      'respect-offer': {
        id: 'respect-offer',
        sellerMessage: {
          uk: 'О, своя людина! Поважаю без лицемірства. Віддам найкращу з партії (яка стояла біля вікна) за 10 200 грн і ще тюбик MX-4 підкину!',
          en: 'Ah, a pro! Love the zero-BS attitude. I’ll pick the healthiest unit from the batch for 20% off AND throw in a tube of MX-4 thermal paste!',
        },
        setPricePct: 80,
        allowOffer: true,
        choices: [
          {
            id: 'take-paste',
            tone: 'accept',
            label: { uk: 'Забрати карту + термопасту MX-4', en: 'Take the GPU + free thermal paste' },
            playerMessage: {
              uk: 'Ось це ділова розмова! Забираю з пастою, кидай номер карти!',
              en: 'Now we’re talking! Deal with the MX-4 included!',
            },
            nextNodeId: 'end-bonus',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Ну як знаєш, геймери заберуть, їм головне щоб FPS був...',
          en: 'Suit yourself, someone else won’t even ask about temps...',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Криптоферму розсекречено!', en: 'Crypto Farm Exposed!' },
          summary: {
            uk: 'Ви вчасно зрозуміли, що «ПК дівчини для Sims» насправді майнив 24/7 у гаражі.',
            en: 'You dodged an overworked mining GPU disguised as a "Sims 4 PC".',
          },
          finalPriceUah: 0,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ладно, ти мене добив. Забирай за 9 800, хоч частину електрики відіб’ю 😅',
          en: 'Fine, you win. Take it for 24% off, at least it pays part of my electric bill 😅',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Майнер здався!', en: 'Miner Surrendered!' },
          summary: {
            uk: 'Збили 3 000 грн завдяки аргументам про термопрокладки і хотспот!',
            en: 'Knocked 24% off by leveraging hotspot temps and fan wear!',
          },
          finalPriceUah: 9800,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Красава! Вже пакую в антистатик + паста в коробці. Успішного геймінгу!',
          en: 'Legend! Packing it in an anti-static bag with the MX-4 paste. Enjoy!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Знижка -20% + термопаста MX-4!', en: '20% Off + Free MX-4 Paste!' },
          summary: {
            uk: 'Знайшли спільну мову з майнером — отримали найкращий екземпляр і пасту.',
            en: 'Spoke the miner’s language — got the best card in the batch plus thermal paste.',
          },
          finalPriceUah: 10200,
          bonusValueUah: 400,
        },
      },
      'end-blocked': {
        id: 'end-blocked',
        sellerMessage: {
          uk: 'За 6000 купи собі GTX 1050 і грай у сапера. Блок.',
          en: 'Go buy a GTX 1050 and play Minesweeper. Blocked.',
        },
        outcome: {
          type: 'blocked',
          title: { uk: 'Крипто-Дімон заблокував вас', en: 'Crypto Dimon Blocked You' },
          summary: {
            uk: 'Пропозиція «як донора за півціни» виявилась надто болючою.',
            en: 'Calling his prized GPU a "donor brick" triggered an instant block.',
          },
          finalPriceUah: 12800,
        },
      },
    },
  },

  {
    id: 'mech-keyboard',
    title: {
      uk: 'Механічна клавіатура Keychron • Сині свічі',
      en: 'Keychron Mechanical Keyboard • Blue Switches',
    },
    category: 'electronics',
    priceUah: 3200,
    minPriceUah: 2400,
    stealPriceUah: 2550,
    condition: 'like_new',
    location: { uk: 'Львів, Сихів', en: 'Lviv, Sykhiv' },
    postedAt: { uk: '1 год тому', en: '1 hr ago' },
    views: 89,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Купив місяць тому для кодингу. Клікає так гучно й соковито, що дівчина поставила ультиматум: або клавіатура, або я. Обираю дівчину, тому терміново продаю. Повний комплект.',
      en: 'Bought a month ago for coding. The blue switches click so loud my girlfriend gave me an ultimatum: the keyboard or her. Choosing her, so selling fast. Full box included.',
    },
    clueHint: {
      uk: 'Йому потрібна тиха периферія — можливо, погодиться на бартер або швидкий самовивіз!',
      en: 'He desperately needs quieter gear — try pitching a trade or sympathy!',
    },
    image: './images/items/mech-keyboard.jpg',
    seller: {
      name: { uk: 'Макс Python', en: 'Max Python' },
      avatarColor: '#2563eb',
      initials: 'МП',
      rating: 5.0,
      dealsCount: 9,
      memberSince: '2022',
      responseSpeed: { uk: 'Відповідає за 3 хв', en: 'Replies in 3 min' },
      personality: 'geek',
      badge: { uk: 'Перевірений', en: 'Verified' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Клавіатура ще є. КЛАЦ-КЛАЦ на всю квартиру, пиши швидше, поки вона з кухні не чує 😅',
          en: 'Hey! Still available. CLACK-CLACK echoing through the whole flat, reply fast before she hears me typing 😅',
        },
        allowOffer: true,
        choices: [
          {
            id: 'barter-silent',
            tone: 'barter',
            label: { uk: 'Запропонувати обмін на тиху клавіатуру + доплату', en: 'Offer trade: silent keyboard + cash' },
            playerMessage: {
              uk: 'Рятую твої стосунки! Маю безшумну Logitech MX Keys mini в ідеалі — давай обмін + моя символічна доплата 1200 грн?',
              en: 'Let me save your relationship! I have a whisper-quiet slim keyboard — trade + €28 cash?',
            },
            nextNodeId: 'barter-happy',
            patienceDelta: 20,
          },
          {
            id: 'empathy-discount',
            tone: 'funny',
            label: { uk: 'Пожартувати про «змінити дівчину» і збити ціну', en: 'Joke about saving his relationship' },
            playerMessage: {
              uk: 'Чоловіче, тримайся! Куплю цей «кулемет» сьогодні за 2500 грн, щоб ти нарешті спав на ліжку, а не на дивані.',
              en: 'Stay strong brother! I’ll take this machine gun off your hands today for 22% off so you can sleep in bed again.',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 15,
          },
          {
            id: 'nitpick-geek',
            tone: 'detective',
            label: { uk: 'Сказати, що сині свічі ніхто не любить', en: 'Say nobody buys blue switches anymore' },
            playerMessage: {
              uk: 'Сині свічі зараз неліквід, усі на лінійних червоних сидять. 2700 — її реальна ціна.',
              en: 'Clicky blue switches are hard to resell, everyone wants reds now. 15% off is fair.',
            },
            nextNodeId: 'geek-debate',
            patienceDelta: -15,
            priceDeltaPct: -12,
          },
        ],
      },
      'barter-happy': {
        id: 'barter-happy',
        sellerMessage: {
          uk: 'БОЖЕ, ТИ ГЕНІЙ! Тільки що показав їй твою клаву — вона вперше за тиждень усміхнулась! По руках, давай обмін + 1000 грн!',
          en: 'OMG YOU ARE A GENIUS! Just showed her your silent keyboard and she smiled for the first time all week! Deal + €22!',
        },
        outcome: {
          type: 'barter',
          title: { uk: 'Врятував стосунки бартером!', en: 'Relationship-Saving Trade!' },
          summary: {
            uk: 'Ви обміняли тиху клавіатуру з мінімальною доплатою та стали героєм для пари зі Львова.',
            en: 'You traded a quiet keyboard plus small cash and became a relationship hero.',
          },
          finalPriceUah: 1000,
          bonusValueUah: 600,
        },
      },
      'geek-debate': {
        id: 'geek-debate',
        sellerMessage: {
          uk: 'Ей, сині свічі — це тактильний кайф! Але ок, за 2800 віддам, бо справді треба швидше продати.',
          en: 'Hey, blue switches have tactile soul! Fine, I’ll drop 12% since I really need it gone.',
        },
        setPricePct: 88,
        allowOffer: true,
        choices: [
          {
            id: 'accept-2800',
            tone: 'accept',
            label: { uk: 'Забрати за 2800 грн', en: 'Accept 12% off' },
            playerMessage: {
              uk: 'Домовились! Забираю за 2800, привіт дівчині 😄',
              en: 'Deal! Taking it at 12% off, tell your girlfriend she’s welcome 😄',
            },
            nextNodeId: 'end-deal',
          },
          {
            id: 'stall-too-long',
            tone: 'walkaway',
            label: { uk: '«Подумаю до п’ятниці»', en: '"Let me think until Friday"' },
            playerMessage: {
              uk: 'Хмм, ще гляну пару варіантів на маркетплейсі, може в п’ятницю напишу.',
              en: 'Hmm I’ll browse a few other listings first, maybe I’ll text Friday.',
            },
            nextNodeId: 'end-snatched',
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ахаха, аргумент про диван спрацював на 100%! Забирай за 2500 грн, рятівнику!',
          en: 'Hahaha the couch argument hit too close to home! Take it for 22% off, savior!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Диванна дипломатія (-22%)!', en: 'Couch Diplomacy (-22%)!' },
          summary: {
            uk: 'Гумор і співчуття спрацювали краще за будь-які аргументи — вибили 2500 грн!',
            en: 'Humor and empathy beat hardball tactics — scored 22% off!',
          },
          finalPriceUah: 2500,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Супер, біжу на пошту, поки не передумала!',
          en: 'Awesome, running to the post office right now!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Чесна угода на Keychron', en: 'Solid Keychron Deal' },
          summary: {
            uk: 'Забрали майже нову механіку зі знижкою 12%.',
            en: 'Picked up a nearly new mechanical keyboard at 12% off.',
          },
          finalPriceUah: 2800,
        },
      },
      'end-snatched': {
        id: 'end-snatched',
        sellerMessage: {
          uk: 'Сорі, щойно колега з офісу побачив оголошення і забрав за 3200 без торгу!',
          en: 'Sorry, a coworker just spotted the ad and bought it for full price!',
        },
        outcome: {
          type: 'snatched',
          title: { uk: 'Колега перехопив клавіатуру!', en: 'Snatched by a Coworker!' },
          summary: {
            uk: 'Поки ви думали до п’ятниці, товар забрали за повну ціну.',
            en: 'While you waited until Friday, someone paid full asking price.',
          },
          finalPriceUah: 3200,
        },
      },
    },
  },

  {
    id: 'thinkpad-x260',
    title: {
      uk: 'Ноутбук Lenovo ThinkPad X260 • Невбиваємий',
      en: 'Lenovo ThinkPad X260 • Indestructible',
    },
    category: 'electronics',
    priceUah: 6900,
    minPriceUah: 5500,
    stealPriceUah: 5800,
    condition: 'good',
    location: { uk: 'Харків, Наукова', en: 'Kharkiv, Naukova' },
    postedAt: { uk: '2 год тому', en: '2 hrs ago' },
    views: 112,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Легендарний ThinkPad: i5, 8GB RAM, SSD 256GB. Дві батареї (внутрішня + зовнішня). Пережив 3 курси універу, на корпусі є наліпки Arch Linux (можу зняти, але +10 до карми якщо залишите).',
      en: 'Legendary ThinkPad: i5, 8GB RAM, 256GB SSD. Dual batteries. Survived 3 uni semesters, covered in Arch Linux stickers (can peel off, though leaving them gives +10 karma).',
    },
    clueHint: {
      uk: 'Продавець — фанат Linux! Похваліть Arch або запитайте про док-станцію.',
      en: 'The seller is a Linux fan! Compliment Arch Linux or ask about extra ThinkPad gear.',
    },
    image: './images/items/thinkpad-x260.jpg',
    seller: {
      name: { uk: 'Олег Root', en: 'Oleg Root' },
      avatarColor: '#334155',
      initials: 'ОR',
      rating: 4.9,
      dealsCount: 15,
      memberSince: '2019',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'student',
      badge: { uk: 'Arch BTW', en: 'Arch BTW' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! ThinkPad на місці, зараз на ньому крутиться свіжий Arch. Тобі під навчання чи роботу?',
          en: 'Hey! ThinkPad is still here, running fresh Arch right now. Getting it for study or work?',
        },
        allowOffer: true,
        choices: [
          {
            id: 'linux-bro',
            tone: 'funny',
            label: { uk: '«Наклейки Arch не знімай! I use Arch btw»', en: '"Keep the Arch stickers! I use Arch btw"' },
            playerMessage: {
              uk: 'Ні в якому разі не знімай наліпки Arch! Сам на Linux сиджу, шукаю саме X260 під термінал. Для своїх скинеш?',
              en: 'Do NOT peel off the Arch stickers! Fellow Linux user here looking for an X260 terminal rig. Any community discount?',
            },
            nextNodeId: 'linux-bond',
            patienceDelta: 25,
            priceDeltaPct: -15,
          },
          {
            id: 'windows-ask',
            tone: 'polite',
            label: { uk: 'Попросити поставити Windows і скинути ціну', en: 'Ask to install Windows + discount' },
            playerMessage: {
              uk: 'Мені для Excel, а зможете Windows 10 поставити? І за 6000 заберу!',
              en: 'Need it for Excel — could you install Windows 10 on it? And I’ll take it for 13% off!',
            },
            nextNodeId: 'windows-pain',
            patienceDelta: -20,
          },
          {
            id: 'battery-check',
            tone: 'detective',
            label: { uk: 'Спитати знос обох батарей', en: 'Ask about wear on both batteries' },
            playerMessage: {
              uk: 'Який відсоток зносу обох батарей? І матриця IPS чи звичайна TN?',
              en: 'What’s the wear level on both batteries? And is the screen IPS or TN?',
            },
            nextNodeId: 'specs-honest',
            patienceDelta: 5,
            priceDeltaPct: -10,
          },
        ],
      },
      'linux-bond': {
        id: 'linux-bond',
        sellerMessage: {
          uk: 'Ооо, повага! 🐧 Брат по терміналу! За 5 800 віддам, та ще й оригінальну док-станцію і запасну зарядку докину безкоштовно!',
          en: 'Ohhh respect! 🐧 Fellow penguin! I’ll let it go for 16% off AND throw in the original docking station + spare charger for free!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Братство Linux: -16% + док-станція!', en: 'Linux Brotherhood: -16% + Dock!' },
          summary: {
            uk: 'Пароль «I use Arch btw» відкрив максимальну щедрість продавця!',
            en: 'Dropping "I use Arch btw" unlocked a discount plus a free dock and charger!',
          },
          finalPriceUah: 5800,
          bonusValueUah: 1100,
        },
      },
      'windows-pain': {
        id: 'windows-pain',
        sellerMessage: {
          uk: 'Windows... на святий ThinkPad... ти мені серце розбиваєш 😩 Але ок, за 6300 накачу вінду і відправлю.',
          en: 'Windows... on a sacred ThinkPad... you’re breaking my heart 😩 Fine, 9% off and I’ll flash Windows.',
        },
        setPricePct: 91,
        allowOffer: true,
        choices: [
          {
            id: 'accept-win',
            tone: 'accept',
            label: { uk: 'Погодитись на 6300 грн з Windows', en: 'Accept 9% off with Windows' },
            playerMessage: {
              uk: 'Дякую, мені якраз під роботу ідеально! Оформляємо!',
              en: 'Thanks, that’s perfect for my job! Let’s do it!',
            },
            nextNodeId: 'end-deal',
          },
        ],
      },
      'specs-honest': {
        id: 'specs-honest',
        sellerMessage: {
          uk: 'Матриця IPS FullHD, але зовнішня батарея має 35% зносу (тримає 3.5 години сумарно). Скину до 5 700, бо шариш у деталях.',
          en: 'Screen is IPS FullHD, external battery has 35% wear (3.5 hrs total). I’ll drop it to 17% off since you know your stuff.',
        },
        setPricePct: 83,
        allowOffer: true,
        choices: [
          {
            id: 'take-steal',
            tone: 'accept',
            label: { uk: 'Забрати за 5 700 грн!', en: 'Lock in 17% off!' },
            playerMessage: {
              uk: 'IPS + 5700 — це топ-ціна! Беру, відправляй!',
              en: 'IPS at 17% off is an instant buy! Deal!',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Домовились, ставлю Windows і пакую!',
          en: 'Deal, installing Windows and packing it up!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Надійна покупка ThinkPad', en: 'Solid ThinkPad Deal' },
          summary: {
            uk: 'Отримали ноутбук з попередньо встановленою Windows та знижкою 9%.',
            en: 'Got the laptop with Windows pre-installed and 9% off.',
          },
          finalPriceUah: 6300,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Супер, радий що йде в тямущі руки!',
          en: 'Awesome, glad it’s going to someone who knows ThinkPads!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Снайпер заліза (-17%)!', en: 'Hardware Sniper (-17%)!' },
          summary: {
            uk: 'Точні технічні питання збили ціну на 1 200 грн без жодного конфлікту.',
            en: 'Smart technical questions knocked 17% off with zero friction.',
          },
          finalPriceUah: 5700,
        },
      },
    },
  },

  {
    id: 'airpods-pro',
    title: {
      uk: 'AirPods Pro 2 • Подарунок колишнього',
      en: 'AirPods Pro 2 • Gift From My Ex',
    },
    category: 'electronics',
    priceUah: 4200,
    minPriceUah: 2800,
    stealPriceUah: 3000,
    condition: 'like_new',
    location: { uk: 'Одеса, Аркадія', en: 'Odesa, Arcadia' },
    postedAt: { uk: '9 хв тому', en: '9 min ago' },
    views: 264,
    tags: ['urgent', 'no_haggle'],
    description: {
      uk: 'Подарував колишній на 14 лютого, майже не користувалась, хочу швидше позбутися спогадів! Звук гучний, підключаються швидко, серійник пробивається на сайті! Забирайте швидше, ціна смішна!',
      en: 'Ex bought these for Valentine’s Day, barely used, just want the memories gone! Loud sound, pairs fast, serial number checks out online! Grab quick, crazy cheap price!',
    },
    clueHint: {
      uk: 'Ціна підозріло низька, а фраза «серійник пробивається» — улюблена фішка копій! Перевірте шумодав і підсвітку.',
      en: 'Way too cheap, and "serial number checks out" is classic replica talk! Ask about ANC & voice prompts.',
    },
    image: './images/items/airpods-pro.jpg',
    seller: {
      name: { uk: 'Крістіна ✨', en: 'Kristina ✨' },
      avatarColor: '#db2777',
      initials: 'КР',
      rating: 3.7,
      dealsCount: 4,
      memberSince: '2026',
      responseSpeed: { uk: 'Відповідає миттєво', en: 'Instant replies' },
      personality: 'reseller',
      badge: { uk: 'Новий акаунт', en: 'New account' },
      initialPatience: 50,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привітик! Так, ще є, але треба передоплата 500 грн на карту, бо вже 5 дівчат хочуть забрати! 😊',
          en: 'Hii! Yes still available, just need a €15 deposit on my card because 5 people want them right now! 😊',
        },
        allowOffer: true,
        choices: [
          {
            id: 'ask-anc',
            tone: 'detective',
            label: { uk: 'Спитати про звук при підключенні та Apple ID', en: 'Ask about pairing sound & Find My' },
            playerMessage: {
              uk: 'Привіт! А при підключенні вони кажуть голосом «Bluetooth connected» чи стандартний звук Apple? І чи працює точний пошук в Локаторі?',
              en: 'Hey! When pairing, do they say "Ze Bluetooth device is ready to pair" or normal Apple chime? Does Precision Finding work?',
            },
            nextNodeId: 'replica-slip',
            patienceDelta: -20,
          },
          {
            id: 'refuse-prepay',
            tone: 'detective',
            label: { uk: 'Перевірка на пошті без передоплати', en: 'Insist on safe delivery, no deposit' },
            playerMessage: {
              uk: 'Без передоплат — оформлю безпечну доставку і перевірю шумодав та просвіт кришки ліхтариком на пошті.',
              en: 'No bank deposits — I’ll use buyer-protected shipping and check ANC and lid translucency on pickup.',
            },
            nextNodeId: 'scammer-busted',
            patienceDelta: -35,
          },
          {
            id: 'naive-haggle',
            tone: 'polite',
            label: { uk: 'Попросити скинути до 3500 грн', en: 'Ask for 15% off' },
            playerMessage: {
              uk: 'Співчуваю щодо колишнього! А за 3500 віддасте?',
              en: 'Sorry about your ex! Would you take 15% off?',
            },
            nextNodeId: 'trap-yes',
            patienceDelta: 10,
            priceDeltaPct: -16,
          },
        ],
      },
      'replica-slip': {
        id: 'replica-slip',
        sellerMessage: {
          uk: 'Емм... ну там приємний жіночий голос каже «Power on», це ж нова прошивка iOS 19, хіба ні?? 😅 Ой, тобто колишній казав що 1 в 1 люкс копія...',
          en: 'Uhh... a nice lady voice says "Power on", isn’t that the new iOS update?? 😅 Oh wait, my ex said they’re "1:1 luxury edition"...',
        },
        choices: [
          {
            id: 'expose-fake',
            tone: 'detective',
            label: { uk: 'Викрити фейк і зберегти гроші!', en: 'Call out the fake & save your money!' },
            playerMessage: {
              uk: '«Люкс копія» за 4200 грн, якій ціна 600 грн на базарі! Дякую, що зекономили мені гроші, гарного дня!',
              en: 'A €15 knockoff sold for €95! Thanks for accidentally confessing, saved me a scam!',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'buy-replica-cheap',
            tone: 'funny',
            label: { uk: 'Запропонувати реальну ціну копії (700 грн)', en: 'Offer real knockoff price (€15)' },
            playerMessage: {
              uk: 'Хах, ну за 700 грн заберу в зал, щоб не шкода було загубити!',
              en: 'Haha fair enough — I’ll give you €15 as beater gym earbuds!',
            },
            nextNodeId: 'end-secret',
          },
        ],
      },
      'scammer-busted': {
        id: 'scammer-busted',
        sellerMessage: {
          uk: 'Ой, мені ніколи ходити по поштах, і взагалі якісь ви підозрілі... Ліхтариком ще світити придумали! Все, не продаю вам.',
          en: 'Ugh I don’t have time for buyer protection, and shining a flashlight on the lid is weird! Forget it!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Шахрайка злилася сама!', en: 'Scammer Exposed Herself!' },
          summary: {
            uk: 'Відмова від передоплати на карту миттєво викрила підробку (або скам).',
            en: 'Refusing the sketchy card deposit instantly exposed the replica scam.',
          },
          finalPriceUah: 0,
        },
      },
      'trap-yes': {
        id: 'trap-yes',
        sellerMessage: {
          uk: 'Забирайте хоч за 3400! Тільки скиньте завдаток прямо зараз, а то черга! І в них ще світлодіод синім блимає — дуже стильно!',
          en: 'Take them for even less! Just send the deposit right now! Oh and the earbuds blink blue and red — super stylish!',
        },
        choices: [
          {
            id: 'spot-blinking',
            tone: 'detective',
            label: { uk: 'Синій світлодіод?! Це 100% підробка!', en: 'Blinking blue LED?! 100% fake!' },
            playerMessage: {
              uk: 'Справжні AirPods не блимають як поліцейська мигалка! 😅 Розвод не вдався!',
              en: 'Real AirPods don’t flash like police sirens! 😅 Nice try!',
            },
            nextNodeId: 'end-exposed',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Ой, розумний який знайшовся... Блокую!',
          en: 'Ugh, what a know-it-all... Blocked!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Фейкові AirPods викрито!', en: 'Fake AirPods Busted!' },
          summary: {
            uk: 'Ви не повелися на «подарунок колишнього» й зберегли 4 200 грн від підробки.',
            en: 'You spotted the classic fake AirPods red flags and saved your cash!',
          },
          finalPriceUah: 0,
        },
      },
      'end-secret': {
        id: 'end-secret',
        sellerMessage: {
          uk: 'Ахаха, ну ти хоч без істерик! Реально забирай за 700, бо мені їх і так подарували, а навушники норм басять 😂',
          en: 'Hahaha at least you’re chill about it! Honestly take them for €15, they actually have decent bass 😂',
        },
        outcome: {
          type: 'secret',
          title: { uk: 'Купив репліку за її чесну ціну (-83%)!', en: 'Bought the Knockoff for Fair Price (-83%)!' },
          summary: {
            uk: 'Замість скандалу ви з гумором збили ціну з 4 200 до 700 грн — тепер є навушники для спортзалу!',
            en: 'Instead of arguing, you laughed it off and got gym earbuds for 83% off!',
          },
          finalPriceUah: 700,
        },
      },
    },
  },

  {
    id: 'digicam-y2k',
    title: {
      uk: 'Цифровий фотоапарат Canon PowerShot Y2K',
      en: 'Canon PowerShot Y2K Vintage Digicam',
    },
    category: 'electronics',
    priceUah: 3600,
    minPriceUah: 2400,
    stealPriceUah: 2600,
    condition: 'good',
    location: { uk: 'Київ, Поділ', en: 'Kyiv, Podil' },
    postedAt: { uk: '3 год тому', en: '3 hrs ago' },
    views: 195,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Той самий естетичний фотік із TikTok! Теплі вайбові кадри зі спалахом як у 2006 році. Працює на двох пальчикових батарейках, карта пам’яті SD на 512 МБ у комплекті (влізе 200 фоток чистої ностальгії).',
      en: 'That exact aesthetic digicam from TikTok! Warm 2006 flash vibes. Runs on 2 AA batteries, includes 512MB SD card (fits 200 shots of pure nostalgia).',
    },
    clueHint: {
      uk: 'Продавець-естет цінує креативність і трохи соромиться «хайпової» націнки.',
      en: 'Hipster seller appreciates photography talk and knows the TikTok markup is steep.',
    },
    image: './images/items/digicam-y2k.jpg',
    seller: {
      name: { uk: 'Софія Плівка', en: 'Sofia Film' },
      avatarColor: '#9333ea',
      initials: 'СП',
      rating: 4.9,
      dealsCount: 23,
      memberSince: '2022',
      responseSpeed: { uk: 'Відповідає за 10 хв', en: 'Replies in 10 min' },
      personality: 'hipster',
      badge: { uk: 'Вінтаж', en: 'Vintage' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Хей! Так, Canon ще вільний. Знімає просто магічно, особливо вночі зі спалахом ✨',
          en: 'Hey! Yep, the Canon is still free. Shoots pure magic, especially night flash ✨',
        },
        allowOffer: true,
        choices: [
          {
            id: 'compliment-vibe',
            tone: 'funny',
            label: { uk: 'Похвалити смак + сказати, що берете для зйомки друзів', en: 'Compliment the vibe & pitch your photo project' },
            playerMessage: {
              uk: 'Обожнюю старі CCD-матриці! Хочу познімати подорож у Карпати без телефона. Зробите творчу знижку для фотолюбителя?',
              en: 'Love old CCD sensors! Want to shoot a weekend road trip phone-free. Any fellow creative discount?',
            },
            nextNodeId: 'hipster-melts',
            patienceDelta: 20,
            priceDeltaPct: -22,
          },
          {
            id: 'reality-check',
            tone: 'detective',
            label: { uk: 'Нагадати, що 2 роки тому він коштував 400 грн', en: 'Mention these were €10 before TikTok' },
            playerMessage: {
              uk: 'Класний фотік, але ж це мильниця 2004 року на батарейках — 3600 це чиста націнка за TikTok! Може 2500?',
              en: 'Cool cam, but it’s a 2004 AA-battery point-and-shoot — €80 is pure TikTok tax! How about 30% off?',
            },
            nextNodeId: 'hipster-defends',
            patienceDelta: -18,
            priceDeltaPct: -14,
          },
          {
            id: 'ask-batteries',
            tone: 'polite',
            label: { uk: 'Спитати чи не окислився батарейний відсік', en: 'Check if battery compartment is clean' },
            playerMessage: {
              uk: 'Добрий день! Підкажіть, кришка батарейок тримається міцно, контакти не окислені? І чи є чохол?',
              en: 'Hi! Does the battery door latch tightly without corrosion? Any pouch included?',
            },
            nextNodeId: 'pouch-offer',
            patienceDelta: 5,
            priceDeltaPct: -10,
          },
        ],
      },
      'hipster-melts': {
        id: 'hipster-melts',
        sellerMessage: {
          uk: 'Ой, Карпати на CCD — це буде нереально красиво! 🏔️ Віддам за 2 500 грн, ще й мій ретро-шнурок на зап’ястя залишу!',
          en: 'Omg a mountain trip on CCD will look insane! 🏔️ I’ll drop it 30% AND include my vintage beaded wrist strap!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Збили TikTok-націнку на 30%!', en: 'Beat the TikTok Tax (-30%)!' },
          summary: {
            uk: 'Щира розмова про CCD-матриці розтопила продавчиню: 2 500 грн замість 3 600!',
            en: 'Talking CCD sensors melted the seller — scored 30% off plus a strap!',
          },
          finalPriceUah: 2500,
        },
      },
      'hipster-defends': {
        id: 'hipster-defends',
        sellerMessage: {
          uk: 'Ну слухай, попит формує ціну! Спробуй знайди живий Canon без битих пікселів. Але окей — 3 100 грн і ні копійкою менше.',
          en: 'Hey, supply and demand! Try finding a clean Canon with no dead pixels. Fine — 14% off, firm.',
        },
        setPricePct: 86,
        allowOffer: true,
        choices: [
          {
            id: 'take-3100',
            tone: 'accept',
            label: { uk: 'Погодитись на 3 100 грн', en: 'Accept 14% off' },
            playerMessage: {
              uk: 'Згода, аргумент зараховано! Забираю за 3100.',
              en: 'Fair point! I’ll take it at 14% off.',
            },
            nextNodeId: 'end-deal',
          },
          {
            id: 'mock-tiktok',
            tone: 'bold',
            label: { uk: '«Та мій телефон з фільтром краще знімає!»', en: '"My phone filter looks better anyway!"' },
            playerMessage: {
              uk: 'Та навіщо переплачувати, я завантажу фільтр на телефон безкоштовно! Даю 1800!',
              en: 'Why overpay when I can just use a phone app? Half price take it or leave it!',
            },
            nextNodeId: 'end-blocked',
            patienceDelta: -60,
          },
        ],
      },
      'pouch-offer': {
        id: 'pouch-offer',
        sellerMessage: {
          uk: 'Контакти чистенькі, кришка ідеальна! За 3 250 грн віддам разом із вінтажним шкіряним чохлом та кардрідером для iPhone!',
          en: 'Contacts are spotless, door latches great! For 10% off I’ll include a vintage leather pouch AND an SD card reader for your phone!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Повний Y2K-комплект у подарунок!', en: 'Full Y2K Kit Included!' },
          summary: {
            uk: 'Знижка 10% плюс вінтажний чохол і кардрідер — одразу готово до зйомки!',
            en: '10% off plus a leather pouch and SD card reader thrown in!',
          },
          finalPriceUah: 3250,
          bonusValueUah: 650,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Клас! Надсилаю сьогодні, гарних кадрів ✨',
          en: 'Awesome! Shipping today, happy shooting ✨',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Вдала покупка мильниці', en: 'Solid Digicam Deal' },
          summary: {
            uk: 'Забрали живий Canon PowerShot зі знижкою 14%.',
            en: 'Grabbed a clean Canon PowerShot at 14% off.',
          },
          finalPriceUah: 3100,
        },
      },
      'end-blocked': {
        id: 'end-blocked',
        sellerMessage: {
          uk: 'Ну от і користуйся фільтрами. Бай! 💅',
          en: 'Then go use your phone filters. Bye! 💅',
        },
        outcome: {
          type: 'blocked',
          title: { uk: 'Образили естетику — бан!', en: 'Insulted the Aesthetic — Blocked!' },
          summary: {
            uk: 'Ніколи не порівнюйте вінтажний CCD з фільтрами в Instagram!',
            en: 'Never compare a vintage CCD sensor to an Instagram filter!',
          },
          finalPriceUah: 3600,
        },
      },
    },
  },

  {
    id: 'ps4-slim',
    title: {
      uk: 'PlayStation 4 Slim 1TB + геймпад',
      en: 'PlayStation 4 Slim 1TB + Controller',
    },
    category: 'electronics',
    priceUah: 7800,
    minPriceUah: 6100,
    stealPriceUah: 6400,
    condition: 'good',
    location: { uk: 'Дніпро, Центр', en: 'Dnipro, Center' },
    postedAt: { uk: '5 год тому', en: '5 hrs ago' },
    views: 210,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Приставка в гарному стані, на 1 терабайт. У Red Dead Redemption 2 гуде трохи як Боїнг на зльоті, треба б почистити від пилу. Один оригінальний геймпад + шнури. Є 3 диски (FIFA 21, GTA V, God of War) — продаю окремо, але можна домовитись.',
      en: 'Great condition 1TB console. Sounds a bit like a Boeing taking off in Red Dead 2, probably needs dusting. One original controller + cables. Have 3 discs (FIFA 21, GTA V, God of War) sold separately unless we work something out.',
    },
    clueHint: {
      uk: 'В описі згадані 3 топові диски окремо — спробуйте вибити їх у комплект або поторгуватись за чистку!',
      en: 'The ad mentions 3 great game discs sold separately — try negotiating them into the bundle!',
    },
    image: './images/items/ps4-slim.jpg',
    seller: {
      name: { uk: 'Артем Геймер', en: 'Artem Gamer' },
      avatarColor: '#1d4ed8',
      initials: 'АГ',
      rating: 4.8,
      dealsCount: 11,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'student',
      badge: { uk: 'З іграми', en: 'Has discs' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Здоров! Сонька ще є, сам тільки вчора пройшов God of War і вирішив збирати на PS5.',
          en: 'Hey! PS4 is still here, just finished God of War yesterday and saving up for a PS5.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'ask-bundle-discs',
            tone: 'polite',
            label: { uk: 'Вибити диски GTA V і God of War у подарунок', en: 'Negotiate GTA V & God of War into bundle' },
            playerMessage: {
              uk: 'Вітаю з проходженням! Давай заберу за 7 200 грн, але закинеш туди GTA V і God of War, щоб не продавати їх окремо по пів року?',
              en: 'Congrats on beating it! I’ll buy it for 8% off if you throw in GTA V and God of War so you don’t have to sell discs separately?',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
          {
            id: 'boeing-cleaning',
            tone: 'detective',
            label: { uk: 'Збити ціну через шум «Боїнга» і чистку', en: 'Haggle down for jet-engine dust cleaning' },
            playerMessage: {
              uk: 'Чистка + заміна термопасти в сервісі коштує 1000 грн, плюс геймпад напевно вже з легким дріфтом? Давай за 6 300 заберу сьогодні!',
              en: 'Servicing the jet-engine fan and thermal paste costs extra, plus the DualShock has miles on it. How about 19% off today?',
            },
            nextNodeId: 'boeing-reply',
            patienceDelta: -10,
            priceDeltaPct: -15,
          },
          {
            id: 'barter-monitor',
            tone: 'barter',
            label: { uk: 'Обмін на монітор 144Hz для майбутньої PS5', en: 'Offer trade: 144Hz monitor for his PS5' },
            playerMessage: {
              uk: 'Якщо збираєш на PS5, тобі ж потрібен норм монітор! Маю 27" 144Hz — махнемось з твоєю невеличкою доплатою або 1 в 1?',
              en: 'If you’re getting a PS5 you’ll need a solid monitor! I’ve got a 27" 144Hz IPS — straight swap?',
            },
            nextNodeId: 'end-barter',
            patienceDelta: 20,
          },
        ],
      },
      'boeing-reply': {
        id: 'boeing-reply',
        sellerMessage: {
          uk: 'Геймпад не дріфтить, чесно! Але за чистку правда — гуде знатно. 6 400 грн і забирай просто приставку з кабелями.',
          en: 'No stick drift, promise! Fair point on the dust though. 18% off and take the console + cables.',
        },
        setPricePct: 82,
        allowOffer: true,
        choices: [
          {
            id: 'take-6400',
            tone: 'accept',
            label: { uk: 'Забрати за 6 400 грн!', en: 'Grab it at 18% off!' },
            playerMessage: {
              uk: '6400 — супер ціна! Замовляю доставку!',
              en: '18% off is a steal! Ordering now!',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Блін, реально влом ті диски окремо на пошту носити. Забирай за 7 200 разом з GTA V, God of War і ще FIFA 21 докину в нагрузку!',
          en: 'Honestly I hate shipping discs separately. Take it for 8% off with GTA V, God of War, AND I’ll toss in FIFA 21 too!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'PS4 + 3 культові гри в подарунок!', en: 'PS4 + 3 Hit Games Free!' },
          summary: {
            uk: 'Вибили знижку та ще й забрали 3 диски вартістю 1 600 грн безкоштовно!',
            en: 'Got 8% off AND scored 3 physical games for free!',
          },
          finalPriceUah: 7200,
          bonusValueUah: 1600,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'По руках! Видмеш пил — буде шепотіти. Пакую!',
          en: 'Deal! Blow out the dust and she’ll purr. Packing up!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Снайпер консолей (-18%)!', en: 'Console Sniper (-18%)!' },
          summary: {
            uk: 'Аргумент про чистку системи охолодження збив 1 400 грн!',
            en: 'Leveraging thermal paste maintenance saved you 18%!',
          },
          finalPriceUah: 6400,
        },
      },
      'end-barter': {
        id: 'end-barter',
        sellerMessage: {
          uk: 'ОГО! Я якраз хотів брати 144Hz під PS5! Махаємось 1 в 1, навіть диски тобі віддам за такий підгін!',
          en: 'WHOA! I was literally shopping for a 144Hz monitor! Straight swap, and I’ll even throw in the games!',
        },
        outcome: {
          type: 'barter',
          title: { uk: 'Обмін року: монітор на PS4 + ігри!', en: 'Trade of the Year: Monitor for PS4!' },
          summary: {
            uk: 'Ви влучили прямо в ціль — обміняли зайвий монітор на консоль із дисками!',
            en: 'Hit his exact wishlist — swapped a spare monitor for the console + discs!',
          },
          finalPriceUah: 0,
          bonusValueUah: 2400,
        },
      },
    },
  },

  {
    id: 'nintendo-switch',
    title: {
      uk: 'Nintendo Switch Lite • Легкий дріфт стіка',
      en: 'Nintendo Switch Lite • Slight Stick Drift',
    },
    category: 'electronics',
    priceUah: 5600,
    minPriceUah: 4200,
    stealPriceUah: 4400,
    condition: 'fair',
    location: { uk: 'Вінниця, Вишенька', en: 'Vinnytsia, Vyshenka' },
    postedAt: { uk: '6 год тому', en: '6 hrs ago' },
    views: 134,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Класна портативка в дорогу. Лівий стік інколи сам веде персонажа вліво, але в Animal Crossing та покрокових іграх майже не заважає! На екрані захисне скло. У комплекті оригінальна зарядка.',
      en: 'Great travel handheld. Left stick occasionally drifts left, barely noticeable in Animal Crossing or turn-based games! Screen protector installed. Original charger included.',
    },
    clueHint: {
      uk: 'Ремонт стіка на Switch Lite складніший ніж на звичайному Switch — це сильний аргумент для торгу!',
      en: 'Replacing a stick on Switch Lite requires opening the whole shell — great bargaining chip!',
    },
    image: './images/items/nintendo-switch.jpg',
    seller: {
      name: { uk: 'Тарас Мобайл', en: 'Taras Mobile' },
      avatarColor: '#dc2626',
      initials: 'ТМ',
      rating: 4.7,
      dealsCount: 8,
      memberSince: '2023',
      responseSpeed: { uk: 'Відповідає за 15 хв', en: 'Replies in 15 min' },
      personality: 'tired',
      badge: { uk: 'Чесний опис', en: 'Honest ad' },
      initialPatience: 70,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Switch ще лежить у шухляді. Про дріфт чесно написав, щоб без сюрпризів.',
          en: 'Hey! Switch is still sitting in my drawer. Was upfront about the drift so no surprises.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'repair-math',
            tone: 'detective',
            label: { uk: 'Пояснити вартість заміни стіка на Lite', en: 'Break down Switch Lite stick repair cost' },
            playerMessage: {
              uk: 'Ціную чесність! Але на Lite джойкони не знімаються — треба розбирати всю консоль, це ~1200 грн у майстра. За 4 300 заберу сьогодні!',
              en: 'Appreciate the honesty! On a Lite you can’t swap Joy-Cons — full teardown repair costs ~€28. How about 23% off today?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 5,
          },
          {
            id: 'ask-games',
            tone: 'polite',
            label: { uk: 'Спитати чи є картриджі або чохол', en: 'Ask if there are cartridges or a case' },
            playerMessage: {
              uk: 'Добрий день! А картриджі якісь залишились? Якщо докинете чохол чи гру — заберу за 5 000!',
              en: 'Hi! Any cartridges or carry case left over? Throw one in and I’ll take it for 10% off!',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
          {
            id: 'joke-left',
            tone: 'funny',
            label: { uk: 'Пожартувати про гру тільки ліворуч', en: 'Joke about only walking left' },
            playerMessage: {
              uk: 'Ну що ж, у Mario буду бігти назад 😂 Якщо скинете 15% — заберу просто зараз!',
              en: 'Guess I’m speedrunning Mario backwards 😂 Knock 15% off and I’ll grab it right now!',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ох, точно, я й забув що там корпус розбирати треба... Логічно! Забирай за 4 300 грн, щоб не пилився.',
          en: 'Oh right, forgot it’s a full teardown on the Lite... Fair math! Take it for 23% off.',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Інженерний торг (-23%)!', en: 'Repair Math Victory (-23%)!' },
          summary: {
            uk: 'Знання конструкції Switch Lite допомогло збити 1 300 грн за одне повідомлення.',
            en: 'Knowing Switch Lite teardown costs knocked 23% off in one message.',
          },
          finalPriceUah: 4300,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Є жорсткий кейс і картридж Mario Kart 8! За 5 000 віддам усе разом, мені все одно вже не треба.',
          en: 'I’ve got a hard travel case AND Mario Kart 8 cartridge! Take everything for 10% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Switch + Mario Kart 8 у подарунок!', en: 'Switch + Free Mario Kart 8!' },
          summary: {
            uk: 'Знижка 600 грн плюс картридж Mario Kart 8 і чохол у комплекті!',
            en: '10% off plus a travel case and Mario Kart 8 thrown in for free!',
          },
          finalPriceUah: 5000,
          bonusValueUah: 1500,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Хах, бігати назад у Маріо — це хардкор-режим! Забирай за 4 750, відправляю!',
          en: 'Haha backwards Mario is hard mode! Take it for 15% off, shipping out!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Весела угода (-15%)', en: 'Fun Deal (-15%)' },
          summary: {
            uk: 'Легкий гумор і швидка оплата принесли приємну знижку 15%.',
            en: 'Light humor and fast payment landed a smooth 15% discount.',
          },
          finalPriceUah: 4750,
        },
      },
    },
  },
];
