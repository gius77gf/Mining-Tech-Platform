/* LA SCENA 3D NON SI MANGIA LA MEMORIA GRAFICA, UNA RICOSTRUZIONE DOPO L'ALTRA (16/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-memoria-3d.mjs [--porta=9410]
     node genesi-memoria-3d.mjs --controprova   (la mesh istanziata non si libera: DEVE fallire)

   PERCHÉ ESISTE. Ogni volta che si cambia un parametro la scena 3D si ricostruisce. I frammenti di roccia sono tre
   `InstancedMesh`, e il buffer con le posizioni delle copie è della MESH, non della geometria: three.js lo libera solo
   con `dispose()` sulla mesh. Liberando solo geometria e materiale restavano **tre buffer sulla scheda grafica a ogni
   ricostruzione** (289 → 470 dopo sessanta), la memoria grafica che si riempie un parametro dopo l'altro.
   COME MISURA. Conta i buffer, le texture e i programmi VIVI sulla scheda grafica (si avvolgono `createBuffer` e
   `deleteBuffer` di WebGL), fa cinque ricostruzioni per arrivare a regime e poi trenta: dopo, i buffer devono essere
   quelli di prima (al più due di scarto, il conto di three.js ne crea alcuni al primo disegno di un oggetto). Conta
   anche la memoria del programma, letta dal protocollo di debug dopo una raccolta forzata. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9410;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: la mesh istanziata che non si libera da sé (come prima del 16/12) */
const DIFETTI = [
  ["g.traverse(o=>{ if(o.isInstancedMesh) o.dispose(); if(o.geometry)o.geometry.dispose();", "g.traverse(o=>{ if(o.geometry)o.geometry.dispose();", "apps/genesi/genesi.html"],
  /* ⚠️ la correzione sta in DUE posti, e uno basta a tenere chiusa la perdita: rimettendo il difetto in uno solo la
     controprova non vedeva crescere i buffer (misurato). Si rimette in tutti e due. */
  ["chunkMeshes.forEach(im=>{ im.dispose(); im.geometry.dispose();", "chunkMeshes.forEach(im=>{ im.geometry.dispose();", "apps/genesi/genesi.html"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    /* ogni difetto si applica al SUO file */
    let t = corpo.toString("utf8"), toccato = false;
    for (const [a, b, f] of DIFETTI) {
      if (!p.endsWith(f || "apps/genesi/genesi.html")) continue;
      if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); toccato = true; }
    }
    if (toccato) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che trova la porta occupata e la RIUSA non fallisce, misura la copia
   di qualcun altro. */
const SEGNO = join(R, "__genesi-memoria-3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-memoria-3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--js-flags=--expose-gc"] });
let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => { prove++; if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };
const pg = await b.newPage({ viewport: { width: 1000, height: 700 } });
const err = []; pg.on("pageerror", (e) => err.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {}
  window.__gl = { buf: 0, tex: 0, prog: 0 };
  /* il contesto grafico perso (succede a SwiftShader sotto carico): da lì i conti non parlano più della scena */
  window.__persi = 0; addEventListener("webglcontextlost", () => { window.__persi++; }, true);
  for (const C of [WebGLRenderingContext, WebGL2RenderingContext]) { const P = C.prototype;
    for (const [cr, del, k] of [["createBuffer", "deleteBuffer", "buf"], ["createTexture", "deleteTexture", "tex"], ["createProgram", "deleteProgram", "prog"]]) {
      const c0 = P[cr], d0 = P[del]; P[cr] = function (...a) { const r = c0.apply(this, a); if (r) window.__gl[k]++; return r; }; P[del] = function (o) { if (o) window.__gl[k]--; return d0.call(this, o); }; } } });
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(300);
await pg.waitForTimeout(500);
await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(2500);
/* ⚠️ 16/12 — LA PRECONDIZIONE: un buffer grafico nasce quando la scena si DISEGNA, non quando la si costruisce. Nel giro
   del 16/12, sotto carico, il tocco sul 3D era arrivato prima che l'app fosse pronta: «prima» contava 12 buffer (la
   scena non disegnata) e «dopo» 287, e il banco accusava una perdita di 275. Si aspetta lo schermo 3D e una scena con i
   suoi buffer (al più 20 s, ritoccando il 3D); se non arrivano, nessun verdetto. */
let pronta3d = false;
for (let i = 0; i < 40 && !pronta3d; i++) {
  pronta3d = await pg.evaluate(() => document.body.classList.contains("scr-sim") && window.__gl.buf > 50).catch(() => false);
  if (!pronta3d) { if (i % 6 === 5) await pg.click('#bottomnav button[data-scr="sim"]').catch(() => {}); await pg.waitForTimeout(500); }
}
if (!pronta3d) {
  console.log(`\n⚠️ NON MISURATO: dopo 20 s lo schermo 3D non è disegnato (buffer ${await pg.evaluate(() => window.__gl.buf).catch(() => "?")}): nessun verdetto.`);
  await b.close(); srv.close(); process.exit(2);
}
/* ⚠️ la memoria del programma si legge dal protocollo di debug DOPO una raccolta forzata: `performance.memory` di Chromium
   senza un'opzione apposita è approssimato e aggiornato di rado — misurato: fermo a 19,3 MB per sessanta ricostruzioni
   in una sonda, e ballerino di 6–27 MB fra due giri identici in un'altra. Un numero che non si muove non è una misura. */
const cdp = await pg.context().newCDPSession(pg);
const stato = async () => { await cdp.send("HeapProfiler.collectGarbage"); await pg.waitForTimeout(300); await cdp.send("HeapProfiler.collectGarbage");
  const { usedSize } = await cdp.send("Runtime.getHeapUsage");
  return { ...(await pg.evaluate(() => window.__gl)), heap: usedSize }; };
/* ⚠️ 16/12 — LA MEMORIA SI LEGGE ASSESTATA. Subito dopo l'ultima ricostruzione restano per un attimo pezzi della scena
   precedente ancora raggiungibili (lavoro in volo, timer), e la lettura cade su un picco che due secondi dopo non c'è
   più: misurato, «dopo» 13,6 MB e due secondi più tardi 11,1 — SOTTO il «prima» di 11,9. Il giro del 16/12 ha accusato
   il prodotto di 7,69 MB per questo, e tre letture di fila davano 3,5, 5,9 e 6,9 MB: un numero che balla di due volte
   non è una perdita, è un righello che legge al momento sbagliato. Si legge ogni secondo finché due letture di fila
   distano meno di 0,15 MB (al più 15 s), e si DICHIARA se non si è assestata. */
let nonAssestata = 0;
const assestato = async () => { let s = await stato();
  for (let k = 0; k < 15; k++) { await pg.waitForTimeout(1000); const s2 = await stato(); if (Math.abs(s2.heap - s.heap) < 1.5e5) return s2; s = s2; }
  nonAssestata++; return s; };
const ricostruisci = async (n) => { for (let i = 0; i < n; i++) { await pg.evaluate(() => window.__genesi.rebuild()); await pg.waitForTimeout(250); } };
await ricostruisci(5);
const prima = await assestato();
await ricostruisci(30);
const dopo = await assestato();
if (nonAssestata) console.log(`  ⚠️ la memoria non si è assestata in 15 s (${nonAssestata} letture su 2): la riga sulla memoria del programma vale meno`);
console.log(`\n════════ Genesi: la scena 3D non si mangia la memoria grafica${CONTROPROVA ? " · controprova" : ""} ════════`);
console.log(`  [misura] dopo 5 ricostruzioni: buffer ${prima.buf}, texture ${prima.tex}, programmi ${prima.prog} · dopo altre 30: ${dopo.buf}, ${dopo.tex}, ${dopo.prog} · memoria del programma ${(prima.heap / 1e6).toFixed(1)} → ${(dopo.heap / 1e6).toFixed(1)} MB`);
dice(err.length === 0, "la pagina non solleva errori", err.slice(0, 2));
dice(prima.buf > 50, `si stanno contando davvero i buffer della scena (${prima.buf})`, prima.buf);
dice(dopo.buf - prima.buf <= 2, `⛔ trenta ricostruzioni non lasciano buffer sulla scheda grafica (${dopo.buf - prima.buf} in più; prima del 16/12 erano tre per ricostruzione)`, dopo.buf - prima.buf);
dice(dopo.tex - prima.tex <= 1 && dopo.prog - prima.prog <= 1, `né texture né programmi (${dopo.tex - prima.tex} e ${dopo.prog - prima.prog} in più)`, [dopo.tex - prima.tex, dopo.prog - prima.prog]);
/* ⚠️ 16/12 — NEL GIRO IL CONTESTO GRAFICO SI È PERSO e la controprova ha detto «non distingue»: buffer da 304 a 120 e
   programmi da 21 a 14 in trenta ricostruzioni, cioè oggetti che SPARISCONO — una ricostruzione non può togliere
   programmi. Con la scheda grafica simulata sotto carico (un giro che gira) il contesto si perde, e da lì i conti
   misurano il crollo, non la scena. Allora il banco non giudica: lo dichiara ed esce 2. */
const persi = await pg.evaluate(() => window.__persi);
if (persi > 0 || dopo.prog < prima.prog - 2) {
  console.log(`\n⚠️ NON MISURATO: il contesto grafico si è perso (${persi} volte; programmi ${prima.prog} → ${dopo.prog}). I conti di buffer e programmi non parlano più della scena: nessun verdetto.`);
  await b.close(); srv.close(); process.exit(2);
}
/* soglia stretta a 1 MB il 16/12: con la memoria letta assestata, tre giri di fila danno -0,06, -0,09 e -0,07 MB */
dice(dopo.heap - prima.heap < 1e6, `e la memoria del programma resta ferma (${((dopo.heap - prima.heap) / 1e6).toFixed(2)} MB)`, dopo.heap - prima.heap);
if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato il suo pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
