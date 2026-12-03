/* GENESI — IL TETTO DELLE 50 VOLATE: PRIMA DI FAR USCIRE UNA VOLATA DALL'ELENCO, SI DICE QUALE.
     node genesi-tetto-volate.mjs [--porta=9018]
     node genesi-tetto-volate.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato il 29/11 salvando una volata con 50 già salvate. Su un dispositivo Genesi tiene le ultime 50: la 51ª
   faceva sparire la più vecchia, la finestra diceva «Restano le ultime 50: adesso ce ne sono 50» e la conferma
   «✓ Volata salvata». «Duplica» lo faceva con un tocco solo. Il lavoro perso non veniva mai nominato.
   Adesso al tetto la finestra dice QUALE volata esce (nome e data), la conferma lo ripete, e la copia lo chiede
   prima col bottone rosso. Sotto il tetto non cambia niente.

   ⚠️ LA PRECONDIZIONE: ogni scena semina le sue volate e pretende di vederle in Home; se no lo dichiara.
   ⚠️ FUORI PERIMETRO, DICHIARATO: il tetto in sé (50) non è giudicato; nell'organizzazione il tetto non c'è e
   questo banco lavora da solo sul dispositivo. Le due esportazioni «per Sentinella» (50) e «per Campo» (20)
   hanno un tetto loro e non avvisano: sono copie di ciò che sta già nel progetto, non il lavoro originale. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9018;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [MODULO, `  return { tetto: t, escono: a.length >= t ? a.slice(0, a.length - t + 1) : [] };`, `  return { tetto: t, escono: [] };`],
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
const SEGNO = join(R, "__genesi-tetto-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tetto-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: il tetto delle 50 volate${CONTROPROVA ? " · controprova" : ""} ════════`);

const errori = [];
const scena = async (quante) => {
  const cx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "it-IT" });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript(([dd, n]) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("__seminato")) { localStorage.setItem("__seminato", "1");
    localStorage.setItem("genesiVolate", JSON.stringify(Array.from({ length: n }, (_, i) => ({ id: "v" + (i + 1), nome: "Volata numero " + (i + 1), data: "2026-0" + (1 + (i % 9)) + "-1" + (i % 9), sintesi: "24 fori", design: dd })))); } }, [D, quante]);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction((n) => !document.getElementById("splash") && document.querySelectorAll("#hgVolate .hg-item").length === n, quante, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(500);
  await pg.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = function (m) { window.__toasts.push(String(m)); return t.apply(this, arguments); }; });
  const righe = await pg.evaluate(() => document.querySelectorAll("#hgVolate .hg-item").length);
  const finestra = () => pg.evaluate(() => { const m = [...document.querySelectorAll(".modal-ov")].find((e) => getComputedStyle(e).display !== "none"); return m ? m.innerText.replace(/\s+/g, " ") : ""; });
  const premi = async (testo) => { await pg.locator(".modal-ov:visible button", { hasText: testo }).first().click(); await pg.waitForTimeout(700); };
  const stato = () => pg.evaluate(() => { const a = JSON.parse(localStorage.getItem("genesiVolate") || "[]"); return { quante: a.length, v1: a.some((v) => v.id === "v1"), ultima: a.length ? a[a.length - 1].nome : null, frasi: window.__toasts.join(" | ") }; });
  const salva = async () => { await pg.locator("#hgSalva").scrollIntoViewIfNeeded(); await pg.locator("#hgSalva").click(); await pg.waitForTimeout(600); return finestra(); };
  const duplica = async (id) => { const bt = pg.locator(`#hgVolate .hg-item[data-id="${id}"] button[data-act="dup"]`); await bt.scrollIntoViewIfNeeded(); await bt.click(); await pg.waitForTimeout(700); return finestra(); };
  return { cx, pg, righe, finestra, premi, stato, salva, duplica };
};

/* 1. sotto il tetto non cambia niente */
{ const s = await scena(49);
  if (s.righe !== 49) nonMisurati.push("la Home non mostra le 49 volate seminate (" + s.righe + ")");
  else { const f = await s.salva(); await s.premi("Salva"); const d = await s.stato();
    dice(/Restano le ultime 50: adesso ce ne sono 49\./.test(f) && !/esce dall/.test(f) && d.quante === 50 && d.v1 && d.frasi === "✓ Volata salvata", "con 49 salvate: la finestra dice «Restano le ultime 50: adesso ce ne sono 49.», la volata entra, nessuna esce, la conferma è quella di sempre", JSON.stringify([f.slice(0, 160), d]));
  } await s.cx.close(); }
/* 2. al tetto: si dice quale esce, prima e dopo */
{ const s = await scena(50);
  if (s.righe !== 50) nonMisurati.push("la Home non mostra le 50 volate seminate (" + s.righe + ")");
  else { const f = await s.salva();
    dice(/esce dall’elenco la più vecchia/.test(f) && /«Volata numero 1»/.test(f) && /salvata il 10\/01\/2026/.test(f) && /Ce ne sono già 50/.test(f),
      "⛔ con 50 salvate la finestra dice QUALE volata esce: «Volata numero 1», salvata il 10/01/2026 (prima: «Restano le ultime 50: adesso ce ne sono 50.»)", f.slice(0, 330), "dice");
    await s.premi("Annulla"); let d = await s.stato();
    dice(d.quante === 50 && d.v1 && d.frasi === "", "«Annulla»: non cambia niente — restano le 50, la più vecchia compresa", JSON.stringify(d));
    await s.salva(); await s.premi("Salva"); d = await s.stato();
    dice(d.quante === 50 && !d.v1 && /Volata salvata/.test(d.frasi) && /«Volata numero 1» è uscita dall’elenco/.test(d.frasi), "⛔ «Salva»: la volata entra, la più vecchia esce — e la conferma lo dice col suo nome (prima: solo «✓ Volata salvata»)", JSON.stringify(d), "conferma");
  } await s.cx.close(); }
/* 3. la copia al tetto lo chiede prima */
{ const s = await scena(50);
  if (s.righe !== 50) nonMisurati.push("la Home non mostra le 50 volate seminate per la copia (" + s.righe + ")");
  else { const f = await s.duplica("v30");
    dice(/Duplicare la volata\?/i.test(f) && /«Volata numero 1»/.test(f) && /esce dall’elenco la più vecchia/.test(f), "⛔ «Duplica» con 50 salvate: prima di fare chiede, e dice quale volata esce (prima: un tocco, «✓ Duplicata», e la più vecchia spariva)", f.slice(0, 300), "copia");
    if (f) await s.premi("Annulla"); let d = await s.stato();
    dice(d.quante === 50 && d.v1 && !/copia/.test(d.ultima || "") && d.frasi === "", "«Annulla» sulla copia: nessuna copia, nessuna volata persa", JSON.stringify(d), "copia");
    await s.duplica("v30"); await s.premi("Duplica lo stesso").catch(() => {}); d = await s.stato();
    dice(d.quante === 50 && !d.v1 && d.ultima === "Volata numero 30 (copia)" && /«Volata numero 1» è uscita dall’elenco/.test(d.frasi), "«Duplica lo stesso»: la copia c'è, la più vecchia è uscita e la conferma la nomina", JSON.stringify(d), "conferma");
  } await s.cx.close(); }
/* 4. la copia sotto il tetto resta un tocco solo */
{ const s = await scena(49);
  if (s.righe !== 49) nonMisurati.push("la Home non mostra le 49 volate seminate per la copia (" + s.righe + ")");
  else { const f = await s.duplica("v30"); const d = await s.stato();
    dice(f === "" && d.quante === 50 && d.v1 && d.ultima === "Volata numero 30 (copia)" && d.frasi === "✓ Duplicata", "con 49 salvate «Duplica» resta un tocco solo: nessuna domanda, la copia c'è, nessuna esce", JSON.stringify([f.slice(0, 80), d]));
  } await s.cx.close(); }
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 9;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato tetto delle volate di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (1 sotto il tetto, 3 salvando al tetto, 3 copiando al tetto, 1 copia sotto il tetto, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["dice", "conferma", "copia"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
