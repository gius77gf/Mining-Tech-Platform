/* IL BORRAGGIO DECIDE QUANTO VOLANO I SASSI DALLA BOCCA (03/12, richiesta del fondatore: la simulazione deve essere
   causa-effetto, «affidabile dal punto di vista scientifico»).
     node genesi-borraggio-proiezioni.mjs [--porta=11115]
     node genesi-borraggio-proiezioni.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   ⛔ PERCHÉ ESISTE. `genesi-causa-effetto.mjs` aveva misurato il borraggio MORTO: 0,8 m o 4 m, la volata simulata era
   identica, e i sassi volanti partivano sempre fra 8 e 15 m/s verso l'alto. Ora partono con la velocità del cratering
   di Richards & Moore (`vColletto` di `stimaGittata`, la stessa riga che dà gli anelli di sgombero). Qui si pretende:
     · borraggio corto → sassi molto più veloci (almeno tre volte), borraggio lungo → molto più lenti;
     · la MASSA della volata identica alla cifra nei tre casi: il borraggio qui cambia le proiezioni, non il cumulo
       (la sequenza del caso è rimasta la stessa).
   ⚠️ Contrassegno col pid sulla cartella servita. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11115);
const CONTROPROVA = process.argv.includes("--controprova");
const PAGINA = "apps/genesi/genesi.html";
/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const DIFETTI = [
  /* i sassi volanti con l'intervallo fisso di prima, qualunque borraggio */
  [PAGINA, `const _vFly = (fly && _vCol!==null) ?`, `const _vFly = (false) ?`],
];
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const colpiti = new Set();
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); } let c = readFileSync(p);
  if (CONTROPROVA) { const perQui = DIFETTI.filter(([file]) => p.endsWith(file)); if (perQui.length) { let t = c.toString("utf8");
    let k = 0; for (const [file, da, a] of DIFETTI) { if (p.endsWith(file) && t.includes(da)) { t = t.replace(da, a); colpiti.add(k); } k++; } c = Buffer.from(t, "utf8"); } }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(c); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-borr-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-borr-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0; const caduti = new Set(), nonMisurati = [];
const dice = (cond, testo, dettaglio, tag) => { if (cond) { ok++; console.log("  ✓ " + testo); } else { ko++; if (tag) caduti.add(tag); console.log("  ✗ " + testo + (dettaglio !== undefined ? "  → " + dettaglio : "")); } };
const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, incl: 0 };
const errori = [];
console.log(`\n════════ Genesi: il borraggio decide quanto volano i sassi dalla bocca${CONTROPROVA ? " · controprova" : ""} ════════`);
async function volo(design) {
  const cx = await b.newContext({ viewport: { width: 1000, height: 700 }, locale: "it-IT", deviceScaleFactor: 1 }); const pg = await cx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "x", design: dd }])); }, design);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(800);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  const su = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.SIM, null, { timeout: 12000 }).then(() => true).catch(() => false);
  const m = su ? await pg.evaluate(() => { const S = window.__genesi.SIM, c = S.chunks.filter((x) => x.vy < 3), media = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length);
    return { voloMax: +Math.max(...S.chunks.map((x) => x.vy)).toFixed(2), gittata: +media(c.map((x) => -x.lz)).toFixed(4), massa: c.length }; }) : null;
  await cx.close(); return m;
}
const base = await volo(BASE), corto = await volo({ ...BASE, stem: 0.8 }), lungo = await volo({ ...BASE, stem: 4 });
if (!base || !corto || !lungo) nonMisurati.push("la simulazione non è partita");
else {
  dice(corto.voloMax > base.voloMax * 3, `⛔ borraggio 0,8 m: i sassi dalla bocca salgono a ${corto.voloMax} m/s contro ${base.voloMax} con 2,2 m (prima: sempre 8–15 m/s)`, `${corto.voloMax}/${base.voloMax}`, "volo");
  dice(lungo.voloMax < base.voloMax * 0.6, `⛔ borraggio 4,0 m: salgono a ${lungo.voloMax} m/s, molto meno che con 2,2 m`, `${lungo.voloMax}/${base.voloMax}`, "volo");
  dice(corto.gittata === base.gittata && lungo.gittata === base.gittata && corto.massa === base.massa, `la massa della volata è identica alla cifra nei tre casi (gittata media ${base.gittata} m, ${base.massa} blocchi): il borraggio cambia le proiezioni, non il cumulo`, JSON.stringify([corto.gittata, lungo.gittata]));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 4;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato borraggio e proiezioni: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const VOLUTI = ["volo"], mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✘ CONTROPROVA NON DISTINGUE");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
