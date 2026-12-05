/* GENESI — IL VISORE NUVOLA INQUADRA IL MODELLO NELLA PARTE CHE IL PANNELLO LASCIA LIBERA (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-inquadra.mjs [--porta=9775]
     node genesi-visore-inquadra.mjs --controprova   (rimette la forma di prima: DEVE cadere)

   PERCHÉ ESISTE. Il pannello del visore (`nuvola-poc.html`) stava in alto a sinistra e la camera guardava il centro
   dello schermo da una distanza fissa (1,08 × la diagonale del modello). Misurato il 05/12 con una mesh caricata:
     · sul telefono il pannello copriva l'80 % della vista (iPhone SE) e i cursori del ritaglio si muovevano senza
       vedere che cosa ritagliavano; e in verticale l'angolo orizzontale stretto (≈ 32°) faceva uscire il fronte
       di 42 m a destra e a sinistra;
     · sul computer il pannello copriva il capo sinistro del fronte.
   Adesso sul telefono il pannello è un foglio in basso (al più il 46 % dello schermo), la proiezione si sposta di
   metà della parte coperta e la distanza è quella che fa stare il modello nella parte libera; caricato il file, il
   foglio scorre fino al riepilogo.

   LE DOMANDE, con `mesh-da-trimesh/fronte.glb`, su iPhone SE, Pixel 5 e un computer 1366×860:
     · gli otto spigoli della scatola del modello, proiettati, cadono DENTRO la parte libera (non sotto il pannello,
       non fuori dallo schermo);
     · il centro di quel rettangolo sta vicino al centro della parte libera (entro il 12 % della sua misura);
     · sul telefono, caricato il file, il riepilogo («Triangoli») è dentro il foglio visibile, senza scorrere a mano;
     · col telefono in ORIZZONTALE il pannello resta di lato, ma è basso: anche lì il riepilogo si vede da solo.
   ⚠️ La precondizione: se il file non si carica o il gancio `__visore` non risponde, il banco lo dichiara. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9775;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".glb": "model/gltf-binary", ".obj": "text/plain" };

const PAGINA = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  /* il pannello torna in alto a sinistra anche sul telefono */
  [PAGINA, "@media(max-width:560px){ #panel{ top:auto; bottom:52px;", "@media(max-width:1px){ #panel{ top:auto; bottom:52px;"],
  /* la proiezione torna piena */
  [PAGINA, "if(dx||dy) camera.setViewOffset(W, H, -dx, dy, W, H); else camera.clearViewOffset();", "camera.clearViewOffset();"],
  /* la distanza torna fissa */
  [PAGINA, "if(serve > ora) { camera.position.multiplyScalar(serve/ora); controls.update(); }", ""],
  /* il pannello non scorre più al riepilogo (né da foglio né di lato) */
  [PAGINA, "if(pn.scrollHeight > pn.clientHeight + 4) pn.scrollTop = Math.max(0, $('info').offsetTop - 8);", ""],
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

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID */
const SEGNO = join(R, "__genesi-visore-inquadra-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-inquadra-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium, devices } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il visore nuvola inquadra il modello nella parte libera${CONTROPROVA ? " · controprova" : ""} ════════`);
const FILE = join(R, "apps/deepwork-id/tests/campioni/mesh-da-trimesh/fronte.glb");
const SCHERMI = [["iPhone SE", devices["iPhone SE"], true], ["Pixel 5", devices["Pixel 5"], true], ["computer 1366×860", { viewport: { width: 1366, height: 860 } }, false],
  ["iPhone 12 in orizzontale", devices["iPhone 12 landscape"], "orizzontale"]];

for (const [nome, opz, telefono] of SCHERMI) {
  const ctx = await b.newContext(opz); const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`);
  await pg.waitForSelector("#file", { state: "attached", timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(800);
  await pg.setInputFiles("#file", FILE);
  await pg.waitForFunction(() => /Triangoli/.test((document.getElementById("info") || {}).innerText || ""), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(900);
  const m = await pg.evaluate(() => {
    const W = innerWidth, H = innerHeight, p = document.getElementById("panel").getBoundingClientRect();
    const r = window.__visore && window.__visore.rettangolo();
    /* la parte libera la ricava il banco dal pannello, non dal gancio della pagina: se no la pagina si darebbe ragione da sola */
    const foglio = p.width > W * 0.8;
    const lib = foglio ? { x0: 0, y0: 0, x1: W, y1: p.top } : { x0: p.right, y0: 0, x1: W, y1: H };
    const tri = [...document.querySelectorAll("#info .row")].find((e) => /Triangoli/.test(e.textContent));
    const t = tri ? tri.getBoundingClientRect() : null;
    return { W, H, lib, r, foglio, triVisibile: !!(t && t.top >= p.top - 1 && t.bottom <= p.bottom + 1) };
  });
  if (!m.r) { nonMisurati.push(`${nome}: il modello non è arrivato o il gancio __visore non risponde (${JSON.stringify(m)})`); await ctx.close(); continue; }
  const { lib, r } = m, tol = 2;
  dice(r.x0 >= lib.x0 - tol && r.x1 <= lib.x1 + tol && r.y0 >= lib.y0 - tol && r.y1 <= lib.y1 + tol,
    `⛔ ${nome}: tutto il modello cade nella parte libera (modello ${r.x0}–${r.x1} × ${r.y0}–${r.y1}, libera ${Math.round(lib.x0)}–${Math.round(lib.x1)} × ${Math.round(lib.y0)}–${Math.round(lib.y1)})`, JSON.stringify(m));
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, lx = (lib.x0 + lib.x1) / 2, ly = (lib.y0 + lib.y1) / 2;
  dice(Math.abs(cx - lx) <= 0.12 * (lib.x1 - lib.x0) && Math.abs(cy - ly) <= 0.12 * (lib.y1 - lib.y0),
    `${nome}: il centro del modello sta vicino al centro della parte libera (${Math.round(cx)},${Math.round(cy)} contro ${Math.round(lx)},${Math.round(ly)})`, JSON.stringify(m));
  if (telefono === "orizzontale") dice(!m.foglio && m.triVisibile, `⛔ ${nome}: il pannello resta di lato e, caricato il file, il riepilogo («Triangoli») si vede senza scorrere`, JSON.stringify(m));
  else if (telefono) dice(m.foglio && m.triVisibile, `⛔ ${nome}: il pannello è un foglio in basso e, caricato il file, il riepilogo («Triangoli») si vede senza scorrere`, JSON.stringify(m));
  dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 15;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log(CONTROPROVA ? "   (controprova: il verdetto lo decide il rosso qui sopra)" : "   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato inquadratura del visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 per telefono × 2, 3 sul computer, 4 col telefono in orizzontale)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
