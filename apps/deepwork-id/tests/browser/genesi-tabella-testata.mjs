/* GENESI — CON MOLTI FORI LA RIGA DEI TITOLI DELLA TABELLA RESTA IN VISTA (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-tabella-testata.mjs [--porta=9863]
     node genesi-tabella-testata.mjs --controprova         (testata non ferma, scatola che scorre: DEVE cadere)
     node genesi-tabella-testata.mjs --controprova=fuoco   (solo la cella col fuoco lasciata dietro: DEVE cadere)
     node genesi-tabella-testata.mjs --controprova=fascia  (la testata ferma a 56 px, righe che scorrono sopra: DEVE cadere)
   Due controprove perché le domande dipendono l'una dall'altra: con la testata che non sta ferma nessuna cella
   le può finire dietro, quindi la domanda sul fuoco non ha la sua scena e lì si dichiara non misurata.

   PERCHÉ ESISTE. Con 180 fori (30 per fila × 6 file, il massimo della maglia) la tabella dei fori è alta
   9.500 px. Scorrendola sul telefono fino al foro 120 si leggeva «671,5» senza nessun titolo in vista: la x o il
   ritardo? La riga dei titoli ora resta ferma in cima (`sticky`). Non bastava scriverlo: la tabella stava in una
   scatola `overflow-x:auto`, che fa da contenitore che scorre, e il `sticky` si attaccava a LEI invece che alla
   schermata — scritto lì dentro non avrebbe fatto niente, senza un errore.

   LE DOMANDE, a 390, 480 e 1366 px, con 180 fori e la tabella aperta, portato in vista il foro 150:
     · la testata è nello schermo, in alto, e al suo centro c'è LEI (non una riga passata sopra): `elementFromPoint`,
       non la sola posizione;
     · SOPRA la testata non si vede nessuna riga della tabella (10/12, sera). La testata stava a 56 px dall'alto
       «sotto il marchio» — e il marchio sulla schermata del progetto non c'è (sta a `z-index:10`, la schermata a
       30): nella fascia scorrevano due righe e mezza di numeri SOPRA i titoli. La domanda prima era «in alto»,
       cioè fra 0 e 130 px, e lo dava per buono. Si chiede al browser che cosa c'è in tre punti della fascia;
     · la tabella non scorre di lato (la scatola non è più quella che scorre: se un giorno servisse, questa prova
       cade e lo dice);
     · un titolo nella testata ferma si preme ancora: «carica» ordina per carica;
     · una cella che prende il fuoco mentre sta DIETRO la testata (Maiusc+Tab tornando su) viene portata sotto di
       lei, non lasciata coperta (`scroll-margin`);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CP = (process.argv.find((a) => a.startsWith("--controprova")) || "").split("=");
const CONTROPROVA = CP[0] === "--controprova", FUOCO = CONTROPROVA && CP[1] === "fuoco", FASCIA = CONTROPROVA && CP[1] === "fascia";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9863;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — la testata non ferma, la scatola che scorre (che spegne il
   `sticky` senza dirlo), la cella col fuoco lasciata dietro la testata */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI_TESTATA = [
  [PAGINA, ".ft-h{position:sticky;top:-64px;", ".ft-h{top:-64px;"],
  [PAGINA, ".ft-scorri{overflow:visible}", ".ft-scorri{overflow-x:auto}"],
];
const DIFETTI_FUOCO = [
  [PAGINA, ".ft-r input,.ft-num{scroll-margin-top:64px}", ".ft-r input,.ft-num{}"],
];
/* la forma del telefono di prima del 10/12 sera: la testata lasciava 56 px «al marchio», a ogni larghezza */
const DIFETTI_FASCIA = [
  [PAGINA, ".ft-h{position:sticky;top:-64px;", ".ft-h{position:sticky;top:-8px;"],
  [PAGINA, ".ft-r input,.ft-num{scroll-margin-top:64px}", ".ft-r input,.ft-num{scroll-margin-top:112px}"],
];
const DIFETTI = FUOCO ? DIFETTI_FUOCO : FASCIA ? DIFETTI_FASCIA : DIFETTI_TESTATA;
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
const SEGNO = join(R, "__genesi-tabella-testata-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tabella-testata-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
let koFascia = 0, koPrima = 0;
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: la riga dei titoli della tabella dei fori resta in vista${CONTROPROVA ? " · controprova" + (FUOCO ? " (il fuoco)" : FASCIA ? " (la fascia sopra)" : " (la testata)") : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 25, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 30, file: 6 };
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "180 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForFunction(() => { const D2 = window.__genesi && window.__genesi.D2; return D2 && D2.holes.length === 180 && document.getElementById("ft-apri"); }, null, { timeout: 15000 }).catch(() => {});
const aperta = await pg.evaluate(async () => {
  const sec = document.getElementById("ft-sec"); if (!sec) return 0;
  if (sec.classList.contains("closed")) document.getElementById("ft-apri").click();
  await new Promise((r) => setTimeout(r, 400));
  return document.querySelectorAll("#ft-corpo .ft-r").length;
});
if (aperta !== 180) nonMisurati.push(`la tabella non ha 180 righe (${aperta}): la scena non è quella da provare`);
else {
  for (const w of [390, 480, 1366]) {
    await pg.setViewportSize({ width: w, height: 844 }); await pg.waitForTimeout(300);
    const m = await pg.evaluate(async () => {
      const riga = document.querySelector('#ft-corpo .ft-r[data-i="149"]'); riga.scrollIntoView({ block: "center" });
      await new Promise((r) => setTimeout(r, 200));
      const h = document.querySelector("#ft-corpo .ft-h"), hr = h.getBoundingClientRect();
      const cy = hr.top + hr.height / 2, cx = hr.left + hr.width / 2;
      const sopra = (cy >= 0 && cy < innerHeight) ? document.elementFromPoint(cx, cy) : null;
      const sc = document.querySelector(".ft-scorri");
      /* la fascia fra il bordo alto e la testata: che cosa c'è, a sinistra, al centro e a destra */
      const fascia = hr.top >= 2 ? [12, cx, innerWidth - 12].map((x) => { const e = document.elementFromPoint(x, hr.top / 2); return e && e.closest(".ft-r") ? (e.closest(".ft-r").dataset.i || "riga") : null; }).filter((v) => v !== null) : [];
      return { fascia, top: Math.round(hr.top), basso: Math.round(hr.bottom), mia: !!(sopra && sopra.closest(".ft-h")),
        sopra: sopra ? (sopra.className || sopra.tagName).toString().slice(0, 40) : null,
        lato: sc.scrollWidth - sc.clientWidth, pagina: document.scrollingElement.scrollWidth - innerWidth,
        scorsa: document.getElementById("scr-design").scrollTop };
    });
    dice(m.scorsa > 3000 && m.top >= 0 && m.top <= 130 && m.mia, `⛔ ${w} px, portato in vista il foro 150: la riga dei titoli è in cima allo schermo, e al suo centro c'è lei`, JSON.stringify(m));
    if (m.top >= 0 && m.mia) { koPrima = ko; dice(m.fascia.length === 0, `⛔ ${w} px: sopra la testata ferma non si vede nessuna riga della tabella (testata a ${m.top} px dall'alto)`, JSON.stringify(m)); if (ko > koPrima) koFascia++; }
    else nonMisurati.push(`${w} px: la testata non è ferma in vista, la fascia sopra non ha la sua scena`);
    dice(m.lato <= 0 && m.pagina <= 0, `${w} px: la tabella non scorre di lato e la pagina nemmeno`, JSON.stringify(m));
  }
  /* un titolo della testata FERMA si preme ancora: a 390 px, «carica» */
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(300);
  const t = await pg.evaluate(async () => {
    document.querySelector('#ft-corpo .ft-r[data-i="149"]').scrollIntoView({ block: "center" });
    await new Promise((r) => setTimeout(r, 200));
    const bt = document.querySelector('#ft-corpo .ft-h button[data-ord="kg"]'), r = bt.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, inVista: r.top >= 0 && r.bottom <= innerHeight };
  });
  if (!t.inVista) dice(false, "il titolo «carica» della testata ferma è in vista per premerlo", JSON.stringify(t));
  else {
    await pg.mouse.click(t.x, t.y);
    await pg.waitForTimeout(400);
    const on = await pg.evaluate(() => { const bt = document.querySelector('#ft-corpo .ft-h button[data-ord="kg"]'); return !!(bt && bt.classList.contains("on")); });
    dice(on, "un titolo della testata ferma si preme ancora: «carica» ordina per carica", JSON.stringify(t));
    await pg.evaluate(async () => { const bt = document.querySelector('#ft-corpo .ft-h button[data-ord="n"]'); bt.click(); await new Promise((r) => setTimeout(r, 300)); if (!bt.classList.contains("on")) document.querySelector('#ft-corpo .ft-h button[data-ord="n"]').click(); await new Promise((r) => setTimeout(r, 300)); });
  }
  /* Maiusc+Tab tornando su: la cella che prende il fuoco non resta dietro la testata */
  for (const w of [390, 1366]) {
    await pg.setViewportSize({ width: w, height: 844 }); await pg.waitForTimeout(300);
    const f = await pg.evaluate(async () => {
      const righe = [...document.querySelectorAll("#ft-corpo .ft-r")];
      righe[149].scrollIntoView({ block: "center" });
      await new Promise((r) => setTimeout(r, 200));
      const hb = document.querySelector("#ft-corpo .ft-h").getBoundingClientRect().bottom;
      /* la prima riga il cui campo della carica sta, anche solo in parte, dietro la testata */
      const dietro = righe.find((r) => { const c = r.querySelector('input[data-campo="kg"]').getBoundingClientRect(); return c.top < hb && c.bottom > hb - 60 && c.bottom > 0; });
      if (!dietro) return { nessuna: true };
      const prima = dietro.querySelector('input[data-campo="kg"]');
      const sotto = dietro.nextElementSibling.querySelector('input[data-campo="kg"]');
      sotto.focus(); await new Promise((r) => setTimeout(r, 100));
      return { hb: Math.round(hb), id: prima.id, sotto: sotto.id, primaTop: Math.round(prima.getBoundingClientRect().top) };
    });
    if (f.nessuna) { nonMisurati.push(`${w} px: nessuna cella dietro la testata da cui partire`); continue; }
    /* Maiusc+Tab finché il fuoco arriva alla carica della riga di sopra (in mezzo ci sono il numero del foro e le
       altre celle: quante, dipende da quante colonne la larghezza mostra) */
    for (let k = 0; k < 12; k++) {
      await pg.keyboard.press("Shift+Tab");
      if (await pg.evaluate((id) => document.activeElement && document.activeElement.id === id, f.id)) break;
    }
    await pg.waitForTimeout(400);
    const dopo = await pg.evaluate(() => { const a = document.activeElement, hb = document.querySelector("#ft-corpo .ft-h").getBoundingClientRect().bottom;
      return { id: a && a.id, top: a ? Math.round(a.getBoundingClientRect().top) : null, hb: Math.round(hb) }; });
    if (dopo.id !== f.id) nonMisurati.push(`${w} px: Maiusc+Tab non è arrivato alla cella attesa (${dopo.id} invece di ${f.id})`);
    else dice(dopo.top >= dopo.hb - 1, `⛔ ${w} px: Maiusc+Tab tornando su porta la cella SOTTO la testata, non dietro`, JSON.stringify({ prima: f, dopo }));
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 13;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato testata della tabella dei fori di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  /* la testata: cadono le tre larghezze e il titolo da premere, e le due domande sul fuoco restano senza scena
     (dichiarate); il fuoco: tutto resta in piedi tranne le due domande sul fuoco */
  const buona = colpiti.size === DIFETTI.length && (FUOCO
    ? (!nonMisurati.length && ko === 2 && ok + ko === ATTESE)
    : FASCIA ? (!nonMisurati.length && koFascia === 3 && ok + ko === ATTESE)
    : (ko >= 4 && nonMisurati.every((n) => /nessuna cella dietro la testata|la fascia sopra non ha la sua scena/.test(n))));
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
