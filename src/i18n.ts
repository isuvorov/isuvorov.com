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
  founders: string;
  engineers: string;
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
    doors: 'Two ways to reach me.',
    founders: 'Founders · Telegram',
    engineers: 'Engineers · I’m not hiring yet — send what you’ve built',
  },
  ru: {
    title: 'Игорь Суворов (Igor Suvorov) — программист и предприниматель',
    description: 'Игорь Суворов — программист и предприниматель. Превращаю бизнес в ИИ-агентов — а ИИ-агентов в бизнесы.',
    name: 'Игорь Суворов',
    tagline: 'Программист и предприниматель',
    lead: ['Превращаю бизнес в ИИ-агентов —', 'а ИИ-агентов в бизнесы.'],
    primary: 'Написать в Telegram',
    secondary: 'Все контакты',
    doors: 'Два способа связаться со мной.',
    founders: 'Фаундерам · Telegram',
    engineers: 'Инженерам · пока не нанимаю — пришлите то, что сделали сами',
  },
  el: {
    title: 'Ίγκορ Σουβόροφ (Igor Suvorov) — προγραμματιστής και επιχειρηματίας',
    description: 'Ίγκορ Σουβόροφ — προγραμματιστής και επιχειρηματίας. Μετατρέψτε την επιχείρησή σας σε AI agents — και τους AI agents σε επιχείρηση.',
    name: 'Ίγκορ Σουβόροφ',
    tagline: 'Προγραμματιστής & Επιχειρηματίας',
    lead: ['Μετατρέψτε την επιχείρησή σας σε AI agents —', 'και τους AI agents σε επιχείρηση.'],
    primary: 'Μήνυμα στο Telegram',
    secondary: 'Όλες οι επαφές',
    doors: 'Δύο τρόποι να επικοινωνήσετε μαζί μου.',
    founders: 'Για ιδρυτές · Telegram',
    engineers: 'Για μηχανικούς · Δεν κάνω προσλήψεις ακόμη — στείλτε μου κάτι που έχετε φτιάξει',
  },
};
