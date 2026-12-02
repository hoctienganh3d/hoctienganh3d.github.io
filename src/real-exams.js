// Kho 14 đề thi thật, thi thử, học kỳ và thi Chuyên / HSG Tiếng Anh THCS (lớp 6–9)
// Mỗi đề gồm cấu trúc từng phần, gợi ý chiến thuật, đáp án giải thích chi tiết và bộ Quiz tương tác

export const REAL_EXAMS = [
  // ================= NHÓM 1: ĐỀ THI THẬT VÀO LỚP 10 =================
  {
    id: 'en-hn-2025',
    cat: 'thi-that',
    grade: 9,
    title: 'Đề thi chính thức vào lớp 10 Tiếng Anh Hà Nội (Cấu trúc 40 câu mới)',
    source: 'Sở GD&ĐT Hà Nội (Chuẩn tuyển sinh lớp 10)',
    year: 2025,
    minutes: 60,
    score_scale: 10,
    tags: ['Hà Nội', 'Vào 10', 'Form 2025–2026', 'Thông báo – Cloze – Ghép đoạn'],
    parts: [
      {
        label: 'Part I · Phonetics & Stress (1–4)',
        pts: '1,0 điểm',
        q: `<b>1. Chọn từ phát âm khác:</b> A. visit<u>ed</u> &nbsp; B. protect<u>ed</u> &nbsp; C. decid<u>ed</u> &nbsp; D. watch<u>ed</u><br><b>2. Chọn từ phát âm khác:</b> A. h<u>o</u>nest &nbsp; B. <u>h</u>eritage &nbsp; C. <u>h</u>abit &nbsp; D. <u>h</u>ighlight<br><b>3. Trọng âm khác:</b> A. artisan &nbsp; B. pottery &nbsp; C. preserve &nbsp; D. festival<br><b>4. Trọng âm khác:</b> A. fantastic &nbsp; B. historic &nbsp; C. domestic &nbsp; D. confident`,
        hints: ['Câu 1: Nhớ đuôi -ed sau /t, d/ đọc /ɪd/; sau /tʃ/ đọc /t/.', 'Câu 4: Đuôi -ic nhấn trọng âm ngay trước nó.'],
        sol: `1. <b>D (watched)</b> đọc /t/, 3 từ kia đọc /ɪd/.<br>2. <b>A (honest)</b> câm /h/, 3 từ kia đọc /h/.<br>3. <b>C (preˈserve)</b> là động từ nhấn âm 2; các danh từ còn lại nhấn âm 1.<br>4. <b>D (ˈconfident)</b> nhấn âm 1; 3 từ đuôi <i>-ic</i> còn lại nhấn âm 2.`,
      },
      {
        label: 'Part II · Grammar, Signs & Communication (5–16)',
        pts: '3,0 điểm',
        q: `<b>5.</b> Traditional crafts have been ______ from elders to youngsters.<br>A. looked up &nbsp; B. passed down &nbsp; C. turned off &nbsp; D. cut down<br><b>6.</b> The ______ the city becomes, the worse traffic congestion gets.<br>A. crowded &nbsp; B. more crowded &nbsp; C. most crowded &nbsp; D. crowd<br><b>7. Sign:</b> Một biển báo có hình chiếc điện thoại gạch chéo trong thư viện nghĩa là gì?<br>A. Use phones quietly &nbsp; B. Do not use mobile phones here &nbsp; C. Charge phones here &nbsp; D. Free Wi-Fi zone<br><b>8.</b> Earth, ______ is our home planet, needs urgent protection.<br>A. that &nbsp; B. which &nbsp; C. where &nbsp; D. what`,
        hints: ['Câu 6: So sánh kép "The + so sánh hơn..., the + so sánh hơn...".', 'Câu 8: Sau dấu phẩy mệnh đề quan hệ không xác định không được dùng "that".'],
        sol: `5. <b>B (passed down)</b> = truyền lại.<br>6. <b>B (more crowded)</b>.<br>7. <b>B (Do not use mobile phones here)</b>.<br>8. <b>B (which)</b> thay cho <i>Earth</i> sau dấu phẩy.`,
      },
      {
        label: 'Part III · Reading Cloze & Paragraph Ordering (17–30)',
        pts: '3,5 điểm',
        q: `<b>Đoạn thông báo công viên xanh:</b><br>"Join our Green Sunday Campaign! Bring a (17) ______ water bottle instead of single-use plastic. Everyone (18) ______ wears green will receive a small succulent plant!"<br><b>Sắp xếp câu tạo đoạn hoàn chỉnh:</b><br>a. First, make a clear timetable for each subject.<br>b. Managing study time well helps teens reduce exam stress.<br>c. Second, take a 10-minute break every hour to refresh your mind.`,
        hints: ['Từ loại trước danh từ <i>water bottle</i>: có thể tái sử dụng.', 'Đoạn văn luôn mở bằng câu chủ đề tổng quát (b), rồi đến các bước (a) → (c).'],
        sol: `(17) <b>reusable</b> (tái sử dụng được).<br>(18) <b>who / that</b> (đại từ quan hệ chỉ người thay cho <i>Everyone</i>).<br>Thứ tự logic đoạn văn: <b>b – a – c</b>.`,
      },
      {
        label: 'Part IV · Sentence Combining (31–40)',
        pts: '2,5 điểm',
        q: `<b>31.</b> "Are you taking part in the robotics club tomorrow?" Tom asked Mai.<br>→ Viết lại dạng gián tiếp.<br><b>32.</b> Although the weather was bad, they went trekking in Fansipan.<br>→ Viết lại với <i>Despite</i>.`,
        hints: ['Câu 31: Tường thuật câu hỏi Yes/No thêm if/whether và đổi tomorrow → the next day.', 'Câu 32: Despite + cụm danh từ (the bad weather).'],
        sol: `31. <b>Tom asked Mai if/whether she was taking part in the robotics club the next day.</b><br>32. <b>Despite the bad weather, they went trekking in Fansipan.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Phát âm -ed (Câu 1)', q: 'Chọn từ có phần gạch chân phát âm khác: A. visit<u>ed</u> / B. protect<u>ed</u> / C. decid<u>ed</u> / D. watch<u>ed</u>', choices: ['watched', 'visited', 'protected', 'decided'], ans: 0, sol: 'watched đọc /t/; các từ tận cùng /t, d/ đọc /ɪd/.' },
      { type: 'mc', topic: 'Trọng âm -ic (Câu 4)', q: 'Chọn từ có trọng âm chính khác với các từ còn lại:', choices: ['confident', 'fantastic', 'historic', 'domestic'], ans: 0, sol: 'confident nhấn âm 1; fantastic, historic, domestic (đuôi -ic) nhấn âm 2.' },
      { type: 'mc', topic: 'Cụm động từ (Câu 5)', q: 'Traditional crafts have been ______ from elders to youngsters for generations.', choices: ['passed down', 'turned off', 'looked up', 'cut down'], ans: 0, sol: 'passed down = truyền lại từ thế hệ trước sang thế hệ sau.' },
      { type: 'mc', topic: 'Mệnh đề quan hệ (Câu 8)', q: 'Earth, ______ is our home planet, needs urgent protection from global warming.', choices: ['which', 'that', 'where', 'what'], ans: 0, sol: 'Sau dấu phẩy của mệnh đề quan hệ không xác định dùng which (không dùng that).' },
      { type: 'text', topic: 'Từ vựng thông báo (Câu 17)', q: 'Điền tính từ (Global Success): Bring a ______ water bottle instead of single-use plastic.', ans: 'reusable', sol: 'Bình nước tái sử dụng nhiều lần = reusable water bottle.' },
      { type: 'text', topic: 'Chuyển đổi câu (Câu 32)', q: 'Hoàn thành câu đồng nghĩa: Although the weather was bad, they went trekking. → ______ the bad weather, they went trekking.', ans: 'Despite', sol: 'Chuyển Although + mệnh đề sang cụm danh từ dùng Despite (hoặc In spite of).', hint: 'Bắt đầu bằng chữ D...' },
    ],
  },

  {
    id: 'en-hcm-2025',
    cat: 'thi-that',
    grade: 9,
    title: 'Đề thi chính thức vào lớp 10 Tiếng Anh TP.HCM (Chuẩn Sở GD)',
    source: 'Sở GD&ĐT TP. Hồ Chí Minh',
    year: 2025,
    minutes: 90,
    score_scale: 10,
    tags: ['TP.HCM', 'Vào 10', 'Word Form', 'Dictionary Entry', 'Viết lại câu'],
    parts: [
      {
        label: 'I. Pronunciation & Multiple Choice',
        pts: '3,5 điểm',
        q: `<b>1. Pronunciation:</b> A. r<u>u</u>ral &nbsp; B. c<u>u</u>lture &nbsp; C. s<u>u</u>burb &nbsp; D. p<u>u</u>blic<br><b>2.</b> It took me two weeks to get used to ______ on the left in London.<br>A. drive &nbsp; B. driving &nbsp; C. drove &nbsp; D. driven<br><b>3. Notice:</b> Biển báo tại ga Metro ghi "MIND THE GAP" nhắc hành khách điều gì?<br>A. Chú ý khoảng trống giữa tàu và sân ga &nbsp; B. Không ngồi xuống sàn &nbsp; C. Giữ im lặng &nbsp; D. Đeo khẩu trang`,
        hints: ['Phân biệt used to + V (đã từng) >< be/get used to + V-ing (quen với việc gì).'],
        sol: `1. <b>A (rural /ˈrʊərəl/)</b> đọc /ʊə/; <i>culture, suburb, public</i> đọc /ʌ/.<br>2. <b>B (driving)</b> vì sau <i>get used to</i> dùng V-ing.<br>3. <b>A</b> (Chú ý khoảng hở giữa tàu và ke ga).`,
      },
      {
        label: 'II. Word Formation & Dictionary Entry',
        pts: '2,5 điểm',
        q: `<b>Word Form:</b><br>29. Solar power is an ______ (limit) source of clean energy.<br>30. Local people welcomed us ______ (warm) with fresh coconut water.<br><b>Dictionary Entry:</b> Từ mục từ "<b>preserve</b> (v): /prɪˈzɜːv/ — 1. keep sth in its original state; 2. prevent food from decaying", chọn cụm điền đúng:<br>"It is vital to ______ of ancient temples for future generations."`,
        hints: ['Câu 29: năng lượng mặt trời là nguồn năng lượng "vô hạn" (thêm tiền tố un- hoặc hậu tố -less).', 'Câu 30: Bổ nghĩa động từ welcomed dùng trạng từ.'],
        sol: `29. <b>unlimited</b> (vô hạn, không giới hạn).<br>30. <b>warmly</b> (một cách nồng hậu).<br>Dictionary: cần cụm danh từ chỉ việc bảo tồn nét đẹp/kiến trúc → <b>preserve the beauty / architecture</b>.`,
      },
      {
        label: 'III. Sentence Transformation',
        pts: '4,0 điểm',
        q: `<b>37.</b> "Why don\'t we switch to LED bulbs?" said Nam.<br>→ Nam suggested _______________________.<br><b>38.</b> Study harder, or you won\'t pass the entrance exam.<br>→ If you _______________________.`,
        hints: ['37: suggest + V-ing.', '38: Câu mệnh lệnh + or ↔ Câu điều kiện loại 1 phủ định (If you don\'t...).'],
        sol: `37. <b>Nam suggested switching to LED bulbs.</b><br>38. <b>If you don\'t study harder, you won\'t pass the entrance exam.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Phát âm nguyên âm u', q: 'Chọn từ có chữ "u" phát âm khác: A. r<u>u</u>ral / B. c<u>u</u>lture / C. s<u>u</u>burb / D. p<u>u</u>blic', choices: ['rural', 'culture', 'suburb', 'public'], ans: 0, sol: 'rural đọc /ʊə/; culture, suburb, public đọc /ʌ/.' },
      { type: 'mc', topic: 'Cấu trúc get used to', q: 'It took her months to get used to ______ on the left in England.', choices: ['driving', 'drive', 'drove', 'be driven'], ans: 0, sol: 'Cấu trúc get used to + V-ing (làm quen với việc gì).' },
      { type: 'text', topic: 'Word Form (Câu 29)', q: 'Cho dạng đúng của từ "limit": Wind energy is an ______ (limit) source of clean power.', ans: 'unlimited', sol: 'Nguồn năng lượng vô tận → thêm tiền tố un- và hậu tố -ed thành unlimited.' },
      { type: 'text', topic: 'Word Form (Câu 30)', q: 'Cho dạng đúng của từ "warm": Villagers greeted the visitors ______ (warm).', ans: 'warmly', sol: 'Bổ nghĩa động từ greeted cần trạng từ → warmly.' },
      { type: 'text', topic: 'Viết lại câu Suggest', q: 'Hoàn thành: "Why don\'t we switch to LED bulbs?" → Nam suggested ______ to LED bulbs.', ans: 'switching', sol: 'Why don\'t we + V ↔ suggest + V-ing → switching.' },
    ],
  },

  {
    id: 'en-dn-2025',
    cat: 'thi-that',
    grade: 9,
    title: 'Đề thi chính thức vào lớp 10 Tiếng Anh TP. Đà Nẵng',
    source: 'Sở GD&ĐT Đà Nẵng',
    year: 2025,
    minutes: 60,
    score_scale: 10,
    tags: ['Đà Nẵng', 'Vào 10', 'Giao tiếp', 'Chia thì', 'Viết lại câu'],
    parts: [
      {
        label: 'Section A · Use of English',
        pts: '4,5 điểm',
        q: `1. Da Nang is famous ______ the Golden Bridge and Marble Mountains.<br>2. Lan: "Congratulations on winning the English speaking contest!" — Nga: "______"<br>3. If I (be) ______ in your shoes, I would choose a vocational course.<br>4. By the time we arrived at the airport, the plane (take) ______ off.`,
        hints: ['Câu 3: Điều kiện loại 2 "In your shoes".', 'Câu 4: "By the time + QKĐ, QKHT".'],
        sol: `1. <b>for</b> (be famous for).<br>2. <b>Thank you. That\'s very kind of you to say so.</b><br>3. <b>were</b>.<br>4. <b>had taken</b> (xảy ra trước hành động tới sân bay trong quá khứ).`,
      },
      {
        label: 'Section B · Reading & Writing',
        pts: '5,5 điểm',
        q: `<b>Viết lại câu sao cho nghĩa không đổi:</b><br>1. The river is too polluted for us to swim in.<br>→ The river is so _______________________.<br>2. I started learning origami three years ago.<br>→ I have _______________________.`,
        hints: ['1: too adj (for O) to V ↔ so adj that S can\'t/couldn\'t V.', '2: started V-ing ... ago ↔ have/has + V3/ed + for ...'],
        sol: `1. <b>The river is so polluted that we can\'t swim in it.</b><br>2. <b>I have learned/been learning origami for three years.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Giao tiếp chúc mừng', q: 'Lan: "Congratulations on winning the first prize!" — Nga: "______"', choices: ['Thank you! That\'s so kind of you.', 'You\'re welcome.', 'Never mind.', 'Same to you.'], ans: 0, sol: 'Đáp lại lời chúc mừng một cách lịch sự dùng Thank you! That\'s so kind of you.' },
      { type: 'mc', topic: 'Phối thì By the time', q: 'By the time we arrived at the station, the sky train ______.', choices: ['had already left', 'has already left', 'already leaves', 'was leaving'], ans: 0, sol: 'Cấu trúc By the time + QKĐ, mệnh đề kia chia Quá khứ hoàn thành (had + V3/ed).' },
      { type: 'text', topic: 'Điều kiện loại 2', q: 'Chia động từ: If I ______ (be) you, I would join a speaking club.', ans: 'were', sol: 'Điều kiện loại 2 giả định làm người khác luôn dùng were.', hint: 'Động từ to be trong ĐK loại 2...' },
      { type: 'text', topic: 'Chuyển đổi QKĐ → HTHT', q: 'Viết lại: I started learning origami three years ago. → I have learned origami ______ three years.', ans: 'for', sol: 'Khoảng thời gian three years dùng giới từ for.' },
    ],
  },

  {
    id: 'en-hp-2025',
    cat: 'thi-that',
    grade: 9,
    title: 'Đề thi chính thức vào lớp 10 Tiếng Anh TP. Hải Phòng',
    source: 'Sở GD&ĐT Hải Phòng',
    year: 2025,
    minutes: 60,
    score_scale: 10,
    tags: ['Hải Phòng', 'Vào 10', 'Tìm lỗi sai', 'Câu bị động', 'Từ vựng'],
    parts: [
      {
        label: 'Part I · Phonetics & Error Identification',
        pts: '3,0 điểm',
        q: `<b>1.</b> A. cl<u>ea</u>n &nbsp; B. gr<u>ea</u>t &nbsp; C. p<u>ea</u>ceful &nbsp; D. b<u>ea</u>ch<br><b>2. Tìm lỗi sai:</b> My sister wishes she <u>can</u> <u>speak</u> English <u>more fluently</u> <u>like</u> a native speaker.<br><b>3. Tìm lỗi sai:</b> Cat Ba Island, <u>that</u> is located in Hai Phong, <u>attracts</u> thousands of <u>eco-tourists</u> every <u>year</u>.`,
        hints: ['Câu 2: Sau wish ước hiện tại động từ khuyết thiếu phải lùi thì.', 'Câu 3: Mệnh đề quan hệ sau dấu phẩy.'],
        sol: `1. <b>B (great)</b> đọc /eɪ/, các từ còn lại đọc /iː/.<br>2. <b>can → could</b>.<br>3. <b>that → which</b> (mệnh đề không xác định).`,
      },
      {
        label: 'Part II · Grammar & Transformation',
        pts: '7,0 điểm',
        q: `1. People speak English as an official language in Singapore.<br>→ English _______________________.<br>2. No building in this city is taller than Landmark 81.<br>→ Landmark 81 is _______________________.`,
        hints: ['1: Câu bị động Hiện tại đơn: is/are + V3/ed.', '2: So sánh nhất tính từ ngắn.'],
        sol: `1. <b>English is spoken as an official language in Singapore.</b><br>2. <b>Landmark 81 is the tallest building in this city.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Phát âm ea', q: 'Chọn từ có phần "ea" phát âm khác: A. cl<u>ea</u>n / B. gr<u>ea</u>t / C. p<u>ea</u>ceful / D. b<u>ea</u>ch', choices: ['great', 'clean', 'peaceful', 'beach'], ans: 0, sol: 'great đọc /eɪ/; clean, peaceful, beach đọc /iː/.' },
      { type: 'mc', topic: 'Sửa lỗi Wish', q: 'Tìm phần sai trong câu: "My sister wishes she can speak English fluently."', choices: ['can', 'wishes', 'speak', 'fluently'], ans: 0, sol: 'Sau wish ước ở hiện tại phải lùi can thành could.' },
      { type: 'text', topic: 'Câu bị động', q: 'Chuyển sang bị động: People speak English in Singapore. → English is ______ in Singapore.', ans: 'spoken', sol: 'Phân từ II (V3) của speak là spoken.' },
      { type: 'text', topic: 'So sánh nhất', q: 'Viết lại: No building here is taller than Landmark 81. → Landmark 81 is ______ building here.', ans: 'the tallest', sol: 'So sánh nhất của tính từ ngắn tall là the tallest.' },
    ],
  },

  // ================= NHÓM 2: ĐỀ THI THỬ & KIỂM TRA HỌC KỲ =================
  {
    id: 'en-thu-hn-2026',
    cat: 'thi-thu',
    grade: 9,
    title: 'Đề thi thử vào lớp 10 Tiếng Anh Hà Nội (Chuẩn Global Success)',
    source: 'Tổng hợp Trường THCS trọng điểm Hà Nội',
    year: 2026,
    minutes: 60,
    score_scale: 10,
    tags: ['Thi thử 10', 'Global Success 9', 'Cloze', 'Viết câu'],
    parts: [
      {
        label: 'Phần 1 · Phát âm & Trọng âm',
        pts: '1,5 điểm',
        q: `1. A. pl<u>a</u>net &nbsp; B. h<u>a</u>bitat &nbsp; C. l<u>a</u>ndmark &nbsp; D. tr<u>a</u>dition<br>2. Trọng âm: A. bilingual &nbsp; B. portable &nbsp; C. volcano &nbsp; D. historic`,
        hints: ['Câu 1: Chú ý chữ a không nhấn trong <i>tradition</i> đọc /ə/.', 'Câu 2: <i>portable</i> nhấn âm 1; 3 từ kia nhấn âm 2.'],
        sol: `1. <b>D (tradition)</b> đọc /ə/; các từ kia đọc /æ/ (hoặc landmark nhấn /æ/).<br>2. <b>B (ˈportable)</b> nhấn âm 1; <i>biˈlingual, volˈcano, hisˈtoric</i> nhấn âm 2.`,
      },
      {
        label: 'Phần 2 · Ngữ pháp & Viết lại câu',
        pts: '8,5 điểm',
        q: `<b>1.</b> Our teacher advised ______ an English-English dictionary to expand vocabulary.<br><b>2.</b> It was ______ an exhilarating snorkelling trip that we will never forget it.<br><b>3.</b> If teenagers balance study and sleep, they ______ suffer from exhaustion.`,
        hints: ['1: advise không có tân ngữ người → + V-ing.', '2: đứng trước cụm danh từ "an exhilarating snorkelling trip".'],
        sol: `1. <b>using</b>.<br>2. <b>such</b> (such + a/an + adj + N + that).<br>3. <b>won\'t</b> (cân bằng học và ngủ thì sẽ KHÔNG bị kiệt sức).`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Trọng âm (Câu 2)', q: 'Chọn từ có trọng âm khác: A. bilingual / B. portable / C. volcano / D. historic', choices: ['portable', 'bilingual', 'volcano', 'historic'], ans: 0, sol: 'portable nhấn âm 1; bilingual, volcano, historic nhấn âm 2.' },
      { type: 'mc', topic: 'Động từ advise', q: 'Our teacher advised ______ an English-English dictionary every day.', choices: ['using', 'to use', 'use', 'used'], ans: 0, sol: 'Không có tân ngữ người sau advise → dùng V-ing: using.' },
      { type: 'text', topic: 'Cấu trúc such...that', q: 'Điền 1 từ: It was ______ an exhilarating trip that we will never forget it.', ans: 'such', sol: 'Trước cụm danh từ số ít có a/an + adj + N dùng such ... that.' },
      { type: 'text', topic: 'Global Success Unit 9', q: 'Điền 1 từ: When you see a new word, look it ______ in your dictionary.', ans: 'up', sol: 'Cụm động từ: look up (tra từ điển).' },
    ],
  },

  {
    id: 'en-thu-hcm-2026',
    cat: 'thi-thu',
    grade: 9,
    title: 'Đề thi thử vào lớp 10 Tiếng Anh TP.HCM (Form mới có Dictionary)',
    source: 'Bộ đề thử nghiệm TP.HCM',
    year: 2026,
    minutes: 90,
    score_scale: 10,
    tags: ['Thi thử 10', 'TP.HCM', 'Word Form', 'Dictionary', 'Viết lại câu'],
    parts: [
      {
        label: 'I. Lexico-Grammar & Signs',
        pts: '4,0 điểm',
        q: `1. She has been fluent in English since she was eight; in other words, she is ______.<br>2. A smart watch can monitor your heart rate ______ you are jogging.<br>3. We need to ______ plastic waste to save marine ecosystems.`,
        hints: ['1: Thông thạo hai thứ tiếng hoặc từ gốc bilingual.', '3: Cụm động từ nghĩa "cắt giảm".'],
        sol: `1. <b>bilingual</b> (nếu nói 2 thứ tiếng) hoặc <b>fluent</b>.<br>2. <b>while</b> (trong khi đang chạy bộ).<br>3. <b>cut down on / reduce</b>.`,
      },
      {
        label: 'II. Word Formation & Rewrite',
        pts: '6,0 điểm',
        q: `<b>Word Form:</b><br>1. Tourism brings great (economy) ______ benefits to coastal towns.<br>2. Be careful! Don\'t drive (care) ______ on slippery mountain roads.<br><b>Rewrite:</b><br>She last visited Ha Long Bay five years ago. → She hasn\'t _______________________.`,
        hints: ['1: Đuôi -ic trước danh từ <i>benefits</i>.', '2: Lái xe bất cẩn → trạng từ phủ định đuôi -lessly.'],
        sol: `1. <b>economic</b> (thuộc về kinh tế — cẩn thận không nhầm <i>economical</i> là tiết kiệm!).<br>2. <b>carelessly</b>.<br>3. <b>She hasn\'t visited Ha Long Bay for five years.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Phân biệt economic >< economical', q: 'Tourism brings huge ______ benefits to our local community.', choices: ['economic', 'economical', 'economy', 'economist'], ans: 0, sol: 'economic = thuộc về kinh tế; economical = tiết kiệm.' },
      { type: 'text', topic: 'Word Form (Câu 2)', q: 'Cho dạng đúng của "care": Driving ______ in heavy rain may cause accidents.', ans: 'carelessly', sol: 'Mang nghĩa bất cẩn bổ nghĩa cho động từ driving → carelessly.' },
      { type: 'text', topic: 'Viết lại câu QKĐ ↔ HTHT', q: 'Hoàn thành: She last visited Hue five years ago. → She hasn\'t visited Hue ______ five years.', ans: 'for', sol: 'Chuyển ago sang Hiện tại hoàn thành với khoảng thời gian dùng for.' },
      { type: 'mc', topic: 'Liên từ thời gian', q: 'Your smartwatch counts steps automatically ______ you are walking to school.', choices: ['while', 'during', 'because of', 'despite'], ans: 0, sol: 'Trước mệnh đề tiếp diễn (you are walking) dùng while.' },
    ],
  },

  {
    id: 'en-hk1-9',
    cat: 'thi-thu',
    grade: 9,
    title: 'Đề kiểm tra Cuối Học kỳ I Tiếng Anh Lớp 9 (Global Success U1–U6)',
    source: 'Chuẩn ma trận Bộ GD&ĐT (60 phút)',
    year: 2025,
    minutes: 60,
    score_scale: 10,
    tags: ['Lớp 9', 'Học kỳ I', 'Wish', 'Present Perfect', 'Phrasal Verbs'],
    parts: [
      {
        label: 'A. Language Focus (Units 1–6)',
        pts: '5,0 điểm',
        q: `1. This is the first time I (experience) ______ a traditional gong performance.<br>2. She doesn\'t know how (cope) ______ with exam anxiety.<br>3. I wish my neighbourhood (have) ______ more green parks.<br>4. He came down ______ a mild fever yesterday.`,
        hints: ['1: "This is the first time + S + Hiện tại hoàn thành".', '3: Câu ước hiện tại → lùi Quá khứ đơn.'],
        sol: `1. <b>have experienced</b>.<br>2. <b>to cope</b>.<br>3. <b>had</b>.<br>4. <b>with</b> (come down with).`,
      },
      {
        label: 'B. Reading & Writing',
        pts: '5,0 điểm',
        q: `<b>Viết lại câu:</b><br>1. My father often rode a bike to school when he was a boy.<br>→ My father used _______________________.<br>2. What a pity! I don\'t know how to weave brocade.<br>→ I wish _______________________.`,
        hints: ['1: used to + V nguyên mẫu.', '2: Bỏ "What a pity!" và lùi thì về Quá khứ đơn.'],
        sol: `1. <b>My father used to ride a bike to school when he was a boy.</b><br>2. <b>I wish I knew how to weave brocade.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Cấu trúc This is the first time', q: 'This is the first time my family ______ a traditional village fair.', choices: ['has attended', 'attended', 'attends', 'will attend'], ans: 0, sol: 'Cấu trúc This is the first time + Hiện tại hoàn thành → has attended.' },
      { type: 'text', topic: 'Từ để hỏi + to V', q: 'Chia động từ: Do you know how ______ (manage) your study schedule effectively?', ans: 'to manage', sol: 'Cấu trúc Wh-word (how) + to V → to manage.' },
      { type: 'text', topic: 'Used to quá khứ', q: 'Hoàn thành: People often walked barefoot 50 years ago. → People used ______ barefoot 50 years ago.', ans: 'to walk', sol: 'Cấu trúc thói quen quá khứ: used to + V nguyên mẫu → to walk.' },
      { type: 'text', topic: 'Câu ước hiện tại', q: 'Viết lại: I don\'t know his phone number. → I wish I ______ his phone number.', ans: 'knew', sol: 'Ước trái hiện tại: lùi don\'t know về khẳng định quá khứ đơn → knew.' },
    ],
  },

  {
    id: 'en-hk2-8',
    cat: 'thi-thu',
    grade: 8,
    title: 'Đề kiểm tra Cuối Học kỳ II Tiếng Anh Lớp 8 (Global Success U7–U12)',
    source: 'Chuẩn ma trận Bộ GD&ĐT (60 phút)',
    year: 2025,
    minutes: 60,
    score_scale: 10,
    tags: ['Lớp 8', 'Học kỳ II', 'Quá khứ tiếp diễn', 'Tường thuật', 'Môi trường'],
    parts: [
      {
        label: 'A. Phonetics & Grammar (Units 7–12)',
        pts: '6,0 điểm',
        q: `1. Trọng âm: A. trainee &nbsp; B. Japanese &nbsp; C. employee &nbsp; D. astronaut<br>2. When the earthquake happened, villagers (sleep) ______ soundly.<br>3. Tom asked me where I (spend) ______ my summer holiday.<br>4. Avoid buying ______-use plastic cups.`,
        hints: ['1: Đuôi -ee, -ese nhận trọng âm cuối.', '2: Hành động đang ngủ bị động đất xen vào.'],
        sol: `1. <b>D (ˈastronaut)</b> nhấn âm 1; 3 từ kia nhấn âm cuối.<br>2. <b>were sleeping</b>.<br>3. <b>spent / would spend</b>.<br>4. <b>single</b> (single-use).`,
      },
      {
        label: 'B. Sentence Rewriting',
        pts: '4,0 điểm',
        q: `1. "Are you reading a book about space exploration?" Nam asked Lan.<br>→ Nam asked Lan _______________________.<br>2. Protect coral reefs or many fish species will lose their homes.<br>→ Unless _______________________.`,
        hints: ['1: Đổi thì are reading → was reading.', '2: Unless we protect coral reefs, ...'],
        sol: `1. <b>Nam asked Lan if/whether she was reading a book about space exploration.</b><br>2. <b>Unless we protect coral reefs, many fish species will lose their homes.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Trọng âm -ee / -ese', q: 'Chọn từ có trọng âm khác: A. trainee / B. Japanese / C. employee / D. astronaut', choices: ['astronaut', 'trainee', 'Japanese', 'employee'], ans: 0, sol: 'astronaut nhấn âm 1; trainee, Japanese, employee nhấn âm cuối.' },
      { type: 'mc', topic: 'Quá khứ tiếp diễn', q: 'At 7 a.m. yesterday, rescue workers ______ food to the flooded village.', choices: ['were bringing', 'brought', 'bring', 'are bringing'], ans: 0, sol: 'Thời điểm cụ thể trong quá khứ (At 7 a.m. yesterday) → Quá khứ tiếp diễn.' },
      { type: 'text', topic: 'Tường thuật Yes/No', q: 'Hoàn thành: "Do you want a telescope?" → He asked me ______ I wanted a telescope.', ans: 'if', sol: 'Câu hỏi tường thuật Yes/No dùng if hoặc whether.', acceptExtra: ['whether'] },
      { type: 'text', topic: 'Điều kiện Unless', q: 'Điền 1 từ: ______ you turn off unused lights, your electricity bill will stay high.', ans: 'Unless', sol: 'Nghĩa "Nếu không..." dùng Unless.' },
    ],
  },

  {
    id: 'en-hk2-7',
    cat: 'thi-thu',
    grade: 7,
    title: 'Đề kiểm tra Cuối Học kỳ II Tiếng Anh Lớp 7 (Global Success U7–U12)',
    source: 'Chuẩn ma trận Bộ GD&ĐT (45 phút)',
    year: 2025,
    minutes: 45,
    score_scale: 10,
    tags: ['Lớp 7', 'Học kỳ II', 'Although/However', 'Năng lượng', 'Mạo từ'],
    parts: [
      {
        label: 'A. Language Focus',
        pts: '6,0 điểm',
        q: `1. ______ is it from your home to the nearest bus stop? — About 800 metres.<br>2. ______ the comedy was short, it brought a lot of laughter.<br>3. This flying bike is mine, and that green one is ______ (she).<br>4. Solar energy is clean and ______ (renew).`,
        hints: ['1: Hỏi khoảng cách dùng How far.', '3: Đại từ sở hữu đứng cuối câu không có danh từ.'],
        sol: `1. <b>How far</b>.<br>2. <b>Although / Though</b>.<br>3. <b>hers</b>.<br>4. <b>renewable</b>.`,
      },
      {
        label: 'B. Reading & Writing',
        pts: '4,0 điểm',
        q: `Sắp xếp từ thành câu đúng:<br>1. festival / What / is / country / famous / your / in / ?<br>2. cars / future / will / solar / run / energy / In / the / on / .`,
        hints: ['2: Bắt đầu bằng trạng từ thời gian "In the future, ...".'],
        sol: `1. <b>What festival is famous in your country?</b><br>2. <b>In the future, cars will run on solar energy.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Hỏi khoảng cách', q: '______ is it from Da Nang to Hoi An Ancient Town? — Around 30 km.', choices: ['How far', 'How long', 'How often', 'How tall'], ans: 0, sol: 'Hỏi khoảng cách địa lý dùng How far.' },
      { type: 'mc', topic: 'Although >< However', q: 'The plot was quite frightening. ______, many teenagers still bought tickets.', choices: ['However', 'Although', 'Though', 'So'], ans: 0, sol: 'Đứng đầu câu thứ 2 ngăn bởi dấu phẩy → However.' },
      { type: 'text', topic: 'Đại từ sở hữu', q: 'Điền đại từ sở hữu: My electric bike is black; ______ (của cô ấy) is white.', ans: 'hers', sol: 'Đại từ sở hữu của she là hers.' },
      { type: 'text', topic: 'Từ vựng năng lượng', q: 'Điền 1 tính từ: Wind and sunlight are ______ sources of energy.', ans: 'renewable', sol: 'Nguồn năng lượng tái tạo = renewable.' },
    ],
  },

  // ================= NHÓM 3: ĐỀ THI CHUYÊN ANH & HỌC SINH GIỎI =================
  {
    id: 'en-chuyen-hn',
    cat: 'chuyen-hsg',
    grade: 9,
    title: 'Đề thi Chuyên Tiếng Anh Sở GD&ĐT Hà Nội (Tuyển chọn)',
    source: 'Sở GD&ĐT Hà Nội (Chuyên Anh vào 10)',
    year: 2025,
    minutes: 120,
    score_scale: 10,
    tags: ['Chuyên Anh', 'Hà Nội', 'Đảo ngữ', 'Word Form C1', 'Sentence Transform'],
    parts: [
      {
        label: 'I. Phonetics & Lexico-Grammar (B2–C1)',
        pts: '3,0 điểm',
        q: `1. Phonetics: A. ch<u>ao</u>s &nbsp; B. st<u>o</u>mach &nbsp; C. arch<u>i</u>tect &nbsp; D. ch<u>a</u>mpion (chú ý phát âm "ch")<br>2. Hardly ______ the speech when the microphone went dead.<br>3. The new regulation was brought ______ to curb plastic pollution.<br>4. I can\'t put up ______ that constant noise any longer.`,
        hints: ['Câu 1: chữ ch trong chaos, stomach, architect đọc /k/, còn champion đọc /tʃ/.', 'Câu 3: bring in (ban hành luật/quy định mới).'],
        sol: `1. <b>D (champion)</b> đọc /tʃ/; 3 từ kia đọc /k/.<br>2. <b>had he begun / had she started</b> (Đảo ngữ <i>Hardly + had + S + V3 + when</i>).<br>3. <b>in</b> (bring in = introduce a law/rule).<br>4. <b>with</b> (put up with = chịu đựng).`,
      },
      {
        label: 'II. Word Formation & Rewrite (Chuyên)',
        pts: '7,0 điểm',
        q: `<b>Word Form:</b><br>1. His essay was full of (accurate) ______ facts, so he lost many points.<br>2. Effective communication requires both fluency and (accurate) ______.<br><b>Rewrite using given word:</b><br>3. You shouldn\'t let your fear stop you from trying. (PREVENT)<br>→ Don\'t let _______________________.<br>4. People say that the temple was built in the 11th century. (SAID)<br>→ The temple _______________________.`,
        hints: ['1: Mang nghĩa tiêu cực "không chính xác" khiến mất điểm → inaccurate.', '4: Bị động kép quá khứ: The temple is said to have been built...'],
        sol: `1. <b>inaccurate</b>.<br>2. <b>accuracy</b>.<br>3. <b>Don\'t let your fear prevent you from trying.</b><br>4. <b>The temple is said to have been built in the 11th century.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Phát âm phụ âm ch', q: 'Chọn từ có chữ "ch" phát âm khác: A. chaos / B. stomach / C. architect / D. champion', choices: ['champion', 'chaos', 'stomach', 'architect'], ans: 0, sol: 'champion đọc /tʃ/; chaos, stomach, architect đọc /k/.' },
      { type: 'mc', topic: 'Phrasal Verb Chuyên', q: 'How can you put up ______ the heavy traffic noise outside your window?', choices: ['with', 'on', 'for', 'to'], ans: 0, sol: 'Cụm cố định: put up with = chịu đựng.' },
      { type: 'text', topic: 'Word Form C1 (Câu 2)', q: 'Cho danh từ của "accurate": In speaking tests, examiners check both fluency and ______.', ans: 'accuracy', sol: 'Danh từ độ chính xác của accurate là accuracy.' },
      { type: 'text', topic: 'Bị động kép', q: 'Hoàn thành: People say the temple was built in 1070. → The temple is said ______ built in 1070.', ans: 'to have been', sol: 'Động từ vế sau xảy ra trước (was built) nên dùng to have been + V3.' },
    ],
  },

  {
    id: 'en-chuyen-cnn',
    cat: 'chuyen-hsg',
    grade: 9,
    title: 'Đề thi Chuyên Ngoại Ngữ (CNN – ĐHNN ĐHQGHN)',
    source: 'Trường THPT Chuyên Ngoại Ngữ',
    year: 2025,
    minutes: 90,
    score_scale: 10,
    tags: ['Chuyên CNN', 'Idioms', 'Collocations', 'Transform'],
    parts: [
      {
        label: 'Part 1 · Vocabulary, Idioms & Collocations',
        pts: '5,0 điểm',
        q: `1. Although the project seemed daunting at first, everything fell into ______.<br>A. place &nbsp; B. line &nbsp; C. order &nbsp; D. track<br>2. She passed the oral interview with flying ______.<br>A. flags &nbsp; B. colours &nbsp; C. wings &nbsp; D. grades<br>3. It\'s no use ______ over spilt milk; focus on the next exam!`,
        hints: ['Idiom 1: "fall into place" (mọi thứ tự nhiên suôn sẻ vào guồng).', 'Idiom 2: "with flying colours" (với thành tích rực rỡ).', '3: It\'s no use + V-ing.'],
        sol: `1. <b>A (place)</b>.<br>2. <b>B (colours)</b>.<br>3. <b>crying</b> (Idiom: <i>crying over spilt milk</i>).`,
      },
      {
        label: 'Part 2 · Sentence Transformation',
        pts: '5,0 điểm',
        q: `1. I didn\'t realize how valuable time was until final exams approached. (ONLY)<br>→ Only when _______________________.<br>2. We owe our progress to our teacher\'s patient guidance. (IF)<br>→ If it _______________________.`,
        hints: ['1: Đảo ngữ ở mệnh đề chính: Only when final exams approached DID I realize...', '2: Điều kiện loại 3 phủ định giả định: If it hadn\'t been for...'],
        sol: `1. <b>Only when final exams approached did I realize how valuable time was.</b><br>2. <b>If it hadn\'t been for our teacher\'s patient guidance, we wouldn\'t have made such progress.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Idiom Chuyên CNN', q: 'Her daughter passed the Chuyên Ngoại Ngữ entrance exam with flying ______.', choices: ['colours', 'flags', 'wings', 'stars'], ans: 0, sol: 'Idiom: pass with flying colours = đỗ đạt xuất sắc.' },
      { type: 'mc', topic: 'Cấu trúc It\'s no use', q: 'It is no use ______ over spilt milk; learn from the mistake instead.', choices: ['crying', 'to cry', 'cry', 'cried'], ans: 0, sol: 'It is no use / no good + V-ing (vô ích khi làm gì).' },
      { type: 'text', topic: 'Đảo ngữ Only when', q: 'Hoàn thành: Only when he finished reading ______ he understand the plot.', ans: 'did', sol: 'Đảo ngữ với Only when nằm ở mệnh đề chính: did + S + V.' },
      { type: 'text', topic: 'Cấu trúc If it hadn\'t been for', q: 'Điền 1 từ: But ______ your timely advice, I would have made a serious mistake.', ans: 'for', sol: 'Cụm giả định: But for + N = If it hadn\'t been for + N (Nếu không có...).' },
    ],
  },

  {
    id: 'en-chuyen-sp',
    cat: 'chuyen-hsg',
    grade: 9,
    title: 'Đề thi Chuyên Anh THPT Chuyên ĐH Sư Phạm Hà Nội (Tuyển chọn)',
    source: 'Trường THPT Chuyên ĐHSP Hà Nội',
    year: 2025,
    minutes: 120,
    score_scale: 10,
    tags: ['Chuyên Sư Phạm', 'Phrasal Verbs', 'Error ID', 'Subjunctive'],
    parts: [
      {
        label: 'I. Grammar & Subjunctive Mood',
        pts: '5,0 điểm',
        q: `1. The principal insisted that every participant ______ (arrive) 15 minutes early.<br>2. Would you rather your brother ______ (stay) at home tonight?<br>3. He denied ______ (reveal) the secret to the opposing team.<br>4. She has a strong ______ (apt) for learning foreign languages.`,
        hints: ['1: Thức giả định sau insist that + S + V(nguyên thể).', '2: Would rather S1 + V(quá khứ giả định).'],
        sol: `1. <b>arrive / should arrive</b>.<br>2. <b>stayed</b>.<br>3. <b>having revealed / revealing</b>.<br>4. <b>aptitude</b> (năng khiếu bẩm sinh).`,
      },
      {
        label: 'II. Open Cloze & Rewrite',
        pts: '5,0 điểm',
        q: `1. You\'d better make ______ for lost study time by revising this weekend.<br>2. Little ______ she know that she had won the scholarship.`,
        hints: ['1: make up for (bù đắp cho).', '2: Đảo ngữ với Little đứng đầu câu.'],
        sol: `1. <b>up</b> (make up for).<br>2. <b>did</b> (Little + did + S + V).`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Thức giả định Would rather', q: 'It\'s getting late. I would rather you ______ home right now.', choices: ['went', 'go', 'will go', 'have gone'], ans: 0, sol: 'Cấu trúc ước/mong muốn người khác làm gì ở hiện tại: Would rather + S + V(quá khứ đơn).' },
      { type: 'mc', topic: 'Động từ deny', q: 'The boy denied ______ the classroom window during break time.', choices: ['breaking', 'to break', 'break', 'broke'], ans: 0, sol: 'deny + V-ing / having V3 (phủ nhận đã làm gì).' },
      { type: 'text', topic: 'Phrasal Verb 3 chữ', q: 'Điền 1 từ: I need to work hard to make ______ for the classes I missed.', ans: 'up', sol: 'make up for = bù đắp cho cái gì đã lỡ.' },
      { type: 'text', topic: 'Đảo ngữ Little', q: 'Hoàn thành: Little ______ they know that a surprise award was waiting for them.', ans: 'did', sol: 'Little + trợ động từ (did) + S + V nguyên thể.' },
    ],
  },

  {
    id: 'en-hsg-9',
    cat: 'chuyen-hsg',
    grade: 9,
    title: 'Đề thi Học sinh giỏi Tiếng Anh Lớp 9 cấp Tỉnh / Thành phố',
    source: 'Tuyển chọn đề HSG 9 cấp Tỉnh',
    year: 2025,
    minutes: 150,
    score_scale: 20,
    tags: ['HSG Lớp 9', 'Word Form', 'Cấu trúc So sánh', 'Open Cloze'],
    parts: [
      {
        label: 'I. Lexico-Grammar & Word Formation',
        pts: '10 điểm',
        q: `1. The more we learn about climate change, ______ (urgent) we see the need for action.<br>2. It was (responsibility) ______ of him to leave the campfire burning in the forest.<br>3. Rarely ______ such a breathtaking waterfall been photographed.`,
        hints: ['2: Đốt lửa trại trong rừng mà bỏ đi là "vô trách nhiệm" → irresponsible.', '3: Rarely + trợ động từ (has) + S + been V3.'],
        sol: `1. <b>the more urgently</b> (bổ nghĩa cho động từ <i>see</i>).<br>2. <b>irresponsible</b>.<br>3. <b>has</b>.`,
      },
      {
        label: 'II. Sentence Transformation',
        pts: '10 điểm',
        q: `1. I didn\'t succeed in convincing him to change his mind. (IN VAIN)<br>→ I tried _______________________.<br>2. It took her three hours to translate the short story.<br>→ She spent _______________________.`,
        hints: ['1: in vain = vô ích.', '2: It takes sb + time + to V ↔ Sb spend + time + V-ing.'],
        sol: `1. <b>I tried in vain to convince him to change his mind.</b><br>2. <b>She spent three hours translating the short story.</b>`,
      },
    ],
    quiz: [
      { type: 'text', topic: 'Word Form (Tiền tố ir-)', q: 'Cho dạng đúng của "responsible": It is ______ to throw plastic waste into the ocean.', ans: 'irresponsible', sol: 'Phản nghĩa của responsible thêm tiền tố ir- → irresponsible.' },
      { type: 'mc', topic: 'Đảo ngữ Rarely', q: 'Rarely ______ witnessed such dedication from a Grade 9 student.', choices: ['have I', 'I have', 'did I have', 'had I been'], ans: 0, sol: 'Đảo trợ động từ have lên trước I với trạng từ phủ định Rarely.' },
      { type: 'text', topic: 'Chuyển đổi It takes ↔ Spend', q: 'Hoàn thành: It took him two hours to write the essay. → He spent two hours ______ the essay.', ans: 'writing', sol: 'Cấu trúc: spend + thời gian + V-ing → writing.' },
      { type: 'mc', topic: 'Cụm cố định in vain', q: 'We searched everywhere for the missing key, but all our efforts were ______.', choices: ['in vain', 'on purpose', 'by chance', 'in time'], ans: 0, sol: 'in vain = vô ích, không thành công.' },
    ],
  },

  {
    id: 'en-hsg-8',
    cat: 'chuyen-hsg',
    grade: 8,
    title: 'Đề thi Học sinh giỏi Tiếng Anh Lớp 8 cấp Quận / Huyện',
    source: 'Tuyển chọn đề HSG Lớp 8',
    year: 2025,
    minutes: 120,
    score_scale: 20,
    tags: ['HSG Lớp 8', 'Phát âm', 'Động từ', 'Viết lại câu'],
    parts: [
      {
        label: 'I. Phonetics & Grammar',
        pts: '10 điểm',
        q: `1. Ethnic minorities in mountainous regions rely heavily ______ terrace farming.<br>2. Neither my parents nor my sister ______ (enjoy) crowded shopping malls.<br>3. Remember (bring) ______ your emergency kit before the storm hits.`,
        hints: ['1: rely on (phụ thuộc/dựa vào).', '2: Chia theo chủ ngữ gần nhất "my sister".'],
        sol: `1. <b>on</b>.<br>2. <b>enjoys</b>.<br>3. <b>to bring</b> (nhớ cần làm gì).`,
      },
      {
        label: 'II. Sentence Transformation',
        pts: '10 điểm',
        q: `1. Living in the countryside is more peaceful than living in the city.<br>→ Living in the city is not _______________________.<br>2. "Don\'t touch the wild plants," the ranger told us.<br>→ The ranger warned us _______________________.`,
        hints: ['1: So sánh không bằng (not as peaceful as).', '2: warn sb not to V.'],
        sol: `1. <b>Living in the city is not as peaceful as living in the countryside.</b><br>2. <b>The ranger warned us not to touch the wild plants.</b>`,
      },
    ],
    quiz: [
      { type: 'mc', topic: 'Giới từ động từ rely', q: 'Many coastal families rely ______ fishing for their daily income.', choices: ['on', 'in', 'with', 'at'], ans: 0, sol: 'rely on = phụ thuộc vào / dựa vào.' },
      { type: 'mc', topic: 'Hòa hợp Neither...nor', q: 'Neither Nam nor his classmate ______ the answer to this riddle.', choices: ['knows', 'know', 'are knowing', 'have known'], ans: 0, sol: 'Chia theo chủ ngữ gần động từ nhất: his classmate (số ít) → knows.' },
      { type: 'text', topic: 'Tường thuật câu mệnh lệnh', q: 'Hoàn thành: "Don\'t litter!" the guard told us. → The guard warned us not ______ litter.', ans: 'to', sol: 'Cấu trúc: warn sb (not) to V.' },
      { type: 'text', topic: 'So sánh không bằng', q: 'Hoàn thành: City life isn\'t ______ peaceful as village life.', ans: 'as', sol: 'Cấu trúc: not as/so + adj + as.', acceptExtra: ['so'] },
    ],
  },
];

export const REAL_EXAM_CATS = [
  { key: 'all', label: 'Tất cả (14 đề)', color: '#4f8cff' },
  { key: 'thi-that', label: 'Đề thi thật (4)', color: '#e5534b' },
  { key: 'thi-thu', label: 'Thi thử & Học kỳ (5)', color: '#2bb673' },
  { key: 'chuyen-hsg', label: 'Chuyên & HSG (5)', color: '#9b6cff' },
];

export const REAL_CAT_LABEL = {
  'thi-that': ['🏛️ Đề thi thật', '#e5534b'],
  'thi-thu': ['📝 Thi thử / Học kỳ', '#2bb673'],
  'chuyen-hsg': ['🏆 Chuyên & HSG', '#9b6cff'],
};

export const getRealExamById = (id) => REAL_EXAMS.find((e) => e.id === id);

export function buildRealExamQuiz(exam) {
  return (exam.quiz || []).map((q) => ({ ...q }));
}