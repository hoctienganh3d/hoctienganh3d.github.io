// Bộ phát âm chuẩn Tiếng Anh trên trình duyệt bằng Web Speech API (Anh-Mỹ / Anh-Anh)
import { store } from './util.js';

let currentAccent = store.rawGet('accent', 'en-US');
let currentRate = store.rawGet('rate', 0.92);

export const getAccent = () => currentAccent;
export const setAccent = (lang) => {
  currentAccent = lang === 'en-GB' ? 'en-GB' : 'en-US';
  store.rawSet('accent', currentAccent);
};

export const getRate = () => currentRate;
export const setRate = (r) => {
  currentRate = Number(r) || 0.92;
  store.rawSet('rate', currentRate);
};

export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopSpeak() {
  if (!speechSupported()) return;
  try { window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
}

export function speak(text, opts = {}) {
  const clean = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!clean || !speechSupported()) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    const lang = opts.lang || currentAccent;
    u.lang = lang;
    u.rate = opts.rate || currentRate;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const match = voices.find((v) => v.lang === lang) || voices.find((v) => v.lang.startsWith('en'));
    if (match) u.voice = match;
    window.speechSynthesis.speak(u);
    return true;
  } catch (e) {
    return false;
  }
}