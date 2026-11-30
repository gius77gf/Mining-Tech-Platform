/* ⚠️ NON VA IN npm test: non prova niente, SCATTA. È lo strumento con cui si guarda l'estetica dello sparo di Genesi
   in QUALITÀ PIENA e a TEMPO FERMO, e gli scatti si guardano a occhio (CLAUDE.md: «uno scatto propone, una misura decide»).

   Uso:
     node genesi-scatti-sparo.mjs <cartella-uscita> [--radice=<copia del repository>] [--porta=11111] [--tag=x]
          [--viste=pc:1366x860,tel:390x844] [--tempi=0,350,900,1800,3500,9000] [--camere=0,1] [--qualita=Piena|Media|Base]
          [--sequenza=riga|diagonale|vcut|box] [--incl=gradi]
         [--d=campo:valore,...]
   Scrive <tag>-<vista>-c<camera>-t<ms>.png. Camere: 0 da terra, 1 drone, 2 laterale, 3 libera.

   ⛔ PERCHÉ ESISTE (29/11, estetica delle volate chiesta dal fondatore). I primi scatti dello sparo erano in qualità
   RIDOTTA senza che niente lo dicesse: in un browser senza scheda grafica il disegno va a 10 fotogrammi al secondo e il
   regolatore di Genesi abbassa la qualità da solo — sassi grigi piatti, niente trame, e un giudizio sull'estetica dato
   su una scena che il cliente non vede. Qui il regolatore è spento SOLO nella pagina servita a questo strumento (se la
   riga che lo regola non c'è più, lo strumento si ferma invece di scattare in qualità ridotta), si chiede «Piena», e il
   tempo si FERMA con `__genesi.seek` invece di inseguire uno sparo che a 10 fps salta gli istanti.
   ⚠️ Gli scatti a 1× (deviceScaleFactor 1): li guarda chi lavora, non il fondatore — per lui si rifanno a 2×.
   ⚠️ Il contrassegno col pid: il server scrive nella cartella servita e lo rilegge, così uno strumento lanciato due
   volte non fotografa la copia dell'altro. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdirSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11111), OUT = process.argv[2], TAG = arg("tag", "x");
if (!OUT || OUT.startsWith("--")) { console.error("uso: node genesi-scatti-sparo.mjs <cartella-uscita> [--radice=] [--porta=] [--tag=] [--viste=] [--tempi=] [--camere=] [--qualita=] [--sequenza=] [--incl=]"); process.exit(2); }
mkdirSync(OUT, { recursive: true });
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); } let c = readFileSync(p);
  if (p.endsWith("genesi.html")) { const t = c.toString("utf8"), da = "if(fps < 24 && qLevel!=='Base'){ fpsLow++; } else fpsLow=0;"; if (!t.includes(da)) { console.error("⛔ la riga del regolatore della qualità non c\u2019è più: scatterei in qualità ridotta senza saperlo. Mi fermo."); process.exit(2); } c = Buffer.from(t.replace(da, "fpsLow=0;"), "utf8"); }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(c); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-scatti-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-scatti-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const VISTE = arg("viste", "pc:1366x860,tel:390x844").split(",").map((x) => { const [n, wh] = x.split(":"); const [w, h] = wh.split("x").map(Number); return [n, w, h]; });
const QUALITA = arg("qualita", "Piena");
/* la modalità di sparo e l'inclinazione del progetto, per confrontare lo stesso istante fra modalità diverse */
D.sequenza = arg("sequenza", D.sequenza); if (arg("incl", null) !== null) D.incl = +arg("incl", 0);
/* qualunque altro campo del progetto: --d=file:3,perRow:20,presplit:true (numeri e vero/falso letti come tali;
   un campo che il progetto non ha FERMA lo strumento, se no un refuso fotograferebbe la volata di sempre) */
for (const kv of String(arg("d", "")).split(",").filter(Boolean)) { const [k, v] = kv.split(":");
  if (!(k in D)) { console.error(`⛔ --d: il progetto non ha il campo «${k}»`); process.exit(2); }
  D[k] = v === "true" ? true : v === "false" ? false : Number.isFinite(+v) && v !== "" ? +v : v; }
const TEMPI = arg("tempi", "0,350,900,1800,3500,9000").split(",").map(Number);
const CAMERE = arg("camere", "0,1").split(",").map(Number);
for (const [nome, w, h] of VISTE) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, locale: "it-IT", deviceScaleFactor: 1 }); const pg = await cx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: `${dd.file * dd.perRow} fori`, design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(2500);
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(1500);
  await pg.evaluate((QQ) => { window.__genesi.setQuality(QQ); document.body.classList.remove("show-params"); const t = document.getElementById("toast"); if (t) t.style.display = "none"; }, QUALITA); await pg.waitForTimeout(1500);
  for (const cam of CAMERE) {
    await pg.evaluate((k) => { const b = document.querySelectorAll("[data-cam]")[k]; if (b) b.click(); }, cam); await pg.waitForTimeout(1600);
    for (const t of TEMPI) { await pg.evaluate((ms) => window.__genesi.seek(ms), t); await pg.waitForTimeout(700);
      await pg.screenshot({ path: `${OUT}/${TAG}-${nome}-c${cam}-t${String(t).padStart(5, "0")}.png` }); }
  }
  console.log(nome, `${CAMERE.length * TEMPI.length} scatti · chiesta ${QUALITA} ·`, "qualità", await pg.evaluate(() => document.getElementById("qlab").textContent), "errori", err.length, err[0] || "");
  await cx.close();
}
await b.close(); srv.close();
