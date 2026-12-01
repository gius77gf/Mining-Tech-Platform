/* ⚠️ NON VA IN npm test: non giudica, CONTA. È il censimento dei bersagli di tocco di Genesi su TUTTE le sue
   schermate insieme (Home, Progetto 2D con le sezioni aperte, scena 3D col pannello «Parametri» aperto), larghezza
   per larghezza: quanti comandi toccabili e visibili sono sotto i 44×44 px, e quanti arrivano a ~20 mm (il bersaglio
   che la ricerca dell'01/12 indica per chi porta i guanti; `reports/Genesi come migliorare ogni aspetto.md`, sez. 7).

   Uso:
     node genesi-bersagli-misura.mjs [--radice=<copia del repository>] [--porta=11122] [--larghezze=320,390] [--dimmi]

   ⛔ PERCHÉ ESISTE (01/12). I banchi di Genesi pretendono i 44 px ognuno sulla propria schermata (pianta, linea del
   tempo, finestre, tabella, Home…): nessuno dice il CONTO di tutto il prodotto, che è il numero che serve per
   decidere se alzare il bersaglio per i guanti. Il righello è quello già scritto in CLAUDE.md: il rettangolo vero
   (`getBoundingClientRect`) e il punto centrale che appartiene all'elemento o a un suo discendente
   (`elementFromPoint`, solo per ciò che sta nella finestra — fuori risponde `null`).
   ⚠️ 20 mm in px CSS dipendono dal telefono: si usa 76 px (20 mm a 96 px per pollice di riferimento CSS), e lo si
   dichiara — sul vetro vero esce più piccolo o più grande. Non è un verdetto: è un conto.
   ⚠️ Il contrassegno col pid, come in `genesi-scatti-sparo.mjs`. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11122);
const DIMMI = process.argv.includes("--dimmi");
const LARGHEZZE = arg("larghezze", "320,390").split(",").map(Number);
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(readFileSync(p)); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-bersagli-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-bersagli-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

const CONTA = () => { const out = [], visti = new Set();
  const sel = 'button, a[href], input:not([type=hidden]), select, textarea, [onclick], [role=button], label:has(input), summary, .dc-sec-h';
  for (const e of document.querySelectorAll(sel)) { if (visti.has(e)) continue; visti.add(e);
    /* un bottone che è il primo controllo della sua <label> si preme anche toccando l'etichetta: il bersaglio vero è
       il pezzo di etichetta che lo contiene senza contenere altri controlli (in «Parametri» l'etichetta intera, nel 2D
       la riga del nome sopra la tendina) */
    let bers = e; const lab = e.closest('label'); if (lab && lab.control === e) { let q = e; while (q.parentElement && q.parentElement !== lab.parentElement && !q.parentElement.querySelector('select, input, textarea') ) q = q.parentElement; bers = q; }
    const r = bers.getBoundingClientRect(), cs = getComputedStyle(e); if (r.width < 1 || r.height < 1 || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    if (e.closest('label:has(input)') && e.closest('label:has(input)') !== e) continue;   // la label grande vince sul suo controllo
    let mio = null, sopra = ''; if (r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth) { const p = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); mio = !!p && (p === e || e.contains(p) || bers.contains(p)); sopra = (!mio && p) ? (p.tagName.toLowerCase() + (p.id ? '#' + p.id : '') + (p.className && typeof p.className === 'string' ? '.' + p.className.trim().split(/\s+/)[0] : '')) : ''; }
    const nome = (e.getAttribute('aria-label') || e.title || e.textContent || e.value || e.id || e.className || e.tagName).toString().trim().replace(/\s+/g, ' ').slice(0, 40);
    /* coperto qui? lo si porta al centro della finestra e si richiede: una barra fissa sopra un comando che si può far
       scorrere via non è un comando irraggiungibile */
    if (mio === false) { bers.scrollIntoView({ block: 'center', inline: 'nearest' }); const r2 = bers.getBoundingClientRect(); const p2 = document.elementFromPoint(r2.left + r2.width / 2, r2.top + r2.height / 2);
      if (p2 && (p2 === e || e.contains(p2) || bers.contains(p2))) mio = 'scorrendo'; else sopra = p2 ? (p2.tagName.toLowerCase() + (p2.id ? '#' + p2.id : '') + (typeof p2.className === 'string' && p2.className.trim() ? '.' + p2.className.trim().split(/\s+/)[0] : '')) + ' (anche al centro)' : 'niente'; }
    out.push({ nome, tag: e.tagName.toLowerCase(), id: e.id || '', w: Math.round(r.width), h: Math.round(r.height), mio, sopra, via: bers !== e ? bers.tagName.toLowerCase() : '' }); }
  return out; };

let tot = 0, sotto44 = 0, a20 = 0;
for (const w of LARGHEZZE) {
  const cx = await b.newContext({ viewport: { width: w, height: w < 360 ? 640 : 844 }, locale: "it-IT", hasTouch: true, isMobile: true }); const pg = await cx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(2500);
  const schermate = [];
  schermate.push(["Home", await pg.evaluate(CONTA)]);
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { for (const h of document.querySelectorAll("#scr-design .dc-sec.closed > .dc-sec-h")) h.click(); }); await pg.waitForTimeout(500);
  schermate.push(["Progetto 2D", await pg.evaluate(CONTA)]);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(1500);
  schermate.push(["Scena 3D", await pg.evaluate(CONTA)]);
  await pg.evaluate(() => { const p = document.getElementById("btnParams"); if (p && getComputedStyle(p).display !== "none") p.click(); }); await pg.waitForTimeout(600);
  schermate.push(["3D · Parametri", await pg.evaluate(CONTA)]);
  for (const [dove, m] of schermate) {
    const piccoli = m.filter((v) => v.w < 44 || v.h < 44), grandi = m.filter((v) => v.w >= 76 && v.h >= 76), coperti = m.filter((v) => v.mio === false), scorrendo = m.filter((v) => v.mio === 'scorrendo').length;
    tot += m.length; sotto44 += piccoli.length; a20 += grandi.length;
    console.log(`${w} px · ${dove}: ${m.length} comandi visibili · ${piccoli.length} sotto 44×44 · ${grandi.length} a ~20 mm (76 px) · ${coperti.length} col centro coperto da altro anche portati al centro (${scorrendo} coperti solo finché non si scorre)`);
    if (DIMMI) { for (const v of piccoli) console.log(`     <44  ${v.tag}${v.id ? '#' + v.id : ''} «${v.nome}» ${v.w}×${v.h}${v.via ? ' (misurata la sua etichetta: ' + v.via + ')' : ''}`); for (const v of coperti) console.log(`     coperto  ${v.tag}${v.id ? '#' + v.id : ''} «${v.nome}» ${v.w}×${v.h} — sopra c'è ${v.sopra}`); }
  }
  if (err.length) console.log(`  ⚠️ ${err.length} errori di pagina: ${err.slice(0, 2).join(" | ")}`);
  await cx.close(); }
console.log(`\nIn tutto: ${tot} comandi guardati su ${LARGHEZZE.length} larghezze · ${sotto44} sotto 44×44 · ${a20} arrivano a ~20 mm. Un comando che compare su due schermate si conta due volte. Non è un verdetto.`);
await b.close(); srv.close();
