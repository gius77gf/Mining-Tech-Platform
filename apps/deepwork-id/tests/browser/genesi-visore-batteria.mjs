/* IL VISORE DELLA NUVOLA NON CONSUMA LA BATTERIA DA FERMO (16/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-batteria.mjs [--porta=9401]
     node genesi-visore-batteria.mjs --controprova   (rimette il ciclo continuo: DEVE fallire)

   PERCHÉ ESISTE. Il visore ridisegnava la nuvola a ogni fotogramma anche ferma: 540 disegni in 3 secondi con nessuno
   che la toccava (misurato contando `drawArrays`/`drawElements`), cioè batteria consumata per niente su un telefono in
   cava. Dal 16/12 si ridisegna solo quando qualcosa cambia, più uno al secondo come rete di sicurezza.
   LE DUE DOMANDE, e servono tutt'e due: da ferma ridisegna POCO (non più di 3 fotogrammi al secondo), e mentre la
   camera si muove ridisegna a OGNI fotogramma (almeno 30 al secondo) — se no lo schermo resterebbe indietro rispetto
   alla camera, che è peggio della batteria. Il trascinamento parte da un punto dove `elementFromPoint` risponde la
   tela: altrove il pannello ci sta sopra e il gesto non arriva (misurato: tre trascinamenti, tre immagini identiche). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9401;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: il ciclo di prima, che ridisegna a ogni fotogramma anche da fermo */
const DIFETTI = [
  ["if (mosso || _sporco || ora - _ultimo > 1000) { renderer.render(scene, camera); _sporco = false; _ultimo = ora; } })();",
   "renderer.render(scene, camera); })();", "apps/genesi/nuvola-poc.html"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    /* ogni difetto si applica al SUO file: la pagina di Genesi se non ne dichiara un altro */
    let t = corpo.toString("utf8"), toccato = false;
    for (const [a, b, f] of DIFETTI) {
      if (!p.endsWith(f || "apps/genesi/genesi.html")) continue;
      if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); toccato = true; }
    }
    if (toccato) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che trova la porta occupata e la RIUSA non fallisce, misura la copia
   di qualcun altro. */
const SEGNO = join(R, "__genesi-visore-batteria-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-batteria-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => { prove++; if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
const err = []; pg.on("pageerror", (e) => err.push(e.message));
await pg.addInitScript(() => { window.__draw = 0; const g = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (...a) { const c = g.apply(this, a);
    if (c && c.drawArrays && !c.__w) { c.__w = 1; const d = c.drawArrays.bind(c), e = c.drawElements.bind(c);
      c.drawArrays = (...x) => { window.__draw++; return d(...x); }; c.drawElements = (...x) => { window.__draw++; return e(...x); }; }
    return c; }; });
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(1500);
let righe = ""; let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
for (let i = 0; i < 3000; i++) righe += (rnd() * 20).toFixed(3) + " " + (rnd() * 10).toFixed(3) + " " + (rnd() * 12).toFixed(3) + "\n";
await pg.setInputFiles("#file", { name: "prova.xyz", mimeType: "text/plain", buffer: Buffer.from(righe) });
await pg.waitForTimeout(3000);
const conta = () => pg.evaluate(() => window.__draw);
const a0 = await conta(); await pg.waitForTimeout(3000); const fermi = (await conta()) - a0;
const P = await pg.evaluate(() => { for (let y = 820; y > 100; y -= 20) for (let x = 40; x < 360; x += 20) { const e = document.elementFromPoint(x, y); if (e && e.id === "c") return { x, y }; } return null; });
let mossi = -1;
if (P) { await pg.mouse.move(P.x, P.y); await pg.mouse.down(); await pg.mouse.move(P.x + 80, P.y - 30, { steps: 10 }); await pg.mouse.up();
  const m0 = await conta(); await pg.waitForTimeout(1000); mossi = (await conta()) - m0; }

console.log(`\n════════ Genesi: il visore della nuvola non ridisegna da fermo${CONTROPROVA ? " · controprova" : ""} ════════`);
console.log(`  [misura] disegni (drawArrays/drawElements): da ferma ${fermi} in 3 s · nel secondo dopo un trascinamento ${mossi}`);
dice(err.length === 0, "la pagina non solleva errori", err.slice(0, 2));
dice(!!P, "c'è un punto della tela che riceve il trascinamento (non coperto dal pannello)", P);
/* ⚠️ in DISEGNI e non in fotogrammi: un fotogramma di questa scena fa più disegni (nuvola, griglia), e contarli da ferma
   non si può — da ferma non disegna, che è il punto. Il confronto è fra le due fasi della stessa scena. */
dice(mossi > 0 && fermi * 20 <= mossi * 3, `da ferma disegna meno di un ventesimo di quando si muove (${fermi} in 3 s, contro ${mossi * 3} in 3 s di movimento; prima del 16/12 erano uguali)`, fermi);
dice(mossi >= 30, `mentre la camera si muove ridisegna di continuo (${mossi} disegni nel secondo dopo il rilascio: con un ridisegno al secondo sarebbero 3)`, mossi);
if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato il suo pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
