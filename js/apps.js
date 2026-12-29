// 요정(앱) 목록: 새 요정은 여기 한 줄 넣고 상세 페이지(<id>.html)와 아이콘(assets/<id>.svg)만 만들면 된다.
// 이 목록으로 위쪽 "요정들" 메뉴, 홈의 요정 격자, 상세 페이지 아래 이전·다음 링크를 그린다.
// version 은 GitHub에서 최신 버전을 못 읽어 올 때 보이는 기본 값이다 (version.js가 덮어씀).
// 아직 릴리스가 없으면 version 을 ""로 두면 "준비 중"으로 보이고, 릴리스가 올라오면 저절로 버전이 나온다.
// script.js·version.js 보다 먼저 불러와야 한다 (등장 효과와 버전 표시가 여기서 만든 요소에도 걸리도록).
// 영어판(en/ 폴더, <html lang="en">)이면 YD_EN 이 true. 영어판 페이지는 한 단계 아래라 그림·스크립트 경로 앞에 YD_ROOT("../")를 붙인다.
// 요정마다 en: { kind, blurb } 에 영어 소개를 둔다. 글자는 YD_T("한국어", "English") 로 고른다.
const YD_EN = document.documentElement.lang === "en";
const YD_ROOT = YD_EN ? "../" : "";
const YD_T = (ko, en) => (YD_EN ? en : ko);
const YD_KIND = (a) => (YD_EN && a.en ? a.en.kind : a.kind);
const YD_BLURB = (a) => (YD_EN && a.en ? a.en.blurb : a.blurb);

const YDDRASIL_APPS = [
  { id: "wisp", name: "Wisp", ko: "위스프", accent: "#4FD1C5",
    kind: "도깨비불 요정 · 메신저 자동 응답",
    blurb: "메신저 알림에 JavaScript 봇으로 자동 답장해요.",
    en: { kind: "Will-o-the-wisp fairy · Messenger auto-reply", blurb: "Answers messenger notifications automatically with JavaScript bots." },
    repo: "Morph-house/Wisp-releases", version: "1.1.1", prefix: "v" },
  { id: "flit", name: "Flit", ko: "플릿", accent: "#7FA8FF",
    kind: "날갯짓 요정 · 할 일과 일정",
    blurb: "\"내일 3시 치과\"처럼 적으면 알아서 챙겨 줘요.",
    en: { kind: "Wing-beat fairy · To-dos and schedule", blurb: "Jot down \"dentist tomorrow at 3\" and she keeps track for you." },
    repo: "Morph-house/Flit-releases", version: "1.1.0", prefix: "" },
  { id: "irisa", name: "Irisa Bridge", ko: "아이리사 브릿지", accent: "#B9A7FF",
    kind: "다리 위의 요정 · 구글 드라이브 동기화",
    blurb: "폰 폴더와 구글 드라이브 폴더 사이에 다리를 놓아요.",
    en: { kind: "Bridge fairy · Google Drive sync", blurb: "Builds a bridge between a phone folder and a Google Drive folder." },
    repo: "Morph-house/IrisaBridge-releases", version: "1.1.0", prefix: "v" },
  { id: "mimir", name: "Mimir", ko: "미미르", accent: "#F5B88A",
    kind: "샘물 곁의 요정 · 온디바이스 AI 대화",
    blurb: "폰 안의 작은 AI로 직접 깨운 리플들과 대화해요.",
    en: { kind: "Fairy of the spring · On-device AI chat", blurb: "Chat with Ripples you awaken, powered by a small AI inside your phone." },
    repo: "Morph-house/Mimir-releases", version: "1.0.5", prefix: "v" },
  { id: "lumina", name: "Lumina Archive", ko: "루미나 아카이브", accent: "#C9D6FF",
    kind: "달의 요정 · 파일 관리자",
    blurb: "달빛 서고에서 파일을 정리하고 바로 펼쳐 읽어요.",
    en: { kind: "Moon fairy · File manager", blurb: "Tidies your files in a moonlit library and opens them right away." },
    repo: "Morph-house/LuminaArchive-releases", version: "1.0.7", prefix: "v" },
  { id: "lyriel", name: "Lyriel Waltz", ko: "리리엘 왈츠", accent: "#FFB3D1",
    kind: "달밤 숲의 요정 · 연습과 작곡 도우미",
    blurb: "음을 맞추고 박자를 짚고, 떠오른 노래를 받아 적어요.",
    en: { kind: "Moonlit forest fairy · Practice and songwriting helper", blurb: "Tune up, keep the beat, and write down the songs that come to you." },
    repo: "Morph-house/LyrielWaltz-releases", version: "0.1.1", prefix: "v" },
  { id: "dew", name: "Dew Cradle", ko: "듀 크래들", accent: "#A8E6F0",
    kind: "이슬 요정들 · 요정 육성 게임",
    blurb: "이슬에서 깨어난 아기 요정을 세계수까지 키워요.",
    en: { kind: "Dew fairies · Fairy-raising game", blurb: "Raise a baby fairy born from a dewdrop all the way up to the World Tree." },
    repo: "Morph-house/DewCradle-releases", version: "0.1.0", prefix: "v" },
  { id: "stariel", name: "Stariel Ferry", ko: "스타리엘 페리", accent: "#FFD97A",
    kind: "별 요정 · Wi-Fi 파일 전송",
    blurb: "같은 Wi-Fi의 PC·폰과 파일을 주고받아요.",
    en: { kind: "Star fairy · Wi-Fi file transfer", blurb: "Send files to and from PCs and phones on the same Wi-Fi." },
    repo: "Morph-house/StarielFerry-releases", version: "1.0.0", prefix: "v" },
  { id: "lampad", name: "Lampad", ko: "람파드", accent: "#E8A33D",
    kind: "등불 요정 · TXT·EPUB 소설 뷰어",
    blurb: "밤에도 눈 편하게 TXT·EPUB 소설을 읽어요.",
    en: { kind: "Lantern fairy · TXT·EPUB novel reader", blurb: "Read TXT and EPUB novels comfortably, even late at night." },
    repo: "Morph-house/Lampad-releases", version: "0.2.0", prefix: "v" },
  { id: "prismel", name: "Prismel", ko: "프리즈멜", accent: "#9D8CFF",
    kind: "프리즘 요정 · 사진 편집",
    blurb: "일상 사진에 은은한 빛결과 필름 색감을 입혀요.",
    en: { kind: "Prism fairy · Photo editing", blurb: "Adds soft light and film colors to everyday photos." },
    repo: "Morph-house/Prismel-releases", version: "0.1.1", prefix: "v" },
  { id: "pixie", name: "Pixie Arcade", ko: "픽시 아케이드", accent: "#FF5A8A",
    kind: "오락실 여우 요정 · 아케이드 게임 모음",
    blurb: "뿌리 속 요정 오락실에서 일곱 가지 게임을 즐겨요.",
    en: { kind: "Arcade fox fairy · Arcade game collection", blurb: "Play seven games in the fairy arcade hidden among the roots." },
    repo: "Morph-house/PixieArcade-releases", version: "0.1.0", prefix: "v" },
  { id: "cadence", name: "Cadence", ko: "케이던스", accent: "#FFA552",
    kind: "걸음 요정 · 하루 리듬 코치",
    blurb: "걸음·심박·수면으로 하루 리듬을 가꾸고, 걸으며 꽃을 모아요.",
    en: { kind: "Step fairy · Daily rhythm coach", blurb: "Tend your daily rhythm with steps, heart rate and sleep, and collect flowers as you walk." },
    repo: "Morph-house/Cadence-releases", version: "0.1.0", prefix: "v" },
  { id: "eliora", name: "Eliora Chapel", ko: "엘리오라 채플", accent: "#7DB7E8",
    kind: "성가대 요정 · 성경과 기도 노트",
    blurb: "말씀을 읽다가 구절에 기도와 묵상을 남기고, 다시 펴면 그날의 기도를 만나요.",
    en: { kind: "Choir fairy · Bible & prayer journal", blurb: "Leave prayers and reflections on verses as you read, and meet them again when you return." },
    repo: "Morph-house/ElioraChapel-releases", version: "0.1.2", prefix: "v" },
  { id: "morwen", name: "Morwen Crypt", ko: "모르웬 크립트", accent: "#C9A2F2",
    kind: "묘실의 요정 · 비밀번호 관리자",
    blurb: "마스터 비밀번호와 지문으로 잠그는 금고에 계정과 OTP, 카드를 맡기고, 로그인 화면에서 꺼내 써요.",
    en: { kind: "Crypt fairy · Password manager", blurb: "Keep accounts, OTP keys and cards in a vault locked by your master password and fingerprint, and fill them in on login screens." },
    repo: "Morph-house/MorwenCrypt-releases", version: "0.1.0", prefix: "v" },
  // wanderer: 세계수에 가지가 없는 떠돌이 요정. 세계수 지도와 요정 수에서 빠지고, 홈에서는 따로 보인다
  { id: "trova", name: "Trova Browser", ko: "트로바 브라우저", accent: "#AAD65C", wanderer: true,
    kind: "떠돌이 요정 · 웹 브라우저",
    blurb: "광고와 방해 요소를 걷어 내고 연재물과 긴 글을 읽어요.",
    en: { kind: "Wandering fairy · Web browser", blurb: "Clears away ads and clutter so you can read serials and long articles." },
    repo: "Morph-house/TrovaBrowser-releases", version: "", prefix: "v" },
  // hub: 요정이 아니라 세계수 자신(요정 앱들을 모아 보는 허브 앱). 세계수 지도와 요정 수에서 빠지고, 홈에서는 따로 보인다
  { id: "yddrasil", name: "Yddrasil", ko: "세계수", accent: "#7FD6A4", hub: true,
    kind: "세계수 · 요정 허브",
    blurb: "요정 앱들을 한곳에 모아 설치·업데이트를 챙기고, 세계수에서 요정을 만나요.",
    en: { kind: "The World Tree · Fairy hub", blurb: "Gathers the fairy apps in one place, keeps them updated, and lets you meet the fairies on the World Tree." },
    repo: "Morph-house/Yddrasil-releases", version: "0.1.0", prefix: "v" },
];

(function () {
  const apps = YDDRASIL_APPS;
  const here = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const icon = (a, size) => `<img src="${YD_ROOT}assets/${a.id}.svg" alt="" width="${size}" height="${size}">`;
  const badge = (a) =>
    `<em class="badge" data-release="${esc(a.repo)}"${a.prefix ? ` data-prefix="${esc(a.prefix)}"` : ""}>${a.version ? esc(a.prefix + a.version) : YD_T("준비 중", "Coming soon")}</em>`;

  // 위쪽 "요정들" 메뉴. data-fairy-menu="anchor" 이면 같은 페이지의 #id 로 이동한다 (개인정보처리방침).
  document.querySelectorAll("[data-fairy-menu]").forEach((menu, n) => {
    const toAnchor = menu.dataset.fairyMenu === "anchor";
    const listId = `fairy-menu-${n}`;
    const items = apps.map((a) =>
      `<a${a.wanderer || a.hub ? ` class="fairy-menu-${a.hub ? "hub" : "wanderer"}"` : ""} href="${toAnchor ? "#" + a.id : a.id + ".html"}" style="--accent:${a.accent}"${a.id === here ? ' aria-current="page"' : ""}>` +
      `${icon(a, 36)}<span>${esc(a.name)}<small>${esc(YD_KIND(a).split(" · ").pop())}</small></span></a>`).join("");
    const all = toAnchor ? "" :
      `<a class="fairy-menu-all" href="./#fairies">${YD_T("모든 요정 한눈에 보기 →", "See all fairies →")}</a>` +
      `<a class="fairy-menu-all" href="world.html">${YD_T("세계수 이야기 →", "The World Tree →")}</a>` +
      `<a class="fairy-menu-all" href="theater.html">${YD_T("요정 극장 (4컷 만화) →", "Fairy Theater (4-panel comics) →")}</a>`;
    menu.innerHTML =
      `<button type="button" aria-expanded="false" aria-controls="${listId}">${YD_T("요정들", "Fairies")} <span aria-hidden="true">▾</span></button>` +
      `<div class="fairy-menu-list" id="${listId}" hidden>${items}${all}</div>`;

    const button = menu.querySelector("button");
    const list = menu.querySelector(".fairy-menu-list");
    const setOpen = (open) => { list.hidden = !open; button.setAttribute("aria-expanded", String(open)); };
    button.addEventListener("click", () => setOpen(list.hidden));
    list.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (e) => { if (!menu.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !list.hidden) { setOpen(false); button.focus(); }
    });
  });

  // 홈의 요정 격자: 세계수 요정들 + 새싹 자리, 그 아래 따로 떠돌이 요정, 맨 아래 세계수(허브 앱)
  const tree = apps.filter((a) => !a.wanderer && !a.hub);
  const wanderers = apps.filter((a) => a.wanderer);
  const hubs = apps.filter((a) => a.hub);
  const card = (a) =>
    `<a class="fairy-card reveal${a.wanderer ? " wanderer" : ""}${a.hub ? " hub" : ""}" id="${a.id}" href="${a.id}.html" style="--accent:${a.accent}">` +
    `${icon(a, 96)}<p class="fairy-kind">${esc(YD_KIND(a))}</p>` +
    `<h3>${esc(a.name)}</h3>${YD_EN ? "" : `<p class="fairy-ko">${esc(a.ko)}</p>`}` +
    `<p class="fairy-blurb">${esc(YD_BLURB(a))}</p>${badge(a)}</a>`;
  document.querySelectorAll("[data-fairy-grid]").forEach((grid) => {
    // afterend 로 넣으므로 나중에 넣은 것이 위로 온다: 떠돌이 요정 다음에 세계수
    if (hubs.length) grid.insertAdjacentHTML("afterend",
      `<div class="wanderers hubs"><h3 class="reveal">${YD_T("요정들이 모이는 세계수", "The World Tree, where the fairies gather")}</h3>` +
      `<p class="section-lead reveal">${YD_T("가지마다 사는 요정들을 한곳에서 만나고, 새 버전과 이어진 요정까지 챙겨요.", "Meet every fairy on its branch in one place, and keep track of new versions and how they work together.")}</p>` +
      `<div class="fairy-grid">${hubs.map(card).join("")}</div></div>`);
    if (wanderers.length) grid.insertAdjacentHTML("afterend",
      `<div class="wanderers"><h3 class="reveal">${YD_T("세계수 밖을 떠도는 요정", "Fairies who wander beyond the World Tree")}</h3>` +
      `<p class="section-lead reveal">${YD_T("가지 없이 세계수 사이와 웹의 바다를 떠돌며 일하는 요정이에요.", "They have no branch of their own; they roam between the boughs and across the sea of the web.")}</p>` +
      `<div class="fairy-grid">${wanderers.map(card).join("")}</div></div>`);
    grid.innerHTML = tree.map(card).join("") +
      `<div class="fairy-card seed reveal"><div class="seed-icon" aria-hidden="true"><span></span></div>` +
      `<p class="fairy-kind">${YD_T("새싹", "Sprout")}</p><h3>${YD_T("다음 요정", "Next fairy")}</h3>` +
      `<p class="fairy-blurb">${YD_T("세계수에는 아직 빈 가지가 많아요. 다음 요정이 맡을 일은 곧 알려 드릴게요.", "The World Tree still has many empty branches. We will tell you soon what the next fairy will do.")}</p></div>`;
  });

  // "일곱 요정이 …" 처럼 요정 수를 글로 적는 자리
  const words = YD_EN ? ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"] : ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두", "열세", "열네", "열다섯"];
  document.querySelectorAll("[data-fairy-count]").forEach((el) => {
    el.textContent = words[tree.length] || String(tree.length);
  });

  // 상세 페이지 아래 이전·다음 요정 (처음과 끝은 이어짐)
  document.querySelectorAll("[data-app-switch]").forEach((nav) => {
    const i = apps.findIndex((a) => a.id === here);
    if (i < 0) return;
    const prev = apps[(i - 1 + apps.length) % apps.length];
    const next = apps[(i + 1) % apps.length];
    nav.innerHTML =
      `<a href="${prev.id}.html">${icon(prev, 48)}<span>← ${esc(prev.name)}</span></a>` +
      `<a href="${next.id}.html"><span>${esc(next.name)} →</span>${icon(next, 48)}</a>`;
  });
})();

// 언어 전환 링크: 지금 보던 주소의 ?쿼리와 #위치를 그대로 가져간다 (예: board.html?app=wisp, privacy.html#mimir)
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a.lang-switch");
  if (a) a.href = a.href.split(/[?#]/)[0] + location.search + location.hash;
});
