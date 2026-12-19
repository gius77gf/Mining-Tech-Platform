/* GENESI — IL CONTORNO DEI BLOCCHI SI VEDE SU QUALUNQUE FOTO (19/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-foto-contorno-visibile.mjs [--porta=9791]
     node genesi-foto-contorno-visibile.mjs --controprova   (toglie il bordo scuro: DEVE cadere)

   PERCHÉ ESISTE. Nella finestra «📷 Misura dalla foto» le linee si disegnano sopra la foto: la proposta del Tocco in
   verde chiaro tratteggiato, i blocchi tenuti in azzurro, il contorno in corso e i suoi punti in giallo, il riferimento
   in arancio. Sono colori CHIARI: su roccia chiara (un calcare, una foto sovraesposta) e su una foto verde la linea
   sparisce. Misurato il 19/12 sulle 21 foto vere di ImageGrains: senza bordo, ognuno dei quattro colori sta sotto
   3:1 (la soglia WCAG per ciò che non è testo) su circa tre quarti dei pixel della foto, in mediana; con un bordo
   scuro sotto la linea — come le strade sulle mappe — su nessuno. Il bordo scuro si vede sulla roccia chiara, il
   colore chiaro sopra di lui sulla roccia scura.

   LE DOMANDE, su due foto costruite qui (1200×900): una CHIARA (fondo 215, blocchi 245) e una VERDE. Si fissa il
   riferimento, si tocca A (poi tenuto toccando B) e B (proposta), e si mettono due punti del contorno a mano. Poi si
   leggono i pixel VERI della tela intorno a ogni linea e si confrontano coi pixel della foto nello stesso punto:
     · intorno a ogni punto campionato del bordo di A, di B, del riferimento e dei punti in corso c'è almeno un pixel
       disegnato con contrasto ≥ 3:1 sulla foto lì sotto;
     · e il colore che dice CHE COSA è la linea c'è ancora (azzurro per il blocco tenuto, verde per la proposta): un
       bordo scuro disegnato sopra invece che sotto passerebbe la prima domanda e cancellerebbe la seconda.
   ⚠️ Se la finestra non si apre o la foto non si carica, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9791;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il bordo scuro sotto le linee non si disegna più. */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "const _fotoAlone=", "const _fotoAlone=null&&"],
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
const SEGNO = join(R, "__genesi-foto-contorno-visibile-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-foto-contorno-visibile-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il contorno dei blocchi si vede su qualunque foto${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
/* le due foto: [nome, fondo, blocchi]. A sta in (200,200)–(500,500), B in (700,250)–(1000,550); il riferimento si
   traccia da (200,760) a (600,760) sul fondo stesso: l'oggetto di lunghezza nota può essere chiaro quanto la roccia. */
const FOTO = [["chiara (roccia chiara, fondo 215)", [215, 215, 215], [245, 245, 245]], ["verde", [40, 150, 60], [110, 205, 120]]];
const A = [200, 200, 500, 500], B = [700, 250, 1000, 550], RIF = [[200, 760], [600, 760]], PUNTI = [[300, 620], [520, 650]];

const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
for (const [nome, fondo, blocco] of FOTO) {
  console.log(`\n  ── foto ${nome} ──`);
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { const o = document.getElementById("fotoOpen"); if (o) { o.scrollIntoView(); o.click(); } });
  await pg.waitForTimeout(300);
  const aperta = await pg.evaluate(() => { const m = document.getElementById("fotoModal"); return !!m && getComputedStyle(m).display !== "none"; });
  if (!aperta) { nonMisurati.push(`foto ${nome}: la finestra «Misura dalla foto» non si è aperta`); await pg.close(); continue; }
  const png = await pg.evaluate(([f, bl, A, B]) => { const c = document.createElement("canvas"); c.width = 1200; c.height = 900; const x = c.getContext("2d");
    x.fillStyle = `rgb(${f})`; x.fillRect(0, 0, 1200, 900); x.fillStyle = `rgb(${bl})`;
    for (const r of [A, B]) x.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
    return c.toDataURL("image/png").split(",")[1]; }, [fondo, blocco, A, B]);
  await pg.setInputFiles("#fotoFile", { name: "cumulo.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") });
  await pg.waitForFunction(() => document.getElementById("fotoCan").width === 1200, null, { timeout: 8000 }).catch(() => {});
  if (await pg.evaluate(() => document.getElementById("fotoCan").width) !== 1200) { nonMisurati.push(`foto ${nome}: non si è caricata nella finestra`); await pg.close(); continue; }
  const tocca = async (x, y) => {
    const r = await pg.evaluate(() => { const c = document.getElementById("fotoCan"); c.scrollIntoView({ block: "center" }); const q = c.getBoundingClientRect(); return { l: q.left, t: q.top, w: q.width, h: q.height, cw: c.width, ch: c.height }; });
    await pg.mouse.click(r.l + x / r.cw * r.w, r.t + y / r.ch * r.h); await pg.waitForTimeout(120);
  };
  const premi = (id) => pg.evaluate((x) => { const e = document.getElementById(x); if (e) e.click(); }, id);
  await premi("fotoModoScala"); await pg.fill("#fotoCm", "100", { timeout: 2000 }).catch(() => {}); await tocca(...RIF[0]); await tocca(...RIF[1]);
  await premi("fotoModoTocco"); await tocca(350, 350); await tocca(850, 400);
  await premi("fotoModoBlocco"); for (const p of PUNTI) await tocca(...p);
  const n = await pg.evaluate(() => (document.getElementById("fotoRes").innerText.match(/blocchi tracciati: (\d+)/) || [])[1]);
  if (n !== "2") { nonMisurati.push(`foto ${nome}: i due blocchi non si sono tracciati (blocchi: ${n})`); await pg.close(); continue; }
  /* la lettura dei pixel: per ogni punto campionato, la finestra di pixel intorno; il pixel della FOTO nello stesso
     punto si calcola dalla descrizione della foto (è costruita qui), quindi non dipende da ciò che la pagina disegna. */
  const misura = await pg.evaluate(([f, bl, A, B, RIF, PUNTI]) => {
    const c = document.getElementById("fotoCan"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, s = c.width / 1200;
    const dentro = (r, x, y) => x >= r[0] && x < r[2] && y >= r[1] && y < r[3];
    const foto = (x, y) => dentro(A, x, y) || dentro(B, x, y) ? bl : f;
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (p) => 0.2126 * lin(p[0]) + 0.7152 * lin(p[1]) + 0.0722 * lin(p[2]);
    const cr = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const lw = Math.max(2, 1200 / 400), R = Math.ceil(lw * 2.5);
    const guarda = (punti, colore) => { let visti = 0, peggio = Infinity, colori = 0;
      for (const [x, y] of punti) { let m = 0, col = false;
        for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const X = Math.round((x + dx) * s), Y = Math.round((y + dy) * s);
          if (X < 0 || Y < 0 || X >= c.width || Y >= c.height) continue; const k = 4 * (Y * c.width + X), px = [d[k], d[k + 1], d[k + 2]];
          m = Math.max(m, cr(L(px), L(foto(x + dx, y + dy))));
          if (colore && Math.hypot(px[0] - colore[0], px[1] - colore[1], px[2] - colore[2]) < 40) col = true; }
        if (m >= 3) visti++; peggio = Math.min(peggio, m); if (col) colori++; }
      return { n: punti.length, visti, peggio: +peggio.toFixed(2), colori }; };
    const lati = (r) => { const p = []; for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12; p.push([r[0] + t * (r[2] - r[0]), r[1]], [r[0] + t * (r[2] - r[0]), r[3]], [r[0], r[1] + t * (r[3] - r[1])], [r[2], r[1] + t * (r[3] - r[1])]); } return p; };
    const lungo = (a, b2) => Array.from({ length: 12 }, (_, i) => [a[0] + (i + 0.5) / 12 * (b2[0] - a[0]), a[1] + (i + 0.5) / 12 * (b2[1] - a[1])]);
    return { tenuto: guarda(lati(A), [79, 195, 247]), proposta: guarda(lati(B), [129, 199, 132]), riferimento: guarda(lungo(...RIF)), punti: guarda(PUNTI) };
  }, [fondo, blocco, A, B, RIF, PUNTI]);
  const tutti = (m) => m.visti === m.n;
  dice(tutti(misura.tenuto), `⛔ il bordo del blocco TENUTO si vede: contrasto ≥ 3:1 sulla foto in ${misura.tenuto.visti} punti su ${misura.tenuto.n} (peggiore ${misura.tenuto.peggio})`, JSON.stringify(misura.tenuto));
  dice(tutti(misura.proposta), `⛔ il bordo della PROPOSTA si vede: ${misura.proposta.visti} punti su ${misura.proposta.n} (peggiore ${misura.proposta.peggio})`, JSON.stringify(misura.proposta));
  dice(tutti(misura.riferimento), `la linea del RIFERIMENTO si vede: ${misura.riferimento.visti} punti su ${misura.riferimento.n} (peggiore ${misura.riferimento.peggio})`, JSON.stringify(misura.riferimento));
  dice(tutti(misura.punti), `i PUNTI del contorno in corso si vedono: ${misura.punti.visti} su ${misura.punti.n} (peggiore ${misura.punti.peggio})`, JSON.stringify(misura.punti));
  dice(misura.tenuto.colori === misura.tenuto.n && misura.proposta.colori === misura.proposta.n,
    `e il colore che dice che cosa è la linea c'è ancora dappertutto: azzurro sul tenuto (${misura.tenuto.colori}/${misura.tenuto.n}), verde sulla proposta (${misura.proposta.colori}/${misura.proposta.n})`, JSON.stringify(misura));
  dice(errori.length === 0, `nessun errore di pagina`, errori[0]);
  await pg.close();
}

const ATTESE = 12;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato contorno visibile di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 per foto × 2)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
