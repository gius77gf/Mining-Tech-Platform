/* GENESI — LA FINESTRA DEL RELIEF NEL 2D NON CORREGGE IN SILENZIO (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-finestra-relief.mjs [--porta=9855]
     node genesi-finestra-relief.mjs --controprova   (toglie le guardie e i due messaggi: DEVE cadere)

   PERCHÉ ESISTE. Le due caselle della finestra del relief (in ms/m, contro cui la mappa giudica ogni foro) non le
   premeva nessun banco, e misurate digitando correggevano tutto senza una parola: «20» nel limite basso con l'alto a
   15 portava l'alto a 20,5; «3» nell'alto restava 20,5; «abc», il vuoto e «0» (sotto il minimo di 0,5) tornavano
   indietro muti. Le caselle del progetto, negli stessi casi, dicono che cosa non va. Adesso anche queste.

   LE DOMANDE, a 1366×860 con la mappa del relief accesa (precondizione: la finestra si vede, se no NON MISURATO):
     · basso 20 con alto 15 → 20 e 20,5, e il messaggio dice che l'alto è stato portato da 15,0 a 20,5;
     · alto 3 → rifiutato (i campi restano 20 e 20,5) e il messaggio dice perché;
     · basso «abc», vuoto, «0» → il campo torna a 20 e un messaggio per ognuno (illeggibile, vuoto, sotto il minimo);
     · alto 30 → accettato senza avvisi; alto 150 → rifiutato col massimo (99);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9855;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le due guardie, il rifiuto dell'alto sotto il basso, il messaggio
   quando il basso sposta l'alto. */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "  if(!guardiaVuoto(el, rimettiRel) || !guardiaDecimale(el, rimettiRel)) return;\n", ""],
  [PAGINA, "if(id==='dlRelHi' && Number.isFinite(scritto)", "if(false && id==='dlRelHi' && Number.isFinite(scritto)"],
  [PAGINA, "if(id==='dlRelLo' && Number.isFinite(altoPrima) && D2.relHi!==altoPrima)", "if(false)"],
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
const SEGNO = join(R, "__genesi-finestra-relief-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-finestra-relief-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: la finestra del relief non corregge in silenzio${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2,
  relLo: 5, relHi: 15 };
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const r = document.getElementById("dlRel"); if (r) r.click(); });
await pg.waitForTimeout(400);
const vista = await pg.evaluate(() => { const f = document.getElementById("dlRelWinF"); return !!f && getComputedStyle(f).display !== "none" && f.getBoundingClientRect().width > 0; });
/* scrive un valore e restituisce i due campi e il messaggio NUOVO (il toast si svuota prima di ogni tocco) */
const scrivi = async (id, v) => {
  await pg.evaluate(() => document.querySelectorAll(".toast").forEach((t) => { t.textContent = ""; }));
  await pg.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event("change", { bubbles: true })); }, [id, v]);
  await pg.waitForTimeout(350);
  return pg.evaluate(() => ({ lo: document.getElementById("dlRelLo").value, hi: document.getElementById("dlRelHi").value,
    msg: [...document.querySelectorAll(".toast")].map((t) => t.textContent).join(" ").trim() }));
};
if (!vista) nonMisurati.push("la finestra del relief non si vede dopo aver acceso la mappa");
else {
  let r = await scrivi("dlRelLo", "20");
  dice(r.lo === "20" && r.hi === "20,5" && /portato da 15,0 a 20,5/.test(r.msg), "⛔ basso 20 con alto 15: l'alto va a 20,5 e il messaggio lo dice", JSON.stringify(r));
  r = await scrivi("dlRelHi", "3");
  dice(r.lo === "20" && r.hi === "20,5" && /deve stare almeno 0,5 sopra il basso/.test(r.msg), "⛔ alto 3 sotto il basso: rifiutato, e detto perché", JSON.stringify(r));
  r = await scrivi("dlRelLo", "abc");
  dice(r.lo === "20" && /Non riesco a leggere «limite basso della finestra del relief»/.test(r.msg), "basso «abc»: il campo torna a 20 e il messaggio nomina la casella", JSON.stringify(r));
  r = await scrivi("dlRelLo", "");
  dice(r.lo === "20" && /non può restare vuoto/.test(r.msg), "basso vuoto: il campo torna a 20 e lo dice", JSON.stringify(r));
  r = await scrivi("dlRelLo", "0");
  dice(r.lo === "20" && /serve almeno 0,5/.test(r.msg), "basso 0, sotto il minimo: torna a 20 e dice il minimo", JSON.stringify(r));
  r = await scrivi("dlRelHi", "30");
  dice(r.lo === "20" && r.hi === "30" && r.msg === "", "alto 30: accettato, senza avvisi", JSON.stringify(r));
  r = await scrivi("dlRelHi", "150");
  dice(r.hi === "30" && /il massimo è 99/.test(r.msg), "alto 150: rifiutato col massimo, 99", JSON.stringify(r));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
await ctx.close();

await b.close(); srv.close();
const ATTESE = 8;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato finestra del relief di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (7 valori scritti, gli errori)`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 5 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con le guardie e i messaggi tolti il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
