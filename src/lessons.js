// Chi tiết 192 bài học (48 Units × 4 bài/Unit): Kiến thức cần nhớ + Phát âm + Ví dụ + Lỗi hay mắc + Bài tập nhỏ
import { esc } from './util.js';
import { VOCAB_Q, MC, TX } from './qkit.js';
import { ALL } from './content.js';

/**
 * Tạo nút phát âm kèm chữ để bấm nghe trực tiếp trên màn hình kiến thức
 */
export const spk = (text, label = '', opts = {}) => {
  const g = typeof opts === 'string' ? opts : (opts.gender || '');
  const rate = typeof opts === 'object' && opts.rate ? ` data-rate="${opts.rate}"` : '';
  const gAttr = g ? ` data-gender="${g}"` : '';
  const gCls = g === 'female' ? ' f' : g === 'male' ? ' m' : g === 'duo' ? ' duo' : '';
  const icon = (typeof opts === 'object' && opts.icon) || (g === 'female' ? '👩' : g === 'male' ? '👨' : g === 'duo' ? '🎭' : '🔊');
  return `<button type="button" class="spk-btn${gCls}" data-say="${esc(text)}"${gAttr}${rate} title="Nghe phát âm: ${esc(text)}">${icon}${label ? ' ' + label : ''}</button>`;
};

function stripPhraseMeta(s) {
  const txt = String(s || '');
  const idx = txt.indexOf(':');
  if (idx > 0 && idx < 45 && /["“']/.test(txt.slice(idx))) {
    return txt.slice(idx + 1).trim();
  }
  return txt;
}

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
        `<b>Trọng tâm phát âm Unit ${u.n}:</b> <code>${u.ipa}</code>. Bấm biểu tượng loa cạnh từng từ để nghe theo giọng đang chọn (👩 Nữ / 👨 Nam / 🐢 Chậm dễ nghe ở thanh phía trên).`,
        ...v.map(([w, ipa, pos, vn, ex]) => `<b>${w}</b> <span class="ipa">${ipa}</span> <i>(${pos})</i>: ${vn} ${spk(w)} — <span class="muted"><i>"${ex}"</i></span> ${spk(ex, 'Nghe câu')}`),
      ],
      ex: [
        `Đọc mẫu từ khóa và câu ví dụ: <b>${v[0]?.[0]}</b> ${v[0]?.[1]} ${spk(v[0]?.[0], 'Nữ', 'female')} ${spk(v[0]?.[0], 'Nam', 'male')} ${spk(v[0]?.[0], 'Chậm', { rate: 0.72, icon: '🐢' })}`,
        `Nghĩa tiếng Việt: <b>${v[0]?.[3]}</b>. Câu mẫu: <i>${v[0]?.[4]}</i> ${spk(v[0]?.[4], 'Nữ', 'female')} ${spk(v[0]?.[4], 'Nam', 'male')}`,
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
        `${u.gram.ex[0]} ${spk(u.gram.ex[0].replace(/_{2,}|\([^)]*\)/g, ''), 'Nghe câu')}`,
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
    const spokenPhrase = stripPhraseMeta(u.comm.phrase);
    const hasTwoTurns = /\s+[—–]\s+/.test(spokenPhrase);
    const commBtns = hasTwoTurns
      ? `${spk(spokenPhrase, 'Nghe hội thoại Nam & Nữ', 'duo')} ${spk(spokenPhrase, 'Nữ', 'female')} ${spk(spokenPhrase, 'Nam', 'male')}`
      : `${spk(spokenPhrase, 'Nữ', 'female')} ${spk(spokenPhrase, 'Nam', 'male')}`;
    return {
      key,
      num,
      title: 'Giao tiếp & Vận dụng ngữ cảnh',
      th: [
        `<b>Mẫu giao tiếp trọng tâm:</b> ${u.comm.phrase} ${commBtns}`,
        u.comm.note,
        `Mở rộng từ vựng qua cụm từ thực tế: ${v.slice(3).map(([w, , , vn]) => `<code>${w}</code> (${vn})`).join(' · ')}.`,
      ],
      ex: [
        u.comm.ex[0],
        `${u.comm.ex[1]} ${spk(stripPhraseMeta(u.comm.ex[1]), 'Nữ', 'female')} ${spk(stripPhraseMeta(u.comm.ex[1]), 'Nam', 'male')}`,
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