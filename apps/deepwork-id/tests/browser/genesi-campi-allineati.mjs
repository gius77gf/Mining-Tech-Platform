/* GENESI — LE CASELLE DEL PROGETTO 2D STANNO SULLA STESSA LINEA, ANCHE QUANDO UN'ETICHETTA VA A CAPO (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-campi-allineati.mjs [--porta=9776]
     node genesi-campi-allineati.mjs --controprova   (rimette il difetto: DEVE cadere)

   PERCHÉ ESISTE. Nel modulo del Progetto 2D i campi stanno a due per riga. A 320 px «Errore al colletto (m)» va a
   capo e la sua casella scendeva di 12 px rispetto a «Sottoperf. (m)» accanto: misurato con tutte le sezioni aperte,
   1 coppia storta su 13 a 320 px, 0 a 390 e 430. Ora `.dc-f` mette la casella in fondo alla sua cella.
   LA DOMANDA, a 320, 390 e 430 px con tutte le sezioni aperte: in ogni riga del modulo le caselle hanno lo stesso
   bordo alto (entro 2 px). Il banco dice anche quante righe ha guardato.
   ⚠️ La precondizione: se il modulo non si apre o le righe a due sono meno di 10, il banco lo dichiara. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9776;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `.dc-f{display:flex;flex-direction:column;gap:4px;justify-content:flex-end}`, `.dc-f{display:flex;flex-direction:column;gap:4px}`],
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
const SEGNO = join(R, "__genesi-campi-allineati-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-campi-allineati-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: le caselle del Progetto 2D sulla stessa linea${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const pg = await b.newPage({ viewport: { width: 320, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForTimeout(2500);
await pg.evaluate(() => document.querySelectorAll(".dc-sec.closed").forEach((s) => s.classList.remove("closed")));
const misura = () => pg.evaluate(() => { let coppie = 0, storte = 0; const es = [];
  for (const g of document.querySelectorAll(".dc-grid")) {
    const fs = [...g.children].filter((c) => c.classList.contains("dc-f") && c.offsetParent), righe = {};
    for (const f of fs) { const k = Math.round(f.getBoundingClientRect().top); (righe[k] = righe[k] || []).push(f); }
    for (const r of Object.values(righe)) if (r.length > 1) { coppie++;
      const tops = r.map((f) => { const i = f.querySelector("input,select"); return i ? Math.round(i.getBoundingClientRect().top) : null; }).filter((x) => x !== null);
      if (Math.max(...tops) - Math.min(...tops) > 2) { storte++; es.push(r.map((f) => (f.querySelector("span") || {}).textContent).join(" | ")); } } }
  return { coppie, storte, es }; });
for (const w of [320, 390, 430]) {
  await pg.setViewportSize({ width: w, height: 800 }); await pg.waitForTimeout(400);
  const m = await misura();
  if (m.coppie < 10) { nonMisurati.push(`${w} px: solo ${m.coppie} righe a due caselle`); continue; }
  dice(m.storte === 0, `⛔ ${w} px: le caselle di ogni riga sono sulla stessa linea (${m.coppie} righe guardate, ${m.storte} storte${m.es.length ? ": " + m.es.join(" · ") : ""})`, JSON.stringify(m));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 4;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato caselle allineate di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
