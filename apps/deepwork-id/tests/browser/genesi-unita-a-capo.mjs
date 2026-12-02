/* IL FOGLIO DELLA VOLATA NON MANDA A CAPO UN NUMERO SENZA LA SUA UNITÀ
   ─────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-unita-a-capo.mjs [--porta=8619]
     node genesi-unita-a-capo.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Il 02/12 lo scatto del foglio della volata a 390 px mostrava
   «DIN residenziale @ 25» su una riga e «Hz» da solo su quella dopo. Misurato
   parola per parola su tutte le varianti della dimostrazione, a 320/360/390 px:
   48 volte un numero finiva la riga e la sua unità cominciava quella dopo
   («133 / dB(L)», «300 / m», «8 / ms»). La cura è una regola sola dove ogni riga
   del foglio si compone (`_legaUnita` dentro `sec`, in `genesi-data.js`), e
   `run-kpi` prova che gli span ci sono. Quello che `node` non può dire è se il
   browser, impaginando, li rispetta davvero: questo banco lo chiede al browser.

   COME MISURA. Preme il bottone vero del report, prende il foglio che la pagina
   scrive nella finestra di stampa, lo impagina a tre larghezze di telefono e
   cammina i NODI DI TESTO con un `Range`, parola per parola (le parole non sono
   elementi: `querySelectorAll` non le vede). Una coppia «numero · unità» è a capo
   quando l'unità comincia SOTTO la fine del numero.
   ⚠️ Il primo righello confrontava la cima delle due parole, e sullo schermo di
   Genesi dichiarava a capo perfino «58 kg» e «28 cm»: lì l'unità è scritta più
   piccola, quindi la sua cima è più bassa anche sulla stessa riga. Si confronta
   la cima dell'unità col FONDO del numero.
   ⚠️ Il denominatore si stampa e si pretende: un foglio vuoto direbbe «zero a
   capo» con la stessa faccia della verità. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8619;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".wasm": "application/wasm", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: `sec` senza la regola, com'era fino al 02/12. */
const DIFETTI = [
  ["'<tr><td>'+_legaUnita(esc(r[0]))+'</td><td>'+_legaUnita(r[1])+'</td></tr>'",
   "'<tr><td>'+esc(r[0])+'</td><td>'+r[1]+'</td></tr>'"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/genesi-data.js")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* IL CONTRASSEGNO COL PROPRIO PID: una porta occupata da un altro server non si riusa. */
const SEGNO = join(R, "__genesi-unita-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-unita-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0;
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); }
};

console.log(CONTROPROVA ? "\n════════ Genesi: unità a capo · controprova ════════" : "\n════════ Genesi: il foglio non stacca un numero dalla sua unità ════════");

/* 1 · il foglio, dalla pagina vera */
const pg = await b.newPage({ viewport: { width: 430, height: 950 } });
const errori = [];
pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < fine) await pg.waitForTimeout(400);
await pg.evaluate(() => {
  const l = document.getElementById("loginBtn"); if (l) l.click();
  const c = document.getElementById("consensoOk");
  if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
  window.__doc = null;
  window.open = () => ({ document: { write: (h) => { window.__doc = (window.__doc || "") + h; }, close() {} }, focus() {}, print() {} });
});
await pg.waitForTimeout(600);
let doc = "";
for (let i = 0; i < 20 && !doc; i++) {
  await pg.evaluate(() => { const x = document.getElementById("btn-report"); if (x) x.click(); });
  await pg.waitForTimeout(500);
  doc = String(await pg.evaluate(() => window.__doc) || "");
}
dice(doc.length > 2000 && /<h1>Report volata/.test(doc), `il bottone del report ha scritto il foglio (${doc.length} caratteri)`, doc.slice(0, 120));
dice(errori.length === 0, "la pagina non solleva errori", errori[0]);
await pg.close();

/* 2 · il foglio impaginato a tre larghezze, parola per parola */
let aCapo = [], parole = 0, coppie = 0;
for (const w of [320, 360, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 800 } });
  await p.setContent(doc, { waitUntil: "load" });
  const r = await p.evaluate(() => {
    const UNITA = /^(mm\/s|Hz|ms|kg|m|cm|mm|dB\(L\)|dB|m³|t|%|MPa|kg\/m³)[)\.,;:]?$/;
    const NUM = /\d[\d.,]*$/;
    const ps = [];
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t = tw.nextNode(); t; t = tw.nextNode()) {
      if (!t.parentElement || t.parentElement.closest("svg,style,script")) continue;
      const re = /\S+/g; let m;
      while ((m = re.exec(t.data))) {
        const rg = document.createRange(); rg.setStart(t, m.index); rg.setEnd(t, m.index + m[0].length);
        const rc = rg.getClientRects()[0]; if (!rc || rc.width === 0) continue;
        ps.push({ w: m[0], top: rc.top, bot: rc.bottom, cella: t.parentElement.closest("td,p,div") });
      }
    }
    const out = []; let coppie = 0;
    for (let i = 1; i < ps.length; i++) {
      const a = ps[i - 1], c = ps[i];
      if (a.cella !== c.cella || !UNITA.test(c.w) || !NUM.test(a.w)) continue;
      coppie++;
      if (c.top >= a.bot - 1) out.push(a.w + " | " + c.w + " ← «" + (c.cella.textContent || "").replace(/\s+/g, " ").slice(0, 60) + "»");
    }
    return { n: ps.length, coppie, out };
  });
  parole += r.n; coppie += r.coppie;
  for (const o of r.out) aCapo.push(w + " px · " + o);
  await p.close();
}
console.log(`  [misura] ${parole} parole guardate, ${coppie} coppie «numero · unità» a 320/360/390 px`);
dice(parole > 1000 && coppie > 30, `il righello ha guardato abbastanza: ${parole} parole e ${coppie} coppie (un foglio vuoto direbbe «zero a capo» lo stesso)`);
dice(aCapo.length === 0, `⛔ nessun numero finisce la riga con la sua unità a capo (trovati ${aCapo.length})`, aCapo.slice(0, 6).join(" · "));

await b.close(); srv.close();
console.log(`\nRisultato unità a capo di Genesi: ${ok} passati, ${ko} falliti`);
if (CONTROPROVA) {
  const tutti = colpiti.size === DIFETTI.length;
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo)`);
  if (tutti && ko > 0) { console.log("✔ CONTROPROVA OK: col difetto rimesso il banco cade"); process.exitCode = 0; }
  else { console.log("✗ CONTROPROVA: il banco non distingue" + (tutti ? "" : " — un'iniezione non ha trovato il suo pezzo")); process.exitCode = 3; }
} else process.exitCode = ko ? 1 : 0;
