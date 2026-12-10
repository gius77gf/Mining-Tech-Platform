/* GENESI — LE DUE SCRITTE DELLA LEGGE DI SITO («limite», «questa volata») NON FINISCONO SOTTO REFERTI E RETTE (10/12).
   ─────────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-legge-sito-etichetta.mjs [--porta=9885]
     node genesi-legge-sito-etichetta.mjs --controprova   (rimette il posto fisso in alto a sinistra: DEVE cadere)

   PERCHÉ ESISTE. Il diagramma della legge di sito (distanza scalata contro PPV, assi logaritmici) scriveva «limite
   15 mm/s» sempre in alto a SINISTRA della riga rossa. Ma la legge scende: a sinistra, dove le distanze scalate sono
   corte, stanno i referti con la PPV più alta — proprio quelli vicini o sopra il limite — e la retta al 95° ci passa
   in mezzo. Visto con 40 referti, a 390 e a 1366 px: la scritta del numero più importante del disegno stava sotto i
   pallini. Adesso il posto lo sceglie `postoMenoAffollato` (nel modulo) fra quattro, contando pallini, rette e
   scritte; questo banco lo misura sul DISEGNO VERO, con `getBBox` dell'SVG, non sulla stima della larghezza.

   LE DOMANDE, a 390 e a 1366 px, con 40 referti inventati (legge K 600 · SD^-1,5 con dispersione):
     · la scritta del limite non tocca nessun pallino;
     · non la attraversa né la retta al 95° né quella media (solo il tratto dentro il riquadro, il resto è ritagliato);
     · resta accanto alla SUA riga (entro 14 px) e dentro il riquadro del diagramma;
   e con una volata salvata a 40 m dal recettore (la sua distanza scalata cade a sinistra di tutti i referti, dove le
   rette della legge salgono fino in cima — misurato: 2 rette sopra «questa volata» a 390 e a 1366 px):
     · la scritta «questa volata» non tocca pallini né rette;
     · resta accanto alla SUA linea verticale (entro 8 px) e dentro il riquadro;
     · non si sovrappone alla scritta del limite;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9885;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il posto scelto ignorato, si torna sempre al primo */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "const [lx,la,ly]=scelto?posti[scelto.indice]:", "const [lx,la,ly]=scelto?posti[0]:"],
  [PAGINA, "ora=sc?postiOra[sc.indice]:", "ora=sc?postiOra[0]:"],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    let t = null;
    for (const [file, da, a] of DIFETTI) {
      if (!p.endsWith(file)) continue;
      if (t === null) t = corpo.toString("utf8");
      if (t.includes(da)) { colpiti.add(da); t = t.split(da).join(a); }
    }
    if (t !== null) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-sito-etich-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sito-etich-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: l'etichetta del limite nella legge di sito${CONTROPROVA ? " · controprova" : ""} ════════`);

/* 40 referti inventati, con un generatore a seme fisso: la stessa nuvola a ogni giro */
let seme = 11; const rnd = () => (seme = (seme * 16807) % 2147483647) / 2147483647;
const PUNTI = Array.from({ length: 40 }, (_, i) => { const d = 80 + rnd() * 600, w = 20 + rnd() * 80;
  const ppv = 600 * Math.pow(d / Math.sqrt(w), -1.5) * (0.6 + rnd() * 0.8);
  return { d: +d.toFixed(0), w: +w.toFixed(1), ppv: +ppv.toFixed(2), fonte: ["mano", "csv", "sentinella"][i % 3],
    ts: `2026-${String(1 + (i % 12)).padStart(2, "0")}-${String(1 + (i % 27)).padStart(2, "0")}`, nome: "Recettore " + (i + 1) }; });

const errori = [];
for (const L of [390, 1366]) {
  console.log(`\n· ${L} px, 40 referti`);
  const ctx = await b.newContext({ viewport: { width: L, height: L < 600 ? 844 : 900 } });
  const pg = await ctx.newPage();
  pg.on("pageerror", (e) => errori.push(L + ": " + e.message));
  await pg.addInitScript((p) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiSito", JSON.stringify({ usa: true, punti: p })); }, PUNTI);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("sitoOpen") && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const x = document.getElementById("sitoOpen"); if (x) x.click(); });
  await pg.waitForFunction(() => [...document.querySelectorAll("#sitoModal svg text")].find((x) => x.getAttribute("fill") === "#ef5350" && /^limite /.test(x.textContent)), null, { timeout: 8000 }).catch(() => {});
  const m = await pg.evaluate(() => {
    const t = [...document.querySelectorAll("#sitoModal svg text")].find((x) => x.getAttribute("fill") === "#ef5350" && /^limite /.test(x.textContent)); if (!t) return null;
    const svg = t.ownerSVGElement, bb = t.getBBox();
    const cerchi = [...svg.querySelectorAll("circle")].map((c) => [+c.getAttribute("cx"), +c.getAttribute("cy"), +c.getAttribute("r")]);
    const tocca = cerchi.filter(([x, y, r]) => { const nx = Math.max(bb.x, Math.min(x, bb.x + bb.width)), ny = Math.max(bb.y, Math.min(y, bb.y + bb.height));
      return Math.hypot(x - nx, y - ny) < r; }).length;
    const clip = svg.querySelector("clipPath rect"), cr = clip ? { x: +clip.getAttribute("x"), y: +clip.getAttribute("y"), w: +clip.getAttribute("width"), h: +clip.getAttribute("height") } : null;
    const rette = [...svg.querySelectorAll("path")].filter((p) => /#ffab00|255,213,79/.test(p.getAttribute("stroke") || ""));
    let attraversa = 0;
    for (const p of rette) { const n = p.getTotalLength(); let dentro = false;
      for (let s = 0; s <= n; s += 1) { const q = p.getPointAtLength(s);
        if (cr && (q.x < cr.x || q.x > cr.x + cr.w || q.y < cr.y || q.y > cr.y + cr.h)) continue;
        if (q.x >= bb.x - 1 && q.x <= bb.x + bb.width + 1 && q.y >= bb.y - 1 && q.y <= bb.y + bb.height + 1) { dentro = true; break; } }
      if (dentro) attraversa++; }
    const riga = [...svg.querySelectorAll("line")].find((l) => l.getAttribute("stroke") === "#ef5350");
    const yLim = riga ? +riga.getAttribute("y1") : null;
    const distRiga = yLim === null ? null : Math.min(Math.abs(bb.y - yLim), Math.abs(bb.y + bb.height - yLim));
    const nelRiquadro = cr ? bb.x >= cr.x - 1 && bb.x + bb.width <= cr.x + cr.w + 1 && bb.y >= cr.y - 1 && bb.y + bb.height <= cr.y + cr.h + 1 : null;
    return { tocca, cerchi: cerchi.length, rette: rette.length, attraversa, distRiga, nelRiquadro, bb: [bb.x, bb.y, bb.width, bb.height].map((v) => Math.round(v)),
      ancora: t.getAttribute("text-anchor") };
  });
  if (!m) { nonMisurati.push(`${L} px: la scritta del limite non è comparsa nel diagramma`); await ctx.close(); continue; }
  if (m.cerchi < 40 || m.rette < 2) { nonMisurati.push(`${L} px: nel diagramma ${m.cerchi} pallini e ${m.rette} rette — la nuvola non è quella costruita`); await ctx.close(); continue; }
  console.log(`  (scritta a ${JSON.stringify(m.bb)}, ancora ${m.ancora}; ${m.cerchi} pallini, ${m.rette} rette guardate)`);
  dice(m.tocca === 0, `⛔ ${L} px: la scritta del limite non tocca nessun referto`, m.tocca === 1 ? "un pallino la tocca" : `${m.tocca} pallini la toccano`);
  dice(m.attraversa === 0, `⛔ ${L} px: né la retta al 95° né quella media attraversano la scritta`, m.attraversa === 1 ? "una retta la attraversa" : `${m.attraversa} rette la attraversano`);
  dice(m.distRiga !== null && m.distRiga <= 14 && m.nelRiquadro === true, `${L} px: la scritta resta accanto alla sua riga rossa (${m.distRiga === null ? "?" : m.distRiga.toFixed(1)} px) e dentro il riquadro`, JSON.stringify(m));
  await ctx.close();
}
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 40, perRow: 12, file: 2 };
for (const L of [390, 1366]) {
  console.log(`\n· ${L} px, 40 referti e una volata a 40 m dal recettore`);
  const ctx = await b.newContext({ viewport: { width: L, height: L < 600 ? 844 : 900 } });
  const pg = await ctx.newPage();
  pg.on("pageerror", (e) => errori.push(L + ": " + e.message));
  await pg.addInitScript(([p, dd]) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiSito", JSON.stringify({ usa: true, punti: p }));
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, [PUNTI, D]);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForFunction(() => window.__genesi && window.__genesi.D2 && window.__genesi.D2.holes.length === 24, null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => { const x = document.getElementById("sitoOpen"); if (x) x.click(); });
  await pg.waitForFunction(() => [...document.querySelectorAll("#sitoModal svg text")].some((t) => t.textContent === "questa volata"), null, { timeout: 8000 }).catch(() => {});
  const m = await pg.evaluate(() => {
    const svg = document.querySelector("#sitoModal svg"); if (!svg) return null;
    const T = [...svg.querySelectorAll("text")], ora = T.find((t) => t.textContent === "questa volata");
    const lim = T.find((t) => t.getAttribute("fill") === "#ef5350" && /^limite /.test(t.textContent));
    if (!ora) return null;
    const bb = ora.getBBox(), bl = lim ? lim.getBBox() : null;
    const cerchi = [...svg.querySelectorAll("circle")].map((c) => [+c.getAttribute("cx"), +c.getAttribute("cy"), +c.getAttribute("r")]);
    const tocca = cerchi.filter(([x, y, r]) => { const nx = Math.max(bb.x, Math.min(x, bb.x + bb.width)), ny = Math.max(bb.y, Math.min(y, bb.y + bb.height));
      return Math.hypot(x - nx, y - ny) < r; }).length;
    const clip = svg.querySelector("clipPath rect"), cr = clip ? { x: +clip.getAttribute("x"), y: +clip.getAttribute("y"), w: +clip.getAttribute("width"), h: +clip.getAttribute("height") } : null;
    const rette = [...svg.querySelectorAll("path")].filter((p) => /#ffab00|255,213,79/.test(p.getAttribute("stroke") || ""));
    let attraversa = 0;
    for (const p of rette) { const n = p.getTotalLength();
      for (let s = 0; s <= n; s += 1) { const q = p.getPointAtLength(s);
        if (cr && (q.x < cr.x || q.x > cr.x + cr.w || q.y < cr.y || q.y > cr.y + cr.h)) continue;
        if (q.x >= bb.x - 1 && q.x <= bb.x + bb.width + 1 && q.y >= bb.y - 1 && q.y <= bb.y + bb.height + 1) { attraversa++; break; } } }
    const linea = [...svg.querySelectorAll("line")].find((l) => /134,176,216/.test(l.getAttribute("stroke") || ""));
    const xOra = linea ? +linea.getAttribute("x1") : null;
    const distLinea = xOra === null ? null : Math.min(Math.abs(bb.x - xOra), Math.abs(bb.x + bb.width - xOra));
    const nelRiquadro = cr ? bb.x >= cr.x - 1 && bb.x + bb.width <= cr.x + cr.w + 1 && bb.y >= cr.y - 1 && bb.y + bb.height <= cr.y + cr.h + 1 : null;
    const sovrapposte = bl ? !(bb.x + bb.width <= bl.x || bl.x + bl.width <= bb.x || bb.y + bb.height <= bl.y || bl.y + bl.height <= bb.y) : false;
    return { tocca, attraversa, rette: rette.length, cerchi: cerchi.length, distLinea, nelRiquadro, sovrapposte, bb: [bb.x, bb.y, bb.width].map((v) => Math.round(v)) };
  });
  if (!m) { nonMisurati.push(`${L} px: con la volata a 40 m la scritta «questa volata» non è comparsa (la MIC non si è calcolata?)`); await ctx.close(); continue; }
  if (m.cerchi < 40 || m.rette < 2) { nonMisurati.push(`${L} px: ${m.cerchi} pallini e ${m.rette} rette — la scena non è quella costruita`); await ctx.close(); continue; }
  console.log(`  («questa volata» a ${JSON.stringify(m.bb)})`);
  dice(m.tocca === 0 && m.attraversa === 0, `⛔ ${L} px: «questa volata» non tocca pallini né rette della legge`, `${m.tocca} pallini, ${m.attraversa} rette`);
  dice(m.distLinea !== null && m.distLinea <= 8 && m.nelRiquadro === true, `${L} px: «questa volata» resta accanto alla sua linea (${m.distLinea === null ? "?" : m.distLinea.toFixed(1)} px) e dentro il riquadro`, JSON.stringify(m));
  dice(m.sovrapposte === false, `${L} px: «questa volata» e la scritta del limite non si sovrappongono`, JSON.stringify(m));
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 13;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato etichetta del limite nella legge di sito: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 2 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: col posto fisso il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
