// Языки сайта Игоря: английский в корне, остальные под префиксом /ru, /el.
// Переведён первый экран (hero); подписи контактов — английские.
export const langs = ['en', 'ru', 'el'] as const;
export type Lang = (typeof langs)[number];

export const langNames: Record<Lang, string> = { en: 'EN', ru: 'RU', el: 'EL' };

/** Язык по адресу страницы: /ru/… → ru, всё остальное → en */
export function langFromUrl(url: URL): Lang {
  // При сборке в файлы адрес страницы — /ru.html, поэтому расширение отрезаем
  const segment = url.pathname.split('/')[1].replace(/\.html$/, '');
  return (langs as readonly string[]).includes(segment) ? (segment as Lang) : 'en';
}

export const langPrefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);

/** Внутренняя ссылка с префиксом языка: /contact → /ru/contact. Внешние и якорные не трогаем */
export function localize(lang: Lang, href: string): string {
  if (lang === 'en' || !href.startsWith('/') || href.startsWith(`/${lang}/`) || href === `/${lang}`) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href}`;
}

/** Та же страница на другом языке */
export function switchLang(url: URL, to: Lang): string {
  const from = langFromUrl(url);
  const rest = from === 'en' ? url.pathname : url.pathname.slice(from.length + 1) || '/';
  return localize(to, rest.replace(/\.html$/, '').replace(/(^|\/)index$/, '') || '/');
}

// Дверь: кому, вопрос посетителю, что написать, кнопка.
// Две двери = две половины слогана: бизнес → агенты (founders), агенты → бизнес (builders)
type Door = { label: string; title: string; text: string; cta: string };

type Texts = {
  /** <title> и описание для поисковиков; в RU и EL латинское имя — чтобы находились по «Igor Suvorov» */
  title: string;
  description: string;
  name: string;
  tagline: string;
  lead: [string, string];
  primary: string;
  secondary: string;
  /** блок контактов: заголовок и подписи двух дверей */
  doors: string;
  founders: Door;
  builders: Door;
};

// Тексты RU и EL вычитаны Codex (лайф-менеджер: projects/personal-brand/files/copy-duet/cycle7-head/)
export const hero: Record<Lang, Texts> = {
  en: {
    title: 'Igor Suvorov — Programmer & Entrepreneur',
    description: 'Igor Suvorov — programmer and entrepreneur. Convert your business into AI agents — and AI agents into business.',
    name: 'Igor Suvorov',
    tagline: 'Programmer & Entrepreneur',
    lead: ['Convert your business into AI agents —', 'and AI agents into business.'],
    primary: 'Message me on Telegram',
    secondary: 'All contacts',
    doors: 'Two doors.',
    founders: {
      label: 'For founders',
      title: 'Moving your business onto AI\u00a0agents?',
      text: 'Tell me on Telegram what your business does and what your team spends most of its time on.',
      cta: 'Write on Telegram',
    },
    builders: {
      label: 'For builders',
      title: 'Got a bot? Let’s turn it into a cash\u00a0machine.',
      text: 'Tell me what your agent does and who already uses it.',
      cta: 'Show me your bot',
    },
  },
  ru: {
    title: 'Игорь Суворов (Igor Suvorov) — программист-предприниматель',
    description: 'Игорь Суворов — программист-предприниматель. Превращаю бизнес в ИИ-агентов — а ИИ-агентов в бизнесы.',
    name: 'Игорь Суворов',
    tagline: 'Программист-предприниматель',
    lead: ['Превращаю бизнес в ИИ-агентов —', 'а ИИ-агентов в бизнесы.'],
    primary: 'Написать в Telegram',
    secondary: 'Все контакты',
    doors: 'Две двери.',
    founders: {
      label: 'Фаундерам',
      title: 'Переводите бизнес на ИИ\u2011агентов?',
      text: 'Напишите в Telegram, чем занимается ваш бизнес и на что ваша команда тратит больше всего времени.',
      cta: 'Написать в Telegram',
    },
    builders: {
      label: 'Авторам ботов',
      title: 'Давайте сделаем из вашего бота кеш\u2011машину.',
      text: 'Напишите, что умеет ваш агент и кто им уже пользуется.',
      cta: 'Показать бота',
    },
  },
  el: {
    title: 'Ίγκορ Σουβόροφ (Igor Suvorov) — προγραμματιστής και επιχειρηματίας',
    description: 'Ίγκορ Σουβόροφ — προγραμματιστής και επιχειρηματίας. Μετατρέψτε την επιχείρησή σας σε AI agents — και τους AI agents σε επιχείρηση.',
    name: 'Ίγκορ Σουβόροφ',
    tagline: 'Προγραμματιστής & Επιχειρηματίας',
    lead: ['Μετατρέψτε την επιχείρησή σας σε AI agents —', 'και τους AI agents σε επιχείρηση.'],
    primary: 'Μήνυμα στο Telegram',
    secondary: 'Όλες οι επαφές',
    doors: 'Δύο πόρτες.',
    founders: {
      label: 'Για ιδρυτές',
      title: 'Μεταφέρετε την επιχείρησή σας σε AI\u00a0agents;',
      text: 'Γράψτε μου στο Telegram τι κάνει η επιχείρησή σας και σε τι αφιερώνει η ομάδα σας τον περισσότερο χρόνο.',
      cta: 'Γράψτε μου στο Telegram',
    },
    builders: {
      label: 'Για όσους δημιουργούν bots',
      title: 'Ας κάνουμε το bot σας μηχανή που βγάζει λεφτά.',
      text: 'Γράψτε μου τι κάνει ο agent σας και ποιος τον χρησιμοποιεί ήδη.',
      cta: 'Δείξτε μου το bot',
    },
  },
};
