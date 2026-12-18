/* GENESI — IL REPORT STAMPATO NON LASCIA UN TITOLO DA SOLO IN FONDO AL FOGLIO (06/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-foglio-pagine.mjs [--porta=9778]
     node genesi-foglio-pagine.mjs --controprova   (rimette il difetto: DEVE cadere)

   PERCHÉ ESISTE. Gli altri banchi del foglio (`genesi-foglio-in-cava`, `genesi-foglio-pianta`) lo leggono come
   TESTO e ne misurano la LARGHEZZA; nessuno l'aveva mai stampato davvero su pagine A4. Il 06/12, stampato il report
   della volata dimostrativa, la pagina 1 finiva con il titolo «PREVISIONI (PREVISTO — NON MISURA)» e la sua tabella
   — pezzatura, PPV, airblast, gittata, sgombero — cominciava in cima alla pagina 2. Su carta un titolo orfano si
   legge come una sezione vuota, e quella è proprio la sezione delle distanze di sicurezza.

   COME SI MISURA, senza affidarsi al caso. Dove cade un salto pagina dipende da quanto è lungo quello che sta sopra:
   un controllo su UN foglio passerebbe o cadrebbe per fortuna. Quindi il foglio vero (premendo «Report volata» nella
   pagina) si stampa più volte, ogni volta con uno spessore vuoto diverso sotto l'intestazione (da 0 a quasi una
   pagina intera, a passi di 40 px): così ogni titolo passa per ogni punto della pagina, compreso il fondo. Per ogni
   stampa si legge il PDF pagina per pagina (`pdftotext`) e si guarda l'ultima riga scritta di ogni pagina che non sia
   l'ultima: non deve essere un titolo di sezione, la riga che introduce la tabella dei fori, o la prima riga del
   blocco delle firme (che resta intero).
   ⚠️ Lo spessore vuoto è del BANCO, messo in una copia del foglio: il prodotto non lo vede.
   ⚠️ Se `pdftotext` non c'è, o il foglio non esce, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync, rmSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9778;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — il foglio torna a non dire niente sui salti pagina */
const MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [MODULO, "h2,.fpi{break-after:avoid;page-break-after:avoid}tr,svg,.avv,.firma,.foot{break-inside:avoid;page-break-inside:avoid}", ""],
  /* 17/12: l'avvertenza in fondo torna libera di andare da sola sull'ultimo foglio */
  [MODULO, ".foot{break-before:avoid;page-break-before:avoid}", ""],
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

/* ⚠️ LE RIGHE DI QUESTO BANCO NON DICONO «salto» NÉ «0 su N»: `leggi-giro` le legge come «non ho guardato» (misurato
   al primo giro: tre righe verdi finite fra i soggetti non guardati). Si scrive «cambio di pagina» e «sbagliati: 0». */
/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-foglio-pagine-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-foglio-pagine-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); } };

console.log(`\n════════ Genesi: il report stampato non lascia un titolo da solo in fondo al foglio${CONTROPROVA ? " · controprova" : ""} ════════`);

let haPdftotext = true;
try { execFileSync("pdftotext", ["-v"], { stdio: "ignore" }); } catch (e) { haPdftotext = false; }

/* due file da dodici: il foglio ha tutte le sezioni (pianta, geometria, carica, cariche nel tempo, roccia,
   previsioni, stima economica, tabella dei fori, firme) e va su più di una pagina */
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const pg = await b.newPage({ viewport: { width: 1280, height: 860 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForTimeout(2500);
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForTimeout(2500);
await pg.evaluate(() => {
  window.__doc = null;
  window.open = () => ({ document: { write: (h) => { window.__doc = (window.__doc || "") + h; }, close() {} }, focus() {}, print() {} });
  const r = document.getElementById("btn-report"); if (r) r.click();
});
await pg.waitForTimeout(800);
const html = await pg.evaluate(() => String(window.__doc || ""));

if (!haPdftotext) nonMisurati.push("`pdftotext` non c'è in questo contenitore: le pagine stampate non si possono leggere");
else if (!html || !/<h2>/.test(html) || !/24 fori/.test(html)) nonMisurati.push("premendo «Report volata» non è uscito il foglio della volata da 24 fori");
else {
  const dir = mkdtempSync(join(tmpdir(), "genesi-pagine-"));
  const p2 = await b.newPage();
  /* che cosa non deve chiudere una pagina: i titoli di sezione, la riga che introduce la tabella dei fori, la prima
     riga delle firme. Si leggono dal foglio stesso (il maiuscolo è del CSS: sulla carta è maiuscolo) */
  await p2.setContent(html, { waitUntil: "load" });
  const vietate = await p2.evaluate(() => [
    ...[...document.querySelectorAll("h2")].map((h) => ({ cosa: "titolo", testo: h.innerText })),
    ...[...document.querySelectorAll(".fpi")].map((p) => ({ cosa: "riga che introduce una tabella", testo: p.innerText.split("\n")[0] })),
    ...[...document.querySelectorAll(".firma > div")].slice(0, 1).map((d) => ({ cosa: "prima riga delle firme", testo: d.innerText })),
  ]);
  const norma = (s) => s.toUpperCase().replace(/\s+/g, " ").trim();
  const PASSO = 40, FINO = 1040;
  let stampe = 0, saltiGuardati = 0, piuPagine = 0;
  const orfani = [], sola = [];
  /* 17/12 — e l'ultimo foglio non porta la sola avvertenza: un foglio con quattro righe si stacca e si perde */
  const avvertenza = norma(await p2.evaluate(() => { const f = document.querySelector(".foot"); return f ? f.innerText.split("\n")[0].slice(0, 40) : ""; }));
  /* 17/12 — DUE GEOMETRIE DI FOGLIO, non una. Lo spessore sotto l'intestazione non sposta tutto: ogni blocco che non
     si spezza (un disegno, una riga della tabella) ricomincia in cima alla pagina e «assorbe» lo spessore, quindi il
     fondo dell'ultima pagina si muove poco. Misurato: l'avvertenza da sola sull'ultimo foglio non compariva MAI coi
     margini da 10 mm, nemmeno a passi di 8 px (131 stampe), e compariva al primo colpo coi margini a zero (che è
     anche la scelta «Nessuno» della finestra di stampa). */
  for (const margine of ["10mm", "0mm"]) for (let spessore = 0; spessore <= FINO; spessore += PASSO) {
    const copia = html.replace(/(<div class="sub">[\s\S]*?<\/div>)/, `$1<div style="height:${spessore}px"></div>`);
    await p2.setContent(copia, { waitUntil: "load" });
    const pdf = join(dir, `m${margine}-s${spessore}.pdf`);
    await p2.pdf({ path: pdf, format: "A4", printBackground: true, margin: { top: margine, bottom: margine, left: margine, right: margine } });
    stampe++;
    const info = execFileSync("pdfinfo", [pdf]).toString();
    const pagine = Number((info.match(/Pages:\s+(\d+)/) || [])[1] || 0);
    if (pagine > 1) piuPagine++;
    for (let n = 1; n < pagine; n++) {
      const righe = execFileSync("pdftotext", ["-layout", "-f", String(n), "-l", String(n), pdf, "-"]).toString()
        .split("\n").map((r) => r.trim()).filter(Boolean);
      const ultima = norma(righe[righe.length - 1] || "");
      saltiGuardati++;
      const v = vietate.find((x) => { const t = norma(x.testo); return t && (ultima === t || ultima.startsWith(t.slice(0, 40))); });
      if (v) orfani.push(`margini ${margine}, spessore ${spessore} px, fine della pagina ${n}: ${v.cosa} «${v.testo.slice(0, 50)}»`);
    }
    if (pagine > 1 && avvertenza) {
      const prima = norma((execFileSync("pdftotext", ["-layout", "-f", String(pagine), "-l", String(pagine), pdf, "-"]).toString()
        .split("\n").map((r) => r.trim()).filter(Boolean)[0]) || "");
      if (prima.startsWith(avvertenza.slice(0, 30))) sola.push(`margini ${margine}, spessore ${spessore} px: la pagina ${pagine} comincia con l'avvertenza`);
    }
  }
  await p2.close();
  rmSync(dir, { recursive: true, force: true });
  console.log(`     ${stampe} stampe A4 (margini 10 e 0 mm, spessore 0–${FINO} px a passi di ${PASSO}), ${saltiGuardati} salti pagina guardati, ${vietate.length} righe che non devono chiudere una pagina`);
  dice(vietate.filter((x) => x.cosa === "titolo").length >= 8, `il foglio ha le sue sezioni (${vietate.filter((x) => x.cosa === "titolo").length} titoli)`, JSON.stringify(vietate));
  dice(piuPagine === stampe && saltiGuardati >= stampe, `ogni stampa va su più di una pagina, quindi c'è un cambio di pagina da guardare (${piuPagine} stampe di ${stampe})`);
  dice(orfani.length === 0, `⛔ nessuna pagina finisce con un titolo, con la riga che introduce la tabella dei fori o a metà delle firme (sbagliati: ${orfani.length}; cambi di pagina guardati: ${saltiGuardati})`, orfani.slice(0, 4).join(" · "));
  dice(avvertenza.length > 20 && sola.length === 0, `⛔ l'ultimo foglio non porta la sola avvertenza in fondo (sbagliati: ${sola.length}; stampe guardate: ${stampe})`, sola.join(" · ") || "avvertenza non trovata nel foglio");
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 5;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato pagine del report di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (le sezioni, la pagina cambia, nessun orfano, l'avvertenza mai sola, gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
