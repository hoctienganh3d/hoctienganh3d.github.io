// Hệ thống luyện tập 3 cấp độ nâng dần: Cấp 1 (Cơ bản) -> Cấp 2 (Thông hiểu) -> Cấp 3 (Vận dụng cao)
import { LESSONS } from './lessons.js';
import { THI10_GENS, HSG_GENS } from './goals-data.js';
import { VOCAB_Q } from './qkit.js';

export const LEVELS = [
  { lv: 1, name: 'Cấp 1 · Cơ bản', badge: 'Dễ · Lấy gốc', color: '#2bb673', desc: 'Nhận biết từ vựng, phát âm và quy tắc cốt lõi kèm gợi ý.' },
  { lv: 2, name: 'Cấp 2 · Thông hiểu', badge: 'Trung bình · Kiểm tra', color: '#4f8cff', desc: 'Chia động từ, điền giới từ và chọn câu giao tiếp chuẩn 15p/GK.' },
  { lv: 3, name: 'Cấp 3 · Vận dụng cao', badge: 'Khó · Vào 10 / Chuyên', color: '#9b6cff', desc: 'Viết lại câu, biến đổi từ loại, câu phức nâng cao & bẫy ngữ pháp.' },
];

export function getGeneratorsByLevel(u, lv = 1) {
  const miniPool = [];
  for (let i = 1; i <= 4; i++) {
    const ls = LESSONS[`${u.id}-${i}`];
    if (ls?.mini) miniPool.push(...ls.mini);
  }

  if (lv === 1) {
    const vocabGens = u.vocab.slice(0, 4).map((_, idx) => () => {
      const q = VOCAB_Q(u.vocab, idx);
      return { ...q, hint: `Ghi nhớ trọng tâm Unit ${u.n}: ${u.gram.title}` };
    });
    const base = [...vocabGens, u.gen[0]];
    return base.map((fn) => () => {
      const q = fn();
      return { ...q, hint: q.hint || u.gram.rules[0] };
    });
  }

  if (lv === 2) {
    return u.gen;
  }

  // Cấp 3: dạng biến đổi câu, từ loại & nâng cao kết hợp đề cuối Unit
  const hardExtras = u.g >= 9
    ? [HSG_GENS[0], HSG_GENS[2], THI10_GENS.rewriteAlthough, THI10_GENS.wordForm1]
    : [THI10_GENS.passive, THI10_GENS.reported, THI10_GENS.rewriteSoSuch, THI10_GENS.wordForm1];

  return [...u.gen.slice(-2), ...hardExtras];
}