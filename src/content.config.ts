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
    qty: num,
    condition: z.preprocess((v) => (v === '' ? null : v), z.enum(['nhu-moi', 'tot', 'kha']).nullish()),
    conditionNote: s, type: s, pages: num, note: s,
    status: z.enum(['cho-viet', 'cho-duyet', 'dang-ban', 'an']).default('cho-viet'),
    sku: s, series: s,
    images: z.array(z.string()).nullish(),
    ages: z.array(z.string()).nullish(), kidLevels: z.array(z.string()).nullish(), topics: z.array(z.string()).nullish(),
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

export const collections = { books };
