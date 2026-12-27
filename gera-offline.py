"""Rode depois de qualquer mudança no site: python3 gera-offline.py
Refaz o sw.js com a lista de arquivos guardados no aparelho. Só o que mudou é baixado de novo."""
import hashlib, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
FORA = {"img/logo-claro.webp", "img/final.webp"}
arq = ["index.html", "dados.js", "maison.js", "cabelo.js", "site.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png"]
for d in ("fontes", "frascos", "img"):
    arq += sorted(f"{d}/{f}" for f in os.listdir(d) if f"{d}/{f}" not in FORA)
h = {f: hashlib.sha256(open(f, "rb").read()).hexdigest()[:10] for f in arq}
v = set(re.findall(r"\?v=(\d+)", open("index.html").read())); assert len(v) == 1, v
base = open("sw-base.js").read()
open("sw.js", "w").write(base.replace("__V__", v.pop()).replace("__ARQ__", json.dumps(h, separators=(",", ":"))))
print(len(arq), "arquivos,", round(sum(os.path.getsize(f) for f in arq) / 1e6, 1), "MB")
