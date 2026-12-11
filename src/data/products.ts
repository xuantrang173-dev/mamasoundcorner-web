export type Version = { name: string; price: number; note: string[] };
export type Product = {
  slug: string; title: string; short: string; level: string; fit: string;
  inside: string[]; steps: string[]; price?: number; oldPrice?: number; versions?: Version[]; unit?: string; images?: string[]; covers?: { src: string; t: string }[]; video?: { id: string; title: string }; sample?: { title: string; pages: number; dir: string }; pairs?: { topic: string; color: string; guide: string }[]; color: string;
  sentences: [string, string, string][]; sentencesTitle?: string;
};

/** Giá thấp nhất để hiện trên thẻ ("từ ..."). */
export const fromPrice = (p: Product) => p.versions?.length ? Math.min(...p.versions.map((v) => v.price)) : p.price;

export const PRODUCTS: Product[] = [
  { slug: 'lo-trinh-phat-am-30-ngay', video: { id: '8-M2r_l5JN8', title: 'Video mẫu trong bản Daily Tracker nâng cao (350k)' }, images: ['/img/sp/dt-1.webp', '/img/sp/dt-2.webp', '/img/sp/eb-1.webp', '/img/sp/eb-3.webp'], title: 'Lộ trình tự học phát âm 30 ngày', short: 'Daily Tracker 30 ngày, 400 câu mẹ dùng với bé, ebook 44 âm IPA chuẩn Mỹ. Bản nâng cao có 44 video và hỗ trợ qua Zalo.', level: 'Level 1',
    fit: 'Mẹ chưa biết IPA, muốn học phát âm đúng từ gốc nhưng sợ học rồi bỏ giữa chừng. Lộ trình chia nhỏ từng ngày, mỗi ngày làm một chút rồi tick lại.',
    inside: ['Daily Tracker 30 ngày Chinh phục phát âm tiếng Anh', 'Ebook Hướng dẫn phát âm tiếng Anh chuẩn Mỹ theo IPA: 44 âm, cụm phụ âm, quy luật trong câu, bài tập', '400 câu tiếng Anh thông dụng mẹ dùng với bé', '44 video hướng dẫn khẩu hình (bản nâng cao)', 'Tuần 1: 20 nguyên âm theo khẩu hình. Tuần 2: nguyên âm có R giọng Mỹ. Tuần 3: phụ âm khó /θ/ /ð/ /f/ /v/ /r/ /l/. Tuần 4: cụm phụ âm, nối âm, rút gọn, nhấn nhá. Ngày 29–30: tổng kết 44 âm'],
    versions: [
      { name: 'Daily Tracker', price: 125000, note: ['Daily Tracker gồm từ vựng luyện tập', '400 câu tiếng Anh thông dụng mẹ dùng với bé hằng ngày', 'Tặng kèm ebook hướng dẫn phát âm', 'Lộ trình 30 ngày khoa học, dễ thực hành'] },
      { name: 'Daily Tracker nâng cao', price: 350000, note: ['Daily Tracker đầy đủ', 'Tặng kèm ebook hướng dẫn phát âm', '44 video hướng dẫn chi tiết cách phát âm từng âm', 'Hỗ trợ, chăm sóc qua Zalo trong 30 ngày'] },
    ],
    steps: ['Đọc phần khẩu hình trong ebook và tập theo (5 phút).', 'Luyện từ vựng, ghi âm, nghe lại, luyện đến khi ổn hơn một chút (10 phút).', 'Thử tongue twister cho cơ miệng quen (5 phút).', 'Luyện mẫu câu dùng ngay với con (10 phút), rồi tick vào Tracker.'],
    color: '#c0727a', sentencesTitle: 'Ví dụ trong ebook',
    sentences: [['sit, hit, big', '/ɪ/', 'Âm i ngắn, miệng mở nhẹ, dứt khoát'], ['bit, ship, trick', '/bɪt/ /ʃɪp/ /trɪk/', 'Từ có phiên âm để tập'], ['Hands up.', '/hændz ʌp/', 'Giơ tay lên nào']] },
  { slug: 'little-feelings', sample: { title: 'Benny the Little Bunny Loves Mama', pages: 9, dir: '/img/doc-thu/benny' }, covers: [{ src: '/img/bia/lf-benny-the-little-bunny-loves-mama.webp', t: "Benny the Little Bunny Loves Mama" }, { src: '/img/bia/lf-dodo-the-honest-dolphin.webp', t: "Dodo the Dolphin Tells the Truth" }, { src: '/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', t: "Kiki the Penguin Learns to Wait" }, { src: '/img/bia/lf-lulu-the-jealous-fox.webp', t: "Lulu the Jealous Fox" }, { src: '/img/bia/lf-milo-the-worried-turtle.webp', t: "Milo the Worried Turtle" }, { src: '/img/bia/lf-penny-the-proud-peacock.webp', t: "Penny the Proud Peacock" }, { src: '/img/bia/lf-the-angry-lion.webp', t: "The Angry Lion" }, { src: '/img/bia/lf-the-sad-elephant.webp', t: "The Sad Elephant" }, { src: '/img/bia/lf-the-scared-mouse.webp', t: "Mia the Scared Mouse" }, { src: '/img/bia/lf-the-shy-hog-pip.webp', t: "Pip the Shy Hedgehog" }], images: ['/img/bia/lf-benny-the-little-bunny-loves-mama.webp', '/img/bia/lf-dodo-the-honest-dolphin.webp', '/img/bia/lf-kiki-the-penguin-learns-to-wait.webp', '/img/bia/lf-lulu-the-jealous-fox.webp', '/img/bia/lf-milo-the-worried-turtle.webp', '/img/bia/lf-penny-the-proud-peacock.webp', '/img/bia/lf-the-angry-lion.webp', '/img/bia/lf-the-sad-elephant.webp', '/img/bia/lf-the-scared-mouse.webp', '/img/bia/lf-the-shy-hog-pip.webp', '/img/sp/lfg-1.webp'], title: 'Little Feelings (10 cuốn)', short: '10 truyện tranh ngắn về 10 cảm xúc của bé, với những nhân vật động vật đáng yêu. Có QR video hướng dẫn đọc đúng phát âm.', level: 'Level 1–2',
    fit: 'Con khoảng 2–6 tuổi, mẹ là người đọc chính. Giúp con nhận biết cảm xúc, tìm từ để nói ra và thấy mình được lắng nghe. Mẹ không cần giỏi tiếng Anh mới bắt đầu được.',
    inside: ['10 truyện: Benny the Little Bunny Loves Mama, Dodo the Dolphin Tells the Truth, Kiki the Penguin Learns to Wait, Lulu the Jealous Fox, Milo the Worried Turtle, Penny the Proud Peacock, The Angry Lion, The Sad Elephant, Mia the Scared Mouse, Pip the Shy Hedgehog', 'Mỗi cuốn 10–12 trang', 'QR sau mỗi cuốn: video hướng dẫn đọc và worksheet tô màu theo chủ đề truyện', "Mama's Guide: cách chọn truyện, mẫu câu giao tiếp và IPA", 'Tặng kèm ebook hướng dẫn phát âm'],
    versions: [
      { name: 'Bản PDF', price: 59000, note: ['10 cuốn dạng PDF, gửi qua email sau khi thanh toán', 'Đọc trên điện thoại, máy tính bảng hoặc tự in tại nhà'] },
      { name: 'Bộ in sẵn (DIY Print Kit)', price: 249000, note: ['120 trang in màu khổ A5, giấy Ford cứng 180gsm', 'Bấm lỗ sẵn, tặng lò xo rời để mẹ tự lắp', 'Freeship'] },
    ],
    steps: ['Nhìn tranh và gọi tên: "Look at the fox." "How does the fox feel?"', 'Đọc chậm, diễn cảm từng câu ngắn. Không cần giải thích mọi từ mới.', 'Kết nối với bé: con đã bao giờ thấy giống bạn ấy chưa?', 'Mỗi lần chỉ 5–10 phút. Có thể dừng ở trang bé thích.'],
    color: '#d39a3f',
    sentences: [['Look at the fox.', '/lʊk æt ðə fɑːks/', 'Nhìn bạn cáo kìa.'], ['How does the fox feel?', '/haʊ dʌz ðə fɑːks fiːl/', 'Bạn cáo thấy thế nào?'], ['Have you ever felt like this?', '/hæv juː ˈev.ər felt laɪk ðɪs/', 'Con đã bao giờ thấy như vậy chưa?']] },
  { slug: 'little-voice', sample: { title: 'The Itsy Bitsy Spider', pages: 14, dir: '/img/doc-thu/itsy' }, covers: [{ src: '/img/bia/lv-twinkle-twinkle-little-star.webp', t: "Twinkle Twinkle Little Star" }, { src: '/img/bia/lv-baa-baa-blacksheep.webp', t: "Baa Baa Black Sheep" }, { src: '/img/bia/lv-baby-shark.webp', t: "Baby Shark" }, { src: '/img/bia/lv-if-you_re-happy.webp', t: "If You're Happy" }, { src: '/img/bia/lv-itsy-pitsy-spider.webp', t: "Itsy Bitsy Spider" }, { src: '/img/bia/lv-old-macdonald.webp', t: "Old MacDonald" }, { src: '/img/bia/lv-one-little-finger.webp', t: "One Little Finger" }, { src: '/img/bia/lv-wheels-on-the-bus.webp', t: "The Wheels on the Bus" }, { src: '/img/bia/lv-finger-family.webp', t: "Finger Family" }, { src: '/img/bia/lv-walking-walking.webp', t: "Walking Walking" }], images: ['/img/bia/lv-twinkle-twinkle-little-star.webp', '/img/bia/lv-baa-baa-blacksheep.webp', '/img/bia/lv-baby-shark.webp', '/img/bia/lv-if-you_re-happy.webp', '/img/bia/lv-itsy-pitsy-spider.webp', '/img/bia/lv-old-macdonald.webp', '/img/bia/lv-one-little-finger.webp', '/img/bia/lv-wheels-on-the-bus.webp', '/img/bia/lv-finger-family.webp', '/img/bia/lv-walking-walking.webp', '/img/sp/lvg-1.webp'], title: 'Little Voice (10 cuốn)', short: '10 cuốn truyện tranh minh họa riêng cho 10 bài hát tiếng Anh quen thuộc. Quét QR để nghe bài hát khi đọc.', level: 'Level 1–2',
    fit: 'Con còn nhỏ, thích nghe nhạc. Thay vì chỉ nghe, bé khám phá bài hát qua tranh, câu chuyện và hoạt động. Mẹ bắt đầu từ những câu ngắn, từ quen thuộc.',
    inside: ['10 bài: Twinkle Twinkle Little Star, Baa Baa Black Sheep, Baby Shark, If You\'re Happy, Itsy Bitsy Spider, Old MacDonald, One Little Finger, The Wheels on the Bus, Finger Family, Walking Walking', 'QR nghe bài hát tương ứng', 'Mẫu câu Mama says có IPA và nghĩa, kèm hoạt động Let\'s try cho mẹ và bé', "Mama's Guide: cách chọn sách, mẫu câu giao tiếp và IPA", 'Tặng kèm ebook hướng dẫn phát âm'],
    versions: [
      { name: 'Bản PDF', price: 129000, note: ['Trọn bộ 10 cuốn PDF, gửi qua email', 'Tải về, tự in khi cần, dùng trọn đời'] },
      { name: 'Bộ in sẵn (DIY Print Kit)', price: 349000, note: ['188 trang in màu khổ A5', 'Bấm lỗ sẵn, tặng lò xo rời để mẹ tự lắp', 'Tự chọn, sắp xếp theo chủ đề bé đang học', 'Freeship'] },
    ],
    steps: ['Scan & Listen: quét QR, cùng bé nghe bài hát và xem tranh. Chưa cần bắt bé hát.', 'Read & Point: mở từng trang, đọc câu theo IPA, chỉ vào tranh cho bé tìm.', 'Sing Together: mở lại bài hát và hát cùng bé.', 'Làm worksheet cùng bé.'],
    color: '#5f7fa8', sentencesTitle: "Mẫu câu Mama says trong cuốn The Itsy Bitsy Spider",
    sentences: [["Let's count the legs!", '/lets kaʊnt ðə legz/', 'Mình cùng đếm chân nhện nào!'], ['How many legs?', '/haʊ ˈmeni legz/', 'Có bao nhiêu chân?'], ['Hands up!', '/hændz ʌp/', 'Giơ tay lên cao!'], ['Climb down!', '/klaɪm daʊn/', 'Leo xuống nào!'], ['Is it sunny or rainy?', '/ɪz ɪt ˈsʌni ɔːr ˈreɪni/', 'Trời nắng hay trời mưa?']] },
  { slug: 'worksheet-84-trang', images: ['/img/sp/ws-1.webp', '/img/ws/03.webp', '/img/ws/04.webp', '/img/ws/23.webp', '/img/ws/24.webp', '/img/ws/43.webp', '/img/ws/44.webp', '/img/ws/63.webp', '/img/ws/64.webp'], pairs: [{ topic: 'Animals', color: '/img/ws/03.webp', guide: '/img/ws/04.webp' }, { topic: 'Fruits', color: '/img/ws/23.webp', guide: '/img/ws/24.webp' }, { topic: 'Food', color: '/img/ws/43.webp', guide: '/img/ws/44.webp' }, { topic: 'Farm animals', color: '/img/ws/63.webp', guide: '/img/ws/64.webp' }], title: 'Worksheet tô màu', short: '84 trang tô màu theo 4 chủ đề Animals, Fruits, Food, Farm animals. Mỗi trang tô màu đi kèm một trang Mama guideline có mẫu câu cho mẹ.', level: 'Level 1',
    fit: 'Con 2–6 tuổi thích tô màu. Mẹ muốn có sẵn câu tiếng Anh để nói với con trong lúc tô, tạo môi trường tiếng Anh tự nhiên.',
    inside: ['84 trang PDF, tải về không giới hạn số lần', '4 chủ đề: Animals, Fruits, Food, Farm animals', 'Từ vựng tiếng Anh có IPA trên mỗi trang', 'Mama guideline: 10 câu mẫu cho mỗi con vật, có IPA và nghĩa', 'Ô tick để mẹ đánh dấu câu đã nói được'],
    price: 30000,
    steps: ['In 1 trang, mẹ con cùng ngồi tô.', 'Mẹ đọc từ khóa có IPA và chỉ vào hình.', 'Dùng câu trong Mama guideline, tick câu mẹ đã nói được.', 'Khen con: "Good job, baby!"'],
    color: '#6f9a55',
    sentences: [['What is this, sweetie?', '/wɒt ɪz ðɪs, ˈswiː.ti/', 'Đây là gì con nhỉ?'], ['Color the dog brown!', '/ˈkʌl.ər ðə dɒɡ braʊn/', 'Tô con chó màu nâu đi!'], ['Can you say woof woof?', '/kæn juː seɪ wʊf wʊf/', 'Con nói gâu gâu được không?']] },
  { slug: 'membership-phat-am', images: ['/img/sp/eb-1.webp', '/img/sp/dt-2.webp'], title: 'Membership chương trình học phát âm', short: 'Lộ trình cá nhân hóa, Mama hướng dẫn 1-1 và sửa âm cho mẹ trong suốt quá trình học.', level: 'Level 1',
    fit: 'Mẹ muốn được nghe và sửa âm trực tiếp, có lộ trình riêng theo trình độ và thời gian của mình.',
    inside: ['Lộ trình cá nhân hóa theo trình độ và thời gian của mẹ', 'Mama hướng dẫn 1-1', 'Bài luyện tập theo trình độ', 'Miễn phí toàn bộ học liệu của Mama Sound Corner', 'Đồng hành, hỗ trợ và sửa âm trong quá trình học'],
    price: 500000, unit: '/tháng',
    steps: ['Mẹ làm bài kiểm tra phát âm đầu vào để Mama xếp lộ trình.', 'Mỗi tuần tập theo bài luyện tập, gửi ghi âm cho Mama.', 'Mama nghe, chỉ ra âm cần chỉnh và cách sửa, mẹ tập lại.'], color: '#9b5c74',
    sentences: [["Let's read together.", '/lets riːd təˈɡeð.ər/', 'Mình cùng đọc nhé.']] },
  { slug: 'combo-dong-hanh-thang-12', images: ['/img/sp/lv-twinkle-1.webp', '/img/sp/lf-benny-1.webp', '/img/sp/ws-1.webp', '/img/sp/dt-1.webp'], title: 'Combo Đồng hành tháng 12', short: 'Lộ trình phát âm + 20 cuốn truyện + worksheet. Ưu đãi đến hết 31/12.', level: 'Level 1–2',
    fit: 'Mẹ muốn vừa học phát âm vừa có sẵn truyện và worksheet để dùng cùng con.',
    inside: ['Lộ trình tự học phát âm 30 ngày', '10 cuốn Little Feelings', '10 cuốn Little Voice', 'Worksheet 84 trang', 'Ebook hướng dẫn phát âm'],
    steps: ['Mẹ học phát âm mỗi ngày theo lộ trình.', 'Tối đọc 1 cuốn truyện hoặc hát 1 bài cùng con.', 'Cuối tuần tô 1 trang worksheet.'], price: 325000, oldPrice: 640000, color: '#8a5a3c',
    sentences: [['How do you feel?', '/haʊ duː juː fiːl/', 'Con thấy thế nào?']] },
];

export const FREE = [
  { slug: 'qua', title: 'Quà dùng thử', short: 'Ngày 1–3 của lộ trình phát âm, 1 trang worksheet và 1 cuốn Little Feelings mẫu.', cta: 'Nhận quà' },
  { slug: 'ebook-phat-am', title: 'Ebook hướng dẫn phát âm', short: '44 âm tiếng Anh chuẩn Mỹ theo IPA, hướng dẫn khẩu hình từng âm, cụm phụ âm, quy luật nối âm và bài tập.', cta: 'Nhận ebook' },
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
