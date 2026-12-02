// Dữ liệu 4 mục tiêu học tập Tiếng Anh THCS (Lấy lại gốc, Đề kiểm tra, Thi vào lớp 10, HSG & Chuyên Anh)
import { GRADES, ALL } from './content.js';
import { MC, TX, PRON, STRESS } from './qkit.js';
import { pick, shuffle } from './util.js';

// 1. Lộ trình Lấy lại gốc theo từng lớp 6–9
export const ROOT_TRACKS = {
  6: [
    ['Nền tảng 1 · Thì Hiện tại đơn & Trạng từ tần suất', 'Chia V(s/es), trợ động từ do/does và quy tắc vị trí trạng từ.', '6-1'],
    ['Nền tảng 2 · Thì Hiện tại tiếp diễn & Mô tả bạn bè', 'Cấu trúc am/is/are + V-ing và quy tắc gấp đôi phụ âm cuối.', '6-3'],
    ['Nền tảng 3 · So sánh hơn & So sánh nhất tính từ', 'Tính từ ngắn (-er/-est) vs tính từ dài (more/most) và ngoại lệ good/bad.', '6-4'],
    ['Nền tảng 4 · Quá khứ đơn, Điều kiện loại 1 & Tương lai will', 'Xử lý động từ bất quy tắc thông dụng và câu điều kiện có thật.', '6-8'],
  ],
  7: [
    ['Nền tảng 1 · Sở thích + V-ing & Câu đơn', 'Động từ enjoy/fancy/avoid + V-ing và ghép danh từ trong câu đơn.', '7-1'],
    ['Nền tảng 2 · Quá khứ đơn & Quy tắc phát âm đuôi -ed', 'Thành thạo 3 nhóm /ɪd/, /t/, /d/ và chia câu hỏi quá khứ.', '7-3'],
    ['Nền tảng 3 · Cấu trúc so sánh like / different from / as...as', 'So sánh bằng, không bằng và chọn tính từ đuôi -ing/-ed.', '7-4'],
    ['Nền tảng 4 · Câu nhượng bộ Although / However & Mạo từ địa danh', 'Không bao giờ lặp Although...but; nắm chắc mạo từ the USA/the UK.', '7-8'],
  ],
  8: [
    ['Nền tảng 1 · So sánh hơn của Trạng từ & Câu ghép FANBOYS', 'Phân biệt nhanh hơn (faster) và trạng từ dài (more fluently); dùng so vs therefore.', '8-2'],
    ['Nền tảng 2 · Quá khứ tiếp diễn cắt ngang (When / While)', 'Phân biệt hành động kéo dài làm nền (was/were + V-ing) vs xen vào.', '8-9'],
    ['Nền tảng 3 · Điều kiện loại 1 nâng cao (Unless) & Thời gian tương lai', 'Mệnh đề thời gian when/as soon as/until dùng Hiện tại đơn.', '8-7'],
    ['Nền tảng 4 · Câu tường thuật (Reported Speech) cơ bản & câu hỏi', 'Đổi ngôi – Lùi thì – Đổi trạng từ trong câu trần thuật và câu hỏi.', '8-11'],
  ],
  9: [
    ['Nền tảng 1 · Thì Hiện tại hoàn thành & Câu ước (Wish)', 'Phân biệt Quá khứ đơn vs Hiện tại hoàn thành; ước hiện tại dùng V-ed/were.', '9-5'],
    ['Nền tảng 2 · Động từ + V-ing / to-V & Wh- + to V', 'Làm chủ suggest, advise, remember/forget và cụm động từ vào 10.', '9-6'],
    ['Nền tảng 3 · Mệnh đề quan hệ Xác định & Không xác định', 'Dùng chuẩn who, which, whose, that và lệnh cấm that sau dấu phẩy.', '9-10'],
    ['Nền tảng 4 · So sánh kép & Mệnh đề nhượng bộ / so...that / such...that', 'The + S.hơn..., the + S.hơn... và phân biệt Because vs Because of.', '9-12'],
  ],
};

// Kiểm tra chẩn đoán lỗ hổng kiến thức đầu vào (12 câu trải đều từ lớp 6 tới lớp đang học)
export function buildDiagnosticQuestions(grade = 8) {
  const pool = ALL.filter((u) => u.g <= grade);
  const picked = shuffle(pool).slice(0, 12);
  return picked.map((u) => {
    const q = pick(u.gen)();
    return { ...q, cid: u.id, topic: `Lớp ${u.g} · Unit ${u.n}: ${u.t}` };
  });
}

// 2. Cấu hình Đề kiểm tra định kỳ 15p / Giữa kỳ / Cuối kỳ
export const EXAM_PRESETS = [
  { id: '15p', name: 'Kiểm tra 15 phút', count: 12, minutes: 15, desc: '12 câu trọng tâm Phát âm – Ngữ pháp – Từ vựng ngắn gọn theo 4 Unit đầu/giữa kỳ.' },
  { id: 'gk', name: 'Đề thi Giữa học kỳ', count: 20, minutes: 30, desc: '20 câu tổng hợp nửa đầu học kỳ (Phát âm, Trọng âm, Ngữ pháp, Chọn từ, Sửa lỗi).' },
  { id: 'ck', name: 'Đề thi Cuối học kỳ', count: 25, minutes: 45, desc: '25 câu toàn bộ 12 Units của khối lớp kèm đánh giá điểm yếu theo từng Unit.' },
];

export function buildExamQuestions(grade = 8, presetId = '15p', term = 'all') {
  const preset = EXAM_PRESETS.find((x) => x.id === presetId) || EXAM_PRESETS[0];
  let units = GRADES.find((x) => x.g === +grade)?.list || GRADES[2].list;
  if (term === 'hk1') units = units.slice(0, 6);
  else if (term === 'hk2') units = units.slice(6, 12);

  const gens = units.flatMap((u) => u.gen.map((fn) => ({ u, fn })));
  const out = [];
  for (let i = 0; i < preset.count; i++) {
    const { u, fn } = gens[Math.floor((i * gens.length) / preset.count) % gens.length];
    const q = fn();
    out.push({ ...q, cid: u.id, topic: `Unit ${u.n}. ${u.t}` });
  }
  return shuffle(out);
}

// 3. Ôn thi vào lớp 10 Tiếng Anh (7 Chuyên đề vàng)
export const THI10_GENS = {
  // Câu bị động (Passive Voice)
  passive: () => MC(
    'Traditional conical hats ______ by artisans in Chuong Village for centuries.',
    ['have been made', 'have made', 'were making', 'are making'],
    'Chủ ngữ chỉ vật (<i>conical hats</i>) nhận hành động + có <i>for centuries</i> ⇒ Bị động Hiện tại hoàn thành: <b>have been made</b>.'
  ),
  passiveModal: () => MC(
    'Single-use plastic bags should ______ with reusable cloth bags.',
    ['be replaced', 'replace', 'replacing', 'to replace'],
    'Bị động với động từ khuyết thiếu: <code>should + be + V3/ed</code> ⇒ <b>be replaced</b>.'
  ),
  // Câu điều kiện loại 1 & 2
  cond2: () => MC(
    'If I ______ fluent in English now, I could apply for the international scholarship.',
    ['were', 'am', 'will be', 'have been'],
    'Điều kiện loại 2 (giả định trái hiện tại với <i>now / could</i>): mệnh đề <i>If</i> dùng <b>were</b>.'
  ),
  wishPresent: () => TX(
    'Viết lại câu với Wish: I don\'t have enough time to practise speaking. → I wish I ______ enough time.',
    'had',
    'Ước trái hiện tại: lùi <i>don\'t have</i> về khẳng định Quá khứ đơn → <b>had</b>.'
  ),
  // Mệnh đề quan hệ + Rút gọn
  relClause: () => MC(
    'The festival ______ attracts thousands of tourists every spring is held in Hue.',
    ['which', 'who', 'where', 'whose'],
    'Thay thế cho danh từ chỉ sự vật <i>The festival</i> làm chủ ngữ cho động từ <i>attracts</i> ⇒ dùng <b>which</b> (hoặc <i>that</i>).'
  ),
  // Câu gián tiếp
  reported: () => MC(
    'My teacher asked me how long ______ to finish the reading passage.',
    ['it took me', 'did it take me', 'does it take me', 'it takes me'],
    'Câu hỏi tường thuật giữ nguyên trật tự khẳng định S + V và lùi thì về quá khứ ⇒ <b>it took me</b>.'
  ),
  // Viết lại câu chuyển đổi chuẩn đề vào 10
  rewriteAlthough: () => TX(
    'Viết lại không đổi nghĩa: Although the traffic was terrible, we arrived on time. → Despite the ______ traffic, we arrived on time.',
    'terrible',
    'Chuyển <i>Although + S + V</i> thành cụm danh từ sau <i>Despite</i>: <b>Despite the terrible traffic</b>.'
  ),
  rewriteSoSuch: () => TX(
    'Chuyển sang "such ... that": The test was so difficult that few students finished early. → It was such a ______ test that few students finished early.',
    'difficult',
    'Cấu trúc tương đương: <i>so + adj</i> ↔ <i>such a + adj + N</i> → <b>difficult</b>.'
  ),
  wordForm1: () => TX(
    'Chia từ loại của "pollute": Air ______ is one of the biggest challenges in megacities.',
    'pollution',
    'Sau tính từ/danh từ ghép <i>Air</i> cần danh từ → <b>pollution</b> (sự ô nhiễm).'
  ),
  phrasal1: () => MC(
    'Remember to ______ the lights before leaving the laboratory to save energy.',
    ['turn off', 'turn on', 'turn up', 'take off'],
    'Tắt đèn để tiết kiệm điện là <b>turn off</b>.'
  ),
};

export const THI10_TOPICS = [
  {
    id: 'phat-am-10',
    title: '1. Phát âm (-ed, -s/es, nguyên âm) & Trọng âm',
    badge: '4 câu đề chuẩn',
    desc: 'Phát âm -ed, -s/-es, cặp nguyên âm dễ nhầm và quy tắc trọng âm 2–3 âm tiết.',
    gens: [
      () => PRON([['visited', 'visit<u>ed</u>'], ['worked', 'work<u>ed</u>'], ['stopped', 'stopp<u>ed</u>'], ['laughed', 'laugh<u>ed</u>']], '<b>visited</b> đọc /ɪd/; các từ còn lại đọc /t/.'),
      () => PRON([['watches', 'watch<u>es</u>'], ['books', 'book<u>s</u>'], ['cats', 'cat<u>s</u>'], ['maps', 'map<u>s</u>']], '<b>watches</b> đọc /ɪz/; các từ còn lại đọc /s/.'),
      () => STRESS([['historic', 'hɪˈstɒrɪk'], ['popular', 'ˈpɒpjələ'], ['cultural', 'ˈkʌltʃrəl'], ['national', 'ˈnæʃnəl']], '<b>historic</b> (đuôi -ic) nhấn âm 2; các từ còn lại nhấn âm 1.'),
      () => STRESS([['engineer', 'ˌendʒɪˈnɪə'], ['teacher', 'ˈtiːtʃə'], ['doctor', 'ˈdɒktə'], ['pilot', 'ˈpaɪlət']], '<b>engineer</b> (đuôi -eer) nhấn âm 3; các nghề còn lại nhấn âm 1.'),
    ],
  },
  {
    id: 'thi-hoa-hop',
    title: '2. 8 Thì cốt lõi & Hòa hợp Chủ ngữ – Động từ',
    badge: 'Trọng tâm 2đ',
    desc: 'Phân biệt Hiện tại hoàn thành >< Quá khứ đơn, Quá khứ tiếp diễn >< Quá khứ đơn, Tương lai.',
    gens: [
      () => MC('My uncle ______ for this software company since 2019.', ['has worked', 'worked', 'works', 'is working'], 'Có <i>since 2019</i> → Hiện tại hoàn thành <b>has worked</b>.'),
      () => MC('Neither Nga nor her friends ______ ready for the debate yet.', ['are', 'is', 'was', 'has been'], 'Quy tắc <code>Neither A nor B</code> chia động từ theo chủ ngữ gần nhất B (<i>her friends</i> số nhiều) → <b>are</b>.'),
      () => TX('Chia động từ: While the children (play) ______ in the yard, it started to rain.', 'were playing', 'Hành động đang diễn ra trong quá khứ bị trời mưa xen vào → <b>were playing</b>.'),
    ],
  },
  {
    id: 'bi-dong-gian-tiep',
    title: '3. Câu Bị động (Passive) & Câu Tường thuật (Reported)',
    badge: 'Hay ra viết câu',
    desc: 'Chuyển đổi bị động các thì + modal verbs; tường thuật câu kể & câu hỏi.',
    gens: [THI10_GENS.passive, THI10_GENS.passiveModal, THI10_GENS.reported],
  },
  {
    id: 'dieu-kien-uoc',
    title: '4. Câu Điều kiện (Loại 1, 2) & Câu Ước (Wish)',
    badge: 'Chắc điểm',
    desc: 'Phân biệt điều kiện có thật vs giả định không có thật, cấu trúc Unless & Wish.',
    gens: [
      THI10_GENS.cond2,
      THI10_GENS.wishPresent,
      () => MC('Unless we protect mangrove forests, coastal areas ______ badly flooded.', ['will be', 'would be', 'were', 'are being'], '<i>Unless + Hiện tại đơn</i> là ĐK loại 1 → mệnh đề chính chia <b>will be</b>.'),
    ],
  },
  {
    id: 'menh-de-qh',
    title: '5. Mệnh đề quan hệ & Mệnh đề trạng ngữ',
    badge: 'Ngữ pháp 9',
    desc: 'Who, Whom, Which, Whose, That, Where, When & dấu phẩy không dùng That.',
    gens: [
      THI10_GENS.relClause,
      () => MC('Da Nang, ______ attracts millions of visitors each year, is famous for its clean beaches.', ['which', 'that', 'where', 'who'], 'Có dấu phẩy (mệnh đề không xác định) làm chủ ngữ chỉ vật → bắt buộc dùng <b>which</b> (không dùng <i>that</i>).'),
      THI10_GENS.rewriteAlthough,
    ],
  },
  {
    id: 'cum-tu-loai',
    title: '6. Từ loại (Word Form) & Cụm động từ / Giới từ',
    badge: 'Từ vựng vào 10',
    desc: 'Danh – Động – Tính – Trạng từ & Phrasal Verbs thường gặp trong đề sở GD.',
    gens: [
      THI10_GENS.wordForm1,
      THI10_GENS.phrasal1,
      () => TX('Chia từ loại của "tradition": Ao dai is the ______ dress of Vietnamese women.', 'traditional', 'Trước danh từ <i>dress</i> cần tính từ → <b>traditional</b>.'),
    ],
  },
  {
    id: 'viet-cau-10',
    title: '7. Viết lại câu đồng nghĩa & So sánh kép',
    badge: 'Phần tự luận',
    desc: 'Chuyển đổi Although/Despite, So/Such, Suggest, Used to, So sánh kép.',
    gens: [
      THI10_GENS.rewriteSoSuch,
      () => TX('Hoàn thành viết lại câu: "Why don\'t we plant more trees?" said Minh. → Minh suggested ______ more trees.', 'planting', 'Cấu trúc đồng nghĩa lời rủ: <i>suggest + V-ing</i> → <b>planting</b>.'),
      () => MC('The more books you read, ______ knowledge you gain.', ['the more', 'the most', 'more', 'most'], 'So sánh kép: <b>The more ... the more ...</b>'),
    ],
  },
];

export function buildThi10Exam() {
  const allGens = THI10_TOPICS.flatMap((tp) => tp.gens.map((g) => ({ tp, g })));
  const qs = [];
  for (let i = 0; i < 40; i++) {
    const { tp, g } = allGens[i % allGens.length];
    qs.push({ ...g(), topic: tp.title });
  }
  return shuffle(qs);
}

// 4. Thi Học sinh giỏi & Chuyên Anh
export const HSG_GENS = [
  () => MC(
    'Scarcely ______ the classroom when the school bell rang.',
    ['had the teacher entered', 'the teacher had entered', 'entered the teacher', 'has the teacher entered'],
    'Đảo ngữ với từ phủ định đứng đầu (<i>Scarcely ... when</i>): <b>Scarcely + had + S + V3/ed + when + S + V2/ed</b>.'
  ),
  () => MC(
    'Not only ______ fluent in English, but she also writes poetry in French.',
    ['is she', 'she is', 'does she', 'she was'],
    'Đảo ngữ với <i>Not only</i> đứng đầu câu: đảo động từ <i>to be</i> lên trước chủ ngữ ⇒ <b>is she</b>.'
  ),
  () => TX(
    'Word Formation (Chuyên Anh): Despite the (convenient) ______ of living far from downtown, they love the quietness.',
    'inconvenience',
    'Sau mạo từ <i>the</i> và trước <i>of</i> cần danh từ; nghĩa nhượng bộ tương phản ("dù bất tiện...") → <b>inconvenience</b>.'
  ),
  () => MC(
    'The manager had no choice but to call ______ the outdoor event due to the storm.',
    ['off', 'on', 'up', 'for'],
    'Cụm động từ nâng cao: <b>call off</b> = <i>cancel</i> (hủy bỏ).'
  ),
  () => MC(
    'It is high time students ______ more attention to critical reading skills.',
    ['paid', 'pay', 'will pay', 'have paid'],
    'Cấu trúc giả định: <code>It is (high/about) time + S + V(quá khứ đơn)</code> ⇒ <b>paid</b>.'
  ),
  () => MC(
    'Had we taken the earlier train, we ______ stuck in this heavy traffic now.',
    ["wouldn't be", "wouldn't have been", "won't be", 'hadn\'t been'],
    'Câu điều kiện hỗn hợp (loại 3 ở vế giả định quá khứ + loại 2 ở kết quả hiện tại <i>now</i>) ⇒ <b>wouldn\'t be</b>.'
  ),
  () => TX(
    'Viết lại dùng "to": She is too young to join the national Olympiad team. → She isn\'t old ______ to join the team.',
    'enough',
    'Chuyển đổi cấu trúc: <code>too + adj + to V</code> ↔ <code>not + adj(trái nghĩa) + enough + to V</code>.'
  ),
  () => MC(
    'He hit the nail on the ______ when he pointed out the flaw in our plan.',
    ['head', 'hand', 'finger', 'top'],
    'Thành ngữ (Idiom): <b>hit the nail on the head</b> = nói trúng trọng tâm, nói chính xác vấn đề.'
  ),
  () => MC(
    'Tìm lỗi sai (nhập chữ cái A/B/C/D): "<u>The number of</u> students attending the seminar <u>have</u> increased <u>dramatically</u> <u>since</u> last month."',
    ['have (sai hòa hợp S-V)', 'The number of', 'dramatically', 'since'],
    '<code>The number of + N số nhiều</code> chia động từ <b>SỐ ÍT</b> ⇒ sửa <i>have</i> thành <b>has</b>.'
  ),
  () => TX(
    'Open Cloze (điền 1 từ): Practice makes ______, so keep speaking English every day.',
    'perfect',
    'Thành ngữ quen thuộc: <b>Practice makes perfect</b> (Có công mài sắt có ngày nên kim).'
  ),
];

export const HSG_MODULES = [
  {
    id: 'hsg-inv',
    title: 'Đảo ngữ & Cấu trúc giả định nâng cao',
    color: '#9b6cff',
    tip: '<i>Hardly/Scarcely ... when</i>, <i>No sooner ... than</i>, <i>Not only ... but also</i>, <i>It\'s high time S + V2/ed</i>.',
    prob: 'Scarcely ______ the station when the express train departed.',
    steps: [
      'Nhận diện từ khóa <b>Scarcely</b> đứng đầu câu kèm vế <b>when + QKĐ</b>.',
      'Áp dụng công thức đảo ngữ Quá khứ hoàn thành: <code>Scarcely + had + S + V3/ed</code>.',
    ],
    ans: 'had he reached / had we arrived',
    gen: [HSG_GENS[0], HSG_GENS[1], HSG_GENS[4]],
  },
  {
    id: 'hsg-wf',
    title: 'Word Formation & Collocations / Idioms Chuyên Anh',
    color: '#ff8c42',
    tip: 'Kiểm tra tiền tố phủ định (<i>in-, un-, dis-, im-, il-, ir-</i>), danh/tính/trạng từ và thành ngữ cố định.',
    prob: 'Despite the (convenient) ______ of commuting long distances, the suburbs are peaceful.',
    steps: [
      'Xác định từ loại sau mạo từ <i>the</i> → cần Danh từ (<i>convenience</i>).',
      'Xét nghĩa tương phản sau <i>Despite</i> → thêm tiền tố phủ định <i>in-</i>: <b>inconvenience</b>.',
    ],
    ans: 'inconvenience',
    gen: [HSG_GENS[2], HSG_GENS[3], HSG_GENS[7]],
  },
  {
    id: 'hsg-cond',
    title: 'Điều kiện hỗn hợp, Sửa lỗi & Open Cloze',
    color: '#2bb673',
    tip: 'Phân biệt <code>The number of + V(ít)</code> >< <code>A number of + V(nhiều)</code> và câu điều kiện hỗn hợp 3–2.',
    prob: 'The number of participants in the English Olympiad (be) ______ rising every year.',
    steps: [
      '<i>The number of + N số nhiều</i> nhấn mạnh "con số lượng" nên chủ ngữ mang tính <b>số ít</b>.',
      'Chia động từ Hiện tại tiếp diễn số ít: <b>is</b>.',
    ],
    ans: 'is',
    gen: [HSG_GENS[5], HSG_GENS[6], HSG_GENS[8], HSG_GENS[9]],
  },
];

export function buildHsgArena() {
  return shuffle([...HSG_GENS, ...HSG_GENS.slice(0, 2)]).slice(0, 12).map((g, i) => ({
    ...g(),
    topic: `HSG · Câu chuyên ${i + 1}`,
  }));
}