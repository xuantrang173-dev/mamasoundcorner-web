/**
 * Ảnh hiện ra khi dán link lên Facebook, Messenger, Zalo (1200x630), tạo lúc build.
 * Ảnh trang chủ ('trang-chu') gom đủ các sản phẩm, dùng cho mọi trang chưa có ảnh riêng.
 * Không ghi giá lên ảnh: mạng xã hội giữ ảnh cũ khá lâu.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { pagedBooks } from './books';
import { pagedPosts } from './blog';
import dearMama from './dear-mama.json';

const root = process.cwd();
const W = 1200, H = 630;

type Pic = { src: string; w: number; x: number; y: number; r?: number };
type Card = { bg: string; kicker?: string; title: string; italic?: boolean; sub: string; pics?: Pic[]; book?: string; youtube?: string };

/** Vị trí x, y tính từ mép trái của nửa phải ảnh. */
const pair = (a: string, b: string): Pic[] => [{ src: a, w: 400, x: 10, y: 70, r: -5 }, { src: b, w: 430, x: 60, y: 285, r: 3 }];
const fan = (left: string, right: string, front: string): Pic[] => [{ src: left, w: 235, x: 20, y: 150, r: -8 }, { src: right, w: 235, x: 260, y: 150, r: 8 }, { src: front, w: 270, x: 122, y: 115 }];

const PAGES: Record<string, Card> = {
  // Đủ hệ sinh thái: ebook và khóa phát âm, worksheet, kho sách ngoại văn, Little Voice, Little Feelings
  'trang-chu': { bg: '#ecd3cf', title: 'Mẹ tự tin\nđồng hành\ntiếng Anh\ncùng con', sub: 'Mẹ không cần nói tiếng Anh\nlưu loát rồi mới bắt đầu.', pics: [
    { src: '/img/sp/hoc-thu-bia.webp', w: 180, x: 2, y: 40, r: 1 }, { src: '/img/sp/ebook-bia.webp', w: 182, x: -160, y: 48, r: -4 },
    { src: '/img/sp/ws-1.webp', w: 176, x: 166, y: 50, r: 5 }, { src: '/img/library/banner/goodnight-moon.webp', w: 212, x: 322, y: 74, r: 3 },
    { src: '/img/bia/lv-twinkle-twinkle-little-star.webp', w: 280, x: -165, y: 342, r: -3 }, { src: '/img/library/banner/the-very-hungry-caterpillar.webp', w: 222, x: 314, y: 350, r: -3 },
    { src: '/img/bia/lf-benny-the-little-bunny-loves-mama.webp', w: 286, x: 74, y: 372, r: 2 }] },
  'lo-trinh-phat-am-30-ngay': { bg: '#e4dcef', title: 'Khóa học\nphát âm\n30 ngày', sub: '44 âm IPA, mỗi ngày\nmột bài ngắn cho mẹ.', pics: fan('/img/sp/hoc-thu-day1.webp', '/img/sp/hoc-thu-day2.webp', '/img/sp/hoc-thu-bia.webp') },
  'little-feelings': { bg: '#f6e3c8', kicker: 'Bộ 10 cuốn truyện', title: 'Little\nFeelings', sub: '10 cảm xúc của bé,\nphần mẹ đọc có IPA.', pics: pair('/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', '/img/bia/lf-benny-the-little-bunny-loves-mama.webp') },
  'little-voice': { bg: '#d9e6f0', kicker: 'Bộ 10 cuốn truyện', title: 'Little\nVoice', sub: '10 bài hát quen thuộc,\nquét QR để nghe cùng con.', pics: pair('/img/bia/lv-twinkle-twinkle-little-star.webp', '/img/bia/lv-baby-shark.webp') },
  'worksheet-84-trang': { bg: '#f3dbe4', title: 'Worksheet\ntô màu\n84 trang', sub: 'Con tô màu, mẹ nói\ntiếng Anh cùng con.', pics: fan('/img/ws/03.webp', '/img/ws/04.webp', '/img/sp/ws-1.webp') },
  'combo-dong-hanh-thang-12': { bg: '#ecd3cf', title: 'Trọn bộ\nMẹ đồng hành', sub: 'Khóa học phát âm và tài liệu\nthực hành trong một gói.', pics: [{ src: '/img/bia/lf-benny-the-little-bunny-loves-mama.webp', w: 330, x: 0, y: 60, r: -5 }, { src: '/img/sp/ws-1.webp', w: 215, x: 285, y: 90, r: 7 }, { src: '/img/bia/lv-twinkle-twinkle-little-star.webp', w: 340, x: 10, y: 340, r: 3 }, { src: '/img/sp/hoc-thu-bia.webp', w: 200, x: 270, y: 290, r: -3 }] },
  qua: { bg: '#e4dcef', kicker: 'Miễn phí', title: 'Học thử 3 ngày\nphát âm', sub: '3 ngày đầu của khóa 30 ngày,\nmỗi ngày khoảng 30 phút.', pics: fan('/img/sp/hoc-thu-day1.webp', '/img/sp/hoc-thu-day2.webp', '/img/sp/hoc-thu-bia.webp') },
  emworld: { bg: '#f6dde3', kicker: 'Game luyện phát âm cho mẹ', title: 'Emworld\nThế giới nhỏ\ncủa mẹ', sub: 'Học từng âm theo IPA,\nrồi luyện câu mỗi ngày.', pics: pair('/img/emworld/lang.webp', '/img/emworld/vuon.webp') },
  'kho-sach': { bg: '#dbe7dc', title: 'Kho sách\nngoại văn', sub: 'Sách tuyển chọn, cuốn nào cũng\nkèm hướng dẫn mẹ đọc cùng con.', pics: [
    { src: '/img/library/banner/goodnight-moon.webp', w: 245, x: 0, y: 80, r: -3 }, { src: '/img/library/banner/guess-how-much-i-love-you.webp', w: 240, x: 262, y: 70, r: 3 },
    { src: '/img/library/banner/gorilla-anthony-browne.webp', w: 260, x: 10, y: 325, r: 2 }, { src: '/img/library/banner/if-you-take-a-mouse-to-school.webp', w: 200, x: 292, y: 315, r: -3 }] },
  'gioi-thieu': { bg: '#ecd3cf', title: 'Chào mẹ,\nmình là Trang', sub: 'Góc của một người mẹ đọc sách\ntiếng Anh cùng con.', pics: pair('/img/bia/lf-the-shy-hog-pip.webp', '/img/bia/lf-benny-the-little-bunny-loves-mama.webp') },
  blog: { bg: '#f6efe4', title: 'Blog', sub: 'Chuyện đọc sách cùng con,\nchuyện làm mẹ.', pics: pair('/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', '/img/bia/lv-twinkle-twinkle-little-star.webp') },
};

/** Đường dẫn ảnh của một trang trong PAGES; trang chưa có ảnh riêng thì trả về undefined (dùng ảnh trang chủ). */
export const ogPage = (key: string) => (PAGES[key] ? `/og/${key}.jpg` : undefined);
export const ogBook = (slug: string) => `/og/sach/${slug}.jpg`;
export const ogPost = (id: string) => `/og/blog/${id}.jpg`;
/** Kèm ngày của lời nhắn mới nhất để mạng xã hội nhận ra ảnh đã đổi. */
export const ogDearMama = `/og/dear-mama.jpg?v=${dearMama[0].date}`;

/** Mọi ảnh cần tạo: đường dẫn trong /og/ (không có .jpg) và nội dung. */
export async function ogCards(): Promise<Record<string, Card>> {
  const m = dearMama[0] as { date: string; title: string; outro?: string; youtube?: string };
  const [books, posts] = await Promise.all([pagedBooks(), pagedPosts()]);
  return {
    ...PAGES,
    'dear-mama': {
      bg: '#f3dcd2', kicker: `Lời nhắn cho mẹ · ${+m.date.slice(8, 10)}/${+m.date.slice(5, 7)}`, title: m.outro ? `“${m.outro}”` : m.title, italic: true,
      sub: 'Mỗi ngày một lời nhắn,\ncó IPA để mẹ đọc theo.', youtube: m.youtube,
    },
    ...Object.fromEntries(books.map((b) => [`sach/${b.slug}`, { bg: '#f8eee6', kicker: 'Kho sách ngoại văn', title: b.title, sub: 'Kèm từ khóa có IPA\nvà cách đọc cùng con.', book: b.images[0] }])),
    ...Object.fromEntries(posts.map((p) => {
      const img = p.bia[0];
      // Ảnh trong Kho sách có nền kem nên trải kín nửa phải; ảnh khác thì đặt như một tấm bìa
      const hinh = !img ? {} : img.startsWith('/img/library/') ? { book: img } : { pics: [{ src: img, w: 480, x: 15, y: 145, r: 3 }] };
      return [`blog/${p.id}`, { bg: '#f6efe4', kicker: p.data.category, title: p.data.title, sub: p.data.author, ...hinh }];
    })),
  };
}

const font = async (family: string, weight: 400 | 500 | 600, style: 'normal' | 'italic' = 'normal') =>
  Promise.all((['latin', 'latin-ext', 'vietnamese'] as const).map(async (set) => ({
    // Mỗi bộ ký tự một tên riêng để satori tìm chữ có dấu ở bộ kế tiếp
    name: `${family}-${set}`, weight, style,
    data: await readFile(join(root, 'node_modules/@fontsource', family, 'files', `${family}-${set}-${weight}-${style}.woff`)),
  })));
let fonts: Promise<Awaited<ReturnType<typeof font>>> | undefined;
const loadFonts = () => (fonts ??= Promise.all([font('lora', 600), font('lora', 500, 'italic'), font('be-vietnam-pro', 400), font('be-vietnam-pro', 600)]).then((f) => f.flat()));
const family = (f: string) => ['latin', 'latin-ext', 'vietnamese'].map((s) => `${f}-${s}`).join(', ');

const el = (style: Record<string, unknown>, children?: unknown, type = 'div', props = {}) => ({ type, props: { ...props, style: { display: 'flex', ...style }, children } });

async function picture({ src, w, x, y, r = 0 }: Pic) {
  // Thu nhỏ còn gấp đôi cỡ hiện rồi mới xoay, để chữ trên bìa vẫn nét
  const { data, info } = await sharp(join(root, 'public', src)).resize({ width: w * 2, withoutEnlargement: true }).png().toBuffer({ resolveWithObject: true });
  const h = Math.round((w * info.height) / info.width);
  return el({ position: 'absolute', left: 650 + x, top: y, width: w, height: h, borderRadius: 8, transform: `rotate(${r}deg)`, boxShadow: '0 16px 32px rgba(58,36,48,.28)' }, undefined, 'img', { src: `data:image/png;base64,${data.toString('base64')}`, width: w, height: h });
}

/** Hình dọc của video YouTube. Không tải được thì bỏ qua, web vẫn build bình thường. */
async function youtubePoster(id: string) {
  try {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/oar2.jpg`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return undefined;
    const png = await sharp(Buffer.from(await res.arrayBuffer())).resize(584, 1040, { fit: 'cover' }).png().toBuffer();
    return el({ position: 'absolute', left: 745, top: 55, width: 292, height: 520, borderRadius: 20, boxShadow: '0 16px 32px rgba(58,36,48,.28)' }, undefined, 'img', { src: `data:image/png;base64,${png.toString('base64')}`, width: 292, height: 520 });
  } catch {
    return undefined;
  }
}

export async function renderOg(card: Card) {
  let bg = card.bg;
  let photo: Buffer | undefined;
  if (card.book) {
    // Ảnh sách đã có sẵn nền kem: lấy đúng màu mép ảnh làm nền để liền nhau
    const img = sharp(join(root, 'public', card.book)).resize(504, H, { fit: 'cover' }).removeAlpha();
    photo = await img.clone().png().toBuffer();
    const edge = await sharp(photo).extract({ left: 0, top: 0, width: 4, height: H }).resize(1, 1).raw().toBuffer();
    bg = `rgb(${edge[0]},${edge[1]},${edge[2]})`;
  }
  const pics = await Promise.all((card.pics ?? []).map(picture));
  const poster = card.youtube ? await youtubePoster(card.youtube) : undefined;
  const long = Math.max(...card.title.split('\n').map((l) => l.length));
  const size = card.title.includes('\n') ? (long > 12 ? 60 : 68) : long > 40 ? 46 : long > 24 ? 54 : 64;

  const svg = await satori(
    el({ position: 'relative', width: W, height: H, color: '#3a2430' }, [
      el({ position: 'absolute', left: 64, top: 0, width: 560, height: H, flexDirection: 'column', justifyContent: 'center' }, [
        ...(card.kicker ? [el({ fontFamily: family('be-vietnam-pro'), fontWeight: 600, fontSize: 24, color: '#8f4a57', marginBottom: 18 }, card.kicker)] : []),
        el({ fontFamily: family('lora'), fontWeight: card.italic ? 500 : 600, fontStyle: card.italic ? 'italic' : 'normal', fontSize: size, lineHeight: 1.14, whiteSpace: 'pre-wrap', textWrap: 'balance' }, card.title),
        el({ fontFamily: family('be-vietnam-pro'), fontWeight: 400, fontSize: 28, lineHeight: 1.45, color: '#5b4450', whiteSpace: 'pre-wrap', marginTop: 22 }, card.sub),
      ]),
      el({ position: 'absolute', left: 64, bottom: 44, fontFamily: family('lora'), fontWeight: 600, fontSize: 28 }, ['Mama Sound', el({ color: '#b5646d', marginLeft: 8 }, 'Corner')]),
      ...pics,
      ...(poster ? [poster] : []),
    ]) as Parameters<typeof satori>[0],
    { width: W, height: H, fonts: await loadFonts() },
  );
  return sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite([...(photo ? [{ input: photo, left: W - 504 - 23, top: 0 }] : []), { input: Buffer.from(svg) }])
    .jpeg({ quality: 84, progressive: true })
    .toBuffer();
}
