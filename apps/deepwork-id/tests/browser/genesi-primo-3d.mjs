/* IL PRIMO INGRESSO NEL 3D SI VEDE PRIMA DEL BLOCCO (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-primo-3d.mjs [--porta=9519]
     node genesi-primo-3d.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Il primo disegno della scena 3D compila i suoi programmi grafici e blocca la pagina per circa due
   secondi (misurato: 1,9 s nel contenitore, 23 programmi). Partiva nel fotogramma subito dopo il tocco su «3D», quindi
   lo schermo restava quello di prima, senza un segno, per tutto il blocco: il primo fotogramma dopo il tocco arrivava a
   +1,9 s. Adesso, solo la prima volta, la schermata del 3D si mostra per due fotogrammi con «preparo la scena…» nella
   barra del tempo, e il disegno viene dopo.

   CHE COSA PROVA, misurando i fotogrammi (requestAnimationFrame) e i blocchi lunghi (PerformanceObserver «longtask»):
     · entro 200 ms dal tocco la barra del tempo dice «preparo la scena…»;
     · prima del blocco più lungo dopo il tocco è stato disegnato almeno un fotogramma;
     · finito il blocco la barra torna a «pronto», e la scena è stata disegnata;
     · nessun errore di pagina.
   ⏱️ 18/12 (sera) — E DOVE C'È L'ESTENSIONE `KHR_parallel_shader_compile` IL BLOCCO SI TOGLIE: la scena aspetta che i
   programmi siano pronti (la meccanica di `renderer.compileAsync`, con una guardia). Il contenitore l'estensione non l'ha, quindi il secondo caso la SIMULA: `getExtension` la
   restituisce e i programmi risultano «non pronti» finché il banco non li libera. Si prova che durante l'attesa la
   pagina resta viva (fotogrammi, nessun blocco), dice «preparo la scena…», e che liberati i programmi la scena si
   disegna. Non prova quanto costi la compilazione su un telefono vero: quello qui non si misura.
   ⚠️ Il limite, dichiarato: senza l'estensione il blocco lo si sposta, non lo si toglie. Se in un ambiente il primo disegno non blocca
   (una scheda grafica che compila in parallelo), la seconda riga non ha niente da misurare: allora è NON MISURATO. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9519;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* IL DIFETTO DA RIMETTERE: il primo disegno subito, senza i due fotogrammi d'attesa (com'era fino al 18/12) */
const TUTTI = [
  ["if(_attesaPrimoDisegno<0){ _attesaPrimoDisegno=2; scriviStatoTempo(); }", "if(_attesaPrimoDisegno<0){ _attesaPrimoDisegno=0; }"],
  /* 1 — la scena non aspetta la compilazione: disegna al fotogramma dopo, come se nessuno aspettasse i programmi */
  ["(_programmiPronti() || now-_compilazioneDa>8000)", "(true)"],
  /* 2 — i programmi si chiedono per lo schermo invece che per l'immagine intermedia degli effetti: al primo disegno si
     ricompilano quasi tutti (misurato: 19 invece di 11) */
  ["if(composer && composer.readBuffer) renderer.setRenderTarget(composer.readBuffer); ", ""],
];
const SCELTI = (process.argv.find((a) => a.startsWith("--difetto=")) || "").split("=")[1];
const DIFETTI = SCELTI ? SCELTI.split(",").map((i) => TUTTI[+i]) : TUTTI;
/* le righe che ogni difetto fa cadere: lo 0 le due del primo caso e le due dell'attesa del secondo; l'1 le due del secondo */
const CADONO = [4, 2, 1];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/genesi.html")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa una porta occupata misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-primo-3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-primo-3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

console.log(`\n════════ Genesi: il primo ingresso nel 3D si vede prima del blocco${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 390, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(200);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(1500);
const pronto = await pg.evaluate(() => !!document.getElementById("tstate") && !!document.querySelector('#bottomnav button[data-scr="sim"]'));
if (!pronto) nonMisurati.push("la barra del tempo (#tstate) o il bottone del 3D non ci sono");
else {
  await pg.evaluate(() => {
    window.__f = []; const giro = (t) => { window.__f.push(performance.now()); requestAnimationFrame(giro); }; requestAnimationFrame(giro);
    window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({ type: "longtask" });
    window.__st = []; const ts = document.getElementById("tstate");
    new MutationObserver(() => window.__st.push([performance.now(), ts.textContent])).observe(ts, { childList: true, characterData: true, subtree: true });
    document.querySelector('#bottomnav button[data-scr="sim"]').addEventListener("pointerdown", () => { window.__tocco = performance.now(); }, { capture: true });
  });
  await pg.click('#bottomnav button[data-scr="sim"]');
  await pg.waitForFunction(() => document.getElementById("tstate").textContent === "pronto" && performance.now() - window.__tocco > 1500, null, { timeout: 20000 }).catch(() => {});
  await pg.waitForTimeout(300);
  const m = await pg.evaluate(() => {
    const t = window.__tocco, dopo = window.__lt.filter(([s]) => s >= t - 5);
    const blocco = dopo.sort((a, b) => b[1] - a[1])[0] || null;
    return { blocco: blocco && [blocco[0] - t, blocco[1]], fotogrammiPrima: blocco ? window.__f.filter((x) => x >= t && x < blocco[0]).length : null,
      stato: window.__st.map(([x, y]) => [Math.round(x - t), y]), fine: document.getElementById("tstate").textContent };
  });
  const presto = m.stato.find(([x, y]) => y === "preparo la scena…");
  dice(!!presto && presto[0] <= 200, "entro 200 ms dal tocco la barra del tempo dice «preparo la scena…»", JSON.stringify(m.stato));
  if (!m.blocco || m.blocco[1] < 500) nonMisurati.push(`il primo disegno non ha bloccato la pagina (blocco più lungo ${m.blocco ? Math.round(m.blocco[1]) + " ms" : "assente"}): niente da misurare sui fotogrammi`);
  else dice(m.fotogrammiPrima >= 1, `⛔ prima del blocco (${Math.round(m.blocco[1])} ms, a +${Math.round(m.blocco[0])} ms) è stato disegnato almeno un fotogramma: la schermata del 3D si vede subito (prima: zero fotogrammi, lo schermo restava quello di prima)`, `${m.fotogrammiPrima} fotogrammi`);
  dice(m.fine === "pronto", "finito il blocco la barra torna a «pronto»", m.fine);
}
/* ── secondo caso: l'estensione c'è (simulata) — la pagina resta viva finché i programmi non sono pronti ── */
{
  const p2 = await b.newPage({ viewport: { width: 390, height: 800 } });
  p2.on("pageerror", (e) => errori.push(e.message));
  await p2.addInitScript(() => { for (const C of [WebGLRenderingContext, WebGL2RenderingContext]) {
    const ge = C.prototype.getExtension; C.prototype.getExtension = function (n) { return n === "KHR_parallel_shader_compile" ? { COMPLETION_STATUS_KHR: 0x91B1 } : ge.call(this, n); };
    const gp = C.prototype.getProgramParameter; C.prototype.getProgramParameter = function (p, k) { if (k === 0x91B1) { window.__chieste = (window.__chieste || 0) + 1; return !!window.__libera; } return gp.call(this, p, k); };
    const lp = C.prototype.linkProgram; C.prototype.linkProgram = function (p) { if (window.__libera) window.__dopo = (window.__dopo || 0) + 1; return lp.call(this, p); }; } });
  await p2.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const fine2 = Date.now() + 30000;
  while (await p2.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine2) await p2.waitForTimeout(200);
  await p2.click('#bottomnav button[data-scr="design"]'); await p2.waitForTimeout(1500);
  await p2.evaluate(() => { window.__f = []; const g = () => { window.__f.push(performance.now()); requestAnimationFrame(g); }; requestAnimationFrame(g);
    window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([e.startTime, e.duration]); }).observe({ type: "longtask" }); window.__t = performance.now(); });
  await p2.click('#bottomnav button[data-scr="sim"]'); await p2.waitForTimeout(1500);
  const d = await p2.evaluate(() => ({ fotogrammi: window.__f.filter((x) => x > window.__t).length, maxBlocco: Math.round(Math.max(0, ...window.__lt.filter(([s]) => s > window.__t).map((x) => x[1]))),
    stato: document.getElementById("tstate").textContent, chieste: window.__chieste || 0 }));
  if (!d.chieste && d.stato === "preparo la scena…") nonMisurati.push("con l'estensione simulata nessuno ha chiesto se i programmi erano pronti: il secondo caso non è arrivato a compileAsync");
  dice(d.stato === "preparo la scena…", "con l'estensione (simulata), finché i programmi non sono pronti la barra dice «preparo la scena…»", d.stato);
  /* la soglia sul blocco è 700 ms, non 200: la sola chiamata che chiede i programmi, a macchina carica, ha toccato i 200
     ms nel contenitore (un'accusa intermittente). Quello da distinguere è il blocco del disegno senza attesa, ~2 s. */
  dice(d.fotogrammi >= 30 && d.maxBlocco < 700, `⛔ e intanto la pagina resta viva: ${d.fotogrammi} fotogrammi in 1,5 s, blocco più lungo ${d.maxBlocco} ms (senza aspettare i programmi: un blocco di ~2 s)`, JSON.stringify(d));
  await p2.evaluate(() => { window.__libera = true; });
  await p2.waitForFunction(() => document.getElementById("tstate").textContent === "pronto", null, { timeout: 15000 }).catch(() => {});
  dice(await p2.evaluate(() => document.getElementById("tstate").textContent) === "pronto", "liberati i programmi, la scena si disegna e la barra torna a «pronto»");
  const dopo = await p2.evaluate(() => window.__dopo || 0);
  dice(dopo <= 14, `⛔ e al primo disegno si collegano pochi programmi in più (${dopo}, al massimo 14): sono stati chiesti per l'immagine intermedia degli effetti, dove la scena si disegna davvero (chiesti per lo schermo: 19, cioè quasi tutti di nuovo)`, dopo);
  await p2.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 8;
console.log(`\nRisultato primo ingresso nel 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* col disegno immediato (0) cadono la scritta e il fotogramma prima del blocco, e nel secondo caso la scritta durante
     l'attesa e la pagina viva; senza l'attesa di compileAsync (1) cadono le due del secondo caso. Restano verdi «pronto»
     alla fine e gli errori. Con tutti e due insieme lo 0 copre l'1: 4 righe, non 6 */
  /* lo 0 copre l'1 e il 2, e l'1 copre il 2: senza attesa la scena si disegna PRIMA che il banco liberi i programmi,
     quindi «dopo» non si collega niente e la riga del conto resta verde — la fa cadere solo il 2, da solo */
  const attesi = DIFETTI.includes(TUTTI[0]) ? CADONO[0] : DIFETTI.includes(TUTTI[1]) ? CADONO[1] : DIFETTI.includes(TUTTI[2]) ? CADONO[2] : 0;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: col difetto rimesso cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
