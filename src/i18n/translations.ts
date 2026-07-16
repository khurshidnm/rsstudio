export type LangCode = 'ru' | 'uz' | 'en';

export interface AboutCard {
  icon: string;
  title: string;
  desc: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatarId: string;
}

export interface PricingTier {
  name: string;
  unit: string;
  features: string[];
}

export interface Translation {
  meta: {
    title: string;
  };
  nav: {
    equipment: string;
    pricing: string;
    gallery: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    h1a: string;
    h1b: string;
    sub: string;
    ctaSecondary: string;
  };
  trust: string[];
  about: {
    eyebrow: string;
    heading: string;
    cards: AboutCard[];
  };
  equipment: {
    eyebrow: string;
    heading: string;
    sub: string;
    categories: {
      cameras: string;
      lighting: string;
      audio: string;
      grip: string;
    };
  };
  pricing: {
    eyebrow: string;
    heading: string;
    note: string;
    mostBooked: string;
    selectPrefix: string;
    hourly: PricingTier;
    halfday: PricingTier;
    fullday: PricingTier;
  };
  gallery: {
    eyebrow: string;
    heading: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    items: TestimonialItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    sub: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    address: string;
    showOnMap: string;
    panelHeading: string;
    panelSub: string;
    telegramBtn: string;
    callBtn: string;
    followLabel: string;
    telegramChannel: string;
    instagram: string;
  };
  footer: {
    tagline: string;
    studioLabel: string;
    contactLabel: string;
    followLabel: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<LangCode, Translation> = {
  ru: {
    meta: { title: 'RS Studio — Аренда подкаст и контент-студии в Ташкенте' },
    nav: { equipment: 'Оборудование', pricing: 'Цены', gallery: 'Галерея', contact: 'Контакты', cta: 'Забронировать' },
    hero: {
      badge: 'ПОДКАСТ И КОНТЕНТ-СТУДИЯ — ТАШКЕНТ',
      h1a: 'Профессиональная студия',
      h1b: 'для создателей контента.',
      sub: 'Полностью оборудованная студия в Ташкенте — кинокамеры Sony, звук Shure и профессиональный свет. Готова к съёмке с первой минуты.',
      ctaSecondary: 'Смотреть оборудование',
    },
    trust: [
      'Одна студия, полностью укомплектована',
      'Кинокамеры Sony A7S III и A7 III',
      'Профессиональный звук Shure SM7B',
      'Полный комплект света и стоек',
    ],
    about: {
      eyebrow: 'ПОЧЕМУ RS STUDIO',
      heading: 'Всё готово ещё до вашего прихода.',
      cards: [
        {
          icon: '◉',
          title: 'Всё под ключ',
          desc: 'Камеры выставлены, микрофоны включены, свет настроен — бронируйте слот и сразу начинайте запись.',
        },
        {
          icon: '▣',
          title: 'Оборудование вещательного уровня',
          desc: 'Кинокамеры Sony, микрофоны Shure и интерфейсы PreSonus — тот же комплект, что используется в эфире.',
        },
        {
          icon: '◫',
          title: 'Одна полноценная студия',
          desc: 'Подкаст, интервью и контент — всё в одном пространстве, без переездов между локациями.',
        },
      ],
    },
    equipment: {
      eyebrow: 'ОБОРУДОВАНИЕ',
      heading: 'Что есть в студии.',
      sub: 'Каждая камера, микрофон и свет включены в стоимость бронирования — отдельная аренда не нужна.',
      categories: {
        cameras: 'Камеры и объективы',
        lighting: 'Свет',
        audio: 'Звук и запись',
        grip: 'Стойки и аксессуары',
      },
    },
    pricing: {
      eyebrow: 'ЦЕНЫ',
      heading: 'Простые и гибкие пакеты.',
      note: 'Многодневные и продакшн-пакеты — по запросу.',
      mostBooked: 'ПОПУЛЯРНЫЙ ВЫБОР',
      selectPrefix: 'Выбрать',
      hourly: {
        name: 'Почасовая',
        unit: 'сум / час',
        features: ['Полный доступ к студии', 'Базовая настройка света', 'Самостоятельная работа'],
      },
      halfday: {
        name: 'Полдня',
        unit: 'сум / 4 часа',
        features: ['Полный доступ к студии и технике', 'Настройка света и звука включена', 'Техник на площадке'],
      },
      fullday: {
        name: 'Полный день',
        unit: 'сум / 8 часов',
        features: ['Полный доступ к студии', 'Мультикамерная съёмка и звук', 'Персональный техник и поддержка'],
      },
    },
    gallery: { eyebrow: 'ГАЛЕРЕЯ', heading: 'Внутри студии.' },
    testimonials: {
      eyebrow: 'ОТ СОЗДАТЕЛЕЙ',
      heading: 'Кто уже снимал у нас.',
      items: [
        {
          quote:
            'Мультикамерная установка и звуковой тракт Shure сделали наш подкаст вещательного качества с первого же выпуска.',
          name: 'Автор контента',
          role: 'Ведущий подкаста',
          avatarId: 'av-1',
        },
        {
          quote: 'Свет был настроен ещё до нашего приезда — мы сразу начали запись.',
          name: 'Руководитель маркетинга',
          role: 'Рекламное агентство',
          avatarId: 'av-2',
        },
        {
          quote: 'За один визит мы сняли интервью, би-ролл и подкаст-звук — всё успели до обеда.',
          name: 'Видеопродюсер',
          role: 'Продакшн-студия',
          avatarId: 'av-3',
        },
      ],
    },
    contact: {
      eyebrow: 'СВЯЗАТЬСЯ С НАМИ',
      heading: 'Забронируйте сессию.',
      sub: 'Расскажите, что и когда снимаете — подтвердим доступность в тот же день.',
      phoneLabel: 'ТЕЛЕФОН',
      emailLabel: 'ПОЧТА',
      addressLabel: 'АДРЕС',
      address: 'Ташкент, Юнусабад, Кичик Халка Йули, 38',
      showOnMap: 'Показать на карте',
      panelHeading: 'Самый быстрый способ связаться',
      panelSub: 'Напишите нам в Telegram или позвоните — обычно отвечаем в течение нескольких минут.',
      telegramBtn: 'Написать в Telegram',
      callBtn: 'Позвонить +998 99 899 74 76',
      followLabel: 'ПОДПИСАТЬСЯ',
      telegramChannel: 'Telegram-канал',
      instagram: 'Instagram',
    },
    footer: {
      tagline: 'Профессиональная студия для подкастов и контента в аренду в Ташкенте.',
      studioLabel: 'Студия',
      contactLabel: 'Контакты',
      followLabel: 'Мы в сети',
      copyright: '© 2026 RS Studio. Все права защищены.',
    },
  },
  uz: {
    meta: { title: 'RS Studio — Toshkentda podkast va kontent studiyasini ijaraga olish' },
    nav: { equipment: 'Jihozlar', pricing: 'Narxlar', gallery: 'Galereya', contact: 'Aloqa', cta: 'Bron qilish' },
    hero: {
      badge: 'PODKAST VA KONTENT STUDIYASI — TOSHKENT',
      h1a: 'Professional studiya',
      h1b: 'kontent yaratuvchilar uchun.',
      sub: "Toshkentdagi to'liq jihozlangan studiya — Sony kino kameralari, Shure ovoz tizimi va professional yorug'lik. Kelgan zahotingiz yozishga tayyor.",
      ctaSecondary: "Jihozlarni ko'rish",
    },
    trust: [
      "Bitta studiya, to'liq jihozlangan",
      'Sony A7S III va A7 III kino kameralari',
      'Shure SM7B professional ovoz',
      "To'liq yorug'lik va shtativ to'plami",
    ],
    about: {
      eyebrow: 'NEGA RS STUDIO',
      heading: 'Siz kelmasdan oldin hammasi tayyor.',
      cards: [
        {
          icon: '◉',
          title: 'Tayyor holatda',
          desc: "Kameralar sozlangan, mikrofonlar ishga tushirilgan, yorug'lik moslashtirilgan — vaqt band qiling va darhol yozib boshlang.",
        },
        {
          icon: '▣',
          title: 'Efir darajadagi jihozlar',
          desc: "Sony kino kameralari, Shure mikrofonlari va PreSonus interfeyslari — efirda ishlatiladigan xuddi shu to'plam.",
        },
        {
          icon: '◫',
          title: "Bitta to'liq studiya",
          desc: "Podkast, intervyu va kontent — bir joyda, boshqa manzillarga o'tishga hojat yo'q.",
        },
      ],
    },
    equipment: {
      eyebrow: 'JIHOZLAR',
      heading: 'Studiyada nima bor.',
      sub: "Har bir kamera, mikrofon va yorug'lik bron narxiga kiritilgan — alohida ijaraga hojat yo'q.",
      categories: {
        cameras: 'Kameralar va linzalar',
        lighting: "Yorug'lik",
        audio: 'Ovoz va yozib olish',
        grip: 'Shtativ va aksessuarlar',
      },
    },
    pricing: {
      eyebrow: 'NARXLAR',
      heading: 'Oddiy va moslashuvchan paketlar.',
      note: "Ko'p kunlik va prodakshn paketlari so'rov asosida.",
      mostBooked: "ENG KO'P TANLANGAN",
      selectPrefix: 'Tanlash',
      hourly: {
        name: 'Soatlik',
        unit: "so'm / soat",
        features: ["To'liq studiya kirish", "Asosiy yorug'lik sozlamasi", 'Mustaqil ishlash'],
      },
      halfday: {
        name: 'Yarim kun',
        unit: "so'm / 4 soat",
        features: ["To'liq studiya va jihozlarga kirish", "Yorug'lik va ovoz sozlamasi kiritilgan", 'Joyida texnik'],
      },
      fullday: {
        name: "To'liq kun",
        unit: "so'm / 8 soat",
        features: ["To'liq studiya kirish", "Ko'p kamerali suratga olish va ovoz", 'Shaxsiy texnik va yordam'],
      },
    },
    gallery: { eyebrow: 'GALEREYA', heading: 'Studiya ichida.' },
    testimonials: {
      eyebrow: 'IJODKORLARDAN',
      heading: 'Biz bilan ishlaganlar.',
      items: [
        {
          quote:
            "Ko'p kameralik tizim va Shure ovoz tizimi podkastimizni birinchi qismidan boshlab eshittirish sifatiga yetkazdi.",
          name: 'Kontent yaratuvchi',
          role: 'Podkast boshlovchisi',
          avatarId: 'av-1',
        },
        {
          quote: "Biz kelganimizda yorug'lik allaqachon sozlangan edi — darhol yozishni boshladik.",
          name: 'Marketing jamoasi rahbari',
          role: 'Brend agentligi',
          avatarId: 'av-2',
        },
        {
          quote: "Bir tashrifda intervyu, B-roll va podkast ovozini yozib bo'ldik — hammasi tushlikkacha tayyor.",
          name: 'Video prodyuser',
          role: 'Prodakshn kompaniyasi',
          avatarId: 'av-3',
        },
      ],
    },
    contact: {
      eyebrow: "BOG'LANING",
      heading: 'Sessiyangizni bron qiling.',
      sub: "Nima va qachon suratga olishni ayting — o'sha kuniyoq band qilamiz.",
      phoneLabel: 'TELEFON',
      emailLabel: 'EMAIL',
      addressLabel: 'MANZIL',
      address: "Toshkent, Yunusobod, Kichik Halqa Yo'li, 38",
      showOnMap: "Xaritada ko'rsatish",
      panelHeading: "Biz bilan bog'lanishning eng tez yo'li",
      panelSub: "Telegram orqali yozing yoki qo'ng'iroq qiling — odatda bir necha daqiqada javob beramiz.",
      telegramBtn: 'Telegramda yozish',
      callBtn: "Qo'ng'iroq qilish +998 99 899 74 76",
      followLabel: "OBUNA BO'LING",
      telegramChannel: 'Telegram kanali',
      instagram: 'Instagram',
    },
    footer: {
      tagline: 'Toshkentda ijaraga beriladigan professional podkast va kontent studiyasi.',
      studioLabel: 'Studiya',
      contactLabel: 'Aloqa',
      followLabel: 'Bizni kuzating',
      copyright: '© 2026 RS Studio. Barcha huquqlar himoyalangan.',
    },
  },
  en: {
    meta: { title: 'RS Studio — Podcast & Content Studio Rental in Tashkent' },
    nav: { equipment: 'Equipment', pricing: 'Pricing', gallery: 'Gallery', contact: 'Contact', cta: 'Book a Session' },
    hero: {
      badge: 'PODCAST & CONTENT STUDIO — TASHKENT',
      h1a: 'Broadcast-grade studio,',
      h1b: 'built for creators.',
      sub: 'A fully-equipped studio in Tashkent — Sony cinema cameras, Shure audio, and professional lighting, ready to record the moment you walk in.',
      ctaSecondary: 'View Equipment',
    },
    trust: [
      'One Studio, Fully Equipped',
      'Sony A7S III & A7 III Cinema Cameras',
      'Shure SM7B Broadcast Audio',
      'Full Lighting & Grip Kit',
    ],
    about: {
      eyebrow: 'WHY RS STUDIO',
      heading: 'Everything set up before you arrive.',
      cards: [
        {
          icon: '◉',
          title: 'Turnkey setup',
          desc: 'Cameras framed, mics live, lighting balanced — book a slot and start recording immediately.',
        },
        {
          icon: '▣',
          title: 'Broadcast-grade gear',
          desc: 'Sony cinema bodies, Shure microphones and PreSonus interfaces — the same kit used on air.',
        },
        {
          icon: '◫',
          title: 'One complete studio',
          desc: 'Podcast, interview and content setups all in one space — no switching locations for different shoots.',
        },
      ],
    },
    equipment: {
      eyebrow: 'EQUIPMENT',
      heading: "What's in the studio.",
      sub: 'Every camera, mic and light is included in your booking — no separate rental needed.',
      categories: {
        cameras: 'Cameras & Lenses',
        lighting: 'Lighting',
        audio: 'Audio & Recording',
        grip: 'Support & Grip',
      },
    },
    pricing: {
      eyebrow: 'PRICING',
      heading: 'Simple, flexible packages.',
      note: 'Custom multi-day and production packages available on request.',
      mostBooked: 'MOST BOOKED',
      selectPrefix: 'Select',
      hourly: {
        name: 'Hourly',
        unit: 'UZS / hour',
        features: ['Full studio access', 'Basic lighting setup', 'Self-operated'],
      },
      halfday: {
        name: 'Half-Day',
        unit: 'UZS / 4 hours',
        features: ['Full studio + gear access', 'Lighting & audio setup included', 'On-site technician'],
      },
      fullday: {
        name: 'Full-Day',
        unit: 'UZS / 8 hours',
        features: ['Full studio access', 'Multi-camera + audio setup', 'Dedicated technician & support'],
      },
    },
    gallery: { eyebrow: 'GALLERY', heading: 'Inside the studio.' },
    testimonials: {
      eyebrow: 'FROM CREATORS',
      heading: "Who's recorded with us.",
      items: [
        {
          quote: 'The multicam setup and Shure audio chain made our podcast sound broadcast-ready from episode one.',
          name: 'Content Creator',
          role: 'Podcast Host',
          avatarId: 'av-1',
        },
        {
          quote: 'Lighting was already dialed in when we arrived — we just hit record.',
          name: 'Marketing Team Lead',
          role: 'Brand Agency',
          avatarId: 'av-2',
        },
        {
          quote: 'One visit and we had interviews, B-roll and podcast audio all wrapped by the afternoon.',
          name: 'Video Producer',
          role: 'Production House',
          avatarId: 'av-3',
        },
      ],
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      heading: "Let's book your session.",
      sub: "Tell us what you're shooting and when — we'll confirm availability the same day.",
      phoneLabel: 'PHONE',
      emailLabel: 'EMAIL',
      addressLabel: 'ADDRESS',
      address: 'Tashkent, Yunusabad, Small Ring Road, 38',
      showOnMap: 'Show on Map',
      panelHeading: 'Fastest way to reach us',
      panelSub: 'Message us on Telegram or call directly — we usually reply within minutes.',
      telegramBtn: 'Write us on Telegram',
      callBtn: 'Call +998 99 899 74 76',
      followLabel: 'FOLLOW & SUBSCRIBE',
      telegramChannel: 'Telegram Channel',
      instagram: 'Instagram',
    },
    footer: {
      tagline: 'A professional podcast and content studio for rent in Tashkent.',
      studioLabel: 'Studio',
      contactLabel: 'Contact',
      followLabel: 'Follow',
      copyright: '© 2026 RS Studio. All rights reserved.',
    },
  },
};
