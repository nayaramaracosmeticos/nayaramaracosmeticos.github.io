/* Site sem internet. O sw.js é gerado por gera-offline.py a partir do sw-base.js: não edite o sw.js. */
const V = "__V__", ARQ = __ARQ__;
/* cada arquivo é guardado com o hash no endereço: se não mudou, não baixa de novo */
const NOME = "nayara-mara", raiz = self.registration.scope, chave = f => raiz + f + "?h=" + ARQ[f];
const base = ["index.html", ...Object.keys(ARQ).filter(f => /\.js$|^fontes\/|logo-/.test(f) && f !== "index.html")];

async function guarda(f) {
  const c = await caches.open(NOME), k = chave(f);
  if (await c.match(k)) return;
  const r = await fetch(k, { cache: "no-cache" });
  if (!r.ok) throw new Error(f + " " + r.status);
  await c.put(k, r);
}
async function guardaTudo() {
  const fila = Object.keys(ARQ); let falhas = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { for (let f; (f = fila.shift());) await guarda(f).catch(() => falhas++); }));
  return !falhas;
}
self.addEventListener("install", e => e.waitUntil(Promise.all(base.map(guarda)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

let baixando = null;
self.addEventListener("message", e => {
  if (e.data !== "guardar") return;
  baixando ??= guardaTudo().finally(() => baixando = null);
  e.waitUntil(baixando.then(async ok => {
    /* só joga fora as versões antigas depois de ter tudo o que é novo */
    if (ok) { const c = await caches.open(NOME), vale = new Set(Object.keys(ARQ).map(chave)); for (const r of await c.keys()) if (!vale.has(r.url)) await c.delete(r); }
    e.source?.postMessage(ok ? "guardado" : "incompleto");
  }));
});

const doCache = async f => (await caches.open(NOME)).match(chave(f));
/* página: a mais nova se a internet responder em 4 s; senão, a guardada */
async function pagina(req) {
  const salva = await doCache("index.html"), rede = fetch(req.url, { cache: "no-cache" }).then(r => { if (!r.ok) throw r.status; return r; });
  if (!salva) return rede;
  return Promise.race([rede, new Promise((_, n) => setTimeout(n, 4000))]).catch(() => { rede.catch(() => {}); return salva; });
}
async function arquivo(req, f, v) {
  const salvo = await doCache(f);
  if (salvo && (!v || v === V)) return salvo;
  try { return await fetch(req); } catch (x) { if (salvo) return salvo; throw x; }
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || !u.href.startsWith(raiz) || u.searchParams.has("h")) return;
  const f = u.href.slice(raiz.length).split(/[?#]/)[0];
  if (f === "" || f === "index.html") e.respondWith(pagina(e.request));
  else if (ARQ[f]) e.respondWith(arquivo(e.request, f, u.searchParams.get("v")));
});
