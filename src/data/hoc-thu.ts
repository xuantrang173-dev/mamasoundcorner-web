// Nội dung 3 ngày học thử: lấy từ Daily Tracker 30 ngày (Day 1–3), Ebook phát âm IPA chuẩn Mỹ và truyện Benny the Little Bunny Loves Mama.
export type Sound = { ipa: string; yt: string; how: string; ex: string };
export type Day = {
  n: number; title: string; mouth: string[]; sounds: Sound[];
  words: [string, string][]; twisters: string[]; sentences: [string, string, string][];
  story: { page: string; lines: [string, string][] };
};

export const DAYS: Day[] = [
  {
    n: 1, title: 'Môi kéo ngang cao', mouth: ['Môi kéo ngang căng, lưỡi cao phía trước', '/iː/ dài 1–2 giây', '/ɪ/ ngắn, dứt khoát'],
    sounds: [
      { ipa: '/iː/', yt: 'lxiOlrHQOJw', how: 'Miệng mở hẹp, môi kéo ngang căng. Lưỡi ở vị trí cao phía trước. Âm dài, giống "i" tiếng Việt nhưng dài và căng hơn.', ex: 'see, eat, feet, green /ɡriːn/, sheep /ʃiːp/' },
      { ipa: '/ɪ/', yt: 'PXFXdOfjOk4', how: 'Miệng mở nhẹ, môi không tròn. Lưỡi cao nhưng thấp hơn /iː/. Âm ngắn, dứt khoát, gần "i" tiếng Việt nhưng ngắn hơn.', ex: 'sit, big, fish, ship /ʃɪp/, give' },
    ],
    words: [['please', 'pliːz'], ['it', 'ɪt'], ['teacher', 'ˈtiːtʃər'], ['need', 'niːd'], ['this', 'ðɪs'], ['easy', 'ˈiːzi'], ['see', 'siː'], ['sit', 'sɪt'], ['read', 'riːd'], ['eat', 'iːt'], ['give', 'ɡɪv'], ['speak', 'spiːk'], ['clean', 'kliːn'], ['kids', 'kɪdz'], ['each', 'iːtʃ'], ['sleep', 'sliːp'], ['dinner', 'ˈdɪnər'], ['little', 'ˈlɪtəl'], ['tea', 'tiː'], ['big', 'bɪɡ'], ['kitchen', 'ˈkɪtʃən'], ['feet', 'fiːt'], ['fish', 'fɪʃ'], ['visit', 'ˈvɪzɪt'], ['meet', 'miːt'], ['milk', 'mɪlk'], ['minute', 'ˈmɪnɪt'], ['week', 'wiːk'], ['think', 'θɪŋk'], ['English', 'ˈɪŋɡlɪʃ']],
    twisters: ['Six little fish swim in deep green seas.', 'Tim sees three sheep sleeping in the field.', 'Big bees eat sweet green leaves quickly.'],
    sentences: [
      ['Please help me clean the kitchen.', 'pliːz help miː kliːn ðə ˈkɪtʃən', 'Giúp mẹ dọn bếp nhé con.'],
      ['I need to sleep early this week.', 'aɪ niːd tə sliːp ˈɜːrli ðɪs wiːk', 'Mẹ cần ngủ sớm tuần này.'],
      ['Can you see the big fish?', 'kæn juː siː ðə bɪɡ fɪʃ', 'Con thấy con cá to không?'],
      ['Sit here and eat your dinner.', 'sɪt hɪr ənd iːt jʊr ˈdɪnər', 'Ngồi đây ăn tối đi con.'],
      ['Give it to me, please.', 'ɡɪv ɪt tə miː pliːz', 'Đưa cho mẹ nhé.'],
      ['This is easy to read.', 'ðɪs ɪz ˈiːzi tə riːd', 'Cái này dễ đọc lắm.'],
      ['The kids need milk and tea.', 'ðə kɪdz niːd mɪlk ənd tiː', 'Các con cần sữa và trà.'],
      ['I think we need to meet.', 'aɪ θɪŋk wiː niːd tə miːt', 'Mẹ nghĩ chúng ta cần gặp nhau.'],
      ['Speak clearly, please.', 'spiːk ˈklɪrli pliːz', 'Nói rõ ràng nhé con.'],
      ['See the little fish in the sea.', 'siː ðə ˈlɪtəl fɪʃ ɪn ðə siː', 'Nhìn cá nhỏ trong biển kìa.'],
    ],
    story: { page: '/img/doc-thu/benny/03.webp', lines: [['Benny gives Mama a big hug.', 'ˈbeni ɡɪvz ˈmɑːmə ə bɪɡ hʌɡ'], ['Benny makes a little heart card.', 'ˈbeni meɪks ə ˈlɪtəl hɑːrt kɑːrd'], ['Benny feels warm and happy.', 'ˈbeni fiːlz wɔːrm ənd ˈhæpi']] },
  },
  {
    n: 2, title: 'Âm không có trong tiếng Việt', mouth: ['Môi kéo ngang', '/e/ miệng mở vừa', '/æ/ mở rộng, hàm hạ thấp'],
    sounds: [
      { ipa: '/e/', yt: 'p77_fu46o70', how: 'Miệng mở vừa phải, môi kéo ngang. Lưỡi ở vị trí giữa. Âm ngắn, gần "ê" tiếng Việt.', ex: 'bed, red, get, ten /ten/, head /hed/' },
      { ipa: '/æ/', yt: 'm8ZDuleV0cQ', how: 'Miệng mở rộng, hàm dưới hạ thấp, môi kéo ngang. Âm này không có trong tiếng Việt: giống "e" nhưng mở miệng to hơn.', ex: 'cat, hat, apple, black /blæk/, family /ˈfæməli/' },
    ],
    words: [['get', 'ɡet'], ['thank', 'θæŋk'], ['tell', 'tel'], ['help', 'help'], ['can', 'kæn'], ['seven', 'ˈsevən'], ['best', 'best'], ['have', 'hæv'], ['never', 'ˈnevər'], ['yes', 'jes'], ['happy', 'ˈhæpi'], ['red', 'red'], ['when', 'wen'], ['bag', 'bæɡ'], ['fresh', 'freʃ'], ['ready', 'ˈredi'], ['family', 'ˈfæməli'], ['bad', 'bæd'], ['breakfast', 'ˈbrekfəst'], ['apple', 'ˈæpəl'], ['stand', 'stænd'], ['next', 'nekst'], ['sandwich', 'ˈsænwɪtʃ'], ['sad', 'sæd'], ['then', 'ðen'], ['back', 'bæk'], ['plan', 'plæn'], ['bed', 'bed'], ['hand', 'hænd'], ['black', 'blæk']],
    twisters: ['Fat cats and black bats dance on the red mat.', "Ben's black cat sat next to ten red pens.", 'Seven happy rabbits ran past many red fences.'],
    sentences: [
      ['Get ready for school!', 'ɡet ˈredi fɔːr skuːl', 'Chuẩn bị đi học con!'],
      ['Can you help me, please?', 'kæn juː help miː pliːz', 'Con giúp mẹ được không?'],
      ['Thank you so much!', 'θæŋk juː soʊ mʌtʃ', 'Cảm ơn rất nhiều!'],
      ['When is breakfast ready?', 'wen ɪz ˈbrekfəst ˈredi', 'Bữa sáng sẵn sàng lúc nào?'],
      ["Yes, that's the best!", 'jes ðæts ðə best', 'Vâng, tốt nhất rồi!'],
      ['My family is very happy.', 'maɪ ˈfæməli ɪz ˈveri ˈhæpi', 'Gia đình mình rất hạnh phúc.'],
      ['Can I have an apple?', 'kæn aɪ hæv ən ˈæpəl', 'Con lấy quả táo được không mẹ?'],
      ['Put the bag back, please.', 'pʊt ðə bæɡ bæk pliːz', 'Đặt túi lại nhé con.'],
      ["Tell me when you're ready.", 'tel miː wen jʊr ˈredi', 'Bảo mẹ khi con sẵn sàng.'],
      ['I can never thank you enough.', 'aɪ kæn ˈnevər θæŋk juː ɪˈnʌf', 'Mẹ cảm ơn con bao nhiêu cũng không đủ.'],
    ],
    story: { page: '/img/doc-thu/benny/05.webp', lines: [['Mama Bunny is making breakfast.', 'ˈmɑːmə ˈbʌni ɪz ˈmeɪkɪŋ ˈbrekfəst'], ['"I can help you!"', 'aɪ kæn help juː'], ['They laugh and play in the garden.', 'ðeɪ læf ənd pleɪ ɪn ðə ˈɡɑːrdən']] },
  },
  {
    n: 3, title: 'Môi tròn', mouth: ['Môi tròn, độ căng khác nhau', '/uː/ tròn căng, dài', '/ʊ/ tròn nhẹ, ngắn', '/ɔː/ tròn vừa, dài'],
    sounds: [
      { ipa: '/uː/', yt: 'MrTNxx8QOR0', how: 'Môi tròn và căng. Lưỡi ở vị trí cao phía sau. Âm dài, giống "u" tiếng Việt nhưng dài và tròn hơn.', ex: 'food, blue, school, soup /suːp/, through /θruː/' },
      { ipa: '/ʊ/', yt: '_KHIKYRvr6w', how: 'Môi tròn nhẹ, lưỡi cao phía sau. Âm ngắn, gần "u" tiếng Việt nhưng ngắn và nhẹ hơn.', ex: 'put, book, look, foot /fʊt/, would /wʊd/' },
      { ipa: '/ɔː/', yt: 'DxBe3jF1xm8', how: 'Môi tròn, miệng mở vừa. Lưỡi thấp phía sau. Âm dài, gần "o" tiếng Việt nhưng dài và tròn hơn.', ex: 'door, more, call, talk, morning /ˈmɔːrnɪŋ/' },
    ],
    words: [['you', 'juː'], ['good', 'ɡʊd'], ['all', 'ɔːl'], ['food', 'fuːd'], ['look', 'lʊk'], ['call', 'kɔːl'], ['school', 'skuːl'], ['book', 'bʊk'], ['more', 'mɔːr'], ['too', 'tuː'], ['could', 'kʊd'], ['morning', 'ˈmɔːrnɪŋ'], ['room', 'ruːm'], ['should', 'ʃʊd'], ['always', 'ˈɔːlweɪz'], ['choose', 'tʃuːz'], ['put', 'pʊt'], ['water', 'ˈwɔːtər'], ['spoon', 'spuːn'], ['cook', 'kʊk'], ['talk', 'tɔːk'], ['moon', 'muːn'], ['foot', 'fʊt'], ['walk', 'wɔːk'], ['soup', 'suːp'], ['would', 'wʊd'], ['sport', 'spɔːrt'], ['soon', 'suːn'], ['took', 'tʊk'], ['before', 'bɪˈfɔːr']],
    twisters: ['Good wolves chew blue food beside the tall door.', 'The cook looked at two cool moons near the small wall.', 'A full book flew through the warm morning storm.'],
    sentences: [
      ['How are you? Good afternoon!', 'haʊ ɑːr juː ɡʊd ˌæftərˈnuːn', 'Con khỏe không? Chào buổi chiều!'],
      ['The food is too hot to eat.', 'ðə fuːd ɪz tuː hɑːt tə iːt', 'Đồ ăn nóng quá, chưa ăn được.'],
      ["Let's go to school soon!", 'lets ɡoʊ tə skuːl suːn', 'Đi học sớm thôi con!'],
      ["Look at this! That's good!", 'lʊk ət ðɪs ðæts ɡʊd', 'Nhìn này! Tốt lắm!'],
      ['Could you help me cook?', 'kʊd juː help miː kʊk', 'Con giúp mẹ nấu ăn được không?'],
      ['Put your book on the table.', 'pʊt jʊr bʊk ɑːn ðə ˈteɪbəl', 'Đặt sách lên bàn con.'],
      ['Call me in the morning, please.', 'kɔːl miː ɪn ðə ˈmɔːrnɪŋ pliːz', 'Gọi cho mẹ vào buổi sáng nhé.'],
      ['I want more water before breakfast.', 'aɪ wɑːnt mɔːr ˈwɔːtər bɪˈfɔːr ˈbrekfəst', 'Mẹ muốn thêm nước trước bữa sáng.'],
      ["It's always important to walk.", 'ɪts ˈɔːlweɪz ɪmˈpɔːrtənt tə wɔːk', 'Đi bộ lúc nào cũng quan trọng.'],
      ['You should choose a good room.', 'juː ʃʊd tʃuːz ə ɡʊd ruːm', 'Con nên chọn phòng tốt.'],
    ],
    story: { page: '/img/doc-thu/benny/06.webp', lines: [['"Good morning, Mama!"', 'ɡʊd ˈmɔːrnɪŋ ˈmɑːmə'], ['Mama says, "I love you too, Benny."', 'ˈmɑːmə sez aɪ lʌv juː tuː ˈbeni'], ['Benny and Mama water the flowers together.', 'ˈbeni ənd ˈmɑːmə ˈwɔːtər ðə ˈflaʊərz təˈɡeðər']] },
  },
];
