/* GENESI — IL NOME IN ALTO A SINISTRA SI LEGGE SOPRA LA SCENA 3D (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-nome-sulla-scena.mjs [--porta=9846]
     node genesi-nome-sulla-scena.mjs --controprova   (toglie il fondo del nome e quello della scala: DEVE cadere)

   PERCHÉ ESISTE. Da uno scatto della scena a fine sparo a 1366 px: «DEEPWORK» stava sul cielo chiaro a contrasto
   1,84–2,28 e «simulatore di volate · v0.1» a 1,02–1,19, cioè invisibile. Era l'unico elemento sopra la scena senza
   un fondo suo (bottoni, camere e pannelli hanno `var(--panel)`). Nessun banco del contrasto poteva vederlo: risalgono
   i contenitori in cerca del fondo, e dietro il 3D non trovano niente.

   COME MISURA. Il fondo vero si legge dai PIXEL: si nasconde il testo (visibility, così la geometria resta), si
   scatta il suo rettangolo, e nella pagina si decodifica l'immagine su una tela e si prende la luminanza di ogni
   pixel. Il contrasto dichiarato è il PEGGIORE fra il colore del testo e il pixel più chiaro o più scuro di quel
   rettangolo — la direzione prudente. A 700 e 1366 px (sotto i 631 il nome sparisce e resta il segno), prima e dopo
   lo sparo (il cielo cambia con la polvere). E una domanda di geometria: col suo fondo il blocco non deve coprire il
   pannello dei parametri, che parte poco sotto (la prima stesura lo copriva di 8 px).
   E LA SCALA (stesso giorno, dal censimento dei testi senza fondo sopra la scena: era l'unico altro). La sua ombra
   di 2 px non bastava: misurato con un righello che la conta — testo trasparente con l'ombra ancora disegnata, i
   pixel entro 2 px dalle lettere — dava 1,2–1,6:1, e un alone più forte 1,3–1,7. Quel righello è severo e non so
   quanto sbagli, quindi la cura è un fondo pieno, che questo banco misura senza ambiguità.
   ⚠️ Se la scena non si apre, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9846;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  // il nome senza il suo fondo nella scena: com'era fino al 10/12
  [PAGINA, "body.scr-sim #brand{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:2px 14px 2px 6px}", ""],
  // e la scritta della scala senza il suo fondo
  [PAGINA, "padding:1px 6px;border-radius:6px;background:var(--panel);border:1px solid var(--line);text-shadow:none", "padding:1px 6px"],
  // e gli strumenti del modellatore del fronte senza il loro fondo
  [PAGINA, `<div id="mdlTools" style="display:none;margin-top:8px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:8px">`, `<div id="mdlTools" style="display:none;margin-top:8px">`]];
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
const SEGNO = join(R, "__genesi-nome-sulla-scena-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-nome-sulla-scena-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); } };
console.log(`\n════════ Genesi: il nome si legge sopra la scena 3D${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const errori = [];
const SOGLIA = 4.5;
for (const W of [700, 1366]) {
  const ctx = await b.newContext({ viewport: { width: W, height: 860 } });
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  const scena = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && document.querySelector("#brand h1").getBoundingClientRect().width > 0, null, { timeout: 15000 }).then(() => true, () => false);
  if (!scena) { nonMisurati.push(`${W} px: la scena 3D col nome non si è aperta`); await ctx.close(); continue; }
  await pg.waitForTimeout(2500);
  const misura = async (sel) => {
    /* si spengono SOLO le lettere (colore trasparente, ombra spenta, anche nei figli): il fondo dell'elemento resta. La
       prima stesura usava visibility:hidden, che nasconde anche un fondo messo sullo stesso elemento — e accusava la
       scala, il cui fondo sta proprio lì, di stare sul terreno nudo. */
    const info = await pg.evaluate((s) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); const c = getComputedStyle(e).color;
      const st = document.createElement("style"); st.id = "__spegni"; st.textContent = `${s}, ${s} * { color: transparent !important; text-shadow: none !important; }`; document.head.appendChild(st);
      /* il rettangolo del TESTO, non della scatola: bordo e margine interno fuori. Se il fondo sta sull'elemento
         stesso (la scala), i suoi angoli arrotondati lascerebbero dentro la misura pixel di terreno nudo. */
      const cs = getComputedStyle(e), px = (k) => parseFloat(cs[k]) || 0;
      const x = r.left + px("borderLeftWidth") + px("paddingLeft"), y = r.top + px("borderTopWidth") + px("paddingTop");
      return { r: { x, y, width: r.right - px("borderRightWidth") - px("paddingRight") - x, height: r.bottom - px("borderBottomWidth") - px("paddingBottom") - y }, c }; }, sel);
    if (!info.r.width) return null;
    const png = (await pg.screenshot({ clip: info.r })).toString("base64");
    await pg.evaluate(() => document.getElementById("__spegni").remove());
    return pg.evaluate(async ({ png, c }) => {
      const im = new Image(); im.src = "data:image/png;base64," + png; await im.decode();
      const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const x = cv.getContext("2d"); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, cv.width, cv.height).data; const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      let mn = 1, mx = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const l = L(d[i], d[i + 1], d[i + 2]); mn = Math.min(mn, l); mx = Math.max(mx, l); n++; }
      const m = c.match(/[\d.]+/g).map(Number), lt = L(m[0], m[1], m[2]); const cr = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      return { peggiore: +Math.min(cr(lt, mn), cr(lt, mx)).toFixed(2), pixel: n };
    }, { png, c: info.c });
  };
  for (const momento of ["prima dello sparo", "dopo lo sparo"]) {
    if (momento === "dopo lo sparo") { await pg.evaluate(() => document.getElementById("play").click()); await pg.waitForTimeout(6000); }
    for (const [sel, nome] of [["#brand h1", "«DEEPWORK GENESI»"], ["#brand .tag", "«simulatore di volate»"], ["#hudScala span", "la scritta della scala"]]) {
      const m = await misura(sel);
      if (!m) { if (sel === "#brand .tag" && W <= 760) continue; nonMisurati.push(`${W} px · ${momento}: ${nome} non ha un rettangolo da misurare`); continue; }
      dice(m.pixel > 200 && m.peggiore >= SOGLIA, `⛔ ${W} px · ${momento}: ${nome} contro i pixel veri dietro di sé, nel caso peggiore ${String(m.peggiore).replace(".", ",")}:1 (soglia ${String(SOGLIA).replace(".", ",")}, ${m.pixel} pixel letti)`, JSON.stringify(m));
    }
  }
  /* 10/12 — IL MODELLATORE DEL FRONTE (solo sopra i 760 px: sul telefono è nascosto di proposito). Legenda,
     «Raggio d'influenza» e il suo valore stavano sul cielo a 2,1 / 1,3 / 1,1:1 — trovati aprendo il modellatore,
     che il censimento a scena chiusa non poteva vedere. */
  if (W > 760) {
    await pg.evaluate(() => document.getElementById("btnModella").click());
    const aperto = await pg.waitForFunction(() => getComputedStyle(document.getElementById("mdlTools")).display !== "none", null, { timeout: 5000 }).then(() => true, () => false);
    if (!aperto) nonMisurati.push(`${W} px: il modellatore del fronte non si è aperto`);
    else { await pg.waitForTimeout(400);
      for (const [sel, nome] of [["#mdlTools > div:first-child", "la legenda del modellatore"], ["#mdlTools > label", "«Raggio d'influenza»"], ["#mdlRLab", "il valore del raggio"]]) {
        const m = await misura(sel);
        if (!m) { nonMisurati.push(`${W} px: ${nome} non ha un rettangolo da misurare`); continue; }
        dice(m.pixel > 50 && m.peggiore >= SOGLIA, `⛔ ${W} px · modellatore aperto: ${nome} contro i pixel veri dietro di sé, nel caso peggiore ${String(m.peggiore).replace(".", ",")}:1 (soglia ${String(SOGLIA).replace(".", ",")}, ${m.pixel} pixel letti)`, JSON.stringify(m));
      }
      await pg.evaluate(() => document.getElementById("btnModella").click()); await pg.waitForTimeout(300);
    }
  }
  const g = await pg.evaluate(() => { const br = document.getElementById("brand").getBoundingClientRect(); document.getElementById("btnParams")?.click(); return br.bottom; });
  await pg.waitForTimeout(500);
  const p = await pg.evaluate(() => { const e = document.getElementById("params"); return getComputedStyle(e).display === "none" ? null : e.getBoundingClientRect().top; });
  if (p == null) nonMisurati.push(`${W} px: il pannello dei parametri non si è aperto`);
  else dice(g <= p, `⛔ ${W} px: il nome col suo fondo finisce a ${Math.round(g)} px, sopra il pannello dei parametri che parte a ${Math.round(p)}`, JSON.stringify({ g, p }));
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 16;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato nome sulla scena (Genesi): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (a 700 titolo e scala due volte, a 1366 titolo, riga e scala due volte e tre testi del modellatore, il pannello a due larghezze, gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)` : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
