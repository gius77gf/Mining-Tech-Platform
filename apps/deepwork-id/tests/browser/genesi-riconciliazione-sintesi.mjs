/* GENESI — LA RICONCILIAZIONE DICE QUANTI FORI SONO IN LINEA SU QUANTI SE NE POSSONO GIUDICARE.
     node genesi-riconciliazione-sintesi.mjs [--porta=8976]
     node genesi-riconciliazione-sintesi.mjs --controprova   (rimette il difetto: DEVE cadere)

   Nato il 03/12 da una ricerca sui programmi di gestione delle volate (research_notes/Progetto contro eseguito): il
   confronto foro per foro si riassume con «N fori entro tolleranza su M», e i fori senza dato restano FUORI dal
   denominatore. Genesi aveva l'elenco foro per foro e nessuna sintesi. Il banco importa un consuntivo VERO (il bottone
   «da Campo», un file CSV) e legge la riga di sintesi: con un foro senza carica reale, la percentuale non deve
   contarlo fra i fuori. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8976;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: la scheda smette di distinguere «colonna
   assente» da «colonna presente, zero misfire» — la stessa svista già
   pagata su `misurabile`/`kgReale`, qui applicata al dato più pericoloso:
   un misfire vero smetterebbe di comparire come allarme rosso e finirebbe
   trattato come un file qualunque senza colonna esito. */
/* IL DIFETTO DA RIMETTERE: la percentuale sul totale dei fori invece che sui fori che si possono giudicare */
const DIFETTI = [
  [`pctInLinea: valutabili ? Math.round(ok / valutabili * 100) : null };`, `pctInLinea: Math.round(ok / (c.righe.length || 1) * 100) };`],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/genesi-data.js")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID. */
const SEGNO = join(R, "__genesi-ricon-sintesi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ricon-sintesi-${process.pid}`)).text();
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

async function apriPagina() {
  const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
  pg.__err = []; pg.on("pageerror", (e) => pg.__err.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const scadenza = Date.now() + 25000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
  await pg.waitForTimeout(300);
  /* «Riconciliazione» vive nella scheda Design 2D, come i pulsanti di
     import/export della volata — la stessa navigazione già usata dagli
     altri banchi di questa pagina (genesi-rifletti-selezione.mjs). */
  await pg.click('#bottomnav button[data-scr="design"]');
  await pg.waitForTimeout(600);
  return pg;
}
async function apriRiconciliazione(pg) {
  await pg.click("#riconOpen");
  await pg.waitForTimeout(200);
}
async function importaConsuntivo(pg, csv) {
  await pg.click("#riconCampo");
  await pg.setInputFiles("#riconCampoFile", { name: "consuntivo.csv", mimeType: "text/csv", buffer: Buffer.from(csv, "utf8") });
  await pg.waitForTimeout(300);
  return pg.locator("#riconBody").innerHTML();
}

console.log(`\n════════ Genesi: la sintesi della riconciliazione${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await apriPagina();
await apriRiconciliazione(pg);
/* tre fori in linea, uno fuori 10–25 %, uno senza carica reale (da registrare); gli altri fori del progetto senza riga */
const CSV = "foro;carica_prog_kg;carica_reale_kg;esito;id_foro\n"
  + "1;58;60;sparato;f1-1\n2;58;57;sparato;f1-2\n3;58;59;sparato;f1-3\n4;58;68;sparato;f1-4\n5;58;;;f1-5\n";
await importaConsuntivo(pg, CSV);
const r = await pg.evaluate(() => { const x = document.getElementById("ricamp-sx"); const D2 = window.__genesi && window.__genesi.D2;
  return { testo: x ? x.innerText : null, fori: D2 ? D2.holes.length : 0, vis: !!x && x.getBoundingClientRect().width > 0 }; });
console.log(`   (letto: «${r.testo}» · fori nel progetto: ${r.fori})`);
dice(r.testo !== null && r.vis, "la riga di sintesi c'è ed è visibile sopra l'elenco foro per foro", JSON.stringify(r));
dice(/3 su 4 fori/.test(r.testo || "") && /\(75 %\)/.test(r.testo || ""), "⛔ «3 su 4 fori in linea (75 %)»: il foro senza carica reale non entra nel denominatore", r.testo);
dice(/fuori 10–25 %: 1/.test(r.testo || "") && /oltre 25 %: 0/.test(r.testo || ""), "dice quanti sono fuori e di quanto", r.testo);
const senza = r.fori - 5;
dice(new RegExp("1 da registrare" + (senza > 0 ? ", " + senza + " senza riga" : "")).test(r.testo || ""), `chi non si può giudicare si dice a parte (1 da registrare${senza > 0 ? ", " + senza + " senza riga" : ""})`, r.testo);
dice(pg.__err.length === 0, "nessun errore di pagina", pg.__err[0]);

const ATTESE = 5;
console.log(`\nRisultato sintesi della riconciliazione di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0;
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo)`);
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade" : "✗ CONTROPROVA FALLITA: il banco non distingue");
  process.exit(buona ? 0 : 3);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
