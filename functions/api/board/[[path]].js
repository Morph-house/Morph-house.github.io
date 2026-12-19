// 요정 우체통(게시판) API — Cloudflare Pages Functions + D1.
// 바인딩: DB (D1 데이터베이스), ADMIN_KEY (관리자 열쇠, 비밀 값), IP_SALT (IP 해시용 소금, 비밀 값).
// 표 만들기는 tools/board-schema.sql. 설정 방법은 README "요정 우체통".
//
//   GET    /api/board/posts?app=&q=&page=&todo=   글 목록 (20개씩, 최신부터, 검색·페이지)
//   POST   /api/board/posts                        글 쓰기
//   POST   /api/board/posts/<id>/open              비밀글 열기 (비밀번호 또는 관리자)
//   DELETE /api/board/posts/<id>                   글 지우기 (비밀번호 또는 관리자)
//   POST   /api/board/posts/<id>/reply             답장 달기·고치기·지우기 (관리자)
//   POST   /api/board/posts/<id>/hide              숨기기·되살리기 (관리자)

const PAGE = 20;
const KINDS = ["idea", "bug", "question", "thanks"];
const LIMIT = { nick: 20, title: 80, body: 2000, reply: 2000, pwMin: 4, pwMax: 64 };
const RATE = { gapSec: 60, perDay: 10 };
const IP_KEEP_DAYS = 30; // 도배 막기용 IP 해시는 30일 뒤 지운다
const ORIGINS = [/^https:\/\/morph-house\.github\.io$/, /^https:\/\/([a-z0-9-]+\.)?morph-house-github-io\.pages\.dev$/,
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];

export async function onRequest(ctx) {
  const { request, env } = ctx;
  const cors = corsHeaders(request);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  try {
    if (!env.DB) throw new HttpError(503, ["게시판이 아직 준비되지 않았어요.", "The mailbox is not ready yet."]);
    const res = await route(request, env, ctx.params.path || []);
    for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
    return res;
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    if (status === 500) console.error(e);
    const en = request.headers.get("x-lang") === "en";
    const text = e instanceof HttpError ? e.text : ["잠시 문제가 생겼어요. 나중에 다시 해 주세요.", "Something went wrong. Please try again later."];
    return json({ error: text[en ? 1 : 0] }, status, cors);
  }
}

async function route(request, env, path) {
  const m = request.method;
  if (path[0] !== "posts") throw new HttpError(404, ["없는 주소예요.", "No such address."]);
  if (path.length === 1 && m === "GET") return list(request, env);
  if (path.length === 1 && m === "POST") return create(request, env);
  const id = Number(path[1]);
  if (!Number.isInteger(id) || id < 1) throw new HttpError(404, ["없는 글이에요.", "No such post."]);
  if (path.length === 2 && m === "DELETE") return remove(request, env, id);
  if (path.length === 3 && m === "POST" && path[2] === "open") return open(request, env, id);
  if (path.length === 3 && m === "POST" && path[2] === "reply") return reply(request, env, id);
  if (path.length === 3 && m === "POST" && path[2] === "hide") return hide(request, env, id);
  throw new HttpError(404, ["없는 주소예요.", "No such address."]);
}

// ---------- 글 목록 ----------
// ?app=<id>  요정별, ?q=<말>  제목·내용·이름 검색, ?page=<n>  페이지(1부터), ?todo=1  답장 안 한 글만(관리자)
async function list(request, env) {
  const url = new URL(request.url);
  const admin = isAdmin(request, env);
  const app = url.searchParams.get("app");
  const q = (url.searchParams.get("q") || "").trim().slice(0, 50);
  const where = [], args = [];
  if (!admin) where.push("hidden = 0");
  if (app) { checkApp(app); where.push("app = ?"); args.push(app); }
  if (q) {
    // 비밀글의 제목·내용은 관리자가 아니면 검색하지 않는다 (검색 결과로 내용이 새지 않게)
    const like = "%" + q.replace(/[\\%_]/g, (c) => "\\" + c) + "%";
    const text = "(title LIKE ? ESCAPE '\\' OR body LIKE ? ESCAPE '\\')";
    where.push(admin ? `(${text} OR nick LIKE ? ESCAPE '\\')` : `((secret = 0 AND ${text}) OR nick LIKE ? ESCAPE '\\')`);
    args.push(like, like, like);
  }
  if (admin && url.searchParams.get("todo") === "1") where.push("reply IS NULL");
  const cond = where.length ? "WHERE " + where.join(" AND ") : "";
  const total = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM posts ${cond}`).bind(...args).first()).n;
  const pages = Math.max(1, Math.ceil(total / PAGE));
  const page = Math.min(Math.max(1, parseInt(url.searchParams.get("page"), 10) || 1), pages);
  const { results } = await env.DB.prepare(
    `SELECT id, app, kind, nick, title, body, secret, hidden, created_at, reply, reply_at FROM posts
     ${cond} ORDER BY id DESC LIMIT ${PAGE} OFFSET ${(page - 1) * PAGE}`).bind(...args).all();
  return json({ posts: results.map((p) => view(p, admin)), total, page, pages, admin });
}

// 비밀글은 관리자가 아니면 제목·본문·답장을 가린다 (답장이 있는지만 알려 준다)
function view(p, full) {
  const out = { id: p.id, app: p.app, kind: p.kind, nick: p.nick, secret: !!p.secret, created: p.created_at,
    replied: !!p.reply, hidden: !!p.hidden };
  if (!p.secret || full) Object.assign(out, { title: p.title, body: p.body, reply: p.reply, replyAt: p.reply_at });
  return out;
}

// ---------- 글 쓰기 ----------
async function create(request, env) {
  const d = await body(request);
  if (d.website) return json({ ok: true }, 201); // 사람에게는 안 보이는 칸을 채웠으면 봇: 저장하지 않고 성공처럼 답한다
  const app = str(d.app, 20); checkApp(app);
  const kind = KINDS.includes(d.kind) ? d.kind : "idea";
  const nick = str(d.nick, LIMIT.nick) || (request.headers.get("x-lang") === "en" ? "Anonymous fairy" : "익명 요정");
  const title = str(d.title, LIMIT.title);
  const text = str(d.body, LIMIT.body, true);
  const pw = typeof d.password === "string" ? d.password : "";
  if (!title) throw new HttpError(400, ["제목을 적어 주세요.", "Please write a title."]);
  if (!text) throw new HttpError(400, ["내용을 적어 주세요.", "Please write a message."]);
  if (pw.length < LIMIT.pwMin || pw.length > LIMIT.pwMax) throw new HttpError(400, [`비밀번호는 ${LIMIT.pwMin}~${LIMIT.pwMax}자로 정해 주세요.`, `Please choose a password of ${LIMIT.pwMin}–${LIMIT.pwMax} characters.`]);

  const now = nowSec();
  const ip = await ipHash(request, env);
  await env.DB.prepare("UPDATE posts SET ip_hash = NULL WHERE ip_hash IS NOT NULL AND created_at < ?")
    .bind(now - IP_KEEP_DAYS * 86400).run();
  if (ip && !isAdmin(request, env)) {
    const r = await env.DB.prepare(
      "SELECT MAX(created_at) AS last, SUM(CASE WHEN created_at > ? THEN 1 ELSE 0 END) AS day FROM posts WHERE ip_hash = ?")
      .bind(now - 86400, ip).first();
    if (r && r.last && now - r.last < RATE.gapSec) throw new HttpError(429, ["조금 천천히요! 1분쯤 뒤에 다시 써 주세요.", "Not so fast! Please try again in about a minute."]);
    if (r && r.day >= RATE.perDay) throw new HttpError(429, ["오늘은 글을 충분히 써 주셨어요. 내일 다시 와 주세요.", "You have written plenty today. Please come back tomorrow."]);
  }
  const { hash, salt } = await hashPassword(pw);
  const res = await env.DB.prepare(
    `INSERT INTO posts (app, kind, nick, title, body, secret, pw_hash, pw_salt, ip_hash, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(app, kind, nick, title, text, d.secret ? 1 : 0, hash, salt, ip, now).run();
  return json({ ok: true, id: res.meta.last_row_id }, 201);
}

// ---------- 비밀글 열기 ----------
async function open(request, env, id) {
  const p = await getPost(env, id);
  await authorize(request, env, p);
  return json({ post: view(p, true) });
}

// ---------- 지우기 ----------
async function remove(request, env, id) {
  const p = await getPost(env, id);
  await authorize(request, env, p);
  await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
  return json({ ok: true });
}

// ---------- 관리자: 답장, 숨기기 ----------
async function reply(request, env, id) {
  requireAdmin(request, env);
  await getPost(env, id);
  const d = await body(request);
  const text = str(d.reply, LIMIT.reply, true);
  await env.DB.prepare("UPDATE posts SET reply = ?, reply_at = ? WHERE id = ?")
    .bind(text || null, text ? nowSec() : null, id).run();
  return json({ ok: true });
}

async function hide(request, env, id) {
  requireAdmin(request, env);
  await getPost(env, id);
  const d = await body(request);
  await env.DB.prepare("UPDATE posts SET hidden = ? WHERE id = ?").bind(d.hidden ? 1 : 0, id).run();
  return json({ ok: true });
}

// ---------- 도움 함수 ----------
// 알림 글은 [한국어, 영어] 짝으로 두고, 요청 머리글 x-lang: en 이면 영어를 돌려준다 (영어판 우체통)
class HttpError extends Error { constructor(status, message) { super(message[0]); this.status = status; this.text = message; } }

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store", ...headers } });
}

function corsHeaders(request) {
  const origin = request.headers.get("origin") || "";
  if (!ORIGINS.some((re) => re.test(origin))) return {};
  return { "access-control-allow-origin": origin, "vary": "origin",
    "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
    "access-control-allow-headers": "content-type, authorization, x-lang", "access-control-max-age": "86400" };
}

async function body(request) {
  if (Number(request.headers.get("content-length") || 0) > 16384) throw new HttpError(413, ["글이 너무 길어요.", "That message is too long."]);
  try { const d = await request.json(); return d && typeof d === "object" ? d : {}; }
  catch { throw new HttpError(400, ["보낸 내용을 읽지 못했어요.", "We could not read what you sent."]); }
}

// 앞뒤 공백을 자르고 길이를 확인한다. multiline 이 아니면 줄바꿈을 공백으로 바꾼다
function str(v, max, multiline = false) {
  if (typeof v !== "string") return "";
  let s = v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (!multiline) s = s.replace(/\n/g, " ");
  s = s.trim();
  if ([...s].length > max) throw new HttpError(400, [`${max}자까지 쓸 수 있어요.`, `You can write up to ${max} characters.`]);
  return s;
}

function checkApp(app) {
  if (!/^[a-z][a-z0-9-]{1,19}$/.test(app || "")) throw new HttpError(400, ["어느 요정 이야기인지 골라 주세요.", "Please choose which fairy this is about."]);
}

async function getPost(env, id) {
  const p = await env.DB.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first();
  if (!p) throw new HttpError(404, ["없거나 지워진 글이에요.", "This post does not exist or was deleted."]);
  return p;
}

// 관리자이거나, 보낸 비밀번호가 글의 비밀번호와 같아야 한다
async function authorize(request, env, p) {
  if (isAdmin(request, env)) return;
  const d = await body(request);
  const pw = typeof d.password === "string" ? d.password : "";
  if (!pw || !(await checkPassword(pw, p.pw_hash, p.pw_salt))) throw new HttpError(403, ["비밀번호가 맞지 않아요.", "Wrong password."]);
}

function isAdmin(request, env) {
  const key = env.ADMIN_KEY;
  const got = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  return !!key && key.length >= 16 && safeEqual(got, key);
}

function requireAdmin(request, env) {
  if (!isAdmin(request, env)) throw new HttpError(403, ["관리자만 할 수 있어요.", "Only the admin can do that."]);
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let x = 0;
  for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}

const nowSec = () => Math.floor(Date.now() / 1000);
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const unhex = (s) => new Uint8Array(s.match(/../g).map((h) => parseInt(h, 16)));

// IP 주소는 그대로 두지 않고 소금을 친 해시로만 둔다 (도배 막기용, 30일 뒤 지움)
async function ipHash(request, env) {
  const ip = request.headers.get("cf-connecting-ip");
  if (!ip) return null;
  return hex(await crypto.subtle.digest("SHA-256", enc.encode((env.IP_SALT || env.ADMIN_KEY || "") + "|" + ip)));
}

async function pbkdf2(pw, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256));
}

async function hashPassword(pw) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { hash: await pbkdf2(pw, salt), salt: hex(salt) };
}

async function checkPassword(pw, hash, salt) {
  return safeEqual(await pbkdf2(pw, unhex(salt)), hash);
}
