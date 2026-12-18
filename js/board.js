// 요정 우체통: functions/api/board 의 API 로 글을 읽고 쓴다.
// 주소 ?app=<요정 id> 로 열면 그 요정이 골라진 채로 열린다. ?admin 으로 열면 관리자 열쇠를 묻는다.
// GitHub Pages(github.io)에는 서버 코드가 없으므로 Cloudflare Pages 주소의 API 를 부른다.
(function () {
  const API = (location.hostname.endsWith("pages.dev") || location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "" : "https://morph-house-github-io.pages.dev") + "/api/board/posts";
  const KIND = { idea: "바라는 점", bug: "고장 났어요", question: "궁금해요", thanks: "고마워요" };
  const SITE = { id: "site", name: "Yddrasil 사이트·기타", accent: "#9AA6CF" };
  const apps = [...(typeof YDDRASIL_APPS !== "undefined" ? YDDRASIL_APPS : []), SITE];
  const byId = Object.fromEntries(apps.map((a) => [a.id, a]));

  const $ = (s) => document.querySelector(s);
  const form = $("[data-form]"), list = $("[data-list]"), more = $("[data-more]");
  const listStatus = $("[data-list-status]"), formStatus = $("[data-form-status]");
  const params = new URLSearchParams(location.search);
  let current = byId[params.get("app")] ? params.get("app") : "";
  let last = 0;

  // ---- 관리자 ----
  const KEY = "yddrasil-board-admin";
  if (params.has("admin") && !sessionStorage.getItem(KEY)) {
    const k = prompt("관리자 열쇠");
    if (k) sessionStorage.setItem(KEY, k.trim());
  }
  const adminKey = () => sessionStorage.getItem(KEY) || "";
  $("[data-admin-off]").addEventListener("click", () => { sessionStorage.removeItem(KEY); location.search = current ? "?app=" + current : ""; });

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
  select.value = current;
  if (current) $("[data-write]").open = params.has("write");

  const filter = $("[data-filter]");
  filter.innerHTML = [`<a href="board.html" data-app="">모두</a>`,
    ...apps.map((a) => `<a href="?app=${a.id}" data-app="${a.id}" style="--accent:${a.accent}">${esc(a.ko || a.name)}</a>`)].join("");
  filter.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-app]");
    if (!a) return;
    e.preventDefault();
    current = a.dataset.app;
    history.replaceState(null, "", current ? "?app=" + current + (params.has("admin") ? "&admin" : "") : location.pathname + (params.has("admin") ? "?admin" : ""));
    if (current) select.value = current;
    load(true);
  });

  // ---- 목록 ----
  async function load(reset) {
    filter.querySelectorAll("a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.app === current));
    if (reset) { list.innerHTML = ""; last = 0; }
    listStatus.textContent = "편지를 가져오는 중…";
    more.hidden = true;
    try {
      const q = new URLSearchParams();
      if (current) q.set("app", current);
      if (last) q.set("before", last);
      const out = await call("?" + q);
      $("[data-admin-bar]").hidden = !out.admin;
      if (adminKey() && !out.admin) { sessionStorage.removeItem(KEY); alert("관리자 열쇠가 맞지 않아요."); }
      out.posts.forEach((p) => list.append(item(p, out.admin)));
      if (out.posts.length) last = out.posts[out.posts.length - 1].id;
      more.hidden = !out.more;
      listStatus.textContent = list.children.length ? "" : "아직 편지가 없어요. 첫 편지를 남겨 주세요!";
    } catch (e) {
      listStatus.textContent = e.message;
    }
  }
  more.addEventListener("click", () => load(false));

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
        load(true);
      } else if (b.dataset.act === "hide") {
        await call(`/${p.id}/hide`, "POST", { hidden: !p.hidden });
        load(true);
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
      current = app;
      history.replaceState(null, "", "?app=" + app);
      load(true);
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

  load(true);
})();
