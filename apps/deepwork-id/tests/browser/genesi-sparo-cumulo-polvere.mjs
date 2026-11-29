/* GENESI — LO SPARO NEL 3D: IL CUMULO FINISCE DOVE FINISCE LA ROCCIA, LA POLVERE NON HA BORDI.
     node genesi-sparo-cumulo-polvere.mjs [--porta=9019]
     node genesi-sparo-cumulo-polvere.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 dalla richiesta del fondatore di lavorare sull'estetica delle volate, guardando lo sparo in
   qualità piena e a tempo fermo, da terra e dal drone:
     · dall'alto il cumulo era una LASTRA rettangolare grande quanto la griglia del deposito: le celle dove non era
       caduto niente stavano a quota 0, nello stesso piano del piazzale, e si vedevano a chiazze;
     · il cumulo era a faccette (ombreggiatura piatta su celle da 0,5 m): creste a zigzag, carta stropicciata;
     · ogni sbuffo della nuvola era un pannello: il cumulo e il suolo lo tagliavano di netto, e a fine sparo si
       vedevano tante copie sbiadite del profilo del cumulo.
   Le altezze del cumulo, le posizioni, i tempi e le opacità della polvere NON sono toccati: cambia come si disegnano.

   ⚠️ Il banco chiede alla SCENA come disegna (`__genesi.scena3d`), non legge i pixel: il 3D in un browser senza
   scheda grafica è lento e approssimato, e un conto sui pixel misurerebbe quello. Gli scatti si guardano a parte.
   ⚠️ LA PRECONDIZIONE: se il 3D non si apre o il cumulo non si forma, lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: la forma a spina di pesce del cumulo è il risultato del deposito, non del
   disegno, e qui non è giudicata. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9019;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `pa[(iz*NX+ix)*3+1] = _h>0.02 ? _h : -0.45; }`, `pa[(iz*NX+ix)*3+1] = _h; }`],
  [PAGINA, `matWorldUV(rockMat(shade(lithoTint(),0.82), true), (NX-1)*cell, (NZ-1)*cell, gx0, gz0)`, `rockMat(shade(lithoTint(),0.82))`],
  [PAGINA, `    m.onBeforeCompile = sbuffoComePalla;\n`, ``],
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
const SEGNO = join(R, "__genesi-sparo3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sparo3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: il cumulo e la polvere dello sparo nel 3D${CONTROPROVA ? " · controprova" : ""} ════════`);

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
  /* la qualità piena è quella in cui il cumulo ha la sua trama: il banco la chiede, perché in un browser lento la pagina la abbassa */
  await pg.evaluate(() => window.__genesi.setQuality("Piena")); await pg.waitForTimeout(800);
  const a = (ms) => pg.evaluate((t) => { window.__genesi.seek(t); return window.__genesi.scena3d; }, ms);
  const prima = await a(0);
  dice(prima.cumulo.visibile === false, "a 0 ms, prima che cada qualcosa, il cumulo non si vede (era già così: non deve tornare a macchiare il suolo)", JSON.stringify(prima.cumulo));
  const s = await a(3500);
  if (!(s.cumulo.su > 50)) nonMisurati.push("a 3,5 s il cumulo non si è formato: " + JSON.stringify(s.cumulo));
  else {
    dice(s.cumulo.piano === 0 && s.cumulo.sotto > 0, `⛔ a 3,5 s nessun punto del cumulo sta nel piano del piazzale (${s.cumulo.su} punti di roccia, ${s.cumulo.sotto} sotto il suolo, ${s.cumulo.piano} nel piano) — prima le celle vuote stavano a quota 0 e dall'alto si vedeva una lastra rettangolare`, JSON.stringify(s.cumulo), "lastra");
    dice(s.cumulo.faccette === false, "⛔ il cumulo è ombreggiato morbido, non a faccette (prima: creste a zigzag su celle da 0,5 m)", JSON.stringify(s.cumulo), "faccette");
    const f = await a(16000);
    dice(f.cumulo.piano === 0 && f.cumulo.su >= s.cumulo.su, "e a fine sparo è lo stesso: nessun punto nel piano del piazzale, e il cumulo non si è ristretto", JSON.stringify(f.cumulo), "lastra");
  }
  dice(prima.sbuffi.n >= 10 && prima.sbuffi.palle === prima.sbuffi.n, `⛔ tutti gli sbuffi della nuvola (${prima.sbuffi.n}) si disegnano come palle che svaniscono verso il suolo, non come pannelli tagliati dal cumulo`, JSON.stringify(prima.sbuffi), "sbuffi");
  /* la pagina compila davvero lo shader dello sbuffo: un errore di GLSL non solleva niente in JavaScript, dice solo un avviso in console */
  await a(9000); await pg.waitForTimeout(1200);
}
const glsl = avvisi.filter((x) => /shader|GLSL|THREE\.WebGLProgram/i.test(x));
dice(errori.length === 0 && glsl.length === 0, "nessun errore di pagina e nessun errore di compilazione degli shader", (errori[0] || "") + " " + (glsl[0] || ""));

const ATTESE = 6;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato cumulo e polvere dello sparo di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (prima dello sparo, 3 sul cumulo, gli sbuffi, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["lastra", "faccette", "sbuffi"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
