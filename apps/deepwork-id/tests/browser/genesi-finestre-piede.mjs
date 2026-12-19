/* GENESI — LE FINESTRE: I BOTTONI RESTANO IN VISTA, ANCHE SU UN TELEFONO.
     node genesi-finestre-piede.mjs [--porta=9005]
     node genesi-finestre-piede.mjs --controprova          (toglie il piede fisso, le due righe, il numero con l'unità)
     node genesi-finestre-piede.mjs --controprova=bordo    (rimette l'imbottitura sulla scheda: il piede resta 18 px su)

   Nato il 29/11 aprendo le quattro finestre di Genesi (Riconciliazione, Signature-hole, Legge di sito, Manda a
   Sentinella) su un telefono — scatti guardati, poi misurati. A 390×664 e a 320×568 tre finestre su quattro si
   aprivano con TUTTI i bottoni fuori dalla vista, «Chiudi» compreso, in fondo a uno scorrimento che niente
   annunciava (nella Riconciliazione 430 px più giù). Il core tiene il piede della finestra sempre visibile
   (`.modal-foot{position:sticky}`), e così fa la finestra condivisa di questa stessa pagina: adesso anche queste.
   Nella stessa passata, nella finestra per Sentinella: «58» e, a capo, «kg» — un numero separato dalla sua unità.

   La prima stesura della cura è stata bocciata dallo scatto: con l'imbottitura sulla scheda e un margine negativo
   sul piede, `bottom:0` lo fermava 18 px più su e il testo spuntava SOTTO i bottoni. È la passata `=bordo`.

   ⚠️ LA PRECONDIZIONE: una finestra che non si apre va fra i NON MISURATI e il banco non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: si prova il lavoro da soli sul computer (dentro un'organizzazione la
   Riconciliazione mostra un quinto bottone: su un telefono farebbe una terza riga, e qui non si misura). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const MODO = (process.argv.find((a) => a.startsWith("--controprova")) || "");
const CONTROPROVA = !!MODO, BORDO = MODO === "--controprova=bordo";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9005;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — due famiglie che non possono stare insieme (senza il piede
   fisso la domanda «arriva fino al bordo?» non ha più senso) */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI_BORDO = [
  [PAGINA, `border-radius:18px;padding:22px 22px 0;`, `border-radius:18px;padding:22px 22px 18px;`],
];
const DIFETTI = [
  [PAGINA, `flex-wrap:wrap;position:sticky;bottom:0;z-index:2;margin:16px -22px 0;`, `flex-wrap:wrap;margin:16px -22px 0;`],
  [PAGINA, `@media(max-width:480px){ .gmodal-foot{gap:6px;padding:10px 22px 14px} .gmodal-foot .btn{flex:1 1 calc(50% - 3px);min-width:0;white-space:normal;line-height:1.2} }`, ``],
  [PAGINA, `(prosa?'':';white-space:nowrap')`, `''`],
];
const ATTIVI = BORDO ? DIFETTI_BORDO : DIFETTI;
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
const SEGNO = join(R, "__genesi-finestre-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-finestre-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
/* ⏱️ 29/11, stessa giornata: la quinta è il confronto A/B, che era una finestra scritta a mano con gli stili in
   linea (a 320×568 i suoi due bottoni erano fuori vista) ed è diventata una `.gmodal` come le altre.
   ⏱️ 19/12: la sesta è la misura della pezzatura dalla foto, nata il 12/12 e rimasta fuori da questo elenco. Misurata
   entrando: già a posto alle tre misure (il piede fisso è della classe, non della finestra), e adesso è sorvegliata. */
const FINESTRE = [["riconOpen", "riconModal", "Riconciliazione"], ["sigOpen", "sigModal", "Signature-hole"], ["sitoOpen", "sitoModal", "Legge di sito"], ["sentOpen", "sentModal", "Manda a Sentinella"], ["cmpShow", "cmpModal", "Confronto A/B"], ["fotoOpen", "fotoModal", "Misura dalla foto"]];

console.log(`\n════════ Genesi: i bottoni delle finestre restano in vista${CONTROPROVA ? " · controprova" + (BORDO ? " (bordo)" : "") : ""} ════════`);

const tuttiErrori = [];
for (const [w, h] of [[390, 664], [320, 568], [1100, 800]]) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, locale: "it-IT" });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => tuttiErrori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(900);
  await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 12000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).then(() => true).catch(() => false);
  if (!aperta) { nonMisurati.push(`a ${w}×${h} la volata salvata non si è aperta`); await cx.close(); continue; }
  await pg.waitForTimeout(3000);
  /* due scatti, perché il confronto abbia la sua tabella intera (vuoto è una riga sola, e non scorre) */
  await pg.evaluate(() => { for (const id of ["cmpSaveA", "cmpSaveB"]) { const e = document.getElementById(id); if (e) e.click(); } }); await pg.waitForTimeout(700);

  for (const [apri, modale, nome] of FINESTRE) {
    await pg.evaluate((a) => { const e = document.getElementById(a); if (e) e.click(); }, apri);
    const su = await pg.waitForFunction((mm) => { const mo = document.getElementById(mm); return mo && getComputedStyle(mo).display !== "none" && mo.querySelector(".gmodal-foot button"); }, modale, { timeout: 6000 }).then(() => true).catch(() => false);
    if (!su) { nonMisurati.push(`a ${w}×${h} la finestra «${nome}» non si è aperta`); continue; }
    await pg.waitForTimeout(600);   // l'animazione d'ingresso sposta la scheda: si misura da ferma
    const m = await pg.evaluate((mm) => {
      const card = document.querySelector("#" + mm + " .gmodal-card"), foot = card.querySelector(".gmodal-foot"), cr = card.getBoundingClientRect(), bordo = parseFloat(getComputedStyle(card).borderBottomWidth) || 0;
      card.scrollTop = 0;
      const bott = [...foot.querySelectorAll("button")].filter((x) => getComputedStyle(x).display !== "none").map((x) => { const r = x.getBoundingClientRect(); return { t: x.textContent.trim().slice(0, 22), top: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width), vista: r.top >= cr.top - 1 && r.bottom <= cr.bottom + 1 && r.bottom <= innerHeight + 1 && r.left >= cr.left - 1 && r.right <= cr.right + 1 }; });
      const fr = foot.getBoundingClientRect(), stacco = Math.round((cr.bottom - bordo - fr.bottom) * 10) / 10, lati = [Math.round(fr.left - cr.left), Math.round(cr.right - fr.right)];
      /* in fondo allo scorrimento il piede non copre l'ultima riga del corpo */
      card.scrollTop = card.scrollHeight;
      const corpo = foot.previousElementSibling, ultimo = corpo.getBoundingClientRect().bottom, fr2 = foot.getBoundingClientRect();
      const coperto = Math.round((ultimo - fr2.top) * 10) / 10;
      card.scrollTop = 0;
      /* i valori numerici della finestra per Sentinella: quante righe di testo occupa ognuno */
      const spezzati = mm !== "sentModal" ? [] : [...card.querySelectorAll("#sentBody div > span:last-child")].filter((s) => /^[\d.,]+\s+\S+$/.test(s.textContent.trim())).filter((s) => { const rg = document.createRange(); rg.selectNodeContents(s); return new Set([...rg.getClientRects()].map((q) => Math.round(q.top))).size > 1; }).map((s) => s.textContent.trim());
      const nNumeri = mm !== "sentModal" ? 0 : [...card.querySelectorAll("#sentBody div > span:last-child")].filter((s) => /^[\d.,]+\s+\S+$/.test(s.textContent.trim())).length;
      return { bott, stacco, lati, coperto, scorre: card.scrollHeight > card.clientHeight + 1, righe: new Set(bott.map((x) => x.top)).size, spezzati, nNumeri, corpoPagina: document.documentElement.scrollWidth + "/" + innerWidth };
    }, modale);
    const dove = `${w}×${h}, «${nome}»`;
    dice(m.bott.length >= 2 && m.bott.every((x) => x.vista && x.h >= 44),
      `⛔ ${dove}: appena aperta, tutti i ${m.bott.length} bottoni sono in vista e alti almeno 44 px${m.scorre ? " (la finestra scorre: prima stavano in fondo allo scorrimento)" : ""}`, JSON.stringify(m.bott.filter((x) => !x.vista || x.h < 44)), "piede");
    dice(Math.abs(m.stacco) <= 1.5 && m.lati[0] <= 1 && m.lati[1] <= 1 && m.coperto <= 1 && m.corpoPagina === w + "/" + w,
      `⛔ ${dove}: il piede arriva fino al bordo della finestra (niente spunta sotto o ai lati dei bottoni), e in fondo allo scorrimento non copre l'ultima riga`, JSON.stringify({ staccoDalBordo: m.stacco, lati: m.lati, corpoCopertoDi: m.coperto }), "bordo");
    if (modale === "riconModal" && w < 480)
      dice(m.righe <= 2, `⛔ ${dove}: i quattro bottoni stanno in due righe (prima: tre, e il piede fisso si sarebbe mangiato un terzo della finestra)`, JSON.stringify(m.bott.map((x) => [x.t, x.top])), "righe");
    if (modale === "sentModal")
      dice(m.nNumeri >= 7 && m.spezzati.length === 0, `⛔ ${dove}: nessun numero va a capo lasciando sotto la sua unità (${m.nNumeri} valori guardati; prima, a 320 px: «58» e sotto «kg»)`, JSON.stringify(m.spezzati), "unita");
    await pg.evaluate((mm) => { const mo = document.getElementById(mm), ch = mo.querySelector('.gmodal-foot button[id$="Close"]'); if (ch) ch.click(); else mo.style.display = "none"; }, modale);
    await pg.waitForTimeout(250);
  }
  await cx.close();
}
dice(tuttiErrori.length === 0, "nessun errore di pagina aprendo e chiudendo le sei finestre alle tre misure", tuttiErrori[0]);

const ATTESE = 42;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato piede delle finestre di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 per finestra × 6 × 3 misure, 2 sulle righe, 3 sulle unità, 1 sugli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = BORDO ? ["bordo"] : ["piede", "righe", "unita"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${ATTIVI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === ATTIVI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
