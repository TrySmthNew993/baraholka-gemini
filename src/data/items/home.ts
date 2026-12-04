import type { MarketplaceItem } from '../../types/game';

export const HOME_ITEMS: MarketplaceItem[] = [
  {
    id: 'espresso-machine',
    title: {
      uk: 'Кавоварка DeLonghi • Потребує чистки',
      en: 'DeLonghi Espresso Machine • Needs Descaling',
    },
    category: 'home',
    priceUah: 4500,
    minPriceUah: 3200,
    stealPriceUah: 3400,
    condition: 'fair',
    location: { uk: 'Київ, Оболонь', en: 'Kyiv, Obolon' },
    postedAt: { uk: '25 хв тому', en: '25 min ago' },
    views: 94,
    tags: ['negotiable', 'pickup_only'],
    description: {
      uk: 'Варить смачне еспресо та збиває пінку! Останнім часом загорілась лампочка декальцинації, але нам подарували нову автомат, тому цим займатися ліньки. Під нею на фото рушничок просто для краси інтер’єру.',
      en: 'Brews great espresso and froths milk! Descale light came on recently, got a new automatic machine so too lazy to clean it. The towel underneath in the photo is just for kitchen aesthetics.',
    },
    clueHint: {
      uk: '«Рушничок під кавоваркою для краси» — майже напевно підтікає бойлер або прокладка!',
      en: '"Towel underneath for aesthetics" — almost certainly a leaking boiler or gasket!',
    },
    image: './images/items/espresso-machine.jpg',
    seller: {
      name: { uk: 'Ірина Кофеман', en: 'Iryna Coffee' },
      avatarColor: '#92400e',
      initials: 'ІК',
      rating: 4.5,
      dealsCount: 19,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'parent',
      badge: { uk: 'Домашня техніка', en: 'Home appliances' },
      initialPatience: 65,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Доброго дня! Кавоварка ще є, стоїть на кухні займає місце. Коли зможете під’їхати?',
          en: 'Hello! Espresso machine is still sitting on my counter taking up space. When can you pick it up?',
        },
        allowOffer: true,
        choices: [
          {
            id: 'towel-detective',
            tone: 'detective',
            label: { uk: 'Спитати навіщо під нею мокрий рушник', en: 'Ask why there’s a towel underneath' },
            playerMessage: {
              uk: 'Добрий день! А скажіть чесно, навіщо під кавоваркою рушник на фото? З-під корпусу підтікає вода?',
              en: 'Hi! Be honest — why is there a towel under the machine in the photo? Is the boiler leaking?',
            },
            nextNodeId: 'leak-confession',
            patienceDelta: -15,
            priceDeltaPct: -20,
          },
          {
            id: 'polite-pickup',
            tone: 'fast',
            label: { uk: 'Забрати сьогодні самовивозом зі знижкою', en: 'Offer same-day pickup with discount' },
            playerMessage: {
              uk: 'Живу поруч на Оболоні, можу заскочити через годину і звільнити вам кухню! За 3 600 віддасте?',
              en: 'I live nearby and can clear your counter in an hour! Would you take 20% off?',
            },
            nextNodeId: 'fast-counter',
            patienceDelta: 10,
            priceDeltaPct: -15,
          },
          {
            id: 'ask-beans',
            tone: 'funny',
            label: { uk: 'Спитати чи пригостить чашкою кави на перевірці', en: 'Ask for a test espresso shot' },
            playerMessage: {
              uk: 'А при огляді зробимо тест-драйв еспресо? Заодно й познайомимось ☕',
              en: 'Can we pull a test shot during pickup? Best way to inspect it ☕',
            },
            nextNodeId: 'test-shot-oops',
            patienceDelta: 5,
          },
        ],
      },
      'leak-confession': {
        id: 'leak-confession',
        sellerMessage: {
          uk: 'Ой, ну очі у вас гострі! 😅 Так, коли гріється пара, знизу потихеньку капає водичка — майстер казав поміняти ущільнювач. Через це готова скинути до 3 200!',
          en: 'Oh, sharp eyes! 😅 Yeah, when steaming milk it drips a little underneath — technician said it needs a new gasket. I’ll drop it 29% for that!',
        },
        setPricePct: 71,
        allowOffer: true,
        choices: [
          {
            id: 'expose-leak',
            tone: 'detective',
            label: { uk: 'Відмовитись: протікаючий бойлер це ризик', en: 'Pass: leaking espresso boiler is risky' },
            playerMessage: {
              uk: 'Дякую за чесність! Якщо тріснув бойлер, ремонт коштуватиме як нова кавоварка. Краще не ризикуватиму.',
              en: 'Thanks for telling me! If the boiler is cracked it costs more than the machine. I’ll pass!',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'steal-gasket',
            tone: 'accept',
            label: { uk: 'Забрати за 3 200 грн — прокладку сам поміняю!', en: 'Grab at 29% off — easy DIY fix!' },
            playerMessage: {
              uk: 'Гумовий ущільнювач коштує 150 грн, руки на місці! За 3 200 забираю прямо сьогодні!',
              en: 'A rubber gasket costs €4 and I’m handy! Taking it at 29% off today!',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'fast-counter': {
        id: 'fast-counter',
        sellerMessage: {
          uk: 'Якби сьогодні забрали — було б супер! За 3 800 віддам і ще пів пачки італійської кави Lavazza в подарунок покладу!',
          en: 'Same-day pickup would be amazing! Take it for 15% off and I’ll throw in half a bag of Italian Lavazza beans!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Кавоварка + італійська кава в подарунок!', en: 'Espresso Maker + Free Italian Coffee!' },
          summary: {
            uk: 'Швидкий самовивіз приніс знижку 15% та ароматний бонус.',
            en: 'Fast local pickup scored 15% off plus free Lavazza coffee!',
          },
          finalPriceUah: 3800,
          bonusValueUah: 350,
        },
      },
      'test-shot-oops': {
        id: 'test-shot-oops',
        sellerMessage: {
          uk: 'Та я вже сховала її в коробку, і взагалі там прокладка трохи підтікає при нагріві, тому воду заливати не хочу... 😅',
          en: 'Oh I already boxed it up, and honestly the gasket leaks a bit when heated so I don’t want to run water through it... 😅',
        },
        choices: [
          {
            id: 'caught-leak',
            tone: 'detective',
            label: { uk: 'Викрито! Відмовитись від кота в мішку', en: 'Busted! Walk away from the leak' },
            playerMessage: {
              uk: 'Ось воно що! Добре, що попросив тест-драйв. Дякую, шукатиму повністю справну!',
              en: 'Aha! Good thing I asked for a test shot. Thanks, I’ll look for a dry one!',
            },
            nextNodeId: 'end-exposed',
          },
          {
            id: 'haggle-leak',
            tone: 'bold',
            label: { uk: 'Забрати за 3 200 під ремонт', en: 'Take it 29% off as a fixer-upper' },
            playerMessage: {
              uk: 'З таким нюансом заберу за 3 200 прямо зараз без тестів!',
              en: 'With a leak like that I’ll take it as-is for 29% off right now!',
            },
            nextNodeId: 'end-steal',
          },
        ],
      },
      'end-exposed': {
        id: 'end-exposed',
        sellerMessage: {
          uk: 'Ех, треба було прибрати той рушник перед фото... Гарного дня!',
          en: 'Ugh, should’ve moved that towel before taking the pic... Have a good one!',
        },
        outcome: {
          type: 'exposed',
          title: { uk: 'Таємницю рушника розкрито!', en: 'Towel Mystery Solved!' },
          summary: {
            uk: 'Ви помітили дрібну деталь в описі й вчасно викрили підтікання кавоварки.',
            en: 'You caught the subtle towel clue and uncovered a hidden boiler leak!',
          },
          finalPriceUah: 0,
        },
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Чудово! Приїжджайте, вже протираю її насухо 😄',
          en: 'Awesome! Come grab it, wiping it dry right now 😄',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Майстер на всі руки (-29%)!', en: 'DIY Bargain Master (-29%)!' },
          summary: {
            uk: 'Викрили дефект і перетворили його на шалену знижку 1 300 грн!',
            en: 'Turned a hidden gasket leak into a massive 29% discount!',
          },
          finalPriceUah: 3200,
        },
      },
    },
  },

  {
    id: 'soviet-rug',
    title: {
      uk: 'Вінтажний вовняний килим 2×3м • З антресолі',
      en: 'Vintage Wool Wall Rug 2×3m • Retro Classic',
    },
    category: 'home',
    priceUah: 2400,
    minPriceUah: 1200,
    stealPriceUah: 1400,
    condition: 'good',
    location: { uk: 'Полтава, Поділ', en: 'Poltava, Podil' },
    postedAt: { uk: '4 год тому', en: '4 hrs ago' },
    views: 76,
    tags: ['negotiable', 'pickup_only'],
    description: {
      uk: 'Справжня натуральна вовна 1978 року! Висяв на стіні в залі, ногами по ньому ніхто не ходив! Кольори соковиті, зігріває душу і стіну від сусідів. Продаю, бо онук робить «мінімалізм» (що б воно не значило).',
      en: '100% real wool from 1978! Hung on the living room wall, nobody ever walked on it! Rich colors, insulates against noisy neighbors. Selling because my grandson wants "minimalism" (whatever that means).',
    },
    clueHint: {
      uk: 'Пані Галина дуже душевна! Нахабний торг її образить, а от теплі слова про сімейний затишок творять дива.',
      en: 'Mrs. Halyna is super sweet! Rudeness will get you blocked, but genuine warmth works wonders.',
    },
    image: './images/items/soviet-rug.jpg',
    seller: {
      name: { uk: 'Пані Галина', en: 'Grandma Halyna' },
      avatarColor: '#b45309',
      initials: 'ПГ',
      rating: 5.0,
      dealsCount: 3,
      memberSince: '2024',
      responseSpeed: { uk: 'Відповідає повільно, але з душею', en: 'Types slowly with love' },
      personality: 'grandma',
      badge: { uk: 'З душею', en: 'Wholesome' },
      initialPatience: 85,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Добридень, дитино! Вибачте, трохи довго набираю на телефоні. Килимок ще є, чистенький, вибивала на снігу взимку!',
          en: 'Good afternoon, dear! Sorry, I type a bit slowly on this phone. The rug is still here, freshly beaten in the snow last winter!',
        },
        allowOffer: true,
        choices: [
          {
            id: 'warm-story',
            tone: 'funny',
            label: { uk: 'Розказати, як нагадує дитинство у бабусі', en: 'Say it reminds you of your grandma’s house' },
            playerMessage: {
              uk: 'Доброго дня, пані Галино! Який же він гарний — прямо як у моєї бабусі був, я в дитинстві візерунки пальцем водив перед сном ❤️ Шукаю саме такий у свою першу квартиру, але бюджет у мене скромний...',
              en: 'Hello Mrs. Halyna! It’s gorgeous — just like my grandma’s, I used to trace the patterns before bedtime ❤️ Decorating my first apartment on a tight budget...',
            },
            nextNodeId: 'grandma-touched',
            patienceDelta: 25,
          },
          {
            id: 'rude-moth',
            tone: 'bold',
            label: { uk: '«Йому 50 років, там напевно міль! Дам 500 грн»', en: '"It’s 50 years old, probably full of moths! €10"' },
            playerMessage: {
              uk: 'Та йому майже 50 років, там міль живе і пилюка! За 500 грн заберу в гараж під машину.',
              en: 'It’s 50 years old and dusty! I’ll give you €10 to put it in my garage.',
            },
            nextNodeId: 'end-blocked',
            patienceDelta: -90,
          },
          {
            id: 'polite-haggle',
            tone: 'polite',
            label: { uk: 'Ввічливо попросити знижку на доставку', en: 'Politely ask for a shipping discount' },
            playerMessage: {
              uk: 'Дуже гарний килим! Підкажіть, чи зможете трохи поступитися до 1 800 грн, бо він важкий і доставка буде недешева?',
              en: 'Such a lovely rug! Would you consider 25% off since wool rugs are heavy to ship?',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 10,
          },
        ],
      },
      'grandma-touched': {
        id: 'grandma-touched',
        sellerMessage: {
          uk: 'Ой, золотце моє, аж сльози на очах! 🥺 Онукові він не треба, а вам на радість буде! Забирайте просто за коробку «Київського торту» та банку доброго чаю (гривень на 300), тільки обіцяйте, що на підлогу в брудному взутті не кинете!',
          en: 'Oh sweetheart, you brought tears to my eyes! 🥺 My grandson doesn’t want it, and you’ll cherish it! Just bring me a nice cake and a tin of good tea (~€7) and it’s yours!',
        },
        outcome: {
          type: 'secret',
          title: { uk: 'Секретний фінал: килим за тортик!', en: 'Secret Ending: Rug for a Cake!' },
          summary: {
            uk: 'Ваша щирість розчулила пані Галину — вона віддала вінтажний килим за торт і чай, та ще й пиріжків дасть із собою!',
            en: 'Your heartfelt nostalgia won Grandma Halyna over — she gave you the vintage rug for a cake and tea!',
          },
          finalPriceUah: 300,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Звісно, сонечко, він справді важкенький! За 1 800 віддам з радістю, попрошу онука гарно загорнути!',
          en: 'Of course dear, it is quite heavy! 25% off is fine, I’ll ask my grandson to pack it neatly!',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Душевна знижка (-25%)', en: 'Wholesome Discount (-25%)' },
          summary: {
            uk: 'Ввічливість принесла приємні -25% без жодного стресу.',
            en: 'Polite manners easily landed a lovely 25% discount.',
          },
          finalPriceUah: 1800,
        },
      },
      'end-blocked': {
        id: 'end-blocked',
        sellerMessage: {
          uk: 'У гараж?! Під машину?! Та щоб у вас та машина не заводилась! І ніякої молі там нема — там лаванда! Прощавайте, невихований!',
          en: 'In a GARAGE?! Under a CAR?! There are no moths — only lavender! Goodbye, rude young man!',
        },
        outcome: {
          type: 'blocked',
          title: { uk: 'Пані Галина обурилась!', en: 'Grandma Halyna Blocked You!' },
          summary: {
            uk: 'Назвати сімейну реліквію «килимом у гараж» — фатальна помилка!',
            en: 'Suggesting a family heirloom belongs in a garage was a fatal error!',
          },
          finalPriceUah: 2400,
        },
      },
    },
  },

  {
    id: 'gaming-chair',
    title: {
      uk: 'Геймерське крісло • Кастомізоване котом',
      en: 'Gaming Chair • Custom Cat Scratches',
    },
    category: 'home',
    priceUah: 3900,
    minPriceUah: 2600,
    stealPriceUah: 2800,
    condition: 'fair',
    location: { uk: 'Київ, Теремки', en: 'Kyiv, Teremky' },
    postedAt: { uk: '1 год тому', en: '1 hr ago' },
    views: 158,
    tags: ['negotiable', 'pickup_only'],
    description: {
      uk: 'Зручне крісло з підтримкою попереку, газліфт тримає відмінно. З нюансів — мій кіт Барсик вирішив, що спинка це його особиста кігтеточка. Зате вентиляція спини покращилась! Самовивіз.',
      en: 'Comfy ergonomic chair, gas lift works great. Flaw: my cat Barsik decided the backrest is his personal scratching post. On the bright side, extra breathability! Pickup only.',
    },
    clueHint: {
      uk: 'Продавець явно обожнює свого кота Барсика. Розмова про котів відкриє шлях до великої знижки!',
      en: 'The seller clearly adores their cat Barsik. Bonding over cats is your secret weapon!',
    },
    image: './images/items/gaming-chair.jpg',
    seller: {
      name: { uk: 'Денис і Барсик', en: 'Denys & Barsik' },
      avatarColor: '#ea580c',
      initials: 'ДБ',
      rating: 4.9,
      dealsCount: 7,
      memberSince: '2022',
      responseSpeed: { uk: 'Відповідає за 2 хв', en: 'Replies in 2 min' },
      personality: 'student',
      badge: { uk: 'Котячий тато', en: 'Cat dad' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Йо! Крісло ще тут, Барсик якраз на ньому спить, доведеться виселяти орендаря 🐱',
          en: 'Yo! Chair is still here, Barsik is literally napping on it right now so I’ll have to evict him 🐱',
        },
        allowOffer: true,
        choices: [
          {
            id: 'cat-bond',
            tone: 'funny',
            label: { uk: 'Сказати, що ваш кіт теж роздер диван!', en: 'Bond over your own destructive cat!' },
            playerMessage: {
              uk: 'Розумію тебе на 100%! Мій кіт Мурчик вже знищив два стільці, тому нове брати нема сенсу — шукаю вже «підготовлене» 😂 За 2 700 заберу і принесу Барсику пакетик корму!',
              en: 'I feel you 100%! My cat destroyed two chairs already, so buying a "pre-scratched" one is genius 😂 Take 30% off and I’ll bring Barsik treats!',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 25,
          },
          {
            id: 'reupholster-cost',
            tone: 'detective',
            label: { uk: 'Порахувати вартість чохла або перетяжки', en: 'Mention cost of a slipcover' },
            playerMessage: {
              uk: 'Нормальний чохол на крісло коштує 800 грн, плюс перетяжка ще дорожче. Можемо зійтись на 3 100?',
              en: 'A decent chair slipcover costs €20+. Could we meet at 20% off?',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 5,
          },
          {
            id: 'insult-cat',
            tone: 'bold',
            label: { uk: '«Виховувати кота треба! Максимум 1500 грн»', en: '"Train your cat! Max €30"' },
            playerMessage: {
              uk: 'Воно ж подерте в хлам, виховувати кота треба! Даю 1500 грн, більше ніхто не дасть.',
              en: 'It’s shredded, learn to train your cat! €30 max, nobody else wants it.',
            },
            nextNodeId: 'end-blocked',
            patienceDelta: -85,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'АХАХАХА «вже підготовлене» — це найкраще виправдання! Забирай за 2 700, Барсик чекає на смаколики! 🐾',
          en: 'AHAHAHA "pre-scratched" is genius! Take it for 30% off, Barsik demands salmon treats! 🐾',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Котяча солідарність (-31%)!', en: 'Cat Owner Solidarity (-31%)!' },
          summary: {
            uk: 'Підкуп Барсика смаколиками збив ціну на 1 200 грн!',
            en: 'Bribing Barsik with treats knocked 31% off the chair!',
          },
          finalPriceUah: 2700,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Звучить справедливо, з чохлом буде як нове! За 3 100 забирай, допоможу донести до машини.',
          en: 'Sounds fair, with a slipcover it’ll look brand new! 20% off works, I’ll help load your car.',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Розумний торг (-21%)', en: 'Smart Discount (-21%)' },
          summary: {
            uk: 'Аргумент про чохол приніс спокійну знижку 800 грн.',
            en: 'The slipcover argument landed a smooth 21% discount.',
          },
          finalPriceUah: 3100,
        },
      },
      'end-blocked': {
        id: 'end-blocked',
        sellerMessage: {
          uk: 'Ти на Барсика не гони, він художник! Іди шукай табуретку за 1500. ЧС.',
          en: 'Do NOT disrespect Barsik, he’s an artist! Go sit on a stool. Blocked.',
        },
        outcome: {
          type: 'blocked',
          title: { uk: 'Образив Барсика — полетів у ЧС!', en: 'Insulted Barsik — Instant Block!' },
          summary: {
            uk: 'Правило №1 маркетплейсів: ніколи не критикуйте чужих котів.',
            en: 'Marketplace Rule #1: never criticize someone’s cat.',
          },
          finalPriceUah: 3900,
        },
      },
    },
  },

  {
    id: 'robot-vacuum',
    title: {
      uk: 'Робот-пилосос Xiaomi • Лякає собаку',
      en: 'Xiaomi Robot Vacuum • Scares Our Dog',
    },
    category: 'home',
    priceUah: 5400,
    minPriceUah: 4100,
    stealPriceUah: 4300,
    condition: 'like_new',
    location: { uk: 'Львів, Франківський', en: 'Lviv, Frankivskyi' },
    postedAt: { uk: '2 год тому', en: '2 hrs ago' },
    views: 187,
    tags: ['urgent', 'negotiable', 'delivery'],
    description: {
      uk: 'Прибирає ідеально, будує карту квартири, є вологе прибирання. Запускали рівно 3 рази — наш коргі впадає в паніку, гавкає на всю вулицю і намагається його перевернути. Рятуйте нашу нервову систему!',
      en: 'Cleans great, maps rooms, has mopping mode. Ran it exactly 3 times — our corgi loses his mind, barks at the whole block, and tries to flip it over. Save our sanity!',
    },
    clueHint: {
      uk: 'Продають терміново через собаку — швидка пропозиція «заберу сьогодні» подіє миттєво.',
      en: 'They urgently want it gone because of the dog — fast pickup works great here!',
    },
    image: './images/items/robot-vacuum.jpg',
    seller: {
      name: { uk: 'Олена і Коргі', en: 'Olena & Corgi' },
      avatarColor: '#059669',
      initials: 'ОК',
      rating: 5.0,
      dealsCount: 14,
      memberSince: '2020',
      responseSpeed: { uk: 'Відповідає за 3 хв', en: 'Replies in 3 min' },
      personality: 'parent',
      badge: { uk: 'Терміново', en: 'Urgent' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Вітаю! Пилосос у коробці, ховаємо його в шафі, бо пес відчуває його запах крізь двері 😂',
          en: 'Hi! Vacuum is boxed up in the closet because our dog can literally smell it through the door 😂',
        },
        allowOffer: true,
        choices: [
          {
            id: 'rescue-corgi',
            tone: 'fast',
            label: { uk: '«Рятую вашого коргі сьогодні за 4 200!»', en: '"Rescuing your corgi today for 22% off!"' },
            playerMessage: {
              uk: 'Бідний коргі! Можу сьогодні ж вивезти цього «ворога» з вашого дому за 4 200 грн, щоб пес нарешті видихнув!',
              en: 'Poor corgi! I can remove this "arch-nemesis" from your home today for 22% off so the pup can relax!',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 15,
          },
          {
            id: 'check-consumables',
            tone: 'polite',
            label: { uk: 'Спитати про запасні фільтри й щітки', en: 'Ask about extra filters & brushes' },
            playerMessage: {
              uk: 'Добрий день! А ви купували до нього запасні HEPA-фільтри чи ганчірки? За 4 700 із запчастинами заберу!',
              en: 'Hi! Did you happen to buy spare HEPA filters or mop pads? I’ll take it for 13% off with extras!',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 10,
          },
          {
            id: 'barter-stick',
            tone: 'barter',
            label: { uk: 'Запропонувати обмін на звичайний тихий пилосос', en: 'Offer trade for a quiet cordless stick vac' },
            playerMessage: {
              uk: 'А вертикальний акумуляторний пилосос пес не боїться? Маю майже новий Dyson-аналог — давай обмін!',
              en: 'Does the dog handle cordless stick vacuums better? I have a super quiet one — wanna trade?',
            },
            nextNodeId: 'end-barter',
            patienceDelta: 20,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Забирайте за 4 200! Коргі щойно підморгнув мені на знак схвалення 🐶',
          en: 'Take it for 22% off! The corgi just wagged his tail in approval 🐶',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Операція «Порятунок коргі» (-22%)!', en: 'Operation Save the Corgi (-22%)!' },
          summary: {
            uk: 'Забрали майже новий робот-пилосос на 1 200 грн дешевше!',
            en: 'Scored a barely-used robot vacuum at 22% off!',
          },
          finalPriceUah: 4200,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Так! Накупила з Алі набір із 6 фільтрів, 4 щіток і 3 ганчірок! За 4 700 віддам усе разом!',
          en: 'Yes! Bought a huge pack of 6 filters, 4 brushes, and 3 mop pads! Take everything for 13% off!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Запас розхідників на 3 роки!', en: '3-Year Supply of Spare Parts!' },
          summary: {
            uk: 'Знижка 700 грн + ціла коробка нових фільтрів і щіток у подарунок!',
            en: '13% off plus a full box of spare filters and brushes!',
          },
          finalPriceUah: 4700,
          bonusValueUah: 850,
        },
      },
      'end-barter': {
        id: 'end-barter',
        sellerMessage: {
          uk: 'О боже, вертикальний він якраз ігнорує! Ідеальний бартер, зустрічаємось сьогодні!',
          en: 'OMG he totally ignores stick vacuums! Perfect swap, let’s meet today!',
        },
        outcome: {
          type: 'barter',
          title: { uk: 'Взаємовигідний обмін пилососами!', en: 'Win-Win Vacuum Swap!' },
          summary: {
            uk: 'Обміняли звичайний пилосос на розумний робот без доплати!',
            en: 'Swapped a regular stick vacuum for a smart robot vacuum with zero cash!',
          },
          finalPriceUah: 0,
          bonusValueUah: 1900,
        },
      },
    },
  },

  {
    id: 'cast-iron-skillet',
    title: {
      uk: 'Чавунна сковорода 28 см • Вічна класика',
      en: '28cm Cast Iron Skillet • Indestructible',
    },
    category: 'home',
    priceUah: 1350,
    minPriceUah: 900,
    stealPriceUah: 950,
    condition: 'good',
    location: { uk: 'Черкаси, Центр', en: 'Cherkasy, Center' },
    postedAt: { uk: '7 год тому', en: '7 hrs ago' },
    views: 64,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Важить 3.5 кг — можна і стейки смажити, і від зомбі відбиватись. Дісталась у подарунок від свекрухи, але для мене заважка однією рукою піднімати. Прожарена, не пригорає.',
      en: 'Weighs 3.5 kg — cooks amazing steaks AND doubles as zombie defense. Gift from my mother-in-law, just too heavy for one hand. Well-seasoned, non-stick.',
    },
    clueHint: {
      uk: 'Подарунок від свекрухи, якого хочуть позбутись — ціна дуже гнучка!',
      en: 'Unwanted gift from the mother-in-law — very flexible on price!',
    },
    image: './images/items/cast-iron-skillet.jpg',
    seller: {
      name: { uk: 'Марина Кухня', en: 'Maryna Kitchen' },
      avatarColor: '#0d9488',
      initials: 'МК',
      rating: 4.8,
      dealsCount: 16,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 10 хв', en: 'Replies in 10 min' },
      personality: 'tired',
      badge: { uk: 'Для кухні', en: 'Kitchen' },
      initialPatience: 80,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Добрий день! Сковорода ще є, надійна як танк. Тільки попереджаю — доставка буде як за гирю 😅',
          en: 'Hi! Skillet is still here, built like a tank. Fair warning — shipping feels like mailing a kettlebell 😅',
        },
        allowOffer: true,
        choices: [
          {
            id: 'shipping-split',
            tone: 'polite',
            label: { uk: 'Попросити скинути на важку доставку', en: 'Ask to offset heavy shipping cost' },
            playerMessage: {
              uk: 'Точно, 3.5 кг поштою влетить у копієчку! Давайте за 950 грн, щоб разом із доставкою вийшло приємно?',
              en: 'True, shipping 3.5kg isn’t cheap! How about 30% off so it balances out the postage?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 10,
          },
          {
            id: 'recipe-charm',
            tone: 'funny',
            label: { uk: 'Поділитись секретом ідеального стейку', en: 'Share a cast-iron steak tip' },
            playerMessage: {
              uk: 'На такому чавуні картопелька з часником і стейки — просто шедевр! Якщо не скажете свекрусі, заберу за 1 050 + ще б кришку, якщо є 😄',
              en: 'Garlic potatoes and seared steaks on cast iron are unbeatable! Promise I won’t tell your mother-in-law — 22% off, and any chance you have a lid? 😄',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 20,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Згода! Все одно рука болить її мити. Забирайте за 950 грн!',
          en: 'Deal! My wrist hurts just washing it. Take it for 30% off!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Важковаговий торг (-30%)!', en: 'Heavyweight Bargain (-30%)!' },
          summary: {
            uk: 'Аргумент про вагу доставки спрацював бездоганно — вічна сковорода за 950 грн!',
            en: 'The shipping-weight angle scored a lifetime skillet at 30% off!',
          },
          finalPriceUah: 950,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'Ахах, тссс, свекруха думає що я на ній щодня млинці смажу! 🤫 Віддам за 1 050 і скляну кришку на 28 см докину!',
          en: 'Haha shhh, she thinks I make pancakes on it daily! 🤫 Take it for 22% off plus a 28cm glass lid!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Сковорода + кришка в подарунок!', en: 'Skillet + Free Glass Lid!' },
          summary: {
            uk: 'Зберегли таємницю від свекрухи й отримали -22% та кришку безкоштовно!',
            en: 'Kept the secret and walked away with 22% off plus a matching lid!',
          },
          finalPriceUah: 1050,
          bonusValueUah: 350,
        },
      },
    },
  },

  {
    id: 'desk-lamp',
    title: {
      uk: 'Настільна лампа архітектора IKEA • Лофт',
      en: 'IKEA Architect Desk Lamp • Loft Style',
    },
    category: 'home',
    priceUah: 950,
    minPriceUah: 650,
    stealPriceUah: 700,
    condition: 'good',
    location: { uk: 'Київ, Лук’янівка', en: 'Kyiv, Lukianivka' },
    postedAt: { uk: '9 год тому', en: '9 hrs ago' },
    views: 53,
    tags: ['negotiable', 'delivery'],
    description: {
      uk: 'Класична металева лампа на струбцині як у заставці Pixar. Трохи скрипить пружина, коли гнеться, але тримає положення чітко. Лампочка тепле світло в комплекті.',
      en: 'Classic clamp-on metal lamp like the Pixar intro. Spring squeaks a tiny bit when adjusted, holds position firmly. Warm LED bulb included.',
    },
    clueHint: {
      uk: 'Нова в IKEA коштує майже стільки ж — м’яко нагадайте про це!',
      en: 'A brand new one at IKEA isn’t much more — gently mention that!',
    },
    image: './images/items/desk-lamp.jpg',
    seller: {
      name: { uk: 'Антон Лофт', en: 'Anton Loft' },
      avatarColor: '#475569',
      initials: 'АЛ',
      rating: 4.8,
      dealsCount: 12,
      memberSince: '2022',
      responseSpeed: { uk: 'Відповідає за 10 хв', en: 'Replies in 10 min' },
      personality: 'hipster',
      badge: { uk: 'Дизайн', en: 'Design' },
      initialPatience: 75,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Лампа ще є, дуже затишно світить ввечері.',
          en: 'Hey! Lamp is still available, super cozy evening glow.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'ikea-price',
            tone: 'detective',
            label: { uk: 'Нагадати ціну нової в IKEA', en: 'Mention the retail IKEA price' },
            playerMessage: {
              uk: 'Класна лампа, але нова така ж коштує ~1050 грн. За б/у зі скриплячою пружиною давай 680 грн?',
              en: 'Cool lamp, though a brand-new IKEA one is almost the same price! For a squeaky used one, how about 28% off?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: -5,
          },
          {
            id: 'pixar-joke',
            tone: 'funny',
            label: { uk: 'Пожартувати про заставку Pixar', en: 'Make a Pixar intro joke' },
            playerMessage: {
              uk: 'Вона точно не розчавить літеру «I» на моєму столі? 😂 За 750 заберу разом із розумною лампочкою, якщо є!',
              en: 'Does it promise not to stomp on the letter "I" on my desk? 😂 I’ll take it for 21% off!',
            },
            nextNodeId: 'end-deal',
            patienceDelta: 15,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Оу, я реально думав вона дорожча нова 😅 Справедливо, забирай за 680 грн!',
          en: 'Oh, I genuinely thought it cost more new 😅 Fair enough, take it for 28% off!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Знання цін IKEA (-28%)!', en: 'IKEA Price Check (-28%)!' },
          summary: {
            uk: 'Порівняння з ціною нової речі миттєво збило майже третину вартості.',
            en: 'Checking retail pricing instantly shaved 28% off.',
          },
          finalPriceUah: 680,
        },
      },
      'end-deal': {
        id: 'end-deal',
        sellerMessage: {
          uk: 'Хах, тільки не став поруч літеру I! За 750 віддам, домовились.',
          en: 'Haha just keep letters away from it! 21% off works, deal.',
        },
        outcome: {
          type: 'deal',
          title: { uk: 'Затишна знижка (-21%)', en: 'Cozy Discount (-21%)' },
          summary: {
            uk: 'Добрий жарт приніс стильну лампу зі знижкою 200 грн.',
            en: 'A fun joke landed a stylish desk lamp at 21% off.',
          },
          finalPriceUah: 750,
        },
      },
    },
  },

  {
    id: 'microwave',
    title: {
      uk: 'Мікрохвильовка Samsung • Гріє як звір',
      en: 'Samsung Microwave • Heats Like a Beast',
    },
    category: 'home',
    priceUah: 1800,
    minPriceUah: 1250,
    stealPriceUah: 1350,
    condition: 'fair',
    location: { uk: 'Одеса, Таїрова', en: 'Odesa, Tairova' },
    postedAt: { uk: '11 год тому', en: '11 hrs ago' },
    views: 121,
    tags: ['urgent', 'pickup_only'],
    description: {
      uk: 'Переїжджаємо в іншу квартиру, там вже є вбудована. Гріє тарілку до температури лави, суп теж гріє (якщо перемішати). Крутилки механічні — не зламаються ніколи! Треба забрати до завтра.',
      en: 'Moving to a new flat that already has a built-in one. Heats plates to lava temperature, soup too (if you stir it). Mechanical dials — indestructible! Must go by tomorrow.',
    },
    clueHint: {
      uk: 'Переїзд завтра! У таких продавців час дорожчий за 400-500 грн.',
      en: 'Moving out tomorrow! Time matters way more than €10 to a moving seller.',
    },
    image: './images/items/microwave.jpg',
    seller: {
      name: { uk: 'Сергій Переїзд', en: 'Serhii Moving' },
      avatarColor: '#0284c7',
      initials: 'СП',
      rating: 4.6,
      dealsCount: 6,
      memberSince: '2021',
      responseSpeed: { uk: 'Відповідає за 5 хв', en: 'Replies in 5 min' },
      personality: 'tired',
      badge: { uk: 'Переїзд', en: 'Moving out' },
      initialPatience: 65,
    },
    startNodeId: 'start',
    dialogue: {
      start: {
        id: 'start',
        sellerMessage: {
          uk: 'Привіт! Мікрохвильовка вільна, але вантажники завтра о 10 ранку — треба вирішувати швидко.',
          en: 'Hey! Still available, but movers arrive tomorrow at 10 AM — need it gone fast.',
        },
        allowOffer: true,
        choices: [
          {
            id: 'today-cash',
            tone: 'fast',
            label: { uk: '«Приїду через 40 хв, заберу за 1 300!»', en: '"I’ll be there in 40 mins for 28% off!"' },
            playerMessage: {
              uk: 'Виїжджаю прямо зараз, сам винесу без зайвих питань! За 1 300 грн віддасте, щоб не тягати її завтра?',
              en: 'Heading out right now, I’ll carry it myself zero hassle! 28% off so you don’t have to haul it tomorrow?',
            },
            nextNodeId: 'end-steal',
            patienceDelta: 20,
          },
          {
            id: 'ask-more-stuff',
            tone: 'polite',
            label: { uk: 'Спитати, чи є ще щось при переїзді', en: 'Ask if they have other moving freebies' },
            playerMessage: {
              uk: 'Беру за 1 500! А при переїзді ще якийсь електрочайник чи посуд не лишаєте?',
              en: 'I’ll take it for 17% off! Any spare kettle or kitchenware you’re leaving behind in the move?',
            },
            nextNodeId: 'end-bonus',
            patienceDelta: 15,
          },
          {
            id: 'stall-tomorrow',
            tone: 'walkaway',
            label: { uk: '«Може післязавтра заїду гляну?»', en: '"Can I come look the day after tomorrow?"' },
            playerMessage: {
              uk: 'Сьогодні не встигаю, давайте я в четвер під’їду подивлюсь як гріє?',
              en: 'Busy today, can I swing by Thursday to test how it heats?',
            },
            nextNodeId: 'end-snatched',
            patienceDelta: -30,
          },
        ],
      },
      'end-steal': {
        id: 'end-steal',
        sellerMessage: {
          uk: 'Слава богу! Приїжджай, за 1 300 твоя, вже протер всередині!',
          en: 'Thank goodness! Come over, 28% off is yours, wiped it clean!',
        },
        outcome: {
          type: 'steal',
          title: { uk: 'Терміновий переїзд (-28%)!', en: 'Moving-Day Steal (-28%)!' },
          summary: {
            uk: 'Скористалися дедлайном переїзду й забрали робочу Samsung за 1 300 грн!',
            en: 'Used the moving deadline to snag a working Samsung microwave at 28% off!',
          },
          finalPriceUah: 1300,
        },
      },
      'end-bonus': {
        id: 'end-bonus',
        sellerMessage: {
          uk: 'О, точно! Забирай за 1 500 і ще тостер + пластиковий ковпак для мікрохвильовки в нагрузку безкоштовно!',
          en: 'Oh totally! Take it for 17% off and I’ll throw in our toaster + microwave splatter cover for free!',
        },
        outcome: {
          type: 'bonus',
          title: { uk: 'Мікрохвильовка + тостер у подарунок!', en: 'Microwave + Free Toaster!' },
          summary: {
            uk: 'Слушне питання при переїзді принесло знижку та безкоштовний тостер!',
            en: 'Smart moving-day question landed a discount plus a free toaster!',
          },
          finalPriceUah: 1500,
          bonusValueUah: 550,
        },
      },
      'end-snatched': {
        id: 'end-snatched',
        sellerMessage: {
          uk: 'Я ж написав що завтра з’їжджаю! Вже сусід із 3-го поверху щойно забрав за 1800.',
          en: 'I literally said I’m moving tomorrow! My neighbor on the 3rd floor just grabbed it for full price.',
        },
        outcome: {
          type: 'snatched',
          title: { uk: 'Сусід виявився швидшим!', en: 'Neighbor Beat You to It!' },
          summary: {
            uk: 'Коли продавець переїжджає, зволікання гарантовано коштує товару.',
            en: 'When a seller is moving out, stalling always loses the deal.',
          },
          finalPriceUah: 1800,
        },
      },
    },
  },
];
