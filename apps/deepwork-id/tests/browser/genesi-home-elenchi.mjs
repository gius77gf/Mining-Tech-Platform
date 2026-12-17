/* GENESI — GLI ELENCHI DELLA HOME NON TAGLIANO UNA VOCE A METÀ DEI SUOI BOTTONI (17/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-home-elenchi.mjs [--porta=9625]
     node genesi-home-elenchi.mjs --controprova   (toglie la regola: DEVE cadere)

   PERCHÉ ESISTE. Gli elenchi «Le tue volate» e «Drone & rilievi 3D» della Home sono alti al massimo 172 px e scorrono
   al loro interno. Sotto i 560 px i bottoni di una volata vanno sotto il nome e la voce è alta 96 px (60 sopra): con
   DUE sole volate salvate la seconda restava tagliata a metà dei suoi bottoni, e sul telefono la barra di scorrimento
   non si vede — sembrava una riga rotta (lo stesso difetto già corretto il 17/09 sull'elenco dei ponti). Dal 17/12
   sotto i 560 px l'elenco è alto 250 px. Trovato guardando lo scatto della Home con dei dati dentro.
   LE DOMANDE:
     · a 390 e 320 px, con due volate salvate, nessuna voce dell'elenco è tagliata;
     · a 390 px, con tre volate, la terza mostra almeno il suo nome per intero (l'elenco si legge come uno che continua);
     · a 390 px, con quattro rilievi, nessuno è tagliato;
     · a 1024 px l'elenco resta alto 172 px (sopra i 560 non cambia niente);
     · nessun errore di pagina.
   ⚠️ La precondizione: se l'elenco non mostra le volate iniettate, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9625;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la regola dei 250 px tolta */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [[PAGINA, "@media(max-width:560px){ #hgVolate,#hgNuvole{max-height:250px} }", ""]];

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
const SEGNO = join(R, "__genesi-home-elenchi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-home-elenchi-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };
console.log(`\n════════ Genesi: gli elenchi della Home non tagliano una voce a metà${CONTROPROVA ? " · controprova" : ""} ════════`);

const errori = [];
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, stem: 2.2, sub: 0.9, perRow: 12, file: 2 };
/* apre la Home con nV volate e nN rilievi, e misura per ogni elenco: altezza, quante voci, quali tagliate dal bordo */
async function misura(w, nV, nN) {
  const pg = await b.newPage({ viewport: { width: w, height: 844 } }); pg.on("pageerror", (e) => errori.push(`${w}px: ${e.message}`));
  await pg.addInitScript(([D, nV, nN]) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify(Array.from({ length: nV }, (_, i) => ({ id: "v" + i, nome: "Volata di prova " + (i + 1), data: "2026-12-1" + i, sintesi: "24 fori", design: D }))));
    localStorage.setItem("genesiNuvole", JSON.stringify(Array.from({ length: nN }, (_, i) => ({ nome: "rilievo_" + (i + 1) + ".las", puntiMostrati: 500000, puntiTotali: 1234567, data: "2026-12-10T10:2" + i })))); }, [D, nV, nN]);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction((nV) => document.querySelectorAll("#hgVolate .hg-item").length === nV && !document.getElementById("splash"), nV, { timeout: 20000 }).catch(() => {});
  await pg.waitForTimeout(400);
  const m = await pg.evaluate(() => { const f = (id) => { const l = document.getElementById(id); if (!l) return null; const lr = l.getBoundingClientRect();
      const voci = [...l.querySelectorAll(".hg-item")];
      return { alto: Math.round(lr.height), voci: voci.length,
        tagliate: voci.map((e, i) => { const r = e.getBoundingClientRect(); return r.top < lr.bottom - 1 && r.bottom > lr.bottom + 1 ? i : -1; }).filter((i) => i >= 0),
        nomeIntero: voci.map((e) => { const n = (e.querySelector(".t b") || e).getBoundingClientRect(); return n.bottom <= lr.bottom + 0.5; }) }; };
    return { v: f("hgVolate"), n: f("hgNuvole") }; });
  await pg.close();
  return m;
}

for (const w of [390, 320]) {
  const m = await misura(w, 2, 0);
  if (!m.v || m.v.voci !== 2) { nonMisurati.push(`${w}px: l'elenco non mostra le 2 volate iniettate (${m.v && m.v.voci})`); continue; }
  dice(m.v.tagliate.length === 0, `⛔ ${w} px, due volate salvate: nessuna è tagliata dal bordo dell'elenco (alto ${m.v.alto} px)`, JSON.stringify(m.v));
}
{ const m = await misura(390, 3, 4);
  if (!m.v || m.v.voci !== 3 || !m.n || m.n.voci !== 4) nonMisurati.push(`390px: gli elenchi non mostrano 3 volate e 4 rilievi (${m.v && m.v.voci}, ${m.n && m.n.voci})`);
  else {
    dice(m.v.nomeIntero[2] === true, `⛔ 390 px, tre volate: della terza si legge almeno il nome per intero (l'elenco si legge come uno che continua)`, JSON.stringify(m.v));
    dice(m.n.tagliate.length === 0, `390 px, quattro rilievi: nessuno è tagliato`, JSON.stringify(m.n));
  } }
{ const m = await misura(1024, 3, 0);
  if (!m.v || m.v.voci !== 3) nonMisurati.push(`1024px: l'elenco non mostra le 3 volate`);
  else dice(m.v.alto === 172, `1024 px: sopra i 560 l'elenco resta alto 172 px (letto ${m.v.alto})`, JSON.stringify(m.v)); }
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 6;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato elenchi della Home di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 sulle due volate a 390 e 320, 1 sul nome della terza, 1 sui rilievi, 1 a 1024, più gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  /* devono cadere le tre mirate: le due volate a 390 e a 320, e il nome della terza */
  const buona = colpiti.size === DIFETTI.length && ko >= 3 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
