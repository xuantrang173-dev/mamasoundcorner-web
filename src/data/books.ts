/**
 * Mama's Library. Mỗi mục là một đầu sách (SKU).
 * Dữ liệu từng cuốn nằm trong src/content/books/*.json, Trang nhập qua /admin.
 */
export type Condition = 'nhu-moi' | 'tot' | 'kha';
export const CONDITION: Record<Condition, { label: string; desc: string }> = {
  'nhu-moi': { label: 'Như mới', desc: 'Gần như chưa dùng, không vết.' },
  tot: { label: 'Tốt', desc: 'Có dấu dùng nhẹ: mép bìa hơi mòn, gáy hơi cũ.' },
  kha: { label: 'Khá', desc: 'Có vết hoặc mòn rõ, vẫn đọc tốt, đủ trang.' },
};
export const AGES = ['0–2', '3–5', '6–8', '9+'] as const;
export const BOOK_TYPES = ['Bìa mềm', 'Bìa cứng', 'Board book', 'Sách tương tác', 'Early reader', 'Chapter book'] as const;
export const KID_LEVELS = ['Làm quen', 'Starters', 'Movers', 'Flyers', 'B1', 'B2'] as const;

export type Book = {
  sku: string; slug: string; title: string; series?: string; author?: string;
  status: 'cho-viet' | 'cho-duyet' | 'dang-ban' | 'an'; pages?: number;
  qty: number; waiting?: number; price?: number; condition: Condition; conditionNote?: string;
  images: string[];
  ages: (typeof AGES)[number][]; kidLevels: (typeof KID_LEVELS)[number][]; type: (typeof BOOK_TYPES)[number]; topics: string[];
  about?: [string, string][];  // thông tin xuất bản: [nhãn, giá trị]
  aboutText?: string;          // vài câu giới thiệu về bộ sách, nguồn gốc, đánh giá
  hook: string;              // 1 câu: vì sao mẹ nên có cuốn này
  story: string;             // tóm tắt nội dung, không spoil hết
  gives: string[];           // con nhận được gì
  keywords: [string, string, string][]; // từ, IPA, nghĩa
  sound?: string;            // âm mẹ hay đọc sai trong cuốn này
  questions: [string, string, string][]; // câu hỏi mẹ hỏi con: EN, IPA, VI
  byAge: { age: string; how: string }[];
  activities: string[];
  sample?: boolean;          // bài mẫu chờ Trang duyệt
};

const str = (v?: string | null) => v ?? '';
const list = <T,>(v?: T[] | null) => v ?? [];

/** Đọc sách từ src/content/books (Trang nhập qua /admin). */
export async function getBooks(): Promise<Book[]> {
  const { getCollection } = await import('astro:content');
  const all = await getCollection('books');
  return all
    .map(({ id, data: d }) => ({
      sku: str(d.sku), slug: id, title: d.title, series: d.series ?? undefined,
      status: d.status, qty: d.qty ?? 0, price: d.price ?? undefined,
      condition: (d.condition ?? 'tot') as Condition, conditionNote: d.conditionNote ?? undefined,
      images: d.images?.length ? d.images : list(d.photos),
      pages: d.pages ?? undefined,
      ages: list(d.ages) as Book['ages'], kidLevels: list(d.kidLevels) as Book['kidLevels'],
      type: (d.type ?? 'Bìa mềm') as Book['type'], topics: list(d.topics),
      about: [...list(d.about).map((r) => [str(r.label), str(r.value)] as [string, string]), ...(d.pages && !list(d.about).some((r) => r.label === 'Số trang') ? [['Số trang', `${d.pages} trang`] as [string, string]] : [])],
      aboutText: d.aboutText ?? undefined, hook: str(d.hook), story: str(d.story), gives: list(d.gives),
      keywords: list(d.keywords).map((k) => [str(k.word), str(k.ipa), str(k.vi)] as [string, string, string]),
      sound: d.sound ?? undefined,
      questions: list(d.questions).map((k) => [str(k.en), str(k.ipa), str(k.vi)] as [string, string, string]),
      byAge: list(d.byAge).map((k) => ({ age: str(k.age), how: str(k.how) })),
      activities: list(d.activities),
    }))
    .sort((a, b) => b.sku.localeCompare(a.sku));
}

/** Sách hiện trong danh mục: chỉ sách Đang bán. */
export const listedBooks = async () => (await getBooks()).filter((b) => b.status === 'dang-ban');
/** Sách có trang riêng: Đang bán, và Chờ duyệt (trang ẩn, chỉ Trang có link để duyệt). */
export const pagedBooks = async () => (await getBooks()).filter((b) => b.status === 'dang-ban' || b.status === 'cho-duyet');
