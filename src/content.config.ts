import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const s = z.string().nullish();
// Ô số để trống trong /admin có thể lưu thành "": coi như chưa điền.
const num = z.preprocess((v) => (v === '' ? null : v), z.coerce.number().nullish());
const pair = (a: string, b: string, c?: string) => z.object(c ? { [a]: s, [b]: s, [c]: s } : { [a]: s, [b]: s });

// Mama's Library: mỗi file JSON là một đầu sách. Trang nhập qua /admin, Claude viết phần nội dung.
const books = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    photos: z.array(z.string()).nullish(),
    price: num,
    oldPrice: num,
    qty: num,
    condition: z.preprocess((v) => (v === '' ? null : v), z.enum(['nhu-moi', 'tot', 'kha']).nullish()),
    conditionNote: s, type: s, pages: num, note: s,
    status: z.enum(['cho-viet', 'cho-duyet', 'dang-ban', 'an']).default('cho-viet'),
    held: z.boolean().nullish(),
    sku: s, series: s,
    images: z.array(z.string()).nullish(),
    ages: z.array(z.string()).nullish(), kidLevels: z.array(z.string()).nullish(), topics: z.array(z.string()).nullish(),
    needs: z.array(z.string()).nullish(),
    about: z.array(pair('label', 'value')).nullish(),
    aboutText: s, hook: s, story: s,
    gives: z.array(z.string()).nullish(),
    keywords: z.array(pair('word', 'ipa', 'vi')).nullish(),
    sound: s,
    questions: z.array(pair('en', 'ipa', 'vi')).nullish(),
    byAge: z.array(pair('age', 'how')).nullish(),
    activities: z.array(z.string()).nullish(),
  }),
});

// Combo: gộp 6-8 cuốn cùng chủ đề, cùng tuổi. Sách trong combo chỉ bán theo combo.
const combos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/combos' }),
  schema: z.object({
    title: z.string(),
    books: z.array(z.string()).nullish(),
    star: s,
    price: num,
    photos: z.array(z.string()).nullish(),
    ages: z.array(z.string()).nullish(),
    note: s,
    status: z.enum(['cho-viet', 'cho-duyet', 'dang-ban', 'an']).default('cho-viet'),
    stock: z.enum(['con', 'dang-giu', 'da-ban']).default('con'),
    hook: s, why: s,
    keywords: z.array(pair('word', 'ipa', 'vi')).nullish(),
    questions: z.array(pair('en', 'ipa', 'vi')).nullish(),
    activities: z.array(z.string()).nullish(),
    plan: z.array(pair('when', 'what')).nullish(),
  }),
});

// Blog: mỗi file Markdown là một bài. Trang viết và sửa qua /admin.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    author: z.preprocess((v) => v || undefined, z.string().default('Mama Sound Corner')),
    excerpt: z.string(),
    cover: s,
    books: z.array(z.string()).nullish(),
    status: z.enum(['nhap', 'dang', 'an']).default('nhap'),
  }),
});

export const collections = { books, combos, blog };
