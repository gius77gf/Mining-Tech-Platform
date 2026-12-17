/* GENESI — LE ETICHETTE DELLE ISOCRONE NON COPRONO I FORI (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-isocrone-etichette.mjs [--porta=9857]
     node genesi-isocrone-etichette.mjs --controprova   (rimette la scelta vecchia: DEVE cadere)

   PERCHÉ ESISTE. Accese le isocrone nella pianta 2D, «120 ms» veniva posato guardando il CENTRO dell'etichetta
   (`|dx|<38 && |dy|<15` da ogni foro), mentre l'etichetta è un rettangolo ruotato lungo la curva e il foro un cerchio
   col suo raggio. Misurato intercettando la tela: 12 etichette su 24 sopra un foro a 10 ms, 14 su 23 a 20 ms, 6 su 11
   a 50 ms, 1 su 5 al passo automatico — e il numero del foro, sotto, non si leggeva. Spostandole senza criterio
   finivano sulla linea del fronte o sopra «S 3,5 m · B 3,0 m». Adesso: un posto libero dentro la pianta se c'è,
   altrimenti dove la curva tocca il fronte, appena sopra, evitando le due scritte.

   COME SI MISURA: la tela si intercetta (`roundRect` col font delle etichette dà i quattro vertici ruotati; `arc` dà
   i fori; `fillText` dà le due scritte del fronte, il loro rettangolo col `measureText` della tela). Per ogni larghezza
   (1366 e 390) e ogni passo (automatico, 10, 20, 50 ms):
     · nessuna etichetta tocca un foro, un'altra etichetta o le scritte del fronte, e nessuna esce dalla tela;
     · almeno un'etichetta c'è (un banco che non ne trova nessuna non ha guardato niente).
   ⚠️ Le frecce di primo movimento NON sono un ostacolo: fra due file di fori occupano tutto lo spazio, e l'etichetta
   (fondo pieno, scritta dopo di loro) sopra una freccia si legge; sopra un foro no.
   ⏱️ E una terza domanda, stesso giorno: nessun pezzo di isocrona staccato sotto i 12 px. A 390 px il confine della
   maschera del campo diventava una scala e lasciava 25 pezzetti a 10 ms (`senzaFrammenti`); a 1366 nessuno. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9857;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — la scelta vecchia (il centro contro una scatola fissa) e le
   due scritte del fronte non più riservate. */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "      if(!pr || !dentroTela(pr) || poligonoSovrapposto(pr, { cerchi:cerchiFori, poligoni:messe })) continue;",
           "      if(pos.some(p=>Math.abs(p[0]-c.cx)<38 && Math.abs(p[1]-c.cy)<15)) continue;"],
  [PAGINA, "      if(g.bassa){ ctx.save();", "      if(false){ ctx.save();"],
  [PAGINA, "  for(let k=0;k<segs.length;k++) segs[k]=senzaFrammenti(segs[k], 12);\n", ""],
  /* 17/12 — la tendina del passo staccata: le quattro misure diventano quattro volte il passo automatico */
  [PAGINA, "D2.isoStep=Math.max(0,+$('dlIsoStep').value||0);", "D2.isoStep=D2.isoStep;"],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    let t = null;
    for (const [file, da, a] of DIFETTI) {
      if (!p.endsWith(file)) continue;
      if (t === null) t = corpo.toString("utf8");
      if (t.includes(da)) { colpiti.add(da); t = t.split(da).join(a); }
    }
    if (t !== null) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-isocrone-etichette-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-isocrone-etichette-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: le etichette delle isocrone non coprono i fori${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const INTERCETTA = () => {
  const P = CanvasRenderingContext2D.prototype; window.__et = []; window.__fori = []; window.__testi = [];
  const tela = (c) => c.canvas && c.canvas.id === "d2-canvas";
  const T = (m, a, b) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f];
  const rr = P.roundRect;
  P.roundRect = function (x, y, w, h) { if (tela(this) && /9\.5px/.test(this.font)) { const m = this.getTransform();
      window.__et.push([[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => T(m, a, b))); } return rr.apply(this, arguments); };
  const ar = P.arc;
  P.arc = function (x, y, r) { if (tela(this) && r >= 4 && r <= 12) { const m = this.getTransform(); const [cx, cy] = T(m, x, y);
      window.__fori.push([cx, cy, r * Math.hypot(m.a, m.b)]); } return ar.apply(this, arguments); };
  window.__curve = []; const bp = P.beginPath, mt = P.moveTo, lt = P.lineTo, st = P.stroke;
  P.beginPath = function () { this.__path = []; return bp.apply(this, arguments); };
  P.moveTo = function (x, y) { this.__last = [x, y]; return mt.apply(this, arguments); };
  P.lineTo = function (x, y) { if (this.__path && this.__last) this.__path.push([this.__last[0], this.__last[1], x, y]); this.__last = [x, y]; return lt.apply(this, arguments); };
  P.stroke = function () { if (tela(this) && Math.abs(this.lineWidth - 1.5) < 0.01 && this.shadowBlur === 5 && this.__path) window.__curve.push(this.__path.slice()); return st.apply(this, arguments); };
  const ft = P.fillText;
  P.fillText = function (t, x, y) { if (tela(this) && (t === "FRONTE — faccia libera" || /^S .* · B /.test(t))) { const m = this.getTransform(), w = this.measureText(t).width;
      const x0 = this.textAlign === "right" ? x - w : this.textAlign === "center" ? x - w / 2 : x;
      window.__testi.push([[x0, y - 11], [x0 + w, y - 11], [x0 + w, y + 3], [x0, y + 3]].map(([a, b]) => T(m, a, b))); } return ft.apply(this, arguments); };
};
const CONTA = () => {
  const n = (P) => P.length;
  const dentro = (px, py, poly) => { let c = false; for (let i = 0, j = n(poly) - 1; i < n(poly); j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; };
  const dSeg = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; const t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l)) : 0;
    return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy); };
  const proj = (P, ax) => { const v = P.map((p) => p[0] * ax[0] + p[1] * ax[1]); return [Math.min(...v), Math.max(...v)]; };
  const sat = (A, B) => { for (const P of [A, B]) for (let i = 0; i < n(P); i++) { const a = P[i], b = P[(i + 1) % n(P)], ax = [a[1] - b[1], b[0] - a[0]];
      const [p1, p2] = proj(A, ax), [q1, q2] = proj(B, ax); if (p2 <= q1 || q2 <= p1) return false; } return true; };
  // il cerchio più piccolo per ogni centro: il corpo del foro (gli anelli di contorno sono decorazioni)
  const fori = []; for (const f of window.__fori) { const g = fori.find((q) => Math.hypot(q[0] - f[0], q[1] - f[1]) < 2); if (!g) fori.push(f.slice()); else g[2] = Math.min(g[2], f[2]); }
  const cv = document.getElementById("d2-canvas"); const et = window.__et; const male = [];
  et.forEach((E, i) => {
    const txt = `etichetta ${i + 1}`;
    if (fori.some((f) => dentro(f[0], f[1], E) || E.some((a, k) => dSeg(f[0], f[1], a, E[(k + 1) % 4]) < f[2]))) male.push(txt + " su un foro");
    if (et.some((F, j) => j > i && sat(E, F))) male.push(txt + " su un'altra etichetta");
    if (window.__testi.some((Q) => sat(E, Q))) male.push(txt + " su una scritta del fronte");
    if (E.some(([x, y]) => x < 0 || y < 0 || x > cv.width || y > cv.height)) male.push(txt + " fuori dalla tela");
  });
  // i pezzi CONNESSI di ogni curva (estremi che combaciano entro mezzo pixel) e quanti sono sotto i 12 px
  let pezziCorti = 0, curve = 0;
  for (const sg of window.__curve) { curve++; const nn = sg.length, par = [...Array(nn).keys()]; const rd = (i) => par[i] === i ? i : (par[i] = rd(par[i]));
    const k = (x, y) => Math.round(x * 2) + "," + Math.round(y * 2), m = new Map();
    sg.forEach((q, i) => { for (const kk of [k(q[0], q[1]), k(q[2], q[3])]) { if (m.has(kk)) par[rd(i)] = rd(m.get(kk)); else m.set(kk, i); } });
    const L = new Map(); sg.forEach((q, i) => { const r = rd(i); L.set(r, (L.get(r) || 0) + Math.hypot(q[2] - q[0], q[3] - q[1])); });
    for (const v of L.values()) if (v < 12) pezziCorti++; }
  return { etichette: et.length, fori: fori.length, testi: window.__testi.length, male, pezziCorti, curve };
};

for (const [W, H] of [[1366, 860], [390, 844]]) {
  console.log(`\n  ── ${W}×${H} ──`);
  const ctx = await b.newContext({ viewport: { width: W, height: H } });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript(INTERCETTA);
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const r = document.getElementById("dlIso"); if (r) r.click(); });
  await pg.waitForTimeout(400);
  const curvePer = {};
  for (const v of ["0", "10", "20", "50"]) {
    await pg.evaluate(() => { window.__et = []; window.__fori = []; window.__testi = []; window.__curve = []; });
    await pg.selectOption("#dlIsoStep", v).catch(() => {});
    await pg.waitForTimeout(500);
    const r = await pg.evaluate(CONTA);
    const passo = v === "0" ? "automatico" : v + " ms";
    if (!r.fori) { nonMisurati.push(`${W} px, passo ${passo}: nessun foro intercettato sulla tela`); continue; }
    curvePer[v] = r.curve;
    dice(r.male.length === 0, `⛔ ${W} px, passo ${passo}: nessuna delle ${r.etichette} etichette copre un foro, un'altra etichetta o le scritte del fronte, né esce dalla tela`, r.male.slice(0, 4).join(" · "));
    dice(r.etichette >= 1, `${W} px, passo ${passo}: almeno un'etichetta c'è (${r.etichette})`, JSON.stringify(r));
    dice(r.curve >= 1 && r.pezziCorti === 0, `${W} px, passo ${passo}: nessun pezzo di isocrona staccato sotto i 12 px (${r.curve} curve)`, `${r.pezziCorti} pezzi corti`);
  }
  /* ⏱️ 17/12 — e il passo scelto CAMBIA il disegno: senza questa prova, una tendina staccata farebbe misurare quattro
     volte il passo automatico e ogni riga qui sopra resterebbe verde (la scelta passa da un `.catch` che tace). */
  dice(curvePer["10"] > curvePer["20"] && curvePer["20"] > curvePer["50"],
    `⛔ ${W} px: il passo scelto cambia il disegno — più curve a 10 ms che a 20, più a 20 che a 50 (${curvePer["10"]} · ${curvePer["20"]} · ${curvePer["50"]})`, JSON.stringify(curvePer));
  dice(errori.length === 0, `${W} px: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

await b.close(); srv.close();
const ATTESE = 28;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato etichette delle isocrone di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 larghezze × 4 passi × 3, più il passo che cambia il disegno e gli errori)`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 4 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la scelta vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
