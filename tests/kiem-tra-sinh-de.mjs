// Kiểm tra tự động toàn bộ dự án Học Tiếng Anh 3D: 48 Units + 192 bài học + 3 cấp độ + 4 mục tiêu + 14 đề thi + Phòng IPA
import { ALL } from '../src/content.js';
import { LESSONS, getLessonData } from '../src/lessons.js';
import { getGeneratorsByLevel } from '../src/levels.js';
import { THI10_TOPICS, HSG_GENS, buildDiagnosticQuestions, buildExamQuestions, buildThi10Exam, buildHsgArena } from '../src/goals-data.js';
import { REAL_EXAMS, buildRealExamQuiz } from '../src/real-exams.js';
import { IPA_DATA } from '../src/ipa-studio.js';
import { gradeText } from '../src/util.js';

let bad = 0, total = 0, gens = 0;
const strip = (h) => String(h || '').replace(/<[^>]+>/g, ' ');

function checkQ(label, q) {
  const err = [];
  if (!q.q || !q.sol) err.push('thiếu đề/lời giải');
  if (/undefined|NaN|\[object/.test(q.q + q.sol + (q.choices || []).join())) err.push('chứa undefined/NaN');
  if (q.type === 'mc') {
    if (typeof q.ans !== 'number' || q.ans < 0 || q.ans >= q.choices.length) err.push('chỉ số đáp án sai');
    if (new Set(q.choices).size !== q.choices.length) err.push('lựa chọn trùng: ' + q.choices.join(' | '));
  } else if (q.type === 'text') {
    const primary = Array.isArray(q.ans) ? q.ans[0] : q.ans;
    if (!primary || gradeText(q, primary) !== true) err.push('lỗi tự chấm text ans');
  } else {
    err.push('loại câu hỏi không hợp lệ: ' + q.type);
  }
  if (err.length) {
    console.log('SAI', label, err.join(', '), '\n   ', strip(q.q).slice(0, 140));
    bad++;
    return false;
  }
  return true;
}

if (ALL.length !== 48) { console.log('THIẾU UNIT:', ALL.length); bad++; }

let lessonCount = 0;
let vocabCount = 0;
for (const u of ALL) {
  if (!u.vocab?.length || u.vocab.length < 6 || !u.gram?.rules?.length || !u.errs) {
    console.log('THIẾU NỘI DUNG UNIT', u.id); bad++;
  }
  vocabCount += u.vocab.length;
  for (let i = 0; i < u.l.length; i++) {
    lessonCount++;
    const L = getLessonData(u, i);
    if (!LESSONS[L.key]) { console.log('THIẾU BÀI HỌC', L.key); bad++; }
    L.mini.forEach((mg, mi) => {
      gens++;
      for (let k = 0; k < 20; k++) { total++; if (!checkQ(`lesson-${L.key}.${mi}`, mg())) break; }
    });
  }
  for (const lv of [1, 2, 3]) {
    getGeneratorsByLevel(u, lv).forEach((g, gi) => {
      gens++;
      for (let i = 0; i < 20; i++) { total++; if (!checkQ(`${u.id}-lv${lv}.${gi}`, g())) break; }
    });
  }
}

THI10_TOPICS.forEach((tp) => {
  tp.gens.forEach((g, gi) => {
    gens++;
    for (let i = 0; i < 20; i++) { total++; if (!checkQ(`thi10-${tp.id}.${gi}`, g())) break; }
  });
});

HSG_GENS.forEach((g, gi) => {
  gens++;
  for (let i = 0; i < 20; i++) { total++; if (!checkQ(`hsg.${gi}`, g())) break; }
});

for (const g of [6, 7, 8, 9]) {
  buildDiagnosticQuestions(g).forEach((q, idx) => { total++; checkQ(`diag-${g}.${idx}`, q); });
  buildExamQuestions(g, 'ck', 'all').forEach((q, idx) => { total++; checkQ(`exam-${g}.${idx}`, q); });
}
buildThi10Exam().forEach((q, idx) => { total++; checkQ(`thi10-exam.${idx}`, q); });
buildHsgArena().forEach((q, idx) => { total++; checkQ(`hsg-arena.${idx}`, q); });

if (REAL_EXAMS.length !== 14) { console.log('SỐ ĐỀ KHÔNG ĐỦ 14:', REAL_EXAMS.length); bad++; }
const examIds = new Set();
REAL_EXAMS.forEach((ex) => {
  if (!ex.id || examIds.has(ex.id)) { console.log('TRÙNG/THIẾU ID ĐỀ:', ex.id); bad++; }
  examIds.add(ex.id);
  if (!ex.parts?.length || !ex.quiz?.length) { console.log('THIẾU PHẦN/QUIZ ĐỀ:', ex.id); bad++; }
  buildRealExamQuiz(ex).forEach((q, idx) => { total++; checkQ(`real-${ex.id}.${idx}`, q); });
});

const ipaTotal = IPA_DATA.vowels.length + IPA_DATA.diphthongs.length + IPA_DATA.consonants.length;
if (ipaTotal !== 44) { console.log('SỐ ÂM IPA KHÔNG PHẢI 44:', ipaTotal); bad++; }

console.log(`${ALL.length} Units, ${lessonCount} bài học, ${vocabCount} từ vựng IPA, ${ipaTotal} âm IPA, ${REAL_EXAMS.length} đề thi chuẩn, ${gens} bộ sinh câu hỏi, ${total} câu đã kiểm tra, ${bad} lỗi`);
if (bad) process.exit(1);