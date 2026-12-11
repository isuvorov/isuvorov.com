// Блог и юридические страницы первой сборки — прямой импорт markdown, без content collections:
// коллекции в Storybook приходят пустыми
import type { ImageMetadata, MarkdownInstance } from 'astro';
import type { Lang } from '../i18n';

type PostFrontmatter = { title: string; date: string; readingTime: string; categories: string[]; cover: string; coverAlt: string };
type LegalFrontmatter = { title: string; tag: string; updated: string };

const postFiles = import.meta.glob<MarkdownInstance<PostFrontmatter>>('../content/blog/*/*.md', { eager: true });
const legalFiles = import.meta.glob<MarkdownInstance<LegalFrontmatter>>('../content/legal/*/*.md', { eager: true });
const covers = import.meta.glob<{ default: ImageMetadata }>('../content/blog/images/*', { eager: true });

const slug = (path: string) => path.split('/').pop()!.replace(/\.md$/, '');
const inLang = (path: string, lang: Lang) => path.split('/').at(-2) === lang;

export const getPosts = async (lang: Lang) =>
  Object.entries(postFiles)
    .filter(([path]) => inLang(path, lang))
    .map(([path, md]) => ({
      id: slug(path),
      Content: md.Content,
      data: {
        ...md.frontmatter,
        date: new Date(md.frontmatter.date),
        cover: covers[`../content/blog/images/${md.frontmatter.cover.split('/').pop()}`].default,
      },
    }))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const getLegal = async (lang: Lang) =>
  Object.entries(legalFiles)
    .filter(([path]) => inLang(path, lang))
    .map(([path, md]) => ({ id: slug(path), Content: md.Content, data: md.frontmatter }));

export type Post = Awaited<ReturnType<typeof getPosts>>[number];
export type LegalPage = Awaited<ReturnType<typeof getLegal>>[number];
