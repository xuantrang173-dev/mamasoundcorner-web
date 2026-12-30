// Worker đứng trước web tĩnh: cấp link học thử riêng cho từng mẹ và chặn truy cập trang /hoc-thu khi không có link hợp lệ.
// Link riêng có hạn 7 ngày và chỉ mở được trên tối đa 2 máy. Cần đặt secret TOKEN_SECRET trên Cloudflare;
// khi chưa đặt, trang học thử vẫn mở tự do như trước để không làm hỏng web.

interface Env {
  ASSETS: Fetcher;
  SEATS: DurableObjectNamespace;
  TOKEN_SECRET?: string;
  LEAD_ENDPOINT?: string;
}

const DAYS = 7;
const MAX_DEVICES = 2;
const COOKIE = 'msc_ht';
const DEVICE = 'msc_dev';
const GATED = /^\/(hoc-thu(\/.*)?|files\/hoc-thu[^/]*)$/;

const b64u = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64u = (s: string) => atob(s.replace(/-/g, '+').replace(/_/g, '/'));
const rand = (n = 12) => b64u(crypto.getRandomValues(new Uint8Array(n)));

async function sign(secret: string, data: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data)));
}

async function makeToken(secret: string) {
  const body = b64u(new TextEncoder().encode(JSON.stringify({ id: rand(), exp: Date.now() + DAYS * 864e5 })));
  return `${body}.${await sign(secret, body)}`;
}

async function readToken(secret: string, t: string | null): Promise<{ id: string; exp: number } | null> {
  if (!t) return null;
  const [body, sig] = t.split('.');
  if (!body || !sig || (await sign(secret, body)) !== sig) return null;
  try {
    const p = JSON.parse(fromB64u(body));
    return typeof p.id === 'string' && p.exp > Date.now() ? p : null;
  } catch { return null; }
}

const cookies = (req: Request) => Object.fromEntries((req.headers.get('cookie') || '').split(/;\s*/).filter(Boolean).map((c) => { const i = c.indexOf('='); return [c.slice(0, i), c.slice(i + 1)]; }));
const setCookie = (k: string, v: string, days: number) => `${k}=${v}; Path=/; Max-Age=${Math.round(days * 86400)}; HttpOnly; Secure; SameSite=Lax`;

// Ghi nhận máy đang mở link. Trả false nếu link đã mở trên đủ số máy khác.
async function seat(env: Env, id: string, device: string) {
  const stub = env.SEATS.get(env.SEATS.idFromName(id));
  const r = await stub.fetch('https://seat/', { method: 'POST', body: device });
  return r.ok;
}

function locked(reason: 'none' | 'full') {
  const msg = reason === 'full'
    ? 'Link học thử này đã được mở trên 2 máy khác. Mỗi link chỉ dành cho một mẹ.'
    : 'Trang học thử dành cho mẹ đã đăng ký. Link riêng của mẹ có hạn 7 ngày.';
  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Học thử 3 ngày | Mama Sound Corner</title>
<style>body{margin:0;background:#ecd3cf;color:#3a2430;font:16px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;padding:20px;box-sizing:border-box}.c{background:#fff;border-radius:16px;padding:28px;max-width:440px;text-align:center}h1{font:600 24px Georgia,serif;margin:0 0 10px}a{display:inline-block;margin-top:14px;background:#b5646d;color:#fff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px}</style></head>
<body><div class="c"><h1>Học thử 3 ngày cùng tụi mình</h1><p>${msg}</p><p>Mẹ để lại số Zalo để nhận link học thử miễn phí nhé.</p><a href="/qua">Nhận link học thử</a></div></body></html>`;
  return new Response(html, { status: 403, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

async function gate(req: Request, env: Env, url: URL) {
  const secret = env.TOKEN_SECRET!;
  const c = cookies(req);
  const device = c[DEVICE] || rand();
  const headers = new Headers({ 'cache-control': 'no-store' });
  if (!c[DEVICE]) headers.append('set-cookie', setCookie(DEVICE, device, 365));

  // Mở từ link riêng: kiểm tra, lưu vào cookie rồi chuyển về địa chỉ gọn (không còn mã trong thanh địa chỉ)
  const fromUrl = url.searchParams.get('t');
  if (fromUrl) {
    const p = await readToken(secret, fromUrl);
    if (!p) return locked('none');
    if (!(await seat(env, p.id, device))) return locked('full');
    headers.append('set-cookie', setCookie(COOKIE, fromUrl, (p.exp - Date.now()) / 864e5));
    url.searchParams.delete('t');
    headers.set('location', url.pathname + url.search + url.hash);
    return new Response(null, { status: 302, headers });
  }

  const p = await readToken(secret, c[COOKIE] || null);
  if (!p) return locked('none');
  if (!(await seat(env, p.id, device))) return locked('full');
  const res = await env.ASSETS.fetch(req);
  const out = new Response(res.body, res);
  headers.forEach((v, k) => out.headers.append(k, v));
  out.headers.set('cache-control', 'private, no-store');
  return out;
}

async function issue(req: Request, env: Env, url: URL, ctx: ExecutionContext) {
  const f = await req.formData();
  const zalo = String(f.get('zalo') || '').replace(/[\s.-]/g, '');
  const email = String(f.get('email') || '').trim();
  if (!/^(0|\+84)\d{9}$/.test(zalo)) return Response.json({ error: 'zalo' }, { status: 400 });
  const link = env.TOKEN_SECRET ? `${url.origin}/hoc-thu?t=${await makeToken(env.TOKEN_SECRET)}` : `${url.origin}/hoc-thu`;
  // Lưu khách vào Google Sheet như form cũ (trừ khi chính Sheet gọi để xin link: nolog=1); cột "book" giữ link học thử để Trang gửi lại qua Zalo khi cần
  if (env.LEAD_ENDPOINT && !f.get('nolog')) {
    const body = new URLSearchParams({ time: new Date().toISOString(), zalo, email, source: String(f.get('source') || 'qua'), book: link });
    ctx.waitUntil(fetch(env.LEAD_ENDPOINT, { method: 'POST', body }).catch(() => {}));
  }
  return Response.json({ link }, { headers: { 'cache-control': 'no-store' } });
}

// Safari trên iPhone chỉ phát video khi máy chủ trả từng đoạn (206), mà web tĩnh của Cloudflare luôn trả cả file.
async function video(req: Request, env: Env) {
  const range = req.headers.get('range');
  const m = range?.match(/^bytes=(\d*)-(\d*)$/);
  const headers = new Headers(req.headers);
  headers.delete('range');
  if (m) { headers.delete('if-none-match'); headers.delete('if-modified-since'); }
  const res = await env.ASSETS.fetch(new Request(req.url, { method: m ? 'GET' : req.method, headers }));
  const out = new Headers(res.headers);
  out.set('accept-ranges', 'bytes');
  if (!m || (!m[1] && !m[2]) || res.status !== 200) return new Response(res.body, { status: res.status, headers: out });
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  out.delete('content-length');
  if (start > end || start >= size) { out.set('content-range', `bytes */${size}`); return new Response(null, { status: 416, headers: out }); }
  out.set('content-range', `bytes ${start}-${end}/${size}`);
  out.set('content-length', String(end - start + 1));
  return new Response(req.method === 'HEAD' ? null : buf.slice(start, end + 1), { status: 206, headers: out });
}

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(req.url);
    if (url.pathname === '/api/hoc-thu' && req.method === 'POST') return issue(req, env, url, ctx);
    if (env.TOKEN_SECRET && GATED.test(url.pathname)) return gate(req, env, url);
    if (url.pathname.startsWith('/video/')) return video(req, env);
    return env.ASSETS.fetch(req);
  },
};

// Mỗi link học thử có một bộ đếm máy riêng
export class Seats {
  constructor(private state: DurableObjectState) {}
  async fetch(req: Request) {
    const device = await req.text();
    const list = (await this.state.storage.get<string[]>('d')) || [];
    if (list.includes(device)) return new Response('ok');
    if (list.length >= MAX_DEVICES) return new Response('full', { status: 403 });
    list.push(device);
    await this.state.storage.put('d', list);
    return new Response('ok');
  }
}
