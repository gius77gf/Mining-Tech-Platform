/* GENESI — I DATI SALVATI ROVINATI NON FERMANO LA PAGINA E NON SI PERDONO AL PRIMO SALVATAGGIO (10/12).
   ───────────────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-dati-rovinati.mjs [--porta=9913]
     node genesi-dati-rovinati.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. Aperta Genesi con dati del browser rovinati: con righe che non sono oggetti la Home diceva «4
   salvate», ne disegnava zero e la pagina si fermava; una riconciliazione senza `prev` fermava la finestra; e con
   un testo troncato il primo «Salva la volata» ci scriveva sopra, perdendolo per sempre. Le regole stanno nel
   modulo (provate in run-kpi); questo banco guarda la PAGINA.
   ⚠️ Che cosa la Home debba DIRE quando i dati non si leggono è la decisione 94: qui non si giudica la frase.

   LE DOMANDE, a 1366×860:
     · righe rotte (null, 5, "x" e una volata buona): la Home conta UNA volata e ne disegna una; la riconciliazione
       con una riga senza `prev` si apre e mostra le sue righe; nessun errore di pagina;
     · testo troncato: premuto «Salva la volata attuale», il testo di prima è in `genesiVolate.illeggibile`;
     · `genesiSent` (i valori ricordati della finestra per Sentinella) che vale `5`: scrivendo il fronte la pagina non
       si ferma;
     · il confronto A/B con uno scatto senza `kpi` (A) si apre come slot vuoto, e con uno scatto incompleto non scrive
       «undefined»;
     · nessun errore di pagina in tutti i casi. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9913;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le righe rotte lette, la copia tolta, le due metà mancanti */
const PAGINA = "apps/genesi/genesi.html";
const MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [MODULO, "return Array.isArray(v) ? v.filter(oggetto) : []; };", "return Array.isArray(v) ? v : []; };"],
  [MODULO, '  if (typeof leggibile === "function") _copiaIlleggibile(st, chiave, leggibile);\n', ""],
  [PAGINA, "async function riconStorico(){ return (await GDB.riconciliazioni()).map(r=>({ ...r, prev:(r.prev&&typeof r.prev==='object')?r.prev:{}, real:(r.real&&typeof r.real==='object')?r.real:{} })); }", "async function riconStorico(){ return GDB.riconciliazioni(); }"],
  [PAGINA, "return v&&typeof v==='object'&&!Array.isArray(v)?v:{}; }catch(e){ return {}; } }", "return v||{}; }catch(e){ return {}; } }"],
  [MODULO, "return scattoSano(v) ? { ...v, slot } : null; };", "return v && typeof v === \"object\" ? { ...v, slot } : null; };"],
  [PAGINA, "['Impostazione', _cmpTesto(A.kpi.maglia), _cmpTesto(B.kpi.maglia), null],", "['Impostazione', A.kpi.maglia, B.kpi.maglia, null],"],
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
const SEGNO = join(R, "__genesi-dati-rovinati-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-dati-rovinati-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: i dati salvati rovinati${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const apriCon = async (ls) => {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } }); const pg = await ctx.newPage();
  pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((x) => { localStorage.setItem("genesiDisclaimerV1", "1"); for (const [k, v] of Object.entries(x)) localStorage.setItem(k, v); }, ls);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => !document.getElementById("splash") && document.getElementById("hgVolate"), null, { timeout: 20000 }).catch(() => {});
  await pg.waitForTimeout(700);
  return { ctx, pg };
};
/* 1 · righe rotte */
{
  const { ctx, pg } = await apriCon({ genesiVolate: '[null,5,"x",{"id":"v2","nome":"Buona","data":"2026-07-12","sintesi":"24 fori","design":{"B":3,"S":3.5}}]',
    genesiRicon: '[null,{"ts":"2026-08-20 10:19","nome":"Monca"},{"ts":"2026-08-21 09:00","nome":"Sana","prev":{"x50":30},"real":{"x50":28}}]' });
  const h = await pg.evaluate(() => ({ conta: (document.getElementById("hgVolN") || {}).textContent || "", righe: document.querySelectorAll("#hgVolate .hg-item").length }));
  dice(h.conta === "1 salvata" && h.righe === 1, "⛔ con righe che non sono volate, la Home conta UNA volata e ne disegna una", JSON.stringify(h));
  await pg.evaluate(() => { const x = document.getElementById("riconOpen"); if (x) x.click(); }); await pg.waitForTimeout(500);
  const r = await pg.evaluate(() => { const m = document.getElementById("riconModal"); return { aperta: !!m && getComputedStyle(m).display !== "none", testo: m ? m.innerText.replace(/\s+/g, " ") : "" }; });
  dice(r.aperta && /STORICO \(2\)/i.test(r.testo) && /Monca — X50 —→— cm/.test(r.testo) && /Sana — X50 30→28 cm/.test(r.testo),
    "⛔ la riconciliazione con una riga senza `prev` si apre e mostra tutte e due le righe vere (le celle mancanti «—»)", r.testo.slice(r.testo.search(/STORICO/i), r.testo.search(/STORICO/i) + 200));
  await ctx.close();
}
/* 2 · testo troncato, poi «Salva la volata attuale» */
{
  const tronco = '[{"id":"v1","nome":"Prova"';
  const { ctx, pg } = await apriCon({ genesiVolate: tronco });
  await pg.evaluate(() => { const x = document.getElementById("hgSalva"); if (x) x.click(); });
  await pg.waitForFunction(() => { const m = document.getElementById("modal"); return m && m.classList.contains("show"); }, null, { timeout: 5000 }).catch(() => {});
  const campo = await pg.$("#modal-body input");
  if (!campo) nonMisurati.push("«Salva la volata attuale» non ha chiesto il nome");
  else {
    await campo.fill("Nuova del banco");
    await pg.evaluate(() => { const b = document.querySelector("#modal-foot .mbtn.primary") || [...document.querySelectorAll("#modal-foot .mbtn")].pop(); if (b) b.click(); });
    await pg.waitForTimeout(600);
    const st = await pg.evaluate(() => ({ copia: localStorage.getItem("genesiVolate.illeggibile"), ora: localStorage.getItem("genesiVolate") }));
    if (!st.ora || !/Nuova del banco/.test(st.ora)) nonMisurati.push("la volata nuova non è stata salvata: " + String(st.ora).slice(0, 80));
    else dice(st.copia === tronco, "⛔ salvando sopra un testo che non si legge, il testo di prima resta in «genesiVolate.illeggibile»", JSON.stringify(st).slice(0, 200));
  }
  await ctx.close();
}
/* 3 · i valori ricordati della finestra per Sentinella non sono un oggetto */
{
  const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media",
    bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
  const { ctx, pg } = await apriCon({ genesiSent: "5", genesiVolate: JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: D }]) });
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForFunction(() => window.__genesi && window.__genesi.D2 && window.__genesi.D2.holes.length === 24, null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => { const x = document.getElementById("sentOpen"); if (x) x.click(); }); await pg.waitForTimeout(400);
  const prima = errori.length;
  const f = await pg.$("#sent-fronte");
  if (!f) nonMisurati.push("la finestra per Sentinella non si è aperta");
  else { await f.fill("Fronte Est"); await f.dispatchEvent("change"); await pg.waitForTimeout(300);
    dice(errori.length === prima, "⛔ con «genesiSent» che vale 5, scrivere il fronte non ferma la pagina", errori.slice(prima)[0]); }
  await ctx.close();
}
/* 4 · il confronto A/B con scatti rovinati */
{
  const { ctx, pg } = await apriCon({ genesiCmpA: '{"ts":"2026-08-01"}', genesiCmpB: '{"ts":"2026-08-02","kpi":{"ppv":3}}' });
  const prima = errori.length;
  await pg.evaluate(() => { const x = document.getElementById("cmpShow"); if (x) x.click(); }); await pg.waitForTimeout(400);
  const t1 = await pg.evaluate(() => document.getElementById("cmpModal").innerText.replace(/\s+/g, " "));
  dice(errori.length === prima && /Salva prima due progetti/.test(t1), "⛔ uno scatto senza `kpi` è uno slot vuoto: il confronto si apre e chiede di salvare i due progetti", errori.slice(prima)[0] || t1.slice(0, 120));
  await ctx.close();
  const c2 = await apriCon({ genesiCmpA: '{"ts":"2026-08-01","kpi":{"ppv":"boh"}}', genesiCmpB: '{"ts":"2026-08-02","kpi":{"ppv":3}}' });
  await c2.pg.evaluate(() => { const x = document.getElementById("cmpShow"); if (x) x.click(); }); await c2.pg.waitForTimeout(400);
  const t2 = await c2.pg.evaluate(() => document.getElementById("cmpModal").innerText.replace(/\s+/g, " "));
  dice(!/undefined|NaN/.test(t2) && /Impostazione — —/.test(t2), "⛔ uno scatto incompleto non scrive «undefined»: le celle che mancano sono «—»", t2.slice(0, 200));
  await c2.ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 7;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato dati salvati rovinati in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
