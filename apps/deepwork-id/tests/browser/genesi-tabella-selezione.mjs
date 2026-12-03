/* GENESI — LA TABELLA DEI FORI E LA PIANTA DICONO LA STESSA SELEZIONE, NEI DUE VERSI.
     node genesi-tabella-selezione.mjs [--porta=8979]
     node genesi-tabella-selezione.mjs --controprova   (rimette i due difetti: DEVE cadere dove dichiara)

   Nato il 03/12 da una ricerca sui programmi di progettazione delle volate (research_notes/Tabella dei fori nei
   concorrenti): quelli di riferimento legano la selezione tabella↔pianta in tutt'e due i versi. Da noi i fori scelti
   con Maiusc+clic sulla pianta (anello azzurro tratteggiato, scheda «N fori selezionati») NON comparivano nella
   tabella, e dalla tabella non si poteva sceglierli. Il banco preme davvero: Maiusc+clic col mouse sulla pianta, e
   Maiusc+clic sul numero della riga.

   ⚠️ LA PRECONDIZIONE: se la volata non si apre o la tabella non mostra le righe, il banco lo dichiara fra i
   NON MISURATI e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8997;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  // 1 · la pianta sceglie e la tabella non lo sa (com'era prima del 03/12)
  [PAGINA, `  tabellaForiDaRifare();   // e la tabella segna gli stessi fori`, `  //`],
  // 2 · dalla tabella Maiusc+clic apre la scheda del foro invece di sceglierlo
  [PAGINA, `      if(e.shiftKey){ if(D2.tool!=='fori') setTool('fori');`, `      if(false){`],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    const perQui = DIFETTI.filter(([file]) => p.endsWith(file));
    if (perQui.length) {
      let t = corpo.toString("utf8");
      for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
      corpo = Buffer.from(t, "utf8");
    }
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-tabsel-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tabsel-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }



const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: tabella dei fori e pianta, la stessa selezione${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(900);
await pg.evaluate(() => {
  const l = document.getElementById("loginBtn"); if (l) l.click();
  const c = document.getElementById("consensoOk");
  if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
});
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && window.__genesi && window.__genesi.D2.holes.length === 24 && document.getElementById("ft-apri"), null, { timeout: 12000 }).then(() => true).catch(() => false);
/* lo splash d'avvio (#splash) resta sopra la tela per qualche secondo: un clic sulla pianta prima che sparisca
   cade sul suo SVG, non sul foro (misurato: elementFromPoint → svg.sp-g) */
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 25000 }).catch(() => {});
let pronta = false;
if (!aperta) nonMisurati.push("la volata non si è aperta nel 2D coi suoi 24 fori");
else {
  await pg.evaluate(() => { const a = document.getElementById("ft-apri"); if (a.getAttribute("aria-expanded") !== "true") a.click(); });
  pronta = await pg.waitForFunction(() => document.querySelectorAll("#ft-corpo .ft-r").length === 24, null, { timeout: 6000 }).then(() => true).catch(() => false);
  if (!pronta) nonMisurati.push("la tabella dei fori non mostra le sue 24 righe");
}

/* il mouse vero sulla pianta, coordinate assolute (la stessa difesa di genesi-selezione-multipla) */
async function clicPianta(i) {
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate((i) => { const D2 = window.__genesi.D2, m = D2._m, c = document.getElementById("d2-canvas"), h = D2.holes[i];
    return { x: (m.startX + h.mx * m.scale) / c.width, y: (m.faceY + h.my * m.scale) / c.height }; }, i);
  await pg.locator("#d2-canvas").scrollIntoViewIfNeeded();
  const box2 = await pg.locator("#d2-canvas").boundingBox();
  await pg.keyboard.down("Shift"); await pg.mouse.move(box2.x + rel.x * box2.width, box2.y + rel.y * box2.height);
  await pg.mouse.down(); await pg.mouse.up(); await pg.keyboard.up("Shift");
  await pg.waitForTimeout(250);
}
async function clicNumero(i) {
  const el = pg.locator(`#ft-corpo button[data-sel="${i}"]`); await el.scrollIntoViewIfNeeded();
  await el.click({ modifiers: ["Shift"] }); await pg.waitForTimeout(250);
}
const stato = () => pg.evaluate(() => { const D2 = window.__genesi.D2;
  const scelti = D2.selMulti.map((id) => D2.holes.findIndex((h) => h.id === id)).filter((i) => i >= 0).sort((a, b) => a - b);
  const righe = [...document.querySelectorAll("#ft-corpo .ft-r.multi")].map((r) => +r.dataset.i).sort((a, b) => a - b);
  const insp = (document.getElementById("d2-insp") || {}).innerText || "";
  return { scelti, righe, conto: (document.getElementById("ft-n") || {}).textContent || "", insp: insp.slice(0, 60), sel: D2.sel }; });
const uguali = (a, b) => a.length === b.length && a.every((x, k) => x === b[k]);

if (pronta) {
  // 1 · dalla pianta alla tabella
  await clicPianta(3); await clicPianta(7);
  let s = await stato();
  dice(uguali(s.scelti, [3, 7]), `Maiusc+clic sulla pianta su due fori: la pianta li ha scelti (${s.scelti.join(", ")})`, JSON.stringify(s));
  dice(uguali(s.righe, s.scelti) && s.righe.length === 2, `⛔ la tabella segna le STESSE righe col bordo azzurro (${s.righe.join(", ") || "nessuna"})`, JSON.stringify(s), "pianta→tabella");
  dice(/2 scelti/.test(s.conto), `il conto accanto al titolo dice «2 scelti» («${s.conto}»)`, s.conto, "pianta→tabella");
  // 2 · dalla tabella alla pianta: un terzo foro, poi via il primo
  await clicNumero(11);
  s = await stato();
  dice(uguali(s.scelti, [3, 7, 11]) && uguali(s.righe, [3, 7, 11]), `⛔ Maiusc+clic sul numero della riga 12 la aggiunge ai fori scelti, anche per la pianta (${s.scelti.join(", ")})`, JSON.stringify(s), "tabella→pianta");
  dice(/3 fori selezionati/.test(s.insp), `la scheda sopra la tela diventa quella dei 3 fori scelti («${s.insp.split("\n")[0]}»)`, s.insp, "tabella→pianta");
  await clicNumero(3);
  s = await stato();
  dice(uguali(s.scelti, [7, 11]) && uguali(s.righe, [7, 11]), `un secondo Maiusc+clic sulla stessa riga la toglie, dai due lati (${s.scelti.join(", ")})`, JSON.stringify(s), "tabella→pianta");
  // 3 · un clic semplice sul numero torna al foro singolo e svuota la scelta
  const el = pg.locator('#ft-corpo button[data-sel="5"]'); await el.scrollIntoViewIfNeeded(); await el.click(); await pg.waitForTimeout(250);
  s = await stato();
  dice(s.scelti.length === 0 && s.righe.length === 0 && s.sel === 5, `un clic semplice sul numero apre il foro 6 e svuota la scelta, in tabella compresa (sel ${s.sel}, righe azzurre ${s.righe.length})`, JSON.stringify(s));
  dice(errori.length === 0, `nessun errore di pagina`, errori[0]);
}

const ATTESE = 8;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato selezione tabella↔pianta di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["pianta→tabella", "tabella→pianta"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
