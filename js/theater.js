// 요정 극장: toons.js 목록으로 에피소드 목록과 한 화 뷰어를 그린다.
// 주소 #ep3 이면 3화를 보여 주고, 해시가 없으면 포스터와 목록만 보인다. 뒤로 가기로 목록에 돌아온다.
(function () {
  const toons = typeof YDDRASIL_TOONS !== 'undefined' ? YDDRASIL_TOONS : [];
  const apps = typeof YDDRASIL_APPS !== 'undefined' ? YDDRASIL_APPS : [];
  const fairy = (id) => apps.find((a) => a.id === id) || { id, name: id, ko: id, accent: '#A5F3FC' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const STEP = 12;
  // 영어판: 요정 이름은 영어 이름(name), 글자는 T(한국어, 영어)
  const EN = typeof YD_EN !== 'undefined' && YD_EN;
  const ROOT = typeof YD_ROOT !== 'undefined' ? YD_ROOT : '';
  const T = (ko, en) => (EN ? en : ko);
  const nameOf = (f) => (EN ? f.name : f.ko);
  const epNo = (n) => T(`제${n}화`, `Episode ${n}`);

  const hero = document.querySelector('[data-theater-hero]');
  const view = document.querySelector('[data-toon-view]');
  const listTitle = document.querySelector('[data-toon-list-title]');
  const grid = document.querySelector('[data-toon-grid]');
  const filters = document.querySelector('[data-toon-filters]');
  const sortBtn = document.querySelector('[data-toon-sort]');
  const more = document.querySelector('[data-toon-more]');
  const count = document.querySelector('[data-toon-count]');
  if (!grid || !toons.length) return;

  let who = 'all', newest = true, shown = STEP;
  // theater.html?who=<요정 id> 로 열면 그 요정이 나온 화만 골라 보여 준다 (앱 페이지의 링크)
  const askWho = new URLSearchParams(location.search).get('who');
  if (askWho && toons.some((t) => t.cast.includes(askWho))) who = askWho;
  const baseTitle = document.title;

  // 요정별 골라 보기: 만화에 나온 요정만, 많이 나온 순서로
  const tally = {};
  toons.forEach((t) => t.cast.forEach((id) => { tally[id] = (tally[id] || 0) + 1; }));
  const cast = Object.keys(tally).sort((a, b) => tally[b] - tally[a] || apps.findIndex((x) => x.id === a) - apps.findIndex((x) => x.id === b));
  filters.innerHTML = `<button type="button" data-who="all" aria-pressed="${who === 'all'}">${T('전체', 'All')}</button>` +
    cast.map((id) => { const f = fairy(id); return `<button type="button" data-who="${id}" aria-pressed="${who === id}" style="--accent:${f.accent}"><img src="${ROOT}assets/${id}.svg" alt="" width="22" height="22">${esc(nameOf(f))}</button>`; }).join('');
  filters.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    who = b.dataset.who; shown = STEP;
    filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderList();
  });
  sortBtn.addEventListener('click', () => { newest = !newest; shown = STEP; renderList(); });
  more.addEventListener('click', () => { shown += STEP; renderList(); });

  function current() { const m = location.hash.match(/^#ep(\d+)$/); return m ? toons[+m[1] - 1] || null : null; }

  // 목록 카드의 출연 요정: 넷이 넘으면 셋만 적고 "외 N"
  function castText(ids) {
    const names = ids.map((id) => esc(nameOf(fairy(id))));
    return names.length > 4 ? names.slice(0, 3).join(' · ') + T(` 외 ${names.length - 3}`, ` +${names.length - 3}`) : names.join(' · ');
  }

  function renderList() {
    const cur = current();
    let items = toons.filter((t) => who === 'all' || t.cast.includes(who));
    if (newest) items = items.slice().reverse();
    count.textContent = T(`${items.length}편`, `${items.length} episodes`);
    sortBtn.textContent = newest ? T('최신 화부터', 'Newest first') : T('1화부터', 'From episode 1');
    grid.innerHTML = items.slice(0, shown).map((t) =>
      `<a class="ep-card${cur === t ? ' is-current' : ''}" href="#ep${t.no}"${cur === t ? ' aria-current="page"' : ''}>` +
      `<img src="${t.img}-thumb.jpg" alt="" width="640" height="202" loading="lazy">` +
      `<span class="ep-no">${epNo(t.no)}${partsText(t)}</span><strong>${esc(t.title)}</strong>` +
      `<span class="ep-cast">${castText(t.cast)}</span></a>`).join('');
    more.hidden = items.length <= shown;
    more.textContent = T(`더 보기 (${items.length - shown}편 남음)`, `Show more (${items.length - shown} left)`);
  }

  // 장편: parts 가 있으면 그림이 ep<no>-<file>-1.jpg, -2.jpg … 로 나뉘고, lines 는 부마다 배열 하나.
  const partsText = (t) => (t.parts > 1 ? T(` · ${t.parts}부작`, ` · ${t.parts} parts`) : "");
  function strips(t) {
    const n = t.parts > 1 ? t.parts : 1;
    return Array.from({ length: n }, (_, i) => {
      const src = n > 1 ? `${t.img}-${i + 1}.jpg` : `${t.img}.jpg`;
      const part = n > 1 ? T(` ${i + 1}부`, `, part ${i + 1}`) : "";
      return (n > 1 ? `<p class="ep-part">${T(`${i + 1}부`, `Part ${i + 1}`)} <span>/ ${n}</span></p>` : "") +
        `<img class="ep-strip" src="${src}" alt="${T(`4컷 만화 「${esc(t.title)}」${part}. 대사는 아래 '대사 보기'에 있어요.`, `Four-panel comic “${esc(t.title)}”${part}. The art is in Korean; the English dialogue is under “Read the script” below.`)}" width="1080" height="1440"${i ? " loading=\"lazy\"" : ""}>`;
    }).join("");
  }
  function script(t) {
    const groups = t.parts > 1 ? t.lines : [t.lines];
    return groups.map((g, i) => (t.parts > 1 ? `<h3>${T(`${i + 1}부`, `Part ${i + 1}`)}</h3>` : "") + `<ol>${g.map((l) => `<li>${esc(l)}</li>`).join("")}</ol>`).join("");
  }

  function renderView() {
    const t = current();
    hero.hidden = !!t;
    view.hidden = !t;
    listTitle.textContent = t ? T('다른 화 보기', 'More episodes') : T('에피소드', 'Episodes');
    document.title = t ? T(`제${t.no}화 ${t.title} — 요정 극장`, `Episode ${t.no}: ${t.title} — Fairy Theater`) : baseTitle;
    if (!t) return;
    const prev = toons[t.no - 2], next = toons[t.no];
    const nav = (where) => `<nav class="ep-nav ep-nav-${where}" aria-label="${T('화 넘기기', 'Episode navigation')}">` +
      (prev ? `<a href="#ep${prev.no}">← ${epNo(prev.no)}</a>` : '<span></span>') +
      `<a href="theater.html">${T('목록', 'All episodes')}</a>` +
      (next ? `<a href="#ep${next.no}">${epNo(next.no)} →</a>` : `<span class="ep-last">${T('마지막 화예요', 'Latest episode')}</span>`) + '</nav>';
    view.innerHTML =
      `<header><p class="ep-no">${epNo(t.no)}${partsText(t)}</p><h1>${esc(t.title)}</h1><p class="ep-hook">${esc(t.hook)}</p>` +
      '<ul class="ep-fairies">' + t.cast.map((id) => { const f = fairy(id); return `<li><a href="${id}.html" style="--accent:${f.accent}"><img src="${ROOT}assets/${id}.svg" alt="" width="28" height="28">${esc(nameOf(f))}</a></li>`; }).join('') + '</ul></header>' +
      nav('top') +
      strips(t) +
      `<details class="ep-script"${EN ? ' open' : ''}><summary>${T('대사 보기', 'Read the script (English)')}</summary>${script(t)}</details>` +
      nav('bottom');
  }

  function route(scroll) {
    renderView(); renderList();
    if (scroll) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => route(true));
  // 키보드 ← → 로 화 넘기기 (뷰어가 열려 있을 때)
  document.addEventListener('keydown', (e) => {
    const t = current(); if (!t || e.altKey || e.ctrlKey || e.metaKey || /input|textarea/i.test(e.target.tagName)) return;
    const to = e.key === 'ArrowLeft' ? t.no - 1 : e.key === 'ArrowRight' ? t.no + 1 : 0;
    if (to >= 1 && to <= toons.length) location.hash = 'ep' + to;
  });
  route(false);
})();
