// Tiện ích dùng chung, kiểm tra đáp án tiếng Anh và lưu trữ tách riêng từng học sinh
export const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Chuẩn hóa chuỗi tiếng Anh để chấm đáp án điền từ / viết lại câu linh hoạt
export function normEn(s) {
  return String(s || '')
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?]+$/, '')
    .replace(/\s+([,;:!?])/g, '$1')
    .toLowerCase();
}

export function textOk(input, accepted) {
  const clean = normEn(input);
  if (!clean) return null;
  const list = Array.isArray(accepted) ? accepted : [accepted];
  return list.some((a) => normEn(a) === clean);
}

export function gradeText(q, input) {
  const accepted = [
    ...(Array.isArray(q.ans) ? q.ans : [q.ans]),
    ...(Array.isArray(q.acceptExtra) ? q.acceptExtra : []),
  ];
  return textOk(input, accepted);
}

export function fmScore(x) {
  if (!isFinite(x)) return '—';
  return (Math.round(x * 10) / 10).toString().replace('.', ',');
}

// Lưu trữ localStorage phân tách theo từng tài khoản học sinh ('hta:' cho Tiếng Anh)
let activeUid = (() => {
  try { return localStorage.getItem('hta:cur_uid') || ''; } catch (e) { return ''; }
})();

export const getActiveUid = () => activeUid;
export const setActiveUid = (uid) => {
  activeUid = uid || '';
  try {
    if (activeUid) localStorage.setItem('hta:cur_uid', activeUid);
    else localStorage.removeItem('hta:cur_uid');
  } catch (e) { /* bỏ qua */ }
};

const keyOf = (k) => (activeUid ? `hta:u:${activeUid}:${k}` : `hta:${k}`);

export const store = {
  get(k, def) {
    try {
      const v = localStorage.getItem(keyOf(k));
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  },
  set(k, v) {
    try { localStorage.setItem(keyOf(k), JSON.stringify(v)); } catch (e) { /* bỏ qua */ }
  },
  rawGet(k, def) {
    try {
      const v = localStorage.getItem('hta:' + k);
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  },
  rawSet(k, v) {
    try { localStorage.setItem('hta:' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ }
  },
};