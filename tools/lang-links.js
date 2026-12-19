// 한국어·영어 페이지 모두에 언어 전환 링크와 hreflang 을 넣는다. 여러 번 돌려도 같은 결과.
// 사이트 폴더에서: node tools/lang-links.js .   (새 페이지를 더했을 때 한 번 돌린다)
const fs = require("fs"), path = require("path");
const site = process.argv[2];
const BASE = "https://morph-house-github-io.pages.dev/";
const pages = fs.readdirSync(site).filter((f) => f.endsWith(".html"));
const slug = (f) => (f === "index.html" ? "" : f);
for (const f of pages) {
  for (const en of [false, true]) {
    const file = path.join(site, en ? "en" : "", f);
    if (!fs.existsSync(file)) { console.log("missing", file); continue; }
    let s = fs.readFileSync(file, "utf8");
    // 이전에 넣은 것 지우고 다시 넣기
    s = s.replace(/\n\s*<link rel="alternate" hreflang="[^"]+" href="[^"]*">/g, "");
    s = s.replace(/\n\s*<a class="lang-switch"[^>]*>[^<]*<\/a>/g, "");
    const alt = [
      `  <link rel="alternate" hreflang="ko" href="${BASE}${slug(f)}">`,
      `  <link rel="alternate" hreflang="en" href="${BASE}en/${slug(f)}">`,
      `  <link rel="alternate" hreflang="x-default" href="${BASE}${slug(f)}">`,
    ].join("\n");
    s = s.replace("\n</head>", "\n" + alt + "\n</head>");
    const link = en
      ? `<a class="lang-switch" href="../${slug(f)}" hreflang="ko" lang="ko">한국어</a>`
      : `<a class="lang-switch" href="en/${slug(f)}" hreflang="en" lang="en">EN</a>`;
    const head = s.match(/<header class="nav">[\s\S]*?<\/header>/);
    if (!head) throw new Error("no header: " + file);
    const h2 = head[0].replace(/\n(\s*)<\/nav>/, (m, sp) => `\n${sp}  ${link}\n${sp}</nav>`);
    if (h2 === head[0]) throw new Error("no nav: " + file);
    s = s.replace(head[0], h2);
    fs.writeFileSync(file, s);
  }
}
console.log("done", pages.length * 2);
