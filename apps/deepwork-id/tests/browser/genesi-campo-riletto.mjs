/* GENESI — UN NUMERO MOSTRATO IN UN CAMPO NON DIVENTA UN ALTRO NUMERO NEL PROGETTO.
     node genesi-campo-riletto.mjs [--porta=9001]
     node genesi-campo-riletto.mjs --controprova            (rimette il difetto: DEVE cadere dove dichiara)
     node genesi-campo-riletto.mjs --controprova=derivato   (toglie SOLO l'eccezione dell'esplosivo totale)

   Nato il 28/11 guardando uno scatto dei «Parametri volata»: il progetto salvato aveva la carica a 112,5 kg, il
   campo mostrava «113», l'esplosivo totale diceva 2700 (24 × 112,5). Misurato: il campo era scritto con ZERO
   decimali, e ogni modifica di un qualunque parametro rilegge TUTTI i campi — quindi cambiando il ritardo tra
   file la carica del progetto diventava 113 e il totale 2.712, senza che nessuno l'avesse toccata. Stessa strada
   per la profondità (campo a un decimale: «12,25» → 12,3), per la distanza del recettore, e per l'esplosivo totale
   scritto a mano (2.710 → carica 112,9 → mostrata «113» → riletta → 2.712).
   ⏱️ Stessa notte, la stessa domanda sulle TENDINE: un ritardo tra fori di 30 ms (da un file) non è fra le quattro
   voci di «Ritardo foro», e la tendina restava vuota mentre il progetto contava con 30. Adesso la voce si
   aggiunge (`selMostra`), nel 2D e nel pannello del 3D.
   La cura è nella radice (`gsv` scrive il campo con le cifre che servono a rileggerlo uguale: `decimaliFedeli`,
   nel modulo). Questo banco fa il giro vero: volata salvata → «Apri» → si cambia UN ALTRO campo → si rilegge il
   progetto.

   ⚠️ DUE CONTROPROVE, PERCHÉ I DUE DIFETTI SI ESCLUDONO: senza le cifre fedeli l'esplosivo totale esce comunque
   arrotondato, quindi la sua eccezione («derivato»: è un numero calcolato, non riletto) si prova da sola.
   ⚠️ E una cosa che la prima stesura sbagliava: presumeva che la carica AUTOMATICA avesse decimali, e le dava
   un'eccezione. Non ne ha — il modulo la arrotonda al chilo — e la controprova «passava» per quella presunzione
   sbagliata, non per il difetto rimesso. L'eccezione è stata tolta: ne resta una sola, quella che serve.
   ⚠️ LA PRECONDIZIONE: se la volata non si apre coi suoi 24 fori il caso finisce fra i NON MISURATI, e il banco
   non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: un valore con più di tre decimali (non lo scrive nessuno a mano: arriva da un
   file) viene mostrato a tre e, riletto, perde il resto. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const _arg = process.argv.find((a) => a.startsWith("--controprova")) || "";
const CONTROPROVA = !!_arg, SOLO_DERIVATO = _arg === "--controprova=derivato";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9001;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `perCampo(+v, derivato ? _d : decimaliFedeli(+v, _d));`, `perCampo(+v, _d);`],
  [PAGINA, `selMostra($('dRit'), D2.ritardo);`, `$('dRit').value=D2.ritardo;`],
  [PAGINA, `selMostra($('pRit'), P.ritardo);`, `$('pRit').value=P.ritardo;`],
];
const DIFETTI_DERIVATO = [
  [PAGINA, `scartoCaricheProprie(D2.holes, D2.kg)),0,true); }`, `scartoCaricheProprie(D2.holes, D2.kg)),0); }`],
];
const ATTIVI = SOLO_DERIVATO ? DIFETTI_DERIVATO : DIFETTI;
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    const perQui = ATTIVI.filter(([file]) => p.endsWith(file));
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
const SEGNO = join(R, "__genesi-riletto-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-riletto-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

/* volata salvata coi ritocchi → «Apri»; rende la pagina e un lettore dello stato e dei campi */
async function apri(nome, ritocchi) {
  const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, { ...D, ...ritocchi });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(900);
  await pg.evaluate(() => {
    const l = document.getElementById("loginBtn"); if (l) l.click();
    const c = document.getElementById("consensoOk");
    if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
  });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && window.__genesi && window.__genesi.D2.holes.length === 24 && document.querySelectorAll("#d2-scheda .sv-row").length > 10, null, { timeout: 12000 }).then(() => true).catch(() => false);
  if (!aperta) { nonMisurati.push(`${nome} (la volata non si è aperta nel 2D coi suoi 24 fori)`); await pg.close(); return null; }
  await pg.waitForTimeout(500);
  const leggi = () => pg.evaluate(() => { const D2 = window.__genesi.D2, v = (id) => (document.getElementById(id) || {}).value;
    return { kg: D2.kg, prof: D2.prof, recDist: D2.recDist, kgAuto: D2.kgAuto, ritardo: D2.ritardo, cKg: v("dKg"), cTot: v("dKgTot"), cProf: v("dH"), cRec: v("dRecDist"), cRit: v("dRit") }; });
  /* «si cambia UN ALTRO campo»: il ritardo tra file, e si esce dal campo */
  const altroCampo = async (v) => { const el = pg.locator("#dRitFila"); await el.scrollIntoViewIfNeeded(); await el.fill(String(v)); await el.blur(); await pg.waitForTimeout(450); };
  return { pg, errori, leggi, altroCampo };
}

console.log(`\n════════ Genesi: il numero mostrato nel campo non cambia il progetto${CONTROPROVA ? " · controprova" + (SOLO_DERIVATO ? " (esplosivo totale)" : "") : ""} ════════`);

/* 1 — la carica con la virgola */
console.log("\n· carica salvata 112,5 kg");
const a = await apri("carica 112,5", { kg: 112.5 });
if (a) {
  const p0 = await a.leggi(); await a.altroCampo(90); const p1 = await a.leggi();
  dice(a.errori.length === 0 && p0.kg === 112.5 && p0.cKg === "112,5", "⛔ appena aperta: il progetto ha 112,5 kg e il campo mostra «112,5» (prima «113»)", JSON.stringify(p0), "carica");
  dice(p1.kg === 112.5 && p1.cKg === "112,5" && p1.cTot === "2700", "⛔ cambiato il ritardo tra file: la carica è ANCORA 112,5 kg e l'esplosivo totale 2700 (prima: 113 e 2712, senza che nessuno la toccasse)", JSON.stringify(p1), "carica");
  /* e il pannello del 3D riceve lo stesso numero */
  await a.pg.evaluate(() => document.getElementById("d2-cta").click());
  await a.pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 8000 }).catch(() => {});
  await a.pg.waitForTimeout(600);
  const p3 = await a.pg.evaluate(() => ({ schermo: document.body.className, pKg: document.getElementById("pKg").value, Pkg: window.__genesi.P.kg }));
  dice(/scr-sim/.test(p3.schermo) && p3.pKg === "112,5" && p3.Pkg === 112.5, "⛔ e nel pannello del 3D «Carica per foro» è «112,5» (prima «113», che il pannello rileggeva)", JSON.stringify(p3), "pannello3d");
  await a.pg.close();
}

/* 2 — la profondità e la distanza del recettore */
console.log("\n· profondità 12,25 m e recettore a 1.250,55 m");
const c = await apri("profondità e recettore", { prof: 12.25, recDist: 1250.55 });
if (c) {
  const p0 = await c.leggi(); await c.altroCampo(90); const p1 = await c.leggi();
  dice(p0.cProf === "12,25" && p1.prof === 12.25 && p1.cProf === "12,25", "⛔ la profondità resta 12,25 m nel campo e nel progetto dopo aver toccato un altro campo (prima: «12,3», e 12,3)", JSON.stringify([p0.cProf, p1.prof, p1.cProf]), "profondita");
  dice(p0.cRec === "1250,55" && p1.recDist === 1250.55, "⛔ la distanza del recettore resta 1.250,55 m (prima: «1250,6», e 1.250,6)", JSON.stringify([p0.cRec, p1.recDist, p1.cRec]), "distanza");
  await c.pg.close();
}

/* 3 — l'esplosivo totale scritto a mano */
console.log("\n· esplosivo totale scritto a mano: 2710 kg su 24 fori");
const t = await apri("esplosivo totale", {});
if (t) {
  const el = t.pg.locator("#dKgTot"); await el.scrollIntoViewIfNeeded(); await el.fill("2710"); await el.blur(); await t.pg.waitForTimeout(600);
  const p0 = await t.leggi(); await t.altroCampo(90); const p1 = await t.leggi();
  dice(p0.kgAuto === false && p0.kg === 112.9 && p0.cKg === "112,9" && p0.cTot === "2710", "⛔ scritto 2710: la carica per foro è 112,9 kg, il campo lo mostra, e il totale resta «2710» (prima: mostrata «113», riletta, e il totale diventava 2712)", JSON.stringify(p0), "totale");
  dice(p1.kg === 112.9 && p1.cKg === "112,9", "e la carica resta 112,9 kg dopo aver toccato un altro campo", JSON.stringify(p1), "totale");
  dice(/^\d+$/.test(p1.cTot) && p1.cTot === "2710", "l'esplosivo totale è un numero CALCOLATO (24 × 112,9 = 2709,6) e si mostra intero: «2710» — lì l'arrotondamento è una scelta di lettura, perché quel campo non viene riletto come dato", p1.cTot, "totale-intero");
  await t.pg.close();
}

/* 4 — la carica AUTOMATICA: il modulo la dà già intera, e toccando altro non cambia */
console.log("\n· carica automatica");
const u = await apri("carica automatica", { kgAuto: true });
if (u) {
  const p0 = await u.leggi(); await u.altroCampo(90); const p1 = await u.leggi();
  dice(p0.kgAuto === true && Number.isInteger(p0.kg) && p0.cKg === String(p0.kg) && p0.cTot === String(p0.kg * 24), `la carica automatica è ${p0.kg} kg, intera nel progetto e nel campo; il totale è «${p0.cTot}»`, JSON.stringify(p0));
  dice(p1.kgAuto === true && p1.kg === p0.kg && p1.cKg === p0.cKg && p1.cTot === p0.cTot, "e toccando un altro campo resta automatica e uguale: il numero mostrato non rientra come dato", JSON.stringify([p0.kg, p1.kg, p1.cKg, p1.cTot]));
  await u.pg.close();
}

/* 5 — un ritardo tra fori che non è fra le voci della tendina */
console.log("\n· ritardo tra fori 30 ms (non è fra le voci della tendina)");
const r = await apri("ritardo 30 ms", { ritardo: 30 });
if (r) {
  const p0 = await r.leggi(); await r.altroCampo(90); const p1 = await r.leggi();
  dice(p0.ritardo === 30 && p0.cRit === "30" && p1.ritardo === 30 && p1.cRit === "30", "⛔ la tendina «Ritardo foro» MOSTRA 30, il valore del progetto, e resta 30 dopo aver toccato un altro campo (prima: tendina vuota)", JSON.stringify([p0.ritardo, p0.cRit, p1.ritardo, p1.cRit]), "tendina");
  await r.pg.evaluate(() => document.getElementById("d2-cta").click());
  await r.pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 8000 }).catch(() => {});
  await r.pg.waitForTimeout(600);
  const p3 = await r.pg.evaluate(() => ({ schermo: document.body.className, pRit: document.getElementById("pRit").value, Prit: window.__genesi.P.ritardo }));
  dice(/scr-sim/.test(p3.schermo) && p3.pRit === "30" && p3.Prit === 30, "⛔ e nel pannello del 3D la tendina del ritardo mostra 30 (prima: vuota)", JSON.stringify(p3), "tendina3d");
  await r.pg.close();
}

const ATTESE = 12;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato campo riletto di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = SOLO_DERIVATO ? ["totale-intero"] : ["carica", "pannello3d", "profondita", "distanza", "totale", "tendina", "tendina3d"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${ATTIVI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === ATTIVI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
