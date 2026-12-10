/* GENESI — LO STORICO DELLA RICONCILIAZIONE DICE LA DATA ALL'ITALIANA E NON NASCONDE CIÒ CHE È STATO SCRITTO (10/12).
   ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-riconciliazione-storico.mjs [--porta=9903]
     node genesi-riconciliazione-storico.mjs --controprova   (rimette la riga vecchia: DEVE cadere)

   PERCHÉ ESISTE. Aperta la finestra «Riconciliazione» con uno storico lungo: una riconciliazione salvata senza nome
   mostrava il suo timbro com'è scritto — «2026-08-20 10:19», o per quelle salvate prima del 31/07
   «2026-07-20T22:45:12.345Z», in ora di Greenwich — e una gittata reale scritta «boh» (che Genesi tiene come testo,
   di proposito) si mostrava «—», cioè come un valore mai inserito. Le regole stanno nel modulo
   (`nomeRiconciliazione`, `realeScritto`, provate in run-kpi); questo banco guarda che la PAGINA le usi.

   LE DOMANDE, a 1366×860, con tre riconciliazioni salvate:
     · quella senza nome col timbro nuovo si chiama «20/08/2026 alle 10:19»;
     · quella senza nome col timbro vecchio (con la Z) ha un giorno all'italiana e nessun «T…Z» a schermo;
     · la gittata reale «boh» si legge ««boh»», e quella mai inserita resta «—»;
     · premendo «Esporta», la colonna «data» del CSV ha una forma sola (aaaa-mm-gg hh:mm, nell'ora locale) e il «boh»
       esce come testo;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9903;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — il timbro com'è scritto, il testo nascosto dal trattino */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "_rEsc(nomeRiconciliazione(r))+'</b>", "_rEsc(r.nome||r.ts)+'</b>"],
  [PAGINA, "_rEsc(realeScritto(r.real.fly,0))+' m'", "(r.real.fly==null?'—':gnum(r.real.fly,0))+' m'"],
  ["apps/genesi/genesi-data.js", "    return [timbroRiconciliazione(r.ts),r.nome,", "    return [r.ts,r.nome,"],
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
const SEGNO = join(R, "__genesi-ricon-storico-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ricon-storico-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: lo storico della riconciliazione${CONTROPROVA ? " · controprova" : ""} ════════`);

const STORICO = [
  { ts: "2026-07-20T22:45:12.345Z", nome: "", prev: { x50: 30, ppv: 8, fly: 120, ppvBase: 5 }, real: { x50: 28, ppv: 7.5, fly: null, ovs: null, note: "" } },
  { ts: "2026-08-20 10:19", nome: "", prev: { x50: 31, ppv: 8.2, fly: 121, ppvBase: 5 }, real: { x50: 29, ppv: null, fly: "boh", ovs: null, note: "" } },
  { ts: "2026-08-21 09:00", nome: "Fronte Sud", prev: { x50: 32, ppv: 8.4, fly: 122, ppvBase: 5 }, real: { x50: null, ppv: 7.9, fly: 140, ovs: null, note: "" } },
];
const errori = [];
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((r) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiRicon", JSON.stringify(r)); }, STORICO);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("riconOpen") && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const x = document.getElementById("riconOpen"); if (x) x.click(); });
await pg.waitForFunction(() => /STORICO \(3\)|Storico \(3\)/i.test((document.getElementById("riconModal") || {}).innerText || ""), null, { timeout: 8000 }).catch(() => {});
const righe = await pg.evaluate(() => { const m = document.getElementById("riconModal"); if (!m) return null;
  return [...m.querySelectorAll("div")].filter((d) => d.querySelector(":scope > b") && / — X50 /.test(d.textContent) && !d.querySelector("div"))
    .map((d) => d.innerText.replace(/\s+/g, " ")); });
if (!righe || righe.length !== 3) nonMisurati.push(`lo storico non mostra le 3 riconciliazioni salvate (${righe ? righe.length : "nessuna finestra"})`);
else {
  const d = new Date("2026-07-20T22:45:12.345Z"), p2 = (x) => String(x).padStart(2, "0");
  const giornoVecchio = p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear();
  const nuova = righe.find((r) => /X50 31→/.test(r)), vecchia = righe.find((r) => /X50 30→/.test(r)), nominata = righe.find((r) => /X50 32→/.test(r));
  console.log("  (righe: " + JSON.stringify(righe.map((r) => r.slice(0, 70))) + ")");
  dice(!!nuova && nuova.startsWith("20/08/2026 alle 10:19 — "), "⛔ senza nome, timbro nuovo: «20/08/2026 alle 10:19», non «2026-08-20 10:19»", nuova);
  dice(!!vecchia && vecchia.startsWith(giornoVecchio + " alle ") && !/\d{4}-\d{2}-\d{2}T/.test(vecchia), `⛔ senza nome, timbro vecchio con la Z: «${giornoVecchio} alle …» nell'ora di chi guarda, nessun «T…Z»`, vecchia);
  dice(!!nuova && /fly 121→«boh» m/.test(nuova), "⛔ la gittata reale scritta «boh» si legge com'è stata scritta, non «—»", nuova);
  dice(!!vecchia && /fly 120→— m/.test(vecchia) && !!nominata && nominata.startsWith("Fronte Sud — "), "la gittata mai inserita resta «—», e una riconciliazione col nome si chiama col nome", JSON.stringify([vecchia, nominata]));
}
/* il file: si preme «Esporta» e si legge quello che esce davvero */
const scarico = await Promise.all([pg.waitForEvent("download", { timeout: 8000 }).catch(() => null),
  pg.evaluate(() => { const x = document.getElementById("riconExport"); if (x) x.click(); })]).then(([d]) => d);
const testo = scarico ? await scarico.path().then((f) => (f ? readFileSync(f, "utf8") : null)).catch(() => null) : null;
if (!testo) nonMisurati.push("«Esporta» della riconciliazione non ha prodotto nessun file");
else {
  const righeCsv = testo.trim().split(/\r?\n/).slice(1).map((r) => r.split(";"));
  const date = righeCsv.map((r) => r[0]);
  const d = new Date("2026-07-20T22:45:12.345Z"), p2 = (x) => String(x).padStart(2, "0");
  const atteso = d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()) + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  console.log("  (colonna data del CSV: " + JSON.stringify(date) + ")");
  dice(date.length === 3 && date.every((x) => /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(x)) && date.includes(atteso) && righeCsv.some((r) => r[7] === "boh"),
    `⛔ nel CSV la colonna «data» ha una forma sola (il timbro vecchio è ${atteso}, nessuna Z) e il «boh» esce come testo`, JSON.stringify(date));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 6;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato storico della riconciliazione in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 4 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la riga vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
