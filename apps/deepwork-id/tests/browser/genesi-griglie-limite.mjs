/* GENESI — LA SCHEDA SULLE GRIGLIE AL LIMITE: UN FORO, UN FORO PER FILA, DUE FORI IN FILA.
     node genesi-griglie-limite.mjs [--porta=8994]
     node genesi-griglie-limite.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 15/12 leggendo la scheda riga per riga su griglie che la dimostrazione non ha. Su UN foro diceva «Timing
   inter-foro 12,0 ms/m — ritardo alto: relief eccessivo tra fori» (non c'è un altro foro), «Ogni foro parte da solo:
   nessun altro entro 8 ms», «Carica nel foro: 52 % il più pieno … il più pieno è il foro 1»; con UN FORO PER FILA
   ancora «ritardo alto tra fori» e «1 collegamenti»; con DUE FORI IN FILA «12,0–12,0 ms/m … Qui va da 12,0 a 12,0».
   ⏱️ 17/12: e con una carica scritta a mano su due fori, uno scarico e uno pieno, «Energia per foro» diceva
   «1 diluiti / 1 concentrati» (trovato con un setaccio sul sorgente: le tre griglie di qui non ci arrivavano).
   Le cure sono nel modulo (`nessunaFilaConDueFori`, `fraseFinestraMic` col numero dei fori, `intervalloScritto`) e
   nella pagina; le prove node le guardano una per una, questo banco le guarda dove l'utente le legge.

   ⚠️ LA PRECONDIZIONE: se una volata non si apre nel 2D il caso finisce fra i NON MISURATI, col suo nome, e il banco
   non esce zero. ⚠️ FUORI PERIMETRO, DICHIARATO: solo la scheda del 2D; il foglio e il 3D li guardano altri banchi. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8994;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — uno per famiglia, ognuno col segno della riga che deve cadere */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `if(nessunaFilaConDueFori(D2.holes)===true){`, `if(false){`],
  [MODULO, `return nFori === 1 ? "C'è un foro solo: la MIC è la sua carica."`, `return false ? "C'è un foro solo: la MIC è la sua carica."`],
  [PAGINA, `' <span>'+plurale(HH.length,'collegamento','collegamenti')+' · '`, `' <span>collegamenti · '`],
  [MODULO, `export function intervalloScritto(a, b){ return a === b ? a : a + '–' + b; }`, `export function intervalloScritto(a, b){ return a + '–' + b; }`],
  [PAGINA, `(c.verificati===1?'della capienza':'il più pieno')`, `'il più pieno'`],
  // 17/12 · «1 diluiti / 1 concentrati» nella riga «Energia per foro», con una carica scritta a mano su due fori
  [PAGINA, `_ricPlur(gi,'diluito','diluiti')+' / '+_ricPlur(su,'concentrato','concentrati')`, `gi+' diluiti / '+su+' concentrati'`],
  // 15/12 · il «Numero fori» del 3D che sostituiva in silenzio la scena del progetto con una fila sola
  [PAGINA, `if(_el && _el.id==='pFori'){ rimettiParametri3D(); toast(`, `if(_el && _el.id==='pFori'){ const nf=Math.max(6,Math.min(24,+$('pFori').value||P.fori)); if(nf!==P.fori){ P.fori=nf; P.foriH=null; P.holes=null; } } if(false){ toast(`],
  // 15/12 · e «Genera volata» che rifiutava un numero scritto dalla pagina («il massimo è 24: 180 è troppo»)
  [PAGINA, `  if(simSource==='progetto' && $('pFori')) $('pFori').value=Math.max(6,Math.min(24,Math.round(+$('pFori').value)||P.fori||12));\n`, ``],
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
const SEGNO = join(R, "__genesi-griglie-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-griglie-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const DESIGN = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, incl: 0,
  esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false,
  ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300,
  decks: 1, deckStem: 1, cPerf: 4, cExpl: 1.2, cInnesco: 6, valMat: 8, errColl: 0.1, dev: 1, relLo: 5, relHi: 15, acquaCol: 0 };

/* volata salvata con la griglia → «Apri» → righe della scheda aperte, lette per etichetta */
async function apri(nome, griglia) {
  const pg = await b.newPage({ viewport: { width: 390, height: 900 } });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => {
    localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Griglia", data: "2026-07-12", sintesi: "fori", design: dd }]));
  }, { ...DESIGN, ...griglia });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(700);
  await pg.evaluate(() => {
    const l = document.getElementById("loginBtn"); if (l) l.click();
    const c = document.getElementById("consensoOk");
    if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
  });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && (document.getElementById("d2-scheda")?.textContent || "").trim().length > 20, null, { timeout: 12000 }).then(() => true).catch(() => false);
  if (!aperta) { nonMisurati.push(`${nome} (la volata non si è aperta nel 2D)`); await pg.close(); return null; }
  /* un foro con la sua carica, come nella sonda che ha trovato «il più pieno è il foro 1» */
  if (griglia.perRow === 1 && griglia.file === 1) await pg.evaluate(() => { const g = window.__genesi; g.D2.holes[0].kg = 30; g.renderScheda2D(); });
  /* due fori con la carica scritta a mano, uno scarico e uno pieno: uno diluito e uno concentrato. Il consumo specifico
     per foro si ricalcola con la funzione del modulo (lo stesso modulo che la pagina ha già caricato) */
  if (griglia.kgFori) await pg.evaluate(async (k) => { const m = await import("/apps/genesi/genesi-data.js"); const g = window.__genesi;
    k.forEach((v, i) => { g.D2.holes[i + 3].kg = v; }); m.computeEnergia2D(g.D2); g.renderScheda2D(); }, griglia.kgFori);
  await pg.waitForTimeout(350);
  const r = await pg.evaluate(() => {
    const righe = {};
    for (const el of document.querySelectorAll("#d2-scheda .sv-row")) {
      if (!el.classList.contains("open")) el.click();
      righe[el.dataset.lab] = { val: (el.querySelector(".sv-val")?.textContent || "").replace(/\s+/g, " ").trim(),
        tutto: el.textContent.replace(/\s+/g, " "), cls: el.className + " " + [...el.querySelectorAll("[class*='sv-']")].map((x) => x.className).join(" "), fori: window.__genesi.D2.holes.length };
    }
    return righe;
  });
  await pg.close();
  return { righe: r, errori, fori: Object.values(r)[0]?.fori };
}
/* la stessa volata, portata nel 3D col bottone vero («Simula questa volata»), pagina lasciata aperta */
async function apri3D(nome, griglia) {
  const pg = await b.newPage({ viewport: { width: 1100, height: 800 } });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => {
    localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Griglia", data: "2026-07-12", sintesi: "fori", design: dd }]));
  }, { ...DESIGN, ...griglia });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(700);
  await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); const c = document.getElementById("consensoOk");
    if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); } });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 12000 }).catch(() => {});
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  const nel3D = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.SIM && window.__genesi.SIM.fori.length > 0, null, { timeout: 15000 }).then(() => true).catch(() => false);
  if (!nel3D) { nonMisurati.push(`${nome} (la volata non è arrivata nel 3D)`); await pg.close(); return null; }
  await pg.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = function (m) { window.__toasts.push(String(m)); return t.apply(this, arguments); }; });
  return { pg, errori };
}
const stato3D = (pg) => pg.evaluate(() => { const g = window.__genesi; return { scena: g.SIM.fori.length, file: new Set(g.SIM.fori.map((f) => f.zoff || 0)).size,
  campo: document.getElementById("pFori").value, titolo: (document.getElementById("pTitle") || {}).textContent, msg: window.__toasts.join(" | ") }; });
const riga = (x, lab) => (x && x.righe[lab]) || { val: "", tutto: "", cls: "" };
const testo = (x) => Object.values((x && x.righe) || {}).map((v) => v.tutto).join(" ‖ ");

console.log(`\n════════ Genesi: la scheda sulle griglie al limite${CONTROPROVA ? " · controprova" : ""} ════════`);

const uno = await apri("un foro", { perRow: 1, file: 1 });
if (uno) {
  dice(uno.errori.length === 0 && uno.fori === 1, `un foro: la volata si apre con un foro, nessun errore di pagina`, uno.errori[0] || uno.fori);
  const tf = riga(uno, "Timing inter-foro");
  dice(/non si applica/.test(tf.val) && /un foro solo/.test(tf.val) && /sv-info/.test(tf.cls), "⛔ un foro: «Timing inter-foro» non si applica (in azzurro), non «ritardo alto tra fori»", tf.val + " · " + tf.cls, "timing");
  dice(/C'è un foro solo: la MIC è la sua carica\./.test(riga(uno, "MIC (carica/ritardo)").tutto) && !/Ogni foro parte da solo/.test(riga(uno, "MIC (carica/ritardo)").tutto),
    "⛔ un foro: la MIC dice «C'è un foro solo», non «Ogni foro parte da solo: nessun altro»", riga(uno, "MIC (carica/ritardo)").tutto.slice(-160), "mic");
  const cf = riga(uno, "Carica nel foro");
  dice(/della capienza/.test(cf.val) && /nell'unico foro verificato \(foro 1\)/.test(cf.tutto) && !/il più pieno/.test(cf.tutto),
    "⛔ un foro: «Carica nel foro» non dice «il più pieno è il foro 1»", cf.val + " · " + cf.tutto.slice(-200), "pieno");
}
const colonna = await apri("un foro per fila", { perRow: 1, file: 2 });
if (colonna) {
  dice(colonna.errori.length === 0 && colonna.fori === 2, `un foro per fila: la volata si apre con due fori, nessun errore di pagina`, colonna.errori[0] || colonna.fori);
  const tf = riga(colonna, "Timing inter-foro");
  dice(/non si applica/.test(tf.val) && /un foro per fila/.test(tf.val), "⛔ un foro per fila: «Timing inter-foro» non si applica", tf.val, "timing");
  dice(/^1 collegamento ·/.test(riga(colonna, "Rete di innesco").val), "⛔ un foro per fila: «1 collegamento», non «1 collegamenti»", riga(colonna, "Rete di innesco").val, "collegamento");
}
const fila = await apri("due fori in fila", { perRow: 2, file: 1 });
if (fila) {
  dice(fila.errori.length === 0 && fila.fori === 2, `due fori in fila: la volata si apre con due fori, nessun errore di pagina`, fila.errori[0] || fila.fori);
  const tf = riga(fila, "Timing inter-foro");
  dice(!/non si applica/.test(tf.val) && /ms\/m/.test(tf.val), "due fori in fila: «Timing inter-foro» si giudica (c'è un vicino nella fila)", tf.val);
  const rl = riga(fila, "Relief per foro"), en = riga(fila, "Energia per foro");
  dice(!/(\d+,\d+)–\1\b/.test(rl.val + " " + en.val) && /Qui vale/.test(rl.tutto) && /Qui vale [\d,]+ kg\/m³ per ogni foro/.test(en.tutto),
    "⛔ due fori in fila: un intervallo dagli estremi uguali è un numero solo («Qui vale», non «12,0–12,0»)", rl.val + " · " + en.val, "intervallo");
}
const mano = await apri("sei per due, due cariche a mano", { perRow: 6, file: 2, kgFori: [30, 90] });
if (mano) {
  const en = riga(mano, "Energia per foro");
  dice(/\b1 diluito \/ 1 concentrato\b/.test(en.val), "⛔ un foro diluito e uno concentrato: «1 diluito / 1 concentrato», non «1 diluiti / 1 concentrati»", en.val, "diluito");
}
/* la domanda larga, su tutt'e quattro: niente frasi da uno scritte al plurale */
const tutte = [uno, colonna, fila, mano].filter(Boolean).map(testo).join(" ‖ ");
const DA_UNO = /\btutti i 1\b|\b1 (fori|collegamenti|file|righe|diluiti|concentrati)\b|\bfra ([\d,]+) e \2\b|\bOgni foro parte da solo\b(?=[^‖]*1 foro)/;
dice(tutte.length > 3000 && !DA_UNO.test(tutte), `nessuna frase da uno scritta al plurale nelle quattro schede (${tutte.length} caratteri)`, (tutte.match(DA_UNO) || [""])[0]);

/* 4 — la scena del progetto nel 3D: il «Numero fori» non la sostituisce in silenzio, e «Genera volata» non rifiuta un numero scritto dalla pagina */
const p3 = await apri3D("12 × 2 nel 3D", { perRow: 12, file: 2 });
if (p3) {
  const prima = await stato3D(p3.pg);
  dice(prima.scena === 24 && prima.campo === "24", `nel 3D il campo «Numero fori» dice i fori della scena (24), non quelli di una fila`, JSON.stringify(prima));
  await p3.pg.evaluate(() => { const el = document.getElementById("pFori"); el.value = "14"; el.dispatchEvent(new Event("change", { bubbles: true })); });
  await p3.pg.waitForTimeout(1200);
  const dopo = await stato3D(p3.pg);
  dice(dopo.scena === 24 && dopo.file === 2 && dopo.campo === "24" && /si cambia là/.test(dopo.msg) && /progetto 2D/.test(dopo.titolo || ""),
    "⛔ scrivere 14 nel «Numero fori» di una scena del progetto NON la sostituisce con una fila sola: resta di 24 fori su 2 file, e si dice dove si cambia", JSON.stringify(dopo), "scena");
  dice(p3.errori.length === 0, "nessun errore di pagina nel 3D", p3.errori[0]);
  await p3.pg.close();
}
const p180 = await apri3D("30 × 6 nel 3D", { perRow: 30, file: 6 });
if (p180) {
  await p180.pg.evaluate(() => { window.__toasts.length = 0; const bt = [...document.querySelectorAll("button")].find((e) => /Genera volata/.test(e.textContent)); bt && bt.click(); });
  await p180.pg.waitForTimeout(1500);
  const g = await stato3D(p180.pg);
  dice(g.scena === 24 && /Volata generata/.test(g.msg) && !/il massimo è 24/.test(g.msg),
    "⛔ da una scena di 180 fori «Genera volata» fa una volata di prova di 24, senza rifiutare un numero che nessuno ha scritto", JSON.stringify(g), "genera");
  await p180.pg.close();
}

const ATTESE = 16;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato griglie al limite di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 griglie nel 2D, 2 nel 3D)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["timing", "mic", "pieno", "collegamento", "intervallo", "diluito", "scena", "genera"];
  const mancati = VOLUTI.filter((v) => !caduti.has(v));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
