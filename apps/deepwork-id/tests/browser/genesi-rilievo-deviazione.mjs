/* GENESI — IL RILIEVO DI DEVIAZIONE DEI FORI IMPORTATO: IL RIEPILOGO È DELLA VOLATA, NON DEL FILE (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-rilievo-deviazione.mjs [--porta=9867]
     node genesi-rilievo-deviazione.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. L'import del rilievo boretrack («📡 Importa rilievo deviazione fori») non era premuto da nessun banco.
   Premuto con un file vero — quattro fori, uno dei quali (99) il progetto non ha, e una riga illeggibile — diceva
   «massima 0,71 m su 4 fori»: la massima era quella del foro 99, cioè di un foro che non è di questa volata. E la
   riga illeggibile si contava «1 righe scartate».

   LE DOMANDE, a 1366×860, aprendo una volata salvata da 24 fori e importando il rilievo:
     · il riepilogo della deviazione è sui 3 fori che hanno trovato il loro foro (media 0,25, massima 0,30 m), non sui
       4 del file;
     · la riga di testa dice la riga scartata al singolare e che il foro senza progetto è lasciato fuori dalla media;
     · (16/12) sotto, quale riga è rimasta fuori e perché: «riga 4» perché dx_m non si legge («boh») — prima solo il conto;
     · i fori senza una riga di rilievo restano «senza rilievo» (nessun burden inventato);
     · l'avviso rosso «Da verificare prima dell'uso in cava» c'è (la convenzione degli assi non è confermata);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9867;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — la media su tutte le righe del file, il plurale scritto a mano */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "deviazioneStatistiche(r.usate);", "deviazioneStatistiche(csv.righe);"],
  [PAGINA, "' · '+_ricPlur(csv.scartate,'riga scartata','righe scartate')", "' · '+csv.scartate+' righe scartate'"],
  /* 16/12 — la riga che dice QUALE riga è rimasta fuori, e perché, spenta */
  [PAGINA, "+((csv.persi||[]).length?'<div", "+(false&&(csv.persi||[]).length?'<div"],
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
const SEGNO = join(R, "__genesi-rilievo-dev-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-rilievo-dev-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il rilievo di deviazione dei fori importato${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForFunction(() => window.__genesi && window.__genesi.D2 && window.__genesi.D2.holes.length === 24, null, { timeout: 15000 }).catch(() => {});
const CSV = "foro;dx_m;dy_m\n1;0.20;0.10\n2;-0.30;0.05\n3;boh;0.1\n4;0.1;0.2\n99;0.5;0.5\n";
await pg.setInputFiles("#rilievoDevFile", { name: "rilievo.csv", mimeType: "text/csv", buffer: Buffer.from(CSV, "utf8") });
await pg.waitForFunction(() => /Rilievo importato/.test((document.getElementById("d2-rilievo-esito") || {}).innerText || ""), null, { timeout: 8000 }).catch(() => {});
const m = await pg.evaluate(() => { const box = document.getElementById("d2-rilievo-esito"); if (!box) return null;
  const testo = box.innerText.replace(/\s+/g, " ");
  const stat = ((box.querySelector('b[style*="--cu"]') || {}).parentElement || {}).textContent || "";
  return { testo, stat: stat.replace(/\s+/g, " "), senza: (testo.match(/senza rilievo/g) || []).length }; });
if (!m || !/Rilievo importato/.test(m.testo)) nonMisurati.push("il rilievo non è stato importato: il riquadro non si è riempito");
else {
  dice(/media 0,25 m · massima 0,30 m su 3 fori/.test(m.stat), "⛔ il riepilogo della deviazione è sui 3 fori che hanno trovato il loro foro (media 0,25, massima 0,30 m), non sui 4 del file", m.stat);
  dice(/4 fori misurati · 1 riga scartata · 1 senza foro nel progetto, lasciato fuori dalla media/.test(m.testo), "⛔ la riga di testa: «1 riga scartata» al singolare, e il foro senza progetto lasciato fuori dalla media", m.testo.slice(0, 400));
  dice(/1 riga del file non è entrata: «riga 4» perché dx_m non si legge \(«boh»\)/.test(m.testo), "⛔ (16/12) e quale riga è rimasta fuori, col suo numero nel file e la cella che la ferma (prima solo «1 riga scartata»)", m.testo.slice(0, 400));
  dice(m.senza === 21, "i 21 fori senza una riga di rilievo restano «senza rilievo» (nessun burden inventato)", m.senza);
  dice(/Da verificare prima dell'uso in cava/.test(m.testo), "l'avviso rosso sulla convenzione degli assi c'è", m.testo.slice(0, 120));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 6;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato rilievo di deviazione in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
