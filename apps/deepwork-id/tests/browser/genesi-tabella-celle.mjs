/* GENESI — NELLA TABELLA DEI FORI, SUL TELEFONO, UNA CELLA NON TAGLIA IL NUMERO CHE CI HAI SCRITTO.
     node genesi-tabella-celle.mjs [--porta=8998]
     node genesi-tabella-celle.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato il 28/11 da una seconda passata sulla tabella dei fori (scatto guardato a 320 px, poi misurato): la cella
   è larga 49 px a ogni larghezza da telefono e, con 6 px di margine per parte, ne restavano 35 utili. Una
   profondità con due decimali («10,25») ne chiede 38: usciva con l'ultima cifra tagliata dal bordo.
   La domanda «esce?» si fa al browser — `scrollWidth` contro `clientWidth` del campo — non contando i caratteri.

   ⚠️ LA PRECONDIZIONE: se la volata non si apre o la tabella non mostra le sue celle, il banco lo dichiara fra i
   NON MISURATI e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO E CONTATO: un numero di SEI caratteri («100,25») nella cella non ci sta nemmeno
   adesso. Il banco lo misura e lo stampa, senza giudicarlo: allargare le colonne farebbe scorrere di lato la
   tabella a 430 px, dove oggi sta tutta. Cinque caratteri coprono profondità e borraggio coi due decimali e una
   carica fino a 999,5 kg. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8998;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `  .ft-r input{padding:6px 3px}`, ``],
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
const SEGNO = join(R, "__genesi-celle-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-celle-${process.pid}`)).text();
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
/* i tre campi della riga del foro 3, ognuno col numero più lungo che ci si scrive davvero (cinque caratteri) */
const SCRITTI = [["ft-prof-2", "10,25"], ["ft-kg-2", "120,5"], ["ft-stem-2", "2,25"]];

console.log(`\n════════ Genesi: le celle della tabella dei fori sul telefono${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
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
let pronta = false;
if (!aperta) nonMisurati.push("la volata non si è aperta nel 2D coi suoi 24 fori");
else {
  await pg.evaluate(() => { const a = document.getElementById("ft-apri"); a.scrollIntoView({ block: "start" }); if (a.getAttribute("aria-expanded") !== "true") a.click(); });
  pronta = await pg.waitForFunction((ids) => ids.every((i) => { const e = document.getElementById(i); return e && e.getBoundingClientRect().width > 20; }), SCRITTI.map((x) => x[0]), { timeout: 6000 }).then(() => true).catch(() => false);
  if (!pronta) nonMisurati.push("la tabella dei fori non mostra le celle del foro 3");
}

if (pronta) {
  for (const [id, v] of SCRITTI) { const el = pg.locator("#" + id); await el.scrollIntoViewIfNeeded(); await el.fill(v); await el.blur(); await pg.waitForTimeout(300); }
  for (const w of [430, 390, 360, 320]) {
    await pg.setViewportSize({ width: w, height: 900 }); await pg.waitForTimeout(300);
    const r = await pg.evaluate((scritti) => scritti.map(([id, v]) => { const e = document.getElementById(id); if (!e) return { id, manca: true };
      e.scrollIntoView({ block: "nearest", inline: "nearest" }); const q = e.getBoundingClientRect(), cs = getComputedStyle(e);
      return { id, valore: e.value, atteso: v, esce: e.scrollWidth - e.clientWidth, utili: e.clientWidth, w: Math.round(q.width), h: Math.round(q.height), corpo: parseFloat(cs.fontSize) }; }), SCRITTI);
    if (r.some((x) => x.manca)) { nonMisurati.push(`${w} px (una cella non c'è più dopo aver scritto)`); continue; }
    dice(errori.length === 0 && r.every((x) => x.valore === x.atteso), `a ${w} px le tre celle tengono quello che ci è stato scritto (${r.map((x) => x.valore).join(" · ")}), senza errori di pagina`, JSON.stringify([errori[0], r.map((x) => x.valore)]));
    dice(r.every((x) => x.esce <= 0), `⛔ a ${w} px nessuno dei tre numeri esce dalla sua cella (utili ${r.map((x) => x.utili).join("/")} px; prima «10,25» ne chiedeva 38 su 35)`, JSON.stringify(r.map((x) => x.id + " " + x.esce)), "taglio");
    dice(r.every((x) => x.w >= 44 && x.h >= 44 && x.corpo >= 16), `a ${w} px le celle restano da almeno 44×44, col corpo a 16 px (sotto, il telefono ingrandisce la pagina al tocco)`, JSON.stringify(r.map((x) => [x.w, x.h, x.corpo])));
  }
  /* il limite, contato e non giudicato */
  await pg.setViewportSize({ width: 320, height: 900 }); await pg.waitForTimeout(250);
  const sei = pg.locator("#ft-kg-2"); await sei.scrollIntoViewIfNeeded(); await sei.fill("100,25"); await sei.blur(); await pg.waitForTimeout(300);
  const lim = await pg.evaluate(() => { const e = document.getElementById("ft-kg-2"); return e ? { valore: e.value, esce: e.scrollWidth - e.clientWidth } : null; });
  console.log(`   (dichiarato, non giudicato: «${lim ? lim.valore : "?"}», sei caratteri, ${lim && lim.esce > 0 ? "esce di " + lim.esce + " px" : "ci sta"} a 320 px)`);
}

const ATTESE = 12;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato celle della tabella dei fori di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 per larghezza × 4)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["taglio"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
