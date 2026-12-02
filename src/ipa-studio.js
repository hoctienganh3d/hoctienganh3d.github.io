// Phòng Nghe – Phát âm 44 âm IPA, Flashcard 3D lật thẻ, Nghe chép chính tả & Quy tắc thi vào 10
import { GRADES, ALL } from './content.js';
import { speak, getAccent, setAccent, getRate, setRate } from './speech.js';
import { getVocabKnown, toggleVocabKnown } from './auth.js';
import { esc, normEn } from './util.js';

export const IPA_DATA = {
  vowels: [
    ['/iː/', 'see /siː/', 'Cười nhẹ, kéo dài âm "i"', 'see'],
    ['/ɪ/', 'sit /sɪt/', 'Ngắn, thả lỏng môi', 'sit'],
    ['/ʊ/', 'book /bʊk/', 'Tròn môi nhẹ, ngắn', 'book'],
    ['/uː/', 'moon /muːn/', 'Chu môi tròn, kéo dài "u"', 'moon'],
    ['/e/', 'bed /bed/', 'Mở vừa như "e" tiếng Việt', 'bed'],
    ['/ə/', 'teacher /ˈtiːtʃə/', 'Âm ơ ngắn, thả lỏng hoàn toàn', 'teacher'],
    ['/ɜː/', 'bird /bɜːd/', 'Âm ơ dài, hơi cong đầu lưỡi', 'bird'],
    ['/ɔː/', 'door /dɔː/', 'Tròn môi sâu, kéo dài "o"', 'door'],
    ['/æ/', 'cat /kæt/', 'Mở rộng hàm xuống dưới (a-e)', 'cat'],
    ['/ʌ/', 'cup /kʌp/', 'Ngắn, dứt khoát từ giữa cổ', 'cup'],
    ['/ɑː/', 'car /kɑː/', 'Mở rộng miệng, kéo dài "a"', 'car'],
    ['/ɒ/', 'hot /hɒt/', 'Tròn môi ngắn, dứt khoát', 'hot'],
  ],
  diphthongs: [
    ['/ɪə/', 'near /nɪə/', 'Từ /ɪ/ lướt nhẹ về /ə/', 'near'],
    ['/eɪ/', 'say /seɪ/', 'Từ /e/ lướt lên /ɪ/', 'say'],
    ['/ʊə/', 'tour /tʊə/', 'Từ /ʊ/ lướt về /ə/', 'tour'],
    ['/ɔɪ/', 'boy /bɔɪ/', 'Từ /ɔ/ lướt lên /ɪ/', 'boy'],
    ['/əʊ/', 'go /ɡəʊ/', 'Từ /ə/ khép tròn sang /ʊ/', 'go'],
    ['/eə/', 'hair /heə/', 'Từ /e/ lướt nhẹ về /ə/', 'hair'],
    ['/aɪ/', 'my /maɪ/', 'Từ /a/ lướt nhanh lên /ɪ/', 'my'],
    ['/aʊ/', 'now /naʊ/', 'Từ /a/ khép môi sang /ʊ/', 'now'],
  ],
  consonants: [
    ['/p/', 'pen /pen/', 'Bật hơi mạnh (vô thanh)', 'pen'],
    ['/b/', 'book /bʊk/', 'Rung dây thanh (hữu thanh)', 'book'],
    ['/t/', 'tea /tiː/', 'Đầu lưỡi chạm lợi trên, bật hơi', 'tea'],
    ['/d/', 'day /deɪ/', 'Như /t/ nhưng rung cổ họng', 'day'],
    ['/tʃ/', 'chair /tʃeə/', 'Bật mạnh "ch" tròn môi', 'chair'],
    ['/dʒ/', 'jam /dʒæm/', 'Rung cổ, tròn môi (j/g)', 'jam'],
    ['/k/', 'cat /kæt/', 'Cuống lưỡi bật hơi', 'cat'],
    ['/ɡ/', 'go /ɡəʊ/', 'Cuống lưỡi rung dây thanh', 'go'],
    ['/f/', 'fish /fɪʃ/', 'Răng trên chạm môi dưới, thổi hơi', 'fish'],
    ['/v/', 'very /ˈveri/', 'Răng trên chạm môi dưới, rung cổ', 'very'],
    ['/θ/', 'think /θɪŋk/', 'Đặt lưỡi giữa 2 hàm răng, thổi hơi', 'think'],
    ['/ð/', 'this /ðɪs/', 'Đặt lưỡi giữa 2 hàm răng, rung cổ', 'this'],
    ['/s/', 'sun /sʌn/', 'Xì hơi nhẹ đầu lưỡi', 'sun'],
    ['/z/', 'zoo /zuː/', 'Rung cổ như tiếng ong kêu', 'zoo'],
    ['/ʃ/', 'she /ʃiː/', 'Chu môi đẩy hơi (sh)', 'she'],
    ['/ʒ/', 'vision /ˈvɪʒn/', 'Chu môi, rung dây thanh', 'vision'],
    ['/m/', 'man /mæn/', 'Mím hai môi, đẩy hơi qua mũi', 'man'],
    ['/n/', 'now /naʊ/', 'Lưỡi chạm lợi, hơi qua mũi', 'now'],
    ['/ŋ/', 'sing /sɪŋ/', 'Cuống lưỡi nâng, hơi qua mũi', 'sing'],
    ['/h/', 'hot /hɒt/', 'Thở hơi nhẹ từ cổ họng', 'hot'],
    ['/l/', 'live /lɪv/', 'Đầu lưỡi chạm lợi trên', 'live'],
    ['/r/', 'red /red/', 'Cong nhẹ đầu lưỡi không chạm vòm', 'red'],
    ['/w/', 'we /wiː/', 'Chu tròn môi rồi mở nhanh', 'we'],
    ['/j/', 'yes /jes/', 'Nâng giữa lưỡi giống bắt đầu "i"', 'yes'],
  ],
};

export function mountIpaStudio(host, initTab = 'ipa') {
  let tab = initTab; // 'ipa' | 'flash' | 'dict' | 'rules'
  let selGrade = 8;
  let selUnitId = '8-1';
  let cardIdx = 0;
  let flipped = false;
  let dictIdx = 0;
  let activeSound = IPA_DATA.vowels[0];

  const getDeck = () => {
    const u = ALL.find((x) => x.id === selUnitId) || GRADES.find((g) => g.g === selGrade)?.list[0] || ALL[0];
    return u.vocab || [];
  };

  const getDictSentences = () => {
    const units = GRADES.find((g) => g.g === selGrade)?.list || UNITS_FALLBACK;
    return units.flatMap((u) => u.vocab.slice(0, 2).map((v) => ({ unit: `Unit ${u.n}: ${u.t}`, en: v[4], word: v[0], vi: v[3] })));
  };

  const render = () => {
    const accent = getAccent();
    const rate = getRate();
    const deck = getDeck();
    if (cardIdx >= deck.length) cardIdx = 0;
    const card = deck[cardIdx] || ['English', '/ˈɪŋɡlɪʃ/', 'n', 'tiếng Anh', 'I love learning English.'];
    const knownMap = getVocabKnown();
    const isKnown = !!knownMap[card[0]];

    const dicts = getDictSentences();
    if (dictIdx >= dicts.length) dictIdx = 0;
    const dictItem = dicts[dictIdx];

    const voiceBar = `
      <div class="voice-bar">
        <span>🎙️ Giọng đọc mẫu:</span>
        <button class="chip${accent === 'en-US' ? ' on' : ''}" id="accUS">🇺🇸 Anh-Mỹ (en-US)</button>
        <button class="chip${accent === 'en-GB' ? ' on' : ''}" id="accGB">🇬🇧 Anh-Anh (en-GB)</button>
        <span style="margin-left:8px">Tốc độ:</span>
        <button class="chip${rate <= 0.78 ? ' on' : ''}" id="spdSlow">🐢 Chậm (0.75x)</button>
        <button class="chip${rate > 0.78 ? ' on' : ''}" id="spdNorm">⚡ Chuẩn (0.92x)</button>
      </div>`;

    let body = '';
    if (tab === 'ipa') {
      const renderGroup = (title, color, arr) => `
        <div class="card">
          <h3 style="color:${color}">${title}</h3>
          <div class="ipa-grid">
            ${arr.map((it) => `<button class="ipa-tile${activeSound[0] === it[0] ? ' on' : ''}" data-sym="${esc(it[0])}" data-say="${esc(it[3])}">
              <b>${it[0]}</b><small>${esc(it[1].split(' ')[0])}</small>
            </button>`).join('')}
          </div>
        </div>`;
      body = `
        <div class="card banner-cta">
          <div>
            <div class="tag" style="--c:#4f8cff">Đang chọn âm: <b style="font-size:16px">${activeSound[0]}</b></div>
            <h2 style="margin:6px 0 4px">${esc(activeSound[1])}</h2>
            <p class="muted" style="margin:0">Khẩu hình: <b>${esc(activeSound[2])}</b></p>
          </div>
          <button class="btn" id="playActiveIpa">🔊 Nghe từ mẫu "${esc(activeSound[3])}"</button>
        </div>
        ${renderGroup('12 Nguyên âm đơn (Monophthongs)', '#4f8cff', IPA_DATA.vowels)}
        ${renderGroup('8 Nguyên âm đôi (Diphthongs)', '#2bb673', IPA_DATA.diphthongs)}
        ${renderGroup('24 Phụ âm (Consonants)', '#9b6cff', IPA_DATA.consonants)}
      `;
    } else if (tab === 'flash') {
      const gradeUnits = GRADES.find((g) => g.g === selGrade)?.list || [];
      body = `
        <div class="card">
          <div class="tabs-g" style="margin-bottom:8px">
            ${[6, 7, 8, 9].map((g) => `<button class="${selGrade === g ? ' on' : ''}" data-fg="${g}">Lớp ${g}</button>`).join('')}
          </div>
          <label class="sel"><span>Chọn Unit để ôn Flashcard 3D (${deck.length} từ cốt lõi):</span>
            <select id="fcUnitSel">
              ${gradeUnits.map((u) => `<option value="${u.id}" ${u.id === selUnitId ? 'selected' : ''}>Unit ${u.n}. ${esc(u.t)}</option>`).join('')}
            </select>
          </label>
          <div class="fc-stage">
            <div class="fc-card${flipped ? ' flipped' : ''}" id="fcCard" title="Bấm vào thẻ để lật xem nghĩa">
              <div class="fc-face fc-front">
                <div class="muted">Thẻ ${cardIdx + 1}/${deck.length} · Bấm để lật ↻</div>
                <div class="fc-word">${esc(card[0])}</div>
                <div class="ipa" style="font-size:18px">${esc(card[1])} <i>(${esc(card[2])})</i></div>
                <button type="button" class="btn" id="fcSayWord" style="margin-top:14px">🔊 Nghe phát âm</button>
              </div>
              <div class="fc-face fc-back">
                <div class="muted">${esc(card[0])} ${esc(card[1])}</div>
                <div class="fc-mean">${esc(card[3])}</div>
                <p style="margin:6px 0;font-style:italic">"${esc(card[4])}"</p>
                <button type="button" class="chip on" id="fcSayEx">🔊 Nghe câu ví dụ</button>
              </div>
            </div>
          </div>
          <div class="center" style="margin-top:14px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
            <button class="btn ghost" id="fcPrev">‹ Từ trước</button>
            <button class="btn" id="fcFlip">🔄 Lật thẻ</button>
            <button class="btn${isKnown ? ' alt' : ' ghost'}" id="fcKnown">${isKnown ? '✔ Đã thuộc (Bấm để bỏ)' : '☆ Đánh dấu đã thuộc'}</button>
            <button class="btn" id="fcNext">Từ sau ›</button>
          </div>
        </div>
      `;
    } else if (tab === 'dict') {
      body = `
        <div class="card">
          <div class="tabs-g" style="margin-bottom:10px">
            ${[6, 7, 8, 9].map((g) => `<button class="${selGrade === g ? ' on' : ''}" data-dg="${g}">Lớp ${g}</button>`).join('')}
          </div>
          <div class="qhead">
            <span class="tag" style="--c:#ff8c42">${esc(dictItem.unit)} · Câu ${dictIdx + 1}/${dicts.length}</span>
            <span class="muted">Từ khóa gợi ý: <b>${esc(dictItem.word)}</b> (${esc(dictItem.vi)})</span>
          </div>
          <div style="margin:14px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <button class="btn big" id="dictPlay">🔊 Nghe câu đọc</button>
            <button class="btn ghost" id="dictPlaySlow">🐢 Nghe chậm</button>
            <button class="chip" id="dictPeek">👁️ Xem đáp án</button>
          </div>
          <div class="ans">
            <input id="dictInp" placeholder="Nghe kỹ và gõ lại câu tiếng Anh..." autocomplete="off" spellcheck="false">
            <button class="btn alt" id="dictChk">Kiểm tra</button>
          </div>
          <div id="dictFb" style="margin-top:10px"></div>
          <div class="pn" style="margin-top:14px">
            <button class="btn ghost" id="dictPrev">‹ Câu trước</button>
            <button class="btn" id="dictNext">Câu tiếp theo ›</button>
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="grid2">
          <div class="card">
            <h3>1. Quy tắc phát âm đuôi -ED</h3>
            <table class="tb wide">
              <tr><th>Cách đọc</th><th>Khi âm cuối trước -ed là</th><th>Ví dụ chuẩn</th></tr>
              <tr><td><b>/ɪd/</b></td><td>/t/, /d/ (mẹo: <b>T</b>ôi <b>Đ</b>i)</td><td>wanted, needed, donated</td></tr>
              <tr><td><b>/t/</b></td><td>/p, k, f, s, ʃ, tʃ/ (vô thanh)</td><td>helped, cooked, washed, watched</td></tr>
              <tr><td><b>/d/</b></td><td>Các âm hữu thanh & nguyên âm</td><td>played, cleaned, volunteered</td></tr>
            </table>
          </div>
          <div class="card">
            <h3>2. Quy tắc phát âm đuôi -S / -ES</h3>
            <table class="tb wide">
              <tr><th>Cách đọc</th><th>Khi âm cuối trước -s/-es là</th><th>Ví dụ chuẩn</th></tr>
              <tr><td><b>/ɪz/</b></td><td>/s, z, ʃ, tʃ, dʒ, ʒ/ (chữ s, ss, ch, sh, x, ge)</td><td>watches, boxes, languages, washes</td></tr>
              <tr><td><b>/s/</b></td><td>/p, k, t, f, θ/ (<b>P</b>hở <b>K</b>hông <b>T</b>hịt)</td><td>stops, books, cats, laughs, months</td></tr>
              <tr><td><b>/z/</b></td><td>Các âm còn lại (hữu thanh & nguyên âm)</td><td>plays, rooms, beds, goes</td></tr>
            </table>
          </div>
          <div class="card" style="grid-column:1/-1">
            <h3>3. Quy tắc đánh Trọng âm (Word Stress) hay thi vào lớp 10</h3>
            <ul class="th">
              <li><b>Từ 2 âm tiết:</b> Phần lớn Danh từ & Tính từ nhấn <b>âm 1</b> (<i>ˈtable, ˈhappy, ˈfamous</i>); phần lớn Động từ nhấn <b>âm 2</b> (<i>preˈfer, deˈcide, colˈlect</i>).</li>
              <li><b>Nhấn ngay âm tiết TRƯỚC đuôi:</b> Các đuôi <code>-ion</code> (<i>traˈdition</i>), <code>-ic</code> (<i>fanˈtastic</i>), <code>-ity</code> (<i>aˈbility</i>), <code>-ical</code> (<i>ˈmusical</i>), <code>-ious</code> (<i>deˈlicious</i>).</li>
              <li><b>Nhấn CHÍNH trên âm cuối:</b> Các đuôi <code>-ee</code> (<i>traiˈnee</i>), <code>-ese</code> (<i>Vietnamˈese</i>), <code>-eer</code> (<i>engiˈneer</i>), <code>-oo</code> (<i>kangaˈroo</i>), <code>-ique</code> (<i>uˈnique</i>).</li>
            </ul>
          </div>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="tabs">
        <a href="#ipa" class="${tab === 'ipa' ? 'on' : ''}" data-t="ipa">🔤 44 âm IPA</a>
        <a href="#flashcard" class="${tab === 'flash' ? 'on' : ''}" data-t="flash">🃏 Flashcard 3D (${deck.length} từ)</a>
        <a href="#dictation" class="${tab === 'dict' ? 'on' : ''}" data-t="dict">🎧 Nghe & Chép câu</a>
        <a href="#ipa-rules" class="${tab === 'rules' ? 'on' : ''}" data-t="rules">📌 Mẹo -ed / -s / Trọng âm</a>
      </div>
      ${voiceBar}
      ${body}
    `;

    host.querySelectorAll('.tabs a[data-t]').forEach((a) => {
      a.onclick = (e) => { e.preventDefault(); tab = a.dataset.t; render(); };
    });
    host.querySelector('#accUS').onclick = () => { setAccent('en-US'); render(); };
    host.querySelector('#accGB').onclick = () => { setAccent('en-GB'); render(); };
    host.querySelector('#spdSlow').onclick = () => { setRate(0.75); render(); };
    host.querySelector('#spdNorm').onclick = () => { setRate(0.92); render(); };

    if (tab === 'ipa') {
      const allSounds = [...IPA_DATA.vowels, ...IPA_DATA.diphthongs, ...IPA_DATA.consonants];
      host.querySelectorAll('.ipa-tile').forEach((b) => {
        b.onclick = () => {
          const found = allSounds.find((x) => x[0] === b.dataset.sym);
          if (found) activeSound = found;
          speak(b.dataset.say);
          render();
        };
      });
      host.querySelector('#playActiveIpa').onclick = () => speak(activeSound[3]);
    } else if (tab === 'flash') {
      host.querySelectorAll('[data-fg]').forEach((b) => {
        b.onclick = () => {
          selGrade = +b.dataset.fg;
          selUnitId = `${selGrade}-1`;
          cardIdx = 0; flipped = false;
          render();
        };
      });
      host.querySelector('#fcUnitSel').onchange = (e) => {
        selUnitId = e.target.value;
        cardIdx = 0; flipped = false;
        render();
      };
      host.querySelector('#fcCard').onclick = (e) => {
        if (e.target.closest('button')) return;
        flipped = !flipped;
        render();
      };
      host.querySelector('#fcFlip').onclick = () => { flipped = !flipped; render(); };
      host.querySelector('#fcPrev').onclick = () => { cardIdx = (cardIdx - 1 + deck.length) % deck.length; flipped = false; render(); };
      host.querySelector('#fcNext').onclick = () => { cardIdx = (cardIdx + 1) % deck.length; flipped = false; render(); };
      host.querySelector('#fcSayWord').onclick = () => speak(card[0]);
      host.querySelector('#fcSayEx').onclick = () => speak(card[4]);
      host.querySelector('#fcKnown').onclick = () => { toggleVocabKnown(card[0]); render(); };
    } else if (tab === 'dict') {
      host.querySelectorAll('[data-dg]').forEach((b) => {
        b.onclick = () => { selGrade = +b.dataset.dg; dictIdx = 0; render(); };
      });
      const fb = host.querySelector('#dictFb');
      const inp = host.querySelector('#dictInp');
      host.querySelector('#dictPlay').onclick = () => speak(dictItem.en);
      host.querySelector('#dictPlaySlow').onclick = () => speak(dictItem.en, { rate: 0.7 });
      host.querySelector('#dictPeek').onclick = () => {
        fb.innerHTML = `<div class="sol"><b>Câu chuẩn:</b> ${esc(dictItem.en)}</div>`;
      };
      const chk = () => {
        const val = inp.value;
        if (!val.trim()) { fb.innerHTML = '<p class="warn">Hãy nghe và gõ câu tiếng Anh trước.</p>'; return; }
        const ok = normEn(val) === normEn(dictItem.en);
        fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✔ Chuẩn xác 100%!' : '✘ Chưa khớp hoàn toàn.'}</b><div class="sol">Đáp án chuẩn: <b>${esc(dictItem.en)}</b></div></div>`;
      };
      host.querySelector('#dictChk').onclick = chk;
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); chk(); } });
      host.querySelector('#dictPrev').onclick = () => { dictIdx = (dictIdx - 1 + dicts.length) % dicts.length; render(); };
      host.querySelector('#dictNext').onclick = () => { dictIdx = (dictIdx + 1) % dicts.length; render(); };
    }
  };

  render();
}

const UNITS_FALLBACK = [];