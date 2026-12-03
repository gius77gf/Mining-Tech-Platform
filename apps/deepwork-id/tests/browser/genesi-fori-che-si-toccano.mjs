/* DUE FORI CHE SI TOCCANO — TRASCINATI UNO SULL'ALTRO, COL MOUSE VERO (01/12).
   ───────────────────────────────────────────────────────
   Uso:
     node genesi-fori-che-si-toccano.mjs [--porta=8766]
     node genesi-fori-che-si-toccano.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Fino al 01/12 la distanza dal foro più vicino si calcolava solo per il foro SCELTO, nella sua
   scheda: due fori uno sull'altro (un trascinamento finito sul vicino, un doppio tocco, un file importato due
   volte) non li diceva nessuno, e contavano due volte carica, metri perforati e carica per ritardo. La regola
   (`foriCheSiToccano`) è provata in run-kpi; qui si prova il COLLEGAMENTO col gesto vero: si trascina un foro
   sopra un altro, e la scheda volata e la scheda del foro devono dirlo; e una maglia sana non deve guadagnare
   nessuna riga. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8766;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };
/* [file, cerca, sostituisci]: la scheda volata tace sulle coppie, e la scheda del foro non dice niente */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "    if(_t.coppie.length){", "    if(false){"],
  [PAGINA, "  const toccaTx=_tocchi.length ?", "  const toccaTx=false ?"],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  const perQui = CONTROPROVA ? DIFETTI.filter(([f]) => p.endsWith(f)) : [];
  if (perQui.length) { let t = corpo.toString("utf8");
    for (const [, a, b] of perQui) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8"); }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID. Un banco che trova la porta occupata e
   la RIUSA non fallisce: misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-fori-che-si-toccano-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-fori-che-si-toccano-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => {
  prove++;
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

async function apriDesign() {
  const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
  pg.__err = []; pg.on("pageerror", (e) => pg.__err.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const scadenza = Date.now() + 25000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
  await pg.waitForTimeout(300);
  await pg.click('#bottomnav button[data-scr="design"]');
  await pg.waitForTimeout(600);
  return pg; // tool 'fori' di partenza
}

async function puntoVero(pg, mx, my) {
  await pg.locator("#d2-canvas").scrollIntoViewIfNeeded();
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate(([mx, my]) => {
    const D2 = window.__genesi.D2, m = D2._m, c = document.getElementById("d2-canvas");
    return { x: (m.startX + mx * m.scale) / c.width, y: (m.faceY + my * m.scale) / c.height };
  }, [mx, my]);
  return { x: box.x + rel.x * box.width, y: box.y + rel.y * box.height };
}
console.log(`\n════════ Genesi: due fori che si toccano${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await apriDesign();
dice(pg.__err.length === 0, "la pagina non solleva errori", pg.__err.slice(0, 2));
const testoScheda = () => pg.evaluate(() => document.getElementById("d2-scheda").innerText);
/* una maglia sana non guadagna nessuna riga */
const sana = await testoScheda();
dice(sana.length > 200 && !/Fori che si toccano/i.test(sana), `la maglia di partenza non ha nessuna riga «Fori che si toccano» (scheda: ${sana.length} caratteri)`, sana.slice(0, 200));

/* il gesto vero: il secondo foro trascinato sopra il primo */
const holes0 = await pg.evaluate(() => window.__genesi.D2.holes.map((h) => ({ mx: h.mx, my: h.my })));
dice(holes0.length >= 2, `ci sono almeno due fori (letti: ${holes0.length})`, holes0.length);
const [h0, h1] = holes0;
const pDa = await puntoVero(pg, h1.mx, h1.my), pA = await puntoVero(pg, h0.mx, h0.my);
await pg.mouse.move(pDa.x, pDa.y); await pg.mouse.down(); await pg.waitForTimeout(100);
await pg.mouse.move((pDa.x + pA.x) / 2, (pDa.y + pA.y) / 2); await pg.waitForTimeout(80);
await pg.mouse.move(pA.x, pA.y); await pg.waitForTimeout(120); await pg.mouse.up(); await pg.waitForTimeout(400);
const dopo = await pg.evaluate(() => window.__genesi.D2.holes.slice(0, 2).map((h) => ({ mx: h.mx, my: h.my })));
const dist = Math.hypot(dopo[1].mx - dopo[0].mx, dopo[1].my - dopo[0].my);
dice(dist < 0.1, `il secondo foro è finito sopra il primo (distanza fra i centri ${dist.toFixed(3)} m)`, dopo);
const scheda = await testoScheda();
dice(/Fori che si toccano\s*1 coppia/i.test(scheda), "⛔ la scheda volata lo dice: «Fori che si toccano · 1 coppia»", (scheda.match(/Fori che si toccano[^\n]*\n?[^\n]*/i) || ["(assente)"])[0]);
const insp = await pg.evaluate(() => document.getElementById("d2-insp").innerText);
dice(/si tocca con il foro \d+/.test(insp), "⛔ e la scheda del foro trascinato dice con quale foro si tocca", insp.slice(0, 220));
if (process.argv.includes("--scatto")) await pg.locator("#d2-scheda").screenshot({ path: "/tmp/genesi-fori-che-si-toccano.png" });

if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato il suo testo nella pagina servita (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);
console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close();
srv.close();
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
