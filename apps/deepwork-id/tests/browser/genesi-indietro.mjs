/* GENESI — IL TASTO «INDIETRO» DI ANDROID, COME NEL CORE (10/12).
   ─────────────────────────────────────────────────────────────
   Uso:
     node genesi-indietro.mjs [--porta=9927]
     node genesi-indietro.mjs --controprova   (nessuno ascolta «Indietro»: DEVE cadere)

   PERCHÉ ESISTE. Il core intercetta «Indietro» (chiude la finestra, torna alla schermata di prima, nella Home chiede
   due pressioni per uscire). Genesi no: usciva dall'app, e il progetto che si sta disegnando vive solo in memoria.
   «Indietro» qui è `history.back()`: è lo stesso evento (`popstate`) che il gesto di Android produce.

   LE DOMANDE, a 390×844 col tocco:
     · Home → Progetto 2D → Indietro: si torna alla Home, la pagina è la stessa;
     · nel 2D, una finestra di Genesi aperta → Indietro: si chiude la finestra e si resta nel 2D;
     · la conferma condivisa aperta sopra → Indietro: si chiude solo lei;
     · nella Home, Indietro una volta: compare «Premi di nuovo Indietro per uscire» e la pagina resta;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9927;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — nessuno ascolta «Indietro» */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "addEventListener('popstate', ()=>{\n  /* 0) la porta d'ingresso", "if(false) addEventListener('popstate', ()=>{\n  /* 0) la porta d'ingresso"],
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
const SEGNO = join(R, "__genesi-indietro-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-indietro-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il tasto «Indietro»${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media",
  bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const pg = await ctx.newPage();
pg.on("pageerror", (e) => errori.push(e.message));
const toasts = [];
await pg.exposeFunction("__suToast", (t) => toasts.push(t));
await pg.addInitScript(() => { localStorage.setItem("genesiDisclaimerV1", "1");
  new MutationObserver(() => { const t = document.getElementById("toast"); if (t && t.classList.contains("show")) window.__suToast(t.textContent); }).observe(document, { subtree: true, attributes: true, attributeFilter: ["class"] }); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash") && document.body.classList.contains("scr-home"), null, { timeout: 20000 }).catch(() => {});
await pg.waitForTimeout(400);
const scr = () => pg.evaluate(() => (document.body.className.match(/scr-(home|design|sim)/) || [])[1] || null);
/* se «Indietro» porta FUORI dalla pagina (il difetto), le domande che restano sono KO con la ragione, non un crollo */
let uscita = false;
const indietro = async () => { try { await pg.evaluate(() => history.back()); await pg.waitForTimeout(450); if (!pg.url().includes("/apps/genesi/genesi.html")) uscita = true; } catch (e) { uscita = true; } };
const ev = async (f, x) => { try { return await pg.evaluate(f, x); } catch (e) { uscita = true; return null; } };
const seUscita = (nome) => { if (uscita) { dice(false, nome, "Indietro ha fatto uscire dalla pagina"); return true; } return false; };
const url0 = pg.url();
/* 1 · Home → 2D → Indietro */
await pg.evaluate(() => { const x = document.querySelector('#bottomnav button[data-scr="design"]'); if (x) x.click(); }); await pg.waitForTimeout(300);
if ((await scr()) !== "design") nonMisurati.push("il bottone del Progetto 2D non ha cambiato schermata");
else { await indietro(); const s = await scr(); dice(s === "home" && pg.url() === url0, "⛔ dal Progetto 2D, Indietro torna alla Home (la pagina è la stessa)", JSON.stringify({ s, url: pg.url() })); }
/* 2 · nel 2D una finestra di Genesi aperta */
if (!seUscita("⛔ con una finestra aperta, Indietro chiude la finestra e si resta nel Progetto 2D")) {
await ev(() => { const x = document.querySelector('#bottomnav button[data-scr="design"]'); if (x) x.click(); }); await pg.waitForTimeout(300);
await ev(() => { const x = document.getElementById("sitoOpen"); if (x) x.click(); }); await pg.waitForTimeout(300);
const aperta = await ev(() => getComputedStyle(document.getElementById("sitoModal")).display !== "none");
if (!aperta) nonMisurati.push("la legge di sito non si è aperta");
else { await indietro(); const r = { finestra: await ev(() => getComputedStyle(document.getElementById("sitoModal")).display !== "none"), s: uscita ? null : await scr() };
  dice(!r.finestra && r.s === "design", "⛔ con una finestra aperta, Indietro chiude la finestra e si resta nel Progetto 2D", JSON.stringify(r)); }
}
/* 3 · la conferma condivisa sopra una finestra */
if (!seUscita("⛔ con la conferma aperta sopra, Indietro chiude solo la conferma")) {
await ev(() => { const x = document.getElementById("sitoOpen"); if (x) x.click(); }); await pg.waitForTimeout(250);
await ev(() => { window.chiedi("Prova del banco?"); }); await pg.waitForTimeout(300);
if (!(await ev(() => document.getElementById("modal").classList.contains("show")))) nonMisurati.push("la conferma condivisa non si è aperta");
else { await indietro(); const r = await ev(() => ({ conferma: document.getElementById("modal").classList.contains("show"), finestra: getComputedStyle(document.getElementById("sitoModal")).display !== "none" }));
  dice(!!r && !r.conferma && r.finestra, "⛔ con la conferma aperta sopra, Indietro chiude solo la conferma", JSON.stringify(r)); }
await ev(() => { const c = document.getElementById("sitoClose"); if (c) c.click(); });
}
/* 4 · nella Home */
if (!seUscita("⛔ nella Home, Indietro una volta avvisa «Premi di nuovo Indietro per uscire» e la pagina resta")) {
await ev(() => { const x = document.querySelector('#bottomnav button[data-scr="home"]'); if (x) x.click(); }); await pg.waitForTimeout(300);
toasts.length = 0;
await indietro();
const r4 = { s: uscita ? null : await scr(), url: (uscita ? "fuori" : pg.url()), toast: toasts.join(" | ") };
dice(!uscita && r4.s === "home" && r4.url === url0 && /Premi di nuovo Indietro per uscire/.test(r4.toast), "⛔ nella Home, Indietro una volta avvisa «Premi di nuovo Indietro per uscire» e la pagina resta", uscita ? "Indietro ha fatto uscire dalla pagina" : JSON.stringify(r4));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 5;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato tasto Indietro in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: senza chi ascolta «Indietro» il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
