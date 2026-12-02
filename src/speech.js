// Bộ tổng hợp giọng đọc Tiếng Anh chuẩn bản ngữ (Audio từ điển người thật + AI Neural + Đọc đoạn văn có lặp & highlight)
import { store, normEn } from './util.js';

let currentAccent = store.rawGet('accent', 'en-US'); // 'en-US' | 'en-GB' | 'en-AU'
let currentGender = store.rawGet('gender', 'female'); // 'female' | 'male' | 'duo'
let currentRate = Number(store.rawGet('rate', 0.9)) || 0.9;
let currentVoiceUri = store.rawGet('voice_uri', '');

let duoToggle = false;
let seqToken = 0;
let seqTimer = null;
let activeRec = null;
let activeAudio = null;
let activeUtterance = null;
const voiceListeners = new Set();
const nativeAudioCache = new Map();
const nativeInflight = new Map();
const failedAudioUrls = new Set();

const MALE_RE = /\b(male|david|mark|guy|andrew|brian|christopher|eric|steffan|davis|tony|jason|ryan|thomas|george|daniel|oliver|arthur|alex|fred|aaron|gordon|liam|connor|william|richard|paul|peter|simon|roger|james|benjamin|lucas|matthew|lee|sean|rishi)\b/i;
const FEMALE_RE = /\b(female|zira|aria|jenny|ava|emma|michelle|ana|sonia|libby|maisie|hazel|susan|samantha|karen|victoria|kate|moira|tessa|serena|fiona|veena|allison|catherine|claire|natasha|emily|rachel|grace|chloe|olivia|hayley|heera|google us english)\b/i;
const NATURAL_RE = /(natural|neural|online|google|enhanced|premium|siri|aria|jenny|ava|emma|michelle|sonia|libby|maisie|natasha|catherine|guy|andrew|brian|christopher|eric|steffan|ryan|thomas|william|samantha|daniel|karen)/i;

export const getAccent = () => currentAccent;
export const setAccent = (lang) => {
  currentAccent = (lang === 'en-GB' || lang === 'en-AU') ? lang : 'en-US';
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
  currentRate = num >= 0.5 && num <= 1.5 ? num : 0.9;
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
    if (info.gender === targetGender) s += 55;
    else if (info.gender === 'unknown') s += 8;
    else s -= 28;
  }
  if (info.isNatural) s += 75;
  if (/espeak|robot|compact/i.test(info.name)) s -= 90;
  return s;
}

export function hasNaturalVoice() {
  return listEnglishVoices().some((v) => v.isNatural);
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
  if (activeAudio) {
    const prev = activeAudio;
    activeAudio = null;
    prev.onended = null;
    prev.onerror = null;
    prev.onabort = null;
    try {
      prev.pause();
      prev.removeAttribute?.('src');
      prev.src = '';
    } catch (e) { /* bỏ qua */ }
  }
  activeUtterance = null;
  if (!speechSupported()) return;
  try { window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
}

function probeAudioUrl(url, timeoutMs = 2400) {
  if (!url || failedAudioUrls.has(url) || typeof Audio === 'undefined') return Promise.resolve(false);
  return new Promise((resolve) => {
    let settled = false;
    const probe = new Audio();
    probe.preload = 'metadata';
    const done = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      probe.onloadedmetadata = null;
      probe.oncanplay = null;
      probe.onerror = null;
      try { probe.removeAttribute?.('src'); probe.src = ''; } catch (e) { /* bỏ qua */ }
      if (!ok) failedAudioUrls.add(url);
      resolve(ok);
    };
    const timer = setTimeout(() => done(false), timeoutMs);
    probe.onloadedmetadata = () => done(true);
    probe.oncanplay = () => done(true);
    probe.onerror = () => done(false);
    probe.src = url;
  });
}

// Tra file thu âm .mp3 của người bản ngữ thật (Google/Oxford Studio Audio, kiểm chứng phát được mới hiện)
export async function fetchNativeWordAudio(word) {
  const clean = String(word || '').trim().toLowerCase();
  if (!/^[a-z]{2,32}(?:-[a-z]{1,12})?$/.test(clean)) return null;
  if (nativeAudioCache.has(clean)) return nativeAudioCache.get(clean);
  if (nativeInflight.has(clean)) return nativeInflight.get(clean);
  if (typeof window === 'undefined' || window.location?.protocol === 'file:' || typeof Audio === 'undefined') return null;

  const task = (async () => {
    const usUrl = `https://ssl.gstatic.com/dictionary/static/sounds/20200429/${encodeURIComponent(clean)}--_us_1.mp3`;
    const gbUrl = `https://ssl.gstatic.com/dictionary/static/sounds/20200429/${encodeURIComponent(clean)}--_gb_1.mp3`;
    const [okUs, okGb] = await Promise.all([probeAudioUrl(usUrl), probeAudioUrl(gbUrl)]);
    const map = {};
    if (okUs) map['en-US'] = usUrl;
    if (okGb) map['en-GB'] = gbUrl;
    const out = (okUs || okGb) ? map : null;
    nativeAudioCache.set(clean, out);
    return out;
  })().finally(() => nativeInflight.delete(clean));

  nativeInflight.set(clean, task);
  return task;
}

export function getCachedNativeAudioUrl(word, accent = currentAccent) {
  const clean = String(word || '').trim().toLowerCase();
  const map = nativeAudioCache.get(clean);
  if (!map) return '';
  const candidate = map[accent] || map['en-US'] || map['en-GB'] || map['en-AU'] || map.any || '';
  return candidate && !failedAudioUrls.has(candidate) ? candidate : '';
}

export function playNativeWord(word, opts = {}) {
  if (opts.ttsOnly) return speak(word, opts);
  const url = opts.url || getCachedNativeAudioUrl(word, opts.lang || currentAccent);
  if (!url || failedAudioUrls.has(url) || typeof Audio === 'undefined') {
    return speak(word, { ...opts, ttsOnly: true });
  }
  stopSpeak();
  const token = seqToken;
  let fellBack = false;
  let a = null;
  const fallbackTts = () => {
    if (fellBack) return;
    fellBack = true;
    failedAudioUrls.add(url);
    if (a) {
      a.onended = null;
      a.onerror = null;
      if (activeAudio === a) activeAudio = null;
    }
    if (token !== seqToken) return;
    speak(word, { ...opts, ttsOnly: true });
  };
  try {
    a = new Audio(url);
    a.playbackRate = opts.rate || currentRate;
    activeAudio = a;
    a.onended = () => {
      if (activeAudio === a) activeAudio = null;
      opts.onEnd?.();
    };
    a.onerror = fallbackTts;
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(fallbackTts);
    return true;
  } catch (e) {
    return fallbackTts(), false;
  }
}

export function splitSentences(text) {
  return String(text || '')
    .replace(/\r?\n+/g, '\n')
    .split(/(?<=[.!?;:])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function speakPassage(textOrSentences, opts = {}) {
  const list = Array.isArray(textOrSentences) ? textOrSentences : splitSentences(textOrSentences);
  if (!speechSupported() || !list.length) return false;
  stopSpeak();
  const token = seqToken;
  const lang = opts.lang || currentAccent;
  const rate = opts.rate || currentRate;
  const loop = Boolean(opts.loop);

  const playAt = (idx) => {
    if (token !== seqToken) return;
    if (idx >= list.length) {
      if (loop) {
        seqTimer = setTimeout(() => playAt(0), 650);
      } else {
        opts.onDone?.();
      }
      return;
    }
    const clean = cleanSpeechText(list[idx]);
    if (!clean) {
      playAt(idx + 1);
      return;
    }
    opts.onSentence?.(idx, list[idx]);
    speakSingle(clean, {
      lang,
      rate,
      gender: opts.gender,
      onEnd: () => {
        if (token !== seqToken) return;
        seqTimer = setTimeout(() => playAt(idx + 1), opts.pauseMs || 320);
      },
      onError: () => {
        if (token !== seqToken) return;
        playAt(idx + 1);
      },
    });
  };

  try {
    playAt(0);
    return true;
  } catch (e) {
    return false;
  }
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

  if (typeof opts.onEnd === 'function') u.onend = () => { if (activeUtterance === u) activeUtterance = null; opts.onEnd(); };
  else u.onend = () => { if (activeUtterance === u) activeUtterance = null; };
  if (typeof opts.onError === 'function') u.onerror = () => { if (activeUtterance === u) activeUtterance = null; opts.onError(); };
  else u.onerror = () => { if (activeUtterance === u) activeUtterance = null; };
  activeUtterance = u;
  try {
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
  } catch (e) { /* bỏ qua */ }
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

  // Nếu câu có dạng đối đáp "A — B" và chọn chế độ duo (hoặc không chỉ định giới tính), đọc 2 giọng Nam & Nữ
  const wantGender = opts.gender || currentGender;
  if (speechSupported() && wantGender === 'duo' && /\s+[—–]\s+/.test(raw)) {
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

  // Nếu là từ đơn đã có audio người bản ngữ thật (từ điển) và không ép giọng AI riêng, ưu tiên phát audio thật
  if (!opts.gender && !opts.ttsOnly && !opts.voiceURI && getCachedNativeAudioUrl(clean, opts.lang || currentAccent)) {
    return playNativeWord(clean, opts);
  }

  if (!speechSupported()) return false;
  const sents = splitSentences(clean);
  if (sents.length > 1) {
    return speakPassage(sents, opts);
  }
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
