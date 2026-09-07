import fs from 'fs';
import path from 'path';

import { defaultLang, type Lang } from '@/config/i18n';

const postsDir = 'posts';

const langDir = (lang: Lang) => (lang === defaultLang ? postsDir : path.join(postsDir, lang));

export const getPostIds = (): string[] =>
  fs
    .readdirSync(postsDir)
    .filter((filename) => filename.endsWith('.md'))
    .map((filename) => filename.replace(/\.md$/, ''));

/** Берёт перевод поста, а если его нет — оригинал на языке по умолчанию */
export const readPost = (id: string, lang: Lang): string => {
  const localized = path.join(langDir(lang), `${id}.md`);
  if (fs.existsSync(localized)) return fs.readFileSync(localized, 'utf-8');
  return fs.readFileSync(path.join(postsDir, `${id}.md`), 'utf-8');
};
