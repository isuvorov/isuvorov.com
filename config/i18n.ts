import { useRouter } from 'next/router';

export const langs = ['en', 'ru'] as const;

export type Lang = (typeof langs)[number];

export const defaultLang: Lang = 'en';

export const translations = {
  en: {
    siteTitle: 'Igor Suvorov — Entrepreneur / Programmer',
    siteDescription:
      'Personal website of Igor Suvorov, entrepreneur and programmer. Contacts, CV and blog.',
    name: 'Igor Suvorov',
    role: 'Entrepreneur / Programmer',
    bio: 'I have a passion for software. I enjoy creating tools that make life easier for people.',
    email: 'Send me Email',
    telegram: 'Write me in Telegram',
    github: 'GitHub profile',
    cv: 'Get my CV',
    langName: 'EN',
  },
  ru: {
    siteTitle: 'Игорь Суворов — предприниматель и программист',
    siteDescription:
      'Личный сайт Игоря Суворова, предпринимателя и программиста. Контакты, резюме и блог.',
    name: 'Игорь Суворов',
    role: 'Предприниматель / Программист',
    bio: 'Я увлечён разработкой. Мне нравится создавать инструменты, которые упрощают людям жизнь.',
    email: 'Написать на почту',
    telegram: 'Написать в Telegram',
    github: 'Профиль на GitHub',
    cv: 'Скачать резюме',
    langName: 'RU',
  },
} satisfies Record<Lang, Record<string, string>>;

export type Translation = (typeof translations)[Lang];

/** Убирает query, hash и хвостовой слэш: '/ru/cv/?a=1' → '/ru/cv' */
const normalizePath = (path: string): string => {
  const [pathname] = path.split(/[?#]/);
  return pathname.replace(/\/+$/, '') || '/';
};

/** Отрезает языковой префикс: '/ru/cv' → '/cv' */
const stripLang = (path: string): string => {
  const pathname = normalizePath(path);
  for (const lang of langs) {
    if (lang === defaultLang) continue;
    if (pathname === `/${lang}`) return '/';
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1);
  }
  return pathname;
};

export const getLang = (path: string): Lang => {
  const pathname = normalizePath(path);
  const found = langs.find(
    (lang) => lang !== defaultLang && (pathname === `/${lang}` || pathname.startsWith(`/${lang}/`)),
  );
  return found ?? defaultLang;
};

/** Тот же путь на другом языке: ('/cv', 'ru') → '/ru/cv/' */
export const withLang = (path: string, lang: Lang): string => {
  const base = stripLang(path);
  if (lang === defaultLang) return base === '/' ? '/' : `${base}/`;
  return base === '/' ? `/${lang}/` : `/${lang}${base}/`;
};

export const useLang = (): Lang => getLang(useRouter().pathname);

export const useT = (): Translation => translations[useLang()];
