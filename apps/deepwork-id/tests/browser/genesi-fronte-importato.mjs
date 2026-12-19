/* GENESI — IL FRONTE 3D IMPORTATO DA UN FILE SCRITTO DA UN ALTRO (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-fronte-importato.mjs [--porta=9772]
     node genesi-fronte-importato.mjs --controprova   (rimette i due difetti: DEVE cadere)

   PERCHÉ ESISTE. Il bottone «Fronte 3D» (`#meshIn`) era provato solo con file rovinati: nessun banco caricava mai un
   fronte valido. Il 05/12, con una parete scritta da trimesh (`../campioni/mesh-da-trimesh`, metodo del 26/11),
   sono usciti due difetti:
     · la parete in GLB si disegnava NERA: né l'OBJ (nessuna riga `vn`) né il GLB (solo POSITION) portano le
       normali; per l'OBJ le calcola il lettore di three.js, per il GLB nessuno, e senza normali il materiale non
       riceve luce. Ora `applyRockMaterial` le calcola quando mancano (la controprova cade sul GLB, non sull'OBJ);
     · con una volata del Progetto 2D aperta, la frase diceva «12 fori sulla geometria vera» mentre la simulazione
       ne usava 24 (quelli del progetto, che dal fronte prendono solo altezza e cresta).
   LE DOMANDE, per l'OBJ e per il GLB: i fori della simulazione e la frase dicono lo stesso numero; le quote della
   cresta che Genesi ricava sono quelle del generatore (entro 15 cm); nessuna mesh importata resta senza normali.
   E con `fronte-zalto.obj` (la stessa parete con Z in alto) la frase deve dire che le quote sono portate al limite.
   La verità la scrive il generatore (`verita.json`), non Genesi.
   ⚠️ La precondizione: se la pagina non arriva al 3D o il file non si carica, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9772;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `if(o.geometry && o.geometry.attributes && o.geometry.attributes.position && !o.geometry.attributes.normal) o.geometry.computeVertexNormals();`, ``],
  [PAGINA, `const _nProg = Array.isArray(P.holes) ? P.holes.length : 0;`, `const _nProg = 0;`],
  [PAGINA, `    if(_forzate>0){ toast(`, `    if(false){ toast(`],
  /* 19/12 — la nota sul passo del file tolta: il GLB coi vertici in UTM torna «✓ importato» e basta */
  [PAGINA, `    + (_passoTxt ? ' — ⚠️ '+_passoTxt : '');`, `    + '';`],
  /* 19/12 mattina — il modello coricato in UTM non si riconosce più: torna «2 quote su 12» */
  [PAGINA, `    const _coricato = Math.abs(_yVera) > 10000;`, `    const _coricato = false;`],
  /* 19/12 — il modello in millimetri torna a passare per un fronte da 42 km */
  [PAGINA, "{ const _mis=misuraDaControllare(W); if(_mis){", "{ const _mis=null; if(_mis){"],
];
const CAMPIONI = join(R, "apps/deepwork-id/tests/campioni/mesh-da-trimesh");
const V = JSON.parse(readFileSync(join(CAMPIONI, "verita.json"), "utf8"));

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
const SEGNO = join(R, "__genesi-fronte-importato-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-fronte-importato-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il fronte 3D importato da un file scritto da un altro${CONTROPROVA ? " · controprova" : ""} ════════`);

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
await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(1500);

if (!(await pg.evaluate(() => document.body.className.includes("scr-sim") && !!document.getElementById("meshIn")))) nonMisurati.push("la pagina non è arrivata al 3D, o il «Fronte 3D» non c'è");
else for (const f of ["fronte.obj", "fronte.glb"]) {
  await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
  await pg.setInputFiles("#meshIn", join(CAMPIONI, f));
  /* ⏱️ 07/12 — SI ASPETTA LA FRASE, NON LA BANDIERA. `fronteImportato` è già vera dal primo file, quindi per il
     secondo l'attesa finiva subito e restavano 1,5 s per la frase: nel giro completo, a macchina carica, il GLB è
     stato dichiarato «non caricato» con la mesh già dentro (`imp` pieno, frase vuota). La frase è stata svuotata qui
     sopra, quindi tornare a leggerla vuol dire che QUESTO file ha finito. */
  /* e la frase si PRENDE nel momento in cui compare: riletta dopo, a volte il toast se n'era già andato */
  const vista = await pg.waitForFunction(() => { const t = [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | ");
    return /Fronte 3D reale importato/.test(t) ? t : false; }, null, { timeout: 15000 }).then((h) => h.jsonValue()).catch(() => "");
  await pg.waitForTimeout(300);
  const r0 = await pg.evaluate(() => ({ imp: window.__genesi.fronteImportato, sim: window.__genesi.SIM ? window.__genesi.SIM.fori.length : null,
    H: (window.__genesi.P.foriH || []).slice(), frase: [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | ") }));
  const r = { ...r0, frase: vista || r0.frase };
  if (!r.imp || !/Fronte 3D reale importato/.test(r.frase)) { nonMisurati.push(`${f}: il fronte non si è caricato (${JSON.stringify({ frase: r.frase, imp: r.imp, sim: r.sim }).slice(0, 300)})`); continue; }
  const nFrase = +((r.frase.match(/(\d+) for[io]/) || [])[1]);
  dice(nFrase === r.sim, `⛔ ${f}: la frase dice ${nFrase} fori e la simulazione ne usa ${r.sim} (letto «${r.frase.slice(0, 110)}»)`, r.frase);
  const scarti = V.creste_m.map((h, k) => Math.abs((r.H[k] ?? NaN) - h));
  const peggio = Math.max(...scarti);
  dice(r.H.length === V.fori_attesi && peggio <= 0.15, `${f}: le ${V.fori_attesi} quote di cresta ricavate sono quelle del generatore (scarto massimo ${peggio.toFixed(3)} m, tollerati 0,15)`, JSON.stringify(r.H));
  dice(r.imp.mesh > 0 && r.imp.senzaNormali === 0, `⛔ ${f}: nessuna mesh importata resta senza normali (${r.imp.mesh} mesh, ${r.imp.senzaNormali} senza) — senza, la parete si disegna nera`, JSON.stringify(r.imp));
}
/* 05/12 — la stessa parete con Z in alto: l'OBJ non impone l'asse, quindi Genesi la legge coricata e porta le quote
   al limite. Finché la decisione 86 non dice come leggere l'asse, la frase deve almeno dirlo, invece di «importato». */
if (!nonMisurati.length) {
  await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
  await pg.setInputFiles("#meshIn", join(CAMPIONI, "fronte-zalto.obj"));
  await pg.waitForTimeout(2500);
  const fz = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  dice(/^⚠ Fronte 3D importato, ma tutte le 12 quote d'altezza sono fuori da 5–20 m/.test(fz) && /Z in alto/.test(fz) && !/✓/.test(fz),
    `⛔ fronte-zalto.obj (Z in alto): la frase dice che le quote sono portate al limite e nomina l'asse, invece di «importato» (letto «${fz.slice(0, 130)}»)`, fz);
}
/* ⛔ 19/12 — IL PASSO DEL FILE. La stessa parete in coordinate UTM: coi vertici già in UTM (32 bit, mezzo metro sul nord)
   il fronte si importa — le quote stanno sull'asse fine — ma la frase deve dirlo, col tono d'avviso; con lo spostamento
   nel nodo (doppia precisione) niente da dire. Prima: «✓ importato» a tutt'e due. */
if (!nonMisurati.length) {
  const importa = async (f) => {
    await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
    await pg.setInputFiles("#meshIn", join(CAMPIONI, f));
    return pg.waitForFunction(() => { const t = document.getElementById("toast"); return t && /Fronte 3D/.test(t.textContent) ? { frase: t.textContent.trim(), cl: t.className } : false; },
      null, { timeout: 15000 }).then((h) => h.jsonValue()).catch(() => null); };
  const vert = await importa("utm-nei-vertici.glb"), nodo = await importa("utm-nel-nodo.glb");
  if (!vert || !nodo) nonMisurati.push("i due GLB in UTM: nessuna frase d'importazione letta");
  else {
    dice(/^⚠ Fronte 3D reale importato/.test(vert.frase) && /⚠️ il file distingue solo passi di 0,5 m \(asse Z del file\)/.test(vert.frase) && /\bwarn\b/.test(vert.cl),
      `⛔ GLB coi vertici in UTM come fronte: importato, ma la frase comincia con «⚠», dice il passo di 0,5 m e ha il tono d'avviso (letto «${vert.frase.slice(0, 160)}», classe «${vert.cl}»)`, JSON.stringify(vert));
    dice(/^✓ Fronte 3D reale importato/.test(nodo.frase) && !/passi di/.test(nodo.frase) && !/\bwarn\b/.test(nodo.cl),
      "GLB in UTM con lo spostamento nel nodo: importato, e niente da dire sul passo", JSON.stringify(nodo));
  }
  /* ⛔ 19/12 mattina — l'OBJ di Open3D in UTM con Z in alto: la Y è il nord. Dieci quote su dodici cadevano DENTRO i
     5–20 m (la profondità della parete letta come altezza) e la frase ne dichiarava solo 2 «portate al limite». */
  const cor = await importa("../mesh-da-open3d/utm.obj");
  if (!cor) nonMisurati.push("utm.obj di Open3D: nessuna frase d'importazione letta");
  else dice(/^⚠ Fronte 3D importato coricato: la sua Y vale circa 5\.012\.\d{3} m, che non è una quota ma una coordinata in pianta — il modello ha Z in alto\. Nessuna delle 12 quote d'altezza è misurata: esportalo con Y in alto/.test(cor.frase)
      && !/portate al limite/.test(cor.frase) && /\bwarn\b/.test(cor.cl),
    `⛔ utm.obj di Open3D (UTM, Z in alto): la frase dice che è coricato e che NESSUNA delle 12 quote è misurata — non «2 su 12» (letto «${cor.frase.slice(0, 170)}»)`, JSON.stringify(cor));
  /* (19/12) la stessa parete in MILLIMETRI, scritta da trimesh: larga 42.000 «metri». Prima la frase dava la colpa all'asse. */
  await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
  await pg.setInputFiles("#meshIn", join(CAMPIONI, "fronte-mm.obj"));
  const mm = await pg.waitForFunction(() => { const t = document.getElementById("toast"); return t && /Lettura mesh|Fronte 3D/.test(t.textContent) ? { frase: t.textContent.trim(), cl: t.className } : false; },
    null, { timeout: 15000 }).then((h) => h.jsonValue()).catch(() => null);
  if (!mm) nonMisurati.push("fronte-mm.obj: nessuna frase letta");
  else dice(/^Lettura mesh fallita: il modello è lungo 42\.000 unità, e nessun rilievo di cava arriva a 10 km: se il file è in millimetri sono 42 m/.test(mm.frase) && !/Z in alto/.test(mm.frase) && /\berr\b/.test(mm.cl),
    `⛔ fronte-mm.obj (millimetri): rifiutato dicendo l'unità, non l'asse (letto «${mm.frase.slice(0, 160)}», classe «${mm.cl}»)`, JSON.stringify(mm));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 12;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato fronte 3D importato di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 per file × 2, 1 sul modello con Z in alto, 2 sul passo dei GLB in UTM, 1 sull'OBJ in UTM coricato, 1 sul modello in millimetri, più gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
