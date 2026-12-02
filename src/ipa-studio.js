// Phòng Phát âm 44 âm IPA · Flashcard 3D · Hội thoại Nam/Nữ & Luyện Nghe Nói · Nghe chép chính tả
import { GRADES, ALL } from './content.js';
import {
  speak, speakDialogue, speakPassage, stopSpeak,
  getAccent, setAccent, getGender, setGender,
  getRate, setRate, getVoiceUri, setVoiceUri,
  listEnglishVoices, onVoicesChanged, hasNaturalVoice,
  fetchNativeWordAudio, getCachedNativeAudioUrl, playNativeWord, splitSentences,
  recognitionSupported, startSpeakingCheck, stopSpeakingCheck,
} from './speech.js';
import { getVocabKnown, toggleVocabKnown } from './auth.js';
import { esc, normEn } from './util.js';
import {
  POS_LABEL_VI, looksLikeVietnamese, searchViToEn, loadDetailedWordEntry,
  transcribeText, translateEnToViOnline, translateViToEnOnline, getCachedViToEnTranslation,
} from './phonetics.js';

export const IPA_DATA = {
  vowels: [
    ['/iː/', 'see /siː/', 'Cười nhẹ, kéo dài âm "i"', 'see'],
    ['/ɪ/', 'sit /sɪt/', 'Ngắn, thả lỏng môi', 'sit'],
    ['/ʊ/', 'book /bʊk/', 'Tròn môi nhẹ, ngắn', 'book'],
    ['/uː/', 'moon /muːn/', 'Chu môi tròn, kéo dài "u"', 'moon'],
    ['/e/', 'bed /bed/', 'Mở vừa như "e" tiếng Việt', 'bed'],
    ['/ə/', 'teacher /ˈtiːtʃə/', 'Âm ơ ngắn, thả lỏng hoàn toàn', 'teacher'],
    ['/ɜː/', 'bird /bɜːd/', 'Âm ơ dài, hơi cong đầu lưỡi', 'bird'],
    ['/ɔː/', 'door /dɔː/', 'Tròn môi sâu, kéo dài "o"', 'door'],
    ['/æ/', 'cat /kæt/', 'Mở rộng hàm xuống dưới (a-e)', 'cat'],
    ['/ʌ/', 'cup /kʌp/', 'Ngắn, dứt khoát từ giữa cổ', 'cup'],
    ['/ɑː/', 'car /kɑː/', 'Mở rộng miệng, kéo dài "a"', 'car'],
    ['/ɒ/', 'hot /hɒt/', 'Tròn môi ngắn, dứt khoát', 'hot'],
  ],
  diphthongs: [
    ['/ɪə/', 'near /nɪə/', 'Từ /ɪ/ lướt nhẹ về /ə/', 'near'],
    ['/eɪ/', 'say /seɪ/', 'Từ /e/ lướt lên /ɪ/', 'say'],
    ['/ʊə/', 'tour /tʊə/', 'Từ /ʊ/ lướt về /ə/', 'tour'],
    ['/ɔɪ/', 'boy /bɔɪ/', 'Từ /ɔ/ lướt lên /ɪ/', 'boy'],
    ['/əʊ/', 'go /ɡəʊ/', 'Từ /ə/ khép tròn sang /ʊ/', 'go'],
    ['/eə/', 'hair /heə/', 'Từ /e/ lướt nhẹ về /ə/', 'hair'],
    ['/aɪ/', 'my /maɪ/', 'Từ /a/ lướt nhanh lên /ɪ/', 'my'],
    ['/aʊ/', 'now /naʊ/', 'Từ /a/ khép môi sang /ʊ/', 'now'],
  ],
  consonants: [
    ['/p/', 'pen /pen/', 'Bật hơi mạnh (vô thanh)', 'pen'],
    ['/b/', 'book /bʊk/', 'Rung dây thanh (hữu thanh)', 'book'],
    ['/t/', 'tea /tiː/', 'Đầu lưỡi chạm lợi trên, bật hơi', 'tea'],
    ['/d/', 'day /deɪ/', 'Như /t/ nhưng rung cổ họng', 'day'],
    ['/tʃ/', 'chair /tʃeə/', 'Bật mạnh "ch" tròn môi', 'chair'],
    ['/dʒ/', 'jam /dʒæm/', 'Rung cổ, tròn môi (j/g)', 'jam'],
    ['/k/', 'cat /kæt/', 'Cuống lưỡi bật hơi', 'cat'],
    ['/ɡ/', 'go /ɡəʊ/', 'Cuống lưỡi rung dây thanh', 'go'],
    ['/f/', 'fish /fɪʃ/', 'Răng trên chạm môi dưới, thổi hơi', 'fish'],
    ['/v/', 'very /ˈveri/', 'Răng trên chạm môi dưới, rung cổ', 'very'],
    ['/θ/', 'think /θɪŋk/', 'Đặt lưỡi giữa 2 hàm răng, thổi hơi', 'think'],
    ['/ð/', 'this /ðɪs/', 'Đặt lưỡi giữa 2 hàm răng, rung cổ', 'this'],
    ['/s/', 'sun /sʌn/', 'Xì hơi nhẹ đầu lưỡi', 'sun'],
    ['/z/', 'zoo /zuː/', 'Rung cổ như tiếng ong kêu', 'zoo'],
    ['/ʃ/', 'she /ʃiː/', 'Chu môi đẩy hơi (sh)', 'she'],
    ['/ʒ/', 'vision /ˈvɪʒn/', 'Chu môi, rung dây thanh', 'vision'],
    ['/m/', 'man /mæn/', 'Mím hai môi, đẩy hơi qua mũi', 'man'],
    ['/n/', 'now /naʊ/', 'Lưỡi chạm lợi, hơi qua mũi', 'now'],
    ['/ŋ/', 'sing /sɪŋ/', 'Cuống lưỡi nâng, hơi qua mũi', 'sing'],
    ['/h/', 'hot /hɒt/', 'Thở hơi nhẹ từ cổ họng', 'hot'],
    ['/l/', 'live /lɪv/', 'Đầu lưỡi chạm lợi trên', 'live'],
    ['/r/', 'red /red/', 'Cong nhẹ đầu lưỡi không chạm vòm', 'red'],
    ['/w/', 'we /wiː/', 'Chu tròn môi rồi mở nhanh', 'we'],
    ['/j/', 'yes /jes/', 'Nâng giữa lưỡi giống bắt đầu "i"', 'yes'],
  ],
};

const MINIMAL_PAIRS = [
  ['/iː/ vs /ɪ/', 'see /siː/', 'sit /sɪt/', 'see', 'sit', 'Kéo dài /iː/ vs ngắn thả lỏng /ɪ/'],
  ['/e/ vs /æ/', 'bed /bed/', 'cat /kæt/', 'bed', 'cat', 'Mở vừa /e/ vs mở rộng hàm /æ/'],
  ['/ʊ/ vs /uː/', 'book /bʊk/', 'moon /muːn/', 'book', 'moon', 'Ngắn nhẹ /ʊ/ vs chu môi dài /uː/'],
  ['/θ/ vs /ð/', 'think /θɪŋk/', 'this /ðɪs/', 'think', 'this', 'Vô thanh thổi hơi vs hữu thanh rung cổ'],
  ['/s/ vs /ʃ/', 'sun /sʌn/', 'she /ʃiː/', 'sun', 'she', 'Xì nhẹ đầu lưỡi vs chu môi đẩy hơi'],
  ['/tʃ/ vs /dʒ/', 'chair /tʃeə/', 'jam /dʒæm/', 'chair', 'jam', 'Bật hơi vô thanh vs rung cổ hữu thanh'],
];

// 12 đoạn hội thoại thực tế chuẩn Global Success lớp 6–9 (luân phiên giọng Nữ & Nam)
export const DIALOGUES = {
  6: [
    {
      title: 'Unit 1 · Làm quen bạn mới ở trường',
      focus: 'Hiện tại đơn & Giới thiệu bạn bè',
      turns: [
        { sp: 'Mai', g: 'female', en: 'Hi Phong! This is Vy, my new classmate.', vi: 'Chào Phong! Đây là Vy, bạn học mới của mình.' },
        { sp: 'Phong', g: 'male', en: 'Nice to meet you, Vy! What is your favourite subject?', vi: 'Rất vui được gặp bạn, Vy! Môn học yêu thích của bạn là gì?' },
        { sp: 'Vy', g: 'female', en: 'Nice to meet you too. I love English and Science.', vi: 'Mình cũng rất vui được gặp bạn. Mình thích Tiếng Anh và Khoa học.' },
        { sp: 'Phong', g: 'male', en: 'Awesome! Let us do our homework together after school.', vi: 'Tuyệt quá! Tan học chúng ta cùng làm bài tập về nhà nhé.' },
      ],
    },
    {
      title: 'Unit 4 · Hỏi đường trong khu phố',
      focus: 'Excuse me & Chỉ đường (Turn left / Go straight)',
      turns: [
        { sp: 'Lan', g: 'female', en: 'Excuse me, could you tell me the way to the post office?', vi: 'Xin lỗi, chú có thể chỉ giúp cháu đường tới bưu điện không ạ?' },
        { sp: 'Mr. Tan', g: 'male', en: 'Sure! Go straight ahead and take the first turning on the left.', vi: 'Được chứ! Cháu đi thẳng rồi rẽ trái ở ngã rẽ đầu tiên nhé.' },
        { sp: 'Lan', g: 'female', en: 'Is it next to the city library?', vi: 'Nó có ở cạnh thư viện thành phố không ạ?' },
        { sp: 'Mr. Tan', g: 'male', en: 'Yes, it is right across from the square. You cannot miss it.', vi: 'Đúng rồi, nó nằm ngay đối diện quảng trường. Cháu không lạc được đâu.' },
      ],
    },
    {
      title: 'Unit 11 · Sống xanh bảo vệ môi trường',
      focus: 'Câu điều kiện loại 1 & 3R',
      turns: [
        { sp: 'An', g: 'female', en: 'Why are you carrying a reusable cloth bag today?', vi: 'Sao hôm nay bạn lại mang theo túi vải tái sử dụng vậy?' },
        { sp: 'Minh', g: 'male', en: 'If we use cloth bags, we will reduce plastic rubbish.', vi: 'Nếu chúng ta dùng túi vải, mình sẽ giảm được rác thải nhựa.' },
        { sp: 'An', g: 'female', en: 'That makes sense! I will bring one next time too.', vi: 'Hợp lý đấy! Lần sau mình cũng sẽ mang một chiếc.' },
        { sp: 'Minh', g: 'male', en: 'Great! Every small green habit helps our planet.', vi: 'Tuyệt lắm! Mỗi thói quen xanh nhỏ đều giúp hành tinh của chúng ta.' },
      ],
    },
  ],
  7: [
    {
      title: 'Unit 1 · Sở thích cuối tuần',
      focus: 'enjoy / keen on + V-ing',
      turns: [
        { sp: 'Hoa', g: 'female', en: 'What do you enjoy doing in your free time, Nam?', vi: 'Lúc rảnh bạn thích làm gì vậy Nam?' },
        { sp: 'Nam', g: 'male', en: 'I am keen on gardening and building wooden models.', vi: 'Mình rất mê làm vườn và lắp mô hình gỗ.' },
        { sp: 'Hoa', g: 'female', en: 'Really? Making models requires a lot of patience!', vi: 'Thật sao? Làm mô hình đòi hỏi nhiều sự kiên nhẫn lắm đấy!' },
        { sp: 'Nam', g: 'male', en: 'Yes, but it helps me relax after a busy week at school.', vi: 'Đúng vậy, nhưng nó giúp mình thư giãn sau một tuần học bận rộn.' },
      ],
    },
    {
      title: 'Unit 5 · Hỏi công thức & gọi món ăn',
      focus: 'How much / How many & Đồ ăn Việt Nam',
      turns: [
        { sp: 'Linda', g: 'female', en: 'How much is a bowl of beef noodle soup, please?', vi: 'Cho hỏi một bát phở bò giá bao nhiêu ạ?' },
        { sp: 'Chef Hung', g: 'male', en: 'It is forty thousand dong. Would you like some herbs?', vi: 'Bốn mươi nghìn đồng cháu nhé. Cháu có dùng thêm rau thơm không?' },
        { sp: 'Linda', g: 'female', en: 'Yes, please! The beef broth smells amazing.', vi: 'Có ạ! Nước dùng bò thơm quá chừng.' },
        { sp: 'Chef Hung', g: 'male', en: 'Thank you! Enjoy your meal.', vi: 'Cảm ơn cháu! Chúc cháu ngon miệng.' },
      ],
    },
    {
      title: 'Unit 8 · Rủ bạn đi xem phim',
      focus: 'Although / However & Lời mời lịch sự',
      turns: [
        { sp: 'Thu', g: 'female', en: 'How about going to the cinema tonight? There is a great sci-fi film.', vi: 'Tối nay đi xem phim không? Có một phim khoa học viễn tưởng hay lắm.' },
        { sp: 'Duc', g: 'male', en: 'I would love to, but I have to finish my history project first.', vi: 'Mình thích lắm, nhưng mình phải làm xong dự án lịch sử trước đã.' },
        { sp: 'Thu', g: 'female', en: 'No problem. What about Saturday afternoon?', vi: 'Không sao đâu. Thế chiều thứ Bảy thì sao?' },
        { sp: 'Duc', g: 'male', en: 'Saturday sounds wonderful! Let us meet at four o clock.', vi: 'Thứ Bảy nghe tuyệt đấy! Hẹn nhau lúc 4 giờ nhé.' },
      ],
    },
  ],
  8: [
    {
      title: 'Unit 2 · Cuộc sống vùng nông thôn',
      focus: 'So sánh hơn của trạng từ (more peacefully)',
      turns: [
        { sp: 'Ha', g: 'female', en: 'Did you visit your grandparents in the countryside last weekend?', vi: 'Cuối tuần trước bạn có về thăm ông bà ở quê không?' },
        { sp: 'Tom', g: 'male', en: 'Yes! Golden paddy fields looked so picturesque at sunset.', vi: 'Có chứ! Những cánh đồng lúa chín vàng đẹp như tranh lúc hoàng hôn.' },
        { sp: 'Ha', g: 'female', en: 'People there seem to live more peacefully than in the city, right?', vi: 'Người dân ở đó sống thanh bình hơn ở thành phố đúng không?' },
        { sp: 'Tom', g: 'male', en: 'Definitely! And everyone welcomed us warmly.', vi: 'Chắc chắn rồi! Và ai cũng chào đón bọn mình rất nồng hậu.' },
      ],
    },
    {
      title: 'Unit 3 · Giải tỏa áp lực học tập',
      focus: 'Câu ghép & therefore / however',
      turns: [
        { sp: 'Linh', g: 'female', en: 'You look tired today. Are you facing exam pressure?', vi: 'Hôm nay trông cậu mệt thế. Cậu đang bị áp lực thi cử à?' },
        { sp: 'Khoa', g: 'male', en: 'Yes. I have two tests tomorrow; therefore, I stayed up late.', vi: 'Ừ. Ngày mai mình có hai bài kiểm tra; vì thế tối qua mình thức khuya.' },
        { sp: 'Linh', g: 'female', en: 'You should take short breaks and avoid browsing social media at night.', vi: 'Cậu nên nghỉ giải lao ngắn và tránh lướt mạng xã hội ban đêm.' },
        { sp: 'Khoa', g: 'male', en: 'Thanks for the advice. I will turn off my phone early tonight.', vi: 'Cảm ơn lời khuyên nhé. Tối nay mình sẽ tắt điện thoại sớm.' },
      ],
    },
    {
      title: 'Unit 11 · Khoa học & Công nghệ học tập',
      focus: 'Câu tường thuật & Giao tiếp công nghệ',
      turns: [
        { sp: 'Ms. Chi', g: 'female', en: 'Remember to divide into breakout rooms to discuss the robotics task.', vi: 'Các em nhớ chia vào các phòng thảo luận nhóm để bàn bài robot nhé.' },
        { sp: 'Binh', g: 'male', en: 'Excuse me, could you explain how to upload our group slide?', vi: 'Em thưa cô, cô hướng dẫn lại cách tải bài trình chiếu nhóm lên được không ạ?' },
        { sp: 'Ms. Chi', g: 'female', en: 'Certainly! Just click the Upload button at the top right corner.', vi: 'Được chứ! Em chỉ cần bấm nút Upload ở góc trên bên phải.' },
        { sp: 'Binh', g: 'male', en: 'Got it, thank you! Instant feedback really helps us learn faster.', vi: 'Em hiểu rồi, cảm ơn cô! Phản hồi tức thì giúp tụi em học nhanh hơn hẳn.' },
      ],
    },
  ],
  9: [
    {
      title: 'Unit 1 · Làng nghề truyền thống',
      focus: 'Wh- + to V & Phrasal Verbs (pass down)',
      turns: [
        { sp: 'Sarah', g: 'female', en: 'Look at these ceramic vases! Do local artisans still make them by hand?', vi: 'Nhìn những chiếc bình gốm này xem! Nghệ nhân địa phương vẫn làm thủ công à?' },
        { sp: 'Huy', g: 'male', en: 'Yes, pottery skills have been passed down for generations in Bat Trang.', vi: 'Đúng rồi, kỹ năng làm gốm ở Bát Tràng được truyền qua nhiều thế hệ.' },
        { sp: 'Sarah', g: 'female', en: 'I wonder where to buy authentic handicrafts as souvenirs.', vi: 'Mình đang phân vân không biết mua đồ thủ công chuẩn ở đâu làm quà.' },
        { sp: 'Huy', g: 'male', en: 'Let me show you around the main market. The shopkeepers are super friendly.', vi: 'Để mình dẫn bạn đi dạo khu chợ chính. Chủ tiệm ở đó thân thiện lắm.' },
      ],
    },
    {
      title: 'Unit 3 · Cân bằng học tập & sức khỏe lớp 9',
      focus: 'Động từ khuyết thiếu trong Điều kiện loại 1',
      turns: [
        { sp: 'Ngoc', g: 'female', en: 'Exam anxiety is making it hard for me to sleep well.', vi: 'Lo lắng trước kỳ thi khiến mình khó ngủ ngon giấc quá.' },
        { sp: 'Kien', g: 'male', en: 'If you make a clear priority list, you can accomplish tasks without panic.', vi: 'Nếu cậu lập danh sách ưu tiên rõ ràng, cậu có thể hoàn thành mà không hoảng.' },
        { sp: 'Ngoc', g: 'female', en: 'What else should I do when feeling overwhelmed?', vi: 'Khi thấy quá tải thì mình nên làm gì thêm nữa?' },
        { sp: 'Kien', g: 'male', en: 'Try deep breathing, and never delay revising until midnight.', vi: 'Hãy tập hít thở sâu, và đừng bao giờ trì hoãn ôn bài tới tận nửa đêm.' },
      ],
    },
    {
      title: 'Unit 9 · Bí quyết học Tiếng Anh tự nhiên',
      focus: 'Mệnh đề quan hệ & Cụm động từ (pick up / look up)',
      turns: [
        { sp: 'Emma', g: 'female', en: 'Your English sounds very fluent! How did you practise listening and speaking?', vi: 'Tiếng Anh của bạn trôi chảy ghê! Bạn luyện nghe nói bằng cách nào vậy?' },
        { sp: 'Long', g: 'male', en: 'I listen to both male and female voices every day, then repeat each sentence aloud.', vi: 'Mình nghe cả giọng nam và nữ mỗi ngày, rồi đọc nhẩm theo từng câu thành tiếng.' },
        { sp: 'Emma', g: 'female', en: 'What do you do when you hear a word that you do not know?', vi: 'Bạn làm gì khi gặp một từ mà bạn chưa biết nghĩa?' },
        { sp: 'Long', g: 'male', en: 'I look it up in an English dictionary and pick up natural phrases from dialogues.', vi: 'Mình tra từ điển Anh-Anh và học tự nhiên các cụm câu từ những đoạn hội thoại.' },
      ],
    },
  ],
};

const READING_PASSAGES = [
  {
    id: 'l6',
    label: 'Lớp 6 · Ngôi trường mới',
    text: 'My new school is in a quiet place not far from the city centre. It has three buildings and a large playground. In the afternoon, students join many interesting clubs like English, music, and basketball. Our teachers are friendly and always help us pronounce every word clearly.',
  },
  {
    id: 'l7',
    label: 'Lớp 7 · Phở & Ẩm thực',
    text: 'Pho is one of the most popular traditional dishes in Viet Nam. People enjoy eating a hot bowl of pho for breakfast, lunch, or dinner. The broth tastes rich because cooks stew beef or chicken bones slowly with fresh herbs and spices.',
  },
  {
    id: 'l8',
    label: 'Lớp 8 · Lối sống cân bằng',
    text: 'Teenagers today often face pressure from schoolwork and exams. However, good time management can help students stay calm and healthy. Playing sports outdoors and sleeping at least eight hours every night keep both the body and mind active.',
  },
  {
    id: 'l9',
    label: 'Lớp 9 · Học Tiếng Anh chuẩn',
    text: 'Listening to natural native voices every day is a great way to improve pronunciation. When you read an English paragraph aloud, pay attention to word stress, sentence rhythm, and clear endings. Repeat difficult sentences slowly until your voice sounds confident and smooth.',
  },
];

function renderMatchFeedback(res) {
  const cls = res.scorePct >= 80 ? 'ok' : res.scorePct >= 50 ? 'warn' : 'no';
  const badge = res.scorePct >= 80 ? '🎉 Phát âm rất rõ!' : res.scorePct >= 50 ? '👍 Khá tốt, thử lại cho tròn chữ hơn!' : '💪 Hãy nghe chậm lại rồi đọc rõ từng từ nhé!';
  const tokens = res.words.map((w) => `<span class="${w.ok ? 'w-ok' : 'w-miss'}">${esc(w.raw)}</span>`).join(' ');
  return `<div class="spk-res">
    <div><b class="${cls}">${badge}</b> <span class="tag" style="--c:#2f6be0">Khớp ${res.matchedCount}/${res.totalWords} từ (${res.scorePct}%)</span></div>
    <div style="margin-top:4px">${tokens}</div>
    <div class="muted" style="margin-top:4px;font-size:12px">Máy nghe được: <i>"${esc(res.transcript)}"</i></div>
  </div>`;
}

function buildVoiceOptions(enVoices, curUri) {
  return [
    `<option value="" ${!curUri ? 'selected' : ''}>✨ Tự chọn giọng tự nhiên hay nhất (${enVoices.length} giọng có sẵn)</option>`,
    ...enVoices.map((v) => {
      const icon = v.gender === 'female' ? '👩' : v.gender === 'male' ? '👨' : '🎙️';
      return `<option value="${esc(v.voiceURI)}" ${curUri === v.voiceURI ? 'selected' : ''}>${icon} ${esc(v.shortName)} (${esc(v.lang)})</option>`;
    }),
  ].join('');
}

function renderRichDetailsHtml(res) {
  const details = res.details;
  const isSingleWord = res.words.length === 1 && /^[a-z]+(?:-[a-z]+)?$/i.test(res.words[0].word);
  if (!details || !details.senses?.length) {
    if (!isSingleWord) return '';
    return `<div class="dict-details">
      <div class="dict-head">
        <span class="muted">📖 Muốn xem thêm các nghĩa, từ loại & ví dụ theo từng ngữ cảnh?</span>
        <button type="button" class="chip on" id="btnLoadRichDict" data-w="${esc(res.words[0].word)}">📚 Tải từ điển đa nghĩa chi tiết</button>
      </div>
    </div>`;
  }

  const sensesHtml = details.senses.map((s, idx) => `
    <div class="sense-row">
      <div class="sense-meta">
        <b>${idx + 1}.</b>
        <span class="pos-badge">${esc(POS_LABEL_VI[s.pos] || s.pos || 'Từ vựng')}</span>
        ${s.ctx ? `<span class="ctx-badge">${esc(s.ctx)}</span>` : ''}
      </div>
      <div class="sense-vi">${esc(s.vi)}</div>
      ${s.defEn && s.defEn !== s.vi ? `<div class="muted" style="font-size:13px"><i>(${esc(s.defEn)})</i></div>` : ''}
      ${s.en ? `<div class="sense-ex">💬 <i>"${esc(s.en)}"</i> <button type="button" class="spk-btn" data-say="${esc(s.en)}" title="Nghe câu ví dụ">🔊</button></div>` : ''}
      ${s.exVi ? `<div class="sense-ex-vi">↳ ${esc(s.exVi)}</div>` : ''}
    </div>
  `).join('');

  const phrasesHtml = details.phrases?.length
    ? `<div class="dict-phrases"><b>🔗 Cụm từ & Cách dùng hay gặp:</b><ul class="th" style="margin-top:4px">${details.phrases.map(([p, pv]) => `<li><b>${esc(p)}</b> <button type="button" class="spk-btn" data-say="${esc(p)}">🔊</button> : ${esc(pv)}</li>`).join('')}</ul></div>`
    : '';

  const synHtml = details.synonyms?.length
    ? `<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span class="muted" style="font-size:13px"><b>🔁 Đồng nghĩa:</b></span>${details.synonyms.map((sw) => `<button type="button" class="chip pick-en-word" data-w="${esc(sw)}">${esc(sw)}</button>`).join('')}</div>`
    : '';

  const needMoreBtn = isSingleWord && details.senses.length <= 1 && !String(details.source || '').includes('Oxford')
    ? `<button type="button" class="chip on" id="btnLoadRichDict" data-w="${esc(res.words[0].word)}">📚 Mở rộng thêm nghĩa Oxford</button>`
    : '';

  return `<div class="dict-details">
    <div class="dict-head">
      <span>📚 <b>Từ điển chi tiết (${details.senses.length} nghĩa / trường hợp):</b> <small class="muted">${esc(details.source || '')}</small></span>
      ${needMoreBtn}
    </div>
    <div class="dict-senses">${sensesHtml}</div>
    ${phrasesHtml}
    ${synHtml}
  </div>`;
}

function renderViToEnHtml(query) {
  const clean = String(query || '').trim();
  const hits = searchViToEn(clean);
  const trEn = getCachedViToEnTranslation(clean);
  const trRes = trEn ? transcribeText(trEn) : null;

  const trBox = trEn
    ? `<div class="lookup-vi" style="background:#eef4ff;border-color:#cddcff;color:#1e3a8a">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <b>🇬🇧 Dịch sang Tiếng Anh:</b> <span style="font-size:19px;font-weight:800">${esc(trEn)}</span>
            ${trRes ? `<div style="margin-top:4px"><span class="ipa">${esc(trRes.ipa)}</span></div>` : ''}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button type="button" class="spk-btn" data-say="${esc(trEn)}">🔊 Nghe chuẩn</button>
            <button type="button" class="spk-btn f" data-say="${esc(trEn)}" data-gender="female">👩 Nữ AI</button>
            <button type="button" class="spk-btn m" data-say="${esc(trEn)}" data-gender="male">👨 Nam AI</button>
            <button type="button" class="spk-btn" data-say="${esc(trEn)}" data-rate="0.72">🐢 Chậm</button>
          </div>
        </div>
      </div>`
    : `<div class="lookup-vi" style="background:#f8fafe;border-color:#dce6f8;color:var(--ink)">
        🇻🇳 Đang tra từ điển <b>Việt → Anh</b> cho "<b>${esc(clean)}</b>"
        <button type="button" class="chip on" id="btnTransViEn" data-q="${esc(clean)}" style="margin-left:8px">🌐 Dịch cả câu sang Tiếng Anh</button>
      </div>`;

  const cardsHtml = hits.length
    ? `<div style="margin-top:10px"><b>📖 Các từ Tiếng Anh tương ứng (${hits.length} kết quả theo từng sắc thái):</b>
        <div class="vi-match-grid">
          ${hits.map((h) => `
            <div class="vi-match-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <div><b style="font-size:18px;color:var(--pri)">${esc(h.word)}</b> <span class="ipa">${esc(h.ipa)}</span></div>
                <div style="display:flex;gap:4px">
                  <button type="button" class="spk-btn" data-say="${esc(h.word)}" title="Nghe phát âm">🔊</button>
                  <button type="button" class="chip on pick-en-word" data-w="${esc(h.word)}" style="padding:4px 9px">Chi tiết ›</button>
                </div>
              </div>
              <div style="font-size:13px">
                ${h.senses.slice(0, 3).map((s) => `<div><span class="pos-badge">${esc(s.pos || 'word')}</span> ${s.ctx ? `<i>(${esc(s.ctx)})</i>: ` : ''}${esc(s.vi)}</div>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>`
    : `<p class="muted" style="margin-top:8px">Chưa thấy từ trùng khớp trực tiếp trong kho SGK — bấm nút <b>🌐 Dịch cả câu sang Tiếng Anh</b> ở trên để dịch ngay nhé.</p>`;

  return `<div class="lookup-box">
    <div style="margin-bottom:6px"><span class="tag" style="--c:#2f6be0">🇻🇳 → 🇬🇧 Từ điển Việt – Anh</span></div>
    ${trBox}
    ${cardsHtml}
  </div>`;
}

function renderLookupHtml(query, dictDir, recordingTargetId, lastSpeakResult) {
  const clean = String(query || '').trim();
  if (!clean) {
    return '<div class="lookup-box muted">Nhập từ/câu Tiếng Anh hoặc Tiếng Việt ở ô trên để tra từ điển 2 chiều Anh–Việt / Việt–Anh chi tiết từng trường hợp, phiên âm IPA và nghe giọng chuẩn.</div>';
  }
  const effectiveDir = dictDir === 'auto' ? (looksLikeVietnamese(clean) ? 'vi-en' : 'en-vi') : dictDir;
  if (effectiveDir === 'vi-en') {
    return renderViToEnHtml(clean);
  }

  const res = transcribeText(clean);
  if (!res) {
    return renderViToEnHtml(clean);
  }
  const srcTag = res.allExact
    ? '<span class="tag" style="--c:#2bb673">✔ Phiên âm từ điển chuẩn</span>'
    : res.exactCount > 0
      ? `<span class="tag" style="--c:#2f6be0">✔ ${res.exactCount}/${res.totalCount} từ chuẩn · Còn lại tự động</span>`
      : '<span class="tag" style="--c:#ff8c42">✨ Phiên âm tự động (quy tắc phát âm)</span>';

  let viHtml = '';
  if (res.onlineVi) {
    viHtml = `<div class="lookup-vi" id="ipaLookupVi">🇻🇳 <b>Dịch nghĩa nhanh:</b> ${esc(res.onlineVi)}${res.vn && res.words.length === 1 && res.vn !== res.onlineVi ? ` <small class="muted">(Từ điển: ${esc(res.vn)})</small>` : ''}</div>`;
  } else if (res.hasExactPhraseVi && res.vn) {
    viHtml = `<div class="lookup-vi" id="ipaLookupVi">🇻🇳 <b>Nghĩa chính:</b> ${esc(res.vn)} ${res.pos ? `<i>(${esc(res.pos)})</i>` : ''}${res.details?.senses?.length > 1 ? ` <span class="tag" style="--c:#2b8a3e">${res.details.senses.length} trường hợp dùng</span>` : ''}</div>`;
  } else if (res.vn) {
    viHtml = `<div class="lookup-vi" id="ipaLookupVi">🇻🇳 <b>Dịch từng từ:</b> ${esc(res.vn)} <button type="button" class="chip on" id="btnTransOnline" data-q="${esc(res.text)}" style="margin-left:6px">🌐 Dịch mượt cả câu</button></div>`;
  } else {
    viHtml = `<div class="lookup-vi" id="ipaLookupVi">🇻🇳 <b>Nghĩa tiếng Việt:</b> <span class="muted">Từ mới ngoài từ điển SGK</span> <button type="button" class="chip on" id="btnTransOnline" data-q="${esc(res.text)}" style="margin-left:6px">🌐 Tra nghĩa ngay</button></div>`;
  }

  const wordBreakdown = res.words.length > 1
    ? `<div class="lookup-words">${res.words.map((w) => `<span class="lookup-chip"><b class="pick-en-word" data-w="${esc(w.word)}" style="cursor:pointer" title="Bấm xem từ điển chi tiết từ này">${esc(w.word)}</b> <span class="ipa">${esc(w.ipa)}</span>${w.vn ? `<small class="muted">(${esc(w.vn.split('/')[0].trim())})</small>` : ''} <button type="button" class="spk-btn" data-say="${esc(w.word)}" title="Nghe từ ${esc(w.word)}">🔊</button></span>`).join('')}</div>`
    : '';
  const nativeUrl = res.words.length === 1 ? getCachedNativeAudioUrl(res.text) : '';
  const isRec = recordingTargetId === 'lookup-word';
  return `<div class="lookup-box">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:240px">
        <div style="margin-bottom:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">${srcTag}${nativeUrl ? '<span class="native-badge">🎙️ Có audio người bản ngữ thật</span>' : ''}</div>
        <div style="font-size:24px;font-weight:800;color:var(--ink)">${esc(res.text)}</div>
        <div style="margin:6px 0"><span class="lookup-ipa">${esc(res.ipa)}</span></div>
        ${viHtml}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        ${nativeUrl ? `<button type="button" class="btn alt" id="playNativeWord" data-w="${esc(res.text)}" style="margin:0;padding:9px 14px">🎙️ Bản ngữ thật</button>` : ''}
        <button type="button" class="btn" data-lk-say="${esc(res.text)}" style="margin:0;padding:9px 14px">🔊 Nghe chuẩn</button>
        <button type="button" class="spk-btn f" data-say="${esc(res.text)}" data-gender="female">👩 Nữ AI</button>
        <button type="button" class="spk-btn m" data-say="${esc(res.text)}" data-gender="male">👨 Nam AI</button>
        <button type="button" class="spk-btn" data-say="${esc(res.text)}" data-rate="0.7">🐢 Chậm</button>
        <button type="button" class="mic-btn${isRec ? ' rec' : ''}" id="micLookupWord">${isRec ? '⏹ Dừng thu' : '🎙️ Đọc thử'}</button>
      </div>
    </div>
    ${wordBreakdown}
    ${renderRichDetailsHtml(res)}
    <div data-sres="lookup-word">${lastSpeakResult['lookup-word'] || ''}</div>
  </div>`;
}

export function mountIpaStudio(host, initTab = 'ipa') {
  let tab = initTab; // 'ipa' | 'reader' | 'flash' | 'speak' | 'dict' | 'rules'
  let selGrade = 8;
  let selUnitId = '8-1';
  let cardIdx = 0;
  let flipped = false;
  let dictIdx = 0;
  let dlgIdx = 0;
  let showVi = true;
  let speakingTurnIdx = -1;
  let activeSound = IPA_DATA.vowels[0];
  let lookupQuery = 'environment';
  let dictDir = 'auto'; // 'auto' | 'en-vi' | 'vi-en'
  let readerText = READING_PASSAGES[3].text;
  let readerLoop = false;
  let readerShowIpa = true;
  let readerViMap = {};
  let readingSentIdx = -1;
  let recordingTargetId = '';
  let lastSpeakResult = {};

  const getDeck = () => {
    const u = ALL.find((x) => x.id === selUnitId) || GRADES.find((g) => g.g === selGrade)?.list[0] || ALL[0];
    return u.vocab || [];
  };

  const getDictSentences = () => {
    const units = GRADES.find((g) => g.g === selGrade)?.list || [];
    return units.flatMap((u) => u.vocab.slice(0, 2).map((v) => ({ unit: `Unit ${u.n}: ${u.t}`, en: v[4], word: v[0], vi: v[3] })));
  };

  const triggerMicCheck = (keyId, targetText) => {
    if (recordingTargetId === keyId) {
      stopSpeakingCheck();
      recordingTargetId = '';
      render();
      return;
    }
    recordingTargetId = keyId;
    lastSpeakResult[keyId] = '<div class="spk-res muted">🎙️ Đang nghe... Hãy đọc to, rõ câu tiếng Anh!</div>';
    render();
    startSpeakingCheck({
      target: targetText,
      onInterim: (txt) => {
        const box = host.querySelector(`[data-sres="${keyId}"]`);
        if (box) box.innerHTML = `<div class="spk-res muted">🎙️ Đang nhận: <i>"${esc(txt)}"</i></div>`;
      },
      onResult: (res) => {
        recordingTargetId = '';
        lastSpeakResult[keyId] = renderMatchFeedback(res);
        render();
      },
      onError: (msg) => {
        recordingTargetId = '';
        lastSpeakResult[keyId] = `<div class="spk-res warn">⚠️ ${esc(msg)}</div>`;
        render();
      },
      onEnd: () => {
        if (recordingTargetId === keyId) {
          recordingTargetId = '';
          render();
        }
      },
    });
  };

  const render = () => {
    const accent = getAccent();
    const gender = getGender();
    const rate = getRate();
    const voiceUri = getVoiceUri();
    const enVoices = listEnglishVoices();

    const deck = getDeck();
    if (cardIdx >= deck.length) cardIdx = 0;
    const card = deck[cardIdx] || ['English', '/ˈɪŋɡlɪʃ/', 'n', 'tiếng Anh', 'I love learning English.'];
    const knownMap = getVocabKnown();
    const isKnown = !!knownMap[card[0]];

    const dicts = getDictSentences();
    if (dictIdx >= dicts.length) dictIdx = 0;
    const dictItem = dicts[dictIdx] || { unit: 'Unit 1', en: 'I love learning English.', word: 'English', vi: 'tiếng Anh' };

    const gradeDlgs = DIALOGUES[selGrade] || DIALOGUES[8];
    if (dlgIdx >= gradeDlgs.length) dlgIdx = 0;
    const curDlg = gradeDlgs[dlgIdx];

    const voiceOptionsHtml = buildVoiceOptions(enVoices, voiceUri);

    const naturalReady = hasNaturalVoice();
    const voiceBar = `
      <div class="voice-bar">
        <span>🎭 Giọng mẫu:</span>
        <button class="chip${gender === 'female' ? ' on' : ''}" id="genF">👩 Giọng Nữ</button>
        <button class="chip${gender === 'male' ? ' on' : ''}" id="genM">👨 Giọng Nam</button>
        <button class="chip${gender === 'duo' ? ' on' : ''}" id="genDuo">🎭 Nam & Nữ xen kẽ</button>
        <span style="margin-left:6px">· Vùng:</span>
        <button class="chip${accent === 'en-US' ? ' on' : ''}" id="accUS">🇺🇸 Anh-Mỹ</button>
        <button class="chip${accent === 'en-GB' ? ' on' : ''}" id="accGB">🇬🇧 Anh-Anh</button>
        <button class="chip${accent === 'en-AU' ? ' on' : ''}" id="accAU">🇦🇺 Anh-Úc</button>
        <span style="margin-left:6px">· Tốc độ:</span>
        <button class="chip${rate <= 0.76 ? ' on' : ''}" id="spdSlow">🐢 Chậm (0.72x)</button>
        <button class="chip${rate > 0.76 && rate < 0.96 ? ' on' : ''}" id="spdNorm">👌 Dễ nghe (0.90x)</button>
        <button class="chip${rate >= 0.96 ? ' on' : ''}" id="spdFast">⚡ Tự nhiên (1.0x)</button>
        <select class="voice-sel" id="voiceSel" title="Chọn giọng hệ thống">${voiceOptionsHtml}</select>
        <button class="chip play" id="testPairVoice" title="Nghe thử mẫu giọng Nữ và Nam nối tiếp">🔊 Nghe thử Nam ↔ Nữ</button>
        ${naturalReady
          ? '<span class="tag" style="--c:#2bb673">✔ Có giọng AI tự nhiên</span>'
          : '<span class="tag" style="--c:#ff8c42" title="Mở trên Microsoft Edge hoặc bấm 🎙️ Bản ngữ thật để nghe giọng chuẩn nhất">💡 Mở bằng Edge có giọng Neural tự nhiên hơn</span>'}
      </div>`;

    let body = '';
    if (tab === 'ipa') {
      const renderGroup = (title, color, arr) => `
        <div class="card">
          <h3 style="color:${color}">${title}</h3>
          <div class="ipa-grid">
            ${arr.map((it) => `<button class="ipa-tile${activeSound[0] === it[0] ? ' on' : ''}" data-sym="${esc(it[0])}" data-say="${esc(it[3])}">
              <b>${it[0]}</b><small>${esc(it[1].split(' ')[0])}</small>
            </button>`).join('')}
          </div>
        </div>`;
      const isRecIpa = recordingTargetId === 'ipa-word';
      const lookupExamples = ['environment', 'run', 'watch', 'present', 'book', 'môi trường', 'đồng hồ'];
      body = `
        <div class="card lookup-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <h3 style="margin:0">🔍 Từ điển Anh–Việt ↔ Việt–Anh · IPA · Đa nghĩa theo ngữ cảnh & Nghe đọc</h3>
            <div class="chips" style="margin:0">
              <button type="button" class="chip${dictDir === 'auto' ? ' on' : ''}" id="dirAuto">🔄 Tự động (Anh ↔ Việt)</button>
              <button type="button" class="chip${dictDir === 'en-vi' ? ' on' : ''}" id="dirEnVi">🇬🇧 Anh → Việt</button>
              <button type="button" class="chip${dictDir === 'vi-en' ? ' on' : ''}" id="dirViEn">🇻🇳 Việt → Anh</button>
            </div>
          </div>
          <div class="ans">
            <input id="ipaLookupInp" value="${esc(lookupQuery)}" placeholder="Gõ từ/câu Tiếng Anh hoặc Tiếng Việt (vd: run, watch, môi trường, đồng hồ)..." autocomplete="off" spellcheck="false">
            <button type="button" class="btn" id="ipaLookupBtn" style="margin:0">🔍 Tra từ điển & Nghe</button>
          </div>
          <div class="chips" style="margin-top:8px">
            <span class="muted" style="align-self:center;font-size:13px">Thử nhanh:</span>
            ${lookupExamples.map((w) => `<button type="button" class="chip lk-ex" data-w="${esc(w)}">${esc(w)}</button>`).join('')}
          </div>
          <div id="ipaLookupRes">${renderLookupHtml(lookupQuery, dictDir, recordingTargetId, lastSpeakResult)}</div>
        </div>
        <div class="card banner-cta">
          <div style="flex:1;min-width:240px">
            <div class="tag" style="--c:#4f8cff">Đang chọn âm: <b style="font-size:16px">${activeSound[0]}</b></div>
            <h2 style="margin:6px 0 4px">${esc(activeSound[1])}</h2>
            <p class="muted" style="margin:0">Khẩu hình: <b>${esc(activeSound[2])}</b></p>
            <div data-sres="ipa-word">${lastSpeakResult['ipa-word'] || ''}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <button class="btn" id="playActiveIpa" style="margin:0">🔊 Nghe "${esc(activeSound[3])}"</button>
            <button class="spk-btn f" id="playIpaF">👩 Nữ</button>
            <button class="spk-btn m" id="playIpaM">👨 Nam</button>
            <button class="spk-btn" id="playIpaSlow">🐢 Chậm</button>
            <button class="mic-btn${isRecIpa ? ' rec' : ''}" id="micIpaWord">${isRecIpa ? '⏹ Dừng thu' : '🎙️ Đọc thử'}</button>
          </div>
        </div>
        <div class="card">
          <h3>🎧 So sánh cặp âm dễ nhầm (Minimal Pairs — Nghe chậm & rõ từng cặp)</h3>
          <div class="pair-grid">
            ${MINIMAL_PAIRS.map(([label, a, b, wa, wb, tip], pi) => `<div class="pair-card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <b style="color:var(--pri)">${label}</b>
                <button type="button" class="chip on mp-pair" data-pi="${pi}">🔊 Nghe cả cặp</button>
              </div>
              <div style="font-size:15px">
                <b>${esc(a)}</b> <button type="button" class="spk-btn f" data-say="${esc(wa)}" data-gender="female">👩</button>
                &nbsp;↔&nbsp;
                <b>${esc(b)}</b> <button type="button" class="spk-btn m" data-say="${esc(wb)}" data-gender="male">👨</button>
              </div>
              <small class="muted">${tip}</small>
            </div>`).join('')}
          </div>
        </div>
        ${renderGroup('12 Nguyên âm đơn (Monophthongs)', '#4f8cff', IPA_DATA.vowels)}
        ${renderGroup('8 Nguyên âm đôi (Diphthongs)', '#2bb673', IPA_DATA.diphthongs)}
        ${renderGroup('24 Phụ âm (Consonants)', '#9b6cff', IPA_DATA.consonants)}
      `;
    } else if (tab === 'reader') {
      const sents = splitSentences(readerText);
      const renderReaderSents = () => sents.map((s, si) => {
        const keyId = `rd-sent-${si}`;
        const isRec = recordingTargetId === keyId;
        const trRes = readerShowIpa ? transcribeText(s) : null;
        const viTxt = readerViMap[s] || (trRes?.hasExactPhraseVi ? trRes.vn : '');
        return `<div class="reader-sent${readingSentIdx === si ? ' speaking' : ''}" data-rsi="${si}">
          <div class="reader-sent-top">
            <div class="reader-en" data-say="${esc(s)}" title="Bấm để nghe câu này">${esc(s)}</div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              <button type="button" class="spk-btn" data-say="${esc(s)}">🔊 Nghe</button>
              <button type="button" class="spk-btn" data-say="${esc(s)}" data-rate="0.72">🐢 Chậm</button>
              <button type="button" class="mic-btn${isRec ? ' rec' : ''} rd-mic" data-rsi="${si}">${isRec ? '⏹ Dừng thu' : '🎙️ Đọc thử'}</button>
            </div>
          </div>
          ${readerShowIpa && trRes ? `<div class="reader-ipa">${esc(trRes.ipa)}</div>` : ''}
          ${viTxt ? `<div class="reader-vi">🇻🇳 ${esc(viTxt)}</div>` : ''}
          <div data-sres="${keyId}">${lastSpeakResult[keyId] || ''}</div>
        </div>`;
      }).join('');
      body = `
        <div class="card">
          <h3>📖 Đọc đoạn văn Tiếng Anh chuẩn bản ngữ (Tách câu · Sáng chữ đang đọc · Lặp học thuộc · IPA & Dịch)</h3>
          <div class="chips" style="margin-bottom:8px">
            <span class="muted" style="align-self:center;font-size:13px">Bài đọc mẫu SGK:</span>
            ${READING_PASSAGES.map((p) => `<button type="button" class="chip rd-pre" data-pid="${p.id}">${esc(p.label)}</button>`).join('')}
          </div>
          <textarea class="reader-area" id="readerInp" placeholder="Dán bất kỳ đoạn văn hoặc bài đọc Tiếng Anh nào vào đây để máy đọc rõ từng câu, sáng chữ đang đọc, tra IPA và dịch nghĩa...">${esc(readerText)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px">
            <button type="button" class="btn" id="rdPlayAll" style="margin:0">▶️ Nghe đọc cả đoạn (${sents.length} câu)</button>
            <button type="button" class="chip${readerLoop ? ' on' : ''}" id="rdLoop">🔁 Lặp để học thuộc${readerLoop ? ' (Đang bật)' : ''}</button>
            <button type="button" class="chip" id="rdStop">⏹ Dừng</button>
            <button type="button" class="chip${readerShowIpa ? ' on' : ''}" id="rdToggleIpa">🔤 ${readerShowIpa ? 'Ẩn phiên âm IPA' : 'Hiện phiên âm IPA'}</button>
            <button type="button" class="btn alt" id="rdTransAll" style="margin:0;padding:8px 14px">🌐 Dịch nghĩa tiếng Việt cả đoạn</button>
          </div>
          <div class="reader-sents" id="readerSents">
            ${sents.length ? renderReaderSents() : '<p class="muted">Hãy nhập hoặc chọn một đoạn văn tiếng Anh ở trên.</p>'}
          </div>
          ${!recognitionSupported() ? '<p class="muted" style="margin:8px 0 0">💡 Mẹo: Để bấm 🎙️ Đọc thử chấm điểm phát âm từng câu, mở trang bằng Chrome hoặc Edge và cho phép quyền Micro.</p>' : ''}
        </div>
      `;
    } else if (tab === 'flash') {
      const gradeUnits = GRADES.find((g) => g.g === selGrade)?.list || [];
      const isRecFc = recordingTargetId === 'fc-word';
      body = `
        <div class="card">
          <div class="tabs-g" style="margin-bottom:8px">
            ${[6, 7, 8, 9].map((g) => `<button class="${selGrade === g ? ' on' : ''}" data-fg="${g}">Lớp ${g}</button>`).join('')}
          </div>
          <label class="sel"><span>Chọn Unit để ôn Flashcard 3D (${deck.length} từ cốt lõi):</span>
            <select id="fcUnitSel">
              ${gradeUnits.map((u) => `<option value="${u.id}" ${u.id === selUnitId ? 'selected' : ''}>Unit ${u.n}. ${esc(u.t)}</option>`).join('')}
            </select>
          </label>
          <div class="fc-stage">
            <div class="fc-card${flipped ? ' flipped' : ''}" id="fcCard" title="Bấm vào thẻ để lật xem nghĩa">
              <div class="fc-face fc-front">
                <div class="muted">Thẻ ${cardIdx + 1}/${deck.length} · Bấm để lật ↻</div>
                <div class="fc-word">${esc(card[0])}</div>
                <div class="ipa" style="font-size:18px">${esc(card[1])} <i>(${esc(card[2])})</i></div>
                <div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
                  <button type="button" class="btn" id="fcSayWord" style="margin:0;padding:9px 14px">🔊 Nghe chuẩn</button>
                  <button type="button" class="spk-btn f" id="fcSayF">👩 Nữ</button>
                  <button type="button" class="spk-btn m" id="fcSayM">👨 Nam</button>
                  <button type="button" class="spk-btn" id="fcSaySlow">🐢 Chậm</button>
                </div>
              </div>
              <div class="fc-face fc-back">
                <div class="muted">${esc(card[0])} ${esc(card[1])}</div>
                <div class="fc-mean">${esc(card[3])}</div>
                <p style="margin:6px 0;font-style:italic">"${esc(card[4])}"</p>
                <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
                  <button type="button" class="chip on" id="fcSayEx">🔊 Nghe câu ví dụ</button>
                  <button type="button" class="spk-btn f" id="fcExF">👩 Nữ đọc</button>
                  <button type="button" class="spk-btn m" id="fcExM">👨 Nam đọc</button>
                </div>
              </div>
            </div>
          </div>
          <div class="center" style="margin-top:14px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
            <button class="btn ghost" id="fcPrev">‹ Từ trước</button>
            <button class="btn" id="fcFlip">🔄 Lật thẻ</button>
            <button class="mic-btn${isRecFc ? ' rec' : ''}" id="fcMic">${isRecFc ? '⏹ Dừng thu' : '🎙️ Luyện đọc từ này'}</button>
            <button class="btn${isKnown ? ' alt' : ' ghost'}" id="fcKnown">${isKnown ? '✔ Đã thuộc (Bấm để bỏ)' : '☆ Đánh dấu đã thuộc'}</button>
            <button class="btn" id="fcNext">Từ sau ›</button>
          </div>
          <div data-sres="fc-word" style="max-width:520px;margin:8px auto 0">${lastSpeakResult['fc-word'] || ''}</div>
        </div>
      `;
    } else if (tab === 'speak') {
      body = `
        <div class="card">
          <div class="tabs-g" style="margin-bottom:8px">
            ${[6, 7, 8, 9].map((g) => `<button class="${selGrade === g ? ' on' : ''}" data-sg="${g}">Lớp ${g}</button>`).join('')}
          </div>
          <div class="chips" style="margin-bottom:10px">
            ${gradeDlgs.map((d, idx) => `<button class="chip${dlgIdx === idx ? ' on' : ''}" data-di="${idx}">${esc(d.title)}</button>`).join('')}
          </div>
          <div class="banner-cta" style="padding:12px 14px;border-radius:14px;margin-bottom:10px">
            <div>
              <div class="tag" style="--c:#9b6cff">${esc(curDlg.focus)}</div>
              <h3 style="margin:4px 0 0">${esc(curDlg.title)}</h3>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn" id="dlgPlayAll" style="margin:0;padding:9px 14px">▶️ Nghe cả hội thoại (👩 Nữ ↔ 👨 Nam)</button>
              <button class="btn ghost" id="dlgPlaySlow" style="margin:0;padding:9px 14px">🐢 Nghe chậm (0.72x)</button>
              <button class="chip" id="dlgStop">⏹ Dừng</button>
              <button class="chip${showVi ? ' on' : ''}" id="dlgToggleVi">${showVi ? '👁️ Ẩn dịch TV' : '👁️ Hiện dịch TV'}</button>
            </div>
          </div>
          <div class="dlg-wrap">
            ${curDlg.turns.map((t, ti) => {
              const keyId = `dlg-${selGrade}-${dlgIdx}-${ti}`;
              const isRec = recordingTargetId === keyId;
              const cls = t.g === 'female' ? 'f' : 'm';
              const icon = t.g === 'female' ? '👩' : '👨';
              const role = t.g === 'female' ? 'Giọng Nữ' : 'Giọng Nam';
              return `<div class="dlg-turn ${cls}${speakingTurnIdx === ti ? ' speaking' : ''}" data-ti="${ti}">
                <div class="dlg-head">
                  <span>${icon} <b>${esc(t.sp)}</b> <span class="muted">(${role})</span></span>
                  <div style="display:flex;gap:4px;flex-wrap:wrap">
                    <button type="button" class="spk-btn ${cls}" data-say="${esc(t.en)}" data-gender="${t.g}">🔊 Nghe ${t.g === 'female' ? 'Nữ' : 'Nam'}</button>
                    <button type="button" class="spk-btn" data-say="${esc(t.en)}" data-gender="${t.g}" data-rate="0.72">🐢 Chậm</button>
                    <button type="button" class="mic-btn${isRec ? ' rec' : ''} dlg-mic" data-ti="${ti}">${isRec ? '⏹ Dừng thu' : '🎙️ Luyện nói theo'}</button>
                  </div>
                </div>
                <div class="dlg-en">${esc(t.en)}</div>
                ${showVi ? `<div class="muted">${esc(t.vi)}</div>` : ''}
                <div data-sres="${keyId}">${lastSpeakResult[keyId] || ''}</div>
              </div>`;
            }).join('')}
          </div>
          ${!recognitionSupported() ? '<p class="muted" style="margin:6px 0 0">💡 Mẹo: Để chấm điểm phát âm trực tiếp qua Micro, mở trang trên Google Chrome hoặc Microsoft Edge và cho phép quyền Micro.</p>' : ''}
        </div>
      `;
    } else if (tab === 'dict') {
      body = `
        <div class="card">
          <div class="tabs-g" style="margin-bottom:10px">
            ${[6, 7, 8, 9].map((g) => `<button class="${selGrade === g ? ' on' : ''}" data-dg="${g}">Lớp ${g}</button>`).join('')}
          </div>
          <div class="qhead">
            <span class="tag" style="--c:#ff8c42">${esc(dictItem.unit)} · Câu ${dictIdx + 1}/${dicts.length}</span>
            <span class="muted">Từ khóa gợi ý: <b>${esc(dictItem.word)}</b> (${esc(dictItem.vi)})</span>
          </div>
          <div style="margin:14px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <button class="btn big" id="dictPlay">🔊 Nghe câu đọc</button>
            <button class="spk-btn f" id="dictPlayF" style="padding:8px 12px;font-size:14px">👩 Nữ đọc</button>
            <button class="spk-btn m" id="dictPlayM" style="padding:8px 12px;font-size:14px">👨 Nam đọc</button>
            <button class="btn ghost" id="dictPlaySlow">🐢 Nghe chậm (0.72x)</button>
            <button class="chip" id="dictPeek">👁️ Xem đáp án</button>
          </div>
          <div class="ans">
            <input id="dictInp" placeholder="Nghe kỹ và gõ lại câu tiếng Anh..." autocomplete="off" spellcheck="false">
            <button class="btn alt" id="dictChk">Kiểm tra</button>
          </div>
          <div id="dictFb" style="margin-top:10px"></div>
          <div class="pn" style="margin-top:14px">
            <button class="btn ghost" id="dictPrev">‹ Câu trước</button>
            <button class="btn" id="dictNext">Câu tiếp theo ›</button>
          </div>
        </div>
      `;
    } else {
      const sayWords = (arr) => arr.map((w) => `${esc(w)} <button type="button" class="spk-btn" data-say="${esc(w)}">🔊</button>`).join(', ');
      body = `
        <div class="grid2">
          <div class="card">
            <h3>1. Quy tắc phát âm đuôi -ED</h3>
            <table class="tb wide">
              <tr><th>Cách đọc</th><th>Khi âm cuối trước -ed là</th><th>Ví dụ chuẩn (bấm để nghe)</th></tr>
              <tr><td><b>/ɪd/</b></td><td>/t/, /d/ (mẹo: <b>T</b>ôi <b>Đ</b>i)</td><td>${sayWords(['wanted', 'needed', 'donated'])}</td></tr>
              <tr><td><b>/t/</b></td><td>/p, k, f, s, ʃ, tʃ/ (vô thanh)</td><td>${sayWords(['helped', 'cooked', 'washed', 'watched'])}</td></tr>
              <tr><td><b>/d/</b></td><td>Các âm hữu thanh & nguyên âm</td><td>${sayWords(['played', 'cleaned', 'volunteered'])}</td></tr>
            </table>
          </div>
          <div class="card">
            <h3>2. Quy tắc phát âm đuôi -S / -ES</h3>
            <table class="tb wide">
              <tr><th>Cách đọc</th><th>Khi âm cuối trước -s/-es là</th><th>Ví dụ chuẩn (bấm để nghe)</th></tr>
              <tr><td><b>/ɪz/</b></td><td>/s, z, ʃ, tʃ, dʒ, ʒ/ (chữ s, ss, ch, sh, x, ge)</td><td>${sayWords(['watches', 'boxes', 'languages', 'washes'])}</td></tr>
              <tr><td><b>/s/</b></td><td>/p, k, t, f, θ/ (<b>P</b>hở <b>K</b>hông <b>T</b>hịt)</td><td>${sayWords(['stops', 'books', 'cats', 'laughs', 'months'])}</td></tr>
              <tr><td><b>/z/</b></td><td>Các âm còn lại (hữu thanh & nguyên âm)</td><td>${sayWords(['plays', 'rooms', 'beds', 'goes'])}</td></tr>
            </table>
          </div>
          <div class="card" style="grid-column:1/-1">
            <h3>3. Quy tắc đánh Trọng âm (Word Stress) hay thi vào lớp 10</h3>
            <ul class="th">
              <li><b>Từ 2 âm tiết:</b> Phần lớn Danh từ & Tính từ nhấn <b>âm 1</b> (${sayWords(['table', 'happy', 'famous'])}); phần lớn Động từ nhấn <b>âm 2</b> (${sayWords(['prefer', 'decide', 'collect'])}).</li>
              <li><b>Nhấn ngay âm tiết TRƯỚC đuôi:</b> Các đuôi <code>-ion</code> (${sayWords(['tradition'])}), <code>-ic</code> (${sayWords(['fantastic'])}), <code>-ity</code> (${sayWords(['ability'])}), <code>-ical</code> (${sayWords(['musical'])}), <code>-ious</code> (${sayWords(['delicious'])}).</li>
              <li><b>Nhấn CHÍNH trên âm cuối:</b> Các đuôi <code>-ee</code> (${sayWords(['trainee'])}), <code>-ese</code> (${sayWords(['Vietnamese'])}), <code>-eer</code> (${sayWords(['engineer'])}), <code>-oo</code> (${sayWords(['kangaroo'])}), <code>-ique</code> (${sayWords(['unique'])}).</li>
            </ul>
          </div>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="tabs">
        <a href="#ipa" class="${tab === 'ipa' ? 'on' : ''}" data-t="ipa">🔤 44 âm IPA</a>
        <a href="#doc-chuan" class="${tab === 'reader' ? 'on' : ''}" data-t="reader">📖 Đọc đoạn văn chuẩn</a>
        <a href="#flashcard" class="${tab === 'flash' ? 'on' : ''}" data-t="flash">🃏 Flashcard 3D (${deck.length} từ)</a>
        <a href="#nghe-noi" class="${tab === 'speak' ? 'on' : ''}" data-t="speak">🗣️ Luyện Nghe – Nói (Nam & Nữ)</a>
        <a href="#dictation" class="${tab === 'dict' ? 'on' : ''}" data-t="dict">🎧 Nghe & Chép câu</a>
        <a href="#ipa-rules" class="${tab === 'rules' ? 'on' : ''}" data-t="rules">📌 Mẹo -ed / -s / Trọng âm</a>
      </div>
      ${voiceBar}
      ${body}
    `;

    host.querySelectorAll('.tabs a[data-t]').forEach((a) => {
      a.onclick = (e) => {
        e.preventDefault();
        stopSpeak();
        stopSpeakingCheck();
        recordingTargetId = '';
        speakingTurnIdx = -1;
        readingSentIdx = -1;
        tab = a.dataset.t;
        render();
      };
    });
    host.querySelector('#genF').onclick = () => { setGender('female'); setVoiceUri(''); render(); };
    host.querySelector('#genM').onclick = () => { setGender('male'); setVoiceUri(''); render(); };
    host.querySelector('#genDuo').onclick = () => { setGender('duo'); setVoiceUri(''); render(); };
    host.querySelector('#accUS').onclick = () => { setAccent('en-US'); setVoiceUri(''); render(); };
    host.querySelector('#accGB').onclick = () => { setAccent('en-GB'); setVoiceUri(''); render(); };
    host.querySelector('#accAU').onclick = () => { setAccent('en-AU'); setVoiceUri(''); render(); };
    host.querySelector('#spdSlow').onclick = () => { setRate(0.72); render(); };
    host.querySelector('#spdNorm').onclick = () => { setRate(0.9); render(); };
    host.querySelector('#spdFast').onclick = () => { setRate(1.0); render(); };
    host.querySelector('#voiceSel').onchange = (e) => { setVoiceUri(e.target.value); speak('Hello, let us practise English pronunciation clearly.'); };
    host.querySelector('#testPairVoice').onclick = () => {
      speakDialogue([
        { text: "Hello! I am Anna. Let us speak English clearly together.", gender: 'female' },
        { text: "Hi Anna! I am Tom. Listening to both female and male voices is super helpful.", gender: 'male' },
      ]);
    };

    if (tab === 'ipa') {
      const lookupInp = host.querySelector('#ipaLookupInp');
      const lookupResBox = host.querySelector('#ipaLookupRes');
      let nativeTimer = null;
      const isViQuery = (q) => dictDir === 'vi-en' || (dictDir === 'auto' && looksLikeVietnamese(q));
      const rerenderLookup = () => {
        lookupResBox.innerHTML = renderLookupHtml(lookupQuery, dictDir, recordingTargetId, lastSpeakResult);
        bindLookupRes();
      };
      const preloadNative = (qText) => {
        const cleanQ = String(qText || '').trim();
        if (isViQuery(cleanQ) || !/^[a-zA-Z]{2,32}(?:-[a-zA-Z]{1,12})?$/.test(cleanQ)) return;
        fetchNativeWordAudio(cleanQ).then((map) => {
          if (!map || !host.isConnected || lookupQuery.trim().toLowerCase() !== cleanQ.toLowerCase()) return;
          rerenderLookup();
        });
      };
      const fetchOnlineVi = async (qText) => {
        const cleanQ = String(qText || '').trim();
        if (!cleanQ) return;
        const viEl = lookupResBox.querySelector('#ipaLookupVi');
        const trBtn = lookupResBox.querySelector('#btnTransOnline');
        if (trBtn) { trBtn.disabled = true; trBtn.textContent = '⏳ Đang dịch...'; }
        const tr = await translateEnToViOnline(cleanQ);
        if (!host.isConnected || lookupQuery.trim().toLowerCase() !== cleanQ.toLowerCase()) return;
        if (tr) {
          rerenderLookup();
        } else if (trBtn) {
          trBtn.disabled = false;
          trBtn.textContent = '🌐 Thử dịch lại';
        } else if (viEl) {
          viEl.innerHTML += ' <span class="muted">(Chưa tải được dịch online)</span>';
        }
      };
      const fetchRichEntry = async (qText) => {
        const cleanQ = String(qText || '').trim();
        if (!/^[a-zA-Z]{2,32}(?:-[a-zA-Z]{1,12})?$/.test(cleanQ)) return;
        const btn = lookupResBox.querySelector('#btnLoadRichDict');
        if (btn) { btn.disabled = true; btn.textContent = '⏳ Đang tải từ điển...'; }
        const entry = await loadDetailedWordEntry(cleanQ);
        if (!host.isConnected || lookupQuery.trim().toLowerCase() !== cleanQ.toLowerCase()) return;
        if (entry?.senses?.length) {
          rerenderLookup();
        } else if (btn) {
          btn.disabled = false;
          btn.textContent = '📚 Thử tải lại từ điển';
        }
      };
      const fetchViToEnOnline = async (qText) => {
        const cleanQ = String(qText || '').trim();
        if (!cleanQ) return;
        const btn = lookupResBox.querySelector('#btnTransViEn');
        if (btn) { btn.disabled = true; btn.textContent = '⏳ Đang dịch sang Tiếng Anh...'; }
        const tr = await translateViToEnOnline(cleanQ);
        if (!host.isConnected || lookupQuery.trim().toLowerCase() !== cleanQ.toLowerCase()) return;
        if (tr) {
          rerenderLookup();
        } else if (btn) {
          btn.disabled = false;
          btn.textContent = '🌐 Thử dịch lại sang Tiếng Anh';
        }
      };
      const bindLookupRes = () => {
        lookupResBox.querySelector('#playNativeWord')?.addEventListener('click', (e) => playNativeWord(e.currentTarget.dataset.w));
        lookupResBox.querySelector('[data-lk-say]')?.addEventListener('click', (e) => speak(e.currentTarget.dataset.lkSay, { ttsOnly: true }));
        lookupResBox.querySelector('#micLookupWord')?.addEventListener('click', () => triggerMicCheck('lookup-word', lookupQuery));
        lookupResBox.querySelector('#btnTransOnline')?.addEventListener('click', (e) => fetchOnlineVi(e.currentTarget.dataset.q));
        lookupResBox.querySelector('#btnLoadRichDict')?.addEventListener('click', (e) => fetchRichEntry(e.currentTarget.dataset.w));
        lookupResBox.querySelector('#btnTransViEn')?.addEventListener('click', (e) => fetchViToEnOnline(e.currentTarget.dataset.q));
        lookupResBox.querySelectorAll('.pick-en-word').forEach((el) => {
          el.addEventListener('click', () => {
            dictDir = 'en-vi';
            lookupQuery = el.dataset.w;
            render();
            speak(lookupQuery);
            fetchRichEntry(lookupQuery);
          });
        });
      };
      const updateLookupBox = (andSpeak = false) => {
        lookupQuery = lookupInp.value;
        rerenderLookup();
        if (nativeTimer) clearTimeout(nativeTimer);
        nativeTimer = setTimeout(() => preloadNative(lookupQuery), andSpeak ? 10 : 280);
        if (andSpeak && lookupQuery.trim()) {
          if (isViQuery(lookupQuery)) {
            if (!getCachedViToEnTranslation(lookupQuery)) fetchViToEnOnline(lookupQuery);
          } else {
            speak(lookupQuery);
            const curRes = transcribeText(lookupQuery);
            if (curRes && !curRes.hasExactPhraseVi && !curRes.onlineVi) fetchOnlineVi(lookupQuery);
            if (curRes?.words?.length === 1 && (!curRes.details || curRes.details.senses.length <= 1)) {
              fetchRichEntry(curRes.words[0].word);
            }
          }
        }
      };
      bindLookupRes();
      preloadNative(lookupQuery);
      host.querySelector('#dirAuto').onclick = () => { dictDir = 'auto'; render(); };
      host.querySelector('#dirEnVi').onclick = () => { dictDir = 'en-vi'; render(); };
      host.querySelector('#dirViEn').onclick = () => { dictDir = 'vi-en'; render(); };
      lookupInp.addEventListener('input', () => updateLookupBox(false));
      lookupInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); updateLookupBox(true); } });
      host.querySelector('#ipaLookupBtn').onclick = () => updateLookupBox(true);
      host.querySelectorAll('.lk-ex').forEach((b) => {
        b.onclick = () => {
          dictDir = 'auto';
          lookupQuery = b.dataset.w;
          render();
          const inpNow = host.querySelector('#ipaLookupInp');
          if (inpNow) inpNow.value = lookupQuery;
          const isVi = looksLikeVietnamese(lookupQuery);
          if (!isVi) speak(lookupQuery);
          else if (!getCachedViToEnTranslation(lookupQuery)) fetchViToEnOnline(lookupQuery);
        };
      });

      const allSounds = [...IPA_DATA.vowels, ...IPA_DATA.diphthongs, ...IPA_DATA.consonants];
      host.querySelectorAll('.ipa-tile').forEach((b) => {
        b.onclick = () => {
          const found = allSounds.find((x) => x[0] === b.dataset.sym);
          if (found) activeSound = found;
          speak(b.dataset.say);
          render();
        };
      });
      host.querySelector('#playActiveIpa').onclick = () => speak(activeSound[3]);
      host.querySelector('#playIpaF').onclick = () => speak(activeSound[3], { gender: 'female' });
      host.querySelector('#playIpaM').onclick = () => speak(activeSound[3], { gender: 'male' });
      host.querySelector('#playIpaSlow').onclick = () => speak(activeSound[3], { rate: 0.68 });
      host.querySelector('#micIpaWord').onclick = () => triggerMicCheck('ipa-word', activeSound[3]);
      host.querySelectorAll('.mp-pair').forEach((b) => {
        b.onclick = () => {
          const mp = MINIMAL_PAIRS[+b.dataset.pi];
          if (!mp) return;
          speakDialogue([
            { text: mp[3], gender: 'female', pauseMs: 420 },
            { text: mp[4], gender: 'male', pauseMs: 200 },
          ], { rate: 0.78 });
        };
      });
    } else if (tab === 'reader') {
      const rInp = host.querySelector('#readerInp');
      let rTimer = null;
      const syncSents = () => {
        const sents = splitSentences(readerText);
        const box = host.querySelector('#readerSents');
        if (!box) return;
        box.innerHTML = sents.length ? sents.map((s, si) => {
          const keyId = `rd-sent-${si}`;
          const isRec = recordingTargetId === keyId;
          const trRes = readerShowIpa ? transcribeText(s) : null;
          const viTxt = readerViMap[s] || (trRes?.hasExactPhraseVi ? trRes.vn : '');
          return `<div class="reader-sent${readingSentIdx === si ? ' speaking' : ''}" data-rsi="${si}">
            <div class="reader-sent-top">
              <div class="reader-en" data-say="${esc(s)}" title="Bấm để nghe câu này">${esc(s)}</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap">
                <button type="button" class="spk-btn" data-say="${esc(s)}">🔊 Nghe</button>
                <button type="button" class="spk-btn" data-say="${esc(s)}" data-rate="0.72">🐢 Chậm</button>
                <button type="button" class="mic-btn${isRec ? ' rec' : ''} rd-mic" data-rsi="${si}">${isRec ? '⏹ Dừng thu' : '🎙️ Đọc thử'}</button>
              </div>
            </div>
            ${readerShowIpa && trRes ? `<div class="reader-ipa">${esc(trRes.ipa)}</div>` : ''}
            ${viTxt ? `<div class="reader-vi">🇻🇳 ${esc(viTxt)}</div>` : ''}
            <div data-sres="${keyId}">${lastSpeakResult[keyId] || ''}</div>
          </div>`;
        }).join('') : '<p class="muted">Hãy nhập hoặc chọn một đoạn văn tiếng Anh ở trên.</p>';
        bindReaderCards();
      };
      const bindReaderCards = () => {
        const sents = splitSentences(readerText);
        host.querySelectorAll('.reader-en[data-say]').forEach((el) => {
          el.onclick = () => speak(el.dataset.say);
        });
        host.querySelectorAll('.rd-mic').forEach((b) => {
          b.onclick = () => {
            const si = +b.dataset.rsi;
            if (sents[si]) triggerMicCheck(`rd-sent-${si}`, sents[si]);
          };
        });
      };
      bindReaderCards();
      rInp.addEventListener('input', () => {
        readerText = rInp.value;
        readingSentIdx = -1;
        if (rTimer) clearTimeout(rTimer);
        rTimer = setTimeout(syncSents, 180);
      });
      host.querySelectorAll('.rd-pre').forEach((b) => {
        b.onclick = () => {
          const p = READING_PASSAGES.find((x) => x.id === b.dataset.pid);
          if (!p) return;
          stopSpeak();
          readerText = p.text;
          readingSentIdx = -1;
          render();
        };
      });
      host.querySelector('#rdPlayAll').onclick = () => {
        const sents = splitSentences(readerText);
        if (!sents.length) return;
        speakPassage(sents, {
          loop: readerLoop,
          onSentence: (idx) => {
            readingSentIdx = idx;
            host.querySelectorAll('.reader-sent').forEach((el) => el.classList.toggle('speaking', +el.dataset.rsi === idx));
          },
          onDone: () => {
            readingSentIdx = -1;
            host.querySelectorAll('.reader-sent').forEach((el) => el.classList.remove('speaking'));
          },
        });
      };
      host.querySelector('#rdLoop').onclick = () => { readerLoop = !readerLoop; render(); };
      host.querySelector('#rdStop').onclick = () => {
        stopSpeak();
        readingSentIdx = -1;
        host.querySelectorAll('.reader-sent').forEach((el) => el.classList.remove('speaking'));
      };
      host.querySelector('#rdToggleIpa').onclick = () => { readerShowIpa = !readerShowIpa; syncSents(); render(); };
      host.querySelector('#rdTransAll').onclick = async (e) => {
        const btn = e.currentTarget;
        const sents = splitSentences(readerText);
        if (!sents.length) return;
        btn.disabled = true;
        btn.textContent = '⏳ Đang dịch từng câu...';
        for (const s of sents) {
          if (!readerViMap[s]) {
            const tr = await translateEnToViOnline(s);
            if (tr) readerViMap[s] = tr;
          }
        }
        if (!host.isConnected) return;
        btn.disabled = false;
        btn.textContent = '🌐 Dịch nghĩa tiếng Việt cả đoạn';
        syncSents();
      };
    } else if (tab === 'flash') {
      host.querySelectorAll('[data-fg]').forEach((b) => {
        b.onclick = () => {
          selGrade = +b.dataset.fg;
          selUnitId = `${selGrade}-1`;
          cardIdx = 0; flipped = false;
          render();
        };
      });
      host.querySelector('#fcUnitSel').onchange = (e) => {
        selUnitId = e.target.value;
        cardIdx = 0; flipped = false;
        render();
      };
      host.querySelector('#fcCard').onclick = (e) => {
        if (e.target.closest('button')) return;
        flipped = !flipped;
        render();
      };
      host.querySelector('#fcFlip').onclick = () => { flipped = !flipped; render(); };
      host.querySelector('#fcPrev').onclick = () => { cardIdx = (cardIdx - 1 + deck.length) % deck.length; flipped = false; render(); };
      host.querySelector('#fcNext').onclick = () => { cardIdx = (cardIdx + 1) % deck.length; flipped = false; render(); };
      host.querySelector('#fcSayWord').onclick = () => speak(card[0]);
      host.querySelector('#fcSayF').onclick = () => speak(card[0], { gender: 'female' });
      host.querySelector('#fcSayM').onclick = () => speak(card[0], { gender: 'male' });
      host.querySelector('#fcSaySlow').onclick = () => speak(card[0], { rate: 0.7 });
      host.querySelector('#fcSayEx').onclick = () => speak(card[4]);
      host.querySelector('#fcExF').onclick = () => speak(card[4], { gender: 'female' });
      host.querySelector('#fcExM').onclick = () => speak(card[4], { gender: 'male' });
      host.querySelector('#fcMic').onclick = () => triggerMicCheck('fc-word', card[0]);
      host.querySelector('#fcKnown').onclick = () => { toggleVocabKnown(card[0]); render(); };
    } else if (tab === 'speak') {
      host.querySelectorAll('[data-sg]').forEach((b) => {
        b.onclick = () => { stopSpeak(); speakingTurnIdx = -1; selGrade = +b.dataset.sg; dlgIdx = 0; render(); };
      });
      host.querySelectorAll('[data-di]').forEach((b) => {
        b.onclick = () => { stopSpeak(); speakingTurnIdx = -1; dlgIdx = +b.dataset.di; render(); };
      });
      const playFullDlg = (rateVal) => {
        speakDialogue(
          curDlg.turns.map((t) => ({ text: t.en, gender: t.g, pauseMs: 360 })),
          {
            rate: rateVal,
            onTurn: (idx) => {
              speakingTurnIdx = idx;
              host.querySelectorAll('.dlg-turn').forEach((el) => el.classList.toggle('speaking', +el.dataset.ti === idx));
            },
            onDone: () => {
              speakingTurnIdx = -1;
              host.querySelectorAll('.dlg-turn').forEach((el) => el.classList.remove('speaking'));
            },
          },
        );
      };
      host.querySelector('#dlgPlayAll').onclick = () => playFullDlg(getRate());
      host.querySelector('#dlgPlaySlow').onclick = () => playFullDlg(0.72);
      host.querySelector('#dlgStop').onclick = () => {
        stopSpeak();
        speakingTurnIdx = -1;
        host.querySelectorAll('.dlg-turn').forEach((el) => el.classList.remove('speaking'));
      };
      host.querySelector('#dlgToggleVi').onclick = () => { showVi = !showVi; render(); };
      host.querySelectorAll('.dlg-mic').forEach((b) => {
        b.onclick = () => {
          const ti = +b.dataset.ti;
          const t = curDlg.turns[ti];
          if (t) triggerMicCheck(`dlg-${selGrade}-${dlgIdx}-${ti}`, t.en);
        };
      });
    } else if (tab === 'dict') {
      host.querySelectorAll('[data-dg]').forEach((b) => {
        b.onclick = () => { selGrade = +b.dataset.dg; dictIdx = 0; render(); };
      });
      const fb = host.querySelector('#dictFb');
      const inp = host.querySelector('#dictInp');
      host.querySelector('#dictPlay').onclick = () => speak(dictItem.en);
      host.querySelector('#dictPlayF').onclick = () => speak(dictItem.en, { gender: 'female' });
      host.querySelector('#dictPlayM').onclick = () => speak(dictItem.en, { gender: 'male' });
      host.querySelector('#dictPlaySlow').onclick = () => speak(dictItem.en, { rate: 0.72 });
      host.querySelector('#dictPeek').onclick = () => {
        fb.innerHTML = `<div class="sol"><b>Câu chuẩn:</b> ${esc(dictItem.en)}</div>`;
      };
      const chk = () => {
        const val = inp.value;
        if (!val.trim()) { fb.innerHTML = '<p class="warn">Hãy nghe và gõ câu tiếng Anh trước.</p>'; return; }
        const ok = normEn(val) === normEn(dictItem.en);
        fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ Chuẩn xác 100%!' : '✘ Chưa khớp hoàn toàn.'}</b><div class="sol">Đáp án chuẩn: <b>${esc(dictItem.en)}</b></div></div>`;
      };
      host.querySelector('#dictChk').onclick = chk;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); chk(); } });
      host.querySelector('#dictPrev').onclick = () => { dictIdx = (dictIdx - 1 + dicts.length) % dicts.length; render(); };
      host.querySelector('#dictNext').onclick = () => { dictIdx = (dictIdx + 1) % dicts.length; render(); };
    }
  };

  const unsubVoices = onVoicesChanged((enVoices) => {
    if (!host.isConnected) { unsubVoices(); return; }
    const sel = host.querySelector('#voiceSel');
    if (sel) sel.innerHTML = buildVoiceOptions(enVoices, getVoiceUri());
  });

  render();
}
