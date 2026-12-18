/* GENESI — LA SCHEDA DEL FORO: I TRE NUMERI SCRITTI A MANO (RITARDO, POSIZIONE, SPALLA).
     node genesi-scheda-foro-numeri.mjs [--porta=9013]
     node genesi-scheda-foro-numeri.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 censendo i posti in cui la pagina leggeva un numero scritto a mano con una copia più debole
   del lettore di casa. Cliccato un foro sulla pianta e scritto nei tre campi della sua scheda:
     · RITARDO svuotato e confermato → il foro andava a 0 ms «messo a mano», cioè in testa alla sequenza;
     · RITARDO «1.250» (milleduecentocinquanta, col punto delle migliaia — che è come l'app stessa scrive
       i numeri nei suoi messaggi) → 1,3 ms; «1e3» → 1000 ms; «9999999» → accettato, col campo che dichiara
       un massimo di 20000 che nessuno faceva rispettare;
     · il campo, dopo «42,5», mostrava «42.5» col punto mentre tutto il resto della scheda usa la virgola;
     · POSIZIONE svuotata e confermata → il foro si spostava a x 0,00 m; «1e3» → a mille metri (anche la spalla).
   Adesso i tre campi li legge il lettore di casa. Per le due coordinate il punto resta un DECIMALE
   (`migliaia:false`): in metri di volata «1.250» è 1,25 m, com'è sempre stato letto — non cambia.

   ⚠️ LA PRECONDIZIONE: se cliccando il foro la scheda non mostra i tre campi, il banco lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: la scrittura relativa «@dx;dy» ha il suo banco (`genesi-input-relativo`);
   carica, profondità e borraggio del foro passano già dal lettore di casa (`genesi-foro-per-foro`). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9013;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `    const _lr={ min:+ri.min, max:+ri.max, unita:'ms' }, _rr=gEsito(ri.value, _lr);\n    if(!_rr.ok){ toast(messaggioNumero(_rr, 'il ritardo del foro', _lr), 'err'); ri.value=_tempoCampo(h.tDet); return; }\n    const v=_rr.valore;`,
    `    const v=+String(ri.value).replace(',','.');\n    if(!isFinite(v)||v<0){ toast('Il ritardo è un numero di millisecondi, da zero in su'); ri.value=h.tDet||0; return; }`],
  [PAGINA, `min="0" max="20000" value="'+_tempoCampo(h.tDet)+'" placeholder="non calcolabile" style="width:78px"`, `min="0" max="20000" value="'+(h.tDet||0)+'" placeholder="non calcolabile" style="width:78px"`],
  [PAGINA, `    const _rx=gEsito(dx.value, { migliaia:false });\n    if(!_rx.ok){ toast(messaggioNumero(_rx, 'la posizione lungo la fila', { unita:'m' }), 'err'); dx.value=gfix(h.mx,2); return; }\n    const v=_rx.valore;`,
    `    const v=+String(dx.value).replace(',','.');\n    if(!isFinite(v)){ toast('La posizione lungo la fila è un numero, in metri'); dx.value=gfix(h.mx,2); return; }`],
  [PAGINA, `    const _ly={ migliaia:false, min:0.3, unita:'m' }, _ry=gEsito(dy.value, _ly);\n    if(!_ry.ok){ toast(_ry.motivo==='sotto-minimo' ? 'La spalla è la distanza dal fronte: un numero da 0,3 m in su' : messaggioNumero(_ry, 'la spalla del foro', _ly), 'err'); dy.value=gfix(h.my,2); return; }\n    const v=_ry.valore;`,
    `    const v=+String(dy.value).replace(',','.');\n    if(!isFinite(v)||v<0.3){ toast('La spalla è la distanza dal fronte: un numero da 0,3 m in su'); dy.value=gfix(h.my,2); return; }`],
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
const SEGNO = join(R, "__genesi-schedaforo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-schedaforo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: i numeri scritti a mano nella scheda del foro${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 1100, height: 900 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2800);
/* si clicca un foro sulla pianta, come lo clicca una persona */
const FORO = 5;
await pg.locator("#d2-canvas").scrollIntoViewIfNeeded().catch(() => {}); await pg.waitForTimeout(150);
const box = await pg.locator("#d2-canvas").boundingBox().catch(() => null);
if (box) {
  const rel = await pg.evaluate((i) => { const D = window.__genesi.D2, m = D._m, c = document.getElementById("d2-canvas"), h = D.holes[i]; return m && h ? { x: (m.startX + h.mx * m.scale) / c.width, y: (m.faceY + h.my * m.scale) / c.height } : null; }, FORO);
  if (rel) { await pg.mouse.move(box.x + rel.x * box.width, box.y + rel.y * box.height); await pg.mouse.down(); await pg.mouse.up(); await pg.waitForTimeout(400); }
}
const su = await pg.evaluate(() => window.__genesi.D2.sel >= 0 && ["diRit", "diX", "diY"].every((id) => { const e = document.getElementById(id); return e && e.getBoundingClientRect().width > 0; }));
if (!su) nonMisurati.push("cliccando il foro la scheda non mostra i tre campi (ritardo, posizione, spalla)");
else {
  /* le frasi si registrano TUTTE: il regolatore della qualità può dirne una sua un attimo dopo, e chi legge solo
     l'ultima rimasta a schermo accusa il prodotto di non aver spiegato un rifiuto che ha spiegato */
  await pg.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = function (m) { window.__toasts.push(String(m)); return t.apply(this, arguments); }; });
  const foro = () => pg.evaluate(() => { const D = window.__genesi.D2, h = D.holes[D.sel]; return h ? { mx: h.mx, my: h.my, tDet: h.tDet, tMano: h.tMano == null ? null : h.tMano } : null; });
  /* si scrive nel campo come lo scrive una persona — tasti veri — e si conferma uscendo dal campo */
  const scrive = async (id, v) => {
    await pg.evaluate(() => { window.__toasts.length = 0; });
    const prima = await foro();
    await pg.locator("#" + id).scrollIntoViewIfNeeded(); await pg.locator("#" + id).click({ clickCount: 3 }); await pg.keyboard.press("Control+A");
    if (v === "") await pg.keyboard.press("Delete"); else await pg.keyboard.type(v, { delay: 25 });
    await pg.keyboard.press("Tab"); await pg.waitForTimeout(550);
    const dopo = await foro();
    return { prima, dopo, fermo: JSON.stringify(prima) === JSON.stringify(dopo), campo: await pg.evaluate((id) => { const e = document.getElementById(id); return e ? e.value : "(sparito)"; }, id),
      toast: await pg.evaluate(() => window.__toasts.join(" | ")) };
  };
  console.log("\n── il ritardo del foro ──");
  let r = await scrive("diRit", "");
  dice(r.fermo && r.dopo.tMano === null && /il ritardo del foro/.test(r.toast) && r.campo === String(r.prima.tDet),
    "⛔ ritardo SVUOTATO e confermato: il foro resta dov'era (prima: andava a 0 ms «messo a mano», in testa alla sequenza), la frase nomina il ritardo e il campo torna al suo numero", JSON.stringify(r), "vuoto");
  r = await scrive("diRit", "1.250");
  dice(r.fermo && /1250 ms/.test(r.toast) && /1,25 ms/.test(r.toast),
    "⛔ ritardo «1.250»: NON si applica (prima: diventava 1,3 ms) — la frase dice che può essere 1250 o 1,25 e chiede", JSON.stringify(r), "migliaia");
  r = await scrive("diRit", "1e3");
  dice(r.fermo && /«1e3» non è un numero/.test(r.toast), "⛔ ritardo «1e3»: non si applica (prima: 1000 ms)", JSON.stringify(r), "forma");
  r = await scrive("diRit", "9999999");
  dice(r.fermo && /il massimo è 20\.000 ms/.test(r.toast), "⛔ ritardo «9999999»: non si applica — il massimo che il campo dichiara (20.000 ms) adesso vale (prima: accettato)", JSON.stringify(r), "massimo");
  r = await scrive("diRit", "42,5");
  dice(r.dopo.tMano === 42.5 && r.campo === "42,5", "ritardo «42,5»: si applica, e il campo lo mostra con la virgola come il resto della scheda (prima: «42.5»)", JSON.stringify(r), "campo");
  r = await scrive("diRit", "1250");
  dice(r.dopo.tMano === 1250 && r.campo === "1250", "ritardo «1250»: si applica, e il campo lo mostra senza il punto delle migliaia — un numero che l'app stessa rileggerebbe", JSON.stringify(r));
  console.log("\n── la posizione lungo la fila e la spalla ──");
  r = await scrive("diX", "");
  dice(r.fermo && /la posizione lungo la fila/.test(r.toast), "⛔ posizione SVUOTATA e confermata: il foro resta dov'era (prima: si spostava a x 0,00 m)", JSON.stringify(r), "vuoto-x");
  r = await scrive("diX", "1e3");
  dice(r.fermo && /«1e3» non è un numero/.test(r.toast), "⛔ posizione «1e3»: il foro non va a mille metri", JSON.stringify(r), "forma-xy");
  r = await scrive("diX", "1.250"); const x1 = r.dopo.mx; r = await scrive("diX", "12,5");
  dice(x1 === 1.25 && r.dopo.mx === 12.5, "in metri di volata il punto resta un decimale, com'è sempre stato: «1.250» → 1,25 m, «12,5» → 12,5 m", JSON.stringify([x1, r.dopo.mx]));
  r = await scrive("diY", "1e3"); const yFermo = r.fermo; r = await scrive("diY", "");
  dice(yFermo && r.fermo && /la spalla del foro/.test(r.toast), "⛔ spalla «1e3» e spalla svuotata: il foro resta dov'era, e la frase nomina la spalla", JSON.stringify(r), "forma-xy");
  r = await scrive("diY", "0,1"); const sotto = r.fermo && /da 0,3 m in su/.test(r.toast); r = await scrive("diY", "2,5");
  dice(sotto && r.dopo.my === 2.5, "spalla «0,1»: rifiutata con la soglia di sempre (da 0,3 m in su); «2,5» si applica", JSON.stringify(r));
}
dice(errori.length === 0, "nessun errore di pagina digitando", errori[0]);

const ATTESE = 12;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato numeri a mano nella scheda del foro di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 sul ritardo, 5 sulle coordinate, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["vuoto", "migliaia", "forma", "massimo", "campo", "vuoto-x", "forma-xy"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
