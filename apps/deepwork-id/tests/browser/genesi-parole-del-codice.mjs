/* GENESI — NESSUNA PAROLA DEL CODICE SULLO SCHERMO, QUALUNQUE CAMPO SIA ROVINATO.
     node genesi-parole-del-codice.mjs [--porta=8989]
     node genesi-parole-del-codice.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 28/11 da una sonda a tappeto: una volata salvata con UN campo rovinato alla volta — in due modi, vuoto
   (`null`) e con una parola (`"abc"`) — aperta dal percorso vero (Home → «Apri»), e poi letta TUTTA: la scheda, i
   pannelli del 2D e il foglio stampabile. La domanda è una sola: c'è scritto «null», «NaN», «undefined» o
   «Infinity»? Su 27 campi × 2 modi ne uscivano due:
     · diametro vuoto → «la spalla o il diametro non danno un rapporto leggibile (spalla 3,00 m, Ø null mm)»:
       la riga chiedeva a `volataSenzaValori` della sola spalla, e stampava il diametro grezzo;
     · una parola nella resistenza della roccia → «Brillabilità — A · BI —», «HF NaN», sotto «roccia
       dura/massiccia: serve PF alto», e «Carica consigliata ~71 kg/foro (PF 0,55–0,80)» dove con la roccia
       vera sono ~50: quattro copie dello stesso ternario (`A<=6 ? … : A<=10 ? … : dura`), e su un NaN vince
       l'ultimo ramo. Con una parola nel MODULO ELASTICO, invece, il fattore roccia usciva pieno (8,1): `'abc'<50`
       è falso, e la durezza prendeva il ramo sbagliato.
   La cura: `classeBrillabilita` e `fattoreRocciaSenzaConto` nel modulo (un fattore roccia che non è un numero non
   ha classe), `fattoreRoccia` che non tiene per buona una parola, e la riga «Spalla / Ø» che nomina il diametro.

   ⚠️ LA PRECONDIZIONE: se una volata non si apre nel 2D il caso finisce fra i NON MISURATI, con il suo nome, e
   il banco non esce zero — un caso non guardato non è un caso pulito.
   ⚠️ FUORI PERIMETRO, DICHIARATO: guarda il 2D e il foglio del report. Non apre il 3D, non scarica i CSV e l'XML
   (li guardano `genesi-documenti-che-escono` e `genesi-ritardo-illeggibile`), e la domanda è sulle PAROLE: un
   numero sbagliato ma scritto bene qui non si vede. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8989;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `const _senzaBD=volataSenzaValori({B:D2.B, diam:D2.diam});`, `const _senzaBD=volataSenzaValori({B:D2.B});`],
  [PAGINA, `Ø '+gnum(Dmm,0)+' mm).'`, `Ø '+Dmm+' mm).'`],
  [MODULO, `  if (typeof A !== 'number' || !Number.isFinite(A)) return { calcolabile:false, chiave:null, nome:'', pf:null, cls:null };\n`, ``],
  [MODULO, `ucs:_sceltaRoccia(D2.ucs, r.ucs), eMod:_sceltaRoccia(D2.eMod, r.eMod),`, `ucs:D2.ucs||r.ucs, eMod:D2.eMod||r.eMod,`],   // ⏱️ 14/12: la scelta sta in `rocciaUsata`, che `fattoreRoccia` legge
  [MODULO, `HF=(Number.isNaN(E)||Number.isNaN(ucs)) ? NaN : (E<50?E/3:ucs/5),`, `HF=E<50?E/3:ucs/5,`],
  // 15/12 · la frase che dopo un punto ricomincia minuscola («JF 80. brillabilità media: …»)
  [PAGINA, `media:'Brillabilità media: cura PF e timing per evitare oversize.'`, `media:'brillabilità media: cura PF e timing per evitare oversize.'`],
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
const SEGNO = join(R, "__genesi-parole-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-parole-${process.pid}`)).text();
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
  perRow: 12, file: 2, decks: 1, deckStem: 1, cPerf: 4, cExpl: 1.2, cInnesco: 6, valMat: 8, errColl: 0.1, dev: 1,
  relLo: 5, relHi: 15, acquaCol: 0 };
const CAMPI = ["B", "S", "diam", "prof", "kg", "stem", "sub", "incl", "ucs", "eMod", "ritardo", "ritardoFila", "recFreq", "recDist",
  "perRow", "file", "decks", "deckStem", "cPerf", "cExpl", "cInnesco", "valMat", "errColl", "dev", "relLo", "relHi", "acquaCol"];
/* la parola intera, non un pezzo di un'altra: «annullato» non è «null» */
const PAROLA = "(^|[^a-zà-ù])(null|undefined|NaN|Infinity)(?![a-zà-ù])";

/* volata salvata con i ritocchi → «Apri» → tutto il testo del 2D e del foglio, più le tre righe sorvegliate */
async function apri(nome, ritocchi) {
  const pg = await b.newPage({ viewport: { width: 430, height: 950 } });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => {
    localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "fori", design: dd }]));
    window.open = () => ({ document: { write: (h) => { window.__doc = (window.__doc || "") + h; }, close() {} }, focus() {}, print() {} });
  }, { ...DESIGN, ...ritocchi });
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
  await pg.waitForTimeout(350);
  await pg.evaluate(() => { window.__doc = null; document.getElementById("btn-report")?.click(); });
  await pg.waitForTimeout(450);
  const r = await pg.evaluate((src) => {
    const re = new RegExp(src, "i"), trovate = [], visti = new Set(); let letti = 0;
    for (const e of document.querySelectorAll("#scr-design *")) {
      if (e.children.length > 6) continue;
      const t = (e.textContent || "").replace(/\s+/g, " ").trim();
      if (!t || t.length > 700 || visti.has(t)) continue; visti.add(t); letti += t.length;
      const i = t.search(re); if (i >= 0) trovate.push("SCHERMO · " + t.slice(Math.max(0, i - 70), i + 40));
    }
    const dd = new DOMParser().parseFromString(window.__doc || "", "text/html");
    for (const e of dd.querySelectorAll("td, th, p, li, h1, h2, h3, div")) {
      if (e.children.length > 2) continue;
      const t = (e.textContent || "").replace(/\s+/g, " ").trim(), i = t.search(re);
      if (i >= 0) trovate.push("FOGLIO · " + t.slice(Math.max(0, i - 70), i + 40));
    }
    const riga = (lab) => { const el = document.querySelector(`#d2-scheda .sv-row[data-lab="${lab}"]`); return el ? (el.querySelector(".sv-val")?.textContent || "").replace(/\s+/g, " ").trim() + " ¦ " + el.textContent.replace(/\s+/g, " ").trim() : null; };
    /* ⛔ 15/12 — UNA FRASE CHE DOPO UN PUNTO RICOMINCIA MINUSCOLA. Nella scheda le spiegazioni si compongono a pezzi
       («… JF 80. » + «brillabilità media: …»), e il pezzo scritto per stare in testa finisce dopo un punto. Le sigle che
       finiscono col punto (es., ecc., def.) non sono una fine di frase. */
    const SIGLE = new Set(["es", "ecc", "def", "cfr", "n", "vs", "ca", "sez", "art", "pag", "tab", "fig", "nr", "rif",
      "confin", "sottoperf", "perf", "det", "incl", "borr", "espl"]), minuscole = [];
    // ⚠️ la parola prima del punto si prende dalle sue ULTIME lettere: `textContent` incolla il valore alla spiegazione («(0,30·B)sottoperf.»)   // le ultime sono abbreviazioni delle etichette della scheda («Confin. colletto», «Sottoperf.»)
    let righeScheda = 0;
    for (const el of document.querySelectorAll("#d2-scheda .sv-row")) { righeScheda++;
      const t = el.textContent.replace(/\s+/g, " ");
      for (const m of t.matchAll(/(\S+)\. ([a-zà-ù])/g)) if (!SIGLE.has(((m[1].match(/[A-Za-zà-ù]+$/) || [""])[0]).toLowerCase())) minuscole.push((el.dataset.lab || "?") + " · …" + t.slice(Math.max(0, m.index - 30), m.index + m[0].length + 25)); }
    return { trovate: [...new Set(trovate)], letti, minuscole, righeScheda, foglio: (window.__doc || "").length, spalla: riga("Spalla / Ø"), brill: riga("Brillabilità (BI/A)"), consigliata: riga("Carica consigliata (regola)") };
  }, PAROLA);
  await pg.close();
  return { ...r, errori };
}

console.log(`\n════════ Genesi: nessuna parola del codice sullo schermo${CONTROPROVA ? " · controprova" : ""} ════════`);

/* 0 — la volata sana: le tre righe coi loro numeri */
const sana = await apri("la volata sana", {});
if (sana) {
  dice(sana.errori.length === 0 && sana.trovate.length === 0 && sana.letti > 3000 && sana.foglio > 2000, `volata sana: nessuna parola del codice in ${sana.letti} caratteri di schermo e nel foglio, nessun errore di pagina`, JSON.stringify([sana.errori[0], sana.trovate[0], sana.letti, sana.foglio]));
  dice(sana.righeScheda > 20 && sana.minuscole.length === 0, `⛔ (15/12) nessuna frase della scheda ricomincia minuscola dopo un punto (${sana.righeScheda} righe lette)`, sana.minuscole.slice(0, 3).join(" ‖ "), "maiuscola");
  dice(/^8,1 A/.test(sana.brill || "") && /Brillabilità media: cura PF e timing/.test(sana.brill || "") && /^~50 kg\/foro \(PF 0,40–0,55\)/.test(sana.consigliata || "") && sana.spalla !== null && !/non calcolabile/.test(sana.spalla),
    "volata sana: brillabilità 8,1 «media», carica consigliata ~50 kg/foro (PF 0,40–0,55), «Spalla / Ø» col suo badge — i numeri di prima", JSON.stringify([sana.brill, sana.consigliata, sana.spalla]).slice(0, 300));
}

/* 1 — a tappeto: ogni campo, rovinato in due modi */
const tenuti = {};
for (const campo of CAMPI) for (const [come, v] of [["vuoto", null], ["una parola", "abc"]]) {
  const nome = `${campo} = ${come}`, r = await apri(nome, { [campo]: v });
  if (!r) continue;
  tenuti[campo + "/" + come] = r;
  const segno = (campo === "diam" && come === "vuoto") ? "diametro" : ((campo === "ucs" && come === "una parola") ? "ucs" : undefined);
  dice(r.errori.length === 0 && r.trovate.length === 0, `${nome}: nessuna parola del codice sullo schermo né sul foglio`, r.errori[0] || r.trovate.slice(0, 2).join(" ‖ "), segno);
}

/* 2 — le tre righe, lette dove il difetto stava */
const dv = tenuti["diam/vuoto"], up = tenuti["ucs/una parola"], ep = tenuti["eMod/una parola"];
if (dv) dice(/^non calcolabile/.test(dv.spalla || "") && /un valore non si legge: diametro/.test(dv.spalla || ""),
  "⛔ diametro vuoto: «Spalla / Ø» dice «non calcolabile» e NOMINA il diametro (prima: «Ø null mm»)", dv.spalla, "spalla-diam");
if (up) {
  dice(/^non calcolabile/.test(up.brill || "") && /resistenza della roccia/.test(up.brill || "") && !/roccia dura|roccia facile|brillabilità media/.test(up.brill || ""),
    "⛔ una parola nella resistenza: «Brillabilità» dice «non calcolabile» e nomina il campo, senza un verdetto (prima: «— A · BI —» e sotto «roccia dura/massiccia»)", up.brill, "brill");
  dice(/^non calcolabile/.test(up.consigliata || "") && !/\d+ kg\/foro/.test(up.consigliata || "") && /resistenza della roccia/.test(up.consigliata || ""),
    "⛔ e «Carica consigliata» non dà chili (prima: «~71 kg/foro (PF 0,55–0,80)», venti in più del vero, da un campo rovinato)", up.consigliata, "consigliata");
}
if (ep) dice(/^non calcolabile/.test(ep.brill || "") && /modulo elastico/.test(ep.brill || ""),
  "⛔ una parola nel modulo elastico: «Brillabilità» dice «non calcolabile» (prima: 8,1 pieno, dal ramo sbagliato della durezza)", ep.brill, "emod");

const ATTESE = 3 + CAMPI.length * 2 + 4;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato parole del codice di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 sulla sana, ${CAMPI.length} campi × 2 modi, 4 sulle righe)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["diametro", "spalla-diam", "ucs", "brill", "consigliata", "emod", "maiuscola"];
  const mancati = VOLUTI.filter((v) => !caduti.has(v));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
