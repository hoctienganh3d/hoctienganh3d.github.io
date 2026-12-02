// Phòng thi & chấm điểm Tiếng Anh: 15 phút, Giữa kỳ, Cuối kỳ, Thi thử vào 10 & Chẩn đoán lỗ hổng
import { fmScore, gradeText, esc, store } from './util.js';
import { logStudy } from './auth.js';
import { speak } from './speech.js';

export function mountExam(host, cfg) {
  const { title, subtitle, questions, minutes = 0, mode = 'exam', onRestart, backHash = '#home', backLabel = 'Quay lại' } = cfg;
  const N = questions.length;
  const answers = questions.map((q) => (q.type === 'mc' ? null : ''));
  const flags = questions.map(() => false);
  let cur = 0;
  let submitted = false;
  let secLeft = minutes > 0 ? minutes * 60 : 0;
  let elapsed = 0;
  let timer = null;
  let confirmSubmit = false;

  const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const isAnswered = (idx) => {
    const a = answers[idx], q = questions[idx];
    if (q.type === 'mc') return a !== null;
    return String(a).trim() !== '';
  };

  const gradeQuestion = (q, a) => {
    if (q.type === 'mc') {
      return {
        ok: a === q.ans,
        shown: q.choices[q.ans],
        userShown: a === null ? 'Chưa chọn' : q.choices[a],
      };
    }
    const r = gradeText(q, a);
    const shown = Array.isArray(q.ans) ? q.ans[0] : q.ans;
    return {
      ok: r === true,
      shown: esc(shown),
      userShown: String(a).trim() === '' ? 'Chưa điền' : esc(a),
    };
  };

  function submitExam() {
    if (submitted) return;
    submitted = true;
    if (timer) { clearInterval(timer); timer = null; }
    const results = questions.map((q, i) => ({ q, ...gradeQuestion(q, answers[i]) }));
    const correct = results.filter((r) => r.ok).length;
    const score10 = Math.round((correct / N) * 100) / 10;

    store.set('solved', store.get('solved', 0) + correct);
    const hist = store.get('exams', []);
    hist.unshift({ title, score: score10, correct, total: N, sec: elapsed, at: new Date().toLocaleDateString('vi-VN') });
    store.set('exams', hist.slice(0, 20));
    logStudy('exam', title, `Đúng ${correct}/${N} câu · Thời gian ${fmtTime(elapsed)}`, `${fmScore(score10)}/10 đ`);

    const byTopic = new Map();
    results.forEach((r) => {
      const key = r.q.cid || r.q.topic || 'other';
      if (!byTopic.has(key)) byTopic.set(key, { cid: r.q.cid, topic: r.q.topic || 'Tổng hợp', ok: 0, total: 0 });
      const item = byTopic.get(key);
      item.total++;
      if (r.ok) item.ok++;
    });
    const weak = [...byTopic.values()].filter((x) => x.ok < x.total);

    host.innerHTML = `
      <div class="card result exam-res">
        <div class="big">${score10 >= 8 ? '🎉' : score10 >= 5 ? '👍' : '💪'}</div>
        <h2>${title}</h2>
        <div class="score-pill">${fmScore(score10)} / 10 điểm</div>
        <p>Đúng <b>${correct}/${N}</b> câu · Thời gian làm bài: <b>${fmtTime(elapsed)}</b></p>
        <div class="go">
          ${onRestart ? '<button class="btn" id="retest">Làm đề mới</button>' : ''}
          <button class="btn ghost" id="prn">🖨️ In bài & đáp án</button>
          <a class="btn ghost" href="${backHash}">${backLabel}</a>
        </div>
      </div>
      ${weak.length ? `<div class="card tip">
        <h3>🎯 Gợi ý ôn tập từ kết quả bài làm</h3>
        <p>${mode === 'diag' ? 'Các Unit em làm chưa đúng (nên vào xem lại Kiến thức & Phát âm trước):' : 'Các mảng kiến thức cần củng cố thêm:'}</p>
        <div class="weak-list">${weak.map((w) => `<div class="weak-row">
          <div><b>${w.topic}</b> <span class="muted">(${w.ok}/${w.total} câu đúng)</span></div>
          ${w.cid ? `<div class="weak-links"><a class="chip on" href="#cd-${w.cid}-kt">📖 Ôn Unit</a><a class="chip" href="#cd-${w.cid}-lt">✍️ Luyện cấp độ</a></div>` : ''}
        </div>`).join('')}</div>
      </div>` : `<div class="card ok-box"><h3>🌟 Tuyệt vời!</h3><p>Em đã trả lời đúng toàn bộ các chuyên đề trong đề này.</p></div>`}
      <div class="card">
        <h3>Chi tiết lời giải từng câu</h3>
        <div class="review-list">${results.map((r, i) => `
          <div class="rev ${r.ok ? 'ok' : 'no'}">
            <div class="rev-h"><span><b>Câu ${i + 1}</b> ${r.q.topic ? `· <small>${r.q.topic}</small>` : ''}</span><b>${r.ok ? '✔ Đúng' : '✘ Sai'}</b></div>
            <div class="rev-q">${r.q.q}</div>
            <div class="rev-a">Em chọn/nhập: <b>${r.userShown}</b> ${r.ok ? '' : `· Đáp án đúng: <b class="ok">${r.shown}</b>`}</div>
            <div class="sol">${r.q.sol}</div>
          </div>`).join('')}
        </div>
      </div>`;
    if (onRestart) host.querySelector('#retest').onclick = onRestart;
    host.querySelector('#prn').onclick = () => window.print();
  }

  function render() {
    if (submitted) return;
    const q = questions[cur];
    const doneCount = questions.filter((_, i) => isAnswered(i)).length;
    const inp = q.type === 'mc'
      ? `<div class="mc">${q.choices.map((t, j) => `<button class="opt${answers[cur] === j ? ' picked' : ''}" data-j="${j}">${'ABCD'[j]}. ${t}</button>`).join('')}</div>`
      : `<div class="ans"><input id="ea1" value="${esc(answers[cur])}" autocomplete="off" spellcheck="false" placeholder="Nhập đáp án tiếng Anh..."></div>`;

    host.innerHTML = `
      <div class="exam-wrap">
        <div class="card exam-main">
          <div class="exam-bar">
            <div><b>${title}</b><div class="muted">${subtitle || ''}</div></div>
            <div class="exam-meta">
              ${minutes > 0 ? `<span class="timer${secLeft <= 120 ? ' low' : ''}" id="tmr">⏱ ${fmtTime(secLeft)}</span>` : `<span class="timer" id="tmr">⏱ ${fmtTime(elapsed)}</span>`}
              <button class="chip" id="prnExam" title="In đề kiểm tra">🖨️ In đề</button>
            </div>
          </div>
          <div class="qhead">
            <span>Câu ${cur + 1}/${N}${q.topic ? ` · ${q.topic}` : ''}</span>
            <button class="chip${flags[cur] ? ' play' : ''}" id="flg">${flags[cur] ? '🚩 Đã đánh dấu' : '🏳️ Đánh dấu xem lại'}</button>
          </div>
          <div class="qtext">${q.q} ${q.speakText ? `<button type="button" class="spk-btn" id="qSpk" title="Nghe từ/câu">🔊 Nghe</button>` : ''}</div>
          ${q.hint ? `<p class="hint">💡 Gợi ý: ${q.hint}</p>` : ''}
          ${inp}
          <div class="exam-nav">
            <button class="btn ghost" id="prevQ" ${cur === 0 ? 'disabled' : ''}>‹ Câu trước</button>
            <button class="btn" id="nextQ" ${cur === N - 1 ? 'disabled' : ''}>Câu sau ›</button>
            <button class="btn alt" id="subBtn">${confirmSubmit ? `Bấm lần nữa để nộp (${doneCount}/${N} câu)` : 'Nộp bài & Chấm điểm'}</button>
          </div>
        </div>
        <aside class="card exam-side">
          <h3>Bảng câu hỏi (${doneCount}/${N})</h3>
          <div class="qgrid">${questions.map((_, i) => `<button class="qnum${i === cur ? ' cur' : ''}${isAnswered(i) ? ' ansd' : ''}${flags[i] ? ' flg' : ''}" data-i="${i}">${i + 1}</button>`).join('')}</div>
          <p class="muted" style="margin-top:10px">Xanh: đã trả lời · Cam: đánh dấu xem lại</p>
        </aside>
      </div>
      <div class="print-only">
        <h2>${title}</h2><p>${subtitle || ''} — Tổng: ${N} câu</p><hr>
        ${questions.map((qq, idx) => `<div class="pq"><b>Câu ${idx + 1}:</b> ${qq.q}${qq.type === 'mc' ? `<div class="pmc">${qq.choices.map((c, j) => `<span>${'ABCD'[j]}. ${c}</span>`).join('')}</div>` : ''}</div>`).join('')}
      </div>`;

    host.querySelector('#qSpk')?.addEventListener('click', () => speak(q.speakText));

    if (q.type === 'mc') {
      host.querySelectorAll('.opt').forEach((b) => {
        b.onclick = () => {
          answers[cur] = +b.dataset.j;
          confirmSubmit = false;
          render();
        };
      });
    } else {
      const a1 = host.querySelector('#ea1');
      a1.focus();
      a1.oninput = () => { answers[cur] = a1.value; };
      a1.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && cur < N - 1) { e.preventDefault(); cur++; confirmSubmit = false; render(); }
      });
    }

    host.querySelector('#flg').onclick = () => { flags[cur] = !flags[cur]; render(); };
    host.querySelector('#prevQ').onclick = () => { if (cur > 0) { cur--; confirmSubmit = false; render(); } };
    host.querySelector('#nextQ').onclick = () => { if (cur < N - 1) { cur++; confirmSubmit = false; render(); } };
    host.querySelector('#prnExam').onclick = () => window.print();
    host.querySelectorAll('.qnum').forEach((b) => {
      b.onclick = () => { cur = +b.dataset.i; confirmSubmit = false; render(); };
    });
    host.querySelector('#subBtn').onclick = () => {
      if (!confirmSubmit && doneCount < N) { confirmSubmit = true; render(); return; }
      submitExam();
    };
  }

  timer = setInterval(() => {
    elapsed++;
    if (minutes > 0) {
      secLeft--;
      if (secLeft <= 0) { submitExam(); return; }
    }
    const tmr = host.querySelector('#tmr');
    if (tmr) {
      tmr.textContent = `⏱ ${fmtTime(minutes > 0 ? secLeft : elapsed)}`;
      if (minutes > 0 && secLeft <= 120) tmr.classList.add('low');
    }
  }, 1000);

  render();
  return {
    dispose() { if (timer) { clearInterval(timer); timer = null; } },
  };
}