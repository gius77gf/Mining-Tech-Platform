/* GENESI — LE SCORCIATOIE DA TASTIERA DEL 3D (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-tasti-3d.mjs [--porta=9775]
     node genesi-tasti-3d.mjs --controprova   (rimette i difetti: DEVE cadere)

   PERCHÉ ESISTE. La guida rapida del 3D promette «Spazio avvia la volata», le camere 1–4, e il gestore dei tasti
   sa anche andare avanti e indietro di un ritardo con le frecce e tornare a zero con R. Censimento del 05/12: dei
   tasti che i banchi di Genesi premono, solo «2» tocca il 3D — Spazio, frecce, R e le camere 1, 3, 4 non li
   preme nessuno, e nemmeno la guardia che li spegne mentre si scrive in un campo (premere «3» scrivendo un numero
   non deve cambiare camera).
   LE DOMANDE: Spazio avvia e ferma; R torna a 0 ms; → avanza di UN ritardo fra fori (quello della volata), ← torna
   indietro di uno; 1, 3 e 4 accendono la camera giusta; dentro un campo, «3» e Spazio non fanno niente al 3D.
   ⚠️ La precondizione: se la pagina non arriva al 3D, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9775;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  /* ⏱️ 09/12 riancorata: fra la guardia sui campi e lo spazio è entrata quella sulle finestre sopra la scena; il
     difetto resta lo stesso — togliere la guardia sui campi, così scrivere uno spazio in un campo fa partire lo sparo.
     ⏱️ 16/12 riancorata di nuovo, sul solo inizio della guardia (la riga ha preso anche TEXTAREA, e dopo di lei sono
     entrate le guardie sullo schermo 3D): `false&&` spegne la parte sui campi INPUT — quella che la prova usa — e il
     pezzo cercato esiste uguale prima e dopo il 16/12, così un giro partito prima non trova un'iniezione scaduta */
  [PAGINA, `if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'`, `if(false&&e.target.tagName==='INPUT'||e.target.tagName==='SELECT'`],
  [PAGINA, `else if(e.key==='ArrowRight'){ setPlaying(false); setSimT(simT+P.ritardo, true); }`, `else if(e.key==='ArrowRight'){ setPlaying(false); setSimT(simT+1, true); }`],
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
const SEGNO = join(R, "__genesi-tasti-3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tasti-3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: le scorciatoie da tastiera del 3D${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const pg = await b.newPage({ viewport: { width: 1366, height: 860 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(1500);

const stato = () => pg.evaluate(() => ({ t: Math.round(window.__genesi.simT), play: (document.getElementById("play") || {}).textContent,
  cam: [...document.querySelectorAll("[data-cam]")].findIndex((b) => b.classList.contains("on")), rit: window.__genesi.P.ritardo }));
const libera = () => pg.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
if (!(await pg.evaluate(() => document.body.className.includes("scr-sim") && !!document.getElementById("play")))) nonMisurati.push("la pagina non è arrivata al 3D");
else {
  await libera();
  await pg.keyboard.press("Space"); await pg.waitForTimeout(300);
  const s1 = await stato();
  await pg.keyboard.press("Space"); await pg.waitForTimeout(200);
  const s2 = await stato();
  dice(s1.play === "❚❚" && s2.play === "▶", `Spazio avvia la volata e la ferma (letto «${s1.play}», poi «${s2.play}»)`, JSON.stringify([s1, s2]));
  await pg.keyboard.press("r"); await pg.waitForTimeout(200);
  const s3 = await stato();
  dice(s3.t === 0 && s3.play === "▶", `R torna a 0 ms e ferma (letto ${s3.t} ms)`, JSON.stringify(s3));
  await pg.keyboard.press("ArrowRight"); await pg.waitForTimeout(150);
  const s4 = await stato();
  await pg.keyboard.press("ArrowRight"); await pg.waitForTimeout(150);
  const s5 = await stato();
  await pg.keyboard.press("ArrowLeft"); await pg.waitForTimeout(150);
  const s6 = await stato();
  dice(s4.t === s4.rit && s5.t === 2 * s4.rit, `⛔ → avanza di un ritardo fra fori (${s4.rit} ms): ${s4.t}, poi ${s5.t}`, JSON.stringify([s4, s5]));
  dice(s6.t === s4.rit, `← torna indietro di un ritardo: da ${s5.t} a ${s6.t}`, JSON.stringify(s6));
  for (const [tasto, atteso] of [["1", 0], ["3", 2], ["4", 3]]) {
    await pg.keyboard.press(tasto); await pg.waitForTimeout(400);
    const s = await stato();
    dice(s.cam === atteso, `il tasto «${tasto}» accende la camera ${atteso + 1} (accesa: ${s.cam + 1})`, JSON.stringify(s));
  }
  await pg.keyboard.press("1"); await pg.waitForTimeout(300);
  await pg.focus("#pKg");
  await pg.keyboard.press("3"); await pg.keyboard.press("Space"); await pg.waitForTimeout(400);
  const s7 = await stato();
  dice(s7.cam === 0 && s7.play === "▶", `⛔ scrivendo in un campo, «3» e Spazio non toccano il 3D (camera ${s7.cam + 1}, «${s7.play}»)`, JSON.stringify(s7));
  await pg.keyboard.press("Escape"); await libera();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 9;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato scorciatoie del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
