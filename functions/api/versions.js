// 요정 버전 API — Cloudflare Pages Functions.
// 요정 앱들의 GitHub 릴리스를 이 서버가 대신 읽어 10분 동안 저장해 두고 한 번에 돌려준다.
// 홈페이지(js/version.js)와 Yddrasil 앱이 함께 쓴다. 방문자·사용자 기기는 GitHub에 직접 묻지 않는다.
//
//   GET /api/versions   → { updated, releases: { "<owner/repo>": [릴리스, …] | null } }
//                          릴리스 = { tag, url, date, pre, body, apk } (새것부터 최대 5개, 초안 제외)
//                          빈 목록 = 아직 릴리스 없음, null = 읽지 못함
//
// 비밀 값(선택): GITHUB_TOKEN. 없으면 Cloudflare 서버 IP 기준 시간당 60번 제한을 다른 사이트와 나눠 쓰게 되어
// 자주 막힐 수 있다. 권한 없는(public 읽기만) fine-grained 토큰이면 충분하다.
// 새 요정은 아래 REPOS 에 더한다 (js/apps.js 의 repo 와 같은 이름).

const OWNER = "Morph-house";
const REPOS = [
  "Wisp", "Flit", "IrisaBridge", "Mimir", "LuminaArchive", "LyrielWaltz", "DewCradle",
  "StarielFerry", "Lampad", "Prismel", "PixieArcade", "Cadence", "ElioraChapel", "MorwenCrypt", "TrovaBrowser", "Yddrasil",
].map((name) => `${OWNER}/${name}-releases`);

const FRESH_SEC = 600; // 이만큼은 GitHub에 다시 묻지 않는다
const RETRY_SEC = 60; // 일부를 못 읽었으면 1분 뒤 다시 묻는다
const KEEP_SEC = 7 * 86400; // GitHub이 막혀도 마지막으로 읽은 값을 이만큼 쓴다
const CLIENT_SEC = 300; // 브라우저·앱이 저장해 두는 시간

export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: CORS });

  const cache = caches.default;
  const origin = new URL(request.url).origin;
  const freshKey = new Request(`${origin}/api/versions/__fresh`);
  const keepKey = new Request(`${origin}/api/versions/__keep`);

  const fresh = await cache.match(freshKey);
  if (fresh) return respond(await fresh.text(), "hit");

  let old = {};
  try {
    const keep = await cache.match(keepKey);
    if (keep) old = (await keep.json()).releases || {};
  } catch (e) { /* 저장된 값이 없거나 깨짐 */ }

  const lists = await Promise.all(REPOS.map((repo) => load(repo, env).catch((e) => {
    console.error(e);
    return null;
  })));
  const releases = {};
  let failed = 0;
  REPOS.forEach((repo, i) => {
    if (lists[i]) releases[repo] = lists[i];
    else {
      failed++;
      releases[repo] = old[repo] ?? null;
    }
  });

  const body = JSON.stringify({ updated: new Date().toISOString(), releases });
  const saves = [cache.put(freshKey, stored(body, failed ? RETRY_SEC : FRESH_SEC))];
  if (failed < REPOS.length) saves.push(cache.put(keepKey, stored(body, KEEP_SEC)));
  ctx.waitUntil(Promise.all(saves));
  return respond(body, "miss");
}

async function load(repo, env) {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "Yddrasil-Pages" };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=5`, { headers });
  if (res.status === 404) return []; // 배포 저장소가 아직 없음
  if (!res.ok) throw new Error(`${repo}: GitHub ${res.status}`);
  return (await res.json()).filter((r) => !r.draft).map((r) => ({
    tag: r.tag_name || "",
    url: r.html_url,
    date: r.published_at || r.created_at,
    pre: !!r.prerelease,
    body: (r.body || "").slice(0, 800),
    apk: ((r.assets || []).find((a) => a.name.endsWith(".apk")) || {}).browser_download_url || null,
  }));
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

const stored = (body, sec) => new Response(body, { headers: { "Cache-Control": `max-age=${sec}` } });

const respond = (body, cache) => new Response(body, {
  headers: {
    ...CORS,
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": `public, max-age=${CLIENT_SEC}`,
    "X-Yd-Cache": cache, // 배포 뒤 서버 저장이 되는지 확인용 (두 번째 요청부터 hit)
  },
});
