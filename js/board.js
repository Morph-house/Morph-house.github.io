// 요정 우체통: functions/api/board 의 API 로 글을 읽고 쓴다.
// 주소 ?app=<요정 id>&q=<검색어>&page=<쪽> 로 그 목록이 열린다. ?admin 으로 열면 관리자 열쇠를 묻고, 관리자는 &todo=1 로 답장 안 한 글만 본다.
// GitHub Pages(github.io)에는 서버 코드가 없으므로 Cloudflare Pages 주소의 API 를 부른다.
(function () {
  const API = (location.hostname.endsWith("pages.dev") || location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "" : "https://morph-house-github-io.pages.dev") + "/api/board/posts";
  const KIND = { idea: "바라는 점", bug: "고장 났어요", question: "궁금해요", thanks: "고마워요" };
  const SITE = { id: "site", name: "Yddrasil 사이트·기타", accent: "#9AA6CF" };
  const apps = [...(typeof YDDRASIL_APPS !== "undefined" ? YDDRASIL_APPS : []), SITE];
  const byId = Object.fromEntries(apps.map((a) => [a.id, a]));

  const $ = (s) => document.querySelector(s);
  const form = $("[data-form]"), list = $("[data-list]"), pager = $("[data-pager]");
  const listStatus = $("[data-list-status]"), formStatus = $("[data-form-status]");
  const search = $("[data-search]"), todo = $("[data-todo]");
  const params = new URLSearchParams(location.search);
  const isAdminUrl = params.has("admin");

  // 지금 보는 목록: 요정, 검색어, 페이지, 답장 안 한 글만(관리자). 주소에 남겨 뒤로 가기와 링크 공유가 되게 한다
  const state = readState(params);
  function readState(p) {
    return { app: byId[p.get("app")] ? p.get("app") : "", q: (p.get("q") || "").slice(0, 50),
      page: Math.max(1, parseInt(p.get("page"), 10) || 1), todo: p.get("todo") === "1" };
  }
  function query(st, forApi) {
    const q = new URLSearchParams();
    if (st.app) q.set("app", st.app);
    if (st.q) q.set("q", st.q);
    if (st.page > 1) q.set("page", st.page);
    if (st.todo) q.set("todo", "1");
    if (!forApi && isAdminUrl) q.set("admin", "");
    return q.toString().replace(/admin=(&|$)/, "admin$1");
  }
  function go(change, push = true) {
    Object.assign(state, change);
    const url = location.pathname + (query(state) ? "?" + query(state) : "");
    if (push) history.pushState(null, "", url); else history.replaceState(null, "", url);
    load();
  }
  addEventListener("popstate", () => { Object.assign(state, readState(new URLSearchParams(location.search))); syncInputs(); load(); });

  // ---- 관리자 ----
  const KEY = "yddrasil-board-admin";
  if (isAdminUrl && !sessionStorage.getItem(KEY)) {
    const k = prompt("관리자 열쇠");
    if (k) sessionStorage.setItem(KEY, k.trim());
  }
  const adminKey = () => sessionStorage.getItem(KEY) || "";
  $("[data-admin-off]").addEventListener("click", () => { sessionStorage.removeItem(KEY); location.search = state.app ? "?app=" + state.app : ""; });

  async function call(path, method = "GET", data) {
    const headers = {};
    if (data) headers["content-type"] = "application/json";
    if (adminKey()) headers.authorization = "Bearer " + adminKey();
    const res = await fetch(API + path, { method, headers, body: data ? JSON.stringify(data) : undefined });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || "잠시 문제가 생겼어요. 나중에 다시 해 주세요.");
    return out;
  }

  // ---- 요정 고르기 ----
  const select = $("[data-app-select]");
  select.innerHTML = `<option value="">요정을 골라 주세요</option>` +
    apps.map((a) => `<option value="${a.id}">${esc(a.name)}${a.ko ? " · " + esc(a.ko) : ""}</option>`).join("");
  select.value = state.app;
  if (state.app) $("[data-write]").open = params.has("write");

  const filter = $("[data-filter]");
  filter.innerHTML = [`<a href="board.html" data-app="">모두</a>`,
    ...apps.map((a) => `<a href="?app=${a.id}" data-app="${a.id}" style="--accent:${a.accent}">${esc(a.ko || a.name)}</a>`)].join("");
  filter.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-app]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.app) select.value = a.dataset.app;
    go({ app: a.dataset.app, page: 1 });
  });

  // ---- 검색, 답장 안 한 글만 ----
  function syncInputs() { search.q.value = state.q; todo.checked = state.todo; }
  syncInputs();
  search.addEventListener("submit", (e) => { e.preventDefault(); go({ q: search.q.value.trim().slice(0, 50), page: 1 }); });
  search.addEventListener("reset", () => setTimeout(() => go({ q: "", page: 1 })));
  todo.addEventListener("change", () => go({ todo: todo.checked, page: 1 }));

  // ---- 목록 ----
  let loading = 0;
  async function load() {
    const ticket = ++loading;
    filter.querySelectorAll("a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.app === state.app));
    search.querySelector("[type=reset]").hidden = !state.q;
    listStatus.textContent = "편지를 가져오는 중…";
    try {
      const out = await call("?" + query(state, true));
      if (ticket !== loading) return; // 더 늦게 누른 쪽만 그린다
      $("[data-admin-bar]").hidden = !out.admin;
      $("[data-admin-only]").hidden = !out.admin;
      if (adminKey() && !out.admin) { sessionStorage.removeItem(KEY); alert("관리자 열쇠가 맞지 않아요."); }
      list.innerHTML = "";
      out.posts.forEach((p) => list.append(item(p, out.admin)));
      if (out.page !== state.page) { state.page = out.page; history.replaceState(null, "", location.pathname + (query(state) ? "?" + query(state) : "")); }
      drawPager(out.page, out.pages);
      listStatus.textContent = out.posts.length
        ? (state.q || state.todo ? `${out.total}통을 찾았어요.` : "")
        : (state.q ? "찾는 편지가 없어요." : state.todo ? "답장을 기다리는 편지가 없어요." : "아직 편지가 없어요. 첫 편지를 남겨 주세요!");
    } catch (e) {
      if (ticket === loading) listStatus.textContent = e.message;
    }
  }

  // 페이지 번호: 처음·이전·(지금 쪽 앞뒤 2쪽, 맨 앞·맨 뒤는 늘)·다음·끝
  function drawPager(page, pages) {
    pager.hidden = pages <= 1;
    if (pages <= 1) { pager.innerHTML = ""; return; }
    const nums = new Set([1, pages]);
    for (let i = page - 2; i <= page + 2; i++) if (i >= 1 && i <= pages) nums.add(i);
    const sorted = [...nums].sort((x, y) => x - y);
    const btn = (n, label, aria, off) => off ? `<span class="board-page is-off" aria-hidden="true">${label}</span>`
      : `<button type="button" class="board-page" data-page="${n}" aria-label="${aria}"${n === page ? ` aria-current="page"` : ""}>${label}</button>`;
    let html = btn(page - 1, "‹", "이전 쪽", page === 1);
    sorted.forEach((n, i) => {
      if (i && n - sorted[i - 1] > 1) html += `<span class="board-gap" aria-hidden="true">…</span>`;
      html += btn(n, n, n + "쪽", false);
    });
    html += btn(page + 1, "›", "다음 쪽", page === pages);
    pager.innerHTML = html;
  }
  pager.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-page]");
    if (!b || Number(b.dataset.page) === state.page) return;
    go({ page: Number(b.dataset.page) });
    $("[data-filter]").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function item(p, admin) {
    const a = byId[p.app] || { name: p.app, accent: "#9AA6CF" };
    const li = document.createElement("li");
    li.className = "board-item" + (p.hidden ? " is-hidden" : "");
    li.style.setProperty("--accent", a.accent);
    li.dataset.id = p.id;
    const icon = a.id && a.id !== "site" ? `<img src="assets/${a.id}.svg" alt="" width="28" height="28">` : `<img src="assets/logo.svg" alt="" width="28" height="28">`;
    const locked = p.secret && p.title === undefined;
    li.innerHTML = `
      <div class="board-meta">${icon}<span class="board-app">${esc(a.ko || a.name)}</span>
        <span class="board-kind kind-${esc(p.kind)}">${esc(KIND[p.kind] || "")}</span>
        ${p.secret ? `<span class="board-lock" title="비밀글">🔒 비밀글</span>` : ""}
        ${p.hidden ? `<span class="board-lock">숨김</span>` : ""}
        ${p.replied ? `<span class="board-replied">답장 왔어요</span>` : ""}</div>
      <h3>${locked ? "비밀 편지예요" : esc(p.title)}</h3>
      ${locked ? "" : `<p class="board-body">${esc(p.body)}</p>`}
      ${!locked && p.reply ? `<div class="board-reply"><b>Yddrasil 답장</b><p>${esc(p.reply)}</p><time>${date(p.replyAt)}</time></div>` : ""}
      <div class="board-foot"><span>${esc(p.nick)} · <time>${date(p.created)}</time></span>
        <span class="board-tools">
          ${locked ? `<button type="button" class="link" data-act="open">비밀번호로 열기</button>` : ""}
          ${admin ? `<button type="button" class="link" data-act="reply">${p.reply ? "답장 고치기" : "답장 달기"}</button>
            <button type="button" class="link" data-act="hide">${p.hidden ? "되살리기" : "숨기기"}</button>` : ""}
          <button type="button" class="link" data-act="delete">지우기</button>
        </span></div>`;
    li.addEventListener("click", (e) => act(e, p, li, admin));
    return li;
  }

  async function act(e, p, li, admin) {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    try {
      if (b.dataset.act === "open") {
        const pw = prompt("이 편지의 비밀번호");
        if (!pw) return;
        const out = await call(`/${p.id}/open`, "POST", { password: pw });
        li.replaceWith(item(out.post, admin));
      } else if (b.dataset.act === "delete") {
        let data = {};
        if (!admin) {
          const pw = prompt("이 편지를 지울까요? 쓸 때 정한 비밀번호를 적어 주세요.");
          if (!pw) return;
          data = { password: pw };
        } else if (!confirm("이 편지를 지울까요? 되돌릴 수 없어요.")) return;
        await call(`/${p.id}`, "DELETE", data);
        li.remove();
      } else if (b.dataset.act === "reply") {
        const text = prompt("답장 (비우면 답장을 지워요)", p.reply || "");
        if (text === null) return;
        await call(`/${p.id}/reply`, "POST", { reply: text });
        load();
      } else if (b.dataset.act === "hide") {
        await call(`/${p.id}/hide`, "POST", { hidden: !p.hidden });
        load();
      }
    } catch (err) {
      alert(err.message);
    }
  }

  // ---- 글 쓰기 ----
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (!f.get("app")) return say("어느 요정에게 보내는지 골라 주세요.");
    if (!String(f.get("title")).trim()) return say("제목을 적어 주세요.");
    if (!String(f.get("body")).trim()) return say("내용을 적어 주세요.");
    if (String(f.get("password")).length < 4) return say("비밀번호는 4자 이상으로 정해 주세요.");
    const btn = form.querySelector("[type=submit]");
    btn.disabled = true;
    say("보내는 중…");
    try {
      await call("", "POST", { app: f.get("app"), kind: f.get("kind"), title: f.get("title"), body: f.get("body"),
        nick: f.get("nick"), password: f.get("password"), secret: f.get("secret") === "on", website: f.get("website") });
      const app = f.get("app");
      form.reset();
      select.value = app;
      say("편지를 보냈어요. 고마워요!");
      go({ app, q: "", page: 1, todo: false });
      syncInputs();
    } catch (err) {
      say(err.message);
    } finally {
      btn.disabled = false;
    }
  });
  function say(t) { formStatus.textContent = t; }

  function date(sec) {
    if (!sec) return "";
    const d = new Date(sec * 1000);
    return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`;
  }
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  load();
})();
