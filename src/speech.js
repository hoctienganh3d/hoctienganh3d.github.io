// Bộ tổng hợp giọng đọc Tiếng Anh tự nhiên (Anh-Mỹ / Anh-Anh · Giọng Nam & Nữ · Hội thoại & Chấm nói)
import { store, normEn } from './util.js';

let currentAccent = store.rawGet('accent', 'en-US');
let currentGender = store.rawGet('gender', 'female'); // 'female' | 'male' | 'duo'
let currentRate = Number(store.rawGet('rate', 0.86)) || 0.86;
let currentVoiceUri = store.rawGet('voice_uri', '');

let duoToggle = false;
let seqToken = 0;
let seqTimer = null;
let activeRec = null;
const voiceListeners = new Set();

const MALE_RE = /\b(male|david|mark|guy|andrew|brian|christopher|eric|steffan|davis|tony|jason|ryan|thomas|george|daniel|oliver|arthur|alex|fred|aaron|gordon|liam|connor|william|richard|paul|peter|simon|roger|james|benjamin|lucas|matthew)\b/i;
const FEMALE_RE = /\b(female|zira|aria|jenny|ava|emma|michelle|ana|sonia|libby|maisie|hazel|susan|samantha|karen|victoria|kate|moira|tessa|serena|fiona|veena|allison|catherine|claire|natasha|emily|rachel|grace|chloe|olivia|google us english)\b/i;
const NATURAL_RE = /(natural|neural|online|google|enhanced|premium|aria|jenny|ava|emma|michelle|sonia|libby|maisie|guy|andrew|brian|christopher|eric|steffan|ryan|thomas|samantha|daniel|karen)/i;

export const getAccent = () => currentAccent;
export const setAccent = (lang) => {
  currentAccent = lang === 'en-GB' ? 'en-GB' : 'en-US';
  store.rawSet('accent', currentAccent);
};

export const getGender = () => currentGender;
export const setGender = (g) => {
  currentGender = (g === 'male' || g === 'duo') ? g : 'female';
  store.rawSet('gender', currentGender);
};

export const getRate = () => currentRate;
export const setRate = (r) => {
  const num = Number(r);
  currentRate = num >= 0.5 && num <= 1.5 ? num : 0.86;
  store.rawSet('rate', currentRate);
};

export const getVoiceUri = () => currentVoiceUri;
export const setVoiceUri = (uri) => {
  currentVoiceUri = String(uri || '');
  store.rawSet('voice_uri', currentVoiceUri);
};

export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function recognitionSupported() {
  return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function getAllVoices() {
  if (!speechSupported()) return [];
  try {
    return window.speechSynthesis.getVoices?.() || [];
  } catch (e) {
    return [];
  }
}

export function onVoicesChanged(fn) {
  if (typeof fn !== 'function') return () => {};
  voiceListeners.add(fn);
  return () => voiceListeners.delete(fn);
}

if (speechSupported() && typeof window.speechSynthesis.addEventListener === 'function') {
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    voiceListeners.forEach((fn) => {
      try { fn(listEnglishVoices()); } catch (e) { /* bỏ qua */ }
    });
  });
}

export function classifyVoice(v) {
  const name = String(v?.name || '');
  const lang = String(v?.lang || '');
  let gender = 'unknown';
  if (FEMALE_RE.test(name)) gender = 'female';
  else if (MALE_RE.test(name)) gender = 'male';
  const isNatural = NATURAL_RE.test(name);
  return {
    voice: v,
    name,
    shortName: name.replace(/^Microsoft\s+/i, '').replace(/\s+Online\s+\(Natural\)/i, ' (Tự nhiên)').replace(/\s+-\s+English.*$/i, ''),
    lang,
    gender,
    isNatural,
    voiceURI: v?.voiceURI || name,
  };
}

export function listEnglishVoices() {
  return getAllVoices()
    .filter((v) => /^en([-_]|$)/i.test(v.lang || ''))
    .map(classifyVoice)
    .sort((a, b) => {
      if (a.isNatural !== b.isNatural) return a.isNatural ? -1 : 1;
      if (a.lang !== b.lang) return a.lang === currentAccent ? -1 : b.lang === currentAccent ? 1 : a.lang.localeCompare(b.lang);
      return a.name.localeCompare(b.name);
    });
}

function scoreVoice(info, targetLang, targetGender) {
  const lang = info.lang.replace('_', '-');
  let s = 0;
  if (lang.toLowerCase() === targetLang.toLowerCase()) s += 45;
  else if (lang.toLowerCase().startsWith('en-')) s += 18;
  else return -999;

  if (targetGender === 'female' || targetGender === 'male') {
    if (info.gender === targetGender) s += 60;
    else if (info.gender === 'unknown') s += 8;
    else s -= 35;
  }
  if (info.isNatural) s += 38;
  if (/espeak|robot|compact/i.test(info.name)) s -= 45;
  return s;
}

function pickVoice(targetLang, targetGender, explicitUri) {
  const enVoices = listEnglishVoices();
  if (!enVoices.length) return { voice: null, exactGender: false };

  // Chỉ dùng giọng cố định người dùng chọn khi không yêu cầu phân biệt giới tính khác
  const uri = explicitUri !== undefined ? explicitUri : currentVoiceUri;
  if (uri && (targetGender === currentGender || !targetGender)) {
    const manual = enVoices.find((x) => x.voiceURI === uri);
    if (manual) return { voice: manual.voice, exactGender: manual.gender === targetGender || targetGender === 'auto' };
  }

  let best = enVoices[0];
  let bestScore = -9999;
  for (const item of enVoices) {
    const sc = scoreVoice(item, targetLang, targetGender);
    if (sc > bestScore) {
      bestScore = sc;
      best = item;
    }
  }
  return {
    voice: best?.voice || null,
    exactGender: best?.gender === targetGender,
  };
}

export function cleanSpeechText(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\/[^/\s]{0,30}[ːɪʊəɜæʌɒɑɔθðʃʒŋɡˌˈ][^/\s]{0,30}\//g, ' ')
    .replace(/_{2,}/g, ' ')
    .replace(/[“”"()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopSpeak() {
  seqToken++;
  if (seqTimer) {
    clearTimeout(seqTimer);
    seqTimer = null;
  }
  if (!speechSupported()) return;
  try { window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
}

function speakSingle(cleanText, opts = {}) {
  const lang = opts.lang || currentAccent;
  const g = opts.gender || (currentGender === 'duo' ? (duoToggle ? 'male' : 'female') : currentGender);
  if (!opts.gender && currentGender === 'duo') duoToggle = !duoToggle;

  const u = new SpeechSynthesisUtterance(cleanText);
  u.lang = lang;
  u.rate = opts.rate || currentRate;
  u.volume = 1;

  const { voice, exactGender } = pickVoice(lang, g, opts.voiceURI);
  if (voice) u.voice = voice;

  // Nếu máy chỉ cài 1 giọng cùng giới tính, điều chỉnh nhẹ cao độ để dễ phân biệt Nam/Nữ mà vẫn êm tai
  if (typeof opts.pitch === 'number') {
    u.pitch = opts.pitch;
  } else if (!exactGender && voice) {
    u.pitch = g === 'male' ? 0.86 : g === 'female' ? 1.1 : 1;
  } else {
    u.pitch = 1;
  }

  if (typeof opts.onEnd === 'function') u.onend = opts.onEnd;
  if (typeof opts.onError === 'function') u.onerror = opts.onError;
  window.speechSynthesis.speak(u);
  return true;
}

export function speakDialogue(turns = [], opts = {}) {
  if (!speechSupported() || !Array.isArray(turns) || !turns.length) return false;
  stopSpeak();
  const token = seqToken;
  const lang = opts.lang || currentAccent;
  const rate = opts.rate || currentRate;

  const playNext = (idx) => {
    if (token !== seqToken || idx >= turns.length) {
      if (token === seqToken) opts.onDone?.();
      return;
    }
    const item = typeof turns[idx] === 'string'
      ? { text: turns[idx], gender: idx % 2 === 0 ? 'female' : 'male' }
      : turns[idx];
    const clean = cleanSpeechText(item.text);
    if (!clean) {
      playNext(idx + 1);
      return;
    }
    opts.onTurn?.(idx, item);
    speakSingle(clean, {
      lang,
      rate,
      gender: item.gender || (idx % 2 === 0 ? 'female' : 'male'),
      voiceURI: '',
      onEnd: () => {
        if (token !== seqToken) return;
        seqTimer = setTimeout(() => playNext(idx + 1), item.pauseMs || 320);
      },
      onError: () => {
        if (token !== seqToken) return;
        playNext(idx + 1);
      },
    });
  };

  try {
    playNext(0);
    return true;
  } catch (e) {
    return false;
  }
}

export function speak(text, opts = {}) {
  const raw = String(text || '');
  if (!speechSupported()) return false;

  // Nếu câu có dạng đối đáp "A — B" và chọn chế độ duo (hoặc không chỉ định giới tính), đọc 2 giọng Nam & Nữ
  const wantGender = opts.gender || currentGender;
  if (wantGender === 'duo' && /\s+[—–]\s+/.test(raw)) {
    const parts = raw.split(/\s+[—–]\s+/).map((p) => p.replace(/^[^:]{3,42}:\s*(?=["“'])/, '')).filter((p) => cleanSpeechText(p));
    if (parts.length >= 2) {
      return speakDialogue(
        parts.map((p, i) => ({ text: p, gender: i % 2 === 0 ? 'female' : 'male' })),
        opts,
      );
    }
  }

  const clean = cleanSpeechText(raw);
  if (!clean) return false;
  try {
    stopSpeak();
    return speakSingle(clean, opts);
  } catch (e) {
    return false;
  }
}

export function stopSpeakingCheck() {
  if (activeRec) {
    try { activeRec.abort(); } catch (e) { /* bỏ qua */ }
    activeRec = null;
  }
}

export function startSpeakingCheck({ lang, target, onInterim, onResult, onError, onEnd } = {}) {
  if (!recognitionSupported()) {
    onError?.('Trình duyệt hiện tại chưa hỗ trợ thu âm chấm phát âm (khuyên dùng Google Chrome hoặc Microsoft Edge).');
    return false;
  }
  stopSpeak();
  stopSpeakingCheck();

  try {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new Rec();
    activeRec = rec;
    rec.lang = lang || currentAccent;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    let handled = false;
    rec.onresult = (ev) => {
      let transcript = '';
      let isFinal = false;
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript + ' ';
        if (ev.results[i].isFinal) isFinal = true;
      }
      transcript = transcript.trim();
      if (!isFinal) {
        onInterim?.(transcript);
        return;
      }
      handled = true;
      const targetWords = cleanSpeechText(target).split(/\s+/).filter(Boolean);
      const spokenTokens = normEn(transcript).split(/\s+/).filter(Boolean);
      const spokenSet = new Set(spokenTokens);
      const words = targetWords.map((raw) => {
        const cleanW = normEn(raw);
        const ok = !cleanW || spokenSet.has(cleanW);
        return { raw, ok };
      });
      const matchedCount = words.filter((w) => w.ok).length;
      const scorePct = targetWords.length ? Math.round((matchedCount / targetWords.length) * 100) : 0;
      onResult?.({ transcript, scorePct, matchedCount, totalWords: targetWords.length, words });
    };

    rec.onerror = (ev) => {
      handled = true;
      const code = ev?.error || 'unknown';
      const msg = code === 'not-allowed' || code === 'service-not-allowed'
        ? 'Trình duyệt đang chặn quyền Micro. Hãy cấp quyền Micro để luyện nói nhé!'
        : code === 'no-speech'
          ? 'Chưa nghe thấy giọng nói. Hãy bấm thử lại và đọc rõ gần Micro hơn.'
          : `Không nhận diện được giọng nói (${code}).`;
      onError?.(msg);
    };

    rec.onend = () => {
      if (activeRec === rec) activeRec = null;
      if (!handled) onEnd?.();
      else onEnd?.();
    };

    rec.start();
    return true;
  } catch (e) {
    activeRec = null;
    onError?.('Không thể khởi động Micro trên trình duyệt này.');
    return false;
  }
}