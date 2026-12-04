import type { MarketplaceItem } from '../../types/game';

export const FASHION_ITEMS: MarketplaceItem[] = [
  {
    id: 'jordan-sneakers',
    title: {
      uk: 'Кросівки Air Jordan • Взував 1 раз до АТБ',
      en: 'Air Jordan Sneakers • Worn Once to Store',
    },
    category: 'fashion',
    priceUah: 5200,
    minPriceUah: 3800,
    stealPriceUah: 4000,
    condition: 'like_new',
    location: { uk: 'Київ, Троєщина', en: 'Kyiv, Troieshchyna' },
    postedAt: { uk: '32 хв тому', en: '32 min ago' },
    views: 204,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Розмір 43 (27.5 см). Взував реально 1 раз до магазину і назад — зрозумів, що трохи тиснуть у пальці. Заломів на носку майже нема (ну може мікро), підошва біленька! Оригінал з Європи.',
      en: 'Size EU 43 (27.5 cm). Literally wore them once to the corner store and back — realized they’re half a size tight. Barely any toe crease (maybe micro), clean soles! Bought in Europe.',
    },
    clueHint: {
      uk: 'Спитайте про заломи на носку і коробку — продавець знає, що 43 розмір з нюансом важко продати.',
      en: 'Ask about toe-box creases and the original box — sneakerheads know missing box drops resale value.',
    },
    image: './images/items/jordan-sneakers.jpg',
    seller: {
      name: { uk: 'Максим Снікерхед', en: 'Maksym Sneakerhead' },
      avatarColor: '#b91c1c',
      initials: 'МС',
      rating: 4.6,
      dealsCount: 31,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 2 хв', en: 'Replies in 2 min' },
      personality: 'reseller',
      badge: { uk: 'Стрітвір', en: 'Streetwear' },
      initialPatience: 60,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Салют! Джордани ще є, стан пушка-бомба. На нозі виглядають на мільйон 🔥',
          en: 'Yo! Jordans are still up, clean pair. Look straight fire on feet 🔥',
        },
        allowOffer: true,
        choices: [
          {
            id: 'legit-check',
            tone: 'detective',
            label: { uk: 'Попросити фото бірки, устілки і коробки', en: 'Ask for size tag, stitching & box pics' },
            playerMessage: {
              uk: 'Привіт! Скинь фото бірки всередині, швів під устілкою і рідної коробки? Бо без коробки це мінус 20% від ринку.',
              en: 'Hey! Can you send pics of the inner size tag, insole stitching, and OG box? No box drops market value 20%.',
            },
            nextNodeId: 'no-box-confess',
            patienceDelta: -10,
            priceDeltaPct: -15,
          },
          {
            id: 'quick-offer',
            tone: 'fast',
            label: { uk: 'Забрати сьогодні за 4 300 без зайвих фото', en: 'Fast deal at 17% off' },
            playerMessage: {
              uk: 'Мій розмір! Якщо 100% оригінал і без дірок — оформляю прямо зараз за 4 300!',
              en: 'My exact size! If legit with clean soles, I’ll buy right now for 17% off!',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 10,
          },
          {
            id: 'insult-atb',
            tone: 'bold',
            label: { uk: '«Це паль із базару за 1500 грн!»', en: '"Fake market reps worth €30!"' },
            playerMessage: {
              uk: 'Та видно ж шо паль! Дам 1800 грн, якщо совість маєш.',
              en: 'Obviously fake reps! I’ll give you €35 max.',
            },
            nextNodeId: 'end-blocked',
            patienceDelta: -75,
          },
        ],
      },
      'no-box-confess': {
        id: 'no-box-confess',
        sellerMessage: {
          uk: 'Блін, бачу ти в темі 😅 Оригінал 100%, бірки рівні, але коробку викинув на кордоні, щоб у валізу влізли. Через це можу скинути до 3 950 грн!',
          en: 'Dang, you know your kicks 😅 100% authentic, clean tags, but I ditched the box at the airport to fit my suitcase. I’ll drop them 24% for no box!',
        },
        setPricePct: 76,
        allowOffer: true,
        choices: [
          {
            id: 'accept-3950',
            tone: 'accept',
            label: { uk: 'Забрати за 3 950 грн!', en: 'Grab at 24% off!' },
            playerMessage: {
              uk: 'Ось це вже чесна ціна без коробки! Забираю за 3 950!',
              en: 'Now that’s a fair no-box price! Deal at 24% off!',
            },
            nextNodeId: 'end-steal',
          },
          {
            id: 'ask-laces',
            tone: 'polite',
            label: { uk: 'Попросити ще запасні шнурки в комплект', en: 'Ask for extra laces too' },
            playerMessage: {
              uk: 'Давай за 4 100, але якщо докинеш запасні білі шнурки і формотримачі?',
              en: 'Make it 21% off if you throw in spare white laces and shoe trees?',
            },
            nextNodeId: 'end-bonus',
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'По руках, шариш у кросах! Вже пакую в крафтовий папір.',
          en: 'Deal, respect the sneaker knowledge! Packing them up safely.',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Снікер-аудит спрацював (-24%)!', en: 'Legit-Check Discount (-24%)!' },
          summary: {
            uk: 'Запитання про рідну коробку миттєво збило 1 250 грн!',
            en: 'Asking about the missing OG box instantly shaved 24% off!',
          },
          finalPriceUah: 3950,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Є нові білі шнурки й пінка для чистки! За 4 100 забирай усе разом!',
          en: 'Got fresh white laces and a sneaker cleaner foam! Take it all for 21% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Джордани + набір догляду!', en: 'Jordans + Free Care Kit!' },
          summary: {
            uk: 'Отримали знижку 1 100 грн плюс шнурки та пінку для чистки.',
            en: 'Scored 21% off plus spare laces and sneaker cleaner foam.',
          },
          finalPriceUah: 4100,
          bonusValueUah: 450,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Чітко і без зайвої води! 4 300 — твої, біжу відправляти!',
          en: 'Fast and clean! 17% off works, shipping them out!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Швидка перемога (-17%)', en: 'Fast Pickup Deal (-17%)' },
          summary: {
            uk: 'Впевнена пропозиція без зволікань дала знижку 900 грн.',
            en: 'A confident quick offer landed 17% off right away.',
          },
          finalPriceUah: 4300,
        },
      },
      'end-blocked': {
        id: 'end-blocked',
        sellerMessage: {
          uk: 'Очі протри, експерт! Носи гумові капці. ЧС.',
          en: 'Get your eyes checked, clown! Wear flip-flops. Blocked.',
        },
        outcome: {
          type: 'blocked',
          title: { uk: 'Снікерхед образився на «паль»', en: 'Sneakerhead Blocked You' },
          summary: {
            uk: 'Звинувачувати без доказів — найшвидший шлях у чорний список.',
            en: 'Calling legit kicks fake without proof = instant block.',
          },
          finalPriceUah: 5200,
        },
      },
    },
  },

  {
    id: 'leather-jacket',
    title: {
      uk: 'Вінтажна шкіряна куртка 90-х • Важить 4 кг',
      en: '90s Vintage Leather Jacket • Heavy 4kg',
    },
    category: 'fashion',
    priceUah: 3400,
    minPriceUah: 2300,
    stealPriceUah: 2500,
    condition: 'good',
    location: { uk: 'Львів, Центр', en: 'Lviv, Center' },
    postedAt: { uk: '3 год тому', en: '3 hrs ago' },
    views: 118,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Справжня товстезна волова шкіра з 1994 року! У ній можна кататись на мотоциклі, грати панк-рок або відчувати себе героєм «Бійцівського клубу». Підкладка ціла, блискавка YKK металева, трохи пахне вінтажем.',
      en: 'Thick genuine 1994 cowhide leather! Ride a motorcycle, play punk rock, or channel Fight Club energy. Lining intact, heavy metal YKK zippers, mild vintage aroma.',
    },
    clueHint: {
      uk: '«Трохи пахне вінтажем» — хімчистка шкіри коштує чимало! Використайте це або подружитесь на темі рок-музики.',
      en: '"Mild vintage aroma" — leather dry cleaning isn’t cheap! Use that or bond over rock music.',
    },
    image: './images/items/leather-jacket.jpg',
    seller: {
      name: { uk: 'Роман Рокер', en: 'Roman Rocker' },
      avatarColor: '#1f2937',
      initials: 'РР',
      rating: 4.9,
      dealsCount: 13,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає за 10 хв', en: 'Replies in 10 min' },
      personality: 'hipster',
      badge: { uk: 'Олдскул', en: 'Old-school' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Хей! Косуха ще висить у шафі, чекає свого героя. Розмір L, оверсайз на M теж круто сидить.',
          en: 'Hey! Leather jacket is still hanging in the closet waiting for its next owner. Size L, great oversized on M.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'dry-clean-angle',
            tone: 'detective',
            label: { uk: 'Згадати про вартість хімчистки шкіри', en: 'Factor in leather cleaning cost' },
            playerMessage: {
              uk: 'Куртка реально крута, але хімчистка і кондиціонер для шкіри, щоб прибрати запах 90-х, коштують ~900 грн. За 2 450 заберу!',
              en: 'Sick jacket, though leather conditioning & deodorizing that 90s smell costs ~€20. How about 28% off?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 5,
          },
          {
            id: 'rock-vibe',
            tone: 'funny',
            label: { uk: 'Сказати, що шукаєте куртку для рок-концерту', en: 'Say you need it for a rock gig' },
            playerMessage: {
              uk: 'Шукаю саме таку для нашого маленького інді-гурту! Якщо трохи скинете — запросимо на концерт безкоштовно 🎸',
              en: 'Need this exact jacket for my indie band’s gig! Drop the price a bit and you’re on the guest list 🎸',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 25,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Чесно, запах шафи там дійсно є 😅 Хімчистка виправдана — забирай за 2 450 грн!',
          en: 'Honestly yeah, it does smell like 1994 😅 Fair point on cleaning — take it for 28% off!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Знижка на хімчистку (-28%)!', en: 'Dry-Clean Discount (-28%)!' },
          summary: {
            uk: 'Влучний аргумент про догляд за вінтажною шкірою зекономив 950 грн.',
            en: 'Smart point about vintage leather care saved you 28%.',
          },
          finalPriceUah: 2450,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Ооо, для музиканта взагалі не шкода! 🤘 Віддам за 2 600 і ще банку воску для шкіри та шкіряний ремінь докину в подарунок!',
          en: 'Ohhh for a musician? Say less! 🤘 Take it for 24% off plus leather wax and a vintage belt for free!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Рок-н-рольний бонус (-24% + ремінь)!', en: 'Rock & Roll Bonus (-24% + Belt)!' },
          summary: {
            uk: 'Творчий підхід підкорив продавця — отримали знижку, віск і ремінь!',
            en: 'Music solidarity unlocked 24% off plus free leather wax and a belt!',
          },
          finalPriceUah: 2600,
          bonusValueUah: 650,
        },
      },
    },
  },

  {
    id: 'winter-puffer',
    title: {
      uk: 'Зимовий пуховик The North Face • Без 1 кнопки',
      en: 'The North Face Puffer Jacket • Missing 1 Snap',
    },
    category: 'fashion',
    priceUah: 4800,
    minPriceUah: 3500,
    stealPriceUah: 3700,
    condition: 'good',
    location: { uk: 'Івано-Франківськ', en: 'Ivano-Frankivsk' },
    postedAt: { uk: '5 год тому', en: '5 hrs ago' },
    views: 147,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Дуже теплий пуховик, пух 700, не збитий. Блискавка ідеальна, але знизу на вітрозахисній планці випала одна металева кнопка (в ательє поставлять за 100 грн). Носив один сезон.',
      en: 'Super warm 700-fill down puffer, lofty and clean. Main zipper is flawless, just missing one bottom snap button on the storm flap (tailor fix is €3). Worn one season.',
    },
    clueHint: {
      uk: 'Спитайте про голограму на бірці (перевірка оригіналу) або поторгуйтесь за ремонт кнопки в ательє.',
      en: 'Ask about the hologram authenticity tag or negotiate over the missing snap & tailoring.',
    },
    image: './images/items/winter-puffer.jpg',
    seller: {
      name: { uk: 'Назар Гори', en: 'Nazar Mountain' },
      avatarColor: '#0369a1',
      initials: 'НГ',
      rating: 4.9,
      dealsCount: 18,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'tired',
      badge: { uk: 'Зимове', en: 'Winter gear' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Пуховик ще є, реально гріє навіть у -20 у Буковелі.',
          en: 'Hey! Puffer is still up, genuinely keeps you warm even at -20°C in the mountains.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'check-tailor',
            tone: 'detective',
            label: { uk: 'Попросити фото голограми + знижку на ательє', en: 'Verify hologram tag + ask tailor discount' },
            playerMessage: {
              uk: 'Добрий день! Голограма на внутрішній бірці є? Якщо оригінал, заберу за 3 650 — якраз піду в ательє кнопку вставлю і в хімчистку віддам.',
              en: 'Hi! Does it have the inner hologram tag? If legit, I’ll take it for 24% off to cover tailoring and down wash.',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 10,
          },
          {
            id: 'seasonal-angle',
            tone: 'polite',
            label: { uk: 'Швидке оформлення за 4 000 грн', en: 'Quick checkout at 17% off' },
            playerMessage: {
              uk: 'Сподобався! Якщо за 4 000 віддасте — прямо зараз замовляю доставку без примірок і повернень.',
              en: 'Love it! If you do 17% off I’ll order right now with zero hassle.',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Голограма на місці, оригінал 100%, скинув фото! За 3 650 віддам, мені вже новий подарували.',
          en: 'Hologram is intact, 100% legit, pic sent! 24% off is a deal, I already got a new one.',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Тепла угода (-24%)!', en: 'Warm Winter Steal (-24%)!' },
          summary: {
            uk: 'Перевірили оригінальність і збили 1 150 грн на догляд та ательє.',
            en: 'Verified authenticity and saved 24% on tailoring & down cleaning.',
          },
          finalPriceUah: 3650,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Супер, 4 000 влаштовує! Вже складаю в пакет, сьогодні поїде!',
          en: 'Awesome, 17% off works! Packing it up to ship today!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Впевнена покупка (-17%)', en: 'Smooth Deal (-17%)' },
          summary: {
            uk: 'Швидке замовлення без зайвих питань принесло знижку 800 грн.',
            en: 'Fast no-hassle checkout landed 17% off.',
          },
          finalPriceUah: 4000,
        },
      },
    },
  },

  {
    id: 'designer-bag',
    title: {
      uk: 'Брендова шкіряна сумка • «100% оригінал»',
      en: 'Designer Leather Handbag • "100% Authentic"',
    },
    category: 'fashion',
    priceUah: 3900,
    minPriceUah: 2400,
    stealPriceUah: 2600,
    condition: 'like_new',
    location: { uk: 'Дніпро, Набережна', en: 'Dnipro, Embankment' },
    postedAt: { uk: '50 хв тому', en: '50 min ago' },
    views: 173,
    tags: ['no_haggle', 'delivery'],
    description: {
      uk: 'Шикарна брендова сумка! Купувала в бутику за кордоном (чек і пильник десь загубились при переїзді). Носила на одне весілля. Фурнітура блищить золотом! Без торгу, і так за копійки віддаю!',
      en: 'Gorgeous designer bag! Bought at an overseas boutique (lost the receipt and dustbag while moving). Carried to one wedding. Shiny gold hardware! Firm price, already a steal!',
    },
    clueHint: {
      uk: '«Загубила чек у бутику за кордоном» + підозріло низька ціна — запитайте про країну покупки і серійний номер!',
      en: '"Lost receipt at overseas boutique" + super low price — ask which boutique & serial code!',
    },
    image: './images/items/designer-bag.jpg',
    seller: {
      name: { uk: 'Анжеліка Люкс', en: 'Anzhelika Luxe' },
      avatarColor: '#be185d',
      initials: 'АЛ',
      rating: 4.0,
      dealsCount: 11,
      memberSince: '2023',
      responseSpeed: { uk: 'Відповідає за 2 хв', en: 'Replies in 2 min' },
      personality: 'reseller',
      badge: { uk: 'Люкс', en: 'Luxury' },
      initialPatience: 50,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Добрий день 💅 Сумка в наявності, вживу виглядає ще багатше! Торгу немає, вона в бутіку 400 євро коштує.',
          en: 'Hello 💅 Bag is available, looks even richer in person! Price is firm, retails for €400 in boutiques.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'boutique-question',
            tone: 'detective',
            label: { uk: 'Спитати про серійний код всередині і місто покупки', en: 'Ask for inner serial code & exact boutique' },
            playerMessage: {
              uk: 'Дуже красива! А в якому саме бутику брали? І скиньте, будь ласка, фото тиснення серійного коду всередині кишені.',
              en: 'So pretty! Which boutique was it bought at? Could you also snap a pic of the stamped inner serial code?',
            },
            nextNodeId: 'turkey-slip',
            patienceDelta: -20,
          },
          {
            id: 'flatter-haggle',
            tone: 'funny',
            label: { uk: 'Зробити комплімент стилю і попросити знижку', en: 'Compliment her taste & ask softly for a discount' },
            playerMessage: {
              uk: 'У вас неймовірний смак! 😍 Але без пильника і чека трохи страшно брати за повну ціну — зробите знижку до 3 100?',
              en: 'You have amazing taste! 😍 Without dustbag or receipt it’s tough at full price — could you do 20% off?',
            },
            nextNodeId: 'luxe-counter',
            patienceDelta: 10,
            priceDeltaPct: -15,
          },
        ],
      },
      'turkey-slip': {
        id: 'turkey-slip',
        sellerMessage: {
          uk: 'Ну... купувала в бутіку в Анталії біля готелю, там продавець клявся що це «оригінал із тієї самої фабрики»! Коду нема, бо це лімітка! 😅',
          en: 'Well... it was a boutique in Antalya near our resort, the shopkeeper swore it’s "from the exact same factory"! No serial code because it’s limited edition! 😅',
        },
        choices: [
          {
            id: 'expose-turkey',
            tone: 'detective',
            label: { uk: 'Викрити курортну підробку!', en: 'Call out the resort knockoff!' },
            playerMessage: {
              uk: '«З тієї самої фабрики в Анталії» — легендарна байка! 😄 За 3 900 продавати репліку з турецького базару не ок. Дякую, пас!',
              en: '"Same factory in a resort bazaar" — classic! 😄 Not paying €86 for a beach-market knockoff. Hard pass!',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'buy-honest-price',
            tone: 'bold',
            label: { uk: 'Запропонувати чесну ціну за якісну репліку (1 600)', en: 'Offer honest replica price (€35)' },
            playerMessage: {
              uk: 'На вигляд вона симпатична, але без бренду це звичайна сумка. За 1 600 грн заберу прямо зараз!',
              en: 'It’s cute regardless of brand, just worth regular bag money. I’ll give you 60% off right now!',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'luxe-counter': {
        id: 'luxe-counter',
        sellerMessage: {
          uk: 'Ой, ну ви така приємна! 😊 Добре, тільки вам скину до 3 250 грн, і ще хустинку на ручку подарую!',
          en: 'Aww you’re so sweet! 😊 Fine, just for you I’ll do 17% off and include a silk handle scarf!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Компліменти зламали «Без торгу»!', en: 'Charm Broke "Firm Price"!' },
          summary: {
            uk: 'Отримали -17% на оголошенні «без торгу» плюс шовкову хустинку!',
            en: 'Got 17% off a "firm price" listing plus a free handle scarf!',
          },
          finalPriceUah: 3250,
          bonusValueUah: 400,
        },
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Та ніхто на вулиці не відрізнить!! Ну й ходи з шопером! 😤',
          en: 'Nobody on the street can even tell!! Go carry a tote bag then! 😤',
        },
        outcome: {
          type: 'exposed',
          title: { uk: '«Бутік в Анталії» викрито!', en: 'Resort "Boutique" Exposed!' },
          summary: {
            uk: 'Питання про серійний номер врятувало вас від переплати за базарну репліку.',
            en: 'Asking for the serial code saved you from overpaying for a resort fake.',
          },
          finalPriceUah: 0,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ех, розкусила... Забирай за 1 600, я її десь за стільки ж там і сторгувала 😅',
          en: 'Ugh busted... Fine take it for 60% off, that’s basically what I paid there anyway 😅',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Збили ціну на 59%!', en: 'Slashed Price by 59%!' },
          summary: {
            uk: 'Викрили походження сумки й забрали її за реальною вартістю!',
            en: 'Uncovered its real origin and bought it for its true value!',
          },
          finalPriceUah: 1600,
        },
      },
    },
  },

  {
    id: 'casio-watch',
    title: {
      uk: 'Годинник Casio F-91W • Вічна класика 1989',
      en: 'Casio F-91W Watch • Timeless Classic',
    },
    category: 'fashion',
    priceUah: 1100,
    minPriceUah: 700,
    stealPriceUah: 750,
    condition: 'like_new',
    location: { uk: 'Тернопіль, Центр', en: 'Ternopil, Center' },
    postedAt: { uk: '8 год тому', en: '8 hrs ago' },
    views: 92,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Легендарний Casio F-91W! Батарейка тримає 7 років, переживе ядерну зиму, є будильник і легендарна зелена підсвітка з одного боку. Оригінал (при затисканні правої кнопки пише CASIo!).',
      en: 'Legendary Casio F-91W! 7-year battery life, survives the apocalypse, has alarm and the iconic tiny green side backlight. Authentic (displays CASIo when holding the right button!).',
    },
    clueHint: {
      uk: 'Продавець — годинниковий фанат! Запитайте про колекцію або похваліть модель.',
      en: 'Watch nerd alert! Talk horology or ask about spare straps.',
    },
    image: './images/items/casio-watch.jpg',
    seller: {
      name: { uk: 'Богдан Хроно', en: 'Bohdan Chrono' },
      avatarColor: '#0f172a',
      initials: 'БХ',
      rating: 5.0,
      dealsCount: 27,
      memberSince: '2019',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'geek',
      badge: { uk: 'Колекціонер', en: 'Collector' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Вітаю! F-91W у наявності, ідеальний хід, +2 секунди на місяць.',
          en: 'Greetings! F-91W is available, crisp display, running +2 seconds a month.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'watch-nerd',
            tone: 'funny',
            label: { uk: 'Похвалити «краще за Rolex» і попросити знижку', en: 'Praise it as "God-tier over Rolex"' },
            playerMessage: {
              uk: 'Справжній God-tier годинник! Навіщо Rolex, коли є F-91W? За 750 грн заберу у свою скромну колекцію!',
              en: 'True God-tier watch! Who needs a Rolex when you have an F-91W? Any collector price at 32% off?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 25,
          },
          {
            id: 'strap-bonus',
            tone: 'polite',
            label: { uk: 'Спитати про NATO-ремінець у комплект', en: 'Ask for a NATO strap bundle' },
            playerMessage: {
              uk: 'Добрий день! Беру за 900 грн, а випадково тканинного NATO-ремінця на 18мм не завалялось?',
              en: 'Hi! I’ll take it for 18% off — any chance you’ve got a spare 18mm NATO strap lying around?',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Ооо, людина високої годинникової культури! ⌚ За 750 грн віддам без питань!',
          en: 'Ahhh, a person of refined horological culture! ⌚ 32% off, gladly!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'God-Tier знижка (-32%)!', en: 'God-Tier Discount (-32%)!' },
          summary: {
            uk: 'Похвала культовій класиці Casio миттєво дала -32%!',
            en: 'Praising the iconic Casio instantly unlocked 32% off!',
          },
          finalPriceUah: 750,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Є новенький оливковий NATO-ремінець і інструмент для зняття шпильок! За 900 все ваше!',
          en: 'Got a fresh olive NATO strap AND a spring-bar tool! Take it all for 18% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Casio + NATO-ремінець у подарунок!', en: 'Casio + Free NATO Strap!' },
          summary: {
            uk: 'Отримали знижку, стильний NATO-ремінець та інструмент!',
            en: 'Got 18% off plus a new olive NATO strap and tool!',
          },
          finalPriceUah: 900,
          bonusValueUah: 300,
        },
      },
    },
  },
];
