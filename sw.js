/* Site sem internet. O sw.js é gerado por gera-offline.py a partir do sw-base.js: não edite o sw.js. */
const V = "16", ARQ = {"index.html":"836b9d0513","dados.js":"99357599de","maison.js":"416c55eb77","cabelo.js":"b85fcb65d2","site.webmanifest":"123437cf9c","icone-180.png":"b9bb81a15d","icone-192.png":"6c53061ced","icone-512.png":"76610c7ddc","fontes/julius.woff2":"964362fd7e","fontes/outfit.woff2":"6c18d579fd","frascos/argan.webp":"e235d07fef","frascos/blue.webp":"5f38f29012","frascos/brilho.webp":"d7c509da65","frascos/cacau.webp":"59e9fa52b0","frascos/capsitrat.webp":"700fbdf939","frascos/color.webp":"0afee90077","frascos/detox.webp":"af53897919","frascos/fusion.webp":"19af1f633a","frascos/ginkgo.webp":"1fa23f1394","frascos/hombre.webp":"49686c52d9","frascos/hydra.webp":"2093dc7617","frascos/leite.webp":"ffec2a2d0a","frascos/lumina.webp":"c849fc06b2","frascos/miss.webp":"2db7af9503","frascos/ms.webp":"f55147cbf6","frascos/mv-beach.webp":"1d080d7ae7","frascos/mv-blond.webp":"16fa4b5a1c","frascos/mv-curls.webp":"cebb141cf4","frascos/mv-detox.webp":"4f142ed3e2","frascos/mv-essenciais.webp":"ac2dae82ae","frascos/mv-final.webp":"d53abdbb04","frascos/mv-home.webp":"4437744849","frascos/mv-lebain.webp":"efb5783349","frascos/mv-luxury.webp":"09449a840b","frascos/mv-minis.webp":"eb413368c2","frascos/mv-nforce.webp":"4b8ed4ef7c","frascos/mv-novos.webp":"bf53d8e16a","frascos/mv-omega.webp":"0b43065499","frascos/mv-perfumes.webp":"e14ac3334a","frascos/mv-po.webp":"30f8d24941","frascos/mv-protein.webp":"6d4f454a1c","frascos/mv-purificante.webp":"175ff49634","frascos/mv-tonicos.webp":"696060b465","frascos/mv-touch.webp":"d02a2f3c65","frascos/mv-vegan.webp":"af3290bb85","frascos/mv-vegetais.webp":"bb388870fd","frascos/mv-vitaminas.webp":"b1165b7003","frascos/oleos.webp":"ca67ef115c","frascos/oleosas.webp":"22042ac0e4","frascos/ouro.webp":"a404e1e78b","frascos/plastica.webp":"004faef1cb","frascos/po.webp":"16dd30960a","frascos/progressiva.webp":"05632ce076","frascos/queratina.webp":"2df59ddee5","frascos/repair.webp":"4fcd2a5bfd","frascos/sos.webp":"8a85c49e52","frascos/styling.webp":"0619149346","frascos/termo.webp":"57cc9d293f","frascos/theraplex.webp":"696bf2d498","frascos/trend.webp":"8dd14b6c75","frascos/tutano.webp":"02c7b77632","frascos/ultra.webp":"7cdc62b87b","frascos/uniq.webp":"e0bffa9095","img/ana-paula.webp":"a3acc9f150","img/argan.webp":"a60eddf1f5","img/blue.webp":"c5f34c9f29","img/brilho.webp":"20c1f75f16","img/cacau.webp":"ebcfe35166","img/cachos.webp":"baf98ea55a","img/capa.webp":"48f3a76656","img/capsitrat.webp":"b1bdff042e","img/cleusa.webp":"5d7745170f","img/color.webp":"b9aa80933f","img/detox.webp":"45bf6b0e61","img/escura.webp":"06bcc48071","img/fusion.webp":"9230884714","img/ginkgo.webp":"f4cd74b7da","img/hombre.webp":"35c323c019","img/hydra.webp":"d4350e5326","img/leite.webp":"d9a2318e11","img/logo-mono.webp":"62b0d2e2e4","img/logo-nome.webp":"cb0a530d67","img/lumina.webp":"9c88a56566","img/maison.webp":"c0e413941f","img/mirra.webp":"0fafa935f4","img/miss.webp":"48b6840d99","img/morena.webp":"559cb915d4","img/ms.webp":"4ead373bc9","img/mv-beach.webp":"ffcbc926cd","img/mv-blond.webp":"47e1bd9321","img/mv-capa.webp":"fe3f4eaa22","img/mv-curls.webp":"5ee987d101","img/mv-detox.webp":"800e71e35d","img/mv-essenciais.webp":"d9dfd065d2","img/mv-final.webp":"21418aee14","img/mv-home.webp":"1113576bb9","img/mv-lebain.webp":"2c78dbeffd","img/mv-luxury.webp":"a2253bace3","img/mv-minis.webp":"86060b51cb","img/mv-morena.webp":"2028ff6387","img/mv-nforce.webp":"85421f292b","img/mv-novos.webp":"ce41f77aa0","img/mv-omega.webp":"6873954437","img/mv-perfumes.webp":"32ed680183","img/mv-po.webp":"9794d39242","img/mv-protein.webp":"fbb3e20cd9","img/mv-purificante.webp":"df01e7f07e","img/mv-tonicos.webp":"a9f662e67f","img/mv-touch.webp":"2f5678d33e","img/mv-vegan.webp":"0f3d637d6c","img/mv-vegetais.webp":"047a0aa3f3","img/mv-vitaminas.webp":"109594d39a","img/nayara.webp":"28072a1382","img/oleos.webp":"9d96ab2e42","img/oleosas.webp":"005d52b15d","img/ondas.webp":"4e9d84e697","img/ouro.webp":"45e7161a1e","img/plastica.webp":"f8f8614f0d","img/po.webp":"7e6eb43c20","img/priscila-alcantara.webp":"d37a7bba72","img/priscila.webp":"c92238bdb0","img/progressiva.webp":"cad948484e","img/queratina.webp":"4bbd4adc42","img/repair.webp":"ee680c50b4","img/sos.webp":"ee6bc5394c","img/styling.webp":"6defb6db94","img/termo.webp":"cefed75558","img/theraplex.webp":"96d342885e","img/trend.webp":"e7ed94cac2","img/tutano.webp":"184a14298f","img/ultra.webp":"5f9181581b","img/uniq.webp":"aafffabfc5"};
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
