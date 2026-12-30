import { getCollection, type CollectionEntry } from 'astro:content';
import { getBooks, type Book } from './books';

export type Post = CollectionEntry<'blog'> & { sach: Book[]; bia: string[] };

/** Bài có trang riêng, mới nhất trước. Bản nháp cũng có trang (không hiện ở mục Blog, Google không thấy) để Trang xem trước. */
export const pagedPosts = async (): Promise<Post[]> => {
  const bySlug = new Map((await getBooks()).filter((b) => b.status === 'dang-ban').map((b) => [b.slug, b]));
  return (await getCollection('blog'))
    .filter((p) => p.data.status !== 'an')
    .map((p) => {
      const sach = (p.data.books ?? []).map((s) => bySlug.get(s)).filter((b): b is Book => !!b);
      return { ...p, sach, bia: p.data.cover ? [p.data.cover] : sach.map((b) => b.images[0]).filter(Boolean).slice(0, 4) };
    })
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
};
export const listedPosts = async () => (await pagedPosts()).filter((p) => p.data.status === 'dang');

export const ngay = (d: Date) => d.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
