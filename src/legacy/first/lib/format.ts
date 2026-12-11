import type { Lang } from '../i18n';

const locale: Record<Lang, string> = { en: 'en-GB', ru: 'ru-RU', el: 'el-GR' };

/** «Mar 2026» */
export const formatMonth = (date: Date, lang: Lang = 'en') =>
  new Intl.DateTimeFormat(locale[lang], { month: 'short', year: 'numeric' }).format(date);

/** «Feb 16, 2026» */
export const formatDay = (date: Date, lang: Lang = 'en') =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : locale[lang], { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
