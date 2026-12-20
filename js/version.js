// 요정 버전 표시, 내려받기 링크, 홈의 "새 소식": 요정 릴리스 목록을 한 번만 읽어서 함께 쓴다.
// 먼저 이 사이트의 /api/versions (functions/api/versions.js: 서버가 GitHub을 대신 읽어 10분 저장)에서 모든 요정을 한 번에 받는다.
// 그게 안 되면(로컬 파일로 열었을 때 등) 예전처럼 GitHub API에 저장소마다 직접 묻는다 (시간당 60번 제한).
// 읽은 목록은 10분 동안 sessionStorage에 두어 페이지를 옮겨 다녀도 다시 묻지 않는다.
// 가져오기에 실패하면 HTML에 적힌 기본 값(버전, 링크, 소식 자리의 안내 문구)을 그대로 둔다.
(function () {
  const TTL = 10 * 60 * 1000;
  // github.io 에는 서버가 없어서 pages.dev 의 API를 부른다 (board.js 와 같음)
  const API = (location.hostname.endsWith('pages.dev') || location.hostname === 'localhost' || location.hostname === '127.0.0.1'
    ? '' : 'https://morph-house-github-io.pages.dev') + '/api/versions';
  const cache = new Map();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function saved(key) {
    try {
      const v = JSON.parse(sessionStorage.getItem(key));
      if (v && Date.now() - v.t < TTL) return v.data;
    } catch (e) { /* 저장된 값이 없거나 깨짐 */ }
    return undefined;
  }
  function save(key, data) {
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), data })); } catch (e) { /* 저장 공간 없음 */ }
  }

  // 모든 요정의 릴리스 목록 { repo: [...] | null }. 실패하면 null
  let all;
  function loadAll() {
    if (!all) {
      all = (async () => {
        const hit = saved('yd-versions');
        if (hit) return hit;
        try {
          const res = await fetch(API);
          if (!res.ok) throw new Error(String(res.status));
          const data = (await res.json()).releases;
          save('yd-versions', data);
          return data;
        } catch (e) {
          return null;
        }
      })();
    }
    return all;
  }

  async function load(repo) {
    const data = await loadAll();
    const list = data && data[repo];
    return Array.isArray(list) ? list : loadDirect(repo);
  }

  // API에 없거나 못 읽은 저장소만 GitHub에 직접 묻는다
  async function loadDirect(repo) {
    const key = 'yd-releases:' + repo;
    const hit = saved(key);
    if (hit) return hit;
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=5`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) throw new Error(String(res.status));
      const list = (await res.json()).filter((r) => !r.draft).map((r) => ({
        tag: r.tag_name || '',
        url: r.html_url,
        date: r.published_at || r.created_at,
        pre: r.prerelease,
        body: (r.body || '').slice(0, 800),
        apk: ((r.assets || []).find((a) => a.name.endsWith('.apk')) || {}).browser_download_url || null
      }));
      save(key, list);
      return list;
    } catch (e) {
      return null;
    }
  }

  // 최근 릴리스 목록 (새것부터). 실패하면 null
  function releases(repo) {
    if (!cache.has(repo)) cache.set(repo, load(repo));
    return cache.get(repo);
  }
  // 정식 최신 릴리스 (미리보기 릴리스는 건너뜀)
  const latest = (repo) => releases(repo).then((list) => (list && list.find((r) => !r.pre)) || null);

  // 버전 표시: data-release="owner/repo", 선택 속성 data-prefix="v"
  document.querySelectorAll('[data-release]').forEach((el) => {
    latest(el.dataset.release).then((r) => {
      const version = r && r.tag.replace(/^v/, '');
      if (version) el.textContent = (el.dataset.prefix || '') + version;
    });
  });

  // 내려받기 링크: data-apk="owner/repo" 이면 최신 릴리스의 APK 파일 주소로 바꾼다
  document.querySelectorAll('[data-apk]').forEach((el) => {
    latest(el.dataset.apk).then((r) => {
      if (!r || !r.apk) return;
      el.href = r.apk;
      // 아직 릴리스가 없던 요정: "곧 공개해요" 버튼을 내려받기 버튼으로 켠다
      if (el.dataset.readyText) el.textContent = el.dataset.readyText;
      el.removeAttribute('aria-disabled');
    });
  });

  // 릴리즈 노트 링크: data-release-page="owner/repo" 이면 최신 릴리스 페이지로 이어 주고 보이게 한다
  document.querySelectorAll('[data-release-page]').forEach((el) => {
    latest(el.dataset.releasePage).then((r) => {
      if (!r) return;
      el.href = r.url;
      el.hidden = false;
    });
  });

  // 홈의 "새 소식": 모든 요정의 최근 릴리스를 날짜순으로 (요정마다 최대 2개, 모두 6개)
  const news = document.querySelector('[data-news]');
  if (news && typeof YDDRASIL_APPS !== 'undefined') {
    Promise.all(YDDRASIL_APPS.map((app) => releases(app.repo).then((list) =>
      (list || []).slice(0, 2).map((r, i) => ({ app, r, first: i === list.length - 1 && list.length < 5 })))))
      .then((groups) => {
        const items = groups.flat().sort((a, b) => new Date(b.r.date) - new Date(a.r.date)).slice(0, 6);
        if (!items.length) return;
        news.innerHTML = items.map(({ app, r, first }) =>
          `<a class="news-item" href="${esc(r.url)}" target="_blank" rel="noopener" style="--accent:${app.accent}">` +
          `<img src="${YD_ROOT}assets/${app.id}.svg" alt="" width="48" height="48">` +
          `<span class="news-body"><span class="news-meta"><time datetime="${esc(r.date)}">${dateText(r.date)}</time>` +
          `${first ? `<em>${YD_T('첫 공개', 'First release')}</em>` : ''}${r.pre ? `<em>${YD_T('미리보기', 'Preview')}</em>` : ''}</span>` +
          `<strong>${esc(app.name)} ${esc(app.prefix + r.tag.replace(/^v/, ''))}</strong>` +
          // 릴리스 노트는 한국어라 영어판에서는 요약을 싣지 않는다
          (YD_EN ? '' : `<span class="news-summary">${esc(summary(r.body))}</span>`) + `</span></a>`).join('');
      });
  }

  function dateText(iso) {
    const d = new Date(iso);
    if (YD_EN) return d.toLocaleDateString("en-US", d.getFullYear() === new Date().getFullYear() ? { month: "short", day: "numeric" } : { year: "numeric", month: "short", day: "numeric" });
    const md = `${d.getMonth() + 1}월 ${d.getDate()}일`;
    return d.getFullYear() === new Date().getFullYear() ? md : `${d.getFullYear()}년 ${md}`;
  }

  // 릴리스 노트(마크다운)에서 제목이 아닌 첫 줄을 한 줄 요약으로 쓴다
  function summary(body) {
    for (const raw of body.split('\n')) {
      let s = raw.trim();
      if (!s || /^(#|\||```|>|<!--|---)/.test(s)) continue;
      s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/^([-*+]|\d+\.)\s+/, '')
        .replace(/\*\*|__|`/g, '')
        .trim();
      if (s) return s.length > 80 ? s.slice(0, 78) + '…' : s;
    }
    return '';
  }
})();
