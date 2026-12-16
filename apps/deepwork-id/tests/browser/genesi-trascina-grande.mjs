/* UN FORO TRASCINATO SEGUE IL DITO ANCHE SU UNA VOLATA GRANDE (16/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-trascina-grande.mjs [--porta=9402]
     node genesi-trascina-grande.mjs --controprova              (rimette i due difetti: DEVE fallire)
     node genesi-trascina-grande.mjs --controprova --difetto=2  (uno solo: 1 = la scheda a ogni movimento,
                                                                  2 = il rilascio che non la rifà)

   PERCHÉ ESISTE. Su una maglia di 180 fori (30 per fila × 6 file, il massimo della scheda) trascinare un foro
   rifaceva TUTTA la scheda a ogni movimento, e dentro la scheda la stima della precisione di perforazione rifà la
   volata 300 volte. Misurato col profilo: 1,8 s su 2,2 di trascinamento erano quella stima; a processore rallentato 4
   volte, come un telefono comune, ~0,4 s per movimento — il foro seguiva il dito a scatti di mezzo secondo. Dal 16/12 la
   pianta si ridisegna a ogni movimento e la scheda quando il gesto si ferma (180 ms) o al rilascio.
   LE TRE DOMANDE, e servono tutte: mentre il dito si muove la scheda NON si rifà a ogni movimento (si contano le
   riscritture della scheda con un `MutationObserver`); se il dito si FERMA a metà la scheda si aggiorna da sola (se no
   la scheda resterebbe vecchia finché non si alza il dito, e chi si ferma a guardare i numeri leggerebbe quelli di
   prima); e appena il dito si ALZA la scheda dice i numeri della posizione finale, senza aspettare — la si confronta,
   nello stesso istante, con una scheda rifatta da capo. Il tempo per movimento si stampa come [misura] e non si
   giudica: dipende dalla macchina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const SOLO = Number((process.argv.find((a) => a.startsWith("--difetto=")) || "").split("=")[1]) || 0;
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9402;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: (1) la scheda rifatta a ogni movimento del foro, come prima del 16/12; (2) il rilascio che
   non rifà la scheda rimasta in attesa — il dito si alza e per 180 ms la scheda dice ancora la posizione di prima */
const TUTTI = [
  ["computeSeq2D(); drawDesign2D(); schedaDopoIlGesto(); renderInspector(); }",
   "computeSeq2D(); drawDesign2D(); renderScheda2D(); renderInspector(); }", "apps/genesi/genesi.html"],
  ["d2drag=-1; d2dragPt=-1; schedaSeInAttesa(); }", "d2drag=-1; d2dragPt=-1; }", "apps/genesi/genesi.html"],
];
const DIFETTI = SOLO ? [TUTTI[SOLO - 1]] : TUTTI;

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    /* ogni difetto si applica al SUO file */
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
const SEGNO = join(R, "__genesi-trascina-grande-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-trascina-grande-${process.pid}`)).text();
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

const pg = await b.newPage({ viewport: { width: 1280, height: 800 } });
const err = []; pg.on("pageerror", (e) => err.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(300);
await pg.waitForTimeout(400);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(700);
const cambia = async (id, v) => { await pg.evaluate(([id, v]) => { const el = document.getElementById(id); el.value = v;
  el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); }, [id, v]); await pg.waitForTimeout(900); };
await cambia("dN", "30"); await cambia("dFile", "6");
const nFori = await pg.evaluate(() => window.__genesi.D2.holes.length);

await pg.locator("#d2-canvas").scrollIntoViewIfNeeded(); await pg.waitForTimeout(200);
const box = await pg.locator("#d2-canvas").boundingBox();
const I = Math.floor(nFori / 2);   // un foro in mezzo: lontano dai bordi, il trascinamento resta sulla tela
const sul = (i) => pg.evaluate((i) => { const D = window.__genesi.D2, m = D._m, c = document.getElementById("d2-canvas"), h = D.holes[i];
  return { x: (m.startX + h.mx * m.scale) / c.width, y: (m.faceY + h.my * m.scale) / c.height, mx: h.mx, my: h.my }; }, i);
const p0 = await sul(I);
const X0 = box.x + p0.x * box.width, Y0 = box.y + p0.y * box.height;

/* le riscritture della scheda: ogni `renderScheda2D` rimette il suo contenuto, quindi conta un gruppo di mutazioni */
await pg.evaluate(() => { window.__riscritture = 0; const el = document.getElementById("d2-scheda");
  let inCorso = false; new MutationObserver(() => { if (inCorso) return; inCorso = true; window.__riscritture++; queueMicrotask(() => { inCorso = false; }); })
    .observe(el, { childList: true, subtree: true, characterData: true }); });
const riscritture = () => pg.evaluate(() => window.__riscritture);
const PASSI = 20;
await pg.mouse.move(X0, Y0); await pg.mouse.down();
const r0 = await riscritture();
const t0 = Date.now();
for (let k = 1; k <= PASSI; k++) await pg.mouse.move(X0 + k * 3, Y0 + k * 1.5);
const tMossa = Date.now() - t0;
const durante = (await riscritture()) - r0;
/* il dito si ferma: la scheda si deve aggiornare da sola */
const r1 = await riscritture(); await pg.waitForTimeout(500); const ferma = (await riscritture()) - r1;
/* ancora qualche passo, e poi il dito si alza: la scheda si legge SUBITO, nello stesso compito del rilascio */
for (let k = 1; k <= 5; k++) await pg.mouse.move(X0 + PASSI * 3 + k * 3, Y0 + PASSI * 1.5);
await pg.mouse.up();
const subito = await pg.evaluate(() => document.getElementById("d2-scheda").innerHTML);
const rifatta = await pg.evaluate(() => { window.__genesi.renderScheda2D(); return document.getElementById("d2-scheda").innerHTML; });
const p1 = await sul(I);

console.log(`\n════════ Genesi: un foro trascinato segue il dito su una volata grande${CONTROPROVA ? " · controprova" : ""} ════════`);
console.log(`  [misura] ${nFori} fori · ${PASSI} movimenti in ${tMossa} ms (${Math.round(tMossa / PASSI)} ms l'uno) · scheda riscritta ${durante} volte durante, ${ferma} col dito fermo`);
dice(err.length === 0, "la pagina non solleva errori", err.slice(0, 2));
dice(nFori === 180, `la maglia è quella grande: 30 fori per fila × 6 file = 180 (letti ${nFori})`, nFori);
dice(Math.abs(p1.mx - p0.mx) > 0.5, `il foro si è spostato davvero col trascinamento (da ${p0.mx} a ${p1.mx} m)`, [p0, p1]);
dice(durante <= 2, `⛔ mentre il dito si muove la scheda NON si rifà a ogni movimento (${durante} riscritture su ${PASSI} movimenti; prima del 16/12 una per movimento)`, durante);
dice(ferma >= 1, `col dito fermo a metà la scheda si aggiorna da sola (si è riscritta ${ferma === 1 ? "una volta" : ferma + " volte"} in mezzo secondo)`, ferma);
dice(subito === rifatta, "⛔ appena il dito si alza la scheda dice già la posizione finale: è identica a una scheda rifatta da capo nello stesso istante", subito.length + " contro " + rifatta.length + " caratteri");
if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato il suo pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
