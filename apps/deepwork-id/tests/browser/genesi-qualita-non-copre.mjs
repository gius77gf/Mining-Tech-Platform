/* GENESI — LA FRASE «QUALITÀ RIDOTTA» NON COPRE UN MESSAGGIO CHE SI STA LEGGENDO (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-qualita-non-copre.mjs [--porta=9869]
     node genesi-qualita-non-copre.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. Il regolatore della qualità del 3D, dopo tre secondi lenti di fila, abbassa la qualità e lo dice con
   un messaggio a comparsa — che prendeva il posto di quello a schermo. Sotto carico è successo all'import di una
   volata: «Qualità ridotta a Base per fluidità» al posto di «✓ Volata importata: … — la scena 3D è a una fila sola …»,
   cioè proprio il messaggio con gli avvisi. Era già stato curato due volte (le altre schermate, le finestre sopra la
   scena); qui la frase sulla qualità aspetta che il messaggio a schermo sparisca.

   LA SCENA: il 3D a schermo col processore rallentato di 8 volte (un telefono lento: la qualità DEVE scendere), e un
   messaggio lungo mostrato ogni 3,5 secondi per 24 secondi — cioè sempre qualcosa da leggere.
   LE DOMANDE:
     · mentre i messaggi si susseguono, «Qualità ridotta» non compare MAI al posto di uno di loro;
     · finiti i messaggi, la frase sulla qualità compare (la qualità è scesa davvero: se no il banco non ha guardato
       niente e lo dichiara);
     · nessun errore di pagina.
   ⚠️ È un banco a tempo (36 secondi), e il rallentamento è quello di Chromium: se la qualità non scende nella finestra,
   il banco scrive NON MISURATO invece di dare ragione al prodotto. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9869;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la frase sulla qualità detta subito, sopra quella a schermo */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "      toastQuandoLibero('Qualità ridotta a '+qLevel+' per fluidità');", "      toast('Qualità ridotta a '+qLevel+' per fluidità');"],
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
const SEGNO = join(R, "__genesi-qualita-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-qualita-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: «Qualità ridotta» non copre un messaggio che si sta leggendo${CONTROPROVA ? " · controprova" : ""} ════════`);

const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { localStorage.setItem("genesiDisclaimerV1", "1"); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash") && typeof window.toast === "function", null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const x = document.querySelector('#bottomnav button[data-scr="sim"]'); if (x) x.click(); });
await pg.waitForTimeout(1500);
/* il registro di quello che il messaggio a schermo dice, istante per istante */
await pg.evaluate(() => { window.__log = []; const t = document.getElementById("toast"); const t0 = performance.now();
  new MutationObserver(() => window.__log.push([Math.round(performance.now() - t0), t.className.includes("show") ? 1 : 0, t.textContent]))
    .observe(t, { attributes: true, childList: true, characterData: true, subtree: true });
  let k = 0; window.__tiene = setInterval(() => { k++; window.toast("Messaggio da leggere numero " + k + ": tenuto a schermo apposta, più lungo di settanta caratteri"); }, 3500);
  setTimeout(() => clearInterval(window.__tiene), 24000); });
const cdp = await ctx.newCDPSession(pg); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 8 });
await pg.waitForTimeout(36000);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
const log = await pg.evaluate(() => window.__log);
/* la sequenza dei testi mostrati, senza ripetizioni */
const vis = []; let ult = null; for (const [ms, on, tx] of log) { const k = on + "|" + tx; if (k !== ult) { vis.push({ ms, on, tx }); ult = k; } }
const qual = vis.filter((v) => v.on && /Qualità ridotta/.test(v.tx));
const nostri = vis.filter((v) => v.on && /Messaggio da leggere numero/.test(v.tx));
const ultimoNostro = nostri.length ? nostri[nostri.length - 1].ms : null;
const nonMisurati = [];
if (nostri.length < 5) nonMisurati.push(`i messaggi da leggere non si sono susseguiti (${nostri.length} su 6)`);
else if (!qual.length) nonMisurati.push("la qualità non è scesa nella finestra: il banco non ha guardato niente");
else {
  /* una frase sulla qualità «copre» se dopo di lei torna uno dei nostri: vuol dire che era comparsa in mezzo */
  const inMezzo = qual.filter((q) => nostri.some((n) => n.ms > q.ms));
  dice(inMezzo.length === 0, "⛔ «Qualità ridotta» non compare mai in mezzo ai messaggi da leggere", vis.map((v) => v.ms + ":" + (v.on ? "" : "(chiuso) ") + v.tx.slice(0, 30)).join(" | "));
  dice(qual.some((q) => q.ms > ultimoNostro), "finiti i messaggi, la frase sulla qualità compare (la qualità è scesa davvero)", qual.map((q) => q.ms + ":" + q.tx).join(" | "));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 3;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato qualità che non copre in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 1 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
