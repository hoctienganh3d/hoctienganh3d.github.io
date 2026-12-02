// Bộ tra cứu & chuyển đổi từ / câu Tiếng Anh sang phiên âm IPA chuẩn (từ điển SGK 6–9 + từ thông dụng + G2P)
import { ALL } from './content.js';

// Từ điển bổ sung các từ thông dụng, bất quy tắc & cụm viết tắt hay gặp
const EXTRA_IPA = {
  sit: '/sɪt/', moon: '/muːn/', bed: '/bed/', bird: '/bɜːd/', door: '/dɔː/', cat: '/kæt/', cup: '/kʌp/', car: '/kɑː/', hot: '/hɒt/',
  near: '/nɪə/', tour: '/tʊə/', fish: '/fɪʃ/', zoo: '/zuː/', vision: '/ˈvɪʒn/', sing: '/sɪŋ/', red: '/red/', hair: '/heə/', tea: '/tiː/', jam: '/dʒæm/',
  a: '/ə/', an: '/ən/', the: '/ðə/', i: '/aɪ/', you: '/juː/', he: '/hiː/', she: '/ʃiː/', it: '/ɪt/', we: '/wiː/', they: '/ðeɪ/',
  me: '/miː/', him: '/hɪm/', her: '/hɜː/', us: '/ʌs/', them: '/ðem/', my: '/maɪ/', your: '/jɔː/', his: '/hɪz/', our: '/ˈaʊə/', their: '/ðeə/',
  am: '/æm/', is: '/ɪz/', are: '/ɑː/', was: '/wɒz/', were: '/wɜː/', be: '/biː/', been: '/biːn/', being: '/ˈbiːɪŋ/',
  do: '/duː/', does: '/dʌz/', did: '/dɪd/', done: '/dʌn/', have: '/hæv/', has: '/hæz/', had: '/hæd/',
  can: '/kæn/', could: '/kʊd/', will: '/wɪl/', would: '/wʊd/', should: '/ʃʊd/', must: '/mʌst/', may: '/meɪ/', might: '/maɪt/',
  "i'm": '/aɪm/', "you're": '/jʊə/', "he's": '/hiːz/', "she's": '/ʃiːz/', "it's": '/ɪts/', "we're": '/wɪə/', "they're": '/ðeə/',
  "don't": '/dəʊnt/', "doesn't": '/ˈdʌznt/', "didn't": '/ˈdɪdnt/', "can't": '/kɑːnt/', "won't": '/wəʊnt/', "isn't": '/ˈɪznt/', "aren't": '/ɑːnt/', "let's": '/lets/',
  hello: '/həˈləʊ/', hi: '/haɪ/', goodbye: '/ˌɡʊdˈbaɪ/', bye: '/baɪ/', please: '/pliːz/', thank: '/θæŋk/', thanks: '/θæŋks/', sorry: '/ˈsɒri/', excuse: '/ɪkˈskjuːz/', welcome: '/ˈwelkəm/',
  yes: '/jes/', no: '/nəʊ/', not: '/nɒt/', okay: '/ˌəʊˈkeɪ/', ok: '/ˌəʊˈkeɪ/', what: '/wɒt/', where: '/weə/', when: '/wen/', why: '/waɪ/', who: '/huː/', which: '/wɪtʃ/', whose: '/huːz/', how: '/haʊ/',
  this: '/ðɪs/', that: '/ðæt/', these: '/ðiːz/', those: '/ðəʊz/', here: '/hɪə/', there: '/ðeə/', now: '/naʊ/', then: '/ðen/',
  and: '/ænd/', but: '/bʌt/', or: '/ɔː/', so: '/səʊ/', because: '/bɪˈkɒz/', although: '/ɔːlˈðəʊ/', though: '/ðəʊ/', however: '/haʊˈevə/', therefore: '/ˈðeəfɔː/', if: '/ɪf/', unless: '/ənˈles/',
  in: '/ɪn/', on: '/ɒn/', at: '/æt/', to: '/tuː/', for: '/fɔː/', from: '/frɒm/', with: '/wɪð/', without: '/wɪˈðaʊt/', about: '/əˈbaʊt/', by: '/baɪ/', of: '/ɒv/',
  good: '/ɡʊd/', nice: '/naɪs/', great: '/ɡreɪt/', fine: '/faɪn/', well: '/wel/', bad: '/bæd/', best: '/best/', better: '/ˈbetə/', worse: '/wɜːs/', worst: '/wɜːst/',
  morning: '/ˈmɔːnɪŋ/', afternoon: '/ˌɑːftəˈnuːn/', evening: '/ˈiːvnɪŋ/', night: '/naɪt/', day: '/deɪ/', today: '/təˈdeɪ/', tomorrow: '/təˈmɒrəʊ/', yesterday: '/ˈjestədeɪ/',
  week: '/wiːk/', month: '/mʌnθ/', year: '/jɪə/', time: '/taɪm/', hour: '/ˈaʊə/', minute: '/ˈmɪnɪt/', second: '/ˈsekənd/',
  always: '/ˈɔːlweɪz/', usually: '/ˈjuːʒuəli/', often: '/ˈɒfn/', sometimes: '/ˈsʌmtaɪmz/', never: '/ˈnevə/', every: '/ˈevri/', very: '/ˈveri/', really: '/ˈrɪəli/',
  school: '/skuːl/', student: '/ˈstjuːdnt/', teacher: '/ˈtiːtʃə/', class: '/klɑːs/', classroom: '/ˈklɑːsruːm/', homework: '/ˈhəʊmwɜːk/', lesson: '/ˈlesn/',
  english: '/ˈɪŋɡlɪʃ/', maths: '/mæθs/', science: '/ˈsaɪəns/', history: '/ˈhɪstri/', geography: '/dʒiˈɒɡrəfi/', music: '/ˈmjuːzɪk/', art: '/ɑːt/',
  pronunciation: '/prəˌnʌnsiˈeɪʃn/', pronounce: '/prəˈnaʊns/', vocabulary: '/vəˈkæbjələri/', grammar: '/ˈɡræmə/', dictionary: '/ˈdɪkʃənri/',
  listen: '/ˈlɪsn/', speak: '/spiːk/', speaking: '/ˈspiːkɪŋ/', read: '/riːd/', write: '/raɪt/', learn: '/lɜːn/', study: '/ˈstʌdi/', practice: '/ˈpræktɪs/', practise: '/ˈpræktɪs/',
  word: '/wɜːd/', sentence: '/ˈsentəns/', question: '/ˈkwestʃən/', answer: '/ˈɑːnsə/', example: '/ɪɡˈzɑːmpl/', sound: '/saʊnd/', voice: '/vɔɪs/',
  friend: '/frend/', family: '/ˈfæməli/', mother: '/ˈmʌðə/', father: '/ˈfɑːðə/', parent: '/ˈpeərənt/', parents: '/ˈpeərənts/', brother: '/ˈbrʌðə/', sister: '/ˈsɪstə/',
  people: '/ˈpiːpl/', person: '/ˈpɜːsn/', child: '/tʃaɪld/', children: '/ˈtʃɪldrən/', man: '/mæn/', men: '/men/', woman: '/ˈwʊmən/', women: '/ˈwɪmɪn/',
  male: '/meɪl/', female: '/ˈfiːmeɪl/', boy: '/bɔɪ/', girl: '/ɡɜːl/', name: '/neɪm/', age: '/eɪdʒ/',
  house: '/haʊs/', home: '/həʊm/', room: '/ruːm/', city: '/ˈsɪti/', country: '/ˈkʌntri/', village: '/ˈvɪlɪdʒ/', street: '/striːt/',
  world: '/wɜːld/', earth: '/ɜːθ/', water: '/ˈwɔːtə/', food: '/fuːd/', drink: '/drɪŋk/', breakfast: '/ˈbrekfəst/', lunch: '/lʌntʃ/', dinner: '/ˈdɪnə/',
  book: '/bʊk/', pen: '/pen/', desk: '/desk/', chair: '/tʃeə/', table: '/ˈteɪbl/', computer: '/kəmˈpjuːtə/', phone: '/fəʊn/', internet: '/ˈɪntənet/',
  love: '/lʌv/', like: '/laɪk/', enjoy: '/ɪnˈdʒɔɪ/', want: '/wɒnt/', need: '/niːd/', know: '/nəʊ/', think: '/θɪŋk/', believe: '/bɪˈliːv/', understand: '/ˌʌndəˈstænd/', remember: '/rɪˈmembə/',
  make: '/meɪk/', take: '/teɪk/', give: '/ɡɪv/', get: '/ɡet/', go: '/ɡəʊ/', come: '/kʌm/', see: '/siː/', look: '/lʊk/', watch: '/wɒtʃ/', find: '/faɪnd/', help: '/help/',
  work: '/wɜːk/', play: '/pleɪ/', live: '/lɪv/', try: '/traɪ/', start: '/stɑːt/', finish: '/ˈfɪnɪʃ/', meet: '/miːt/', talk: '/tɔːk/', tell: '/tel/', say: '/seɪ/', ask: '/ɑːsk/',
  happy: '/ˈhæpi/', sad: '/sæd/', beautiful: '/ˈbjuːtɪfl/', wonderful: '/ˈwʌndəfl/', important: '/ɪmˈpɔːtnt/', different: '/ˈdɪfrənt/', difficult: '/ˈdɪfɪkəlt/',
  interesting: '/ˈɪntrəstɪŋ/', exciting: '/ɪkˈsaɪtɪŋ/', famous: '/ˈfeɪməs/', favourite: '/ˈfeɪvərɪt/', popular: '/ˈpɒpjələ/', modern: '/ˈmɒdn/', traditional: '/trəˈdɪʃənl/',
  environment: '/ɪnˈvaɪrənmənt/', environmental: '/ɪnˌvaɪrənˈmentl/', nature: '/ˈneɪtʃə/', health: '/helθ/', healthy: '/ˈhelθi/', future: '/ˈfjuːtʃə/',
  schedule: '/ˈʃedjuːl/', queue: '/kjuː/', wednesday: '/ˈwenzdeɪ/', february: '/ˈfebruəri/', knight: '/naɪt/', receipt: '/rɪˈsiːt/',
  enough: '/ɪˈnʌf/', through: '/θruː/', thought: '/θɔːt/', laugh: '/lɑːf/', cough: '/kɒf/', knowledge: '/ˈnɒlɪdʒ/',
  one: '/wʌn/', two: '/tuː/', three: '/θriː/', four: '/fɔː/', five: '/faɪv/', six: '/sɪks/', seven: '/ˈsevn/', eight: '/eɪt/', nine: '/naɪn/', ten: '/ten/',
  hundred: '/ˈhʌndrəd/', thousand: '/ˈθaʊznd/', million: '/ˈmɪljən/', vietnam: '/ˌvjetˈnæm/', vietnamese: '/ˌvjetnəˈmiːz/',
};

let dictCache = null;

function buildDict() {
  if (dictCache) return dictCache;
  const map = new Map();
  Object.entries(EXTRA_IPA).forEach(([w, ipa]) => map.set(w, { ipa, pos: '', vn: '' }));
  for (const u of ALL) {
    for (const [w, ipa, pos, vn] of u.vocab || []) {
      const key = String(w || '').trim().toLowerCase();
      if (key) map.set(key, { ipa, pos, vn });
    }
  }
  dictCache = map;
  return map;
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

// Chuyển đổi dựa trên quy tắc đánh vần (G2P) khi từ chưa có sẵn trong từ điển
export function estimateWordIpa(rawWord) {
  let w = String(rawWord || '').toLowerCase().replace(/[^a-z']/g, '');
  if (!w) return '';

  // Tách hậu tố phổ biến để ghép âm chính xác hơn
  let tail = '';
  const suffixes = [
    [/tion$/, 'ʃn'],
    [/sion$/, 'ʒn'],
    [/cious$|tious$/, 'ʃəs'],
    [/ture$/, 'tʃə'],
    [/ment$/, 'mənt'],
    [/ness$/, 'nəs'],
    [/able$/, 'əbl'],
    [/ible$/, 'ɪbl'],
    [/full?$/, 'fl'],
    [/less$/, 'ləs'],
    [/ous$/, 'əs'],
    [/ing$/, 'ɪŋ'],
    [/ly$/, 'li'],
  ];
  for (const [re, ph] of suffixes) {
    if (w.length > 5 && re.test(w)) {
      w = w.replace(re, '');
      tail = ph;
      break;
    }
  }

  // Bỏ -e câm cuối khi có nguyên âm trước (make -> meɪk)
  w = w.replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/mb$/, 'm').replace(/igh/g, 'aɪ');

  const rules = [
    ['air', 'eə'], ['ear', 'ɪə'], ['eer', 'ɪə'], ['oor', 'ɔː'], ['our', 'aʊə'],
    ['ch', 'tʃ'], ['sh', 'ʃ'], ['th', 'θ'], ['ph', 'f'], ['qu', 'kw'], ['ng', 'ŋ'], ['ck', 'k'],
    ['ee', 'iː'], ['ea', 'iː'], ['oo', 'uː'], ['ou', 'aʊ'], ['ow', 'aʊ'],
    ['ai', 'eɪ'], ['ay', 'eɪ'], ['oi', 'ɔɪ'], ['oy', 'ɔɪ'], ['au', 'ɔː'], ['aw', 'ɔː'],
    ['ar', 'ɑː'], ['or', 'ɔː'], ['er', 'ə'], ['ir', 'ɜː'], ['ur', 'ɜː'],
  ];

  // Magic-e pattern on single short root
  w = w
    .replace(/([bcdfghjklmnpqrstvwxyz])a([bcdfghjklmnpqrstvwxyz])e$/g, '$1eɪ$2')
    .replace(/([bcdfghjklmnpqrstvwxyz])i([bcdfghjklmnpqrstvwxyz])e$/g, '$1aɪ$2')
    .replace(/([bcdfghjklmnpqrstvwxyz])o([bcdfghjklmnpqrstvwxyz])e$/g, '$1əʊ$2')
    .replace(/([bcdfghjklmnpqrstvwxyz])u([bcdfghjklmnpqrstvwxyz])e$/g, '$1juː$2');

  if (w.length > 2 && w.endsWith('e') && !/(ee|ie|ye)$/.test(w)) {
    w = w.slice(0, -1);
  }

  let out = '';
  let i = 0;
  while (i < w.length) {
    // Đã thay nguyên âm ghép ở bước magic-e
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
    if (ch === next && /[bcdfglmnprstvz]/.test(ch)) {
      i++;
      continue; // phụ âm đôi đọc 1 âm
    }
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
    else if (ch === "'") { /* bỏ qua dấu nháy */ }
    else out += ch;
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

  // Thử bỏ đuôi biến thể -s / -es / -ed / -ing để tra tiếp trong từ điển chuẩn
  if (clean.endsWith('ies') && clean.length > 4) {
    const base = clean.slice(0, -3) + 'y';
    const hit = dict.get(base);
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
    if (hit) return { word: clean, ipa: appendPastEd(hit.ipa), pos: hit.pos, vn: hit.vn, exact: true };
  }
  if (clean.endsWith('ing') && clean.length > 5) {
    const hit = dict.get(clean.slice(0, -3)) || dict.get(clean.slice(0, -3) + 'e');
    if (hit) return { word: clean, ipa: `/${stripSlashes(hit.ipa)}ɪŋ/`, pos: hit.pos, vn: hit.vn, exact: true };
  }

  return { word: clean, ipa: estimateWordIpa(clean), pos: '', vn: '', exact: false };
}

export function transcribeText(input) {
  const clean = String(input || '').replace(/\s+/g, ' ').trim();
  if (!clean) return null;

  const dict = buildDict();
  const wholeHit = dict.get(clean.toLowerCase());
  if (wholeHit) {
    return {
      text: clean,
      ipa: wholeHit.ipa,
      exactCount: 1,
      totalCount: 1,
      allExact: true,
      pos: wholeHit.pos,
      vn: wholeHit.vn,
      words: [{ word: clean, ipa: wholeHit.ipa, exact: true, pos: wholeHit.pos, vn: wholeHit.vn }],
    };
  }

  const rawTokens = clean.match(/[a-zA-Z]+(?:'[a-zA-Z]+)?(?:-[a-zA-Z]+)*/g) || [];
  if (!rawTokens.length) return null;

  const words = rawTokens.map((tok) => {
    const res = lookupWordIpa(tok);
    return res || { word: tok, ipa: '', exact: false, pos: '', vn: '' };
  });
  const combined = '/' + words.map((w) => stripSlashes(w.ipa)).filter(Boolean).join(' ') + '/';
  const exactCount = words.filter((w) => w.exact).length;

  return {
    text: clean,
    ipa: combined,
    exactCount,
    totalCount: words.length,
    allExact: exactCount === words.length,
    pos: words.length === 1 ? words[0].pos : '',
    vn: words.length === 1 ? words[0].vn : '',
    words,
  };
}