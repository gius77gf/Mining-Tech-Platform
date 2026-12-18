/* UN TOCCO SUI COMANDI PRINCIPALI DI GENESI RISPONDE SUBITO (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-tocco-risponde.mjs [--porta=9520]
     node genesi-tocco-risponde.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Il 18/12, misurando il primo 3D, è venuto fuori che un tocco può non dare nessun segno per due
   secondi: il lavoro pesante partiva prima che il browser disegnasse la schermata nuova. Quella misura è diventata
   `genesi-primo-3d`. Questa è la stessa domanda fatta ai comandi principali: Progetto 2D, Home, la tabella dei fori, la
   legge di sito, e il 3D la SECONDA volta (quando la scena è già pronta). Oggi rispondono tutti entro 50 ms; il banco
   esiste perché domani un calcolo pesante aggiunto a un bottone non passi in silenzio.

   CHE COSA PROVA, per ogni comando: dal tocco al primo fotogramma meno di 250 ms, e nessun blocco del programma
   (PerformanceObserver «longtask») oltre 300 ms nei due secondi dopo. Più: nessun errore di pagina. Le soglie sono larghe
   di proposito (la macchina del giro è carica): quello da distinguere è un blocco di secondi.
   ⚠️ Fuori di proposito: il PRIMO ingresso nel 3D (lo misura `genesi-primo-3d`), e i comandi che aprono una finestra
   del browser o scaricano un file (la pagina va in secondo piano e i fotogrammi si fermano per ragioni del browser). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { aspettaScena3D } from "./giro.mjs";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9520;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* IL DIFETTO DA RIMETTERE: un lavoro pesante (900 ms) prima di cambiare schermata — la forma del difetto del primo 3D */
const DIFETTI = [
  ["function setScreen(name, daIndietro){\n", "function setScreen(name, daIndietro){\n  { const _t=performance.now(); while(performance.now()-_t<900){} }\n"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/genesi.html")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa una porta occupata misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-tocco-risponde-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tocco-risponde-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

console.log(`\n════════ Genesi: un tocco sui comandi principali risponde subito${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 390, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(200);
await pg.waitForTimeout(1200);
await pg.evaluate(() => { window.__f = []; const g = () => { window.__f.push(performance.now()); requestAnimationFrame(g); }; requestAnimationFrame(g);
  window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({ type: "longtask" }); });
/* il primo ingresso nel 3D si fa PRIMA di misurare, e si aspetta la scena: da qui in poi il 3D è «la seconda volta» */
await pg.click('#bottomnav button[data-scr="sim"]'); await aspettaScena3D(pg); await pg.waitForTimeout(500);
const COMANDI = [
  ["Progetto 2D", '#bottomnav button[data-scr="design"]'],
  ["la tabella dei fori", "#ft-apri"],
  ["la legge di sito", "#sitoOpen"],
  ["Home", '#bottomnav button[data-scr="home"]'],
  ["3D (la seconda volta)", '#bottomnav button[data-scr="sim"]'],
  ["di nuovo Progetto 2D", '#bottomnav button[data-scr="design"]'],
];
for (const [nome, sel] of COMANDI) {
  await pg.keyboard.press("Escape").catch(() => {}); await pg.waitForTimeout(200);
  const c = await pg.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const t = performance.now(); e.click(); return t; }, sel);
  if (c === null) { nonMisurati.push(`${nome}: il comando (${sel}) non c'è nella pagina`); continue; }
  await pg.waitForTimeout(2000);
  const m = await pg.evaluate((t) => { const f = window.__f.find((x) => x > t); const L = window.__lt.filter(([s]) => s >= t - 5 && s < t + 2000).map((x) => x[1]);
    return { primo: f ? Math.round(f - t) : null, blocco: Math.round(Math.max(0, ...L)) }; }, c);
  dice(m.primo !== null && m.primo < 250 && m.blocco < 300, `${nome}: il primo fotogramma arriva dopo ${m.primo} ms (soglia 250) e nessun blocco supera ${m.blocco} ms (soglia 300)`, JSON.stringify(m));
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = COMANDI.length + 1;
console.log(`\nRisultato tocchi di Genesi che rispondono: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* il lavoro pesante sta nel cambio di schermata: cadono i quattro comandi della barra in basso; tabella e legge di
     sito non cambiano schermata e restano verdi, come gli errori */
  const attesi = 4;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: col difetto rimesso cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
