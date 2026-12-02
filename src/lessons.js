// Chi tiết 192 bài học (48 Units × 4 bài/Unit): Kiến thức cần nhớ + Phát âm + Ví dụ + Lỗi hay mắc + Bài tập nhỏ
import { esc } from './util.js';
import { VOCAB_Q, MC, TX } from './qkit.js';
import { ALL } from './content.js';

/**
 * Tạo nút phát âm kèm chữ để bấm nghe trực tiếp trên màn hình kiến thức
 */
export const spk = (text, label = '') => `<button type="button" class="spk-btn" data-say="${esc(text)}" title="Nghe phát âm: ${esc(text)}">🔊${label ? ' ' + label : ''}</button>`;

function buildLessonObject(u, lessonIdx) {
  const num = lessonIdx + 1;
  const key = `${u.id}-${num}`;
  const v = u.vocab || [];

  if (lessonIdx === 0) {
    // Bài 1: Từ vựng & Phát âm (hiển thị bảng từ chuẩn IPA + nút nghe từng từ & ví dụ)
    return {
      key,
      num,
      title: `Từ vựng & Phát âm (${u.ipa})`,
      vocabList: v,
      th: [
        `<b>Trọng tâm phát âm Unit ${u.n}:</b> <code>${u.ipa}</code>. Hãy bấm biểu tượng 🔊 cạnh từng từ để nghe giọng đọc chuẩn và nhẩm theo.`,
        ...v.map(([w, ipa, pos, vn, ex]) => `<b>${w}</b> <span class="ipa">${ipa}</span> <i>(${pos})</i>: ${vn} ${spk(w)} — <span class="muted"><i>"${ex}"</i></span> ${spk(ex, 'Nghe câu')}`),
      ],
      ex: [
        `Đọc mẫu từ khóa và câu ví dụ: <b>${v[0]?.[0]}</b> ${v[0]?.[1]} ${spk(v[0]?.[0])}`,
        `Nghĩa tiếng Việt: <b>${v[0]?.[3]}</b>. Câu mẫu: <i>${v[0]?.[4]}</i> ${spk(v[0]?.[4], 'Nghe lại')}`,
      ],
      err: u.errs.l1,
      mini: [
        () => VOCAB_Q(v, 0),
        () => VOCAB_Q(v, 2),
        () => u.gen[0](),
      ],
    };
  }

  if (lessonIdx === 1) {
    // Bài 2: Ngữ pháp trọng tâm
    return {
      key,
      num,
      title: u.gram.title,
      th: u.gram.rules,
      ex: [
        `${u.gram.ex[0]} ${spk(u.gram.ex[0].replace(/_{2,}|\([^)]*\)/g, ''))}`,
        u.gram.ex[1],
      ],
      err: u.errs.l2,
      mini: [
        u.gen[1],
        u.gen[3],
      ],
    };
  }

  if (lessonIdx === 2) {
    // Bài 3: Giao tiếp & Ngữ cảnh đọc hiểu
    return {
      key,
      num,
      title: 'Giao tiếp & Vận dụng ngữ cảnh',
      th: [
        `<b>Mẫu giao tiếp trọng tâm:</b> ${u.comm.phrase} ${spk(u.comm.phrase)}`,
        u.comm.note,
        `Mở rộng từ vựng qua cụm từ thực tế: ${v.slice(3).map(([w, , , vn]) => `<code>${w}</code> (${vn})`).join(' · ')}.`,
      ],
      ex: [
        u.comm.ex[0],
        `${u.comm.ex[1]} ${spk(u.comm.ex[1])}`,
      ],
      err: u.errs.l3,
      mini: [
        u.gen[2],
        () => VOCAB_Q(v, 4),
      ],
    };
  }

  // Bài 4: Lỗi hay mắc & Viết câu chuẩn
  return {
    key,
    num,
    title: 'Lỗi hay mắc & Viết câu chuẩn',
    th: [
      `<b>Tổng hợp điểm dễ mất điểm của Unit ${u.n}:</b> Kiểm tra kỹ sự hòa hợp Chủ ngữ – Động từ, giới từ cố định và dạng từ loại.`,
      `<b>Từ khóa viết câu cần nhớ:</b> ${v.slice(0, 4).map(([w, ipa, , vn]) => `<b>${w}</b> ${ipa} (${vn})`).join('; ')}.`,
      `Luôn đọc lại câu sau khi viết để đối chiếu nghĩa, mạo từ (<code>a/an/the</code>) và thì của động từ.`,
    ],
    ex: [
      `Nhìn lỗi sai tiêu biểu: ${u.errs.l4.split('<br>')[0]}`,
      `${u.errs.l4.split('<br>')[1] || u.gram.ex[1]}`,
    ],
    err: u.errs.l4,
    mini: [
      u.gen[4] || (() => TX(`Viết từ tiếng Anh có nghĩa "${v[1]?.[3]}" (${v[1]?.[2]}):`, v[1]?.[0], `Đáp án đúng: <b>${v[1]?.[0]}</b>.`)),
      () => VOCAB_Q(v, 1),
    ],
  };
}

// Tạo từ điển đầy đủ 192 bài học để test và truy xuất nhanh
export const LESSONS = {};
ALL.forEach((u) => {
  for (let i = 0; i < u.l.length; i++) {
    const obj = buildLessonObject(u, i);
    LESSONS[obj.key] = obj;
  }
});

export function getLessonData(u, lessonIdx = 0) {
  const num = lessonIdx + 1;
  const key = `${u.id}-${num}`;
  return LESSONS[key] || buildLessonObject(u, lessonIdx);
}