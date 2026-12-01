/* ⚠️ NON VA IN npm test: non giudica, CONTA. È il censimento delle tendine di Genesi FUORI dalle finestre — il modulo
   del Progetto 2D (tutte le sezioni aperte) e il pannello «Parametri» della scena 3D — voce per voce e larghezza per
   larghezza: quante voci, scelte, si leggerebbero tagliate.

   Uso:
     node genesi-tendine-misura.mjs [--radice=<copia del repository>] [--porta=11121] [--larghezze=320,390,430,1366]
          [--dimmi]   (stampa ogni voce tagliata, non solo il conto)

   ⛔ PERCHÉ ESISTE (01/12). Guardando il pannello 3D a 390 px la tendina dell'esplosivo si leggeva «ANFO sta»: era
   larga 86 px e le 14 voci del catalogo ne chiedono da 147 a 377. Le tendine DENTRO le finestre le misura già
   `tendine-nelle-finestre.mjs`; queste no, e nessun banco le guardava. (E in Genesi le finestre tendine non ne
   hanno: `tendine-nelle-finestre.mjs --solo=genesi`, misurato il 01/12, apre 5 finestre e conta 0 tendine.) Il righello è il suo, non uno mio: si clona
   la tendina con la SOLA voce da provare, le si toglie la larghezza imposta (`width:max-content`) e si chiede al
   browser quanto vuole per mostrarla intera — testo, padding, freccia e bordi compresi. Se vuole più della
   scatola vera, la voce scelta si legge tagliata.
   ⚠️ Non giudica perché la cura non è una sola: per alcune basta lo spazio (una riga sua), per altre serve un nome
   più corto della voce, che è contenuto e quindi una scelta di prodotto.
   ⚠️ Il contrassegno col pid, come in `genesi-scatti-sparo.mjs`: si scrive nella cartella servita e lo si rilegge,
   così due lanci non misurano l'uno la copia dell'altro. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11121);
const DIMMI = process.argv.includes("--dimmi");
const LARGHEZZE = arg("larghezze", "320,390,430,1366").split(",").map(Number);
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(readFileSync(p)); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-tendine-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tendine-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

/* il righello: per ogni tendina VISIBILE dentro `radice`, ogni voce clonata da sola e chiesta al browser */
const MISURA = (sel) => { const out = [];
  for (const s of document.querySelectorAll(sel)) { const scatola = s.getBoundingClientRect().width; if (scatola < 1) continue;
    const cs = getComputedStyle(s);
    for (const o of s.options) { const cl = s.cloneNode(false); cl.removeAttribute("id"); const oo = document.createElement("option"); oo.textContent = o.textContent; cl.appendChild(oo);
      cl.style.position = "absolute"; cl.style.left = "-9999px"; cl.style.top = "0"; cl.style.width = "max-content"; cl.style.minWidth = "0"; cl.style.maxWidth = "none"; cl.style.flex = "0 0 auto";
      cl.style.font = cs.font; cl.style.letterSpacing = cs.letterSpacing; cl.style.paddingLeft = cs.paddingLeft; cl.style.paddingRight = cs.paddingRight; cl.style.borderLeftWidth = cs.borderLeftWidth; cl.style.borderRightWidth = cs.borderRightWidth;
      s.parentNode.appendChild(cl); const intero = cl.getBoundingClientRect().width; cl.remove();
      out.push({ id: s.id || s.className || "select", testo: (o.textContent || "").trim(), intero: Math.round(intero * 10) / 10, scatola: Math.round(scatola * 10) / 10 }); } }
  return out; };

let totTagliate = 0, totVoci = 0;
for (const w of LARGHEZZE) {
  const cx = await b.newContext({ viewport: { width: w, height: 860 }, locale: "it-IT", hasTouch: w < 900 }); const pg = await cx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(2500);
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(1500);
  /* il modulo del 2D con TUTTE le sezioni aperte: una tendina in una sezione chiusa ha larghezza zero e non si misura */
  const aperte = await pg.evaluate(() => { let n = 0; for (const h of document.querySelectorAll("#scr-design .dc-sec.closed > .dc-sec-h")) { h.click(); n++; } return n; }); await pg.waitForTimeout(500);
  const m2d = await pg.evaluate(MISURA, "#scr-design select");
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { const p = document.getElementById("btnParams"); if (p && getComputedStyle(p).display !== "none") p.click(); }); await pg.waitForTimeout(600);
  const m3d = await pg.evaluate(MISURA, "#params select");
  for (const [dove, m] of [["2D", m2d], ["3D", m3d]]) {
    const perTendina = new Map(); for (const v of m) { const k = v.id; if (!perTendina.has(k)) perTendina.set(k, { voci: 0, tagliate: [], scatola: v.scatola }); const t = perTendina.get(k); t.voci++; if (v.intero > v.scatola + 0.5) t.tagliate.push(v); }
    const righe = [...perTendina].filter(([, t]) => t.tagliate.length).map(([k, t]) => `${k} ${t.tagliate.length}/${t.voci} (scatola ${t.scatola} px)`);
    const tag = m.filter((v) => v.intero > v.scatola + 0.5).length; totTagliate += tag; totVoci += m.length;
    console.log(`${w} px · ${dove}: ${perTendina.size} tendine, ${m.length} voci, ${tag} si leggerebbero tagliate${righe.length ? " — " + righe.join(" · ") : ""}${dove === "2D" ? ` · ${aperte} sezioni aperte per guardarci dentro` : ""}`);
    if (DIMMI) for (const v of m.filter((v) => v.intero > v.scatola + 0.5)) console.log(`     ${v.id} «${v.testo}» chiede ${v.intero} px, ne ha ${v.scatola}`);
  }
  if (err.length) console.log(`  ⚠️ ${err.length} errori di pagina: ${err.slice(0, 2).join(" | ")}`);
  await cx.close(); }
console.log(`\nIn tutto: ${totVoci} voci misurate su ${LARGHEZZE.length} larghezze, ${totTagliate} si leggerebbero tagliate. Non è un verdetto: la cura è a volte lo spazio, a volte un nome più corto (contenuto).`);
await b.close(); srv.close();
