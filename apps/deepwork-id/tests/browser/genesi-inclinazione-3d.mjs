/* GENESI — L'INCLINAZIONE DEI FORI NEL 3D: IL PIEDE VA VERSO LA FACCIA LIBERA.
     node genesi-inclinazione-3d.mjs [--porta=9027]
     node genesi-inclinazione-3d.mjs --controprova   (rimette il difetto: DEVE cadere)

   Segnalato dal fondatore il 29/11: «l'inclinazione del foro va verso l'interno del fronte, quando in realtà dovrebbe
   andare all'esterno». Misurato: nel 3D (vista raggi-X) ogni foro ruotava di −θ attorno all'asse x, e con la faccia
   libera verso z negativo il piede finiva L·sin θ DENTRO il banco. La pianta 2D e il DXF mettevano già il piede verso la
   faccia (`my` minore, `scostamentoPiedeForo`): sbagliava solo il 3D.

   Il banco chiede alla SCENA dove sta il piede di ogni foro (`__genesi.scena3d.fori3d`: colletto e piede nel mondo),
   con la volata inclinata a 12°.
   ⚠️ PRECONDIZIONE: se il 3D non si apre, o non ci sono fori, lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: la LUNGHEZZA del foro inclinato. Il 3D usa altezza + sottoperforazione lungo l'asse
   (quindi un foro inclinato arriva meno in basso), la pianta usa la profondità: è una domanda di geometria del
   progetto, non di direzione, e qui non è giudicata. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9027;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "if(_incl) g.rotation.x=_incl*Math.PI/180;", "if(_incl) g.rotation.x=-_incl*Math.PI/180;"],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    const perQui = DIFETTI.filter(([file]) => p.endsWith(file));
    if (perQui.length) {
      let t = corpo.toString("utf8");
      for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
      corpo = Buffer.from(t, "utf8");
    }
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-incl3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-incl3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

const INCL = 12;
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, incl: 12 };
console.log(`\n════════ Genesi: l'inclinazione dei fori nel 3D${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 1100, height: 760 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = [], avvisi = []; pg.on("pageerror", (e) => errori.push(e.message)); pg.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") avvisi.push(m.text()); });
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2000);
await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
const su = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.scena3d, null, { timeout: 12000 }).then(() => true).catch(() => false);
if (!su) nonMisurati.push("«Simula questa volata» non ha portato al 3D (o la scena non risponde)");
else {
  await pg.waitForTimeout(800);
  const f = await pg.evaluate(() => { window.__genesi.seek(0); return window.__genesi.scena3d.fori3d; });
  const L = D.prof + D.sub, atteso = L * Math.sin(INCL * Math.PI / 180);
  if (!f || !(f.n > 0)) nonMisurati.push("nel 3D non ci sono fori da guardare: " + JSON.stringify(f));
  else {
    dice(f.inclinati === f.n, `con la volata inclinata a ${INCL}° tutti i ${f.n} fori del 3D sono inclinati (letti ${f.inclinati})`, JSON.stringify(f));
    dice(f.versoFaccia === f.n && f.dentroBanco === 0,
      `⛔ il piede di ogni foro va verso la faccia libera: ${f.versoFaccia} verso la faccia, ${f.dentroBanco} dentro il banco — prima andavano tutti dentro il banco`, JSON.stringify(f), "verso");
    const scarto = Math.max(...f.avanti.map((x) => Math.abs(x - atteso)));
    dice(scarto < 0.01, `e di quanto: L·sin θ = ${atteso.toFixed(3)} m (L = altezza + sottoperforazione = ${L} m), scarto massimo ${scarto.toFixed(4)} m`, JSON.stringify(f.avanti.slice(0, 6)), "verso");
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori[0] || "");

const ATTESE = 4;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato inclinazione dei fori nel 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["verso"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
