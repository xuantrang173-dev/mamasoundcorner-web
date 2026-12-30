var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker/index.ts
var DAYS = 7;
var MAX_DEVICES = 2;
var COOKIE = "msc_ht";
var DEVICE = "msc_dev";
var GATED = /^\/(hoc-thu(\/.*)?|files\/hoc-thu[^/]*)$/;
var b64u = /* @__PURE__ */ __name((b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64u");
var fromB64u = /* @__PURE__ */ __name((s) => atob(s.replace(/-/g, "+").replace(/_/g, "/")), "fromB64u");
var rand = /* @__PURE__ */ __name((n = 12) => b64u(crypto.getRandomValues(new Uint8Array(n))), "rand");
async function sign(secret, data) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data)));
}
__name(sign, "sign");
async function makeToken(secret) {
  const body = b64u(new TextEncoder().encode(JSON.stringify({ id: rand(), exp: Date.now() + DAYS * 864e5 })));
  return `${body}.${await sign(secret, body)}`;
}
__name(makeToken, "makeToken");
async function readToken(secret, t) {
  if (!t) return null;
  const [body, sig] = t.split(".");
  if (!body || !sig || await sign(secret, body) !== sig) return null;
  try {
    const p = JSON.parse(fromB64u(body));
    return typeof p.id === "string" && p.exp > Date.now() ? p : null;
  } catch {
    return null;
  }
}
__name(readToken, "readToken");
var cookies = /* @__PURE__ */ __name((req) => Object.fromEntries((req.headers.get("cookie") || "").split(/;\s*/).filter(Boolean).map((c) => {
  const i = c.indexOf("=");
  return [c.slice(0, i), c.slice(i + 1)];
})), "cookies");
var setCookie = /* @__PURE__ */ __name((k, v, days) => `${k}=${v}; Path=/; Max-Age=${Math.round(days * 86400)}; HttpOnly; Secure; SameSite=Lax`, "setCookie");
async function seat(env, id, device) {
  const stub = env.SEATS.get(env.SEATS.idFromName(id));
  const r = await stub.fetch("https://seat/", { method: "POST", body: device });
  return r.ok;
}
__name(seat, "seat");
function locked(reason) {
  const msg = reason === "full" ? "Link h\u1ECDc th\u1EED n\xE0y \u0111\xE3 \u0111\u01B0\u1EE3c m\u1EDF tr\xEAn 2 m\xE1y kh\xE1c. M\u1ED7i link ch\u1EC9 d\xE0nh cho m\u1ED9t m\u1EB9." : "Trang h\u1ECDc th\u1EED d\xE0nh cho m\u1EB9 \u0111\xE3 \u0111\u0103ng k\xFD. Link ri\xEAng c\u1EE7a m\u1EB9 c\xF3 h\u1EA1n 7 ng\xE0y.";
  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>H\u1ECDc th\u1EED 3 ng\xE0y | Mama Sound Corner</title>
<style>body{margin:0;background:#ecd3cf;color:#3a2430;font:16px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;padding:20px;box-sizing:border-box}.c{background:#fff;border-radius:16px;padding:28px;max-width:440px;text-align:center}h1{font:600 24px Georgia,serif;margin:0 0 10px}a{display:inline-block;margin-top:14px;background:#b5646d;color:#fff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px}</style></head>
<body><div class="c"><h1>H\u1ECDc th\u1EED 3 ng\xE0y c\xF9ng t\u1EE5i m\xECnh</h1><p>${msg}</p><p>M\u1EB9 \u0111\u1EC3 l\u1EA1i s\u1ED1 Zalo \u0111\u1EC3 nh\u1EADn link h\u1ECDc th\u1EED mi\u1EC5n ph\xED nh\xE9.</p><a href="/qua">Nh\u1EADn link h\u1ECDc th\u1EED</a></div></body></html>`;
  return new Response(html, { status: 403, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
__name(locked, "locked");
async function gate(req, env, url) {
  const secret = env.TOKEN_SECRET;
  const c = cookies(req);
  const device = c[DEVICE] || rand();
  const headers = new Headers({ "cache-control": "no-store" });
  if (!c[DEVICE]) headers.append("set-cookie", setCookie(DEVICE, device, 365));
  const fromUrl = url.searchParams.get("t");
  if (fromUrl) {
    const p2 = await readToken(secret, fromUrl);
    if (!p2) return locked("none");
    if (!await seat(env, p2.id, device)) return locked("full");
    headers.append("set-cookie", setCookie(COOKIE, fromUrl, (p2.exp - Date.now()) / 864e5));
    url.searchParams.delete("t");
    headers.set("location", url.pathname + url.search + url.hash);
    return new Response(null, { status: 302, headers });
  }
  const p = await readToken(secret, c[COOKIE] || null);
  if (!p) return locked("none");
  if (!await seat(env, p.id, device)) return locked("full");
  const res = await env.ASSETS.fetch(req);
  const out = new Response(res.body, res);
  headers.forEach((v, k) => out.headers.append(k, v));
  out.headers.set("cache-control", "private, no-store");
  return out;
}
__name(gate, "gate");
async function issue(req, env, url, ctx) {
  const f = await req.formData();
  const zalo = String(f.get("zalo") || "").replace(/[\s.-]/g, "");
  const email = String(f.get("email") || "").trim();
  if (!/^(0|\+84)\d{9}$/.test(zalo)) return Response.json({ error: "zalo" }, { status: 400 });
  const link = env.TOKEN_SECRET ? `${url.origin}/hoc-thu?t=${await makeToken(env.TOKEN_SECRET)}` : `${url.origin}/hoc-thu`;
  if (env.LEAD_ENDPOINT && !f.get("nolog")) {
    const body = new URLSearchParams({ time: (/* @__PURE__ */ new Date()).toISOString(), zalo, email, source: String(f.get("source") || "qua"), book: link });
    ctx.waitUntil(fetch(env.LEAD_ENDPOINT, { method: "POST", body }).catch(() => {
    }));
  }
  return Response.json({ link }, { headers: { "cache-control": "no-store" } });
}
__name(issue, "issue");
async function video(req, env) {
  const range = req.headers.get("range");
  const m = range?.match(/^bytes=(\d*)-(\d*)$/);
  const headers = new Headers(req.headers);
  headers.delete("range");
  if (m) {
    headers.delete("if-none-match");
    headers.delete("if-modified-since");
  }
  const res = await env.ASSETS.fetch(new Request(req.url, { method: m ? "GET" : req.method, headers }));
  const out = new Headers(res.headers);
  out.set("accept-ranges", "bytes");
  if (!m || !m[1] && !m[2] || res.status !== 200) return new Response(res.body, { status: res.status, headers: out });
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  out.delete("content-length");
  if (start > end || start >= size) {
    out.set("content-range", `bytes */${size}`);
    return new Response(null, { status: 416, headers: out });
  }
  out.set("content-range", `bytes ${start}-${end}/${size}`);
  out.set("content-length", String(end - start + 1));
  return new Response(req.method === "HEAD" ? null : buf.slice(start, end + 1), { status: 206, headers: out });
}
__name(video, "video");
var worker_default = {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === "/api/hoc-thu" && req.method === "POST") return issue(req, env, url, ctx);
    if (env.TOKEN_SECRET && GATED.test(url.pathname)) return gate(req, env, url);
    if (url.pathname.startsWith("/video/")) return video(req, env);
    return env.ASSETS.fetch(req);
  }
};
var Seats = class {
  constructor(state) {
    this.state = state;
  }
  state;
  static {
    __name(this, "Seats");
  }
  async fetch(req) {
    const device = await req.text();
    const list = await this.state.storage.get("d") || [];
    if (list.includes(device)) return new Response("ok");
    if (list.length >= MAX_DEVICES) return new Response("full", { status: 403 });
    list.push(device);
    await this.state.storage.put("d", list);
    return new Response("ok");
  }
};

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-Dsd6IA/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-Dsd6IA/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  Seats,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
