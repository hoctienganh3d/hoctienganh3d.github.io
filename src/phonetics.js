// Bộ tra cứu & chuyển đổi từ / câu Tiếng Anh ↔ Tiếng Việt đa nghĩa & phiên âm IPA
import { ALL } from './content.js';
import {
  POS_LABEL_VI, MULTI_SENSE_DICT,
  stripViAccents, looksLikeVietnamese, fetchOxfordLikeDetails,
} from './dictionary.js';

export { POS_LABEL_VI, looksLikeVietnamese };

// Từ điển bổ sung: [ipa, pos, tiếng Việt] cho từ thông dụng, bất quy tắc & viết tắt
const EXTRA_IPA = {
  sit: ['/sɪt/', 'v', 'ngồi'], moon: ['/muːn/', 'n', 'mặt trăng'], bed: ['/bed/', 'n', 'cái giường'],
  bird: ['/bɜːd/', 'n', 'con chim'], door: ['/dɔː/', 'n', 'cửa ra vào'], cat: ['/kæt/', 'n', 'con mèo'],
  cup: ['/kʌp/', 'n', 'cái tách/cốc'], car: ['/kɑː/', 'n', 'xe ô tô'], hot: ['/hɒt/', 'adj', 'nóng'],
  near: ['/nɪə/', 'prep', 'gần'], tour: ['/tʊə/', 'n', 'chuyến du lịch'], fish: ['/fɪʃ/', 'n', 'con cá'],
  zoo: ['/zuː/', 'n', 'sở thú'], vision: ['/ˈvɪʒn/', 'n', 'tầm nhìn / thị lực'], sing: ['/sɪŋ/', 'v', 'hát'],
  red: ['/red/', 'adj', 'màu đỏ'], hair: ['/heə/', 'n', 'tóc'], tea: ['/tiː/', 'n', 'trà'], jam: ['/dʒæm/', 'n', 'mứt'],
  sunlight: ['/ˈsʌnlaɪt/', 'n', 'ánh nắng mặt trời'], river: ['/ˈrɪvə/', 'n', 'dòng sông'],
  a: ['/ə/', 'art', 'một'], an: ['/ən/', 'art', 'một'], the: ['/ðə/', 'art', 'cái/người (đã xác định)'],
  i: ['/aɪ/', 'pron', 'tôi / mình / em'], you: ['/juː/', 'pron', 'bạn / các bạn'], he: ['/hiː/', 'pron', 'anh ấy / cậu ấy'],
  she: ['/ʃiː/', 'pron', 'cô ấy / bạn nữ ấy'], it: ['/ɪt/', 'pron', 'nó'], we: ['/wiː/', 'pron', 'chúng ta'], they: ['/ðeɪ/', 'pron', 'họ / chúng'],
  me: ['/miː/', 'pron', 'tôi (tân ngữ)'], him: ['/hɪm/', 'pron', 'anh ấy'], her: ['/hɜː/', 'pron', 'cô ấy / của cô ấy'],
  us: ['/ʌs/', 'pron', 'chúng ta'], them: ['/ðem/', 'pron', 'họ'], my: ['/maɪ/', 'det', 'của tôi'],
  your: ['/jɔː/', 'det', 'của bạn'], his: ['/hɪz/', 'det', 'của anh ấy'], our: ['/ˈaʊə/', 'det', 'của chúng ta'], their: ['/ðeə/', 'det', 'của họ'],
  am: ['/æm/', 'v', 'là / thì'], is: ['/ɪz/', 'v', 'là / thì'], are: ['/ɑː/', 'v', 'là / thì / khỏe'],
  was: ['/wɒz/', 'v', 'đã là'], were: ['/wɜː/', 'v', 'đã là'], be: ['/biː/', 'v', 'thì / là / ở'],
  been: ['/biːn/', 'v', 'đã từng'], being: ['/ˈbiːɪŋ/', 'v', 'đang là'],
  do: ['/duː/', 'v', 'làm'], does: ['/dʌz/', 'v', 'làm'], did: ['/dɪd/', 'v', 'đã làm'], done: ['/dʌn/', 'v', 'đã hoàn thành'],
  have: ['/hæv/', 'v', 'có / ăn'], has: ['/hæz/', 'v', 'có'], had: ['/hæd/', 'v', 'đã có'],
  can: ['/kæn/', 'modal', 'có thể'], could: ['/kʊd/', 'modal', 'có thể (quá khứ / lịch sự)'],
  will: ['/wɪl/', 'modal', 'sẽ'], would: ['/wʊd/', 'modal', 'sẽ / muốn'], should: ['/ʃʊd/', 'modal', 'nên'],
  must: ['/mʌst/', 'modal', 'phải'], may: ['/meɪ/', 'modal', 'có lẽ / xin phép'], might: ['/maɪt/', 'modal', 'có lẽ'],
  "i'm": ['/aɪm/', 'phr', 'tôi là'], "you're": ['/jʊə/', 'phr', 'bạn là'], "he's": ['/hiːz/', 'phr', 'anh ấy là'],
  "she's": ['/ʃiːz/', 'phr', 'cô ấy là'], "it's": ['/ɪts/', 'phr', 'nó là'], "we're": ['/wɪə/', 'phr', 'chúng ta là'], "they're": ['/ðeə/', 'phr', 'họ là'],
  "don't": ['/dəʊnt/', 'phr', 'không'], "doesn't": ['/ˈdʌznt/', 'phr', 'không'], "didn't": ['/ˈdɪdnt/', 'phr', 'đã không'],
  "can't": ['/kɑːnt/', 'phr', 'không thể'], "won't": ['/wəʊnt/', 'phr', 'sẽ không'], "isn't": ['/ˈɪznt/', 'phr', 'không phải'],
  "aren't": ['/ɑːnt/', 'phr', 'không phải'], "let's": ['/lets/', 'phr', 'hãy cùng'],
  hello: ['/həˈləʊ/', 'int', 'xin chào'], hi: ['/haɪ/', 'int', 'chào bạn'], goodbye: ['/ˌɡʊdˈbaɪ/', 'int', 'tạm biệt'],
  bye: ['/baɪ/', 'int', 'tạm biệt'], please: ['/pliːz/', 'adv', 'làm ơn / vui lòng'],
  thank: ['/θæŋk/', 'v', 'cảm ơn'], thanks: ['/θæŋks/', 'int', 'cảm ơn'], sorry: ['/ˈsɒri/', 'adj', 'xin lỗi'],
  excuse: ['/ɪkˈskjuːz/', 'v', 'xin phép / thứ lỗi'], welcome: ['/ˈwelkəm/', 'adj', 'được chào đón'],
  yes: ['/jes/', 'adv', 'vâng / có'], no: ['/nəʊ/', 'adv', 'không'], not: ['/nɒt/', 'adv', 'không'],
  okay: ['/ˌəʊˈkeɪ/', 'int', 'được / ổn'], ok: ['/ˌəʊˈkeɪ/', 'int', 'được / ổn'],
  what: ['/wɒt/', 'pron', 'cái gì / gì'], where: ['/weə/', 'adv', 'ở đâu'], when: ['/wen/', 'adv', 'khi nào'],
  why: ['/waɪ/', 'adv', 'tại sao'], who: ['/huː/', 'pron', 'ai'], which: ['/wɪtʃ/', 'pron', 'cái nào'],
  whose: ['/huːz/', 'pron', 'của ai'], how: ['/haʊ/', 'adv', 'như thế nào / bao nhiêu'],
  this: ['/ðɪs/', 'det', 'này'], that: ['/ðæt/', 'det', 'kia / đó'], these: ['/ðiːz/', 'det', 'những cái này'],
  those: ['/ðəʊz/', 'det', 'những cái kia'], here: ['/hɪə/', 'adv', 'ở đây'], there: ['/ðeə/', 'adv', 'ở kia'],
  now: ['/naʊ/', 'adv', 'bây giờ'], then: ['/ðen/', 'adv', 'sau đó / khi đó'],
  and: ['/ænd/', 'conj', 'và'], but: ['/bʌt/', 'conj', 'nhưng'], or: ['/ɔː/', 'conj', 'hoặc'],
  so: ['/səʊ/', 'conj', 'vì vậy / rất'], because: ['/bɪˈkɒz/', 'conj', 'bởi vì'], although: ['/ɔːlˈðəʊ/', 'conj', 'mặc dù'],
  though: ['/ðəʊ/', 'conj', 'mặc dù'], however: ['/haʊˈevə/', 'adv', 'tuy nhiên'], therefore: ['/ˈðeəfɔː/', 'adv', 'do đó'],
  if: ['/ɪf/', 'conj', 'nếu'], unless: ['/ənˈles/', 'conj', 'trừ phi / nếu không'],
  in: ['/ɪn/', 'prep', 'trong'], on: ['/ɒn/', 'prep', 'trên / vào'], at: ['/æt/', 'prep', 'tại / lúc'],
  to: ['/tuː/', 'prep', 'tới / để'], for: ['/fɔː/', 'prep', 'cho / trong khoảng'], from: ['/frɒm/', 'prep', 'từ'],
  with: ['/wɪð/', 'prep', 'với'], without: ['/wɪˈðaʊt/', 'prep', 'không có'], about: ['/əˈbaʊt/', 'prep', 'về / khoảng'],
  by: ['/baɪ/', 'prep', 'bằng / bởi'], of: ['/ɒv/', 'prep', 'của'],
  good: ['/ɡʊd/', 'adj', 'tốt / giỏi'], nice: ['/naɪs/', 'adj', 'đẹp / tốt bụng'], great: ['/ɡreɪt/', 'adj', 'tuyệt vời'],
  fine: ['/faɪn/', 'adj', 'khỏe / ổn'], well: ['/wel/', 'adv', 'tốt / khỏe'], bad: ['/bæd/', 'adj', 'tệ / xấu'],
  best: ['/best/', 'adj', 'tốt nhất'], better: ['/ˈbetə/', 'adj', 'tốt hơn'], worse: ['/wɜːs/', 'adj', 'tệ hơn'], worst: ['/wɜːst/', 'adj', 'tệ nhất'],
  morning: ['/ˈmɔːnɪŋ/', 'n', 'buổi sáng'], afternoon: ['/ˌɑːftəˈnuːn/', 'n', 'buổi chiều'],
  evening: ['/ˈiːvnɪŋ/', 'n', 'buổi tối'], night: ['/naɪt/', 'n', 'ban đêm'], day: ['/deɪ/', 'n', 'ngày'],
  today: ['/təˈdeɪ/', 'adv', 'hôm nay'], tomorrow: ['/təˈmɒrəʊ/', 'adv', 'ngày mai'], yesterday: ['/ˈjestədeɪ/', 'adv', 'hôm qua'],
  week: ['/wiːk/', 'n', 'tuần'], month: ['/mʌnθ/', 'n', 'tháng'], year: ['/jɪə/', 'n', 'năm'],
  time: ['/taɪm/', 'n', 'thời gian'], hour: ['/ˈaʊə/', 'n', 'giờ / tiếng'], minute: ['/ˈmɪnɪt/', 'n', 'phút'], second: ['/ˈsekənd/', 'n', 'giây / thứ hai'],
  always: ['/ˈɔːlweɪz/', 'adv', 'luôn luôn'], usually: ['/ˈjuːʒuəli/', 'adv', 'thường xuyên'],
  often: ['/ˈɒfn/', 'adv', 'hay / thường'], sometimes: ['/ˈsʌmtaɪmz/', 'adv', 'thỉnh thoảng'],
  never: ['/ˈnevə/', 'adv', 'không bao giờ'], every: ['/ˈevri/', 'det', 'mỗi / mọi'],
  very: ['/ˈveri/', 'adv', 'rất'], really: ['/ˈrɪəli/', 'adv', 'thực sự'],
  school: ['/skuːl/', 'n', 'trường học'], student: ['/ˈstjuːdnt/', 'n', 'học sinh / sinh viên'],
  teacher: ['/ˈtiːtʃə/', 'n', 'giáo viên'], class: ['/klɑːs/', 'n', 'lớp học'],
  classroom: ['/ˈklɑːsruːm/', 'n', 'phòng học'], homework: ['/ˈhəʊmwɜːk/', 'n', 'bài tập về nhà'], lesson: ['/ˈlesn/', 'n', 'bài học'],
  english: ['/ˈɪŋɡlɪʃ/', 'n', 'tiếng Anh'], maths: ['/mæθs/', 'n', 'môn Toán'], science: ['/ˈsaɪəns/', 'n', 'khoa học'],
  history: ['/ˈhɪstri/', 'n', 'lịch sử'], geography: ['/dʒiˈɒɡrəfi/', 'n', 'địa lý'], music: ['/ˈmjuːzɪk/', 'n', 'âm nhạc'], art: ['/ɑːt/', 'n', 'mỹ thuật / nghệ thuật'],
  pronunciation: ['/prəˌnʌnsiˈeɪʃn/', 'n', 'cách phát âm'], pronounce: ['/prəˈnaʊns/', 'v', 'phát âm'],
  vocabulary: ['/vəˈkæbjələri/', 'n', 'từ vựng'], grammar: ['/ˈɡræmə/', 'n', 'ngữ pháp'], dictionary: ['/ˈdɪkʃənri/', 'n', 'từ điển'],
  listen: ['/ˈlɪsn/', 'v', 'nghe'], speak: ['/spiːk/', 'v', 'nói'], speaking: ['/ˈspiːkɪŋ/', 'n', 'kỹ năng nói'],
  read: ['/riːd/', 'v', 'đọc'], write: ['/raɪt/', 'v', 'viết'], learn: ['/lɜːn/', 'v', 'học'],
  study: ['/ˈstʌdi/', 'v', 'học tập / nghiên cứu'], practice: ['/ˈpræktɪs/', 'n', 'sự luyện tập'], practise: ['/ˈpræktɪs/', 'v', 'luyện tập'],
  word: ['/wɜːd/', 'n', 'từ vựng'], sentence: ['/ˈsentəns/', 'n', 'câu'], question: ['/ˈkwestʃən/', 'n', 'câu hỏi'],
  answer: ['/ˈɑːnsə/', 'v/n', 'trả lời / đáp án'], example: ['/ɪɡˈzɑːmpl/', 'n', 'ví dụ'], sound: ['/saʊnd/', 'n', 'âm thanh'], voice: ['/vɔɪs/', 'n', 'giọng nói'],
  friend: ['/frend/', 'n', 'bạn bè'], family: ['/ˈfæməli/', 'n', 'gia đình'], mother: ['/ˈmʌðə/', 'n', 'mẹ'], father: ['/ˈfɑːðə/', 'n', 'bố / cha'],
  parent: ['/ˈpeərənt/', 'n', 'bố hoặc mẹ'], parents: ['/ˈpeərənts/', 'n', 'bố mẹ'], brother: ['/ˈbrʌðə/', 'n', 'anh / em trai'], sister: ['/ˈsɪstə/', 'n', 'chị / em gái'],
  people: ['/ˈpiːpl/', 'n', 'con người / mọi người'], person: ['/ˈpɜːsn/', 'n', 'một người'], child: ['/tʃaɪld/', 'n', 'đứa trẻ'], children: ['/ˈtʃɪldrən/', 'n', 'trẻ em'],
  man: ['/mæn/', 'n', 'người đàn ông'], men: ['/men/', 'n', 'những người đàn ông'], woman: ['/ˈwʊmən/', 'n', 'người phụ nữ'], women: ['/ˈwɪmɪn/', 'n', 'những người phụ nữ'],
  male: ['/meɪl/', 'adj/n', 'nam / giống đực'], female: ['/ˈfiːmeɪl/', 'adj/n', 'nữ / giống cái'], boy: ['/bɔɪ/', 'n', 'cậu bé'], girl: ['/ɡɜːl/', 'n', 'cô bé'],
  name: ['/neɪm/', 'n', 'tên'], age: ['/eɪdʒ/', 'n', 'tuổi'],
  house: ['/haʊs/', 'n', 'ngôi nhà'], home: ['/həʊm/', 'n', 'nhà / mái ấm'], room: ['/ruːm/', 'n', 'căn phòng'],
  city: ['/ˈsɪti/', 'n', 'thành phố'], country: ['/ˈkʌntri/', 'n', 'đất nước / nông thôn'], village: ['/ˈvɪlɪdʒ/', 'n', 'ngôi làng'], street: ['/striːt/', 'n', 'con đường'],
  world: ['/wɜːld/', 'n', 'thế giới'], earth: ['/ɜːθ/', 'n', 'Trái Đất'], water: ['/ˈwɔːtə/', 'n', 'nước'],
  food: ['/fuːd/', 'n', 'thức ăn'], drink: ['/drɪŋk/', 'v/n', 'uống / đồ uống'], breakfast: ['/ˈbrekfəst/', 'n', 'bữa sáng'], lunch: ['/lʌntʃ/', 'n', 'bữa trưa'], dinner: ['/ˈdɪnə/', 'n', 'bữa tối'],
  book: ['/bʊk/', 'n', 'quyển sách'], pen: ['/pen/', 'n', 'cây bút'], desk: ['/desk/', 'n', 'bàn học'], chair: ['/tʃeə/', 'n', 'cái ghế'],
  table: ['/ˈteɪbl/', 'n', 'cái bàn'], computer: ['/kəmˈpjuːtə/', 'n', 'máy tính'], phone: ['/fəʊn/', 'n', 'điện thoại'], internet: ['/ˈɪntənet/', 'n', 'mạng Internet'],
  love: ['/lʌv/', 'v/n', 'yêu thích / tình yêu'], like: ['/laɪk/', 'v', 'thích'], enjoy: ['/ɪnˈdʒɔɪ/', 'v', 'thích thú / tận hưởng'],
  want: ['/wɒnt/', 'v', 'muốn'], need: ['/niːd/', 'v', 'cần'], know: ['/nəʊ/', 'v', 'biết'],
  think: ['/θɪŋk/', 'v', 'nghĩ'], believe: ['/bɪˈliːv/', 'v', 'tin tưởng'], understand: ['/ˌʌndəˈstænd/', 'v', 'hiểu'], remember: ['/rɪˈmembə/', 'v', 'nhớ'],
  make: ['/meɪk/', 'v', 'làm / tạo ra'], take: ['/teɪk/', 'v', 'lấy / mang'], give: ['/ɡɪv/', 'v', 'tặng / đưa'],
  get: ['/ɡet/', 'v', 'nhận được / lấy'], go: ['/ɡəʊ/', 'v', 'đi'], come: ['/kʌm/', 'v', 'đến'],
  see: ['/siː/', 'v', 'nhìn thấy'], look: ['/lʊk/', 'v', 'nhìn'], watch: ['/wɒtʃ/', 'v/n', 'xem / đồng hồ đeo tay'], clock: ['/klɒk/', 'n', 'đồng hồ treo tường / để bàn'], find: ['/faɪnd/', 'v', 'tìm thấy'], help: ['/help/', 'v/n', 'giúp đỡ'],
  work: ['/wɜːk/', 'v/n', 'làm việc / công việc'], play: ['/pleɪ/', 'v', 'chơi'], live: ['/lɪv/', 'v', 'sống'],
  try: ['/traɪ/', 'v', 'cố gắng / thử'], start: ['/stɑːt/', 'v', 'bắt đầu'], finish: ['/ˈfɪnɪʃ/', 'v', 'hoàn thành'],
  meet: ['/miːt/', 'v', 'gặp gỡ'], talk: ['/tɔːk/', 'v', 'nói chuyện'], tell: ['/tel/', 'v', 'kể / bảo'], say: ['/seɪ/', 'v', 'nói'], ask: ['/ɑːsk/', 'v', 'hỏi'],
  happy: ['/ˈhæpi/', 'adj', 'vui vẻ / hạnh phúc'], sad: ['/sæd/', 'adj', 'buồn'], beautiful: ['/ˈbjuːtɪfl/', 'adj', 'xinh đẹp / tuyệt đẹp'],
  wonderful: ['/ˈwʌndəfl/', 'adj', 'tuyệt vời'], important: ['/ɪmˈpɔːtnt/', 'adj', 'quan trọng'], different: ['/ˈdɪfrənt/', 'adj', 'khác biệt'],
  difficult: ['/ˈdɪfɪkəlt/', 'adj', 'khó khăn'], interesting: ['/ˈɪntrəstɪŋ/', 'adj', 'thú vị'], exciting: ['/ɪkˈsaɪtɪŋ/', 'adj', 'hào hứng / thú vị'],
  famous: ['/ˈfeɪməs/', 'adj', 'nổi tiếng'], favourite: ['/ˈfeɪvərɪt/', 'adj', 'yêu thích'], popular: ['/ˈpɒpjələ/', 'adj', 'phổ biến'],
  modern: ['/ˈmɒdn/', 'adj', 'hiện đại'], traditional: ['/trəˈdɪʃənl/', 'adj', 'truyền thống'],
  environment: ['/ɪnˈvaɪrənmənt/', 'n', 'môi trường'], environmental: ['/ɪnˌvaɪrənˈmentl/', 'adj', 'thuộc về môi trường'],
  nature: ['/ˈneɪtʃə/', 'n', 'thiên nhiên'], health: ['/helθ/', 'n', 'sức khỏe'], healthy: ['/ˈhelθi/', 'adj', 'khỏe mạnh'], future: ['/ˈfjuːtʃə/', 'n', 'tương lai'],
  schedule: ['/ˈʃedjuːl/', 'n', 'lịch trình / thời khóa biểu'], queue: ['/kjuː/', 'n', 'hàng người xếp hàng'],
  wednesday: ['/ˈwenzdeɪ/', 'n', 'Thứ Tư'], february: ['/ˈfebruəri/', 'n', 'Tháng Hai'], knight: ['/naɪt/', 'n', 'hiệp sĩ'], receipt: ['/rɪˈsiːt/', 'n', 'biên lai / hóa đơn'],
  enough: ['/ɪˈnʌf/', 'det/adv', 'đủ'], through: ['/θruː/', 'prep', 'xuyên qua'], thought: ['/θɔːt/', 'n/v', 'suy nghĩ / đã nghĩ'],
  laugh: ['/lɑːf/', 'v', 'cười'], cough: ['/kɒf/', 'v/n', 'ho / cơn ho'], knowledge: ['/ˈnɒlɪdʒ/', 'n', 'kiến thức'],
  one: ['/wʌn/', 'num', 'một'], two: ['/tuː/', 'num', 'hai'], three: ['/θriː/', 'num', 'ba'], four: ['/fɔː/', 'num', 'bốn'], five: ['/faɪv/', 'num', 'năm'],
  six: ['/sɪks/', 'num', 'sáu'], seven: ['/ˈsevn/', 'num', 'bảy'], eight: ['/eɪt/', 'num', 'tám'], nine: ['/naɪn/', 'num', 'chín'], ten: ['/ten/', 'num', 'mười'],
  hundred: ['/ˈhʌndrəd/', 'num', 'trăm'], thousand: ['/ˈθaʊznd/', 'num', 'nghìn'], million: ['/ˈmɪljən/', 'num', 'triệu'],
  vietnam: ['/ˌvjetˈnæm/', 'n', 'Việt Nam'], vietnamese: ['/ˌvjetnəˈmiːz/', 'adj/n', 'người/tiếng Việt Nam'],
};

const PHRASE_VI = {
  'how are you': 'Bạn có khỏe không?',
  'how are you today': 'Hôm nay bạn có khỏe không?',
  "i'm fine thank you": 'Mình khỏe, cảm ơn bạn.',
  'nice to meet you': 'Rất vui được gặp bạn!',
  'thank you very much': 'Cảm ơn bạn rất nhiều!',
  'good morning': 'Chào buổi sáng!',
  'good afternoon': 'Chào buổi chiều!',
  'good evening': 'Chào buổi tối!',
  'good night': 'Chúc ngủ ngon!',
  'excuse me': 'Xin lỗi (cho tôi hỏi / làm phiền một chút)!',
  'see you later': 'Hẹn gặp lại sau nhé!',
  'see you soon': 'Hẹn sớm gặp lại nhé!',
  'what is your name': 'Tên của bạn là gì?',
  'i love learning english': 'Mình rất thích học tiếng Anh.',
  'practice makes perfect': 'Có công mài sắt, có ngày nên kim.',
};

let dictCache = null;
let viIndexCache = null;
const onlineViCache = new Map();
const detailedEntryCache = new Map();

function buildDict() {
  if (dictCache) return dictCache;
  const map = new Map();
  Object.entries(EXTRA_IPA).forEach(([w, val]) => {
    map.set(w, { ipa: val[0], pos: val[1], vn: val[2], source: 'Từ điển nền tảng' });
  });
  for (const u of ALL) {
    for (const [w, ipa, pos, vn] of u.vocab || []) {
      const key = String(w || '').trim().toLowerCase();
      if (key) map.set(key, { ipa, pos, vn, unit: `Lớp ${u.g} · Unit ${u.n}: ${u.t}`, source: 'SGK Global Success' });
    }
  }
  Object.entries(MULTI_SENSE_DICT).forEach(([w, entry]) => {
    if (!entry) return;
    const prev = map.get(w);
    const allPos = [...new Set((entry.senses || []).map((s) => s.pos))].join('/');
    const shortVn = prev?.vn || (entry.senses || []).map((s) => s.vi.split(/[;(,]/)[0].trim()).slice(0, 3).join(' / ');
    map.set(w, {
      ipa: prev?.ipa || entry.ipa,
      pos: allPos || prev?.pos || '',
      vn: shortVn,
      unit: prev?.unit || '',
      rich: entry,
    });
  });
  dictCache = map;
  return map;
}

function buildViIndex() {
  if (viIndexCache) return viIndexCache;
  const dict = buildDict();
  const rows = [];
  for (const [word, info] of dict.entries()) {
    const rich = info.rich || MULTI_SENSE_DICT[word];
    const senses = rich?.senses?.length
      ? rich.senses
      : [{ pos: info.pos, ctx: info.unit || 'Nghĩa thông dụng', vi: info.vn, en: '', exVi: '' }];
    const phraseText = (rich?.phrases || []).map(([p, pv]) => `${p}: ${pv}`).join(' | ');
    const searchBlob = stripViAccents([info.vn, ...senses.map((s) => `${s.vi} ${s.ctx}`), phraseText].join(' '));
    rows.push({
      word,
      ipa: rich?.ipa || info.ipa,
      pos: info.pos,
      vn: info.vn,
      unit: info.unit || '',
      senses,
      phrases: rich?.phrases || [],
      searchBlob,
    });
  }
  viIndexCache = rows;
  return rows;
}

const stripSlashes = (ipa) => String(ipa || '').replace(/^\/|\/$/g, '');

function appendPluralS(stemIpa) {
  const s = stripSlashes(stemIpa);
  if (/(s|z|ʃ|ʒ|tʃ|dʒ)$/.test(s)) return `/${s}ɪz/`;
  if (/(p|t|k|f|θ)$/.test(s)) return `/${s}s/`;
  return `/${s}z/`;
}

function appendPastEd(stemIpa) {
  const s = stripSlashes(stemIpa);
  if (/(t|d)$/.test(s)) return `/${s}ɪd/`;
  if (/(p|k|f|s|ʃ|tʃ|θ)$/.test(s)) return `/${s}t/`;
  return `/${s}d/`;
}

export function estimateWordIpa(rawWord) {
  let w = String(rawWord || '').toLowerCase().replace(/[^a-z']/g, '');
  if (!w) return '';

  let tail = '';
  const suffixes = [
    [/tion$/, 'ʃn'], [/sion$/, 'ʒn'], [/cious$|tious$/, 'ʃəs'], [/ture$/, 'tʃə'],
    [/ment$/, 'mənt'], [/ness$/, 'nəs'], [/able$/, 'əbl'], [/ible$/, 'ɪbl'],
    [/full?$/, 'fl'], [/less$/, 'ləs'], [/ous$/, 'əs'], [/ing$/, 'ɪŋ'], [/ly$/, 'li'],
  ];
  for (const [re, ph] of suffixes) {
    if (w.length > 5 && re.test(w)) {
      w = w.replace(re, '');
      tail = ph;
      break;
    }
  }

  w = w.replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/mb$/, 'm').replace(/igh/g, 'aɪ');
  const rules = [
    ['air', 'eə'], ['ear', 'ɪə'], ['eer', 'ɪə'], ['oor', 'ɔː'], ['our', 'aʊə'],
    ['ch', 'tʃ'], ['sh', 'ʃ'], ['th', 'θ'], ['ph', 'f'], ['qu', 'kw'], ['ng', 'ŋ'], ['ck', 'k'],
    ['ee', 'iː'], ['ea', 'iː'], ['oo', 'uː'], ['ou', 'aʊ'], ['ow', 'aʊ'],
    ['ai', 'eɪ'], ['ay', 'eɪ'], ['oi', 'ɔɪ'], ['oy', 'ɔɪ'], ['au', 'ɔː'], ['aw', 'ɔː'],
    ['ar', 'ɑː'], ['or', 'ɔː'], ['er', 'ə'], ['ir', 'ɜː'], ['ur', 'ɜː'],
  ];

  w = w
    .replace(/([bcdfghjklmnpqrstvwxyz])a([bcdfghjklmnpqrstvwxyz])e$/g, '$1eɪ$2')
    .replace(/([bcdfghjklmnpqrstvwxyz])i([bcdfghjklmnpqrstvwxyz])e$/g, '$1aɪ$2')
    .replace(/([bcdfghjklmnpqrstvwxyz])o([bcdfghjklmnpqrstvwxyz])e$/g, '$1əʊ$2')
    .replace(/([bcdfghjklmnpqrstvwxyz])u([bcdfghjklmnpqrstvwxyz])e$/g, '$1juː$2');

  if (w.length > 2 && w.endsWith('e') && !/(ee|ie|ye)$/.test(w)) w = w.slice(0, -1);

  let out = '';
  let i = 0;
  while (i < w.length) {
    const rest = w.slice(i);
    if (/^(eɪ|aɪ|əʊ|juː|aʊə|iː|uː|ɔː|ɑː|ɜː|ɪə|eə|aʊ|ɔɪ|tʃ)/.test(rest)) {
      const m = rest.match(/^(eɪ|aɪ|əʊ|juː|aʊə|iː|uː|ɔː|ɑː|ɜː|ɪə|eə|aʊ|ɔɪ|tʃ)/)[1];
      out += m;
      i += m.length;
      continue;
    }
    let matchedRule = false;
    for (const [pat, ph] of rules) {
      if (rest.startsWith(pat)) {
        out += ph;
        i += pat.length;
        matchedRule = true;
        break;
      }
    }
    if (matchedRule) continue;

    const ch = w[i];
    const next = w[i + 1] || '';
    if (ch === next && /[bcdfglmnprstvz]/.test(ch)) { i++; continue; }
    if (ch === 'c') out += /[eiy]/.test(next) ? 's' : 'k';
    else if (ch === 'g') out += /[eiy]/.test(next) ? 'dʒ' : 'ɡ';
    else if (ch === 'j') out += 'dʒ';
    else if (ch === 'x') out += 'ks';
    else if (ch === 'y') out += i === 0 ? 'j' : 'i';
    else if (ch === 'a') out += 'æ';
    else if (ch === 'e') out += 'e';
    else if (ch === 'i') out += 'ɪ';
    else if (ch === 'o') out += 'ɒ';
    else if (ch === 'u') out += 'ʌ';
    else if (ch !== "'") out += ch;
    i++;
  }
  return `/${out}${tail}/`;
}

export function lookupWordIpa(rawWord) {
  const dict = buildDict();
  const clean = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!clean) return null;

  const direct = dict.get(clean);
  if (direct) return { word: clean, ipa: direct.ipa, pos: direct.pos, vn: direct.vn, exact: true };

  if (clean.endsWith('ies') && clean.length > 4) {
    const hit = dict.get(clean.slice(0, -3) + 'y');
    if (hit) return { word: clean, ipa: `/${stripSlashes(hit.ipa)}z/`, pos: hit.pos, vn: hit.vn, exact: true };
  }
  if (clean.endsWith('es') && clean.length > 3) {
    const hit = dict.get(clean.slice(0, -2)) || dict.get(clean.slice(0, -1));
    if (hit) return { word: clean, ipa: appendPluralS(hit.ipa), pos: hit.pos, vn: hit.vn, exact: true };
  }
  if (clean.endsWith('s') && clean.length > 2) {
    const hit = dict.get(clean.slice(0, -1));
    if (hit) return { word: clean, ipa: appendPluralS(hit.ipa), pos: hit.pos, vn: hit.vn, exact: true };
  }
  if (clean.endsWith('ed') && clean.length > 4) {
    const hit = dict.get(clean.slice(0, -2)) || dict.get(clean.slice(0, -1));
    if (hit) return { word: clean, ipa: appendPastEd(hit.ipa), pos: hit.pos, vn: hit.vn ? `đã ${hit.vn}` : '', exact: true };
  }
  if (clean.endsWith('ing') && clean.length > 5) {
    const hit = dict.get(clean.slice(0, -3)) || dict.get(clean.slice(0, -3) + 'e');
    if (hit) return { word: clean, ipa: `/${stripSlashes(hit.ipa)}ɪŋ/`, pos: hit.pos, vn: hit.vn ? `đang ${hit.vn}` : '', exact: true };
  }

  return { word: clean, ipa: estimateWordIpa(clean), pos: '', vn: '', exact: false };
}

export function getWordDetailsSync(rawWord) {
  const clean = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!clean) return null;
  const dict = buildDict();
  const base = dict.get(clean);
  if (MULTI_SENSE_DICT[clean]) {
    return {
      word: clean,
      ipa: base?.ipa || MULTI_SENSE_DICT[clean].ipa,
      unit: base?.unit || '',
      senses: MULTI_SENSE_DICT[clean].senses,
      phrases: MULTI_SENSE_DICT[clean].phrases || [],
      synonyms: [],
      source: 'Từ điển đa nghĩa Anh–Việt biên soạn',
    };
  }
  if (detailedEntryCache.has(clean)) {
    const online = detailedEntryCache.get(clean);
    if (online) {
      return {
        word: clean,
        ipa: base?.ipa || online.ipa || estimateWordIpa(clean),
        unit: base?.unit || '',
        senses: online.senses || [],
        phrases: [],
        synonyms: online.synonyms || [],
        source: 'Từ điển chuẩn Oxford/FreeDictionary + Dịch nghĩa Việt',
      };
    }
  }
  if (base?.vn) {
    return {
      word: clean,
      ipa: base.ipa,
      unit: base.unit || '',
      senses: [{ pos: base.pos || 'word', ctx: base.unit || 'Nghĩa SGK / Phổ thông', vi: base.vn, en: '', exVi: '' }],
      phrases: [],
      synonyms: [],
      source: base.unit || 'Từ điển nền tảng',
    };
  }
  return null;
}

export async function loadDetailedWordEntry(rawWord) {
  const clean = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!/^[a-z]{2,32}(?:-[a-z]{1,12})?$/.test(clean)) return null;
  if (MULTI_SENSE_DICT[clean]) return getWordDetailsSync(clean);
  if (detailedEntryCache.has(clean)) return getWordDetailsSync(clean);
  const online = await fetchOxfordLikeDetails(clean, translateOnline);
  detailedEntryCache.set(clean, online);
  return getWordDetailsSync(clean);
}

export function searchViToEn(viQuery, limit = 14) {
  const raw = String(viQuery || '').trim();
  const normQ = stripViAccents(raw);
  if (!normQ) return [];
  const rows = buildViIndex();
  const qTokens = normQ.split(/\s+/).filter(Boolean);
  const scored = [];

  for (const r of rows) {
    const vnClean = stripViAccents(r.vn);
    let score = 0;
    const senseCores = r.senses.map((s) => stripViAccents(String(s.vi || '').replace(/\([^)]*\)/g, ' ')));
    const mainTerms = senseCores.flatMap((sp) => sp.split(/[/;,]/).map((x) => x.trim()).filter(Boolean));
    if (vnClean === normQ || mainTerms.includes(normQ)) {
      score += 150;
    } else if (mainTerms.some((t) => t.startsWith(normQ + ' ') || t === normQ)) {
      score += 110;
    } else if (senseCores.some((sp) => sp.includes(normQ)) || vnClean.includes(normQ)) {
      score += 80;
    } else if (r.searchBlob.includes(normQ)) {
      score += 45;
    } else if (qTokens.length > 1 && qTokens.every((t) => r.searchBlob.includes(t))) {
      score += 30;
    }
    if (!score) continue;
    // Ưu tiên từ có nhiều ngữ cảnh / nghĩa đa dạng và từ đơn ngắn gọn
    if (r.senses.length > 1) score += 8;
    if (!r.word.includes(' ')) score += 6;
    scored.push({ ...r, score });
  }

  return scored.sort((a, b) => b.score - a.score || a.word.length - b.word.length).slice(0, limit);
}

export function transcribeText(input) {
  const clean = String(input || '').replace(/\s+/g, ' ').trim();
  if (!clean) return null;

  const dict = buildDict();
  const normPhrase = clean.toLowerCase().replace(/[?.!,]+$/g, '').trim();
  const wholeHit = dict.get(normPhrase);
  if (wholeHit) {
    return {
      text: clean,
      ipa: wholeHit.ipa,
      exactCount: 1,
      totalCount: 1,
      allExact: true,
      pos: wholeHit.pos,
      vn: wholeHit.vn,
      unit: wholeHit.unit || '',
      details: getWordDetailsSync(normPhrase),
      hasExactPhraseVi: Boolean(wholeHit.vn),
      onlineVi: onlineViCache.get(`en|vi|${clean.toLowerCase()}`) || onlineViCache.get(clean.toLowerCase()) || '',
      words: [{ word: clean, ipa: wholeHit.ipa, exact: true, pos: wholeHit.pos, vn: wholeHit.vn }],
    };
  }

  const rawTokens = clean.match(/[a-zA-Z]+(?:'[a-zA-Z]+)?(?:-[a-zA-Z]+)*/g) || [];
  if (!rawTokens.length) return null;

  const words = rawTokens.map((tok) => lookupWordIpa(tok) || { word: tok, ipa: '', exact: false, pos: '', vn: '' });
  const combined = '/' + words.map((w) => stripSlashes(w.ipa)).filter(Boolean).join(' ') + '/';
  const exactCount = words.filter((w) => w.exact).length;

  // Ghép nghĩa câu hoặc từng từ có sẵn
  let vn = PHRASE_VI[normPhrase] || '';
  if (!vn && words.length === 1) vn = words[0].vn;
  if (!vn && words.length > 1) {
    const glosses = words.map((w) => w.vn ? w.vn.split('/')[0].trim() : '');
    if (glosses.some(Boolean)) {
      vn = words.map((w, idx) => glosses[idx] ? `${w.word} (${glosses[idx]})` : w.word).join(' · ');
    }
  }

  return {
    text: clean,
    ipa: combined,
    exactCount,
    totalCount: words.length,
    allExact: exactCount === words.length,
    pos: words.length === 1 ? words[0].pos : '',
    vn,
    unit: words.length === 1 ? (dict.get(words[0].word)?.unit || '') : '',
    details: words.length === 1 ? getWordDetailsSync(words[0].word) : null,
    hasExactPhraseVi: Boolean(PHRASE_VI[normPhrase]) || (words.length === 1 && Boolean(words[0].vn)),
    onlineVi: onlineViCache.get(`en|vi|${clean.toLowerCase()}`) || onlineViCache.get(clean.toLowerCase()) || '',
    words,
  };
}

// Dịch trực tuyến miễn phí 2 chiều Anh ↔ Việt (khi dùng HTTP/HTTPS)
export async function translateOnline(input, from = 'en', to = 'vi') {
  const clean = String(input || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const key = `${from}|${to}|${clean.toLowerCase()}`;
  if (onlineViCache.has(key)) return onlineViCache.get(key);
  if (typeof fetch !== 'function' || (typeof location !== 'undefined' && location.protocol === 'file:')) return '';

  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 3200) : null;
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${from}|${to}`,
      ctrl ? { signal: ctrl.signal } : undefined,
    );
    if (!res.ok) return '';
    const data = await res.json();
    const tr = String(data?.responseData?.translatedText || '').trim();
    if (!tr || tr.toLowerCase() === clean.toLowerCase()) return '';
    onlineViCache.set(key, tr);
    if (from === 'en' && to === 'vi') onlineViCache.set(clean.toLowerCase(), tr);
    return tr;
  } catch (e) {
    return '';
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function translateEnToViOnline(input) {
  return translateOnline(input, 'en', 'vi');
}

export async function translateViToEnOnline(input) {
  return translateOnline(input, 'vi', 'en');
}

export function getCachedViToEnTranslation(input) {
  const clean = String(input || '').replace(/\s+/g, ' ').trim().toLowerCase();
  return clean ? (onlineViCache.get(`vi|en|${clean}`) || '') : '';
}
