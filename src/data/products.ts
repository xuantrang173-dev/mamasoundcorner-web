export type Product = {
  slug: string; title: string; short: string; level: string; fit: string;
  inside: string[]; steps: string[]; price?: number; oldPrice?: number; color: string;
  sentences: [string, string, string][];
};

const S: [string, string, string][] = [
  ["Let's read together.", '/lɛts riːd təˈɡɛðər/', 'Mình cùng đọc nhé.'],
  ['How do you feel?', '/haʊ duː juː fiːl/', 'Con thấy thế nào?'],
  ['What can you see?', '/wʌt kæn juː siː/', 'Con nhìn thấy gì?'],
];

export const PRODUCTS: Product[] = [
  { slug: 'lo-trinh-phat-am-30-ngay', title: 'Lộ trình phát âm 30 ngày', short: 'Video 44 âm IPA, khẩu hình, Daily Tracker 30 ngày.', level: 'Level 1',
    fit: 'Mẹ chưa biết IPA, muốn học cách đọc phiên âm và phát âm đúng từ gốc.',
    inside: ['Video hướng dẫn 44 âm IPA', 'Video khẩu hình từng âm', 'Daily Tracker 30 ngày', 'Tuần 1: 20 nguyên âm. Tuần 2: nguyên âm có R giọng Mỹ. Tuần 3: phụ âm khó /θ/ /ð/ /v/ /r/ /l/. Tuần 4: cụm phụ âm, nối âm, rút gọn, nhấn nhá. Ngày 29–30: ôn 44 âm'],
    steps: ['Mỗi ngày xem 1 video ngắn, tập theo khẩu hình 10–15 phút.', 'Đánh dấu Daily Tracker để giữ nhịp.', 'Dùng ngay âm vừa học trong câu nói với con.'], color: '#c0727a', sentences: S },
  { slug: 'little-feelings', title: 'Little Feelings (10 cuốn)', short: 'Truyện cảm xúc, mẹ đọc cho con, có IPA phần mẹ đọc.', level: 'Level 1–2',
    fit: 'Con dưới 6 tuổi, mẹ là người đọc chính. Giúp con gọi tên cảm xúc bằng tiếng Anh.',
    inside: ['10 cuốn truyện về 10 cảm xúc', 'IPA cho phần mẹ đọc', 'Câu hỏi gợi ý mẹ hỏi con cuối mỗi cuốn'],
    steps: ['Đọc chậm, chỉ tay theo chữ.', 'Dừng lại hỏi con về khuôn mặt nhân vật.', 'Cuối truyện hỏi con hôm nay con thấy thế nào.'], color: '#d39a3f', sentences: S },
  { slug: 'little-voice', title: 'Little Voice (10 cuốn)', short: 'Minh họa 10 bài hát tiếng Anh quen thuộc để mẹ con cùng hát.', level: 'Level 1–2',
    fit: 'Con dưới 6 tuổi thích hát. Mẹ muốn có lời bài hát kèm tranh và IPA để hát cùng con.',
    inside: ['10 cuốn minh họa 10 bài hát quen thuộc', 'Lời bài hát có IPA', 'Gợi ý động tác cho từng bài'],
    steps: ['Mở bài hát, mẹ con cùng xem tranh.', 'Hát chậm theo lời có IPA.', 'Làm động tác, để con hát phần lặp lại.'], color: '#5f7fa8', sentences: S },
  { slug: 'worksheet-84-trang', title: 'Worksheet 84 trang', short: 'Tô màu kèm Mama guideline: mẹ nói gì, hỏi con gì.', level: 'Level 1',
    fit: 'Con dưới 6 tuổi thích tô màu. Mẹ muốn có sẵn câu để nói với con trong lúc tô.',
    inside: ['84 trang tô màu', 'Mama guideline cho từng trang', 'Câu mẹ nói với con có IPA'],
    steps: ['In 1 trang, mẹ con cùng ngồi tô.', 'Mẹ dùng câu gợi ý trong guideline.', 'Khen con và gọi tên màu, đồ vật bằng tiếng Anh.'], color: '#6f9a55', sentences: S },
  { slug: 'chinh-phat-am-1-1', title: 'Chỉnh phát âm 1-1', short: 'Đồng hành sửa phát âm riêng cho mẹ.', level: 'Level 1',
    fit: 'Mẹ muốn được nghe và chỉnh phát âm trực tiếp, theo tốc độ của mình.',
    inside: ['Buổi chỉnh phát âm riêng', 'Nhận xét cụ thể từng âm', 'Bài tập về nhà'],
    steps: ['Mẹ gửi đoạn ghi âm đọc sách.', 'Mama chỉ ra âm cần chỉnh và cách sửa.', 'Mẹ tập lại và gửi bản mới.'], color: '#9b5c74', sentences: S },
  { slug: 'combo-dong-hanh-thang-12', title: 'Combo Đồng hành tháng 12', short: 'Phát âm + 20 cuốn truyện + worksheet. Ưu đãi đến hết 31/12.', level: 'Level 1–2',
    fit: 'Mẹ muốn vừa học phát âm vừa có sẵn truyện và worksheet để dùng cùng con.',
    inside: ['Lộ trình phát âm 30 ngày', '10 cuốn Little Feelings', '10 cuốn Little Voice', 'Worksheet 84 trang'],
    steps: ['Mẹ học phát âm mỗi ngày theo lộ trình.', 'Tối đọc 1 cuốn truyện hoặc hát 1 bài cùng con.', 'Cuối tuần tô 1 trang worksheet.'], price: 325000, oldPrice: 640000, color: '#8a5a3c', sentences: S },
];

export const FREE = [
  { slug: 'qua', title: 'Quà dùng thử', short: 'Ngày 1–3 của lộ trình phát âm, 1 trang worksheet và 1 cuốn Little Feelings mẫu.', cta: 'Nhận quà' },
  { slug: 'ebook-phat-am', title: 'Ebook hướng dẫn phát âm', short: 'Bảng 44 âm IPA, cách đặt khẩu hình và ví dụ cho từng âm.', cta: 'Nhận ebook' },
];

export const LEVELS = [
  { n: 1, title: 'Mẹ chưa biết IPA', desc: 'Mẹ muốn bắt đầu từ gốc: học cách đọc phiên âm và phát âm đúng trước.',
    guide: 'Đi theo lộ trình 30 ngày với video 44 âm IPA và khẩu hình. Song song, đọc cho con bộ truyện có IPA phần mẹ đọc và tô màu cùng con theo worksheet có Mama guideline.',
    products: ['lo-trinh-phat-am-30-ngay', 'little-feelings', 'little-voice', 'worksheet-84-trang'], library: false },
  { n: 2, title: 'Mẹ biết IPA nhưng lâu không dùng', desc: 'Mẹ không cần học lại IPA từ đầu, chỉ cần dùng lại thường xuyên.',
    guide: "Đọc sách có IPA sẵn để dùng lại hằng ngày: bộ truyện Little Feelings, Little Voice, và sách trong Mama's Library kèm từ khóa có IPA.",
    products: ['little-feelings', 'little-voice'], library: true },
  { n: 3, title: 'Mẹ ổn tiếng Anh, chưa biết cách đồng hành', desc: 'Mẹ đọc tốt, nhưng chưa biết đọc cùng con thế nào cho con thích và tiến bộ.',
    guide: "Chọn sách ngoại văn trong Mama's Library theo tuổi và trình độ của con. Mỗi cuốn có sẵn bộ hướng dẫn: cách đọc theo tuổi, câu hỏi mẹ hỏi con, phần con đọc mẹ chỉnh.",
    products: [], library: true },
];
