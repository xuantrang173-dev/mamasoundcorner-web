/**
 * Mama's Library. Mỗi mục là một đầu sách (SKU).
 * Sau này dữ liệu này lấy từ Sanity; cấu trúc giữ nguyên để trang web không phải đổi.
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
  status: 'cho-viet' | 'cho-duyet' | 'dang-ban';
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

export const BOOKS: Book[] = [
  {
    sku: 'ML-0001', slug: 'happy-birthday-to-me', title: 'Happy Birthday To Me', series: 'Disney Babies · Playtime Friends',
    status: 'cho-duyet', sample: true, qty: 1, price: 30000, condition: 'tot', conditionNote: 'Không rách, không vết bút, đủ trang.',
    images: [1, 2, 3, 4, 5].map((i) => `/img/library/ML-0001/${i}.webp`),
    ages: ['0–2', '3–5'], kidLevels: ['Làm quen', 'Starters'], type: 'Bìa cứng', topics: ['Sinh nhật', 'Chia sẻ', 'Tình bạn'],
    about: [
      ['Bộ sách', 'Disney Playtime Friends (20 cuốn)'],
      ['Tác giả', 'Marilyn L. Bollinger'],
      ['Minh họa', 'Alvin S. White Studio'],
      ['Nhà phát hành', 'Disney Books by Mail (Mỹ)'],
      ['Năm', 'Đầu thập niên 1990'],
      ['Định dạng', 'Sách bìa cứng, có quai xách, khổ nhỏ vừa tay bé'],
    ],
    aboutText: 'Playtime Friends là bộ 20 cuốn Disney phát hành qua đường thư cho các gia đình Mỹ đầu thập niên 1990, với các nhân vật Disney Babies: Mickey, Minnie, Donald, Daisy thời còn bé. Mỗi cuốn kể một tình huống quen thuộc của trẻ nhỏ như đi khám răng, có em bé, đi học, và cuối sách luôn có trang Parenting Matters viết riêng cho ba mẹ. Bộ sách không còn phát hành mới, nay chủ yếu tìm được ở dạng sách cũ.',
    hook: 'Một cuốn sách bé tự xách đi như chiếc túi nhỏ, kể chuyện bữa tiệc sinh nhật và bài học đầu tiên về chia sẻ.',
    story: 'Hôm nay là sinh nhật Baby Daisy. Bạn bè đến chơi, có bánh, có bóng bay, có quà. Nhưng Daisy mải làm nhân vật chính đến mức quên mất các bạn. Khi các bạn không muốn chơi nữa, Daisy hiểu ra điều gì đó, và bữa tiệc rẽ sang một hướng ấm áp hơn.',
    gives: ['Biết một bữa tiệc sinh nhật có gì: bánh, nến, quà, bóng bay, lời chúc.', 'Học nói "Thank you" khi nhận quà.', 'Hiểu rằng niềm vui to hơn khi mình chia sẻ với bạn.', 'Cuối sách có trang Parenting Matters gợi ý cho ba mẹ cách nói chuyện với con về tiệc sinh nhật.'],
    keywords: [
      ['birthday', '/ˈbɝːθ.deɪ/', 'sinh nhật'], ['party', '/ˈpɑːr.t̬i/', 'bữa tiệc'], ['cake', '/keɪk/', 'bánh kem'],
      ['balloon', '/bəˈluːn/', 'bóng bay'], ['present', '/ˈprez.ənt/', 'món quà'], ['friend', '/frend/', 'bạn'], ['share', '/ʃer/', 'chia sẻ'],
    ],
    sound: 'Âm /θ/ trong "birthday" và "thank you": đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ, không đọc thành "t" hay "ph".',
    questions: [
      ["Whose birthday is it?", '/huːz ˈbɝːθ.deɪ ɪz ɪt/', 'Sinh nhật của ai nhỉ?'],
      ['How many candles can you see?', '/haʊ ˈmen.i ˈkæn.dəlz kæn juː siː/', 'Con thấy mấy cây nến?'],
      ['How does Daisy feel now?', '/haʊ dʌz ˈdeɪ.zi fiːl naʊ/', 'Bây giờ Daisy thấy thế nào?'],
      ['What would you share with your friends?', '/wʌt wʊd juː ʃer wɪð jʊr frendz/', 'Con sẽ chia sẻ gì với bạn?'],
    ],
    byAge: [
      { age: '0–2 tuổi', how: 'Để bé cầm quai tự xách sách. Mẹ chỉ tranh và gọi tên từng thứ: cake, balloon, present. Chưa cần đọc hết chữ.' },
      { age: '3–5 tuổi', how: 'Đọc trọn câu chuyện. Dừng ở trang các bạn bỏ đi, hỏi con vì sao các bạn buồn. Cuối truyện cùng con nói "Happy birthday!" và "Thank you!".' },
    ],
    activities: [
      'Tổ chức "sinh nhật" cho gấu bông: con cắm nến giả, cả nhà hát Happy Birthday.',
      'Trước khi đi dự sinh nhật bạn, cho con tự chọn quà và cùng mẹ gói quà.',
      'Tập câu "Thank you for the present!" bằng cách đưa nhau quà tưởng tượng.',
    ],
  },
];

export const visibleBooks = (includeDraft = true) => BOOKS.filter((b) => b.status === 'dang-ban' || (includeDraft && b.status === 'cho-duyet'));
