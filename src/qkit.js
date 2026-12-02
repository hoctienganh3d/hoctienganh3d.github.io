// Bộ công cụ tạo câu hỏi Tiếng Anh (Trắc nghiệm ABCD & Điền từ / Viết lại câu)
import { shuffle } from './util.js';

/**
 * Tạo câu hỏi trắc nghiệm 4 lựa chọn, tự động xáo trộn vị trí đáp án đúng.
 * choices[0] là đáp án đúng.
 */
export function MC(q, choices, sol, extra = {}) {
  const indexed = choices.map((t, i) => ({ t, i }));
  const mixed = shuffle(indexed);
  return {
    type: 'mc',
    q,
    choices: mixed.map((x) => x.t),
    ans: mixed.findIndex((x) => x.i === 0),
    sol,
    ...extra,
  };
}

/**
 * Tạo câu hỏi điền từ / chia động từ / viết lại câu.
 * ans có thể là chuỗi hoặc mảng các đáp án hợp lệ.
 */
export function TX(q, ans, sol, extra = {}) {
  return {
    type: 'text',
    q,
    ans,
    sol,
    ...extra,
  };
}

/**
 * Tạo câu hỏi chọn từ có phần gạch chân phát âm khác.
 * items: [[word, underlinedHtml, ipaHint], ...] trong đó items[0] là đáp án đúng (khác).
 */
export function PRON(items, sol, extra = {}) {
  return MC(
    'Chọn từ có phần gạch chân phát âm <b>khác</b> với các từ còn lại:',
    items.map((x) => x[1]),
    sol,
    { speakWords: items.map((x) => x[0]), ...extra }
  );
}

/**
 * Tạo câu hỏi trọng âm (Stress).
 * items: [[word, stressPattern], ...] trong đó items[0] có trọng âm khác.
 */
export function STRESS(items, sol, extra = {}) {
  return MC(
    'Chọn từ có vị trí <b>trọng âm chính</b> khác với các từ còn lại:',
    items.map((x) => x[0]),
    sol,
    { speakWords: items.map((x) => x[0]), ...extra }
  );
}

/**
 * Sinh nhanh câu hỏi chọn nghĩa từ vựng Anh -> Việt hoặc Việt -> Anh từ danh sách vocab của Unit.
 * vocab: [[word, ipa, pos, meaning, example], ...]
 */
export function VOCAB_Q(vocab, idx = 0) {
  const item = vocab[idx % vocab.length];
  const others = shuffle(vocab.filter((_, i) => i !== idx % vocab.length)).slice(0, 3);
  if (others.length < 3) {
    return TX(`Viết từ tiếng Anh có nghĩa là "<b>${item[3]}</b>" (${item[2]}):`, item[0], `<b>${item[0]}</b> ${item[1]} (${item[2]}): ${item[3]}.<br>Ví dụ: <i>${item[4]}</i>`, { speakText: item[0] });
  }
  return MC(
    `Từ <b>${item[0]}</b> <span class="ipa">${item[1]}</span> (${item[2]}) có nghĩa là gì?`,
    [item[3], ...others.map((o) => o[3])],
    `<b>${item[0]}</b> ${item[1]} (${item[2]}) nghĩa là <b>${item[3]}</b>.<br>Ví dụ: <i>${item[4]}</i>`,
    { speakText: item[0] }
  );
}