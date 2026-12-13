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
export type Stock = 'con' | 'dang-giu' | 'da-ban';
export const STOCK: Record<Stock, string> = { con: 'Còn', 'dang-giu': 'Đang giữ', 'da-ban': 'Đã bán' };
/** Nhu cầu của mẹ, dùng cho bộ lọc và Mama pick. Mỗi cuốn gắn nhãn ở ô "Nhu cầu" trong /admin. */
export const NEEDS = ['Con mới làm quen', 'Học từ vựng', 'Phát âm, vần điệu', 'Con tập tự đọc', 'Đọc trước giờ ngủ', 'Cảm xúc, kỹ năng sống', 'Nhân vật con mê', 'Vừa đọc vừa chơi', 'Làm quà tặng'] as const;
/** Mức ngân sách cho Mama pick: [nhãn, từ, đến] (đồng). */
export const BUDGETS: [string, number, number][] = [['Dưới 100k', 0, 99000], ['100–150k', 100000, 150000], ['150–250k', 150000, 250000], ['250–350k', 250000, 350000], ['Trên 350k', 350000, 600000]];
/** Bỏ dấu, viết thường: mẹ gõ "khung long" hay "khủng long" đều ra. */
export const fold = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
export const AGES = ['0–2', '3–5', '6–8', '9+'] as const;
export const BOOK_TYPES = ['Bìa mềm', 'Bìa cứng', 'Board book', 'Sách tương tác', 'Early reader', 'Chapter book'] as const;
export const KID_LEVELS = ['Làm quen', 'Starters', 'Movers', 'Flyers', 'B1', 'B2'] as const;
/** Cách web hiện level của con: tên dễ hiểu cho mẹ, tên Cambridge để bên cạnh cho mẹ nào quen.
 *  [tên ngắn trên nút lọc, tên đầy đủ, tên Cambridge, các giá trị Level trong /admin thuộc nhóm này] */
export const LEVELS: [string, string, string, string[]][] = [
  ['Mới làm quen', 'Bé mới làm quen với tiếng Anh', 'Pre-Starters', ['Làm quen']],
  ['Biết từ, câu đơn giản', 'Bé đã biết từ vựng và câu đơn giản', 'Starters', ['Starters']],
  ['Đọc được truyện ngắn', 'Bé đọc được truyện ngắn', 'Movers', ['Movers']],
  ['Đọc và hiểu nội dung', 'Bé có thể đọc và hiểu nội dung', 'Flyers trở lên', ['Flyers', 'B1', 'B2']],
];
/** Mô tả từng trình độ (cùng thứ tự LEVELS): [con thường làm được, sách hợp]. */
export const LEVEL_INFO: [string, string][] = [
  ['Con chưa đọc chữ. Con thích nghe mẹ đọc, chỉ vào tranh và nhắc lại vài từ đơn.', 'Sách bìa cứng, sách lật mở, sách có bài hát, chữ to và ít chữ'],
  ['Con biết các từ quen thuộc như màu sắc, con vật, đồ vật, và hiểu những câu rất ngắn khi có tranh đi kèm.', 'Sách tranh ít chữ, câu lặp đi lặp lại, sách tập đọc phonics'],
  ['Con hiểu một câu chuyện ngắn có tranh, tự đọc được vài câu và kể lại theo cách của con.', 'Sách tranh nhiều chữ hơn, truyện có vần, early reader'],
  ['Con tự đọc được truyện ngắn hay sách chia chương mỏng, hiểu chuyện gì đã xảy ra và vì sao.', 'Early reader, chapter book mỏng, truyện dài hơn'],
];
/** Các nhóm level (theo LEVELS) của một cuốn, giữ thứ tự từ dễ đến khó. */
export const levelsOf = (kid: string[]) => LEVELS.filter(([, , , vs]) => vs.some((v) => kid.includes(v)));

export type Book = {
  sku: string; slug: string; title: string; series?: string; author?: string;
  status: 'cho-viet' | 'cho-duyet' | 'dang-ban' | 'an'; pages?: number;
  stock: Stock;             // nhãn Còn / Đang giữ / Đã bán
  combo?: { slug: string; title: string }; // cuốn nằm trong combo nào (thì chỉ bán theo combo)
  qty: number; waiting?: number; price?: number; oldPrice?: number; condition: Condition; conditionNote?: string;
  images: string[];
  ages: (typeof AGES)[number][]; kidLevels: (typeof KID_LEVELS)[number][]; type: (typeof BOOK_TYPES)[number]; topics: string[]; needs: string[];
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
const kw = (v?: { word?: string | null; ipa?: string | null; vi?: string | null }[] | null) => list(v).map((k) => [str(k.word), str(k.ipa), str(k.vi)] as [string, string, string]);
const qs = (v?: { en?: string | null; ipa?: string | null; vi?: string | null }[] | null) => list(v).map((k) => [str(k.en), str(k.ipa), str(k.vi)] as [string, string, string]);

export type Combo = {
  slug: string; title: string; status: Book['status']; stock: Stock;
  books: Book[]; star?: Book; price?: number; retail: number;
  images: string[]; ages: string[]; hook: string; why?: string;
  keywords: [string, string, string][]; questions: [string, string, string][]; activities: string[];
  plan: { when: string; what: string }[];
};

let cache: Promise<{ books: Book[]; combos: Combo[] }> | undefined;
/** Đọc sách và combo từ src/content (Trang nhập qua /admin). */
export const loadLibrary = () => (cache ??= load());

async function load() {
  const { getCollection } = await import('astro:content');
  const rawCombos = await getCollection('combos');
  // Sách thuộc combo Đang bán thì chỉ bán theo combo (combo nháp chưa giữ sách).
  const inCombo = new Map<string, { slug: string; title: string; stock: Stock }>();
  for (const c of rawCombos) if (c.data.status === 'dang-ban') for (const s of list(c.data.books)) inCombo.set(s, { slug: c.id, title: c.data.title, stock: c.data.stock });

  const books: Book[] = (await getCollection('books'))
    .map(({ id, data: d }) => {
      const qty = d.qty ?? 0, cb = inCombo.get(id);
      const stock: Stock = cb ? cb.stock : qty <= 0 ? 'da-ban' : d.held ? 'dang-giu' : 'con';
      return {
      sku: str(d.sku), slug: id, title: d.title, series: d.series ?? undefined,
      status: d.status, qty: stock === 'da-ban' ? 0 : qty, price: d.price ?? undefined, oldPrice: d.oldPrice ?? undefined, stock,
      combo: cb ? { slug: cb.slug, title: cb.title } : undefined,
      condition: (d.condition ?? 'tot') as Condition, conditionNote: d.conditionNote ?? undefined,
      images: d.images?.length ? d.images : list(d.photos),
      pages: d.pages ?? undefined,
      ages: list(d.ages) as Book['ages'], kidLevels: list(d.kidLevels) as Book['kidLevels'],
      type: (d.type ?? 'Bìa mềm') as Book['type'], topics: list(d.topics), needs: list(d.needs),
      about: [...list(d.about).map((r) => [str(r.label), str(r.value)] as [string, string]), ...(d.pages && !list(d.about).some((r) => r.label === 'Số trang') ? [['Số trang', `${d.pages} trang`] as [string, string]] : [])],
      aboutText: d.aboutText ?? undefined, hook: str(d.hook), story: str(d.story), gives: list(d.gives),
      keywords: kw(d.keywords),
      sound: d.sound ?? undefined,
      questions: qs(d.questions),
      byAge: list(d.byAge).map((k) => ({ age: str(k.age), how: str(k.how) })),
      activities: list(d.activities),
      };
    })
    .sort((a, b) => b.sku.localeCompare(a.sku));

  const bySlug = new Map(books.map((b) => [b.slug, b]));
  const combos: Combo[] = rawCombos.map(({ id, data: d }) => {
    const bs = list(d.books).map((s) => bySlug.get(s)).filter((b): b is Book => !!b);
    const star = (d.star && bySlug.get(d.star)) || bs[0];
    const ordered = star ? [star, ...bs.filter((b) => b !== star)] : bs;
    return {
      slug: id, title: d.title, status: d.status, stock: d.stock, books: ordered, star, price: d.price ?? undefined,
      retail: bs.reduce((a, b) => a + (b.price ?? 0), 0),
      images: [...list(d.photos), ...ordered.map((b) => b.images[0]).filter(Boolean)],
      ages: list(d.ages).length ? list(d.ages) : [...new Set(bs.flatMap((b) => b.ages))],
      hook: str(d.hook) || (star ? star.hook : ''), why: d.why ?? undefined,
      keywords: list(d.keywords).length ? kw(d.keywords) : bs.flatMap((b) => b.keywords).filter((k, i, a) => a.findIndex((x) => x[0] === k[0]) === i).slice(0, 20),
      questions: qs(d.questions), activities: list(d.activities),
      plan: list(d.plan).map((p) => ({ when: str(p.when), what: str(p.what) })),
    };
  });
  return { books, combos };
}

export const getBooks = async () => (await loadLibrary()).books;
const shown = (s: Book['status']) => s === 'dang-ban';
/** Danh mục Mama's Library: mọi sách Đang bán, kể cả cuốn nằm trong set Mama Picks. */
export const listedBooks = async () => (await getBooks()).filter((b) => shown(b.status));
/** Combo hiện trong danh mục. */
export const listedCombos = async () => (await loadLibrary()).combos.filter((c) => shown(c.status));
/** Combo có trang riêng (Chờ duyệt: trang ẩn để Trang duyệt). */
export const pagedCombos = async () => (await loadLibrary()).combos.filter((c) => c.status === 'dang-ban' || c.status === 'cho-duyet');
/** Sách có trang riêng: Đang bán, và Chờ duyệt (trang ẩn, chỉ Trang có link để duyệt). */
export const pagedBooks = async () => (await getBooks()).filter((b) => b.status === 'dang-ban' || b.status === 'cho-duyet');
