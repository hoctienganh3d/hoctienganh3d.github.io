// Ứng dụng Học Tiếng Anh 3D – Tiếng Anh THCS lớp 6–9 (Global Success)
import { GRADES, ALL, byId, MACH } from './content.js';
import { getLessonData, spk } from './lessons.js';
import { LEVELS, getGeneratorsByLevel } from './levels.js';
import { ROOT_TRACKS, EXAM_PRESETS, THI10_TOPICS, HSG_MODULES, buildDiagnosticQuestions, buildExamQuestions, buildThi10Exam, buildHsgArena } from './goals-data.js';
import { REAL_EXAMS, REAL_EXAM_CATS, REAL_CAT_LABEL, getRealExamById, buildRealExamQuiz } from './real-exams.js';
import { mountIpaStudio } from './ipa-studio.js';
import { mountExam } from './exam.js';
import { currentUser, logoutUser, renderAuthScreen, logStudy, getStudyLogs, isLessonDone, markLessonDone, isRealExamDone, markRealExamDone, getTopicLevel, unlockTopicLevel, getVocabKnown, updateUserGrade, syncCloudSnapshot } from './auth.js';
import { getCloudStatus, onCloudStatus, pingCloud, fetchCloudExams } from './db.js';
import { speak, stopSpeak, stopSpeakingCheck, getAccent, setAccent, getGender, setGender, getRate, setRate } from './speech.js';
import { store, gradeText, esc, fmScore } from './util.js';

const VERSION = '1.2.1';
const CLOUD_EXAMS_TTL_MS = 12 * 3600 * 1000;
const app = document.getElementById('app');
let live = null;
let examCatalog = REAL_EXAMS.slice();
const free = () => {
  stopSpeak();
  stopSpeakingCheck();
  if (live) { live.dispose(); live = null; }
};

function voiceQuickBarHtml() {
  const g = getGender();
  const a = getAccent();
  const r = getRate();
  return `<div class="voice-quick">
    <span>🎙️ Giọng đọc:</span>
    <button type="button" class="chip qv-btn${g === 'female' ? ' on' : ''}" data-vg="female">👩 Nữ</button>
    <button type="button" class="chip qv-btn${g === 'male' ? ' on' : ''}" data-vg="male">👨 Nam</button>
    <button type="button" class="chip qv-btn${g === 'duo' ? ' on' : ''}" data-vg="duo">🎭 Nam & Nữ</button>
    <span>·</span>
    <button type="button" class="chip qv-btn${a === 'en-US' ? ' on' : ''}" data-va="en-US">🇺🇸 Mỹ</button>
    <button type="button" class="chip qv-btn${a === 'en-GB' ? ' on' : ''}" data-va="en-GB">🇬🇧 Anh</button>
    <button type="button" class="chip qv-btn${a === 'en-AU' ? ' on' : ''}" data-va="en-AU">🇦🇺 Úc</button>
    <span>·</span>
    <button type="button" class="chip qv-btn${r <= 0.76 ? ' on' : ''}" data-vr="0.72">🐢 Chậm</button>
    <button type="button" class="chip qv-btn${r > 0.76 && r < 0.96 ? ' on' : ''}" data-vr="0.9">👌 Dễ nghe</button>
    <button type="button" class="chip qv-btn${r >= 0.96 ? ' on' : ''}" data-vr="1">⚡ Tự nhiên</button>
    <a class="chip" href="#doc-chuan" style="margin-left:auto">📖 Đọc đoạn văn chuẩn ›</a>
  </div>`;
}

// Event delegation toàn cục cho nút phát âm 🔊 và thanh chọn giọng nhanh
app.addEventListener('click', (e) => {
  const btn = e.target.closest('.spk-btn[data-say]');
  if (btn) {
    e.preventDefault();
    e.stopPropagation();
    speak(btn.dataset.say, {
      gender: btn.dataset.gender || undefined,
      rate: btn.dataset.rate ? +btn.dataset.rate : undefined,
    });
    return;
  }
  const qv = e.target.closest('.qv-btn');
  if (qv) {
    e.preventDefault();
    const box = qv.closest('.voice-quick');
    if (qv.dataset.vg) {
      setGender(qv.dataset.vg);
      box?.querySelectorAll('[data-vg]').forEach((b) => b.classList.toggle('on', b.dataset.vg === qv.dataset.vg));
    } else if (qv.dataset.va) {
      setAccent(qv.dataset.va);
      box?.querySelectorAll('[data-va]').forEach((b) => b.classList.toggle('on', b.dataset.va === qv.dataset.va));
    } else if (qv.dataset.vr) {
      setRate(+qv.dataset.vr);
      box?.querySelectorAll('[data-vr]').forEach((b) => b.classList.toggle('on', b.dataset.vr === qv.dataset.vr));
    }
  }
});

const stars = (id) => store.get('best:' + id, 0);
const starStr = (n, max = 3) => '★'.repeat(n) + '☆'.repeat(max - n);
const LOP_COLOR = { 6: '#2f6be0', 7: '#ff8c42', 8: '#2bb673', 9: '#9b6cff' };

function badgeInfo(cs) {
  if (cs.status === 'ok') return ['☁️ Cloud', 'ok'];
  if (cs.status === 'syncing') return ['🔄 Sync', 'syncing'];
  if (cs.status === 'offline') return ['📴 Offline', 'offline'];
  return ['💾 Lưu cục bộ', 'local'];
}

function header(active) {
  const u = currentUser();
  const cs = getCloudStatus();
  const [cloudLabel, cls] = badgeInfo(cs);
  const nav = [
    ['#home', 'Trang chủ', 'home'],
    ['#goc', 'Lấy lại gốc', 'goc'],
    ['#kiem-tra', 'Đề kiểm tra', 'kt'],
    ['#kho-de', 'Kho đề thi', 'kd'],
    ['#thi-10', 'Thi vào 10', 't10'],
    ['#hsg', 'Chuyên & HSG', 'hsg'],
    ['#ipa', 'Nghe Nói & IPA 3D', 'ipa'],
    ['#tien-do', 'Tiến độ & Lịch sử', 'td'],
  ];
  const userBtn = u
    ? `<a class="user-pill" href="#tai-khoan" title="Đổi học sinh hoặc đăng xuất">👤 ${esc(u.name)} · L${u.grade}</a>`
    : `<a class="user-pill" href="#tai-khoan">🔑 Đăng nhập</a>`;
  return `<header class="top"><a class="brand" href="#home"><svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#2f6be0"/><path d="M16 20h32v6H23v5h22v6H23v7h25v6H16z" fill="#fff"/></svg><span>Học Tiếng Anh 3D</span></a>
  <nav>${nav.map(([h, t, k]) => `<a href="${h}" class="${active === k ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="top-right"><span class="cloud-pill ${cls}" id="cloudBadge" title="${esc(cs.msg)}">${cloudLabel}</span>${userBtn}</div></header>`;
}

const footer = () => `<footer>Học Tiếng Anh 3D v${VERSION} · Bám sát SGK Tiếng Anh 6–9 <i>Global Success</i> · 48 Units · 192 bài học chi tiết, 3 cấp độ luyện tập, Phòng 44 âm IPA & Flashcard 3D, Kho 14 đề thi thật & Chuyên Anh.</footer>`;

function gradeProgress(g) {
  const L = GRADES.find((x) => x.g === g).list;
  return [L.reduce((a, c) => a + stars(c.id), 0), L.length * 3];
}

// ---------- Trang chủ ----------
function pageHome() {
  const u = currentUser();
  const sampleUnit = ALL.find((x) => x.g === (u?.grade || 8)) || ALL[0];
  const sampleWord = sampleUnit.vocab[0];
  const goals = [
    ['🎯', 'Lấy lại gốc', '#2f6be0', `#goc-${u?.grade || 8}`, 'Kiểm tra chẩn đoán lỗ hổng thì & từ loại, học lại từng bài kèm lỗi hay mắc & bài tập nhỏ.', 'Vào lộ trình lấy gốc →'],
    ['📝', 'Luyện đề kiểm tra', '#2bb673', '#kiem-tra', 'Đề 15 phút, Giữa kỳ, Cuối kỳ có đồng hồ đếm ngược, chấm điểm thang 10 & phân tích điểm yếu.', 'Làm đề kiểm tra →'],
    ['🎓', 'Ôn thi vào lớp 10', '#ff8c42', '#thi-10', '7 chuyên đề vàng vào 10 (Phát âm -ed/-s, Bị động, Gián tiếp, Wish, Quan hệ, Viết câu) & đề 60 phút.', 'Luyện thi vào 10 →'],
    ['🏆', 'HSG & Chuyên Anh', '#9b6cff', '#hsg', 'Đảo ngữ, Word Formation C1, Phrasal Verbs, Idioms, Điều kiện hỗn hợp & đấu trường tốc độ.', 'Chinh phục Chuyên Anh →'],
  ];
  const cards = GRADES.map(({ g, list }) => {
    const [s, m] = gradeProgress(g);
    return `<a class="gcard" href="#lop-${g}" style="--c:${LOP_COLOR[g]}"><div class="gnum">${g}</div><div><b>Tiếng Anh lớp ${g}</b><div class="muted">${list.length} Units · Global Success</div><div class="bar"><i style="width:${(s / m) * 100}%"></i></div><small>${s}/${m} ★</small></div></a>`;
  }).join('');

  return `${header('home')}<main>
    <section class="hero">
      <div>
        <div class="tag" style="--c:#2f6be0">Xin chào ${esc(u?.name || 'bạn')} · Lớp ${u?.grade || 8}</div>
        <h1>Học Tiếng Anh THCS 6–9<br>trực quan theo 4 mục tiêu</h1>
        <p>Ấn vào từng bài học để xem <b>từ vựng chuẩn IPA + 🔊 phát âm</b>, <b>lỗi học sinh hay mắc</b> và <b>bài tập nhỏ làm ngay</b>; luyện tập nâng dần <b>3 cấp độ (Dễ → Khó)</b> kèm <b>Flashcard 3D</b> và lưu lịch sử riêng cho từng học sinh.</p>
        <a class="btn big" href="#lop-${u?.grade || 8}">📚 Học Lớp ${u?.grade || 8} ngay</a>
        <a class="btn alt big" href="#kho-de">🏛️ Kho 14 đề thi thật & Chuyên</a>
      </div>
      <div class="hero-card">
        <div class="qhead"><span class="tag" style="--c:#2bb673">Từ vựng tiêu biểu Lớp ${sampleUnit.g}</span><a href="#flashcard">Mở Flashcard 3D →</a></div>
        <div style="text-align:center;padding:8px 0">
          <div style="font-size:30px;font-weight:900;color:var(--pri)">${esc(sampleWord[0])} ${spk(sampleWord[0], 'Nữ', 'female')} ${spk(sampleWord[0], 'Nam', 'male')}</div>
          <div class="ipa" style="display:inline-block;margin:4px 0;font-size:15px">${esc(sampleWord[1])} (${esc(sampleWord[2])})</div>
          <div style="font-size:18px;font-weight:700;margin:6px 0">${esc(sampleWord[3])}</div>
          <div class="muted" style="font-style:italic">"${esc(sampleWord[4])}" ${spk(sampleWord[4], 'Nghe câu')}</div>
        </div>
        <div class="center"><a class="chip on" href="#doc-chuan">📖 Đọc đoạn văn chuẩn</a> <a class="chip" href="#nghe-noi">🗣️ Nghe – Nói (Nam & Nữ)</a> <a class="chip" href="#ipa">🔤 44 âm IPA</a> <a class="chip" href="#dictation">🎧 Nghe & Chép</a></div>
      </div>
    </section>
    <h2>Chọn mục tiêu học tập</h2>
    <div class="grid4">${goals.map(([ic, t, c, href, d, cta]) => `<a class="goal-card" href="${href}" style="--c:${c}"><div class="goal-ic">${ic}</div><b>${t}</b><div class="muted">${d}</div><small>${cta}</small></a>`).join('')}</div>
    <h2>Chọn theo khối lớp (48 Units · 192 bài học Global Success)</h2>
    <div class="grid4">${cards}</div>
  </main>${footer()}`;
}

// ---------- Bộ chạy luyện tập chung (hỗ trợ cả ABCD và Điền từ tiếng Anh + Nghe phát âm) ----------
function runQuiz(el, gens, opts = {}) {
  const { N = 10, backHash = '#home', backLabel = 'Ôn lại kiến thức', onFinish, title = 'Luyện tập' } = opts;
  let i = 0, score = 0, q = null, done = false;
  const draw = () => {
    if (i >= N) {
      const s = score >= 10 ? 3 : score >= 8 ? 2 : score >= 5 ? 1 : 0;
      store.set('solved', store.get('solved', 0) + score);
      logStudy('quiz', title, `Hoàn thành ${N} câu luyện tập`, `${score}/${N} câu`);
      const extra = onFinish ? onFinish(s, score) : '';
      el.innerHTML = `<div class="card result"><div class="big">${score >= 8 ? '🎉' : score >= 5 ? '👍' : '💪'}</div><h2>Đúng ${score}/${N} câu</h2><div class="st big">${starStr(s)}</div><p>${s === 3 ? 'Xuất sắc! Em đã nắm vững phần này.' : s >= 1 ? 'Khá lắm! Làm thêm một lượt để đạt 3 sao nhé.' : 'Đừng nản! Xem lại phần Kiến thức & Lỗi hay mắc rồi thử lại nhé.'}</p>${extra}<div class="go"><button class="btn" id="again">Làm lượt mới</button><a class="btn ghost" href="${backHash}">${backLabel}</a></div></div>`;
      el.querySelector('#again').onclick = () => runQuiz(el, gens, opts);
      return;
    }
    q = gens[Math.floor(Math.random() * gens.length)]();
    done = false;
    const inp = q.type === 'mc'
      ? `<div class="mc">${q.choices.map((t, j) => `<button class="opt" data-j="${j}">${'ABCD'[j]}. ${t}</button>`).join('')}</div>`
      : `<div class="ans"><input id="a1" autocomplete="off" spellcheck="false" placeholder="Nhập đáp án tiếng Anh..."><button class="btn" id="chk">Kiểm tra</button></div>`;
    el.innerHTML = `<div class="card quiz"><div class="qhead"><span>Câu ${i + 1}/${N}</span><span>Đúng: ${score}</span></div><div class="bar"><i style="width:${(i / N) * 100}%"></i></div>
      <div class="qtext">${q.q} ${q.speakText ? spk(q.speakText, 'Nghe') : ''}</div>
      ${q.hint ? `<div style="margin-bottom:10px"><button class="chip" id="hintBtn">💡 Gợi ý ngữ pháp</button><div class="fx" id="hintBox" hidden>${q.hint}</div></div>` : ''}
      ${inp}<div id="fb"></div></div>`;

    el.querySelector('#hintBtn')?.addEventListener('click', () => {
      const hb = el.querySelector('#hintBox');
      if (hb) hb.hidden = !hb.hidden;
    });

    const fb = el.querySelector('#fb');
    const finish = (ok, shown) => {
      done = true;
      if (ok) score++;
      fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> ${ok ? '' : 'Đáp án: <b>' + esc(shown) + '</b>'}<div class="sol">${q.sol}</div><button class="btn" id="nx">${i + 1 < N ? 'Câu tiếp theo →' : 'Xem kết quả'}</button></div>`;
      const nx = fb.querySelector('#nx');
      nx.onclick = () => { i++; draw(); };
      nx.focus();
    };

    if (q.type === 'mc') {
      el.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
        if (done) return;
        const j = +b.dataset.j;
        b.classList.add(j === q.ans ? 'right' : 'wrong');
        el.querySelectorAll('.opt')[q.ans].classList.add('right');
        finish(j === q.ans, q.choices[q.ans]);
      }));
    } else {
      const a1 = el.querySelector('#a1');
      a1.focus();
      const check = () => {
        if (done) return;
        const r = gradeText(q, a1.value);
        if (r === null) { fb.innerHTML = '<p class="warn">Hãy nhập câu trả lời bằng tiếng Anh trước.</p>'; return; }
        finish(r, Array.isArray(q.ans) ? q.ans[0] : q.ans);
      };
      el.querySelector('#chk').onclick = check;
      a1.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (done) fb.querySelector('#nx')?.click(); else check(); } });
    }
  };
  draw();
}

// ---------- Trang Lớp & Chi tiết từng Unit ----------
function pageGrade(g) {
  const G = GRADES.find((x) => x.g === g) || GRADES[0];
  const legend = Object.values(MACH).map(([t, c]) => `<span class="tag" style="--c:${c}">${t}</span>`).join(' ');
  const list = G.list.map((u) => {
    const lv = getTopicLevel(u.id);
    return `<a class="ccard" href="#cd-${u.id}" style="--c:${MACH[u.m][1]}"><div class="cn">Unit ${u.n}</div><b>${u.t}</b><div class="muted">IPA: ${u.ipa} · ${u.vocab.length} từ cốt lõi</div><div class="ics"><span>4 bài chi tiết${lv ? ` · Cấp ${lv}/3` : ''}</span><span class="st">${starStr(stars(u.id))}</span></div></a>`;
  }).join('');
  return `${header('')}<main><div class="crumb"><a href="#home">Trang chủ</a> › Tiếng Anh Lớp ${G.g}</div><h1 style="color:${LOP_COLOR[G.g]}">Tiếng Anh lớp ${G.g} (Global Success)</h1>
    <div class="tabs-g">${GRADES.map((x) => `<a href="#lop-${x.g}" class="${x.g === G.g ? 'on' : ''}">Lớp ${x.g}</a>`).join('')}</div><p>${legend}</p><div class="grid-cd">${list}</div></main>${footer()}`;
}

function pageUnit(id, tab) {
  const u = byId(id); if (!u) return pageHome();
  const i = ALL.indexOf(u), prev = ALL[i - 1], next = ALL[i + 1];
  const tabs = [['kt', '📖 Kiến thức từng bài'], ['fc', '🃏 Flashcard Unit'], ['lt', '✍️ Luyện tập 3 cấp độ']];
  const lv = getTopicLevel(u.id);
  return `${header('')}<main><div class="crumb"><a href="#home">Trang chủ</a> › <a href="#lop-${u.g}">Lớp ${u.g}</a> › Unit ${u.n}</div>
    <div class="thead" style="--c:${MACH[u.m][1]}"><div><span class="tag" style="--c:${MACH[u.m][1]}">${MACH[u.m][0]}</span>${lv ? `<span class="tag" style="--c:#2bb673">Đã qua Cấp ${lv}/3</span>` : ''}<h1>Unit ${u.n}. ${u.t}</h1><div class="muted">Tiếng Anh ${u.g} · Global Success · Trọng tâm âm: ${u.ipa}</div></div><div class="st big">${starStr(stars(u.id))}</div></div>
    ${voiceQuickBarHtml()}
    <div class="tabs">${tabs.map(([k, t]) => `<a href="#cd-${id}-${k}" class="${tab === k ? 'on' : ''}">${t}</a>`).join('')}</div>
    <section id="pane"></section>
    <div class="pn">${prev ? `<a href="#cd-${prev.id}">‹ ${prev.g === u.g ? 'Unit ' + prev.n : 'Lớp ' + prev.g}</a>` : '<span></span>'}${next ? `<a href="#cd-${next.id}">${next.g === u.g ? 'Unit ' + next.n : 'Lớp ' + next.g} ›</a>` : ''}</div></main>${footer()}`;
}

// Master-Detail 4 bài học trong Unit
function paneKT(u, el) {
  let sel = 0;

  el.innerHTML = `<div class="kt-split">
    <aside class="card kt-list">
      <h3>📚 4 phần bài học Unit ${u.n}</h3>
      <p class="muted" style="margin-top:-4px">Ấn vào từng bài để hiện kiến thức chi tiết, lỗi hay mắc & bài tập nhỏ bên phải:</p>
      <div class="lesson-nav" id="lNav"></div>
    </aside>
    <div id="ktDetail"></div>
  </div>`;

  const navBox = el.querySelector('#lNav');
  const detail = el.querySelector('#ktDetail');

  function renderNav() {
    navBox.innerHTML = u.l.map((title, idx) => {
      const key = `${u.id}-${idx + 1}`;
      const done = isLessonDone(key);
      return `<button class="lesson-btn${sel === idx ? ' on' : ''}" data-idx="${idx}">
        <span><b>Bài ${idx + 1}.</b> ${title}</span>
        <span class="done-tick">${done ? '✔' : '›'}</span>
      </button>`;
    }).join('');
    navBox.querySelectorAll('.lesson-btn').forEach((b) => {
      b.onclick = () => { sel = +b.dataset.idx; renderNav(); renderDetail(); };
    });
  }

  function renderDetail() {
    const L = getLessonData(u, sel);
    const qs = L.mini.map((fn) => fn());
    const rightSet = new Set();

    detail.innerHTML = `
      <div class="card">
        <div class="qhead">
          <span class="tag" style="--c:${MACH[u.m][1]}">Bài ${L.num} / Unit ${u.n} · Tiếng Anh ${u.g}</span>
          <span id="lStatus" class="${isLessonDone(L.key) ? 'ok' : 'muted'}">${isLessonDone(L.key) ? '✔ Đã hoàn thành bài tập nhỏ' : 'Chưa hoàn thành bài tập nhỏ'}</span>
        </div>
        <h2 style="margin:8px 0 10px">${L.title}</h2>
        <h3>📖 Kiến thức cần nhớ</h3>
        <ul class="th">${L.th.map((x) => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="card ex">
        <h3>📝 Ví dụ minh họa</h3>
        <p>${L.ex[0]}</p>
        <button class="btn ghost" id="showEx">Xem lời giải từng bước</button>
        <div id="exSol" hidden class="sol">${L.ex[1]}</div>
      </div>
      <div class="card tip">
        <h3>⚠️ Lỗi học sinh hay mắc phải ở phần bài tập này</h3>
        <p style="margin:0">${L.err}</p>
      </div>
      <div class="card">
        <div class="qhead" style="margin-bottom:8px">
          <h3 style="margin:0">✍️ Bài tập nhỏ — Luyện tập luôn</h3>
          <button class="chip" id="newMini">🔄 Đổi câu hỏi khác</button>
        </div>
        <div id="miniList">${qs.map((q, qi) => {
          const inp = q.type === 'mc'
            ? `<div class="mc">${q.choices.map((t, j) => `<button class="opt" data-qi="${qi}" data-j="${j}">${'ABCD'[j]}. ${t}</button>`).join('')}</div>`
            : `<div class="ans"><input class="m-a1" data-qi="${qi}" autocomplete="off" spellcheck="false" placeholder="Nhập đáp án tiếng Anh..."><button class="btn m-chk" data-qi="${qi}">Kiểm tra</button></div>`;
          return `<div class="mini-q" data-qi="${qi}"><div class="qtext"><b>Bài nhỏ ${qi + 1}:</b> ${q.q} ${q.speakText ? spk(q.speakText, 'Nghe') : ''}</div>${inp}<div class="m-fb" data-qi="${qi}"></div></div>`;
        }).join('')}</div>
        <div id="miniDone" class="ok-box" style="padding:10px 14px;border-radius:12px;margin-top:10px" hidden>
          🎉 <b>Tuyệt vời!</b> Em đã làm đúng hết bài tập nhỏ của Bài ${L.num}. Kết quả đã được lưu vào Lịch sử học!
          ${sel + 1 < u.l.length ? `<div style="margin-top:8px"><button class="btn" id="nextLesson">Học tiếp Bài ${L.num + 1} →</button></div>` : `<div style="margin-top:8px"><a class="btn alt" href="#cd-${u.id}-lt">Chuyển sang Luyện tập 3 cấp độ →</a></div>`}
        </div>
      </div>
      <div class="go"><a class="btn" href="#cd-${u.id}-fc">🃏 Ôn Flashcard 3D Unit này</a><a class="btn alt" href="#cd-${u.id}-lt">✍️ Luyện tập 3 cấp độ →</a></div>`;

    detail.querySelector('#showEx').onclick = (e) => { detail.querySelector('#exSol').hidden = false; e.target.remove(); };
    detail.querySelector('#newMini').onclick = () => renderDetail();

    const onPassQuestion = (qi, ok, shown, solHtml) => {
      const fb = detail.querySelector(`.m-fb[data-qi="${qi}"]`);
      fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> ${ok ? '' : 'Đáp án: <b>' + esc(shown) + '</b>'}<div class="sol">${solHtml}</div></div>`;
      if (ok) rightSet.add(qi);
      if (rightSet.size === qs.length) {
        markLessonDone(L.key, `Tiếng Anh ${u.g} · Unit ${u.n} · Bài ${L.num}`);
        const stEl = detail.querySelector('#lStatus');
        if (stEl) { stEl.className = 'ok'; stEl.textContent = '✔ Đã hoàn thành bài tập nhỏ'; }
        detail.querySelector('#miniDone').hidden = false;
        renderNav();
        detail.querySelector('#nextLesson')?.addEventListener('click', () => { sel++; renderNav(); renderDetail(); });
      }
    };

    qs.forEach((q, qi) => {
      if (q.type === 'mc') {
        detail.querySelectorAll(`.opt[data-qi="${qi}"]`).forEach((b) => {
          b.onclick = () => {
            if (b.parentElement.dataset.done) return;
            b.parentElement.dataset.done = '1';
            const j = +b.dataset.j;
            b.classList.add(j === q.ans ? 'right' : 'wrong');
            detail.querySelectorAll(`.opt[data-qi="${qi}"]`)[q.ans].classList.add('right');
            onPassQuestion(qi, j === q.ans, q.choices[q.ans], q.sol);
          };
        });
      } else {
        const chkBtn = detail.querySelector(`.m-chk[data-qi="${qi}"]`);
        const a1 = detail.querySelector(`.m-a1[data-qi="${qi}"]`);
        const runCheck = () => {
          const r = gradeText(q, a1.value);
          if (r === null) { detail.querySelector(`.m-fb[data-qi="${qi}"]`).innerHTML = '<p class="warn">Hãy nhập câu trả lời bằng tiếng Anh.</p>'; return; }
          onPassQuestion(qi, r, Array.isArray(q.ans) ? q.ans[0] : q.ans, q.sol);
        };
        chkBtn.onclick = runCheck;
        a1.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runCheck(); } });
      }
    });
  }

  renderNav();
  renderDetail();
}

// Flashcard 3D mini ngay trong từng Unit
function paneFC(u, el) {
  let idx = 0, flipped = false;
  const knownMap = getVocabKnown();
  const draw = () => {
    const w = u.vocab[idx];
    el.innerHTML = `
      <div class="card">
        <h3>🃏 Flashcard 3D từ vựng cốt lõi — Unit ${u.n} (${u.vocab.length} từ)</h3>
        <div class="fc-stage">
          <div class="fc-card${flipped ? ' flipped' : ''}" id="uFc">
            <div class="fc-face fc-front">
              <div class="muted">Thẻ ${idx + 1}/${u.vocab.length} · Bấm để lật ↻</div>
              <div class="fc-word">${esc(w[0])}</div>
              <div class="ipa" style="font-size:18px">${esc(w[1])} <i>(${esc(w[2])})</i></div>
              <div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${spk(w[0], 'Nữ', 'female')} ${spk(w[0], 'Nam', 'male')} ${spk(w[0], 'Chậm', { rate: 0.72, icon: '🐢' })}</div>
            </div>
            <div class="fc-face fc-back">
              <div class="muted">${esc(w[0])} ${esc(w[1])}</div>
              <div class="fc-mean">${esc(w[3])}</div>
              <p style="font-style:italic">"${esc(w[4])}"</p>
              <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${spk(w[4], 'Nữ đọc', 'female')} ${spk(w[4], 'Nam đọc', 'male')}</div>
            </div>
          </div>
        </div>
        <div class="center">
          <button class="btn ghost" id="uPrev">‹ Từ trước</button>
          <button class="btn" id="uFlip">🔄 Lật thẻ</button>
          <button class="btn" id="uNext">Từ sau ›</button>
          <a class="chip" href="#flashcard">Mở Studio Flashcard toàn khóa →</a>
        </div>
        <hr style="border:0;border-top:1px solid #eef2f8;margin:16px 0">
        <h3>📋 Bảng tổng hợp từ vựng Unit ${u.n}</h3>
        <table class="tb wide">
          <tr><th>Từ vựng</th><th>Phiên âm IPA</th><th>Nghĩa & Ví dụ</th><th>Nghe</th></tr>
          ${u.vocab.map((x) => `<tr><td><b>${esc(x[0])}</b> <i>(${esc(x[2])})</i>${knownMap[x[0]] ? ' <span class="ok">✔</span>' : ''}</td><td><span class="ipa">${esc(x[1])}</span></td><td><b>${esc(x[3])}</b><br><small class="muted">${esc(x[4])}</small></td><td>${spk(x[0])}</td></tr>`).join('')}
        </table>
      </div>`;
    el.querySelector('#uFc').onclick = (e) => { if (!e.target.closest('button')) { flipped = !flipped; draw(); } };
    el.querySelector('#uFlip').onclick = () => { flipped = !flipped; draw(); };
    el.querySelector('#uPrev').onclick = () => { idx = (idx - 1 + u.vocab.length) % u.vocab.length; flipped = false; draw(); };
    el.querySelector('#uNext').onclick = () => { idx = (idx + 1) % u.vocab.length; flipped = false; draw(); };
  };
  draw();
}

// Luyện tập 3 cấp độ nâng dần Dễ → Khó
function paneLT(u, el, initLv = null) {
  const conquered = getTopicLevel(u.id);
  let curLv = initLv || Math.min(3, conquered + 1);
  el.innerHTML = `<div class="lv-bar" id="lvBar"></div><div id="ltQuiz"></div>`;
  const lvBar = el.querySelector('#lvBar');
  const quizHost = el.querySelector('#ltQuiz');

  const drawLvBar = () => {
    const curConq = getTopicLevel(u.id);
    lvBar.innerHTML = LEVELS.map((L) => `
      <button class="lv-btn${curLv === L.lv ? ' on' : ''}" data-lv="${L.lv}" style="--c:${L.color}">
        <b>${L.name} ${curConq >= L.lv ? '✔' : ''}</b>
        <small>${L.badge} · ${L.desc}</small>
      </button>`).join('');
    lvBar.querySelectorAll('.lv-btn').forEach((b) => { b.onclick = () => { curLv = +b.dataset.lv; startLevel(); }; });
  };

  const startLevel = () => {
    drawLvBar();
    const lvInfo = LEVELS.find((x) => x.lv === curLv);
    runQuiz(quizHost, getGeneratorsByLevel(u, curLv), {
      title: `Tiếng Anh ${u.g} · Unit ${u.n} (${lvInfo.name})`,
      backHash: `#cd-${u.id}-kt`,
      backLabel: 'Ôn lại kiến thức từng bài',
      onFinish(s) {
        const old = stars(u.id);
        const earned = Math.max(old, curLv >= 3 ? s : curLv === 2 ? Math.min(s, 2) : Math.min(s, 1));
        if (earned > old) store.set('best:' + u.id, earned);
        if (s >= 2) unlockTopicLevel(u.id, curLv);
        else syncCloudSnapshot(u.id);
        drawLvBar();
        if (s >= 2 && curLv < 3) return `<p class="ok">🌟 Em đã mở khóa <b>Cấp ${curLv + 1}</b>! Bấm nút bên dưới để nâng độ khó:</p><button class="btn alt" id="upLv">Thử sức Cấp ${curLv + 1} →</button>`;
        return '';
      },
    });
    const up = quizHost.querySelector('#upLv');
    if (up) up.onclick = () => { curLv++; startLevel(); };
  };

  startLevel();
}

// ---------- 4 Mục tiêu + Kho đề thi + IPA Studio + Tiến độ ----------
function pageGoc(g = 8, startDiag = false) {
  const grade = [6, 7, 8, 9].includes(+g) ? +g : 8;
  const tracks = ROOT_TRACKS[grade];
  const html = `${header('goc')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Lấy lại gốc Tiếng Anh</div>
    <h1 style="color:#2f6be0">🎯 Lấy lại gốc Tiếng Anh THCS (Lớp 6–9)</h1>
    <div class="tabs-g">${[6, 7, 8, 9].map((k) => `<a href="#goc-${k}" class="${k === grade ? 'on' : ''}">Gốc Lớp ${k}</a>`).join('')}</div>
    <section id="diagHost">
      <div class="card banner-cta">
        <div>
          <h2 style="margin:0 0 6px">Bước 1: Kiểm tra chẩn đoán lỗ hổng (12 câu)</h2>
          <p class="muted" style="margin:0">Hệ thống kiểm tra ngữ pháp, từ vựng và phát âm từ lớp 6 đến lớp ${grade} để chỉ ra Unit em cần học lại ngay.</p>
        </div>
        <button class="btn big" id="startDiag">🩺 Làm bài chẩn đoán ngay</button>
      </div>
      <div class="card">
        <h3>Bước 2: Lộ trình vá gốc trọng tâm Lớp ${grade}</h3>
        ${tracks.map(([title, desc, uid]) => {
          const u = byId(uid);
          return `<div class="track-row"><div><b>${title}</b><div class="muted">${desc}</div></div>
            <div class="track-acts"><a class="chip on" href="#cd-${uid}-kt">📖 Kiến thức bài</a><a class="chip" href="#cd-${uid}-fc">🃏 Flashcard</a>${u ? `<a class="chip" href="#cd-${uid}-lt">✍️ Luyện 3 cấp</a>` : ''}</div></div>`;
        }).join('')}
      </div>
    </section>
  </main>${footer()}`;
  return {
    html,
    mount() {
      const host = document.getElementById('diagHost');
      const launch = () => {
        free();
        live = mountExam(host, {
          title: `Chẩn đoán hổng gốc Tiếng Anh – Khối ${grade}`,
          subtitle: '12 câu rà soát từ nền tảng lớp 6 đến lớp ' + grade,
          questions: buildDiagnosticQuestions(grade),
          mode: 'diag',
          backHash: `#goc-${grade}`,
          backLabel: 'Về lộ trình Lấy lại gốc',
          onRestart: launch,
        });
      };
      if (startDiag) launch();
      else document.getElementById('startDiag')?.addEventListener('click', launch);
    },
  };
}

function pageKiemTra() {
  const u = currentUser();
  let grade = u?.grade || 8, term = 'all', presetId = '15p';
  const html = `${header('kt')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Luyện đề kiểm tra</div>
    <h1 style="color:#2bb673">📝 Luyện đề kiểm tra 15 phút · Giữa kỳ · Cuối kỳ</h1>
    <section id="examHost"></section>
  </main>${footer()}`;

  return {
    html,
    mount() {
      const host = document.getElementById('examHost');
      const drawSetup = () => {
        const hist = store.get('exams', []);
        host.innerHTML = `
          <div class="card">
            <h3>1. Chọn khối lớp & giai đoạn ôn tập</h3>
            <div class="tabs-g" id="egGrade">${[6, 7, 8, 9].map((k) => `<button class="${k === grade ? 'on' : ''}" data-g="${k}">Lớp ${k}</button>`).join('')}</div>
            <div class="chips" id="egTerm">${[['all', 'Cả năm (12 Units)'], ['hk1', 'Học kỳ I (Units 1–6)'], ['hk2', 'Học kỳ II (Units 7–12)']].map(([id, t]) => `<button class="chip${term === id ? ' on' : ''}" data-t="${id}">${t}</button>`).join('')}</div>
          </div>
          <div class="grid2">
            ${EXAM_PRESETS.map((p) => `<div class="card"><h3>${p.name}</h3><p class="muted">${p.desc}</p><p><b>${p.count} câu</b> · Thời gian: <b>${p.minutes} phút</b></p><button class="btn startP" data-p="${p.id}">Bắt đầu làm bài →</button></div>`).join('')}
          </div>
          ${hist.length ? `<div class="card"><h3>📊 Lịch sử làm bài kiểm tra gần đây</h3><table class="tb wide"><tr><th>Đề</th><th>Điểm</th><th>Đúng</th><th>Ngày</th></tr>${hist.slice(0, 8).map((h) => `<tr><td>${esc(h.title)}</td><td><b>${fmScore(h.score)}/10</b></td><td>${h.correct}/${h.total}</td><td>${esc(h.at)}</td></tr>`).join('')}</table></div>` : ''}`;
        host.querySelectorAll('#egGrade button').forEach((b) => (b.onclick = () => { grade = +b.dataset.g; drawSetup(); }));
        host.querySelectorAll('#egTerm button').forEach((b) => (b.onclick = () => { term = b.dataset.t; drawSetup(); }));
        host.querySelectorAll('.startP').forEach((b) => (b.onclick = () => startExam(b.dataset.p)));
      };
      const startExam = (pid) => {
        presetId = pid;
        const p = EXAM_PRESETS.find((x) => x.id === presetId);
        free();
        live = mountExam(host, {
          title: `${p.name} – Tiếng Anh ${grade}`,
          subtitle: term === 'all' ? 'Tổng hợp cả năm (12 Units)' : term === 'hk1' ? 'Học kỳ I (Units 1–6)' : 'Học kỳ II (Units 7–12)',
          questions: buildExamQuestions(grade, presetId, term),
          minutes: p.minutes,
          backHash: '#kiem-tra',
          backLabel: 'Chọn đề khác',
          onRestart: () => startExam(presetId),
        });
      };
      drawSetup();
    },
  };
}

function pageKhoDe(cat = 'all', examId = null, startQuiz = false) {
  if (examId) {
    const ex = examCatalog.find((e) => e.id === examId) || getRealExamById(examId);
    if (!ex) return { html: pageKhoDe('all').html, mount() {} };
    const [catLbl, catCol] = REAL_CAT_LABEL[ex.cat] || ['Đề thi', '#2f6be0'];
    const done = isRealExamDone(ex.id);
    const html = `${header('kd')}<main>
      <div class="crumb"><a href="#home">Trang chủ</a> › <a href="#kho-de">Kho đề thi</a> › ${esc(ex.title)}</div>
      <div class="thead" style="--c:${catCol}">
        <div>
          <span class="tag" style="--c:${catCol}">${catLbl} · Năm ${ex.year}</span>
          <span class="tag" style="--c:#475569">Lớp ${ex.grade} · ${ex.minutes} phút · Thang ${ex.score_scale}</span>
          ${done ? '<span class="tag" style="--c:#2bb673">✔ Em đã giải đề này</span>' : ''}
          <h1>${esc(ex.title)}</h1>
          <div class="muted">${esc(ex.source)} · ${ex.tags.map((t) => `#${esc(t)}`).join(' ')}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn alt" id="toggleDone">${done ? '✔ Đã giải' : '☑️ Đánh dấu đã giải'}</button>
          <a class="btn" href="#kho-de-${ex.id}-quiz">✍️ Làm bài trắc nghiệm (${ex.quiz.length} câu)</a>
        </div>
      </div>
      <section id="realExamHost" style="margin-top:14px">
        ${ex.parts.map((pt, idx) => `
          <div class="card">
            <div class="qhead"><span class="tag" style="--c:${catCol}">${esc(pt.label)}</span><span class="muted">${esc(pt.pts)}</span></div>
            <div class="re-q" style="margin:10px 0">${pt.q}</div>
            <div class="hsg-acts">
              ${(pt.hints || []).map((h, hi) => `<button class="chip h-btn" data-p="${idx}" data-h="${hi}">💡 Gợi ý ${hi + 1}</button>`).join('')}
              <button class="chip on s-btn" data-p="${idx}">✅ Xem đáp án & giải thích chi tiết</button>
            </div>
            ${(pt.hints || []).map((h, hi) => `<div class="fx" id="rh-${idx}-${hi}" hidden><b>Gợi ý ${hi + 1}:</b> ${h}</div>`).join('')}
            <div class="sol" id="rs-${idx}" hidden>${pt.sol}</div>
          </div>
        `).join('')}
      </section>
      <div class="pn"><a href="#kho-de">‹ Quay lại Kho 14 đề thi</a><a href="#kho-de-${ex.id}-quiz">Chấm điểm tự động đề này →</a></div>
    </main>${footer()}`;

    return {
      html,
      mount() {
        const host = document.getElementById('realExamHost');
        document.getElementById('toggleDone')?.addEventListener('click', (e) => {
          markRealExamDone(ex.id, ex.title);
          e.target.textContent = '✔ Đã giải';
        });
        host.querySelectorAll('.h-btn').forEach((b) => {
          b.onclick = () => {
            const box = document.getElementById(`rh-${b.dataset.p}-${b.dataset.h}`);
            if (box) box.hidden = !box.hidden;
          };
        });
        host.querySelectorAll('.s-btn').forEach((b) => {
          b.onclick = () => {
            const box = document.getElementById(`rs-${b.dataset.p}`);
            if (box) box.hidden = !box.hidden;
          };
        });
        if (startQuiz) {
          free();
          live = mountExam(host, {
            title: `${ex.title} (Tự kiểm tra)`,
            subtitle: `${ex.quiz.length} câu hỏi chuẩn hóa chấm điểm tự động · ${ex.source}`,
            questions: buildRealExamQuiz(ex),
            minutes: 20,
            backHash: `#kho-de-${ex.id}`,
            backLabel: 'Xem lại toàn bộ đề & đáp án',
            onRestart: () => { location.hash = `#kho-de-${ex.id}-quiz`; route(); },
          });
        }
      },
    };
  }

  let curCat = REAL_EXAM_CATS.some((c) => c.key === cat) ? cat : 'all';
  let query = '';
  const html = `${header('kd')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Kho đề thi Tiếng Anh</div>
    <h1 style="color:#e5534b">🏛️ Kho ${examCatalog.length} Đề Thi Thật · Thi Thử · Chuyên Anh & HSG</h1>
    <p class="muted">Tuyển chọn đề thi vào lớp 10 (Hà Nội, TP.HCM, Đà Nẵng, Hải Phòng), đề thi thử form mới, kiểm tra học kỳ và đề Chuyên Anh (Sở Hà Nội, CNN, Sư Phạm, HSG Tỉnh) kèm gợi ý & quiz chấm điểm tự động.</p>
    <div class="re-toolbar">
      <div class="tabs-g" id="reCats" style="margin:0">${REAL_EXAM_CATS.map((c) => `<button class="${c.key === curCat ? 'on' : ''}" data-c="${c.key}">${c.label}</button>`).join('')}</div>
      <input class="re-search" id="reSearch" placeholder="Tìm đề (vd: Hà Nội, CNN, Học kỳ, Lớp 8)...">
    </div>
    <div class="re-grid" id="reGrid"></div>
  </main>${footer()}`;

  return {
    html,
    mount() {
      const grid = document.getElementById('reGrid');
      const renderList = () => {
        const q = query.trim().toLowerCase();
        const items = examCatalog.filter((e) => (curCat === 'all' || e.cat === curCat) && (!q || (e.title + ' ' + e.source + ' ' + e.tags.join(' ')).toLowerCase().includes(q)));
        grid.innerHTML = items.length ? items.map((e) => {
          const [catLbl, catCol] = REAL_CAT_LABEL[e.cat] || ['Đề thi', '#2f6be0'];
          const done = isRealExamDone(e.id);
          return `<article class="card re-card" style="--c:${catCol}">
            <div class="re-top"><span class="tag" style="--c:${catCol}">${catLbl}</span><span class="tag" style="--c:#475569">Lớp ${e.grade} · ${e.year}</span>${done ? '<span class="tag" style="--c:#2bb673">✔ Đã giải</span>' : ''}</div>
            <h3 style="margin:2px 0">${esc(e.title)}</h3>
            <div class="re-meta">🏫 ${esc(e.source)} · ⏱ ${e.minutes} phút</div>
            <div class="re-tags">${e.tags.map((t) => `<span class="re-tag">${esc(t)}</span>`).join('')}</div>
            <div class="re-acts"><a class="btn" href="#kho-de-${e.id}">📖 Xem đề & Giải</a><a class="btn ghost" href="#kho-de-${e.id}-quiz">✍️ Làm ngay (${e.quiz.length} câu)</a></div>
          </article>`;
        }).join('') : '<div class="card"><p>Không tìm thấy đề nào khớp từ khóa.</p></div>';
      };
      document.querySelectorAll('#reCats button').forEach((b) => {
        b.onclick = () => {
          curCat = b.dataset.c;
          document.querySelectorAll('#reCats button').forEach((x) => x.classList.toggle('on', x.dataset.c === curCat));
          renderList();
        };
      });
      document.getElementById('reSearch').oninput = (e) => { query = e.target.value; renderList(); };
      renderList();
    },
  };
}

function pageThi10(sub = '') {
  const activeTp = THI10_TOPICS.find((t) => t.id === sub);
  const html = `${header('t10')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Ôn thi vào lớp 10 Tiếng Anh</div>
    <h1 style="color:#ff8c42">🎓 Ôn thi vào lớp 10 (7 Chuyên đề vàng & Đề thử 60 phút)</h1>
    <div class="card banner-cta">
      <div><h3 style="margin:0 0 4px">Đề thi thử vào lớp 10 Tiếng Anh tổng hợp (40 câu · 60 phút)</h3><p class="muted" style="margin:0">Tổng hợp đủ 7 chuyên đề trọng tâm: Phát âm, 8 Thì, Bị động, Gián tiếp, Câu ước, Quan hệ, Viết lại câu & Word Form.</p></div>
      <a class="btn alt big" href="#thi-10-thi">⏱ Bắt đầu thi thử 60 phút →</a>
    </div>
    <div class="tabs-g">${THI10_TOPICS.map((t) => `<a href="#thi-10-${t.id}" class="${activeTp?.id === t.id ? 'on' : ''}">${t.title}</a>`).join('')}</div>
    <section id="t10Host"></section>
  </main>${footer()}`;

  return {
    html,
    mount() {
      const host = document.getElementById('t10Host');
      if (sub === 'thi') {
        free();
        live = mountExam(host, {
          title: 'Đề thi thử vào lớp 10 Tiếng Anh',
          subtitle: '40 câu chuẩn cấu trúc tuyển sinh lớp 10 · 60 phút',
          questions: buildThi10Exam(),
          minutes: 60,
          backHash: '#thi-10',
          backLabel: 'Về 7 chuyên đề ôn vào 10',
          onRestart: () => { location.hash = '#thi-10-thi'; route(); },
        });
      } else if (activeTp) {
        runQuiz(host, activeTp.gens, { title: `Thi vào 10 · ${activeTp.title}`, backHash: '#thi-10', backLabel: 'Chọn chuyên đề khác' });
      } else {
        host.innerHTML = `<div class="grid2">${THI10_TOPICS.map((t) => `<div class="card"><div class="tag" style="--c:#ff8c42">${t.badge}</div><h3 style="margin-top:6px">${t.title}</h3><p class="muted">${t.desc}</p><a class="btn" href="#thi-10-${t.id}">Luyện chuyên đề này →</a></div>`).join('')}</div>`;
      }
    },
  };
}

function pageHSG(arena = false) {
  const html = `${header('hsg')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Thi Học sinh giỏi & Chuyên Anh</div>
    <h1 style="color:#9b6cff">🏆 Bồi dưỡng Học sinh giỏi & Chuyên Anh</h1>
    <div class="card banner-cta">
      <div><h3 style="margin:0 0 4px">Đấu trường Chuyên Anh (12 câu B2–C1 · 20 phút)</h3><p class="muted" style="margin:0">Đảo ngữ, Word Formation, Phrasal Verbs, Thành ngữ & Điều kiện hỗn hợp chuẩn đề Chuyên Ngoại Ngữ / Sở Hà Nội.</p></div>
      <a class="btn big" style="background:#9b6cff;box-shadow:0 3px 0 #7040d6" href="#hsg-arena">⚡ Vào Đấu trường ngay →</a>
    </div>
    <section id="hsgHost"></section>
  </main>${footer()}`;

  return {
    html,
    mount() {
      const host = document.getElementById('hsgHost');
      if (arena) {
        free();
        live = mountExam(host, {
          title: 'Đấu trường Chuyên Anh & HSG',
          subtitle: '12 câu chọn lọc mức độ B2–C1',
          questions: buildHsgArena(),
          minutes: 20,
          backHash: '#hsg',
          backLabel: 'Về chuyên đề HSG',
          onRestart: () => { location.hash = '#hsg-arena'; route(); },
        });
        return;
      }
      host.innerHTML = HSG_MODULES.map((m, idx) => `
        <div class="card hsg-card" style="--c:${m.color}">
          <h2 style="margin-top:0">${m.title}</h2>
          <p class="muted">${m.tip}</p>
          <div class="hsg-prob"><b>Ví dụ điển hình:</b> ${m.prob}</div>
          <div class="hsg-acts">
            ${m.steps.map((_, si) => `<button class="chip h-step" data-m="${idx}" data-s="${si}">💡 Gợi ý bước ${si + 1}</button>`).join('')}
            <button class="chip on h-ans" data-m="${idx}">✅ Xem đáp án</button>
            <button class="btn alt h-quiz" data-m="${idx}" style="margin:0;padding:8px 14px;font-size:13px">✍️ Luyện chuyên đề này</button>
          </div>
          ${m.steps.map((st, si) => `<div class="fx" id="hs-${idx}-${si}" hidden><b>Bước ${si + 1}:</b> ${st}</div>`).join('')}
          <div class="sol" id="ha-${idx}" hidden><b>Đáp án chuẩn:</b> ${m.ans}</div>
        </div>`).join('');

      host.querySelectorAll('.h-step').forEach((b) => (b.onclick = () => {
        const el = document.getElementById(`hs-${b.dataset.m}-${b.dataset.s}`);
        if (el) el.hidden = !el.hidden;
      }));
      host.querySelectorAll('.h-ans').forEach((b) => (b.onclick = () => {
        const el = document.getElementById(`ha-${b.dataset.m}`);
        if (el) el.hidden = !el.hidden;
      }));
      host.querySelectorAll('.h-quiz').forEach((b) => (b.onclick = () => {
        const m = HSG_MODULES[+b.dataset.m];
        runQuiz(host, m.gen, { title: `Chuyên Anh · ${m.title}`, backHash: '#hsg', backLabel: 'Quay lại 3 chuyên đề HSG', N: 6 });
      }));
    },
  };
}

function pageIpa(initTab = 'ipa') {
  return {
    html: `${header('ipa')}<main><div class="crumb"><a href="#home">Trang chủ</a> › Phòng Phát âm, IPA & Luyện Nghe Nói</div><h1 style="color:#2f6be0">🎙️ Phòng Phát âm IPA · Giọng Nam/Nữ & Luyện Nghe Nói</h1><section id="ipaHost"></section></main>${footer()}`,
    mount() { mountIpaStudio(document.getElementById('ipaHost'), initTab); },
  };
}

function pageTienDo() {
  const u = currentUser();
  const totalStars = ALL.reduce((s, c) => s + stars(c.id), 0);
  const doneLessons = Object.keys(store.get('done_lessons', {})).length;
  const knownVocab = Object.keys(getVocabKnown()).length;
  const logs = getStudyLogs();
  const exams = store.get('exams', []);
  return `${header('td')}<main>
    <div class="crumb"><a href="#home">Trang chủ</a> › Tiến độ & Lịch sử học</div>
    <h1>📊 Tiến độ & Lịch sử học của ${esc(u?.name || 'em')}</h1>
    <div class="grid4">
      <div class="card center"><div class="big">⭐</div><b>${totalStars}/${ALL.length * 3} ★</b><div class="muted">Tổng sao đạt được</div></div>
      <div class="card center"><div class="big">📖</div><b>${doneLessons}/192 bài</b><div class="muted">Bài học hoàn thành</div></div>
      <div class="card center"><div class="big">🃏</div><b>${knownVocab}/288 từ</b><div class="muted">Từ vựng đã thuộc</div></div>
      <div class="card center"><div class="big">📝</div><b>${exams.length} đề</b><div class="muted">Đề kiểm tra đã nộp</div></div>
    </div>
    <div class="card">
      <h3>🕒 Nhật ký học tập gần đây</h3>
      ${logs.length ? logs.slice(0, 25).map((l) => `<div class="log-row"><div><b>${esc(l.title)}</b> <span class="muted">· ${esc(l.detail)}</span></div><div>${l.score ? `<span class="tag" style="--c:#2bb673">${esc(l.score)}</span>` : ''}<small class="muted">${esc(l.time)}</small></div></div>`).join('') : '<p class="muted">Chưa có lịch sử hoạt động. Em hãy mở một bài học hoặc làm đề kiểm tra nhé!</p>'}
    </div>
  </main>${footer()}`;
}

function pageTaiKhoan() {
  const u = currentUser();
  return {
    html: `${header('')}<main>
      <div class="crumb"><a href="#home">Trang chủ</a> › Hồ sơ học sinh</div>
      <div class="card" style="max-width:560px;margin:16px auto">
        <h2>👤 Hồ sơ đang đăng nhập</h2>
        <p><b>Họ tên:</b> ${esc(u?.name || 'Khách')}<br><b>Khối lớp hiện tại:</b> Tiếng Anh Lớp ${u?.grade || 8}</p>
        <label class="sel"><span>Chuyển nhanh khối lớp mặc định:</span>
          <select id="chgGrade">${[6, 7, 8, 9].map((g) => `<option value="${g}" ${g === (u?.grade || 8) ? 'selected' : ''}>Tiếng Anh lớp ${g}</option>`).join('')}</select>
        </label>
        <div class="go" style="margin-top:14px">
          <button class="btn alt" id="doLogout">🔄 Đổi tài khoản / Đăng xuất</button>
          <a class="btn ghost" href="#home">Về Trang chủ</a>
        </div>
      </div>
    </main>${footer()}`,
    mount() {
      document.getElementById('chgGrade').onchange = (e) => { updateUserGrade(+e.target.value); route(); };
      document.getElementById('doLogout').onclick = () => { logoutUser(); location.hash = '#home'; route(); };
    },
  };
}

// ---------- Bộ điều hướng (Router) ----------
function route() {
  free();
  if (!currentUser()) {
    renderAuthScreen(app, () => route());
    return;
  }
  const h = (location.hash || '#home').slice(1);
  let res = null;
  if (h === 'home' || h === '') res = pageHome();
  else if (h.startsWith('lop-')) res = pageGrade(+h.slice(4));
  else if (h.startsWith('cd-')) {
    const rest = h.slice(3);
    const tab = rest.endsWith('-kt') ? 'kt' : rest.endsWith('-fc') ? 'fc' : rest.endsWith('-lt') ? 'lt' : 'kt';
    const uid = rest.replace(/-(kt|fc|lt)$/, '');
    const u = byId(uid);
    if (!u) { app.innerHTML = pageHome(); return; }
    app.innerHTML = pageUnit(uid, tab);
    const pane = document.getElementById('pane');
    if (tab === 'fc') paneFC(u, pane);
    else if (tab === 'lt') paneLT(u, pane);
    else paneKT(u, pane);
    return;
  }
  else if (h === 'goc' || h.startsWith('goc-')) res = pageGoc(+h.split('-')[1] || currentUser()?.grade || 8, h.endsWith('-diag'));
  else if (h === 'kiem-tra') res = pageKiemTra();
  else if (h === 'kho-de') res = pageKhoDe('all');
  else if (h.startsWith('kho-de-cat-')) res = pageKhoDe(h.slice(11));
  else if (h.startsWith('kho-de-')) {
    const isQuiz = h.endsWith('-quiz');
    const id = h.slice(7).replace(/-quiz$/, '');
    res = pageKhoDe('all', id, isQuiz);
  }
  else if (h === 'thi-10') res = pageThi10('');
  else if (h.startsWith('thi-10-')) res = pageThi10(h.slice(7));
  else if (h === 'hsg') res = pageHSG(false);
  else if (h === 'hsg-arena') res = pageHSG(true);
  else if (h === 'ipa') res = pageIpa('ipa');
  else if (h === 'doc-chuan') res = pageIpa('reader');
  else if (h === 'flashcard') res = pageIpa('flash');
  else if (h === 'nghe-noi') res = pageIpa('speak');
  else if (h === 'dictation') res = pageIpa('dict');
  else if (h === 'ipa-rules') res = pageIpa('rules');
  else if (h === 'tien-do') res = pageTienDo();
  else if (h === 'tai-khoan') res = pageTaiKhoan();
  else res = pageHome();

  if (typeof res === 'string') {
    app.innerHTML = res;
  } else if (res) {
    app.innerHTML = res.html;
    res.mount?.();
  }
  window.scrollTo(0, 0);
}

onCloudStatus((cs) => {
  const b = document.getElementById('cloudBadge');
  if (b) {
    const [lbl, cls] = badgeInfo(cs);
    b.className = `cloud-pill ${cls}`;
    b.textContent = lbl;
    b.title = cs.msg;
  }
});

const mergeExamCatalog = (rows) => {
  const byIdEx = new Map(REAL_EXAMS.map((e) => [e.id, e]));
  if (Array.isArray(rows)) rows.forEach((e) => byIdEx.set(e.id, e));
  examCatalog = [...byIdEx.values()];
};

const cachedExams = store.rawGet('cloud_exams', null);
const cachedExamsTs = Number(store.rawGet('cloud_exams_ts', 0) || 0);
if (Array.isArray(cachedExams) && cachedExams.length) mergeExamCatalog(cachedExams);

window.addEventListener('hashchange', route);
route();
pingCloud();
if (!Array.isArray(cachedExams) || !cachedExams.length || Date.now() - cachedExamsTs > CLOUD_EXAMS_TTL_MS) {
  fetchCloudExams().then((rows) => {
    if (Array.isArray(rows) && rows.length) {
      store.rawSet('cloud_exams', rows);
      store.rawSet('cloud_exams_ts', Date.now());
      mergeExamCatalog(rows);
    }
  });
}
