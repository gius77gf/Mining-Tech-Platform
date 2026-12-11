/* GENESI — CON LO SPAZIO DEL DISPOSITIVO PIENO, UN SALVATAGGIO CHE NON RIESCE LO DICE (11/12).
     node genesi-spazio-pieno.mjs [--porta=9933]
     node genesi-spazio-pieno.mjs --controprova   (la porta torna a non sollevare niente: DEVE cadere)

   PERCHÉ ESISTE. Senza organizzazione Genesi tiene volate, scatti A/B, riconciliazioni e legge di sito nello spazio
   del browser, che ha un tetto per sito (qualche megabyte). Quando è pieno il browser rifiuta la scrittura
   (`QuotaExceededError`); la porta del modulo se ne accorgeva (`_scriviJson` risponde false) e nessuno lo leggeva:
   la pagina diceva «✓ Volata salvata» e la Home restava a UNA volata — misurato riempiendo lo spazio a mano. È il
   principio del fondatore nella sua forma peggiore: una frase tranquilla dove non è successo niente.
   LE DOMANDE, con lo spazio riempito fino all'ultimo carattere:
     · «Salva» una volata: la frase dice che NON è salvata e perché, la Home non cambia;
     · «Duplica» una volata: lo stesso, e il bottone torna premibile;
     · salvare lo scatto A del confronto: lo stesso, e nessuno scatto compare;
     · LIBERATO lo spazio, «Salva» dice «✓ Volata salvata» e la Home ne conta due — se no il banco accuserebbe
       qualunque cosa, anche un salvataggio che non c'è mai;
     · nessun errore di pagina (un salvataggio che solleva senza essere preso muore in silenzio: è il difetto di prima
       nella sua altra veste).
   ⚠️ Se lo spazio non si riempie o la Home non si apre, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9933;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la porta che non solleva quando la scrittura non riesce */
const MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [MODULO, "const scrivi = (chiave, valore, sano) => { if (!_scriviJson(st, chiave, valore, sano)) throw new Error(GENESI_NON_SCRITTO); };",
    "const scrivi = (chiave, valore, sano) => { _scriviJson(st, chiave, valore, sano); };"],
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
const SEGNO = join(R, "__genesi-spaziopieno-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-spaziopieno-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: con lo spazio del dispositivo pieno, un salvataggio che non riesce lo dice${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { if (sessionStorage.getItem("seminato")) return; sessionStorage.setItem("seminato", "1");
  localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"]') && !document.getElementById("splash") && window.__genesi && window.__genesi.GDB, null, { timeout: 20000 }).catch(() => {});
const pronta = await pg.evaluate(() => !!document.querySelector('.hg-item[data-id="v1"]') && !!(window.__genesi && window.__genesi.GDB));
const riempi = () => pg.evaluate(() => { let n = 0; for (const L of [100000, 10000, 1000, 100, 10, 1]) { const p = "x".repeat(L); try { for (;; n++) localStorage.setItem("zavorra" + n, p); } catch (e) {} } return n; });
const libera = () => pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith("zavorra")) localStorage.removeItem(k); });
const quante = () => pg.evaluate(async () => (await window.__genesi.GDB.volate()).length);
const azzeraToast = () => pg.evaluate(() => { const t = document.getElementById("toast"); t.textContent = ""; t.className = "toast"; });
const leggiToast = () => pg.evaluate(() => { const t = document.getElementById("toast"); return { testo: t.textContent, err: t.classList.contains("err") }; });
const NON = /il browser non ha lasciato scrivere su questo dispositivo.*spazio di Genesi è pieno.*non è stato salvato niente/;
if (!pronta) nonMisurati.push("la Home con la volata seminata non si è aperta");
else {
  const zavorre = await riempi();
  const pieno = await pg.evaluate(() => { try { localStorage.setItem("provaPieno", "x"); localStorage.removeItem("provaPieno"); return false; } catch (e) { return true; } });
  if (!pieno) nonMisurati.push(`lo spazio non si è riempito (${zavorre} zavorre)`);
  else {
    console.log(`  (spazio riempito con ${zavorre} zavorre: anche un carattere in più viene rifiutato)`);
    /* 1 · Salva */
    await azzeraToast();
    await pg.click("#hgSalva"); await pg.waitForTimeout(300);
    await pg.fill("#modal-campo", "Volata col disco pieno"); await pg.click("#modal-foot .mbtn.primary"); await pg.waitForTimeout(800);
    let t = await leggiToast(), n = await quante();
    dice(/^Volata NON salvata: /.test(t.testo) && NON.test(t.testo) && t.err && n === 1,
      `⛔ «Salva» con lo spazio pieno: dice «Volata NON salvata» con la causa, e la Home resta a 1 volata`, `${t.testo} · err=${t.err} · volate ${n}`);
    /* 2 · Duplica */
    await azzeraToast();
    await pg.evaluate(() => { const d = document.querySelector('.hg-item[data-id="v1"] [data-act="dup"]'); if (d) d.click(); });
    await pg.waitForTimeout(400);
    await pg.evaluate(() => { const m = document.querySelector("#modal-foot .mbtn.primary"); if (m && m.offsetParent) m.click(); });
    await pg.waitForTimeout(800);
    t = await leggiToast(); n = await quante();
    const dupLibero = await pg.evaluate(() => { const d = document.querySelector('.hg-item[data-id="v1"] [data-act="dup"]'); return !!d && !d.disabled; });
    dice(/^Copia NON salvata: /.test(t.testo) && NON.test(t.testo) && n === 1 && dupLibero,
      `⛔ «Duplica» con lo spazio pieno: dice «Copia NON salvata», la Home resta a 1, e il bottone si può ripremere`, `${t.testo} · volate ${n} · bottone libero ${dupLibero}`);
    /* 3 · lo scatto A del confronto (dalla volata aperta) */
    await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
    await pg.waitForTimeout(2000);
    await azzeraToast();
    await pg.evaluate(() => { const x = document.getElementById("cmpSaveA"); if (x) x.click(); });
    await pg.waitForTimeout(600);
    t = await leggiToast();
    const scatti = await pg.evaluate(async () => (await window.__genesi.GDB.confronti()).length);
    dice(/^Scatto A NON salvato: /.test(t.testo) && NON.test(t.testo) && scatti === 0,
      `⛔ lo scatto A del confronto con lo spazio pieno: dice «Scatto A NON salvato», e nessuno scatto compare`, `${t.testo} · scatti ${scatti}`);
    /* 4 · liberato lo spazio, si salva davvero */
    await libera();
    await pg.evaluate(() => { const h = document.getElementById("nav-home") || document.querySelector('[data-scr="home"]'); if (h) h.click(); });
    await pg.waitForTimeout(800);
    await azzeraToast();
    await pg.evaluate(() => document.getElementById("hgSalva").click()); await pg.waitForTimeout(300);
    await pg.fill("#modal-campo", "Volata con lo spazio libero"); await pg.click("#modal-foot .mbtn.primary"); await pg.waitForTimeout(800);
    t = await leggiToast(); n = await quante();
    dice(/^✓ Volata salvata/.test(t.testo) && n === 2,
      `liberato lo spazio, «Salva» dice «✓ Volata salvata» e la Home ne conta 2 (il banco sa vedere anche il salvataggio che riesce)`, `${t.testo} · volate ${n}`);
  }
}
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 5;
console.log(`\nRisultato spazio pieno di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 3;
  console.log(buona ? "CONTROPROVA: la porta che non solleva fa cadere le tre righe dello spazio pieno ✔" : `✗ CONTROPROVA FALLITA: attesi 3 KO, trovati ${ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
