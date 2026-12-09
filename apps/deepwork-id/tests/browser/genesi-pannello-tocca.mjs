/* GENESI — I CAMPI DEL PANNELLO DEI PARAMETRI SI TOCCANO TUTTI, ANCHE IN FONDO (09/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-pannello-tocca.mjs [--porta=9799]
     node genesi-pannello-tocca.mjs --controprova   (rimette l'altezza di prima: DEVE cadere)

   PERCHÉ ESISTE. Da uno scatto a 1366×860, misurato poi: sul computer il pannello dei parametri del 3D parte a 60 px
   ed era alto `100vh − 200px`, quindi finiva a `100vh − 140`; la barra del tempo sta a 80 px dal fondo ed è alta
   ~105, cioè comincia a `100vh − 185`. È larga 920 px e centrata, quindi su ogni schermo più stretto di ~1450 px le
   due si sovrapponevano per ~45 px nell'angolo: il bordo destro del campo «Vento» (e di quelli che ci passano
   scorrendo) stava SOTTO il bottone ▶ della barra del tempo, e lì non si toccava. Nessun banco lo vedeva: quello
   dello schermo basso guarda che i comandi DELLA BARRA abbiano il loro centro, e infatti ce l'hanno — è il pannello a
   finirle sotto.

   LA DOMANDA, a 1280×720, 1366×860 e 1440×900: col 3D aperto si scorre il pannello dall'alto in fondo, e per ogni
   campo che in quel momento è VISIBILE dentro il pannello (non tagliato dal suo scorrimento) si chiede al browser
   chi sta al centro e chi sta a 4 px dal bordo destro: dev'essere il campo (o un suo figlio).
   ⚠️ Se il 3D non si apre, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9799;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [[PAGINA, "overflow-y:auto;box-shadow:0 0 40px rgba(255,171,0,.08),0 10px 34px rgba(0,0,0,.45)}", "overflow-y:auto;box-shadow:0 0 40px rgba(255,171,0,.08),0 10px 34px rgba(0,0,0,.45);max-height:calc(100vh - 200px)}"]];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) for (const [file, da, a] of DIFETTI) if (p.endsWith(file)) { const t = corpo.toString("utf8"); if (t.includes(da)) { colpiti.add(da); corpo = Buffer.from(t.split(da).join(a), "utf8"); } }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
const SEGNO = join(R, "__genesi-pannello-tocca-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-pannello-tocca-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); } };
console.log(`\n════════ Genesi: i campi del pannello dei parametri si toccano tutti${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const errori = [];
for (const [W, H] of [[1280, 720], [1366, 860], [1440, 900]]) {
  const ctx = await b.newContext({ viewport: { width: W, height: H } });
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2000);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  const dentro = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && getComputedStyle(document.getElementById("params")).display !== "none", null, { timeout: 15000 }).then(() => true, () => false);
  if (!dentro) { nonMisurati.push(`${W}×${H}: il 3D col pannello non si è aperto`); await ctx.close(); continue; }
  await pg.waitForTimeout(800);
  const r = await pg.evaluate(async () => {
    const P = document.getElementById("params"), coperti = new Map(), visti = new Set();
    for (let y = 0; ; y += 60) {
      P.scrollTop = y; await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f)));
      const pr = P.getBoundingClientRect();
      for (const x of P.querySelectorAll("input:not([type=hidden]):not([type=file]), select, textarea")) {
        const q = x.getBoundingClientRect(); if (q.width < 1 || q.height < 1) continue;
        if (q.top < pr.top + 2 || q.bottom > pr.bottom - 2) continue;                      // tagliato dallo scorrimento: non è visibile
        visti.add(x);
        for (const [px, py] of [[q.left + q.width / 2, q.top + q.height / 2], [q.right - 4, q.top + q.height / 2]]) {
          const e = document.elementFromPoint(px, py);
          if (!e || (e !== x && !x.contains(e))) coperti.set(x.id || x.name || "?", (e && ((e.closest("[id]") || e).id || e.tagName)) || "niente");
        }
      }
      if (P.scrollTop + P.clientHeight >= P.scrollHeight - 1) break;
    }
    const tl = document.getElementById("tl").getBoundingClientRect(), pr = P.getBoundingClientRect();
    return { visti: visti.size, coperti: [...coperti].map(([a, b]) => a + "→" + b), fondo: Math.round(pr.bottom), tl: Math.round(tl.top) };
  });
  dice(r.visti >= 10 && r.coperti.length === 0, `⛔ ${W}×${H}: ${r.visti} campi del pannello guardati scorrendolo tutto, nessuno coperto (pannello fino a ${r.fondo} px, barra del tempo da ${r.tl})`, JSON.stringify(r));
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 4;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato pannello dei parametri toccabile (Genesi): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (tre schermi, gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)` : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
