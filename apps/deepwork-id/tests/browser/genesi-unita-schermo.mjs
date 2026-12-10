/* GENESI — A SCHERMO UN NUMERO NON VA A CAPO SENZA LA SUA UNITÀ (09/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-unita-schermo.mjs [--porta=9824]
     node genesi-unita-schermo.mjs --controprova   (toglie `legaUnita` dai riquadri dell'obiettivo, del confronto spalla e
                                                    del confronto A/B, e la regola `.nu`)

   PERCHÉ ESISTE. `genesi-unita-a-capo` fa questa domanda al FOGLIO della volata; lo schermo non lo guardava nessuno.
   Una sonda sulle righe, dopo lo scatto della tabella del confronto spalla, ha trovato nel riquadro «Carica per un
   obiettivo di pezzatura» «oggi 58,0 / kg/foro» e «~11,0 / mm/s» a 320 px, e «58,0 / kg/foro» perfino a 1366; e alla
   prima passata di questo banco, a 390 px, «(Ø102 / mm» nell'avviso sotto la tabella del confronto spalla; e,
   allargato agli altri stati, «24 · 1.392 / kg» (320 px) e «lim 15,0 / mm/s» (390) nella finestra del confronto A/B;
   e dallo scatto della Riconciliazione COMPILATA, «+0,8 / mm/s» nello scarto della PPV — che, legato, usciva dalla sua
   colonna tagliato: per questo lì si chiede anche che lo scarto stia nella colonna. E a 480 px (10/12, da una passata
   a larghezze intermedie) «PF 0,55 / kg/m³» nel riquadro riassuntivo del 3D: da allora 480 è fra le larghezze. La cura
   è la stessa regola del foglio, salita a funzione esportata (`legaUnita` in genesi-data.js).

   LA DOMANDA, a 320, 360, 390, 480 e 1366 px, in sette stati: la pianta; la pianta coi riquadri aperti (scheda di un foro,
   obiettivo di pezzatura, confronto spalla, spalla per foro); la finestra del confronto A/B; il 3D col pannello dei
   parametri; e tre finestre che si aprono dal 3D (Riconciliazione, Legge di sito, Sentinella), ognuna guardata DENTRO
   di sé. La finestra del sismogramma resta fuori di proposito: senza dati d'esempio ha 0 coppie su 65 parole, cioè
   un verdetto su niente. Si camminano i NODI
   DI TESTO parola per parola con un `Range` (le parole non sono elementi) e una coppia «numero · unità» dello stesso
   blocco è a capo quando l'unità comincia SOTTO il fondo del numero — il fondo, non la cima, perché a schermo
   l'unità è spesso scritta più piccola (la lezione di `genesi-unita-a-capo`).
   ⚠️ Il denominatore si stampa e si pretende: uno stato che non si apre direbbe «zero a capo» con la faccia della
   verità. Se un passaggio non riesce, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9824;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  // il riquadro dell'obiettivo senza `legaUnita`, e la pagina senza la regola che tiene insieme gli span: com'era fino al 09/12
  [PAGINA, "box.innerHTML=legaUnita('<div style=\"margin-top:8px;padding:9px 11px;", "box.innerHTML=('<div style=\"margin-top:8px;padding:9px 11px;"],
  [PAGINA, "box.innerHTML=legaUnita('<table class=\"cb-tab\"><caption>", "box.innerHTML=('<table class=\"cb-tab\"><caption>"],
  [PAGINA, "+legaUnita(r[1])+'</div>'", "+r[1]+'</div>'"],
  [PAGINA, "+legaUnita(r[2])+'</div>'", "+r[2]+'</div>'"],
  // gli scarti della Riconciliazione senza `legaUnita` e la loro colonna che può scendere a zero: «+0,8 / mm/s»
  [PAGINA, "$('ric-d-ppv').innerHTML=legaUnita(riconDelta(prev.ppv,$('ric-ppv').value,'mm/s'));", "$('ric-d-ppv').innerHTML=riconDelta(prev.ppv,$('ric-ppv').value,'mm/s');"],
  [PAGINA, "minmax(0,1fr) minmax(min-content,1.1fr)", "minmax(0,1fr) minmax(0,1.1fr)"],
  // il riquadro riassuntivo del 3D senza `legaUnita`: a 480 px «PF 0,55 / kg/m³»
  [PAGINA, "$('infochip').innerHTML = legaUnita(`", "$('infochip').innerHTML = (`"],
  [PAGINA, "\n.nu{white-space:nowrap}", "\n"]];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) for (const [file, da, a] of DIFETTI) if (p.endsWith(file)) { const t = corpo.toString("utf8"); if (t.includes(da)) { colpiti.add(da); corpo = Buffer.from(t.split(da).join(a), "utf8"); } }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
const SEGNO = join(R, "__genesi-unita-schermo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-unita-schermo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 500))}` : ""}`); } };
console.log(`\n════════ Genesi: a schermo un numero non va a capo senza la sua unità${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const errori = [];
const RIGHE = (radice) => {
  const UNITA = /^(mm\/s|Hz|ms\/m|ms|kg\/foro|kg\/ritardo|kg\/m³|kg|m³|m²|cm|mm|MPa|GPa|dB\(L\)|dB|m|t|%|g\/cm³|km|m\/s)[)\.,;:·]?$/;
  const NUM = /\d[\d.,]*\)?$/, ps = [];
  const tw = document.createTreeWalker((radice && document.getElementById(radice)) || document.body, NodeFilter.SHOW_TEXT);
  for (let t = tw.nextNode(); t; t = tw.nextNode()) {
    if (!t.parentElement || t.parentElement.closest("svg,style,script,canvas")) continue;
    const re = /\S+/g; let m;
    while ((m = re.exec(t.data))) {
      const rg = document.createRange(); rg.setStart(t, m.index); rg.setEnd(t, m.index + m[0].length);
      const rc = rg.getClientRects()[0]; if (!rc || rc.width === 0) continue;
      ps.push({ w: m[0], top: rc.top, bot: rc.bottom, blocco: t.parentElement.closest("td,th,p,div,li,label,button") });
    }
  }
  const aCapo = []; let coppie = 0;
  for (let i = 1; i < ps.length; i++) {
    const a = ps[i - 1], c = ps[i];
    if (a.blocco !== c.blocco || !UNITA.test(c.w) || !NUM.test(a.w)) continue;
    coppie++;
    if (c.top >= a.bot - 1) aCapo.push(`${a.w} | ${c.w} ← «${(c.blocco.textContent || "").replace(/\s+/g, " ").slice(0, 70)}» [${(c.blocco.closest("[id]") || {}).id}]`);
  }
  return { parole: ps.length, coppie, aCapo };
};
for (const W of [320, 360, 390, 480, 1366]) {
  const ctx = await b.newContext({ viewport: { width: W, height: 860 } });
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  const pianta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && document.getElementById("d2-scheda").getBoundingClientRect().width > 0, null, { timeout: 15000 }).then(() => true, () => false);
  if (!pianta) { nonMisurati.push(`${W} px: la pianta non si è aperta`); await ctx.close(); continue; }
  await pg.waitForTimeout(600);
  const giudica = (stato, r, minimo) => dice(r.coppie >= minimo && r.aCapo.length === 0,
    `⛔ ${W} px · ${stato}: ${r.coppie} coppie «numero · unità» su ${r.parole} parole, nessuna a capo`, r.coppie < minimo ? `solo ${r.coppie} coppie (attese almeno ${minimo}): lo stato non si è aperto` : r.aCapo.join(" ‖ "));
  giudica("pianta", await pg.evaluate(RIGHE), 20);
  // i riquadri: la scheda di un foro, poi i tre bottoni che scrivono un risultato sotto la pianta
  await pg.evaluate(() => { const a = document.getElementById("ft-apri"); if (a && a.getAttribute("aria-expanded") !== "true") a.click(); });
  const righeFori = await pg.waitForFunction(() => document.querySelectorAll(".ft-num").length > 4, null, { timeout: 5000 }).then(() => true, () => false);
  if (!righeFori) nonMisurati.push(`${W} px: la tabella dei fori non si è aperta (la scheda del foro non è stata guardata)`);
  await pg.evaluate(() => { const n = document.querySelectorAll(".ft-num")[4]; if (n) n.click(); });
  for (const bot of ["btn-obiettivo-x50", "btn-confronta-burden", "btn-burden-foro"]) {
    await pg.evaluate((x) => document.getElementById(x).click(), bot);
    const campo = await pg.waitForSelector("#modal-campo", { state: "visible", timeout: 2500 }).catch(() => null);
    if (campo) { await campo.fill("18"); await pg.keyboard.press("Enter"); }
    await pg.waitForTimeout(700);
  }
  const pieni = await pg.evaluate(() => ["d2-obiettivo-esito", "d2-confronta-esito", "d2-burden-esito"].filter((x) => (document.getElementById(x).textContent || "").trim().length > 20).length);
  if (pieni < 3) nonMisurati.push(`${W} px: solo ${pieni} riquadri su 3 hanno scritto un risultato`);
  giudica("pianta coi riquadri aperti", await pg.evaluate(RIGHE), 80);
  // il confronto A/B: si salvano due progetti uguali e si apre la finestra
  for (const x of ["cmpSaveA", "cmpSaveB", "cmpShow"]) { await pg.evaluate((id) => document.getElementById(id).click(), x); await pg.waitForTimeout(500); }
  const ab = await pg.waitForFunction(() => getComputedStyle(document.getElementById("cmpModal")).display !== "none" && (document.getElementById("cmpBody").textContent || "").length > 200, null, { timeout: 5000 }).then(() => true, () => false);
  if (!ab) nonMisurati.push(`${W} px: la finestra del confronto A/B non si è aperta`);
  else giudica("finestra del confronto A/B", await pg.evaluate(RIGHE, "cmpModal"), 12);
  await pg.evaluate(() => document.querySelectorAll(".gmodal").forEach((m) => { m.style.display = "none"; }));
  await pg.evaluate(() => document.getElementById("d2-cta").click());
  const tre = await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).then(() => true, () => false);
  if (!tre) { nonMisurati.push(`${W} px: il 3D non si è aperto`); await ctx.close(); continue; }
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { const x = document.getElementById("btnParams"); if (x && getComputedStyle(document.getElementById("params")).display === "none") x.click(); });
  await pg.waitForTimeout(600);
  giudica("3D col pannello dei parametri", await pg.evaluate(RIGHE), 5);
  // tre finestre del 3D, una alla volta (ognuna si chiude prima di aprire la successiva). I minimi sono le coppie
  // contate DENTRO la finestra il 09/12 (3 vuota e 6 compilata, 1 vuota e 7 con due referti, 7): la domanda guarda la finestra, non la pagina dietro di lei.
  for (const [id, fin, nome, minimo] of [["riconOpen", "riconModal", "Riconciliazione", 6], ["sitoOpen", "sitoModal", "Legge di sito", 5], ["sentOpen", "sentModal", "Sentinella", 6]]) {
    await pg.evaluate((x) => { const e = document.getElementById(x); if (e) e.click(); }, id);
    const aperta = await pg.waitForFunction((f) => getComputedStyle(document.getElementById(f)).display !== "none", fin, { timeout: 5000 }).then(() => true, () => false);
    if (!aperta) nonMisurati.push(`${W} px: la finestra «${nome}» non si è aperta`);
    else {
      // la Riconciliazione si guarda COMPILATA: gli scarti nascono solo quando c'è un valore reale da confrontare
      if (fin === "riconModal") {
        for (const [c, v] of [["ric-x50", "31,5"], ["ric-ppv", "7,2"], ["ric-fly", "85"]]) { await pg.fill("#" + c, v); await pg.locator("#" + c).dispatchEvent("input"); await pg.locator("#" + c).blur(); }
        await pg.waitForTimeout(300);
        const sc = await pg.evaluate(() => ["ric-d-x50", "ric-d-ppv", "ric-d-fly"].map((id) => { const e = document.getElementById(id), s = e && e.querySelector("span"); if (!s) return id + ": vuoto"; const fuori = s.getBoundingClientRect().right - e.getBoundingClientRect().right; const ng = e.closest("div[style*=grid-template-columns]"); return fuori > 0.5 ? `${id}: esce di ${Math.round(fuori)} px` : (ng && ng.scrollWidth > ng.clientWidth + 0.5 ? `griglia ${ng.scrollWidth} in ${ng.clientWidth}` : ""); }).filter(Boolean));
        dice(sc.length === 0, `⛔ ${W} px · Riconciliazione compilata: i tre scarti stanno nella loro colonna e la griglia non scorre di lato`, sc.join(" · "));
      }
      // la Legge di sito si guarda con due referti scritti a mano: vuota ha UNA coppia da giudicare, cioè quasi niente
      if (fin === "sitoModal") for (const [d, w, v] of [["120", "58", "9,4"], ["250", "58", "3,1"]]) {
        await pg.fill("#sito-d", d); await pg.fill("#sito-w", w); await pg.fill("#sito-p", v);
        await pg.evaluate(() => document.getElementById("sito-add").click()); await pg.waitForTimeout(300);
      }
      await pg.waitForTimeout(300); giudica(`finestra «${nome}»${fin === "riconModal" ? " compilata" : fin === "sitoModal" ? " con due referti" : ""}`, await pg.evaluate(RIGHE, fin), minimo);
    }
    await pg.evaluate(() => document.querySelectorAll(".gmodal").forEach((m) => { m.style.display = "none"; }));
  }
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 41;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato unità a schermo (Genesi): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (cinque larghezze × sette stati, gli scarti della Riconciliazione, gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)` : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
