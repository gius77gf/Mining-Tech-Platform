/* LA TABELLA CAUSA → EFFETTO DELLO SPARO DI GENESI (03/12, richiesta del fondatore).
   ⚠️ NON VA IN npm test: oggi non giudica, MISURA. È lo strumento che dice quali scelte del progetto cambiano davvero
   la volata simulata nel 3D e quali no.

   Uso:
     node genesi-causa-effetto.mjs [--porta=11113] [--radice=<copia del repository>] [--solo=incl,B]

   ⛔ PERCHÉ ESISTE. Il fondatore, 03/12: «impostando l'inclinazione a 30 gradi il foro fuoriesce dalla parete, quindi
   non arriva alla fine del fronte, ma se si simula la volata il fronte salta esattamente come in ogni altra
   simulazione: che senso ha creare un simulatore di volate se poi ogni singola volata prodotta è identica?».
   Un esempio solo non dice quante leve sono scollegate: questo banco cambia UNA leva alla volta rispetto a una volata
   di riferimento e confronta ciò che la simulazione produce — dove atterrano i blocchi (gittata media e al 90 %),
   quanto si allarga il cumulo di lato, quanto in alto volano, la velocità in avanti, la pezzatura x50, il
   rigonfiamento del fronte. Il seme del caso è fisso (`SEED`), quindi due lanci uguali danno numeri uguali: la riga
   di controllo «riferimento ripetuto» lo dimostra a ogni giro, e una differenza è della leva, non del caso.
   ⚠️ «Cambia» non vuol dire «cambia GIUSTO»: questa tabella trova le leve MORTE (nessun effetto) e il verso dell'effetto
   di quelle vive. Se il verso e la misura sono fisicamente corretti lo dice la ricerca, non questo banco.
   ⚠️ Contrassegno col pid sulla cartella servita, come ogni banco che alza un server. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith("--" + k + "=")); return a ? a.slice(k.length + 3) : d; };
const R = arg("radice", process.env.DW_RADICE || new URL("../../../../", import.meta.url).pathname.replace(/\/$/, "")), PORTA = +arg("porta", 11113);
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => { let p = join(R, decodeURIComponent(q.url.split("?")[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); } s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(readFileSync(p)); });
await new Promise((r) => srv.listen(PORTA, r));
{ const segno = join(R, "__genesi-causa-" + process.pid); writeFileSync(segno, String(process.pid));
  try { const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-causa-${process.pid}`)).text(); if (eco.trim() !== String(process.pid)) { console.error(`⛔ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); } } finally { try { unlinkSync(segno); } catch (e) {} } }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

/* la volata di riferimento: la stessa degli scatti dello sparo */
const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, incl: 0 };
/* UNA leva per riga: [chiave, etichetta, cambiamento, che cosa ci si aspetterebbe in cava (da verificare con la ricerca)] */
const LEVE = [
  ["incl", "inclinazione 0° → 30° (il foro esce dalla parete)", { incl: 30 }, "foro che sfora la faccia: sfogo di gas, piede non rotto, proiezioni dalla parete"],
  ["B", "spalla 3,0 → 4,0 m", { B: 4 }, "più spalla a parità di carica: meno velocità e gittata, pezzatura più grossa"],
  ["S", "interasse 3,5 → 4,5 m", { S: 4.5 }, "più roccia per foro: meno spinta, pezzatura più grossa"],
  ["prof", "profondità 10 → 14 m", { prof: 14 }, "gradone più alto: più materiale, cumulo più alto e lungo"],
  ["sub", "sottoperforazione 0,9 → 0 m", { sub: 0 }, "piede non rotto (gradino al piede)"],
  ["stem", "borraggio 2,2 → 4,0 m", { stem: 4 }, "meno proiezioni dall'alto, testa del gradone più grossa"],
  ["stemCorto", "borraggio 2,2 → 0,8 m", { stem: 0.8 }, "cratere e proiezioni verso l'alto"],
  ["kg", "carica per foro 58 → 90 kg", { kg: 90 }, "più energia: gittata e velocità più alte, pezzatura più fine"],
  ["diam", "diametro 102 → 140 mm (stessa carica)", { diam: 140 }, "a carica fissa cambia la colonna: più corta e concentrata in basso"],
  ["esplosivo", "ANFO → emulsione", { esplosivo: "emulsione-bulk-gassed" }, "più urto, meno spinta: gittata un po' minore, pezzatura più fine"],
  ["roccia", "calcare → granito", { roccia: "granito" }, "roccia più dura e densa: meno gittata, pezzatura più grossa"],
  ["ritardo", "ritardo fra fori 42 → 17 ms", { ritardo: 17 }, "fori quasi insieme: meno spinta individuale, più vibrazione"],
  ["ritardoFila", "ritardo fra file 84 → 150 ms", { ritardoFila: 150 }, "ms/m alti: la seconda fila lancia in avanti, cumulo più lungo e basso"],
  ["sequenza", "sequenza diagonale → riga per riga", { sequenza: "riga" }, "cumulo più allungato in avanti, deriva laterale nulla"],
  ["bagnato", "fori asciutti → bagnati (ANFO)", { bagnato: true }, "ANFO in acqua perde energia: meno gittata, pezzatura più grossa"],
  ["file", "file 2 → 3", { file: 3 }, "più file: la roccia dietro trova la prima già in moto, cumulo più alto"],
];
const solo = arg("solo", null), scelte = solo ? LEVE.filter((l) => solo.split(",").includes(l[0])) : LEVE;
if (solo && !scelte.length) { console.error("⛔ --solo: nessuna leva con quel nome. Leve: " + LEVE.map((l) => l[0]).join(", ")); process.exit(2); }

async function misura(design) {
  const cx = await b.newContext({ viewport: { width: 1000, height: 700 }, locale: "it-IT", deviceScaleFactor: 1 }); const pg = await cx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Riferimento", data: "2026-07-12", sintesi: "x", design: dd }])); }, design);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(1200);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  const su = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.SIM, null, { timeout: 12000 }).then(() => true).catch(() => false);
  const m = su ? await pg.evaluate(() => {
    const S = window.__genesi.SIM, D2 = window.__genesi.D2, c = S.chunks.filter((x) => x.vy < 3);   // i blocchi della massa (fuori i pochi «flyrock» estetici)
    const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : null; };
    const gitt = c.map((x) => -x.lz), lat = c.map((x) => x.lx), media = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length);
    const mx = media(lat), dev = Math.sqrt(media(lat.map((v) => (v - mx) ** 2)));
    return { applicato: { incl: D2.incl, B: D2.B, S: D2.S, prof: D2.prof, stem: D2.stem, kg: D2.kg, sequenza: D2.sequenza },
      gittataMedia: +media(gitt).toFixed(2), gittata90: +q(gitt, 0.9).toFixed(2), allargamento: +dev.toFixed(2), vAvanti: +media(c.map((x) => -x.vz)).toFixed(2),
      voloMax: +Math.max(...S.chunks.map((x) => x.vy)).toFixed(2), x50: S.frag ? S.frag.x50 : null, gonfio: S.bulgeAmp != null ? +S.bulgeAmp.toFixed(2) : null, blocchi: S.chunks.length, fori: S.fori.length, durataMs: Math.round(S.lastDet) }; }) : null;
  await cx.close(); return { m, err };
}
const CAMPI = [["gittataMedia", "gittata media m"], ["gittata90", "gittata 90% m"], ["allargamento", "allargamento m"], ["vAvanti", "v avanti m/s"], ["voloMax", "volo max m/s"], ["x50", "x50 cm"], ["gonfio", "gonfio m"], ["durataMs", "durata ms"]];
const rif = await misura(BASE), rif2 = await misura(BASE);
if (!rif.m || !rif2.m) { console.error("⛔ la volata di riferimento non arriva al 3D: NON MISURATO", rif.err, rif2.err); await b.close(); srv.close(); process.exit(2); }
const uguali = CAMPI.every(([k]) => rif.m[k] === rif2.m[k]);
console.log(`\n════════ Genesi: che cosa cambia nello sparo, una leva alla volta ════════`);
console.log(`riferimento: ${JSON.stringify(Object.fromEntries(CAMPI.map(([k, n]) => [n, rif.m[k]])))}`);
console.log(`${uguali ? "✓" : "⛔"} riferimento ripetuto: ${uguali ? "numeri identici (il seme è fisso: una differenza è della leva)" : "numeri DIVERSI — il caso non è fisso, la tabella non distingue la leva dal rumore"}`);
const righe = [];
for (const [k, nome, cambio, atteso] of scelte) {
  const r = await misura({ ...BASE, ...cambio });
  if (!r.m) { righe.push({ k, nome, stato: "NON MISURATO", dettaglio: r.err.join(" | ") || "la simulazione non è partita" }); continue; }
  const delta = CAMPI.map(([c, n]) => { const a = rif.m[c], v = r.m[c]; const pct = (a && v !== null && a !== null) ? Math.round((v - a) / Math.abs(a) * 1000) / 10 : (v === a ? 0 : null); return { n, a, v, pct }; });
  const vivo = delta.filter((d) => d.n !== "durata ms" && d.pct !== null && Math.abs(d.pct) >= 1);
  righe.push({ k, nome, atteso, stato: vivo.length ? "VIVA" : "MORTA", delta, vivo });
}
for (const r of righe) {
  console.log(`\n${r.stato === "MORTA" ? "✗ MORTA" : r.stato === "VIVA" ? "✓ viva " : "⚠️ " + r.stato}  ${r.nome}`);
  if (r.delta) console.log("   " + r.delta.map((d) => `${d.n}: ${d.a} → ${d.v}${d.pct ? ` (${d.pct > 0 ? "+" : ""}${d.pct}%)` : ""}`).join(" · "));
  if (r.atteso) console.log(`   in cava ci si aspetterebbe: ${r.atteso}`);
  if (r.dettaglio) console.log("   " + r.dettaglio);
}
const morte = righe.filter((r) => r.stato === "MORTA"), nm = righe.filter((r) => r.stato === "NON MISURATO");
console.log(`\nRisultato causa-effetto: ${righe.length} leve provate · ${righe.length - morte.length - nm.length} vive · ${morte.length} MORTE (nessun effetto ≥ 1% su gittata, allargamento, velocità, volo, pezzatura, rigonfiamento)${nm.length ? ` · ${nm.length} NON MISURATE` : ""}`);
if (morte.length) console.log("   morte: " + morte.map((r) => r.k).join(", "));
await b.close(); srv.close();
process.exit(!uguali || nm.length ? 2 : 0);
