/* GENESI — CON LO SPAZIO DEL DISPOSITIVO PIENO, UN SALVATAGGIO CHE NON RIESCE LO DICE (11/12).
     node genesi-spazio-pieno.mjs [--porta=9933]
     node genesi-spazio-pieno.mjs --controprova   (la porta non solleva, il visore tace, lo spazio si legge nudo: DEVE cadere)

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
     · ⏱️ il VISORE NUVOLA (`nuvola-poc.html`), che scrive da sé lo storico dei rilievi della Home: con lo spazio pieno il
       riepilogo dice «non entra nell'elenco dei rilievi» con la ragione; liberato lo spazio non lo dice e il rilievo
       entra davvero (prima: `catch` vuoto, il rilievo si apriva e dalla Home mancava senza una parola);
     · ⏱️ lo spazio BLOCCATO (leggerlo solleva, come Safari con «Blocca tutti i cookie»): prima Genesi restava sullo
       schermo d'avvio con l'errore non preso. Adesso parte, chiede il consenso e lo lascia chiudere, dice subito che
       non può salvare sul dispositivo, e «✓ Volata salvata» aggiunge «solo finché questa pagina resta aperta»;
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
const VISORE = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [MODULO, "const _stVero = o.storage || storageDelBrowser();", "const _stVero = o.storage || (typeof globalThis !== \"undefined\" && globalThis.localStorage);"],
  [VISORE, "}catch(e){ _storicoNo=(e&&e.name)||'errore'; }", "}catch(e){}"],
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
const NON = /spazio pieno su questo dispositivo: non è stato salvato niente\. Elimina dalla Home/;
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

/* 5 · il visore nuvola, che scrive lo storico da sé */
{
  const pv = await b.newPage({ viewport: { width: 1366, height: 860 } });
  const errV = []; pv.on("pageerror", (e) => errV.push(e.message));
  await pv.route("https://www.gstatic.com/**", (r) => r.abort());
  await pv.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`);
  await pv.waitForSelector("#file", { state: "attached", timeout: 15000 }).catch(() => {});
  await pv.waitForTimeout(800);
  const FILE = join(R, "apps/deepwork-id/tests/campioni/mesh-da-trimesh/fronte.glb");
  const carica = async () => {
    /* il campo si svuota: rimettere lo STESSO file in un campo che lo ha già non manda `change`, e il banco
       misurerebbe il riepilogo di prima */
    await pv.evaluate(() => { document.getElementById("info").textContent = ""; document.getElementById("file").value = ""; });
    await pv.setInputFiles("#file", FILE);
    await pv.waitForFunction(() => /Triangoli/.test((document.getElementById("info") || {}).innerText || ""), null, { timeout: 15000 }).catch(() => {});
    await pv.waitForTimeout(400);
    return pv.evaluate(() => ({ info: document.getElementById("info").innerText.replace(/\s+/g, " "),
      rilievi: (() => { try { return JSON.parse(localStorage.getItem("genesiNuvole") || "[]").length; } catch (e) { return -1; } })() }));
  };
  const zav = await pv.evaluate(() => { let n = 0; for (const L of [100000, 10000, 1000, 100, 10, 1]) { const p = "x".repeat(L); try { for (;; n++) localStorage.setItem("zavorra" + n, p); } catch (e) {} } return n; });
  const v1 = await carica();
  if (!/Triangoli/.test(v1.info)) nonMisurati.push("il visore non ha aperto il rilievo di prova");
  else {
    dice(/Home non entra nell’elenco dei rilievi: il browser non ha lasciato scrivere, di solito perché lo spazio di Genesi è pieno/.test(v1.info) && v1.rilievi === 0,
      `⛔ il visore con lo spazio pieno (${zav} zavorre): il riepilogo dice che il rilievo NON entra nell'elenco della Home, e perché`, v1.info);
    await pv.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith("zavorra")) localStorage.removeItem(k); });
    const v2 = await carica();
    dice(!/non entra nell’elenco/.test(v2.info) && v2.rilievi === 1,
      `liberato lo spazio, il riepilogo non lo dice più e il rilievo entra nell'elenco (1)`, `${v2.info} · rilievi ${v2.rilievi}`);
  }
  if (errV.length) dice(false, `nessun errore di pagina nel visore`, errV.join(" · "));
}
/* 6 · lo spazio del browser BLOCCATO: leggerlo solleva */
{
  const pb = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errB = []; pb.on("pageerror", (e) => errB.push(e.message));
  await pb.addInitScript(() => { Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new DOMException("accesso bloccato", "SecurityError"); } }); });
  await pb.route("https://www.gstatic.com/**", (r) => r.abort());
  await pb.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pb.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pb.waitForTimeout(1200);
  await pb.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
  await pb.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
  await pb.waitForTimeout(300);
  const avvio = await pb.evaluate(() => ({ splash: !!document.getElementById("splash"), consenso: getComputedStyle(document.getElementById("consenso")).display,
    toast: document.getElementById("toast").textContent, salva: !!document.getElementById("hgSalva") }));
  dice(!avvio.splash && avvio.salva && avvio.consenso === "flex" && /^Questo browser non lascia salvare: quello che fai resta solo finché la pagina è aperta/.test(avvio.toast),
    `⛔ con lo spazio del browser BLOCCATO Genesi parte, chiede il consenso e dice subito che non può salvare sul dispositivo`, JSON.stringify(avvio));
  await pb.evaluate(() => { const ch = document.getElementById("disclaimerChk"); if (ch) ch.checked = true; const c = document.getElementById("consensoOk"); if (c) { c.classList.remove("disabled"); c.click(); } });
  await pb.waitForTimeout(400);
  const chiuso = await pb.evaluate(() => getComputedStyle(document.getElementById("consenso")).display);
  dice(avvio.consenso === "flex" && chiuso === "none", `e «Ho capito» chiude il consenso anche se non può ricordarlo`, `prima ${avvio.consenso}, dopo ${chiuso}`);
  await pb.evaluate(() => { const t = document.getElementById("toast"); t.textContent = ""; });
  await pb.evaluate(() => { const x = document.getElementById("hgSalva"); if (x) x.click(); }); await pb.waitForTimeout(300);
  await pb.fill("#modal-campo", "Volata nella memoria", { timeout: 3000 }).catch(() => {});
  await pb.evaluate(() => { const m = document.querySelector("#modal-foot .mbtn.primary"); if (m) m.click(); }); await pb.waitForTimeout(700);
  const sal = await pb.evaluate(() => document.getElementById("toast").textContent);
  dice(/^✓ Volata salvata — ma solo finché la pagina resta aperta/.test(sal), `«Salva» dice «✓ Volata salvata — ma solo finché la pagina resta aperta»`, sal);
  dice(errB.length === 0, `nessun errore di pagina con lo spazio bloccato`, errB.join(" · "));
}
await b.close(); srv.close();

const ATTESE = 11;
console.log(`\nRisultato spazio pieno di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 8;
  console.log(buona ? "CONTROPROVA: la porta che non solleva, il visore che tace e lo spazio letto nudo fanno cadere le otto righe ✔" : `✗ CONTROPROVA FALLITA: attesi 8 KO (tre della porta, uno del visore, quattro dello spazio bloccato), trovati ${ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
