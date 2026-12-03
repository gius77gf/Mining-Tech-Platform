/* ⚠️ NON VA IN npm test: è uno STRUMENTO DI MISURA, non una prova (30/11). Legge dalla scena 3D di Genesi
 (`__genesi.SIM`) come parte la roccia nelle quattro sequenze: velocità in avanti per fascia d'altezza del fronte,
 istante di partenza dopo il foro, lancio mediano dei blocchi rispetto all'altezza del gradone, velocità dei sassi
 lanciati lontano. Serve al confronto con la fisica reale (docs/PIANO_FISICA_SPARO.md).
   Uso: node genesi-misura-lancio.mjs <radice del repository> <porta> [LxA] [json di campi del progetto] */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";
const R = process.argv[2], PORTA = +process.argv[3], VP = (process.argv[4] || "1366x860").split("x").map(Number), EXTRA = JSON.parse(process.argv[5] || "{}");
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); } let c = readFileSync(p);
  if (p.endsWith("genesi.html")) { let t = c.toString("utf8"); t = t.replace("if(fps < 24 && qLevel!=='Base'){ fpsLow++; } else fpsLow=0;", "fpsLow=0;"); c = Buffer.from(t, "utf8"); }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(c); });
await new Promise((r) => srv.listen(PORTA, r));
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
const D0 = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, ...EXTRA };
for (const seq of ["riga", "diagonale", "vcut", "box"]) {
  const cx = await b.newContext({ viewport: { width: VP[0], height: VP[1] }, locale: "it-IT" }); const pg = await cx.newPage();
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "F", data: "2026-07-12", sintesi: "x", design: dd }])); }, { ...D0, sequenza: seq });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(2500);
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click()); await pg.waitForTimeout(3000);
  await pg.evaluate(() => document.getElementById("d2-cta").click()); await pg.waitForTimeout(2000);
  await pg.evaluate(() => { window.__genesi.setQuality("Piena"); document.body.classList.remove("show-params"); }); await pg.waitForTimeout(1200);
  const r = await pg.evaluate(() => { const S = window.__genesi.SIM, H = S.H, ch = S.chunks.filter((c) => c.vy < 2);
    const fasce = [0, 1, 2].map((k) => ch.filter((c) => c.py >= k * H / 3 && c.py < (k + 1) * H / 3));
    const m = (a, f) => a.length ? (a.reduce((s, c) => s + f(c), 0) / a.length).toFixed(1) : "—";
    const fly = S.chunks.filter((c) => c.vy >= 2);
    const spMed = (lo, hi) => { const v = ch.filter((c) => c.py >= lo && c.py < hi).map((c) => -(c.lz - c.pz)).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length / 2)] : NaN; };
    const spB = spMed(0, H / 2), spA = spMed(H / 2, H);
    /* la scheda del 2D dice anche lei dove va il cumulo (riga «Forma cumulo»): la si legge accanto, perché due schermate
       sulla stessa volata devono dire la stessa cosa */
    const rigaMk = [...document.querySelectorAll(".sv-row")].find((x) => x.dataset.lab === "Forma cumulo");
    const mMk = rigaMk ? rigaMk.textContent.replace(/\s+/g, " ").match(/baricentro avanzato ~([\d.,]+) m/) : null;
    const schedaL = mMk ? +mMk[1].replace(/\./g, "").replace(",", ".") : NaN;
    const lancio = ch.map((c) => -(c.lz - (c.pz))).sort((a, b) => a - b), med = lancio[Math.floor(lancio.length / 2)], p90 = lancio[Math.floor(lancio.length * 0.9)];
    return `H ${H.toFixed(1)} m · vz basso/medio/alto ${fasce.map((a) => m(a, (c) => -c.vz)).join("/")} m/s · partenza dopo il foro ${(S.chunks[0].td - S.fori[S.chunks[0].f].tDet).toFixed(0)} ms · lancio mediano ${med.toFixed(1)} m (p90 ${p90.toFixed(1)}) = ${(med / H).toFixed(2)}·H · flyrock v ${m(fly, (c) => Math.hypot(c.vx, c.vy, c.vz))} m/s · scheda 2D: baricentro ${Number.isFinite(schedaL) ? schedaL + " m = " + (schedaL / H).toFixed(2) + "·H" : "non letto"} · spostamento metà bassa/alta ${spB.toFixed(1)}/${spA.toFixed(1)} m (${(spB / spA).toFixed(2)}) · fine ${S.tEnd ? (S.tEnd / 1000).toFixed(1) : "?"} s`; });
  console.log(seq.padEnd(10), r); await cx.close(); }
await b.close(); srv.close();
