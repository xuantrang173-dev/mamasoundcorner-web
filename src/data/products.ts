export type Version = { name: string; price: number; note: string[]; img?: string /* ảnh bìa riêng trong giỏ, nếu khác ảnh đầu của sản phẩm */ };
export type Product = {
  slug: string; title: string; short: string; level: string; fit: string;
  inside: string[]; plan?: [string, string][]; steps: string[]; price?: number; oldPrice?: number; versions?: Version[]; unit?: string; images?: string[]; covers?: { src: string; t: string }[]; video?: { id: string; title: string }; sample?: { title: string; pages: number; dir: string }; color: string;
  sentences: [string, string, string][]; sentencesTitle?: string;
  /** 4 thông tin hiện ngay trên thẻ học liệu (cùng tên sản phẩm là 5). */
  facts?: { who: string; age: string; result: string; format: string };
};

/** Giá thấp nhất để hiện trên thẻ ("từ ..."). */
export const fromPrice = (p: Product) => p.versions?.length ? Math.min(...p.versions.map((v) => v.price)) : p.price;

export const PRODUCTS: Product[] = [
  { slug: 'lo-trinh-phat-am-30-ngay', facts: { who: 'Mẹ level 1, chưa biết IPA', age: 'Mẹ học trước, dùng cho con mọi tuổi', result: 'Đọc đúng 44 âm IPA chuẩn Mỹ, tự đọc được phiên âm', format: 'PDF + Daily Tracker; bản nâng cao có 44 video' }, video: { id: '8-M2r_l5JN8', title: 'Video mẫu trong bản Daily Tracker nâng cao' }, images: ['/img/sp/khoa-hoc-video.webp', '/img/sp/dt-mock-ngay.webp', '/img/sp/dt-mock-tuan.webp', '/img/sp/dt-1.webp', '/img/sp/dt-2.webp', '/img/sp/dt-p03.webp', '/img/sp/dt-p04.webp', '/img/sp/dt-p05.webp', '/img/sp/dt-p18.webp', '/img/sp/dt-p31.webp', '/img/sp/dt-p45.webp', '/img/sp/dt-p59.webp', '/img/sp/dt-p65.webp', '/img/sp/eb-1.webp', '/img/sp/eb-3.webp'], title: 'Khóa học phát âm 30 ngày', short: 'Daily Tracker 30 ngày, 400 câu mẹ dùng với bé, ebook 44 âm IPA chuẩn Mỹ. Bản nâng cao có 44 video và hỗ trợ qua Zalo.', level: 'Level 1',
    fit: 'Mẹ chưa biết IPA, muốn học phát âm đúng từ gốc nhưng sợ học rồi bỏ giữa chừng. Lộ trình chia nhỏ từng ngày, mỗi ngày làm một chút rồi tick lại.',
    inside: ['Daily Tracker 30 ngày Chinh phục phát âm tiếng Anh', 'Ebook Hướng dẫn phát âm tiếng Anh chuẩn Mỹ theo IPA: 44 âm, cụm phụ âm, quy luật trong câu, bài tập', '400 câu tiếng Anh thông dụng mẹ dùng với bé', '44 video hướng dẫn khẩu hình (bản nâng cao)'],
    plan: [['Tuần 1', '20 nguyên âm theo khẩu hình'], ['Tuần 2', 'Nguyên âm có R giọng Mỹ'], ['Tuần 3', 'Phụ âm phần 1'], ['Tuần 4', 'Phụ âm phần 2: phụ âm đuôi hay bị thiếu, phụ âm khó, đọc câu'], ['Ngày 29–30', 'Tổng kết 44 âm']],
    versions: [
      { name: 'Daily Tracker PDF', price: 125000, img: '/img/sp/dt-mock-ngay.webp', note: ['File PDF để mẹ tự học, gửi qua email', 'Bài luyện mỗi ngày trong 30 ngày, có từ vựng và IPA', '400 câu tiếng Anh thông dụng mẹ dùng với bé', 'Tặng kèm ebook hướng dẫn phát âm', 'Không kèm video hướng dẫn'] },
      { name: 'Daily Tracker nâng cao', price: 350000, note: ['44 video hướng dẫn phát âm 44 âm trong tiếng Anh, đi kèm từng ngày trong Tracker', 'Daily Tracker PDF 30 ngày, có từ vựng và IPA', '400 câu tiếng Anh thông dụng mẹ dùng với bé', 'Tặng kèm ebook hướng dẫn phát âm', 'Hỗ trợ, chăm sóc qua Zalo trong 30 ngày'] },
    ],
    steps: ['Đọc phần khẩu hình trong ebook và tập theo (5 phút).', 'Luyện từ vựng, ghi âm, nghe lại, luyện đến khi ổn hơn một chút (10 phút).', 'Thử tongue twister cho cơ miệng quen (5 phút).', 'Luyện mẫu câu dùng ngay với con (10 phút), rồi tick vào Tracker.'],
    color: '#c0727a', sentencesTitle: 'Ví dụ trong ebook',
    sentences: [
      ['bit, ship, trick', '/bɪt/ /ʃɪp/ /trɪk/', 'Nguyên âm ngắn /ɪ/: miệng mở nhẹ, âm ngắn, dứt khoát'],
      ['green, sweet, sheep', '/ɡriːn/ /swiːt/ /ʃiːp/', 'Nguyên âm dài /iː/: môi kéo ngang căng, kéo dài 1–2 giây'],
      ['black, family, back', '/blæk/ /ˈfæməli/ /bæk/', 'Âm /æ/: miệng mở rộng, hàm dưới hạ thấp'],
      ['girl, early, perfect', '/ɡɜːrl/ /ˈɜːrli/ /ˈpɜːrfɪkt/', 'Nguyên âm có R giọng Mỹ /ɜːr/'],
      ['plane, snake, station', '/pleɪn/ /sneɪk/ /ˈsteɪʃən/', 'Nguyên âm đôi /eɪ/: trượt từ /e/ sang /ɪ/'],
      ['pen, cup, happy', '/p/', 'Phụ âm bật hơi: hai môi khép, tích khí rồi phóng ra'],
      ['stop, speak, school', '/st/ /sp/ /sk/', 'Cụm phụ âm: không đọc thành "sơ-top", "sơ-pik"'],
      ['I want to go → I wanna go', '/aɪ ˈwɑːnə ɡoʊ/', 'Rút gọn khi nói nhanh: to /tuː/ thành /tə/'],
      ['sheep – ship, bed – bad', '/iː/–/ɪ/, /e/–/æ/', 'Cặp âm tối thiểu: đọc và phân biệt'],
    ] },
  { slug: 'little-feelings', facts: { who: 'Mẹ level 1–2', age: 'Bé 2–6 tuổi', result: 'Con gọi tên và nói ra 10 cảm xúc qua truyện', format: 'PDF / Bộ in sẵn' }, sample: { title: 'Benny the Little Bunny Loves Mama', pages: 9, dir: '/img/doc-thu/benny' }, covers: [{ src: '/img/bia/lf-benny-the-little-bunny-loves-mama.webp', t: "Benny the Little Bunny Loves Mama" }, { src: '/img/bia/lf-dodo-the-honest-dolphin.webp', t: "Dodo the Dolphin Tells the Truth" }, { src: '/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', t: "Kiki the Penguin Learns to Wait" }, { src: '/img/bia/lf-lulu-the-jealous-fox.webp', t: "Lulu the Jealous Fox" }, { src: '/img/bia/lf-milo-the-worried-turtle.webp', t: "Milo the Worried Turtle" }, { src: '/img/bia/lf-penny-the-proud-peacock.webp', t: "Penny the Proud Peacock" }, { src: '/img/bia/lf-the-angry-lion.webp', t: "The Angry Lion" }, { src: '/img/bia/lf-the-sad-elephant.webp', t: "The Sad Elephant" }, { src: '/img/bia/lf-the-scared-mouse.webp', t: "Mia the Scared Mouse" }, { src: '/img/bia/lf-the-shy-hog-pip.webp', t: "Pip the Shy Hedgehog" }], images: ['/img/sp/lf-set.webp', '/img/bia/lf-benny-the-little-bunny-loves-mama.webp', '/img/bia/lf-dodo-the-honest-dolphin.webp', '/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', '/img/bia/lf-lulu-the-jealous-fox.webp', '/img/bia/lf-milo-the-worried-turtle.webp', '/img/bia/lf-penny-the-proud-peacock.webp', '/img/bia/lf-the-angry-lion.webp', '/img/bia/lf-the-sad-elephant.webp', '/img/bia/lf-the-scared-mouse.webp', '/img/bia/lf-the-shy-hog-pip.webp', '/img/sp/lfg-1.webp'], title: 'Little Feelings (10 cuốn)', short: '10 truyện tranh ngắn về 10 cảm xúc của bé, với những nhân vật động vật đáng yêu. Có QR video hướng dẫn đọc đúng phát âm.', level: 'Level 1–2',
    fit: 'Con khoảng 2–6 tuổi, mẹ là người đọc chính. Giúp con nhận biết cảm xúc, tìm từ để nói ra và thấy mình được lắng nghe. Mẹ không cần giỏi tiếng Anh mới bắt đầu được.',
    inside: ['10 truyện: Benny the Little Bunny Loves Mama, Dodo the Dolphin Tells the Truth, Kiki the Penguin Learns to Wait, Lulu the Jealous Fox, Milo the Worried Turtle, Penny the Proud Peacock, The Angry Lion, The Sad Elephant, Mia the Scared Mouse, Pip the Shy Hedgehog', 'Mỗi cuốn 10–12 trang', 'QR sau mỗi cuốn: video hướng dẫn đọc và worksheet tô màu theo chủ đề truyện', "Mama's Guide: cách chọn truyện, mẫu câu giao tiếp và IPA", 'Tặng kèm ebook hướng dẫn phát âm'],
    versions: [
      { name: 'Bản PDF', price: 59000, note: ['10 cuốn dạng PDF, gửi qua email sau khi thanh toán', 'Đọc trên điện thoại, máy tính bảng hoặc tự in tại nhà'] },
      { name: 'Bộ in sẵn (DIY Print Kit)', price: 249000, note: ['120 trang in màu khổ A5, giấy Ford cứng 180gsm', 'Bấm lỗ sẵn, tặng lò xo rời để mẹ tự lắp', 'Freeship'] },
    ],
    steps: ['Nhìn tranh và gọi tên: "Look at the fox." "How does the fox feel?"', 'Đọc chậm, diễn cảm từng câu ngắn. Không cần giải thích mọi từ mới.', 'Kết nối với bé: con đã bao giờ thấy giống bạn ấy chưa?', 'Mỗi lần chỉ 5–10 phút. Có thể dừng ở trang bé thích.'],
    color: '#d39a3f',
    sentences: [['Look at the fox.', '/lʊk æt ðə fɑːks/', 'Nhìn bạn cáo kìa.'], ['How does the fox feel?', '/haʊ dʌz ðə fɑːks fiːl/', 'Bạn cáo thấy thế nào?'], ['Have you ever felt like this?', '/hæv juː ˈev.ər felt laɪk ðɪs/', 'Con đã bao giờ thấy như vậy chưa?']] },
  { slug: 'little-voice', facts: { who: 'Mẹ level 1–2', age: 'Bé 1–5 tuổi', result: 'Mẹ con đọc, nghe và hát 10 bài hát quen thuộc', format: 'PDF / Bộ in sẵn, có QR nghe nhạc' }, sample: { title: 'The Itsy Bitsy Spider', pages: 14, dir: '/img/doc-thu/itsy' }, covers: [{ src: '/img/bia/lv-twinkle-twinkle-little-star.webp', t: "Twinkle Twinkle Little Star" }, { src: '/img/bia/lv-baa-baa-blacksheep.webp', t: "Baa Baa Black Sheep" }, { src: '/img/bia/lv-baby-shark.webp', t: "Baby Shark" }, { src: '/img/bia/lv-if-you_re-happy.webp', t: "If You're Happy" }, { src: '/img/bia/lv-itsy-pitsy-spider.webp', t: "Itsy Bitsy Spider" }, { src: '/img/bia/lv-old-macdonald.webp', t: "Old MacDonald" }, { src: '/img/bia/lv-one-little-finger.webp', t: "One Little Finger" }, { src: '/img/bia/lv-wheels-on-the-bus.webp', t: "The Wheels on the Bus" }, { src: '/img/bia/lv-finger-family.webp', t: "Finger Family" }, { src: '/img/bia/lv-walking-walking.webp', t: "Walking Walking" }], images: ['/img/sp/lv-set.webp', '/img/bia/lv-twinkle-twinkle-little-star.webp', '/img/bia/lv-baa-baa-blacksheep.webp', '/img/bia/lv-baby-shark.webp', '/img/bia/lv-if-you_re-happy.webp', '/img/bia/lv-itsy-pitsy-spider.webp', '/img/bia/lv-old-macdonald.webp', '/img/bia/lv-one-little-finger.webp', '/img/bia/lv-wheels-on-the-bus.webp', '/img/bia/lv-finger-family.webp', '/img/bia/lv-walking-walking.webp', '/img/sp/lvg-1.webp'], title: 'Little Voice (10 cuốn)', short: '10 cuốn truyện tranh minh họa riêng cho 10 bài hát tiếng Anh quen thuộc. Quét QR để nghe bài hát khi đọc.', level: 'Level 1–2',
    fit: 'Con còn nhỏ, thích nghe nhạc. Thay vì chỉ nghe, bé khám phá bài hát qua tranh, câu chuyện và hoạt động. Mẹ bắt đầu từ những câu ngắn, từ quen thuộc.',
    inside: ['10 bài: Twinkle Twinkle Little Star, Baa Baa Black Sheep, Baby Shark, If You\'re Happy, Itsy Bitsy Spider, Old MacDonald, One Little Finger, The Wheels on the Bus, Finger Family, Walking Walking', 'QR nghe bài hát tương ứng', 'Mẫu câu Mama says có IPA và nghĩa, kèm hoạt động Let\'s try cho mẹ và bé', "Mama's Guide: cách chọn sách, mẫu câu giao tiếp và IPA", 'Tặng kèm ebook hướng dẫn phát âm'],
    versions: [
      { name: 'Bản PDF', price: 129000, note: ['Trọn bộ 10 cuốn PDF, gửi qua email', 'Tải về, tự in khi cần, dùng trọn đời'] },
      { name: 'Bộ in sẵn (DIY Print Kit)', price: 349000, note: ['188 trang in màu khổ A5', 'Bấm lỗ sẵn, tặng lò xo rời để mẹ tự lắp', 'Tự chọn, sắp xếp theo chủ đề bé đang học', 'Freeship'] },
    ],
    steps: ['Scan & Listen: quét QR, cùng bé nghe bài hát và xem tranh. Chưa cần bắt bé hát.', 'Read & Point: mở từng trang, đọc câu theo IPA, chỉ vào tranh cho bé tìm.', 'Sing Together: mở lại bài hát và hát cùng bé.', 'Làm worksheet cùng bé.'],
    color: '#5f7fa8', sentencesTitle: "Mẫu câu Mama says trong cuốn The Itsy Bitsy Spider",
    sentences: [["Let's count the legs!", '/lets kaʊnt ðə legz/', 'Mình cùng đếm chân nhện nào!'], ['How many legs?', '/haʊ ˈmeni legz/', 'Có bao nhiêu chân?'], ['Hands up!', '/hændz ʌp/', 'Giơ tay lên cao!'], ['Climb down!', '/klaɪm daʊn/', 'Leo xuống nào!'], ['Is it sunny or rainy?', '/ɪz ɪt ˈsʌni ɔːr ˈreɪni/', 'Trời nắng hay trời mưa?']] },
  { slug: 'worksheet-84-trang', facts: { who: 'Mẹ level 1', age: 'Bé 2–6 tuổi', result: 'Mẹ nói tiếng Anh với con ngay trong lúc tô màu', format: 'PDF 84 trang, in tại nhà' }, images: ['/img/sp/ws-1.webp', '/img/ws/03.webp', '/img/ws/04.webp', '/img/ws/23.webp', '/img/ws/24.webp', '/img/ws/43.webp', '/img/ws/44.webp', '/img/ws/63.webp', '/img/ws/64.webp'], title: 'Worksheet tô màu', short: '84 trang tô màu theo 4 chủ đề Animals, Fruits, Food, Farm animals. Mỗi trang tô màu đi kèm một trang Mama guideline có mẫu câu cho mẹ.', level: 'Level 1',
    fit: 'Con 2–6 tuổi thích tô màu. Mẹ muốn có sẵn câu tiếng Anh để nói với con trong lúc tô, tạo môi trường tiếng Anh tự nhiên.',
    inside: ['84 trang PDF, tải về không giới hạn số lần', '4 chủ đề: Animals, Fruits, Food, Farm animals', 'Từ vựng tiếng Anh có IPA trên mỗi trang', 'Mama guideline: 10 câu mẫu cho mỗi con vật, có IPA và nghĩa', 'Ô tick để mẹ đánh dấu câu đã nói được'],
    price: 30000,
    steps: ['In 1 trang, mẹ con cùng ngồi tô.', 'Mẹ đọc từ khóa có IPA và chỉ vào hình.', 'Dùng câu trong Mama guideline, tick câu mẹ đã nói được.', 'Khen con: "Good job, baby!"'],
    color: '#6f9a55',
    sentences: [['What is this, sweetie?', '/wɒt ɪz ðɪs, ˈswiː.ti/', 'Đây là gì con nhỉ?'], ['Color the dog brown!', '/ˈkʌl.ər ðə dɒɡ braʊn/', 'Tô con chó màu nâu đi!'], ['Can you say woof woof?', '/kæn juː seɪ wʊf wʊf/', 'Con nói gâu gâu được không?']] },
  { slug: 'combo-dong-hanh-thang-12', facts: { who: 'Mẹ level 1, chưa biết IPA', age: 'Bé 1–6 tuổi', result: 'Mẹ học phát âm, có sẵn truyện và worksheet dùng cùng con', format: 'PDF trọn bộ + lộ trình 30 ngày' }, images: ['/img/sp/combo-cover.webp', '/img/bia/lf-benny-the-little-bunny-loves-mama.webp', '/img/bia/lf-dodo-the-honest-dolphin.webp', '/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', '/img/bia/lf-lulu-the-jealous-fox.webp', '/img/bia/lf-milo-the-worried-turtle.webp', '/img/bia/lf-penny-the-proud-peacock.webp', '/img/bia/lf-the-angry-lion.webp', '/img/bia/lf-the-sad-elephant.webp', '/img/bia/lf-the-scared-mouse.webp', '/img/bia/lf-the-shy-hog-pip.webp', '/img/bia/lv-twinkle-twinkle-little-star.webp', '/img/bia/lv-baa-baa-blacksheep.webp', '/img/bia/lv-baby-shark.webp', '/img/bia/lv-if-you_re-happy.webp', '/img/bia/lv-itsy-pitsy-spider.webp', '/img/bia/lv-old-macdonald.webp', '/img/bia/lv-one-little-finger.webp', '/img/bia/lv-wheels-on-the-bus.webp', '/img/bia/lv-finger-family.webp', '/img/bia/lv-walking-walking.webp', '/img/sp/dt-mock-ngay.webp', '/img/sp/lf-benny-1.webp', '/img/sp/lf-benny-3.webp', '/img/sp/lf-lulu-1.webp', '/img/sp/lfg-1.webp', '/img/sp/lv-twinkle-1.webp', '/img/sp/lv-twinkle-2.webp', '/img/sp/lv-shark-1.webp', '/img/sp/lvg-1.webp', '/img/sp/ws-1.webp', '/img/sp/ws-3.webp', '/img/sp/eb-1.webp'], title: 'Trọn bộ Mẹ đồng hành', short: 'Khóa học phát âm và toàn bộ tài liệu thực hành trong một gói. Ưu đãi đến hết 31/12.', level: 'Level 1',
    fit: 'Mẹ muốn vừa học phát âm vừa có sẵn truyện và worksheet để dùng cùng con.',
    inside: ['Khóa học phát âm 30 ngày', '10 cuốn Little Feelings', '10 cuốn Little Voice', 'Worksheet 84 trang', 'Ebook hướng dẫn phát âm'],
    steps: ['Mẹ học phát âm mỗi ngày theo lộ trình.', 'Tối đọc 1 cuốn truyện hoặc hát 1 bài cùng con.', 'Cuối tuần tô 1 trang worksheet.'], price: 325000, oldPrice: 640000, color: '#8a5a3c',
    sentences: [['How do you feel?', '/haʊ duː juː fiːl/', 'Con thấy thế nào?']] },
];

// Mã giỏ hàng của các bản học liệu đã nằm trong Trọn bộ Mẹ đồng hành (bản in sẵn không thuộc trọn bộ).
// Loại sản phẩm hiện trong giỏ hàng
export const KIND: Record<string, string> = {
  'lo-trinh-phat-am-30-ngay': 'Khóa học phát âm',
  'little-feelings': 'Sách truyện cảm xúc',
  'little-voice': 'Sách truyện bài hát',
  'worksheet-84-trang': 'Worksheet tô màu',
  'combo-dong-hanh-thang-12': 'Trọn bộ ưu đãi',
};
export const kindOf = (slug: string) => KIND[slug] ?? 'Tài liệu cho mẹ';
// Tên, loại và ảnh bìa mới nhất cho từng món trong giỏ, để giỏ cũ lưu trong máy mẹ cũng hiện đúng
export const cartCatalog = () => {
  const m: Record<string, { t: string; sub: string; img?: string }> = {};
  for (const p of PRODUCTS) {
    if (p.versions) p.versions.forEach((v, i) => (m[`${p.slug}-${i}`] = { t: `${p.title} · ${v.name}`, sub: kindOf(p.slug), img: v.img ?? p.images?.[0] }));
    else m[p.slug] = { t: p.title, sub: kindOf(p.slug), img: p.images?.[0] };
  }
  return m;
};

export const BUNDLE = { k: 'combo-dong-hanh-thang-12', items: ['lo-trinh-phat-am-30-ngay-0', 'lo-trinh-phat-am-30-ngay-1', 'little-feelings-0', 'little-voice-0', 'worksheet-84-trang'] };

export const FREE = [
  { slug: 'qua', title: 'Quà dùng thử', short: 'Ngày 1–3 của lộ trình phát âm, 1 trang worksheet và 1 cuốn Little Feelings mẫu.', cta: 'Nhận quà' },
  { slug: 'ebook-phat-am', title: 'Ebook hướng dẫn phát âm', short: '44 âm tiếng Anh chuẩn Mỹ theo IPA, hướng dẫn khẩu hình từng âm, cụm phụ âm, quy luật nối âm và bài tập.', cta: 'Nhận ebook' },
];

export const LEVELS = [
  { n: 1, title: 'Mẹ chưa nắm cách phát âm tiếng Anh theo phiên âm', desc: 'Mẹ bắt đầu từ gốc: học cách đọc phiên âm và phát âm đúng.',
    guide: 'Mẹ đi theo lộ trình 30 ngày, có video 44 âm IPA và khẩu hình, mỗi ngày một chút. Song song, mẹ đọc cho con bộ truyện có sẵn IPA phần mẹ đọc, và tô màu cùng con theo worksheet có Mama guideline.',
    learn: 'Mẹ học cách đọc phiên âm IPA và phát âm đúng 44 âm tiếng Anh chuẩn Mỹ theo lộ trình 30 ngày. Mỗi ngày một bài ngắn, có video khẩu hình và Daily Tracker để mẹ theo dõi tiến độ.',
    practice: 'Âm nào học xong, mẹ dùng ngay khi đọc truyện Little Feelings, Little Voice cho con, vì phần mẹ đọc đều có sẵn IPA. Lúc tô màu cùng con, mẹ nói tiếng Anh theo mẫu câu có sẵn trong worksheet.',
    result: 'Sau 30 ngày, mẹ tự đọc được phiên âm của từ mới, phát âm rõ ràng và tự tin đọc to cho con nghe mỗi ngày.',
    go: { learn: [['Lộ trình phát âm 30 ngày', '/goc-hoc/lo-trinh-phat-am-30-ngay']], practice: [['Little Feelings', '/goc-hoc/little-feelings'], ['Little Voice', '/goc-hoc/little-voice'], ['Worksheet tô màu', '/goc-hoc/worksheet-84-trang']] },
    products: ['combo-dong-hanh-thang-12', 'lo-trinh-phat-am-30-ngay', 'little-feelings', 'little-voice', 'worksheet-84-trang'], library: false },
  { n: 2, title: 'Mẹ biết cách phát âm nhưng chưa tự tin', desc: 'Mẹ không cần học lại IPA từ đầu, chỉ cần luyện thường xuyên để tự tin hơn.',
    guide: "Mẹ đọc cho con những cuốn có sẵn IPA để ôn lại mỗi ngày: bộ truyện Little Feelings, Little Voice, và sách trong Mama's Library có kèm từ khóa IPA.",
    learn: 'Mẹ không cần học lại IPA từ đầu. Mẹ ôn lại những âm hay nhầm và luyện nói các mẫu câu dùng hằng ngày với con.',
    practice: "Mẹ đọc cho con những cuốn có sẵn IPA phần mẹ đọc: bộ truyện Little Feelings, Little Voice và sách trong Mama's Library kèm từ khóa có IPA. Mỗi lần đọc cùng con là một lần mẹ luyện phát âm.",
    result: 'Mẹ đọc trôi chảy, không còn ngập ngừng trước từ mới, tự tin đọc sách ngoại văn cùng con mà không cần nhờ phiên âm, và chủ động nói tiếng Anh với con trong sinh hoạt hằng ngày.',
    go: { learn: [['Khóa học phát âm', '/goc-hoc/lo-trinh-phat-am-30-ngay']], practice: [['Little Feelings', '/goc-hoc/little-feelings'], ['Little Voice', '/goc-hoc/little-voice'], ['Kho sách ngoại văn', '/library']] },
    products: ['little-feelings', 'little-voice'], library: true, },
  { n: 3, title: 'Mẹ có thể sử dụng tiếng Anh tự tin nhưng chưa biết cách đồng hành', desc: 'Mẹ đọc tốt, nhưng chưa biết đọc cùng con thế nào để con thích và tiến bộ.',
    guide: "Mẹ chọn sách ngoại văn trong Mama's Library theo tuổi và trình độ của con, hoặc nhờ tụi mình chọn giúp. Cuốn nào cũng có sẵn hướng dẫn: cách đọc theo tuổi, câu hỏi mẹ hỏi con, phần con đọc mẹ chỉnh.",
    learn: 'Mẹ học cách đọc cùng con: chọn sách đúng trình độ, đặt câu hỏi gợi mở, để con đọc và mẹ lắng nghe, chỉnh nhẹ nhàng.',
    practice: "Mỗi cuốn trong Mama's Library có sẵn hướng dẫn: cách đọc theo tuổi, câu hỏi mẹ hỏi con và hoạt động sau khi đọc. Mẹ chỉ cần làm theo, mỗi tuần thêm vài cuốn mới. Khi con còn nhỏ, mẹ có thêm truyện Little Feelings, bài hát Little Voice và worksheet tô màu ở Tài liệu thực hành.",
    result: 'Con thích giờ đọc sách, hiểu và kể lại được câu chuyện, vốn tiếng Anh của con tăng dần theo từng cuốn.',
    go: { learn: [['Chọn sách theo trình độ của con', '/library/chon-sach-theo-level']], practice: [['Kho sách ngoại văn', '/library'], ['Tài liệu thực hành', '/luyen-tap']] },
    products: [], library: true, },
];
