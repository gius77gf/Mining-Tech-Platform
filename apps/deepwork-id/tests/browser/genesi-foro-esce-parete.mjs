/* IL FORO CHE ESCE DALLA PARETE CAMBIA LA VOLATA (03/12, richiesta del fondatore).
     node genesi-foro-esce-parete.mjs [--porta=11114]
     node genesi-foro-esce-parete.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   ⛔ PERCHÉ ESISTE. Il fondatore, 03/12: «impostando l'inclinazione a 30 gradi il foro fuoriesce dalla parete, quindi
   non arriva alla fine del fronte, ma se si simula la volata il fronte salta esattamente come in ogni altra
   simulazione». `genesi-causa-effetto.mjs` l'aveva misurato: inclinazione 0° → 30°, NESSUN effetto. Qui si pretende,
   sulla stessa volata (spalla 3 m, gradone 10 m, sottoperforazione 0,9 m), che a 30°:
     · la scheda di verifica dica «Fori che escono dalla parete», in rosso, e a 0° no;
     · la simulazione lasci in piedi il gradino che nessun foro raggiunge (un pezzo per foro, alto quanto dice
       `spallaLungoIlForo`) e che quel gradino si VEDA a fine sparo;
     · la roccia sopra l'uscita parta più veloce (spalla più sottile → velocità più alta, Roth 1979): gittata media
       più lunga che a 0°;
     · e che a 0° la volata sia IDENTICA a prima — nessun gradino, nessun fattore: le volate verticali non cambiano.
   ⚠️ Contrassegno col pid sulla cartella servita. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11114);
const CONTROPROVA = process.argv.includes("--controprova");
const PAGINA = "apps/genesi/genesi.html";
/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const DIFETTI = [
  /* la roccia non raggiunta che parte lo stesso, come prima */
  [PAGINA, `      if(_sl && (f.h - py) > _fineForo) continue;\n`, ``],
  /* la velocità che non sente la spalla, come prima */
  [PAGINA, ` * heaveFac * _fwdFac * _spallaFac;`, ` * heaveFac * _fwdFac;`],
  /* la scheda che tace */
  [PAGINA, `    if(_esc.length){ const s=_es0.s;`, `    if(false){ const s=_es0.s;`],
  /* la riga aperta coi bottoni dei fori stretta in mezza scheda, come prima */
  [PAGINA, `.sv-row.open:has(.sv-tempi),.sv-row.open:has(.sv-foro){grid-column:1/-1}`, `.sv-row.open:has(.sv-tempi){grid-column:1/-1}`],
  /* il gradino che non si vede */
  [PAGINA, `if(m && m.userData.piede) m.userData.piede.visible = tau >= 0;`, `if(m && m.userData.piede) m.userData.piede.visible = false;`],
];
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const colpiti = new Set();
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); } let c = readFileSync(p);
  if (CONTROPROVA) { const perQui = DIFETTI.filter(([file]) => p.endsWith(file)); if (perQui.length) { let t = c.toString("utf8");
    let k = 0; for (const [file, da, a] of DIFETTI) { if (p.endsWith(file) && t.includes(da)) { t = t.replace(da, a); colpiti.add(k); } k++; } c = Buffer.from(t, "utf8"); } }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(c); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-esce-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-esce-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0; const caduti = new Set(), nonMisurati = [];
const dice = (cond, testo, dettaglio, tag) => { if (cond) { ok++; console.log("  ✓ " + testo); } else { ko++; if (tag) caduti.add(tag); console.log("  ✗ " + testo + (dettaglio !== undefined ? "  → " + dettaglio : "")); } };
const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, incl: 0 };
const errori = [];
async function apri(design) {
  const cx = await b.newContext({ viewport: { width: 1200, height: 800 }, locale: "it-IT", deviceScaleFactor: 1 }); const pg = await cx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "x", design: dd }])); }, design);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  const su = await pg.waitForFunction(() => document.body.className.includes("scr-design") && document.querySelector("#d2-scheda .sv-row"), null, { timeout: 12000 }).then(() => true).catch(() => false);
  const scheda = su ? await pg.evaluate(() => [...document.querySelectorAll("#d2-scheda .sv-row")].map((r) => ({ lab: r.dataset.lab, rosso: !!r.querySelector(".sv-dot.sv-bad"), testo: r.textContent }))) : null;
  const largo = su ? await pg.evaluate(async () => { const r = document.querySelector('#d2-scheda .sv-row[data-lab="Fori che escono dalla parete"]'); if (!r) return null; r.click(); await new Promise((f) => setTimeout(f, 300)); const g = r.parentElement.getBoundingClientRect().width; return { riga: Math.round(r.getBoundingClientRect().width), griglia: Math.round(g) }; }) : null;
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  const sim = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.SIM, null, { timeout: 12000 }).then(() => true).catch(() => false);
  let m = null;
  if (sim) {
    m = await pg.evaluate(() => { const S = window.__genesi.SIM, c = S.chunks.filter((x) => x.vy < 3), media = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length);
      return { piedi: (S.piedi || []).map((p) => +p.h.toFixed(2)), blocchi: S.chunks.length, gittata: +media(c.map((x) => -x.lz)).toFixed(2) }; });
    m.aZero = await pg.evaluate(() => window.__genesi.SIM.fori.filter((f) => f.tDet <= 0).length);   // i fori che sparano all'istante 0: il loro gradino è giusto che si veda già
    m.vistiPrima = await pg.evaluate(() => { window.__genesi.seek(0); return window.__genesi.piediVisibili; });
    m.vistiDopo = await pg.evaluate(() => { window.__genesi.seek(99999); return window.__genesi.piediVisibili; });
  }
  await cx.close(); return { scheda, m, largo };
}
console.log(`\n════════ Genesi: il foro che esce dalla parete cambia la volata${CONTROPROVA ? " · controprova" : ""} ════════`);
const v0 = await apri(BASE), v30 = await apri({ ...BASE, incl: 30 });
if (!v0.scheda || !v30.scheda) nonMisurati.push("la scheda di verifica non si è disegnata");
if (!v0.m || !v30.m) nonMisurati.push("la simulazione non è partita");
if (!nonMisurati.length) {
  const r30 = v30.scheda.find((r) => r.lab === "Fori che escono dalla parete"), r0 = v0.scheda.find((r) => r.lab === "Fori che escono dalla parete");
  dice(!!r30 && r30.rosso && /24 fori/.test(r30.testo) && /6,0 m di foro/.test(r30.testo) && /5,2 m di profondità/.test(r30.testo),
    "⛔ a 30° la scheda dice in rosso che i 24 fori escono dalla parete dopo 6,0 m di foro, a 5,2 m di profondità", r30 ? r30.testo.slice(0, 160) : "riga assente", "scheda");
  dice(!r0, "a 0° la riga non c'è (una maglia sana non guadagna righe)", r0 && r0.testo.slice(0, 80));
  dice(!!v30.largo && v30.largo.riga >= v30.largo.griglia * 0.9, `⛔ aperta, la riga coi bottoni dei fori prende tutta la larghezza della scheda (${v30.largo && v30.largo.riga} px su ${v30.largo && v30.largo.griglia}) — prima restava in una colonna, a 390 px un bottone per riga`, JSON.stringify(v30.largo), "largo");
  dice(v30.m.piedi.length === 24 && v30.m.piedi.every((h) => Math.abs(h - 4.8) < 0.1), `⛔ a 30° la simulazione lascia in piedi il gradino non raggiunto: ${v30.m.piedi.length} pezzi alti ${[...new Set(v30.m.piedi)].join(", ")} m (attesi 24 da 4,8)`, JSON.stringify(v30.m.piedi.slice(0, 4)));
  dice(v30.m.blocchi < v0.m.blocchi * 0.7, `⛔ e quella roccia non parte: ${v30.m.blocchi} blocchi lanciati contro ${v0.m.blocchi} a 0°`, `${v30.m.blocchi}/${v0.m.blocchi}`, "piede");
  dice(v30.m.gittata > v0.m.gittata * 1.5, `⛔ la roccia sopra l'uscita parte più veloce (spalla più sottile): gittata media ${v30.m.gittata} m contro ${v0.m.gittata} a 0°`, `${v30.m.gittata}/${v0.m.gittata}`, "spalla");
  dice(v30.m.vistiPrima === v30.m.aZero && v30.m.aZero < 24 && v30.m.vistiDopo === 24, `⛔ il gradino si vede a fine sparo (${v30.m.vistiDopo} su 24) e all'istante 0 solo sotto i fori che sparano a 0 ms (${v30.m.vistiPrima} su ${v30.m.aZero}): prima lo copre il fronte intatto`, `${v30.m.vistiPrima}/${v30.m.vistiDopo}`, "visibile");
  dice(v0.m.piedi.length === 0 && v0.m.vistiDopo === 0, "a 0° nessun gradino: le volate verticali non cambiano", JSON.stringify(v0.m.piedi));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 9;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato foro che esce dalla parete: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const VOLUTI = ["scheda", "piede", "spalla", "visibile", "largo"], mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✘ CONTROPROVA NON DISTINGUE");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
