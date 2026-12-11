/* GENESI — LA TABELLA DEI FORI DA TASTIERA: INVIO CONFERMA, ESC ABBANDONA, CTRL+Z ANNULLA (11/12).
     node genesi-tabella-tasti.mjs [--porta=9921]
     node genesi-tabella-tasti.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato da una seconda passata sulla tabella dei fori, premendo i tasti come chi la usa con la tastiera. Scritto
   «99» in una cella e premuto Esc, il «99» restava lì, e al primo tocco altrove VENIVA APPLICATO: il contrario di
   quello che Esc vuol dire. Nei programmi di riferimento (ricerca «Tabella dei fori nei concorrenti»: in DataBlast
   Invio o il clic altrove confermano) e in ogni foglio di calcolo, Esc rimette quello che c'era.
   Le domande, col mouse e la tastiera veri:
     · Invio conferma: scritto «70,5» nella carica del primo foro e premuto Invio, il foro ha 70,5 kg suoi;
     · Ctrl+Z, fuori dalla cella, lo annulla (dentro una cella il tasto resta della cella: annulla il testo);
     · Esc abbandona: scritto «99» nella carica del secondo foro e premuto Esc, la cella torna al valore di prima, e
       uscendo dalla cella il foro NON prende il 99 (e non nasce un passo da annullare);
     · Esc su una cella non toccata non fa niente di suo;
     · e la stessa regola nella SCHEDA DEL FORO sopra la tela (la x e la carica): lì «7» nella x, Esc e un tocco
       altrove spostavano il foro a 7 m; nel pannello dei parametri del 2D; e (11/12, 03:45) nel pannello
       «Parametri» del 3D, dove la scena si rifaceva col valore abbandonato.
   ⚠️ LA PRECONDIZIONE: se la volata non si apre o la tabella non mostra le righe, il banco lo dichiara fra i NON
   MISURATI e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9921;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — Esc che non fa niente (com'era prima dell'11/12) */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `function _escRimette(e){ const t=e.target;`, `function _escRimette(e){ return; const t=e.target;`],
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
const SEGNO = join(R, "__genesi-tabtasti-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tabtasti-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: la tabella dei fori da tastiera — Invio conferma, Esc abbandona${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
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
const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && window.__genesi && window.__genesi.D2.holes.length === 24 && document.getElementById("ft-apri"), null, { timeout: 12000 }).then(() => true).catch(() => false);
/* lo splash d'avvio (#splash) resta sopra la tela per qualche secondo: un clic sulla pianta prima che sparisca
   cade sul suo SVG, non sul foro (misurato: elementFromPoint → svg.sp-g) */
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 25000 }).catch(() => {});
let pronta = false;
if (!aperta) nonMisurati.push("la volata non si è aperta nel 2D coi suoi 24 fori");
else {
  await pg.evaluate(() => { const a = document.getElementById("ft-apri"); if (a.getAttribute("aria-expanded") !== "true") a.click(); });
  pronta = await pg.waitForFunction(() => document.querySelectorAll("#ft-corpo .ft-r").length === 24, null, { timeout: 6000 }).then(() => true).catch(() => false);
  if (!pronta) nonMisurati.push("la tabella dei fori non mostra le sue 24 righe");
}


const stato = (i) => pg.evaluate((i) => { const D = window.__genesi.D2, c = document.getElementById("ft-kg-" + i);
  return { kg: D.holes[i].kg === undefined ? null : D.holes[i].kg, annulla: window.__genesi.d2UndoLen, cella: c ? c.value : null, fuoco: document.activeElement ? document.activeElement.id : null }; }, i);
if (pronta) {
  /* Invio conferma */
  await pg.click("#ft-kg-0", { clickCount: 3 }); await pg.keyboard.type("70,5"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(350);
  let s = await stato(0);
  dice(s.kg === 70.5 && s.annulla === 1, `Invio conferma: scritto «70,5» nella carica del foro, il foro ha 70,5 kg suoi (passi da annullare: ${s.annulla})`, JSON.stringify(s));
  /* dopo una conferma «com'era» è il valore confermato: riscritto «80» nella stessa cella, Esc rimette 70,5 */
  await pg.click("#ft-kg-0", { clickCount: 3 }); await pg.keyboard.type("80"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(250);
  s = await stato(0);
  dice(s.cella === "70,5" && s.kg === 70.5, `⛔ dopo una conferma, Esc rimette il valore CONFERMATO: riscritto «80», la cella torna «${s.cella}»`, JSON.stringify(s), "esc");
  /* Ctrl+Z fuori dalla cella */
  await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.waitForTimeout(150);
  const primaZ = await stato(0);
  await pg.keyboard.press("Control+z"); await pg.waitForTimeout(350);
  s = await stato(0);
  /* confrontata con lo stato di un attimo prima, non con lo zero: così non cade a cascata se la riga sopra è caduta */
  dice(s.annulla === primaZ.annulla - 1 && s.kg !== primaZ.kg, `Ctrl+Z, fuori dalla cella, annulla l'ultima modifica (carica ${primaZ.kg} → ${s.kg}, la cella dice «${s.cella}»)`, JSON.stringify([primaZ, s]));
  /* Esc abbandona */
  await pg.click("#ft-kg-1", { clickCount: 3 }); await pg.keyboard.type("99"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(250);
  const dopoEsc = await stato(1);
  dice(dopoEsc.cella === "58" && dopoEsc.fuoco === "ft-kg-1", `⛔ Esc abbandona: scritto «99» e premuto Esc, la cella torna «${dopoEsc.cella}» e il fuoco resta lì`, JSON.stringify(dopoEsc), "esc");
  await pg.mouse.click(5, 5); await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.waitForTimeout(350);
  const uscito = await stato(1);
  dice(uscito.kg === null && uscito.annulla === 0, `⛔ e uscendo dalla cella il foro NON prende il 99, e non nasce un passo da annullare (carica propria ${uscito.kg}, passi ${uscito.annulla})`, JSON.stringify(uscito), "esc");
  /* Esc su una cella non toccata: niente di suo */
  /* confrontata con sé stessa prima e dopo, non con lo zero: così non cade a cascata se la riga sopra è caduta */
  const primaFerma = await stato(2);
  await pg.click("#ft-kg-2"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
  const ferma = await stato(2);
  dice(ferma.cella === primaFerma.cella && ferma.kg === primaFerma.kg && ferma.annulla === primaFerma.annulla, "Esc su una cella non toccata non cambia niente", JSON.stringify([primaFerma, ferma]));
  /* la SCHEDA DEL FORO sopra la tela: la stessa regola, e qui pesava di più — «7» nella x, Esc e un tocco altrove
     spostavano il foro a 7 m. Si sceglie il foro 4 dalla sua riga (il numero), poi due campi: la x e la carica. */
  await pg.evaluate(() => { const q = document.querySelector('#ft-corpo [data-sel="3"]'); if (q) q.click(); });
  await pg.waitForTimeout(300);
  for (const [id, nome] of [["diX", "la x"], ["diKg", "la carica"]]) {
    const prima = await pg.evaluate((id) => { const e = document.getElementById(id), D = window.__genesi.D2; return e && D.sel === 3 ? { v: e.value, foro: JSON.stringify(D.holes[3]), passi: window.__genesi.d2UndoLen } : null; }, id);
    if (!prima) { nonMisurati.push(`la scheda del foro 4 non mostra il campo ${id}`); continue; }
    await pg.click("#" + id, { clickCount: 3 }); await pg.keyboard.type("7"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
    const cella = await pg.evaluate((id) => document.getElementById(id).value, id);
    await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.waitForTimeout(350);
    const dopo = await pg.evaluate(() => ({ foro: JSON.stringify(window.__genesi.D2.holes[3]), passi: window.__genesi.d2UndoLen }));
    dice(cella === prima.v && dopo.foro === prima.foro && dopo.passi === prima.passi, `⛔ nella scheda del foro, ${nome}: scritto «7» e premuto Esc il campo torna «${cella}», e uscendo il foro non cambia`, JSON.stringify({ prima, cella, dopo }), "esc");
  }
  /* il pannello dei parametri: i suoi campi li riempie il programma, quindi il loro valore «dell'HTML» non è quello
     mostrato (la carica mostra 58, l'HTML dice 60). Scritta «7» nella spalla ed Esc, la spalla resta quella. */
  const B0 = await pg.evaluate(() => { const e = document.getElementById("dB"); return e && e.offsetParent ? { v: e.value, B: window.__genesi.D2.B } : null; });
  if (!B0) nonMisurati.push("il campo della spalla nel pannello dei parametri non è in vista");
  else {
    await pg.click("#dB", { clickCount: 3 }); await pg.keyboard.type("7"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
    const cella = await pg.evaluate(() => document.getElementById("dB").value);
    await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.waitForTimeout(400);
    const B1 = await pg.evaluate(() => window.__genesi.D2.B);
    dice(cella === B0.v && B1 === B0.B, `⛔ nel pannello dei parametri: scritta «7» nella spalla ed Esc, il campo torna «${cella}» e la spalla resta ${B1} m (non il valore scritto nell'HTML)`, JSON.stringify({ B0, cella, B1 }), "esc");
  }
  /* il pannello «Parametri» del 3D (`#params`, fuori dalle schermate): lì «7» nella profondità, Esc e un tocco
     altrove rifacevano la scena con 7 m. Si va al 3D dal bottone vero del 2D. */
  await pg.evaluate(() => document.getElementById("d2-cta") && document.getElementById("d2-cta").click());
  const nel3d = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && document.getElementById("pProf") && document.getElementById("pProf").offsetParent, null, { timeout: 15000 }).then(() => true).catch(() => false);
  if (!nel3d) nonMisurati.push("il pannello dei parametri del 3D non è in vista");
  else {
    const p0 = await pg.evaluate(() => document.getElementById("pProf").value);
    await pg.click("#pProf", { clickCount: 3 }); await pg.keyboard.type("7"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
    const pE = await pg.evaluate(() => document.getElementById("pProf").value);
    await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.waitForTimeout(500);
    const p1 = await pg.evaluate(() => document.getElementById("pProf").value);
    dice(pE === p0 && p1 === p0, `⛔ nel pannello del 3D: scritto «7» nella profondità ed Esc, il campo torna «${pE}» e uscendo resta «${p1}» (la scena non si rifà con 7 m)`, JSON.stringify({ p0, pE, p1 }), "esc");
  }
  dice(errori.length === 0, "nessun errore di pagina", errori[0]);
}

const ATTESE = 11;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato tabella dei fori da tastiera di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["esc"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE && ko === 7;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
