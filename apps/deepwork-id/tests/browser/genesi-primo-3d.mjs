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
   ⚠️ Il limite, dichiarato: il blocco lo si sposta, non lo si toglie. Se in un ambiente il primo disegno non blocca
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
const DIFETTI = [
  ["if(_attesaPrimoDisegno<0){ _attesaPrimoDisegno=2; scriviStatoTempo(); }", "if(_attesaPrimoDisegno<0){ _attesaPrimoDisegno=0; }"],
];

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
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato primo ingresso nel 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* col disegno immediato cadono la scritta (non compare mai da sola: «preparo» e «pronto» nello stesso blocco) e il
     fotogramma prima del blocco; restano verdi «pronto» alla fine e gli errori */
  const attesi = 2;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: col difetto rimesso cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
