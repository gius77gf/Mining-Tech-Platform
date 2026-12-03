/* GENESI — DALLA SCHEDA DI VERIFICA AL FORO: i fori che una riga nomina si toccano e portano al foro.
     node genesi-scheda-al-foro.mjs [--porta=8978]
     node genesi-scheda-al-foro.mjs --controprova   (rimette i due difetti: DEVE cadere dove dichiara)

   Nato il 03/12 da una ricerca sui programmi di progettazione delle volate (research_notes/Verifica del progetto
   prima del tiro): i controlli si leggono come colore sul foro, e in DataBlast si passa da un foro segnalato al
   successivo. Nella scheda di Genesi le righe «Carica nel foro» e «Fori che si toccano» nominavano i fori («foro 7:
   non entra», «fori 3–4») senza un modo di arrivarci. Il banco costruisce i due casi da utente vero — una carica
   enorme SCRITTA nella tabella dei fori — e un foro doppio messo nei dati, poi preme il bottone «foro N».

   ⚠️ LA PRECONDIZIONE: se la volata non si apre o la riga non compare, il banco lo dichiara fra i NON MISURATI e
   non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8978;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  // 1 · la riga nomina i fori e basta (com'era prima del 03/12)
  [PAGINA, `forati e carica per ritardo. Toccane uno qui sotto o nella pianta e toglilo o spostalo.'+_bottoniFori(_t.coppie.slice(0,4).flatMap(c=>[c.a,c.b]))});`, `forati e carica per ritardo. Toccane uno qui sotto o nella pianta e toglilo o spostalo.'});`],
  // 2 · il tocco sul bottone apre/chiude la riga invece di portare al foro
  [PAGINA, `    if(vai){ vaiAlForo(+vai.dataset.vai); return; }`, `    if(false){ }`],
  // 4 · il tocco sul grafico apre e chiude la riga invece di scegliere i fori
  [PAGINA, `    if(tg){ scegliFinestraDelGrafico(tg, e.clientX); return; }`, `    if(false){ }`],
  // 5 · il grafico disegnato a una larghezza fissa, e stretto nella colonna del testo (com'era la prima stesura)
  [PAGINA, `diagrammaTempiPerFoglio(D2.holes, D2.kg, { larghezza:_larghezzaTempi })`, `diagrammaTempiPerFoglio(D2.holes, D2.kg, { larghezza:360 })`],
  // 3 · la riga del relief nomina quanti fori sono fuori finestra, e basta
  [PAGINA, `        +_bottoniFori(HH.map((h,i)=>({i,r:h.relief,g:!!h.relFuoriFascia}))`, `        +(()=>'')(HH.map((h,i)=>({i,r:h.relief,g:!!h.relFuoriFascia}))`],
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
const SEGNO = join(R, "__genesi-alforo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-alforo-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: dalla scheda di verifica al foro${CONTROPROVA ? " · controprova" : ""} ════════`);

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

const riga = (lab) => pg.evaluate((lab) => { const r = document.querySelector(`#d2-scheda .sv-row[data-lab="${lab}"]`);
  return r ? { c: r.querySelector(".sv-dot").className, val: r.querySelector(".sv-val").innerText, fori: [...r.querySelectorAll("[data-vai]")].map((b) => +b.dataset.vai), testi: [...r.querySelectorAll("[data-vai]")].map((b) => b.textContent) } : null; }, lab);
async function premi(lab, i) {
  await pg.evaluate((lab) => { const r = document.querySelector(`#d2-scheda .sv-row[data-lab="${lab}"]`); if (r && !r.classList.contains("open")) r.click(); }, lab);
  const b = pg.locator(`#d2-scheda .sv-row[data-lab="${lab}"] [data-vai="${i}"]`);
  await b.scrollIntoViewIfNeeded(); await b.click(); await pg.waitForTimeout(350);
  return pg.evaluate((lab) => { const D2 = window.__genesi.D2, c = document.getElementById("d2-canvas").getBoundingClientRect(), r = document.querySelector(`#d2-scheda .sv-row[data-lab="${lab}"]`);
    const insp = document.getElementById("d2-insp");
    return { sel: D2.sel, tool: D2.tool, aperta: !!(r && r.classList.contains("open")), insp: insp && getComputedStyle(insp).display !== "none" ? insp.innerText.split("\n")[0] : "",
      tela: c.top < innerHeight && c.bottom > 0 }; }, lab);
}
const misura = (lab, i) => pg.evaluate(([lab, i]) => { const b = document.querySelector(`#d2-scheda .sv-row[data-lab="${lab}"] [data-vai="${i}"]`); if (!b) return null;
  b.scrollIntoView({ block: "center" });   // elementFromPoint vive nel viewport: sotto la piega risponde null
  const q = b.getBoundingClientRect(); const e = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return { w: q.width, h: q.height, suo: !!e && b.contains(e) }; }, [lab, i]);

if (pronta) {
  // 1 · CARICA NEL FORO: una carica che non entra, scritta nella cella della tabella come fa un utente
  const cella = pg.locator("#ft-kg-6"); await cella.scrollIntoViewIfNeeded(); await cella.fill("150"); await cella.blur(); await pg.waitForTimeout(500);
  let r = await riga("Carica nel foro");
  dice(!!r && /sv-bad/.test(r.c) && r.fori.includes(6), `la riga «Carica nel foro» è rossa e porta il bottone del foro a cui è stata data la carica (${r ? r.testi.join(", ") : "riga assente"})`, JSON.stringify(r), "bottoni");
  if (r && r.fori.includes(6)) {
    const m = await (async () => { await pg.evaluate(() => { const x = document.querySelector('#d2-scheda .sv-row[data-lab="Carica nel foro"]'); if (x && !x.classList.contains("open")) x.click(); }); return misura("Carica nel foro", 6); })();
    dice(!!m && m.w >= 44 && m.h >= 44 && m.suo, `il bottone è un bersaglio di tocco vero: ${m ? Math.round(m.w) + "×" + Math.round(m.h) : "?"} px, e il suo centro è suo`, JSON.stringify(m));
    const s = await premi("Carica nel foro", 6);
    dice(s.sel === 6 && /^Foro/.test(s.insp), `⛔ premerlo sceglie quel foro e apre la sua scheda («${s.insp}», sel ${s.sel})`, JSON.stringify(s), "vai");
    dice(s.aperta, `e la riga resta aperta: il tocco era per il foro, non per la riga`, JSON.stringify(s), "vai");
    dice(s.tela, `la pianta è in vista dopo il tocco`, JSON.stringify(s));
  } else nonMisurati.push("la riga «Carica nel foro» senza il bottone del foro 7 (i casi dopo non hanno senso)");
  // 2 · FORI CHE SI TOCCANO: un foro doppio, a un centimetro dal foro 3
  await pg.evaluate(() => { const G = window.__genesi, h = G.D2.holes[2]; G.D2.holes.push({ ...h, id: "doppio", mx: h.mx + 0.01, tMano: null, seq: null }); G.renderScheda2D(); });
  await pg.waitForTimeout(400);
  r = await riga("Fori che si toccano");
  const ultimo = await pg.evaluate(() => window.__genesi.D2.holes.length - 1);
  dice(!!r && r.fori.length === 2 && r.fori.includes(2) && r.fori.includes(ultimo), `«Fori che si toccano» porta i bottoni dei due fori della coppia (${r ? r.testi.join(", ") : "riga assente"})`, JSON.stringify(r), "bottoni");
  if (r && r.fori.includes(ultimo)) { const s = await premi("Fori che si toccano", ultimo);
    dice(s.sel === ultimo, `premere il secondo porta al foro doppio (sel ${s.sel}), che è quello da togliere`, JSON.stringify(s), "vai"); }
  else nonMisurati.push("la riga «Fori che si toccano» senza i bottoni");
  // 3 · RELIEF PER FORO: la finestra alzata a 13–15 ms/m (com'è salvata in una volata riaperta), i fori a 12 escono «sotto»
  await pg.evaluate(() => { const G = window.__genesi; G.D2.holes.pop(); G.D2.relLo = 13; G.renderScheda2D(); });
  await pg.waitForTimeout(400);
  r = await riga("Relief per foro");
  const fuori = await pg.evaluate(() => { const D2 = window.__genesi.D2; return D2.holes.map((h, i) => [i, h.relief, h.relFuoriFascia]).filter(([, v, g]) => g || (v != null && (v < 13 || v > 15))).map(([i]) => i); });
  dice(!!r && r.fori.length === Math.min(6, fuori.length) && r.fori.every((i) => fuori.includes(i)) && fuori.length > 0, `«Relief per foro» porta i bottoni dei fori fuori finestra, al più sei (${r ? r.testi.join(", ") : "riga assente"}; fuori finestra ${fuori.length})`, JSON.stringify([r, fuori]), "bottoni");
  if (r && r.fori.length) { const s = await premi("Relief per foro", r.fori[0]);
    dice(s.sel === r.fori[0], `premere il primo porta a quel foro (sel ${s.sel})`, JSON.stringify(s), "vai"); }
  else nonMisurati.push("la riga «Relief per foro» senza bottoni");
  // 4 · CARICHE NEL TEMPO: il grafico nella riga della MIC; un tocco vicino alla barra di un istante sceglie i suoi fori
  await pg.evaluate(() => { const G = window.__genesi; G.D2.relLo = 5; G.renderScheda2D(); const r = document.querySelector('#d2-scheda .sv-row[data-lab="MIC (carica/ritardo)"]'); if (r && !r.classList.contains("open")) r.click(); });
  await pg.waitForTimeout(300);
  const g = await pg.evaluate(() => { const box = document.querySelector('#d2-scheda .sv-row[data-lab="MIC (carica/ritardo)"] .sv-tempi'); if (!box) return null;
    const D2 = window.__genesi.D2, barre = [...box.querySelectorAll("rect[data-da]")], riga = box.closest(".sv-row").getBoundingClientRect(), griglia = box.closest(".sv-grid").getBoundingClientRect();
    const b = box.querySelector("rect.t-max[data-da]") || barre[Math.floor(barre.length / 2)], da = +b.dataset.da;   // la barra della MIC: la finestra con più chili
    const attesi = D2.holes.map((h, i) => [i, h.tDet || 0]).filter(([, t]) => t >= da && t < da + 8).map(([i]) => D2.holes[i].id);
    const t = [...box.querySelectorAll("text.t-ms")][0], cs = t && getComputedStyle(t);
    return { barre: barre.length, da, attesi, piena: Math.abs(riga.width - griglia.width) < 2, corpo: t ? t.getBoundingClientRect().height : 0 }; });
  dice(!!g && g.barre > 1 && g.piena && g.corpo >= 9, `la riga della MIC aperta porta il grafico «Cariche nel tempo» a tutta larghezza (${g ? g.barre + " barre, cifre dell'asse alte " + Math.round(g.corpo) + " px" : "grafico assente"})`, JSON.stringify(g), "bottoni");
  if (g && g.barre > 1) {
    const box = await pg.locator('#d2-scheda .sv-row[data-lab="MIC (carica/ritardo)"] .sv-tempi').boundingBox();
    const bx = await pg.evaluate((da) => { const b = document.querySelector(`#d2-scheda .sv-tempi rect[data-da="${da}"]`); b.scrollIntoView({ block: "center" }); const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2 + 3, y: q.top - 6 }; }, g.da);
    await pg.mouse.click(bx.x, bx.y); await pg.waitForTimeout(350);
    const s = await pg.evaluate(() => { const D2 = window.__genesi.D2; const r = document.querySelector('#d2-scheda .sv-row[data-lab="MIC (carica/ritardo)"]');
      return { scelti: D2.selMulti.slice(), aperta: !!(r && r.classList.contains("open")), toast: (document.getElementById("toast") || {}).textContent || "" }; });
    const uguali = s.scelti.length === g.attesi.length && s.scelti.every((x) => g.attesi.includes(x));
    dice(uguali && s.aperta, `⛔ un tocco 3 px a lato della barra di ${g.da} ms sceglie i fori che partono negli 8 ms da lì (${s.scelti.length} su ${g.attesi.length} attesi) e la riga resta aperta («${s.toast}»)`, JSON.stringify([s, g.attesi]), "vai");
    /* la scala del disegno: 1 vuol dire che le cifre dell'asse hanno il corpo scritto nel modulo (9,5); stretto nella
       colonna del testo a 320 px scendevano a 5 px. Si rimisura a 1280 e a 320, ridisegnando la scheda come fa il telefono */
    const scale = [];
    for (const w of [1280, 320]) { await pg.setViewportSize({ width: w, height: 800 }); await pg.waitForTimeout(250); await pg.evaluate(() => window.__genesi.renderScheda2D()); await pg.waitForTimeout(250);
      scale.push(await pg.evaluate(() => { const sv = document.querySelector('#d2-scheda .sv-row[data-lab="MIC (carica/ritardo)"] .sv-tempi svg'); if (!sv) return null;
        const t = sv.querySelector("text.t-ms"); return { k: +(sv.getBoundingClientRect().width / sv.viewBox.baseVal.width).toFixed(2), cifra: +t.getBoundingClientRect().height.toFixed(1) }; })); }
    await pg.setViewportSize({ width: 1280, height: 900 });
    dice(scale.every((x) => x && x.k >= 0.95 && x.k <= 1.05 && x.cifra >= 9), `⛔ il grafico si disegna alla sua scala (1280: ${JSON.stringify(scale[0])}; 320: ${JSON.stringify(scale[1])}) — a 320 scorre di lato invece di stringersi`, JSON.stringify(scale), "scala");
  } else nonMisurati.push("la riga della MIC senza il grafico");
  dice(errori.length === 0, `nessun errore di pagina`, errori[0]);
}

const ATTESE = 13;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato dalla scheda al foro di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["bottoni", "vai", "scala"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
