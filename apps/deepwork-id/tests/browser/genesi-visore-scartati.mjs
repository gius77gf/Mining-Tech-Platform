/* GENESI — IL VISORE DICE QUANTE RIGHE DEL FILE HA LASCIATO FUORI (16/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-scartati.mjs [--porta=9601]
     node genesi-visore-scartati.mjs --controprova   (rimette il difetto: DEVE cadere)

   PERCHÉ ESISTE. Il 16/12 i lettori di `pointcloud.js` hanno imparato a contare le righe (XYZ), i vertici (PLY) e i
   vertici dell'OBJ senza tre coordinate che si leggano, e il visore (`nuvola-poc.html`) a dirlo in una riga «Scartati»
   del riepilogo. Le prove di `run-pointcloud.mjs` guardano i CONTI dei lettori; nessun banco apriva un file rovinato
   nel visore, cioè nessuno guardava che la riga ci fosse, con la parola giusta e il singolare giusto — e che su un
   file sano NON ci fosse. Prima di quel giorno un file con due righe su tre rovinate si apriva come «1 punto» senza
   una parola.
   LE DOMANDE, su file scritti qui dentro (nessun dato vero):
     · XYZ con 2 righe rovinate su 6 → «Elementi 4» e «Scartati 2 righe senza tre coordinate che si leggano»;
     · PLY ascii con 1 vertice rovinato su 5 → «1 vertice» (singolare);
     · OBJ con 1 vertice rovinato usato da 1 faccia su 3 → «1 vertice … : 1 faccia che lo usa lasciata fuori», e
       i triangoli contati sono 2;
     · OBJ senza facce (si mostra come nuvola) con 1 vertice rovinato su 4 → «Elementi 3» e «1 vertice»;
     · OBJ in cui TUTTE le facce usano vertici rovinati → l'errore lo dice, invece di «controlla il modello»;
     · XYZ sano → nessuna riga «Scartati»;
     · ⏱️ 17/12: OBJ con una faccia che chiama un vertice che il file non ha («f 3 4 9» su quattro vertici) → entra con i
       2 triangoli buoni e le misure vere (prima: «Dimensioni — × — × —»), e una riga «Scartate» che lo dice;
     · OBJ di sole facce, senza nessun vertice → l'errore dice perché (prima: si apriva come una superficie NaN).
   ⚠️ La precondizione: se il visore non scrive il riepilogo (né un errore), il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync, rmSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9601;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la riga «Scartati» spenta, e l'errore specifico tolto */
const PAGINA = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [PAGINA, `+(illeggibili>0?(()=>{`, `+(false&&illeggibili>0?(()=>{`],
  [PAGINA, `if(!(tri>=1) && scarti && scarti.facceTolte){`, `if(false){`],
  [PAGINA, `+(facceSenzaVertice>0?'<div class="row"><span>Scartate</span>`, `+(false?'<div class="row"><span>Scartate</span>`],
  [PAGINA, `if(!(tri>=1) && scarti && scarti.facceSenzaVertice){`, `if(false){`],
];

/* I file, scritti in una cartella temporanea: piccoli e leggibili a occhio */
const DIR = mkdtempSync(join(tmpdir(), "genesi-scartati-"));
const scrivi = (n, t) => { writeFileSync(join(DIR, n), t); return n; };
const XYZ_ROTTO = scrivi("rotto.xyz", ["0 0 0", "10 0 1", "abc 3 4", "10 10 2", "5 5", "0 10 3", ""].join("\n"));
const XYZ_SANO = scrivi("sano.xyz", ["0 0 0", "10 0 1", "10 10 2", "0 10 3", ""].join("\n"));
const PLY_ROTTO = scrivi("rotto.ply", ["ply", "format ascii 1.0", "element vertex 5", "property float x", "property float y",
  "property float z", "end_header", "0 0 0", "10 0 1", "nan 5 5", "10 10 2", "0 10 3", ""].join("\n"));
/* quattro vertici buoni (1-4) e uno rovinato (5); tre facce, l'ultima usa il 5 */
const OBJ_ROTTO = scrivi("rotto.obj", ["v 0 0 0", "v 10 0 1", "v 10 10 2", "v 0 10 3", "v x 5 5",
  "f 1 2 3", "f 1 3 4", "f 3 4 5", ""].join("\n"));
/* un OBJ senza facce è una nuvola: il vertice rovinato si conta lo stesso */
const OBJ_NUVOLA = scrivi("nuvola.obj", ["v 0 0 0", "v 10 0 1", "v 1e 2 3", "v 10 10 2", ""].join("\n"));
/* tutte le facce usano il vertice rovinato */
const OBJ_TUTTO = scrivi("tutto.obj", ["v 0 0 0", "v 10 0 1", "v 10 10 2", "v x 5 5",
  "f 1 2 4", "f 2 3 4", ""].join("\n"));
/* 17/12 — quattro vertici buoni, tre facce: l'ultima chiama il nono, che il file non ha */
const OBJ_OLTRE = scrivi("oltre.obj", ["v 0 0 0", "v 10 0 1", "v 10 10 2", "v 0 10 3", "f 1 2 3", "f 1 3 4", "f 3 4 9", ""].join("\n"));
/* e un OBJ di sole facce: nessun vertice da chiamare */
const OBJ_SENZA = scrivi("senza.obj", ["f 1 2 3", "f 2 3 4", ""].join("\n"));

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
const SEGNO = join(R, "__genesi-visore-scartati-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-scartati-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il visore dice quante righe del file ha lasciato fuori${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
/* apre il file e aspetta il riepilogo («Dimensioni» c'è sempre quando il file è entrato) o un errore */
async function apri(f) {
  const pg = await b.newPage({ viewport: { width: 1366, height: 860 } }); pg.on("pageerror", (e) => errori.push(f + ": " + e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`);
  await pg.waitForSelector("#file", { state: "attached", timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(800);
  await pg.setInputFiles("#file", join(DIR, f));
  await pg.waitForFunction(() => /Dimensioni/.test((document.getElementById("info") || {}).innerText || "")
    || ((document.getElementById("err") || {}).textContent || "").trim().length > 0, null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(400);
  const r = await pg.evaluate(() => ({ info: ((document.getElementById("info") || {}).innerText || "").replace(/\s+/g, " "),
    err: ((document.getElementById("err") || {}).textContent || "").replace(/\s+/g, " ").trim() }));
  await pg.close();
  return r;
}
const riga = (info) => (info.match(/Scartati (.*?)(?= Dimensioni|$)/) || [])[1] || null;

{ const r = await apri(XYZ_ROTTO);
  if (!/Dimensioni/.test(r.info)) nonMisurati.push(`${XYZ_ROTTO}: il visore non ha scritto il riepilogo («${r.err || r.info.slice(0, 80)}»)`);
  else {
    dice(/Elementi 4\b/.test(r.info), `${XYZ_ROTTO}: entrano i 4 punti che si leggono`, r.info.slice(0, 200));
    dice(riga(r.info) === "2 righe senza tre coordinate che si leggano",
      `⛔ ${XYZ_ROTTO}: la riga «Scartati» dice «2 righe senza tre coordinate che si leggano» (prima: niente)`, riga(r.info) || r.info);
  } }
{ const r = await apri(PLY_ROTTO);
  if (!/Dimensioni/.test(r.info)) nonMisurati.push(`${PLY_ROTTO}: il visore non ha scritto il riepilogo («${r.err || r.info.slice(0, 80)}»)`);
  else dice(riga(r.info) === "1 vertice senza tre coordinate che si leggano",
    `⛔ ${PLY_ROTTO}: nel PLY si contano i VERTICI, al singolare quando è uno («1 vertice senza tre coordinate che si leggano»)`, riga(r.info) || r.info); }
{ const r = await apri(OBJ_ROTTO);
  if (!/Dimensioni/.test(r.info)) nonMisurati.push(`${OBJ_ROTTO}: il visore non ha scritto il riepilogo («${r.err || r.info.slice(0, 80)}»)`);
  else {
    dice(/Triangoli 2\b/.test(r.info), `${OBJ_ROTTO}: restano i 2 triangoli che non usano il vertice rovinato`, r.info.slice(0, 200));
    dice(riga(r.info) === "1 vertice senza tre coordinate che si leggano: 1 faccia che lo usa lasciata fuori",
      `⛔ ${OBJ_ROTTO}: la riga dice il vertice E la faccia tolta, al singolare («…: 1 faccia che lo usa lasciata fuori»)`, riga(r.info) || r.info);
  } }
{ const r = await apri(OBJ_NUVOLA);
  if (!/Dimensioni/.test(r.info)) nonMisurati.push(`${OBJ_NUVOLA}: il visore non ha scritto il riepilogo («${r.err || r.info.slice(0, 80)}»)`);
  else dice(/Elementi 3\b/.test(r.info) && riga(r.info) === "1 vertice senza tre coordinate che si leggano",
    `⛔ ${OBJ_NUVOLA}: l'OBJ senza facce entra come nuvola di 3 punti e dice il vertice lasciato fuori`, riga(r.info) || r.info); }
{ const r = await apri(OBJ_TUTTO);
  if (!r.err) nonMisurati.push(`${OBJ_TUTTO}: il visore non ha scritto nessun errore («${r.info.slice(0, 80)}»)`);
  else dice(/tutte le facce del modello usano vertici senza tre coordinate che si leggano \(1 vertice\)/.test(r.err),
    `⛔ ${OBJ_TUTTO}: quando non resta nessuna faccia l'errore dice perché (1 vertice rovinato), non «controlla il modello»`, r.err); }
{ const r = await apri(OBJ_OLTRE);
  const scartate = (r.info.match(/Scartate (.*?)(?= Dimensioni|$)/) || [])[1] || null;
  if (!/Dimensioni/.test(r.info)) nonMisurati.push(`${OBJ_OLTRE}: il visore non ha scritto il riepilogo («${r.err || r.info.slice(0, 80)}»)`);
  else dice(/Triangoli 2\b/.test(r.info) && /Dimensioni 10,0 × /.test(r.info)
      && scartate === "1 faccia chiama un vertice che il file non ha, o che scrive dopo di lei: resta fuori",
    `⛔ ${OBJ_OLTRE}: la faccia che chiama un vertice che il file non ha esce, le misure sono vere e la riga «Scartate» lo dice`, scartate || r.info.slice(0, 220)); }
{ const r = await apri(OBJ_SENZA);
  if (!r.err) nonMisurati.push(`${OBJ_SENZA}: il visore non ha scritto nessun errore («${r.info.slice(0, 80)}»)`);
  else dice(/nel modello non resta nessuna faccia da disegnare: 2 facce chiamano vertici che il file non ha, o che scrive dopo di loro\. Riesportalo/.test(r.err),
    `⛔ ${OBJ_SENZA}: un OBJ di sole facce si rifiuta dicendo perché, non come una superficie vuota`, r.err); }
{ const r = await apri(XYZ_SANO);
  if (!/Dimensioni/.test(r.info)) nonMisurati.push(`${XYZ_SANO}: il visore non ha scritto il riepilogo`);
  else dice(!/Scartati/.test(r.info) && /Elementi 4\b/.test(r.info), `${XYZ_SANO}: su un file sano la riga «Scartati» non c'è`, r.info.slice(0, 200)); }
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 11;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato righe scartate nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 XYZ rotto, 1 PLY, 2 OBJ, 1 OBJ senza facce, 1 OBJ tutto rotto, 1 OBJ con una faccia oltre, 1 OBJ di sole facce, 1 XYZ sano, più gli errori)`);
await b.close(); srv.close(); rmSync(DIR, { recursive: true, force: true });
if (CONTROPROVA) {
  /* sette mirate devono cadere: XYZ «Scartati», PLY, OBJ «Scartati», OBJ senza facce, OBJ tutto rotto, e dal 17/12
     l'OBJ con la faccia oltre e quello di sole facce */
  const buona = colpiti.size === DIFETTI.length && ko >= 7 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
