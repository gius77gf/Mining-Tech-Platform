/* GENESI — I SEI LIVELLI DEL 3D SI SPENGONO E SI RIACCENDONO DAVVERO (06/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-livelli-3d.mjs [--porta=9772]
     node genesi-livelli-3d.mjs --controprova   (rimette il difetto: DEVE cadere)

   PERCHÉ ESISTE. Nel pannello «Parametri» della simulazione 3D sei spunte decidono che cosa si vede dello sparo:
   «Getti dai colletti», «Frammenti roccia», «Gonna di polvere basale», «Nuvola avvolgente», «Muckpile» e «Zona
   flyrock (stima)». Il 06/12, censendo i comandi di Genesi che nessun banco nomina, erano tutte e sei lì: nessuno le
   aveva mai premute. Una spunta che non spegne niente non dà nessun errore — la pagina resta pulita, e chi la toglie
   per guardare il cumulo senza polvere crede di vederlo.

   LE DOMANDE, sullo schermo del computer (1366×860, dove il pannello è aperto), per ogni livello, nel momento dello
   sparo in cui quel livello ha qualcosa da mostrare (misurato: i getti a 0,8 s, frammenti/gonna/cumulo a 2,5 s, la
   nuvola a 5 s):
     · acceso, si vede qualcosa (la PRECONDIZIONE: se non c'è niente, spegnerlo non prova niente);
     · tolta la spunta col clic vero, il livello va a zero — e gli ALTRI livelli restano come prima;
     · rimessa, torna esattamente come prima.
   La zona flyrock nasce spenta: si accende e si rispegne.
   Il conto lo dà `window.__genesi.livelli` (sola lettura: alfa sopra zero, frammenti sopra il terreno).
   ⚠️ Se la pagina non arriva al 3D, o un livello acceso non mostra niente, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9772;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — la spunta non aggiorna più lo stato dei livelli (quindi non
   spegne niente), e la gonna ignora il suo livello anche quando lo stato è giusto */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "  $(id).onchange = e=>{ layers[id] = e.target.checked; if(id==='lQuote') quotaApplica();", "  $(id).onchange = e=>{ if(id==='lQuote') quotaApplica();"],
  [PAGINA, "    const on = layers.lGonna, _finG = dissolvenzaFinale(t, S.tEnd);", "    const on = true, _finG = dissolvenzaFinale(t, S.tEnd);"],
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
const SEGNO = join(R, "__genesi-livelli-3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-livelli-3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: i sei livelli del 3D si spengono e si riaccendono davvero${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const pg = await b.newPage({ viewport: { width: 1366, height: 860 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.SIM, null, { timeout: 15000 }).catch(() => {});
/* ⚠️ LA QUALITÀ SI FISSA AL MINIMO PRIMA DI CONTARE. Il regolatore abbassa la qualità quando i fotogrammi sono lenti
   (qui il browser disegna senza scheda grafica) e rifà la scena con MENO particelle: la prima stesura di questo banco
   contava 4304 getti, spegneva e riaccendeva, e ne trovava 2629 — non un difetto dei livelli, ma la qualità scesa da
   «Piena» a «Media» nel frattempo. «Base» è il pavimento: da lì non scende più, e due conti allo stesso istante si
   possono confrontare. */
await pg.evaluate(() => window.__genesi && window.__genesi.setQuality && window.__genesi.setQuality("Base"));
await pg.waitForTimeout(1500);

/* [spunta, chiave del conto, istante in ms, etichetta] */
const LIVELLI = [["lGetti", "getti", 800, "Getti dai colletti"], ["lChunk", "frammenti", 2500, "Frammenti roccia"],
  ["lGonna", "gonna", 2500, "Gonna di polvere basale"], ["lNuvola", "nuvola", 5000, "Nuvola avvolgente"], ["lMuck", "cumulo", 2500, "Muckpile"]];
const vale = (v) => (typeof v === "boolean" ? (v ? 1 : 0) : v);
const leggi = (t) => pg.evaluate((t) => { window.__genesi.seek(t); return window.__genesi.livelli; }, t);
/* il clic VERO sulla spunta, come la tocca chi usa l'app: portata in vista dentro il pannello che scorre */
const clicca = async (id) => { await pg.evaluate((id) => document.getElementById(id).scrollIntoView({ block: "center" }), id); await pg.click("#" + id); await pg.waitForTimeout(150); };

const pronto = await pg.evaluate(() => document.body.className.includes("scr-sim") && !!(window.__genesi && window.__genesi.livelli) && document.getElementById("qlab").textContent === "Base"
  && ["lGetti", "lChunk", "lGonna", "lNuvola", "lMuck", "lFly"].every((id) => { const e = document.getElementById(id); return e && e.getBoundingClientRect().width > 0; }));
if (!pronto) nonMisurati.push("la pagina non è arrivata al 3D, o il conto dei livelli non c'è, o la qualità non è ferma a «Base», o una delle sei spunte non si vede");
else {
  for (const [id, chiave, t, nome] of LIVELLI) {
    const prima = await leggi(t);
    if (!vale(prima[chiave])) { nonMisurati.push(`«${nome}» acceso a ${t} ms non mostra niente (${JSON.stringify(prima)}): spegnerlo non proverebbe nulla`); continue; }
    await clicca(id);
    const spento = await leggi(t);
    const altri = Object.keys(prima).filter((k) => k !== chiave && vale(spento[k]) !== vale(prima[k]));
    dice(!vale(spento[chiave]) && altri.length === 0, `⛔ «${nome}» tolto a ${t} ms: il livello va a zero (era ${vale(prima[chiave])}, ora ${vale(spento[chiave])}) e gli altri restano com'erano${altri.length ? " — cambiano anche " + altri.join(", ") : ""}`, JSON.stringify({ prima, spento }));
    await clicca(id);
    const riacceso = await leggi(t);
    dice(JSON.stringify(riacceso) === JSON.stringify(prima), `«${nome}» rimesso: torna esattamente com'era (${vale(riacceso[chiave])})`, JSON.stringify({ prima, riacceso }));
  }
  /* la zona flyrock nasce spenta */
  const f0 = await leggi(2500);
  await clicca("lFly"); const f1 = await leggi(2500);
  await clicca("lFly"); const f2 = await leggi(2500);
  dice(f0.flyrock === false && f1.flyrock === true && f2.flyrock === false, `⛔ «Zona flyrock (stima)» nasce spenta, si accende e si rispegne (${[f0.flyrock, f1.flyrock, f2.flyrock].join(" → ")})`, JSON.stringify([f0, f1, f2]));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 12;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato livelli del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 per livello × 5, la zona flyrock, gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
