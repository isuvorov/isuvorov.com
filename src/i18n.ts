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

export const hero: Record<Lang, { name: string; tagline: string; lead: [string, string]; primary: string; secondary: string }> = {
  en: {
    name: 'Igor Suvorov',
    tagline: 'Programmer & Entrepreneur · Limassol',
    lead: ['Convert your business into AI agents —', 'and AI agents into business.'],
    primary: 'Message me on Telegram',
    secondary: 'All contacts',
  },
  ru: {
    name: 'Игорь Суворов',
    tagline: 'Программист и предприниматель · Лимассол',
    lead: ['Превратите свой бизнес в AI-агентов —', 'а AI-агентов в бизнес.'],
    primary: 'Написать в Telegram',
    secondary: 'Все контакты',
  },
  el: {
    name: 'Ιγκόρ Σουβόροφ',
    tagline: 'Προγραμματιστής & Επιχειρηματίας · Λεμεσός',
    lead: ['Μετατρέψτε την επιχείρησή σας σε AI agents —', 'και τους AI agents σε επιχείρηση.'],
    primary: 'Μήνυμα στο Telegram',
    secondary: 'Όλες οι επαφές',
  },
};
