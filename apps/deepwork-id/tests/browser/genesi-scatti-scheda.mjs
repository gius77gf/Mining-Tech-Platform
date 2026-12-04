/* GLI SCATTI DELLA SCHEDA DI VERIFICA DI GENESI, UNA RIGA ALLA VOLTA (04/12).
   ⚠️ NON VA IN npm test: non giudica, SCATTA e MISURA. Per la seconda passata sulla scheda a larghezze di telefono.

   Uso:
     node genesi-scatti-scheda.mjs <cartella-uscita> [--viste=tel:390x844,mini:320x640] [--d=incl:30,stem:0.8] [--cosa=tabella]
          [--porta=11116] [--radice=<copia del repository>]
   Per ogni vista apre il progetto, apre UNA riga della scheda alla volta, la porta in vista e la fotografa
   (<vista>-<nn>-<etichetta>.png); poi chiede al BROWSER se qualcosa della riga esce dal suo spazio
   (`scrollWidth > clientWidth` sulla riga e sui suoi figli: CLAUDE.md, «non calcolare una cosa che il browser sa
   dire») e stampa l'elenco. Esce 0 anche se trova: è una misura, gli scatti vanno guardati.
   ⛔ PERCHÉ ESISTE. Il 03/12 la riga «Fori che escono dalla parete», aperta a 390 px, stava in 160 px con un bottone per
   riga: lo ha mostrato uno scatto fatto da uno script nello scratchpad, e la regola della casa è che gli strumenti
   di misura vivono nei test. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11116);
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); } s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(readFileSync(p)); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-scheda-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-scheda-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, incl: 0 };
const VISTE = arg("viste", "tel:390x844,mini:320x640").split(",").map((x) => { const [n, wh] = x.split(":"); const [w, h] = wh.split("x").map(Number); return [n, w, h]; });
const OUT = process.argv[2]; if (!OUT || OUT.startsWith("--")) { console.error("uso: node genesi-scatti-scheda.mjs <cartella-uscita> [--viste=] [--d=]"); process.exit(2); }
const { mkdirSync } = await import("node:fs"); mkdirSync(OUT, { recursive: true });
const D = { ...BASE };
for (const kv of String(arg("d", "")).split(",").filter(Boolean)) { const [k, v] = kv.split(":");
  if (!(k in D)) { console.error(`⛔ --d: il progetto non ha il campo «${k}»`); process.exit(2); }
  D[k] = v === "true" ? true : v === "false" ? false : Number.isFinite(+v) && v !== "" ? +v : v; }
let fuori = 0, righe = 0;
for (const [nome, w, h] of VISTE) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: "it-IT" }); const pg = await cx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "x", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  const su = await pg.waitForFunction(() => document.querySelectorAll("#d2-scheda .sv-row").length > 5, null, { timeout: 12000 }).then(() => true).catch(() => false);
  if (!su) { console.log(`⚠️ ${nome}: la scheda non si è disegnata — NON MISURATO`); fuori++; await cx.close(); continue; }
  /* --cosa=tabella (04/12): la tabella dei fori invece delle righe della scheda — si apre, si fotografa intera e si
     misura cosa sporge; stessa domanda al browser, un'altra superficie (allargato invece di scrivere un altro strumento) */
  if (arg("cosa", "scheda") === "tabella") {
    await pg.evaluate(() => { const b = document.getElementById("ft-apri"); if (b && b.getAttribute("aria-expanded") !== "true") b.click(); }); await pg.waitForTimeout(500);
    const tb = await pg.$("#d2-tabella"); if (!tb) { console.log(`⚠️ ${nome}: tabella dei fori assente — NON MISURATO`); fuori++; await cx.close(); continue; }
    await tb.evaluate((e) => e.scrollIntoView({ block: "start" })); await pg.waitForTimeout(200); righe++;
    const m = await tb.evaluate((e) => { const esce = [];
      for (const x of [e, ...e.querySelectorAll("*")]) { const cs = getComputedStyle(x); if (cs.display === "none") continue;
        if (x.scrollWidth > x.clientWidth + 1 && cs.overflowX !== "auto" && cs.overflowX !== "scroll") esce.push((typeof x.className === "string" && x.className ? x.className : x.tagName) + " " + x.scrollWidth + ">" + x.clientWidth); }
      const scorre = [...e.querySelectorAll("*")].filter((x) => { const cs = getComputedStyle(x); return (cs.overflowX === "auto" || cs.overflowX === "scroll") && x.scrollWidth > x.clientWidth + 1; }).map((x) => (x.className || x.tagName) + " " + x.scrollWidth + "/" + x.clientWidth);
      return { esce, scorre, righe: e.querySelectorAll("tr, .ft-r").length }; });
    await tb.screenshot({ path: `${OUT}/${nome}-tabella.png` }).catch(() => {});
    console.log(`\n══ ${nome} ${w}×${h}: tabella dei fori, ${m.righe} righe · scorre di lato: ${m.scorre.join(" · ") || "no"}`);
    if (m.esce.length) { fuori++; console.log(`  ✗ esce dal suo spazio → ${m.esce.slice(0, 4).join(" · ")}`); }
    await cx.close(); continue;
  }
  const etich = await pg.evaluate(() => [...document.querySelectorAll("#d2-scheda .sv-row")].map((r) => r.dataset.lab));
  console.log(`\n══ ${nome} ${w}×${h}: ${etich.length} righe`);
  for (let i = 0; i < etich.length; i++) {
    const sel = `#d2-scheda .sv-row[data-lab="${etich[i].replace(/"/g, '\\"')}"]`, r = await pg.$(sel); if (!r) continue; righe++;
    await r.scrollIntoViewIfNeeded(); await r.click(); await pg.waitForTimeout(250);
    await r.evaluate((e) => e.scrollIntoView({ block: "center" })); await pg.waitForTimeout(120);   // al centro: «appena in vista» la lascia sotto la barra fissa in basso
    const m = await r.evaluate((e) => { const esce = [];
      for (const x of [e, ...e.querySelectorAll("*")]) { const cs = getComputedStyle(x); if (cs.display === "none" || x.closest("svg") && x.tagName !== "svg") continue;
        if (x.scrollWidth > x.clientWidth + 1 && cs.overflowX !== "auto" && cs.overflowX !== "scroll") esce.push((x.className && x.className.baseVal === undefined ? x.className : x.tagName) + " " + x.scrollWidth + ">" + x.clientWidth); }
      const b = e.getBoundingClientRect(); return { esce, largo: Math.round(b.width), alto: Math.round(b.height) }; });
    const file = `${OUT}/${nome}-${String(i).padStart(2, "0")}-${etich[i].replace(/[^a-zA-Z0-9]+/g, "_").slice(0, 40)}.png`;
    await r.screenshot({ path: file }).catch(() => {});
    if (m.esce.length) { fuori++; console.log(`  ✗ ${etich[i]}: esce dal suo spazio → ${m.esce.slice(0, 3).join(" · ")}`); }
    await r.click(); await pg.waitForTimeout(120);
  }
  if (err.length) console.log(`  ⚠️ errori di pagina: ${err[0]}`);
  await cx.close();
}
console.log(`\nRisultato scatti della scheda: ${righe} righe aperte e fotografate in ${VISTE.length} viste · ${fuori} con qualcosa che esce dal suo spazio. Gli scatti sono in ${OUT}: vanno GUARDATI.`);
await b.close(); srv.close(); process.exit(0);
