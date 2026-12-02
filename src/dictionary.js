// Từ điển đa nghĩa Anh–Việt & Việt–Anh theo từng từ loại và ngữ cảnh sử dụng

export const POS_LABEL_VI = {
  n: 'Danh từ (n)',
  noun: 'Danh từ (n)',
  v: 'Động từ (v)',
  verb: 'Động từ (v)',
  adj: 'Tính từ (adj)',
  adjective: 'Tính từ (adj)',
  adv: 'Trạng từ (adv)',
  adverb: 'Trạng từ (adv)',
  prep: 'Giới từ (prep)',
  preposition: 'Giới từ (prep)',
  conj: 'Liên từ (conj)',
  conjunction: 'Liên từ (conj)',
  pron: 'Đại từ (pron)',
  pronoun: 'Đại từ (pron)',
  det: 'Từ hạn định (det)',
  determiner: 'Từ hạn định (det)',
  modal: 'Động từ khuyết thiếu',
  int: 'Thán từ (int)',
  interjection: 'Thán từ (int)',
  exclamation: 'Thán từ (int)',
  art: 'Mạo từ (art)',
  num: 'Số từ (num)',
  phr: 'Cụm từ (phr)',
  'v/n': 'Động từ & Danh từ',
  'adj/n': 'Tính từ & Danh từ',
  'n/v': 'Danh từ & Động từ',
  'adj/adv': 'Tính từ & Trạng từ',
};

// Danh sách từ đa nghĩa chi tiết: mỗi từ gồm IPA, nhiều nghĩa theo từng từ loại/trường hợp, ví dụ song ngữ & cụm hay gặp
export const MULTI_SENSE_DICT = {
  environment: {
    ipa: '/ɪnˈvaɪrənmənt/',
    senses: [
      { pos: 'n', ctx: 'Thiên nhiên · Sinh thái', vi: 'môi trường tự nhiên (đất, nước, không khí nơi con người & sinh vật sống)', en: 'We must protect the natural environment from pollution.', exVi: 'Chúng ta phải bảo vệ môi trường tự nhiên khỏi ô nhiễm.' },
      { pos: 'n', ctx: 'Học tập · Làm việc · Xã hội', vi: 'môi trường, hoàn cảnh sống / học tập / làm việc xung quanh', en: 'Our school builds a friendly learning environment for students.', exVi: 'Trường chúng tôi xây dựng môi trường học tập thân thiện cho học sinh.' },
      { pos: 'n', ctx: 'Tin học · Công nghệ', vi: 'môi trường hệ thống / phần mềm để chạy ứng dụng', en: 'Check the browser environment before testing the website.', exVi: 'Kiểm tra môi trường trình duyệt trước khi thử nghiệm trang web.' },
    ],
    phrases: [
      ['protect the environment', 'bảo vệ môi trường'],
      ['working / learning environment', 'môi trường làm việc / học tập'],
      ['environmental friendly (eco-friendly)', 'thân thiện với môi trường'],
    ],
  },
  run: {
    ipa: '/rʌn/',
    senses: [
      { pos: 'v', ctx: 'Vận động · Thể thao', vi: 'chạy, chạy bộ', en: 'I run in the park every morning to stay healthy.', exVi: 'Mình chạy bộ ở công viên mỗi sáng để giữ sức khỏe.' },
      { pos: 'v', ctx: 'Quản lý · Kinh doanh', vi: 'điều hành, quản lý (công ty, cửa hàng, lớp học, câu lạc bộ)', en: 'Her parents run a small traditional pho restaurant.', exVi: 'Bố mẹ cô ấy điều hành một quán phở truyền thống nhỏ.' },
      { pos: 'v', ctx: 'Máy móc · Công nghệ', vi: 'chạy, hoạt động, vận hành (máy, phần mềm, xe buýt)', en: 'This learning website runs smoothly on both phones and laptops.', exVi: 'Trang học tập này chạy mượt mà trên cả điện thoại và laptop.' },
      { pos: 'v', ctx: 'Chất lỏng · Thời gian', vi: 'chảy (nước, sông); kéo dài (vở kịch, chương trình)', en: 'The river runs peacefully through our village.', exVi: 'Con sông chảy êm đềm xuyên qua ngôi làng của chúng tôi.' },
      { pos: 'n', ctx: 'Lượt · Cuộc chạy', vi: 'cuộc chạy bộ; lượt vận hành / đợt chiếu', en: 'Let us go for a short run after school.', exVi: 'Tan học chúng ta đi chạy bộ một lát nhé.' },
    ],
    phrases: [
      ['run out of', 'cạn kiệt, hết sạch (tiền, thời gian, nước)'],
      ['run into somebody', 'tình cờ gặp lại ai đó'],
      ['in the long run', 'về lâu dài'],
    ],
  },
  book: {
    ipa: '/bʊk/',
    senses: [
      { pos: 'n', ctx: 'Đồ dùng học tập · Xuất bản', vi: 'quyển sách, cuốn sách, sách giáo khoa', en: 'Borrow an English storybook from the school library.', exVi: 'Hãy mượn một quyển truyện tiếng Anh ở thư viện trường.' },
      { pos: 'v', ctx: 'Du lịch · Nhà hàng · Vé', vi: 'đặt trước (vé máy bay, phòng khách sạn, bàn ăn, lịch hẹn)', en: 'We should book train tickets early before Tet holiday.', exVi: 'Chúng ta nên đặt vé tàu sớm trước kỳ nghỉ Tết.' },
      { pos: 'n', ctx: 'Thể thao (bóng đá)', vi: 'sổ ghi phạt (trọng tài rút thẻ phạt cầu thủ)', en: 'The referee booked the player for a rough foul.', exVi: 'Trọng tài đã rút thẻ phạt cầu thủ vì lỗi vào bóng thô bạo.' },
    ],
    phrases: [
      ['book a ticket / a room', 'đặt vé / đặt phòng'],
      ['comic book / textbook', 'truyện tranh / sách giáo khoa'],
      ['by the book', 'đúng theo quy tắc, bài bản'],
    ],
  },
  watch: {
    ipa: '/wɒtʃ/',
    senses: [
      { pos: 'v', ctx: 'Giải trí · Quan sát', vi: 'xem, theo dõi (TV, phim, trận đấu, biểu diễn)', en: 'My family often watches English cartoons together at night.', exVi: 'Gia đình tôi thường xem phim hoạt hình tiếng Anh cùng nhau vào buổi tối.' },
      { pos: 'v', ctx: 'Cảnh giác · Trông nom', vi: 'coi chừng, trông nom, để ý cẩn thận', en: 'Watch your step! The floor is wet.', exVi: 'Cẩn thận bước chân! Sàn nhà đang bị ướt đấy.' },
      { pos: 'n', ctx: 'Phụ kiện · Thời gian', vi: 'đồng hồ đeo tay (khác với clock là đồng hồ treo tường)', en: 'My father gave me a new smart watch on my birthday.', exVi: 'Bố tặng tôi một chiếc đồng hồ thông minh mới vào ngày sinh nhật.' },
    ],
    phrases: [
      ['watch out!', 'cẩn thận đấy! / coi chừng!'],
      ['watch over', 'chăm sóc, trông coi, bảo vệ'],
      ['keep watch', 'canh gác, theo dõi'],
    ],
  },
  present: {
    ipa: '/ˈpreznt/ (n, adj) · /prɪˈzent/ (v)',
    senses: [
      { pos: 'n', ctx: 'Quà tặng · Giao tiếp', vi: 'món quà, quà tặng (đọc nhấn âm 1: /ˈpreznt/)', en: 'I bought a lovely birthday present for my best friend.', exVi: 'Mình đã mua một món quà sinh nhật xinh xắn cho bạn thân.' },
      { pos: 'n', ctx: 'Thời gian · Ngữ pháp', vi: 'hiện tại, lúc này; thì hiện tại (Present Simple)', en: 'Live happily in the present and plan for the future.', exVi: 'Hãy sống vui vẻ ở hiện tại và lên kế hoạch cho tương lai.' },
      { pos: 'adj', ctx: 'Điểm danh · Trạng thái', vi: 'có mặt, hiện diện (trái nghĩa: absent - vắng mặt)', en: 'All forty students are present in English class today.', exVi: 'Cả bốn mươi học sinh hôm nay đều có mặt trong lớp Tiếng Anh.' },
      { pos: 'v', ctx: 'Thuyết trình · Trao tặng', vi: 'trình bày, thuyết trình; trao tặng (đọc nhấn âm 2: /prɪˈzent/)', en: 'Our group will present a poster about green energy.', exVi: 'Nhóm chúng tôi sẽ thuyết trình một áp phích về năng lượng xanh.' },
    ],
    phrases: [
      ['at present', 'hiện nay, vào lúc này'],
      ['for the present', 'tạm thời bây giờ'],
      ['present a report', 'trình bày báo cáo'],
    ],
  },
  right: {
    ipa: '/raɪt/',
    senses: [
      { pos: 'adj', ctx: 'Đúng sai · Học tập', vi: 'đúng, chính xác, hợp lý (trái nghĩa: wrong)', en: 'You gave the right answer to that grammar question.', exVi: 'Bạn đã đưa ra đáp án đúng cho câu hỏi ngữ pháp đó.' },
      { pos: 'adj', ctx: 'Phương hướng', vi: 'bên phải (trái nghĩa: left)', en: 'Turn right at the traffic lights to reach the museum.', exVi: 'Rẽ phải ở đèn giao thông để tới bảo tàng.' },
      { pos: 'n', ctx: 'Pháp luật · Xã hội', vi: 'quyền lợi, quyền (quyền con người, quyền học tập)', en: 'Every child has the right to go to school.', exVi: 'Mỗi trẻ em đều có quyền được đến trường.' },
      { pos: 'adv', ctx: 'Thời gian · Vị trí', vi: 'ngay lập tức, ngay tại (right now, right here)', en: 'Let us practise pronunciation right now!', exVi: 'Chúng ta hãy luyện phát âm ngay bây giờ nhé!' },
    ],
    phrases: [
      ['right now / right away', 'ngay bây giờ / ngay lập tức'],
      ['all right', 'ổn rồi, được thôi'],
      ['human rights', 'quyền con người'],
    ],
  },
  well: {
    ipa: '/wel/',
    senses: [
      { pos: 'adv', ctx: 'Kỹ năng · Chất lượng', vi: 'tốt, giỏi, thành thạo (bổ nghĩa cho động từ)', en: 'She speaks English very well and clearly.', exVi: 'Cô ấy nói tiếng Anh rất giỏi và rõ ràng.' },
      { pos: 'adj', ctx: 'Sức khỏe', vi: 'khỏe mạnh, ổn định (sau động từ be/feel)', en: 'Drink warm water and rest so you feel well soon.', exVi: 'Uống nước ấm và nghỉ ngơi để bạn sớm khỏe lại.' },
      { pos: 'n', ctx: 'Đời sống · Địa lý', vi: 'cái giếng (giếng nước, giếng dầu)', en: 'In the past, villagers fetched fresh water from a stone well.', exVi: 'Ngày xưa, dân làng lấy nước ngọt từ một chiếc giếng đá.' },
      { pos: 'int', ctx: 'Giao tiếp · Mở đầu câu', vi: 'chà, à, ừm (dùng để ngập ngừng hoặc bắt đầu ý mới)', en: 'Well, let me think about the best solution.', exVi: 'À, để mình nghĩ xem cách giải quyết nào hay nhất nhé.' },
    ],
    phrases: [
      ['as well (as)', 'cũng như, ngoài ra còn'],
      ['well-known', 'nổi tiếng (được nhiều người biết)'],
      ['get well soon', 'chúc mau khỏe lại'],
    ],
  },
  light: {
    ipa: '/laɪt/',
    senses: [
      { pos: 'n', ctx: 'Vật lý · Sinh hoạt', vi: 'ánh sáng; bóng đèn, ngọn đèn', en: 'Turn off the lights when you leave the classroom.', exVi: 'Tắt đèn khi bạn rời khỏi lớp học nhé.' },
      { pos: 'adj', ctx: 'Trọng lượng · Mức độ', vi: 'nhẹ (trọng lượng nhẹ; bữa ăn nhẹ; mưa nhỏ)', en: 'This backpack is very light and comfortable.', exVi: 'Chiếc ba lô này rất nhẹ và thoải mái.' },
      { pos: 'adj', ctx: 'Màu sắc', vi: 'nhạt (light blue = xanh nhạt)', en: 'I prefer a light blue shirt for summer.', exVi: 'Mình thích áo sơ mi màu xanh dương nhạt vào mùa hè.' },
      { pos: 'v', ctx: 'Hành động', vi: 'thắp sáng, bật đèn, châm lửa (quá khứ: lit)', en: 'Lanterns light up Hoi An ancient town at night.', exVi: 'Đèn lồng thắp sáng phố cổ Hội An vào ban đêm.' },
    ],
    phrases: [
      ['traffic lights', 'đèn giao thông'],
      ['light meal / snack', 'bữa ăn nhẹ'],
      ['bring to light', 'đưa ra ánh sáng, làm sáng tỏ'],
    ],
  },
  match: {
    ipa: '/mætʃ/',
    senses: [
      { pos: 'n', ctx: 'Thể thao', vi: 'trận đấu (bóng đá, cầu lông, quần vợt)', en: 'Our school team won the football match yesterday.', exVi: 'Đội tuyển trường mình đã thắng trận bóng đá hôm qua.' },
      { pos: 'v', ctx: 'Bài tập · Phối hợp', vi: 'nối cho khớp, ghép cặp; hợp với (quần áo, màu sắc)', en: 'Match each English word in column A with its meaning in column B.', exVi: 'Nối mỗi từ tiếng Anh ở cột A với nghĩa ở cột B.' },
      { pos: 'n', ctx: 'Đời sống', vi: 'que diêm; người/vật xứng đôi', en: 'Never let small children play with matches.', exVi: 'Đừng bao giờ để trẻ nhỏ nghịch que diêm.' },
    ],
    phrases: [
      ['football / tennis match', 'trận bóng đá / quần vợt'],
      ['match A with B', 'nối A với B'],
    ],
  },
  park: {
    ipa: '/pɑːk/',
    senses: [
      { pos: 'n', ctx: 'Địa điểm công cộng', vi: 'công viên, khu vui chơi cây xanh', en: 'Children love flying kites in the central park.', exVi: 'Trẻ em rất thích thả diều trong công viên trung tâm.' },
      { pos: 'v', ctx: 'Giao thông', vi: 'đỗ xe, gửi xe (ô tô, xe máy, xe đạp)', en: 'You must not park motorbikes on the pavement.', exVi: 'Bạn không được đỗ xe máy trên vỉa hè.' },
    ],
    phrases: [
      ['theme park / national park', 'công viên giải trí / vườn quốc gia'],
      ['car park / parking lot', 'bãi đỗ xe'],
    ],
  },
  bank: {
    ipa: '/bæŋk/',
    senses: [
      { pos: 'n', ctx: 'Tài chính · Dịch vụ', vi: 'ngân hàng', en: 'The bank is right across from the post office.', exVi: 'Ngân hàng nằm ngay đối diện bưu điện.' },
      { pos: 'n', ctx: 'Địa lý · Tự nhiên', vi: 'bờ sông, bờ hồ, bãi bồi', en: 'People are having a picnic on the river bank.', exVi: 'Mọi người đang dã ngoại trên bờ sông.' },
      { pos: 'n', ctx: 'Kho lưu trữ', vi: 'kho / ngân hàng dữ liệu, đề thi (question bank)', en: 'Students can practise with our online exam bank.', exVi: 'Học sinh có thể luyện tập với kho đề thi trực tuyến.' },
    ],
    phrases: [
      ['river bank', 'bờ sông'],
      ['bank account / piggy bank', 'tài khoản ngân hàng / ống heo tiết kiệm'],
    ],
  },
  make: {
    ipa: '/meɪk/',
    senses: [
      { pos: 'v', ctx: 'Chế tạo · Sáng tạo', vi: 'làm, chế tạo, tạo ra (mô hình, bánh, video)', en: 'He enjoys making wooden models in his free time.', exVi: 'Bạn ấy thích làm mô hình gỗ vào thời gian rảnh.' },
      { pos: 'v', ctx: 'Tác động · Cảm xúc', vi: 'khiến cho, làm cho ai thế nào (make + O + adj/V)', en: 'Soft music makes students feel relaxed.', exVi: 'Nhạc nhẹ nhàng khiến học sinh cảm thấy thư giãn.' },
      { pos: 'v', ctx: 'Quyết định · Nỗ lực', vi: 'đưa ra (quyết định, kế hoạch, lỗi sai)', en: 'Do not be afraid to make mistakes when speaking English.', exVi: 'Đừng ngại mắc lỗi khi tập nói tiếng Anh.' },
    ],
    phrases: [
      ['make a decision / mistake', 'đưa ra quyết định / mắc lỗi'],
      ['make friends with', 'kết bạn với'],
      ['make up one’s mind', 'quyết định'],
    ],
  },
  take: {
    ipa: '/teɪk/',
    senses: [
      { pos: 'v', ctx: 'Hành động · Di chuyển', vi: 'cầm, lấy, mang theo; đưa ai đi đâu', en: 'Take an umbrella with you because it may rain.', exVi: 'Hãy mang theo ô vì trời có thể mưa đấy.' },
      { pos: 'v', ctx: 'Thời gian', vi: 'mất, tốn (bao nhiêu thời gian: It takes ...)', en: 'It takes me fifteen minutes to cycle to school.', exVi: 'Mình mất 15 phút để đạp xe tới trường.' },
      { pos: 'v', ctx: 'Học tập · Giao thông · Ảnh', vi: 'làm bài thi (take a test); đi xe (take a bus); chụp ảnh (take a photo)', en: 'Grade 9 students will take an entrance exam in June.', exVi: 'Học sinh lớp 9 sẽ làm bài thi tuyển sinh vào tháng Sáu.' },
    ],
    phrases: [
      ['take care of', 'chăm sóc, giữ gìn'],
      ['take part in', 'tham gia vào'],
      ['take off', 'cất cánh (máy bay); cởi ra (áo/mũ)'],
    ],
  },
  get: {
    ipa: '/ɡet/',
    senses: [
      { pos: 'v', ctx: 'Nhận · Đạt được', vi: 'nhận được, đạt được, mua được (điểm cao, quà, vé)', en: 'How did you get such a high score in English?', exVi: 'Làm sao bạn đạt được điểm cao môn Tiếng Anh thế?' },
      { pos: 'v', ctx: 'Trạng thái · Thay đổi', vi: 'trở nên, trở thành (get tired, get dark, get better)', en: 'Pronunciation gets easier when you listen daily.', exVi: 'Phát âm trở nên dễ hơn khi bạn nghe mỗi ngày.' },
      { pos: 'v', ctx: 'Di chuyển · Hiểu', vi: 'tới nơi (get home); hiểu ý (I got it!)', en: 'Got it, thank you for explaining the grammar rule!', exVi: 'Em hiểu rồi, cảm ơn cô đã giải thích quy tắc ngữ pháp ạ!' },
    ],
    phrases: [
      ['get up', 'thức dậy'],
      ['get on well with', 'hòa thuận với ai'],
      ['get over', 'vượt qua (khó khăn / ốm bệnh)'],
    ],
  },
  give: {
    ipa: '/ɡɪv/',
    senses: [
      { pos: 'v', ctx: 'Trao tặng · Cung cấp', vi: 'tặng, đưa cho, phát cho', en: 'Please give me your notebook for a minute.', exVi: 'Cho mình mượn quyển vở một phút nhé.' },
      { pos: 'v', ctx: 'Thuyết trình · Lời khuyên', vi: 'đưa ra (lời khuyên, ví dụ, bài thuyết trình)', en: 'Our teacher always gives helpful examples.', exVi: 'Cô giáo luôn đưa ra những ví dụ rất hữu ích.' },
    ],
    phrases: [
      ['give up', 'từ bỏ'],
      ['give back', 'trả lại'],
      ['give a hand', 'giúp đỡ một tay'],
    ],
  },
  play: {
    ipa: '/pleɪ/',
    senses: [
      { pos: 'v', ctx: 'Thể thao · Trò chơi', vi: 'chơi (thể thao, trò chơi: play badminton, play chess)', en: 'Boys and girls play volleyball in the schoolyard.', exVi: 'Các bạn nam nữ chơi bóng chuyền ở sân trường.' },
      { pos: 'v', ctx: 'Âm nhạc · Thiết bị', vi: 'chơi (nhạc cụ: play the guitar); phát (nhạc, video, âm thanh)', en: 'Click the button to play the native voice.', exVi: 'Bấm nút để phát giọng đọc bản ngữ.' },
      { pos: 'n', ctx: 'Sân khấu · Văn học', vi: 'vở kịch; sự vui chơi', en: 'Our class performed a short English play.', exVi: 'Lớp tôi đã biểu diễn một vở kịch ngắn bằng tiếng Anh.' },
    ],
    phrases: [
      ['play a role / part in', 'đóng vai trò trong'],
      ['play the piano / guitar', 'chơi đàn piano / ghi-ta (thường có "the")'],
    ],
  },
  work: {
    ipa: '/wɜːk/',
    senses: [
      { pos: 'v', ctx: 'Nghề nghiệp · Học tập', vi: 'làm việc, công tác, học tập chăm chỉ', en: 'My sister works as a software engineer in Ha Noi.', exVi: 'Chị gái tôi làm kỹ sư phần mềm ở Hà Nội.' },
      { pos: 'v', ctx: 'Máy móc · Phương pháp', vi: 'hoạt động tốt, có hiệu quả, phát huy tác dụng', en: 'The microphone works properly now!', exVi: 'Micro bây giờ đã hoạt động ổn định rồi!' },
      { pos: 'n', ctx: 'Công việc · Tác phẩm', vi: 'công việc (danh từ không đếm được); tác phẩm nghệ thuật (a work of art)', en: 'Checking every test takes a lot of hard work.', exVi: 'Kiểm tra từng bài thi đòi hỏi rất nhiều công sức.' },
    ],
    phrases: [
      ['work out', 'tập thể dục; tìm ra cách giải'],
      ['homework / housework', 'bài tập về nhà / việc nhà'],
    ],
  },
  study: {
    ipa: '/ˈstʌdi/',
    senses: [
      { pos: 'v', ctx: 'Học đường', vi: 'học tập, ôn bài, nghiên cứu môn học', en: 'We study English three times a week.', exVi: 'Chúng em học Tiếng Anh ba buổi một tuần.' },
      { pos: 'n', ctx: 'Nghiên cứu · Phòng ốc', vi: 'ngành học / công trình nghiên cứu; phòng đọc sách', en: 'A new study shows that listening daily boosts memory.', exVi: 'Một nghiên cứu mới cho thấy nghe mỗi ngày giúp tăng trí nhớ.' },
    ],
    phrases: [
      ['study hard', 'học hành chăm chỉ'],
      ['case study', 'nghiên cứu tình huống'],
    ],
  },
  school: {
    ipa: '/skuːl/',
    senses: [
      { pos: 'n', ctx: 'Giáo dục', vi: 'trường học, buổi học, giờ học (at school, after school)', en: 'Students wear uniforms when going to school.', exVi: 'Học sinh mặc đồng phục khi đến trường.' },
      { pos: 'n', ctx: 'Sinh vật học', vi: 'đàn (cá, cá heo: a school of fish)', en: 'We saw a colourful school of fish near the coral reef.', exVi: 'Chúng tôi thấy một đàn cá sặc sỡ gần rạn san hô.' },
    ],
    phrases: [
      ['secondary / high school', 'trường THCS / trường THPT'],
      ['after-school club', 'câu lạc bộ ngoại khóa sau giờ học'],
    ],
  },
  close: {
    ipa: '/kləʊz/ (v) · /kləʊs/ (adj, adv)',
    senses: [
      { pos: 'v', ctx: 'Hành động (/kləʊz/)', vi: 'đóng lại, khép lại, kết thúc (cửa, sách, cửa hàng)', en: 'Please close the window before turning on the air conditioner.', exVi: 'Hãy đóng cửa sổ trước khi bật điều hòa.' },
      { pos: 'adj', ctx: 'Khoảng cách · Tình cảm (/kləʊs/)', vi: 'gần gũi, thân thiết (close friend); sát bên', en: 'Mai and Vy have been close friends since Grade 6.', exVi: 'Mai và Vy là bạn thân từ hồi lớp 6.' },
    ],
    phrases: [
      ['close to', 'gần với (về vị trí hoặc tình cảm)'],
      ['close friend', 'bạn thân thiết'],
    ],
  },
  live: {
    ipa: '/lɪv/ (v) · /laɪv/ (adj, adv)',
    senses: [
      { pos: 'v', ctx: 'Cư trú · Đời sống (/lɪv/)', vi: 'sống, sinh sống, cư ngụ', en: 'Millions of people live in Ho Chi Minh City.', exVi: 'Hàng triệu người sinh sống tại Thành phố Hồ Chí Minh.' },
      { pos: 'adj', ctx: 'Truyền hình · Sự kiện (/laɪv/)', vi: 'trực tiếp, phát sóng trực tiếp (live stream, live show); còn sống', en: 'We watched the football final live on television.', exVi: 'Chúng tôi xem trực tiếp trận chung kết bóng đá trên truyền hình.' },
    ],
    phrases: [
      ['live on', 'sống dựa vào / tiếp tục tồn tại'],
      ['live stream', 'phát trực tiếp'],
    ],
  },
  spring: {
    ipa: '/sprɪŋ/',
    senses: [
      { pos: 'n', ctx: 'Mùa trong năm', vi: 'mùa xuân', en: 'Peach blossoms bloom beautifully in spring.', exVi: 'Hoa đào nở rực rỡ vào mùa xuân.' },
      { pos: 'n', ctx: 'Địa lý · Cơ khí', vi: 'suối nước nóng/khoáng; cái lò xo', en: 'My family visited a natural hot spring in Hoa Binh.', exVi: 'Gia đình tôi đã đến thăm suối nước nóng tự nhiên ở Hòa Bình.' },
      { pos: 'v', ctx: 'Chuyển động', vi: 'bật dậy, nhảy vọt lên', en: 'The cat sprang onto the table.', exVi: 'Con mèo nhảy phóc lên bàn.' },
    ],
    phrases: [
      ['hot spring', 'suối nước nóng'],
      ['spring roll', 'nem rán / chả giò'],
    ],
  },
  fine: {
    ipa: '/faɪn/',
    senses: [
      { pos: 'adj', ctx: 'Sức khỏe · Thời tiết', vi: 'khỏe mạnh, ổn; đẹp trời (fine weather)', en: 'I am fine, thank you. How about you?', exVi: 'Mình khỏe, cảm ơn bạn. Còn bạn thì sao?' },
      { pos: 'adj', ctx: 'Chất lượng · Kích thước', vi: 'tinh xảo, mịn (fine sand); xuất sắc (fine arts)', en: 'The museum displays Vietnamese fine arts.', exVi: 'Bảo tàng trưng bày các tác phẩm mỹ thuật Việt Nam.' },
      { pos: 'n', ctx: 'Luật lệ · Giao thông', vi: 'tiền phạt, mức phạt (pay a fine)', en: 'Drivers have to pay a heavy fine if they run a red light.', exVi: 'Tài xế phải nộp phạt nặng nếu vượt đèn đỏ.' },
    ],
    phrases: [
      ['pay a fine', 'nộp tiền phạt'],
      ['fine arts', 'mỹ thuật'],
    ],
  },
  mean: {
    ipa: '/miːn/',
    senses: [
      { pos: 'v', ctx: 'Ngôn ngữ · Giải thích', vi: 'có nghĩa là, mang ý nghĩa; muốn nói tới', en: 'What does this English idiom mean in Vietnamese?', exVi: 'Thành ngữ tiếng Anh này có nghĩa là gì trong tiếng Việt?' },
      { pos: 'v', ctx: 'Dự định', vi: 'cố ý, có ý định (mean to do something)', en: 'Sorry, I did not mean to hurt your feelings.', exVi: 'Xin lỗi, mình không cố ý làm bạn buồn đâu.' },
      { pos: 'adj', ctx: 'Tính cách', vi: 'keo kiệt, ích kỷ, xấu tính', en: 'Never be mean to new students in your class.', exVi: 'Đừng bao giờ đối xử xấu tính với bạn mới trong lớp.' },
    ],
    phrases: [
      ['mean to do sth', 'có ý định làm gì'],
      ['by all means', 'chắc chắn rồi, bằng mọi cách'],
    ],
  },
  point: {
    ipa: '/pɔɪnt/',
    senses: [
      { pos: 'n', ctx: 'Ý kiến · Thi cử · Địa điểm', vi: 'ý chính, quan điểm; điểm số; địa điểm / thời điểm', en: 'You raised a very good point during the discussion.', exVi: 'Bạn đã nêu một ý rất hay trong buổi thảo luận.' },
      { pos: 'v', ctx: 'Hành động', vi: 'chỉ tay, trỏ vào, hướng về', en: 'Point to the correct picture on the board.', exVi: 'Hãy chỉ vào bức tranh đúng trên bảng.' },
    ],
    phrases: [
      ['point out', 'chỉ ra, vạch ra'],
      ['from my point of view', 'theo quan điểm của tôi'],
    ],
  },
  break: {
    ipa: '/breɪk/',
    senses: [
      { pos: 'v', ctx: 'Vật lý · Quy tắc', vi: 'làm vỡ, làm gãy, hỏng; vi phạm (luật lệ, lời hứa)', en: 'Be careful not to break the ceramic vase!', exVi: 'Cẩn thận kẻo làm vỡ chiếc bình gốm nhé!' },
      { pos: 'n', ctx: 'Học đường · Nghỉ ngơi', vi: 'giờ ra chơi, giờ giải lao, kỳ nghỉ ngắn', en: 'Students often chat in the yard during break time.', exVi: 'Học sinh thường trò chuyện ngoài sân trong giờ ra chơi.' },
    ],
    phrases: [
      ['break down', 'bị hỏng (máy/xe); suy sụp'],
      ['take a break', 'nghỉ giải lao một chút'],
      ['break a record', 'phá kỷ lục'],
    ],
  },
  turn: {
    ipa: '/tɜːn/',
    senses: [
      { pos: 'v', ctx: 'Phương hướng · Biến đổi', vi: 'rẽ, quay đầu; chuyển sang, trở nên', en: 'Leaves turn yellow and red in autumn.', exVi: 'Lá cây chuyển sang màu vàng và đỏ vào mùa thu.' },
      { pos: 'n', ctx: 'Thứ tự · Ngã rẽ', vi: 'lượt của ai (It is your turn); chỗ rẽ', en: 'Wait for your turn in the queue.', exVi: 'Hãy đợi tới lượt mình khi xếp hàng.' },
    ],
    phrases: [
      ['turn on / turn off', 'bật lên / tắt đi'],
      ['turn down', 'vặn nhỏ lại; từ chối lời mời'],
      ['take turns', 'lần lượt, thay phiên nhau'],
    ],
  },
  call: {
    ipa: '/kɔːl/',
    senses: [
      { pos: 'v', ctx: 'Liên lạc · Giao tiếp', vi: 'gọi điện thoại; gọi to', en: 'Call me when you get home safely.', exVi: 'Gọi cho mình khi bạn về đến nhà an toàn nhé.' },
      { pos: 'v', ctx: 'Đặt tên · Gọi tên', vi: 'gọi là, đặt tên là', en: 'What do you call this traditional dish in English?', exVi: 'Món ăn truyền thống này gọi bằng tiếng Anh là gì?' },
      { pos: 'n', ctx: 'Cuộc gọi', vi: 'cuộc gọi điện thoại; tiếng kêu', en: 'I missed a phone call from my tutor.', exVi: 'Mình bị lỡ một cuộc điện thoại từ cô gia sư.' },
    ],
    phrases: [
      ['call off', 'hủy bỏ (cuộc họp, trận đấu)'],
      ['call for', 'kêu gọi, đòi hỏi'],
    ],
  },
  save: {
    ipa: '/seɪv/',
    senses: [
      { pos: 'v', ctx: 'Tiền bạc · Tài nguyên', vi: 'tiết kiệm, để dành (tiền, điện, nước, thời gian)', en: 'Turn off unused taps to save clean water.', exVi: 'Khóa vòi nước khi không dùng để tiết kiệm nước sạch.' },
      { pos: 'v', ctx: 'Bảo vệ · Tin học', vi: 'cứu sống, bảo vệ; lưu tệp trên máy tính', en: 'Click Save to keep your progress on the cloud.', exVi: 'Bấm Lưu để giữ tiến độ học của bạn trên đám mây.' },
    ],
    phrases: [
      ['save energy / water', 'tiết kiệm năng lượng / nước'],
      ['save up for', 'dành dụm tiền để mua gì'],
    ],
  },
  keep: {
    ipa: '/kiːp/',
    senses: [
      { pos: 'v', ctx: 'Sở hữu · Duy trì', vi: 'giữ lại, giữ gìn; duy trì trạng thái (keep calm, keep fit)', en: 'Play sports regularly to keep fit and healthy.', exVi: 'Chơi thể thao đều đặn để giữ dáng và khỏe mạnh.' },
      { pos: 'v', ctx: 'Thói quen · Nuôi trồng', vi: 'tiếp tục làm gì (keep + V-ing); nuôi thú cưng', en: 'Keep practising! Your English sounds much more natural.', exVi: 'Cứ tiếp tục luyện tập nhé! Tiếng Anh của bạn nghe tự nhiên hơn nhiều rồi.' },
    ],
    phrases: [
      ['keep in touch with', 'giữ liên lạc với'],
      ['keep quiet / calm', 'giữ im lặng / bình tĩnh'],
    ],
  },
  pass: {
    ipa: '/pɑːs/',
    senses: [
      { pos: 'v', ctx: 'Thi cử', vi: 'đậu, vượt qua kỳ thi (trái nghĩa: fail)', en: 'She studied hard and passed the Grade 10 entrance exam.', exVi: 'Bạn ấy học chăm chỉ và đã đỗ kỳ thi vào lớp 10.' },
      { pos: 'v', ctx: 'Di chuyển · Chuyển đồ', vi: 'đi ngang qua; chuyển / đưa hộ (pass the salt); trôi qua (thời gian)', en: 'Could you pass me the dictionary, please?', exVi: 'Bạn chuyển giúp mình quyển từ điển với được không?' },
      { pos: 'n', ctx: 'Giấy thông hành · Địa lý', vi: 'vé thông hành / thẻ ra vào; con đèo trên núi', en: 'Hai Van Pass offers stunning views of the sea.', exVi: 'Đèo Hải Vân có cảnh biển tuyệt đẹp.' },
    ],
    phrases: [
      ['pass down', 'truyền lại (nghề thủ công, truyền thống qua các thế hệ)'],
      ['pass away', 'qua đời (nói giảm nói tránh)'],
    ],
  },
  miss: {
    ipa: '/mɪs/',
    senses: [
      { pos: 'v', ctx: 'Tình cảm', vi: 'nhớ nhung, nhớ (người thân, quê hương)', en: 'I really miss my grandparents when studying away from home.', exVi: 'Mình rất nhớ ông bà khi đi học xa nhà.' },
      { pos: 'v', ctx: 'Giao thông · Cơ hội', vi: 'bị lỡ (xe buýt, chuyến tàu, buổi học); sút trượt', en: 'Hurry up or we will miss the morning bus!', exVi: 'Nhanh lên kẻo chúng ta lỡ chuyến xe buýt buổi sáng mất!' },
      { pos: 'n', ctx: 'Xưng hô', vi: 'cô (dùng trước họ tên phụ nữ chưa lập gia đình: Miss Lan)', en: 'Miss Lan teaches us English pronunciation.', exVi: 'Cô Lan dạy chúng em phát âm Tiếng Anh.' },
    ],
    phrases: [
      ['miss the bus / train', 'lỡ xe buýt / tàu'],
      ['never miss a chance', 'không bao giờ bỏ lỡ cơ hội'],
    ],
  },
  train: {
    ipa: '/treɪn/',
    senses: [
      { pos: 'n', ctx: 'Giao thông', vi: 'tàu hỏa, xe lửa', en: 'Travelling by train allows us to admire green fields.', exVi: 'Đi du lịch bằng tàu hỏa giúp ta ngắm những cánh đồng xanh.' },
      { pos: 'v', ctx: 'Thể thao · Nghề nghiệp', vi: 'đào tạo, huấn luyện, rèn luyện kỹ năng', en: 'Athletes train every day before the competition.', exVi: 'Các vận động viên tập luyện mỗi ngày trước giải đấu.' },
    ],
    phrases: [
      ['catch a train', 'bắt chuyến tàu'],
      ['train hard', 'tập luyện chăm chỉ'],
    ],
  },
  letter: {
    ipa: '/ˈletə/',
    senses: [
      { pos: 'n', ctx: 'Bưu chính · Giao tiếp', vi: 'bức thư, thư từ', en: 'Write a thank-you letter to your teacher.', exVi: 'Hãy viết một bức thư cảm ơn thầy cô giáo của em.' },
      { pos: 'n', ctx: 'Chữ viết · Ngôn ngữ', vi: 'chữ cái trong bảng chữ cái (A, B, C...)', en: 'There are twenty-six letters in the English alphabet.', exVi: 'Có 26 chữ cái trong bảng chữ cái tiếng Anh.' },
    ],
    phrases: [
      ['capital letter', 'chữ cái viết hoa'],
      ['pen pal letter', 'thư gửi bạn qua thư'],
    ],
  },
  kind: {
    ipa: '/kaɪnd/',
    senses: [
      { pos: 'adj', ctx: 'Tính cách', vi: 'tử tế, tốt bụng, thân thiện', en: 'Thank you! That is very kind of you to help me.', exVi: 'Cảm ơn bạn! Bạn thật tốt bụng khi giúp đỡ mình.' },
      { pos: 'n', ctx: 'Phân loại', vi: 'loại, hạng, kiểu (what kind of ...)', en: 'What kind of music do you like listening to?', exVi: 'Bạn thích nghe thể loại nhạc nào?' },
    ],
    phrases: [
      ['kind of', 'hơi hơi / có vẻ; loại gì đó'],
      ['all kinds of', 'đủ mọi thể loại'],
    ],
  },
  sound: {
    ipa: '/saʊnd/',
    senses: [
      { pos: 'n', ctx: 'Âm thanh · Ngữ âm', vi: 'âm thanh, tiếng động; âm vị phát âm', en: 'Listen carefully to the difference between the two vowel sounds.', exVi: 'Hãy nghe kỹ sự khác nhau giữa hai âm nguyên âm này.' },
      { pos: 'v', ctx: 'Cảm nhận qua thính giác', vi: 'nghe có vẻ như (sound good, sound natural)', en: 'Saturday afternoon sounds wonderful!', exVi: 'Chiều thứ Bảy nghe thật tuyệt đấy!' },
      { pos: 'adj', ctx: 'Sức khỏe · Lý trí', vi: 'lành mạnh, đúng đắn; ngủ say (sound asleep)', en: 'A sound mind in a sound body.', exVi: 'Một tinh thần minh mẫn trong một cơ thể khỏe mạnh.' },
    ],
    phrases: [
      ['sound like', 'nghe giống như'],
      ['safe and sound', 'bình an vô sự'],
    ],
  },
  time: {
    ipa: '/taɪm/',
    senses: [
      { pos: 'n', ctx: 'Đồng hồ · Lịch trình', vi: 'thời gian, thì giờ (không đếm được); giờ giấc', en: 'Good time management helps students avoid exam stress.', exVi: 'Quản lý thời gian tốt giúp học sinh tránh căng thẳng thi cử.' },
      { pos: 'n', ctx: 'Số lần', vi: 'lần (one time, three times a week)', en: 'I read that English passage three times.', exVi: 'Mình đã đọc đoạn văn tiếng Anh đó ba lần.' },
      { pos: 'n', ctx: 'Thời đại · Thời kỳ', vi: 'thời đại, kỷ nguyên (modern times)', en: 'Life has changed rapidly in modern times.', exVi: 'Cuộc sống đã thay đổi nhanh chóng trong thời đại hiện đại.' },
    ],
    phrases: [
      ['on time / in time', 'đúng giờ / kịp lúc'],
      ['at the same time', 'cùng một lúc'],
      ['from time to time', 'thỉnh thoảng'],
    ],
  },
  way: {
    ipa: '/weɪ/',
    senses: [
      { pos: 'n', ctx: 'Đường đi · Chỉ đường', vi: 'con đường, lối đi (the way to the station)', en: 'Excuse me, can you show me the way to the post office?', exVi: 'Xin lỗi, chú có thể chỉ cháu đường tới bưu điện không ạ?' },
      { pos: 'n', ctx: 'Phương pháp · Cách thức', vi: 'cách làm, phương pháp, thói quen', en: 'Listening to native audio is a smart way to learn English.', exVi: 'Nghe audio bản ngữ là một cách học tiếng Anh thông minh.' },
    ],
    phrases: [
      ['by the way', 'nhân tiện đây'],
      ['on the way', 'trên đường đi'],
      ['in a friendly way', 'một cách thân thiện'],
    ],
  },
  schedule: {
    ipa: '/ˈʃedjuːl/ (Anh-Anh) · /ˈskedʒuːl/ (Anh-Mỹ)',
    senses: [
      { pos: 'n', ctx: 'Học tập · Công việc', vi: 'thời khóa biểu, lịch trình, kế hoạch theo giờ', en: 'Check your study schedule for this week.', exVi: 'Kiểm tra lịch học tuần này của bạn nhé.' },
      { pos: 'v', ctx: 'Tổ chức sự kiện', vi: 'lên lịch, ấn định thời gian cho việc gì', en: 'The English speaking contest is scheduled for Friday.', exVi: 'Cuộc thi nói tiếng Anh được lên lịch vào thứ Sáu.' },
    ],
    phrases: [
      ['on schedule', 'đúng tiến độ, đúng lịch trình'],
      ['ahead of / behind schedule', 'sớm hơn / trễ hơn lịch hẹn'],
    ],
  },
  clear: {
    ipa: '/klɪə/',
    senses: [
      { pos: 'adj', ctx: 'Âm thanh · Ý nghĩa', vi: 'rõ ràng, rành mạch, dễ hiểu; trong trẻo (trời quang, nước trong)', en: 'Try to pronounce every ending sound with a clear voice.', exVi: 'Hãy cố gắng phát âm từng âm cuối bằng giọng rõ ràng.' },
      { pos: 'v', ctx: 'Dọn dẹp', vi: 'dọn sạch, xóa sạch, làm thoáng', en: 'Students helped clear the rubbish from the beach.', exVi: 'Các học sinh đã giúp dọn sạch rác trên bãi biển.' },
    ],
    phrases: [
      ['clear up', 'dọn dẹp gọn gàng; trời hửng nắng'],
      ['loud and clear', 'to và rõ ràng'],
    ],
  },
  free: {
    ipa: '/friː/',
    senses: [
      { pos: 'adj', ctx: 'Thời gian', vi: 'rảnh rỗi, không bận việc (free time)', en: 'What do you enjoy doing in your free time?', exVi: 'Bạn thích làm gì vào thời gian rảnh?' },
      { pos: 'adj', ctx: 'Chi phí', vi: 'miễn phí, không mất tiền', en: 'This online English dictionary is completely free for students.', exVi: 'Từ điển tiếng Anh trực tuyến này hoàn toàn miễn phí cho học sinh.' },
      { pos: 'adj', ctx: 'Tự do', vi: 'tự do, không bị ràng buộc', en: 'Birds fly free in the blue sky.', exVi: 'Những chú chim bay tự do trên bầu trời xanh.' },
    ],
    phrases: [
      ['feel free to ...', 'đừng ngại / cứ tự nhiên làm gì'],
      ['for free', 'miễn phí'],
    ],
  },
  hard: {
    ipa: '/hɑːd/',
    senses: [
      { pos: 'adj', ctx: 'Độ khó · Vật lý', vi: 'khó khăn (hard exercise); cứng rắn (trái nghĩa: soft)', en: 'Some English idioms are hard to remember at first.', exVi: 'Một số thành ngữ tiếng Anh lúc đầu hơi khó nhớ.' },
      { pos: 'adv', ctx: 'Nỗ lực · Thời tiết', vi: 'chăm chỉ, hết sức (study hard); mưa/gió to (rain hard)', en: 'She works hard every day to win a scholarship.', exVi: 'Bạn ấy học tập chăm chỉ mỗi ngày để giành học bổng.' },
    ],
    phrases: [
      ['hardly (adv)', 'hầu như không (khác hẳn nghĩa "chăm chỉ" của hard!)'],
      ['hard-working', 'chăm chỉ, siêng năng'],
    ],
  },
  fast: {
    ipa: '/fɑːst/',
    senses: [
      { pos: 'adj/adv', ctx: 'Tốc độ', vi: 'nhanh, mau lẹ (vừa là tính từ vừa là trạng từ — không thêm -ly)', en: 'Do not speak too fast when talking with beginners.', exVi: 'Đừng nói quá nhanh khi trò chuyện với người mới học.' },
      { pos: 'n/v', ctx: 'Ăn uống · Sức khỏe', vi: 'nhịn ăn, ăn chay / kiêng ăn theo khung giờ', en: 'Athletes avoid fast food before big matches.', exVi: 'Vận động viên tránh đồ ăn nhanh trước các trận đấu lớn.' },
    ],
    phrases: [
      ['fast food', 'đồ ăn nhanh'],
      ['fast asleep', 'ngủ say sưa'],
    ],
  },
  interest: {
    ipa: '/ˈɪntrəst/',
    senses: [
      { pos: 'n', ctx: 'Sở thích · Tâm lý', vi: 'sự quan tâm, niềm hứng thú, sở thích', en: 'Reading stories develops a strong interest in English.', exVi: 'Đọc truyện giúp phát triển niềm hứng thú với tiếng Anh.' },
      { pos: 'n', ctx: 'Tài chính · Lợi ích', vi: 'tiền lãi ngân hàng; quyền lợi chung', en: 'Banks pay yearly interest on savings accounts.', exVi: 'Ngân hàng trả tiền lãi hằng năm cho tài khoản tiết kiệm.' },
      { pos: 'v', ctx: 'Thu hút', vi: 'làm ai thấy thích thú, thu hút sự chú ý', en: 'Science experiments always interest curious students.', exVi: 'Thí nghiệm khoa học luôn thu hút các học sinh tò mò.' },
    ],
    phrases: [
      ['places of interest', 'danh lam thắng cảnh'],
      ['take an interest in', 'có hứng thú, quan tâm tới'],
    ],
  },
  experience: {
    ipa: '/ɪkˈspɪəriəns/',
    senses: [
      { pos: 'n', ctx: 'Kỹ năng (Không đếm được)', vi: 'kinh nghiệm tích lũy (trong công việc, học tập)', en: 'Our English teacher has ten years of teaching experience.', exVi: 'Cô giáo Tiếng Anh của chúng tôi có 10 năm kinh nghiệm giảng dạy.' },
      { pos: 'n', ctx: 'Trải nghiệm (Đếm được)', vi: 'một trải nghiệm, sự từng trải đáng nhớ', en: 'Camping in Cuc Phuong forest was an unforgettable experience.', exVi: 'Cắm trại ở rừng Cúc Phương là một trải nghiệm khó quên.' },
      { pos: 'v', ctx: 'Trải qua', vi: 'trải qua, nếm trải (cảm xúc, thời tiết, thay đổi)', en: 'Teenagers sometimes experience pressure before exams.', exVi: 'Thanh thiếu niên đôi khi trải qua áp lực trước các kỳ thi.' },
    ],
    phrases: [
      ['hands-on experience', 'kinh nghiệm thực tế'],
      ['learn from experience', 'rút kinh nghiệm'],
    ],
  },
  culture: {
    ipa: '/ˈkʌltʃə/',
    senses: [
      { pos: 'n', ctx: 'Xã hội · Du lịch', vi: 'nền văn hóa, phong tục tập quán', en: 'Travelling abroad helps us understand different cultures.', exVi: 'Đi du lịch nước ngoài giúp chúng ta hiểu các nền văn hóa khác nhau.' },
      { pos: 'n', ctx: 'Nghệ thuật · Đời sống', vi: 'văn hóa nghệ thuật, lối sống văn minh', en: 'Reading culture is encouraged in every school.', exVi: 'Văn hóa đọc được khuyến khích ở mọi trường học.' },
    ],
    phrases: [
      ['cultural heritage / exchange', 'di sản văn hóa / giao lưu văn hóa'],
      ['traditional culture', 'văn hóa truyền thống'],
    ],
  },
  subject: {
    ipa: '/ˈsʌbdʒɪkt/',
    senses: [
      { pos: 'n', ctx: 'Giáo dục', vi: 'môn học ở trường (English, Maths, History)', en: 'What is your favourite subject at secondary school?', exVi: 'Môn học yêu thích của bạn ở trường THCS là gì?' },
      { pos: 'n', ctx: 'Ngữ pháp · Giao tiếp', vi: 'chủ ngữ trong câu; chủ đề bàn luận', en: 'The verb must agree with the subject in English grammar.', exVi: 'Động từ phải hòa hợp với chủ ngữ trong ngữ pháp tiếng Anh.' },
      { pos: 'adj', ctx: 'Tình huống', vi: 'dễ bị ảnh hưởng / phụ thuộc vào (subject to)', en: 'Outdoor games are subject to weather conditions.', exVi: 'Các trò chơi ngoài trời phụ thuộc vào điều kiện thời tiết.' },
    ],
    phrases: [
      ['change the subject', 'đổi chủ đề câu chuyện'],
      ['compulsory subject', 'môn học bắt buộc'],
    ],
  },
  character: {
    ipa: '/ˈkærəktə/',
    senses: [
      { pos: 'n', ctx: 'Văn học · Phim ảnh', vi: 'nhân vật (trong truyện, phim, vở kịch)', en: 'Who is your favourite character in Harry Potter?', exVi: 'Ai là nhân vật bạn yêu thích nhất trong Harry Potter?' },
      { pos: 'n', ctx: 'Con người · Nét riêng', vi: 'tính cách, phẩm chất; bản sắc riêng', en: 'Group activities help build strong character and teamwork.', exVi: 'Hoạt động nhóm giúp rèn tính cách vững vàng và làm việc nhóm.' },
      { pos: 'n', ctx: 'Chữ viết · Tin học', vi: 'ký tự, chữ cái (trên bàn phím, mật khẩu)', en: 'A password should have at least eight characters.', exVi: 'Mật khẩu nên có ít nhất 8 ký tự.' },
    ],
    phrases: [
      ['main character', 'nhân vật chính'],
      ['in character', 'đúng với tính cách thường thấy'],
    ],
  },
  address: {
    ipa: '/əˈdres/',
    senses: [
      { pos: 'n', ctx: 'Liên lạc · Bưu chính', vi: 'địa chỉ nhà, địa chỉ email / trang web', en: 'Please write your home address clearly on the form.', exVi: 'Vui lòng ghi rõ địa chỉ nhà vào biểu mẫu.' },
      { pos: 'v', ctx: 'Giải quyết · Phát biểu', vi: 'giải quyết (một vấn đề); phát biểu trước đám đông', en: 'Schools must address bullying seriously.', exVi: 'Nhà trường cần giải quyết nghiêm túc vấn đề bắt nạt học đường.' },
    ],
    phrases: [
      ['email / web address', 'địa chỉ email / địa chỉ web'],
      ['address a problem', 'giải quyết một vấn đề'],
    ],
  },
  fair: {
    ipa: '/feə/',
    senses: [
      { pos: 'adj', ctx: 'Ứng xử · Điểm số', vi: 'công bằng, hợp lý, không thiên vị', en: 'A fair teacher treats all students equally.', exVi: 'Một giáo viên công bằng đối xử bình đẳng với mọi học sinh.' },
      { pos: 'adj', ctx: 'Ngoại hình · Thời tiết', vi: 'sáng màu (tóc/da sáng); đẹp trời, tạnh ráo', en: 'The weather looks fair enough for a picnic.', exVi: 'Thời tiết trông khá đẹp để đi dã ngoại.' },
      { pos: 'n', ctx: 'Sự kiện', vi: 'hội chợ, triển lãm (book fair, job fair)', en: 'Our school holds an annual book fair in April.', exVi: 'Trường chúng tôi tổ chức hội chợ sách hằng năm vào tháng Tư.' },
    ],
    phrases: [
      ['book fair / science fair', 'hội chợ sách / hội chợ khoa học'],
      ['fair play', 'chơi đẹp, công bằng'],
    ],
  },
  fan: {
    ipa: '/fæn/',
    senses: [
      { pos: 'n', ctx: 'Đồ gia dụng', vi: 'cái quạt (quạt điện, quạt giấy)', en: 'Switch on the electric fan because the room is warm.', exVi: 'Bật quạt điện lên vì trong phòng hơi nóng.' },
      { pos: 'n', ctx: 'Thể thao · Giải trí', vi: 'người hâm mộ, cổ động viên', en: 'Thousands of fans cheered loudly at My Dinh Stadium.', exVi: 'Hàng nghìn người hâm mộ đã cổ vũ vang dội tại Sân vận động Mỹ Đình.' },
    ],
    phrases: [
      ['be a big fan of ...', 'rất thích, là fan cứng của...'],
      ['ceiling fan / electric fan', 'quạt trần / quạt điện'],
    ],
  },
  note: {
    ipa: '/nəʊt/',
    senses: [
      { pos: 'n', ctx: 'Học tập · Giao tiếp', vi: 'ghi chú, lời nhắn ngắn; tờ tiền giấy; nốt nhạc', en: 'Take notes carefully while listening to the lecture.', exVi: 'Ghi chép cẩn thận trong khi nghe giảng bài.' },
      { pos: 'v', ctx: 'Chú ý', vi: 'chú ý, nhận xét, lưu tâm tới', en: 'Note that the pronunciation changes when adding -ed.', exVi: 'Lưu ý rằng cách phát âm thay đổi khi thêm đuôi -ed.' },
    ],
    phrases: [
      ['take notes', 'ghi chép bài'],
      ['bank note', 'tiền giấy'],
    ],
  },
  order: {
    ipa: '/ˈɔːdə/',
    senses: [
      { pos: 'v', ctx: 'Nhà hàng · Mua sắm', vi: 'gọi món ăn; đặt mua hàng; ra lệnh', en: 'Would you like to order beef pho or bun cha?', exVi: 'Bạn muốn gọi phở bò hay bún chả?' },
      { pos: 'n', ctx: 'Sắp xếp · Trật tự', vi: 'thứ tự, trình tự; trật tự xã hội; đơn đặt hàng', en: 'Arrange the words in alphabetical order.', exVi: 'Sắp xếp các từ theo thứ tự bảng chữ cái.' },
    ],
    phrases: [
      ['in order to + V', 'để mà (chỉ mục đích)'],
      ['out of order', 'bị hỏng (máy móc, thang máy)'],
    ],
  },
  ring: {
    ipa: '/rɪŋ/',
    senses: [
      { pos: 'n', ctx: 'Trang sức · Thể thao', vi: 'chiếc nhẫn; vòng tròn; võ đài', en: 'The Olympic flag has five interlocking rings.', exVi: 'Lá cờ Olympic có năm vòng tròn lồng vào nhau.' },
      { pos: 'v', ctx: 'Âm thanh · Điện thoại', vi: 'reo (chuông, điện thoại); gọi điện cho ai', en: 'The school bell rings at seven o’clock sharp.', exVi: 'Chuông trường reo đúng 7 giờ sáng.' },
    ],
    phrases: [
      ['give someone a ring', 'gọi điện cho ai'],
      ['ring back', 'gọi lại'],
    ],
  },
  sign: {
    ipa: '/saɪn/',
    senses: [
      { pos: 'n', ctx: 'Giao thông · Dấu hiệu', vi: 'biển báo giao thông, bảng hiệu; dấu hiệu', en: 'Follow the road signs when cycling in the city.', exVi: 'Tuân theo biển báo đường bộ khi đi xe đạp trong thành phố.' },
      { pos: 'v', ctx: 'Giấy tờ · Tài khoản', vi: 'ký tên; đăng nhập / đăng ký', en: 'Parents need to sign the permission slip.', exVi: 'Phụ huynh cần ký vào giấy đồng ý.' },
    ],
    phrases: [
      ['sign in / sign up', 'đăng nhập / đăng ký tài khoản'],
      ['traffic sign', 'biển báo giao thông'],
    ],
  },
  check: {
    ipa: '/tʃek/',
    senses: [
      { pos: 'v', ctx: 'Kiểm tra', vi: 'kiểm tra, rà soát, tra cứu lại cho chính xác', en: 'Always check your answers before submitting the test.', exVi: 'Luôn kiểm tra lại đáp án trước khi nộp bài thi.' },
      { pos: 'n', ctx: 'Thanh toán · Y tế', vi: 'hóa đơn (Anh-Mỹ); tờ séc; cuộc kiểm tra sức khỏe', en: 'A regular health check helps detect problems early.', exVi: 'Kiểm tra sức khỏe định kỳ giúp phát hiện vấn đề sớm.' },
    ],
    phrases: [
      ['check in / check out', 'làm thủ tục nhận phòng, sân bay / trả phòng'],
      ['check up', 'kiểm tra tổng quát'],
    ],
  },
  change: {
    ipa: '/tʃeɪndʒ/',
    senses: [
      { pos: 'v', ctx: 'Biến đổi · Mua sắm', vi: 'thay đổi, biến đổi; đổi đồ, thay quần áo', en: 'Green habits can slowly change our community.', exVi: 'Thói quen xanh có thể dần thay đổi cộng đồng của chúng ta.' },
      { pos: 'n', ctx: 'Sự thay đổi · Tiền bạc', vi: 'sự thay đổi (climate change); tiền lẻ, tiền thối lại', en: 'Here is your change and the receipt.', exVi: 'Đây là tiền thừa và hóa đơn của bạn.' },
    ],
    phrases: [
      ['climate change', 'biến đổi khí hậu'],
      ['change one’s mind', 'thay đổi quyết định'],
    ],
  },
  help: {
    ipa: '/help/',
    senses: [
      { pos: 'v', ctx: 'Hỗ trợ', vi: 'giúp đỡ, hỗ trợ ai làm gì', en: 'Good dictionaries help students understand words deeply.', exVi: 'Từ điển tốt giúp học sinh hiểu sâu từng từ vựng.' },
      { pos: 'n', ctx: 'Sự trợ giúp', vi: 'sự giúp đỡ, cứu trợ', en: 'Thank you for your kind help!', exVi: 'Cảm ơn sự giúp đỡ tận tình của bạn!' },
    ],
    phrases: [
      ['cannot help + V-ing', 'không thể nhịn / không thể ngừng làm gì'],
      ['help out', 'giúp một tay khi bận rộn'],
    ],
  },
  love: {
    ipa: '/lʌv/',
    senses: [
      { pos: 'v', ctx: 'Tình cảm · Sở thích', vi: 'yêu thương; rất thích làm gì (love + V-ing / to V)', en: 'I love learning English through songs and dialogues.', exVi: 'Mình rất thích học tiếng Anh qua bài hát và hội thoại.' },
      { pos: 'n', ctx: 'Tình cảm · Quần vợt', vi: 'tình yêu thương; điểm 0 trong môn quần vợt (tennis)', en: 'Love for family gives us strength.', exVi: 'Tình yêu gia đình tiếp thêm sức mạnh cho chúng ta.' },
    ],
    phrases: [
      ['fall in love with', 'yêu mến, say mê điều gì'],
      ['with love', 'gửi lời yêu thương (cuối thư)'],
    ],
  },
  good: {
    ipa: '/ɡʊd/',
    senses: [
      { pos: 'adj', ctx: 'Chất lượng · Năng lực', vi: 'tốt, hay, giỏi (be good at + môn học/kỹ năng)', en: 'Nam is very good at solving maths puzzles.', exVi: 'Nam rất giỏi giải các câu đố toán học.' },
      { pos: 'adj', ctx: 'Đạo đức · Lợi ích', vi: 'ngoan ngoãn, tử tế; có lợi cho (be good for health)', en: 'Fresh vegetables are good for your health.', exVi: 'Rau củ tươi rất tốt cho sức khỏe của bạn.' },
      { pos: 'n', ctx: 'Kinh tế (Số nhiều: goods)', vi: 'lợi ích chung; hàng hóa (goods)', en: 'Local goods are sold at the weekend market.', exVi: 'Hàng hóa địa phương được bán tại chợ cuối tuần.' },
    ],
    phrases: [
      ['be good at', 'giỏi về môn gì / lĩnh vực gì'],
      ['be good for', 'tốt cho, có lợi cho'],
    ],
  },
  beautiful: {
    ipa: '/ˈbjuːtɪfl/',
    senses: [
      { pos: 'adj', ctx: 'Cảnh vật · Nghệ thuật', vi: 'đẹp, xinh đẹp, tuyệt mỹ (phong cảnh, tranh, âm thanh)', en: 'Ha Long Bay is famous for its beautiful limestone islands.', exVi: 'Vịnh Hạ Long nổi tiếng với những hòn đảo đá vôi tuyệt đẹp.' },
      { pos: 'adj', ctx: 'Tấm lòng · Thời tiết', vi: 'cao đẹp (tâm hồn, hành động); đẹp trời', en: 'Helping elders is a beautiful gesture.', exVi: 'Giúp đỡ người lớn tuổi là một cử chỉ cao đẹp.' },
    ],
    phrases: [
      ['beautiful scenery / voice', 'cảnh đẹp / giọng nói hay'],
    ],
  },
  pronunciation: {
    ipa: '/prəˌnʌnsiˈeɪʃn/',
    senses: [
      { pos: 'n', ctx: 'Ngôn ngữ học', vi: 'cách phát âm, sự phát âm chuẩn một từ hay ngôn ngữ', en: 'Practising the 44 IPA sounds improves your pronunciation fast.', exVi: 'Luyện 44 âm IPA giúp cải thiện phát âm của bạn rất nhanh.' },
    ],
    phrases: [
      ['standard pronunciation', 'phát âm chuẩn'],
      ['pronounce clearly', 'phát âm rõ ràng'],
    ],
  },
  step: {
    ipa: '/step/',
    senses: [
      { pos: 'n', ctx: 'Chuyển động · Quy trình', vi: 'bước chân; bậc thang; từng bước thực hiện', en: 'Follow the instructions step by step.', exVi: 'Làm theo hướng dẫn từng bước một.' },
      { pos: 'v', ctx: 'Hành động', vi: 'bước đi, dẫm lên', en: 'Please step carefully off the bus.', exVi: 'Vui lòng bước xuống xe buýt cẩn thận.' },
    ],
    phrases: [
      ['step by step', 'từng bước một'],
      ['take steps to ...', 'thực hiện các biện pháp để...'],
    ],
  },
  rock: {
    ipa: '/rɒk/',
    senses: [
      { pos: 'n', ctx: 'Địa chất · Âm nhạc', vi: 'đá, tảng đá; nhạc rock', en: 'Waves crashed gently against the coastal rocks.', exVi: 'Những con sóng vỗ nhẹ vào ghềnh đá ven biển.' },
      { pos: 'v', ctx: 'Chuyển động', vi: 'đung đưa, rung lắc nhẹ (ru em bé, động đất)', en: 'The mother gently rocked the baby to sleep.', exVi: 'Người mẹ khẽ đung đưa ru em bé ngủ.' },
    ],
    phrases: [
      ['rock climbing', 'môn leo núi đá'],
      ['rock music', 'nhạc rock'],
    ],
  },
  water: {
    ipa: '/ˈwɔːtə/',
    senses: [
      { pos: 'n', ctx: 'Tự nhiên · Đồ uống', vi: 'nước (nước uống, sông biển)', en: 'Drink enough clean water every day.', exVi: 'Uống đủ nước sạch mỗi ngày.' },
      { pos: 'v', ctx: 'Làm vườn · Sinh hoạt', vi: 'tưới nước (cây, hoa); chảy nước mắt / thèm thuồng', en: 'My grandfather waters the garden every afternoon.', exVi: 'Ông nội tưới vườn cây mỗi buổi chiều.' },
    ],
    phrases: [
      ['fresh / tap water', 'nước ngọt / nước máy'],
      ['water the plants', 'tưới cây'],
    ],
  },
  hand: {
    ipa: '/hænd/',
    senses: [
      { pos: 'n', ctx: 'Cơ thể · Đồng hồ', vi: 'bàn tay; kim đồng hồ (hour hand, minute hand)', en: 'Raise your hand if you know the answer.', exVi: 'Giơ tay lên nếu em biết đáp án nhé.' },
      { pos: 'v', ctx: 'Trao · Nộp', vi: 'đưa tận tay, trao, nộp (hand in bài tập)', en: 'Hand in your homework before nine o’clock.', exVi: 'Nộp bài tập về nhà trước chín giờ nhé.' },
    ],
    phrases: [
      ['hand in', 'nộp bài / nộp giấy tờ'],
      ['hand out', 'phát ra (đề thi, tờ rơi)'],
      ['on the other hand', 'mặt khác thì'],
    ],
  },
  head: {
    ipa: '/hed/',
    senses: [
      { pos: 'n', ctx: 'Cơ thể · Vai trò', vi: 'cái đầu; người đứng đầu, trưởng nhóm (head teacher)', en: 'Wear a helmet to protect your head when cycling.', exVi: 'Đội mũ bảo hiểm để bảo vệ đầu khi đi xe đạp.' },
      { pos: 'v', ctx: 'Di chuyển · Dẫn đầu', vi: 'tiến về phía, đi tới (head for); dẫn đầu', en: 'We are heading straight for the city library.', exVi: 'Chúng tôi đang đi thẳng tới thư viện thành phố.' },
    ],
    phrases: [
      ['head teacher / headmaster', 'hiệu trưởng'],
      ['from head to toe', 'từ đầu đến chân'],
    ],
  },
  face: {
    ipa: '/feɪs/',
    senses: [
      { pos: 'n', ctx: 'Cơ thể · Bề mặt', vi: 'khuôn mặt; mặt ngoài (mặt đồng hồ, mặt núi)', en: 'Wash your face with cool water in the morning.', exVi: 'Rửa mặt bằng nước mát vào buổi sáng.' },
      { pos: 'v', ctx: 'Tình huống · Hướng', vi: 'đối mặt với (áp lực, thử thách); hướng mặt về phía', en: 'Teenagers often face exam pressure.', exVi: 'Học sinh đôi khi phải đối mặt với áp lực thi cử.' },
    ],
    phrases: [
      ['face to face', 'trực tiếp, mặt đối mặt'],
      ['face a challenge', 'đối mặt với thử thách'],
    ],
  },
  place: {
    ipa: '/pleɪs/',
    senses: [
      { pos: 'n', ctx: 'Địa điểm · Thứ hạng', vi: 'nơi chốn, địa điểm; chỗ ngồi; vị trí xếp hạng (first place)', en: 'Da Lat is a peaceful place to visit in summer.', exVi: 'Đà Lạt là một nơi yên bình để ghé thăm vào mùa hè.' },
      { pos: 'v', ctx: 'Hành động', vi: 'đặt, để ở vị trí nào đó', en: 'Place your books neatly on the shelf.', exVi: 'Xếp sách vở gọn gàng lên giá sách nhé.' },
    ],
    phrases: [
      ['take place', 'diễn ra, được tổ chức'],
      ['in the first place', 'ngay từ đầu'],
    ],
  },
  part: {
    ipa: '/pɑːt/',
    senses: [
      { pos: 'n', ctx: 'Thành phần · Kịch nghệ', vi: 'phần, bộ phận; vai diễn; phụ tùng', en: 'Speaking practice is an important part of the lesson.', exVi: 'Luyện nói là một phần quan trọng của bài học.' },
      { pos: 'v', ctx: 'Chia tách', vi: 'tách ra, rẽ (tóc); chia tay', en: 'The crowd parted to let the ambulance pass.', exVi: 'Đám đông rẽ ra để xe cứu thương đi qua.' },
    ],
    phrases: [
      ['take part in', 'tham gia vào'],
      ['for the most part', 'phần lớn, đa số'],
    ],
  },
  line: {
    ipa: '/laɪn/',
    senses: [
      { pos: 'n', ctx: 'Hình học · Xếp hàng · Văn bản', vi: 'đường thẳng; dòng chữ / dòng thơ; hàng người xếp hàng', en: 'Stand in a neat line before entering the hall.', exVi: 'Đứng thành hàng ngay ngắn trước khi vào hội trường.' },
      { pos: 'n', ctx: 'Giao thông · Viễn thông', vi: 'tuyến đường (bus line, metro line); đường dây điện thoại / mạng', en: 'Hold the line please, I will connect you shortly.', exVi: 'Vui lòng giữ máy, tôi sẽ kết nối cho bạn ngay.' },
    ],
    phrases: [
      ['wait in line', 'xếp hàng chờ đợi'],
      ['online / offline', 'trực tuyến / ngoại tuyến'],
    ],
  },
  plan: {
    ipa: '/plæn/',
    senses: [
      { pos: 'n', ctx: 'Dự định · Kiến trúc', vi: 'kế hoạch, dự định; bản vẽ thiết kế', en: 'What is your study plan for the weekend?', exVi: 'Kế hoạch học tập cuối tuần của bạn là gì?' },
      { pos: 'v', ctx: 'Lên kế hoạch', vi: 'dự định, lên kế hoạch (plan to + V)', en: 'We plan to visit the History Museum on Sunday.', exVi: 'Chúng tôi dự định thăm Bảo tàng Lịch sử vào Chủ Nhật.' },
    ],
    phrases: [
      ['make a plan', 'lập kế hoạch'],
      ['according to plan', 'theo đúng kế hoạch'],
    ],
  },
  set: {
    ipa: '/set/',
    senses: [
      { pos: 'v', ctx: 'Cài đặt · Thiên nhiên', vi: 'đặt, cài đặt, thiết lập (đồng hồ, mục tiêu); lặn (mặt trời)', en: 'Set an alarm for six o’clock tomorrow morning.', exVi: 'Đặt báo thức lúc 6 giờ sáng mai nhé.' },
      { pos: 'n', ctx: 'Bộ đồ · Toán học', vi: 'bộ (bộ ấm chén, bộ câu hỏi); tập hợp (Toán học)', en: 'A full set of chess pieces was on the table.', exVi: 'Một bộ quân cờ vua đầy đủ đặt trên bàn.' },
    ],
    phrases: [
      ['set off / set out', 'khởi hành, lên đường'],
      ['set up', 'thiết lập, thành lập'],
    ],
  },
  put: {
    ipa: '/pʊt/',
    senses: [
      { pos: 'v', ctx: 'Vị trí', vi: 'đặt, để ở đâu đó', en: 'Put your dictionary back into your schoolbag.', exVi: 'Cất quyển từ điển lại vào cặp sách nhé.' },
      { pos: 'v', ctx: 'Diễn đạt', vi: 'bày tỏ, diễn đạt bằng lời', en: 'She knows how to put complex ideas into simple words.', exVi: 'Cô ấy biết cách diễn đạt ý phức tạp bằng từ ngữ đơn giản.' },
    ],
    phrases: [
      ['put on', 'mặc vào, đội vào'],
      ['put off', 'trì hoãn, hoãn lại'],
      ['put up with', 'chịu đựng'],
    ],
  },
  go: {
    ipa: '/ɡəʊ/',
    senses: [
      { pos: 'v', ctx: 'Di chuyển · Hoạt động', vi: 'đi, di chuyển; đi tham gia hoạt động (go swimming, go shopping)', en: 'I usually go to school by bicycle.', exVi: 'Mình thường đi học bằng xe đạp.' },
      { pos: 'v', ctx: 'Trạng thái', vi: 'trở nên, chuyển sang (go bad = ôi thiu; go wrong = trục trặc)', en: 'Something went wrong with the old voice speaker.', exVi: 'Chiếc loa đọc cũ bị trục trặc một chút.' },
      { pos: 'n', ctx: 'Lượt · Nỗ lực', vi: 'lượt thử, lần làm (have a go)', en: 'Have a go at reading this sentence aloud!', exVi: 'Hãy thử đọc to câu này lên xem nào!' },
    ],
    phrases: [
      ['go on', 'tiếp tục; diễn ra'],
      ['go over', 'ôn lại, kiểm tra kỹ lại'],
      ['go out', 'đi chơi; tắt (đèn, lửa)'],
    ],
  },
  come: {
    ipa: '/kʌm/',
    senses: [
      { pos: 'v', ctx: 'Di chuyển · Thời gian', vi: 'đến, đi tới; sắp tới (in the coming days)', en: 'Come and join our English speaking club!', exVi: 'Hãy đến tham gia câu lạc bộ nói Tiếng Anh cùng bọn mình nhé!' },
      { pos: 'v', ctx: 'Kết quả', vi: 'trở thành, đạt được (come true = thành hiện thực)', en: 'With hard work, your dream will come true.', exVi: 'Với sự chăm chỉ, ước mơ của bạn sẽ thành hiện thực.' },
    ],
    phrases: [
      ['come across', 'tình cờ gặp / bắt gặp'],
      ['come up with', 'nghĩ ra (ý tưởng, giải pháp)'],
      ['come back', 'quay trở lại'],
    ],
  },
};

export function stripViAccents(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

export function looksLikeVietnamese(text) {
  const s = String(text || '').trim();
  if (!s) return false;
  // Có dấu thanh / nguyên âm đặc trưng tiếng Việt hoặc đ/Đ
  return /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(s);
}

const dictApiCache = new Map();
const dictApiInflight = new Map();

// Tra từ điển Anh–Anh chuẩn (api.dictionaryapi.dev) kèm định nghĩa & ví dụ từng từ loại, rồi hỗ trợ dịch nghĩa sang tiếng Việt
export async function fetchOxfordLikeDetails(word, translateFn) {
  const clean = String(word || '').trim().toLowerCase();
  if (!/^[a-z]{2,32}(?:-[a-z]{1,12})?$/.test(clean)) return null;
  if (dictApiCache.has(clean)) return dictApiCache.get(clean);
  if (dictApiInflight.has(clean)) return dictApiInflight.get(clean);
  if (typeof fetch !== 'function' || (typeof location !== 'undefined' && location.protocol === 'file:')) return null;

  const task = (async () => {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, { signal: ctrl?.signal });
      if (!res.ok) {
        dictApiCache.set(clean, null);
        return null;
      }
      const json = await res.json();
      const entries = Array.isArray(json) ? json : [];
      if (!entries.length) {
        dictApiCache.set(clean, null);
        return null;
      }

      let ipaText = '';
      const rawSenses = [];
      const synonymsSet = new Set();

      for (const ent of entries) {
        if (!ipaText) {
          ipaText = (ent.phonetics || []).map((p) => p?.text).find(Boolean) || ent.phonetic || '';
        }
        for (const m of ent.meanings || []) {
          const pos = String(m.partOfSpeech || '').toLowerCase();
          for (const syn of m.synonyms || []) synonymsSet.add(syn);
          for (const d of (m.definitions || []).slice(0, 2)) {
            if (!d?.definition) continue;
            rawSenses.push({
              pos,
              defEn: d.definition,
              en: d.example || '',
            });
            for (const ds of d.synonyms || []) synonymsSet.add(ds);
            if (rawSenses.length >= 6) break;
          }
          if (rawSenses.length >= 6) break;
        }
        if (rawSenses.length >= 6) break;
      }

      const capped = rawSenses.slice(0, 5);
      // Dịch các định nghĩa & ví dụ nổi bật sang tiếng Việt song song (nếu có hàm translateFn)
      let senses = capped.map((s) => ({ ...s, vi: '', exVi: '' }));
      if (typeof translateFn === 'function' && capped.length) {
        senses = await Promise.all(capped.map(async (s) => {
          const [viDef, exVi] = await Promise.all([
            translateFn(s.defEn, 'en', 'vi'),
            s.en ? translateFn(s.en, 'en', 'vi') : Promise.resolve(''),
          ]);
          return {
            pos: s.pos,
            ctx: POS_LABEL_VI[s.pos] || s.pos,
            defEn: s.defEn,
            vi: viDef || s.defEn,
            en: s.en,
            exVi: exVi || '',
          };
        }));
      }

      const out = {
        word: clean,
        ipa: ipaText,
        senses,
        synonyms: [...synonymsSet].slice(0, 8),
      };
      dictApiCache.set(clean, out);
      return out;
    } catch (e) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  })().finally(() => dictApiInflight.delete(clean));

  dictApiInflight.set(clean, task);
  return task;
}
