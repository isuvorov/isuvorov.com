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
  title: string;
  description: string;
  name: string;
  tagline: string;
};

export const hero: Record<Lang, Texts> = {
  en: {
    title: 'Igor Suvorov — Programmer & Entrepreneur',
    description: 'Igor Suvorov — Programmer & Entrepreneur. GitHub, LinkedIn, Telegram, email.',
    name: 'Igor Suvorov',
    tagline: 'Programmer & Entrepreneur',
  },
  ru: {
    title: 'Игорь Суворов (Igor Suvorov) — программист-предприниматель',
    description: 'Игорь Суворов — программист-предприниматель. GitHub, LinkedIn, Telegram, email.',
    name: 'Игорь Суворов',
    tagline: 'Программист-предприниматель',
  },
  el: {
    title: 'Ίγκορ Σουβόροφ (Igor Suvorov) — προγραμματιστής και επιχειρηματίας',
    description: 'Ίγκορ Σουβόροφ — προγραμματιστής και επιχειρηματίας. GitHub, LinkedIn, Telegram, email.',
    name: 'Ίγκορ Σουβόροφ',
    tagline: 'Προγραμματιστής & Επιχειρηματίας',
  },
};
