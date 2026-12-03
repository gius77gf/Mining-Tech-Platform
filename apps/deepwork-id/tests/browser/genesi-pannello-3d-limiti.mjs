/* GENESI — IL PANNELLO DEL 3D: «✓ VOLATA GENERATA» NON SI DICE SU UN VALORE RIFIUTATO.
     node genesi-pannello-3d-limiti.mjs [--porta=9011]
     node genesi-pannello-3d-limiti.mjs --controprova   (toglie le guardie: DEVE cadere dove dichiara)

   Nato il 29/11 digitando nel pannello dei parametri del 3D valori che non possono stare lì, e premendo
   «Genera volata»:
     · «50» nei fori (massimo 24), «40» nella profondità, «900» nella carica: il messaggio era «✓ Volata
       generata», la scena restava a 12 fori / 10 m / 60 kg, e nei campi restavano 50, 40 e 900;
     · il vento fuori limite («9») o illeggibile («abc») diventava ZERO, in silenzio;
     · l'inclinazione «60» diventava 30, col campo che continuava a dire 60.
   Adesso i campi passano dalle stesse due guardie del 2D: si dice che cosa non va, e nel campo torna il valore
   che la scena usa davvero.

   ⚠️ LA PRECONDIZIONE: se il pannello dei parametri non si apre, il banco lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: si prova la volata «nuova» del 3D (i parametri del pannello), non quella
   arrivata dal progetto 2D, dove gli stessi campi passano dalla stessa guardia ma i limiti li ha già decisi
   il 2D. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9011;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `  if(_el && _el.tagName === 'INPUT' && (!guardiaVuoto(_el, rimettiParametri3D) || !guardiaDecimale(_el, rimettiParametri3D))){ liveApply.rifiuto = Date.now(); return; }`, ``],
  [PAGINA, `  if(Date.now() - (liveApply.rifiuto||0) < 600) return;\n  for(const id of ['pFori','pProf','pKg','pVento']){ const el=$(id); if(el && (!guardiaVuoto(el, rimettiParametri3D) || !guardiaDecimale(el, rimettiParametri3D))) return; }`, ``],
  [PAGINA, `e=>{ if(!guardiaVuoto(e.target, rimettiParametri3D) || !guardiaDecimale(e.target, rimettiParametri3D)) return;`, `e=>{`],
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
const SEGNO = join(R, "__genesi-p3dl-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-p3dl-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

console.log(`\n════════ Genesi: i valori fuori limite nel pannello del 3D${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 1100, height: 800 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash") && window.__genesi && window.__genesi.P, null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(600);
await pg.evaluate(() => document.querySelector('#bottomnav button[data-scr="sim"]').click());
await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2500);
await pg.evaluate(() => { if (!document.body.classList.contains("show-params")) document.getElementById("btnParams").click(); });
const su = await pg.waitForFunction(() => { const e = document.getElementById("pFori"); return e && e.getBoundingClientRect().width > 1; }, null, { timeout: 6000 }).then(() => true).catch(() => false);
if (!su) nonMisurati.push("il pannello dei parametri del 3D non si è aperto");
else {
  await pg.waitForTimeout(400);
  /* ⏱️ 29/11 — le frasi si REGISTRANO TUTTE, non si legge l'ultima rimasta a schermo. Nel giro di conferma su
     `ac259ce5`, a macchina carica, il 3D ha detto «Qualità ridotta a Base per fluidità» un attimo dopo il
     rifiuto: la scena teneva 12 fori, il campo era tornato a «12», e il banco accusava il prodotto perché
     della frase del rifiuto leggeva solo chi l'aveva coperta. Un'accusa che va e viene col carico. */
  await pg.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = function (m) { window.__toasts.push(String(m)); return t.apply(this, arguments); }; });
  const leggi = (id) => pg.evaluate((i) => { const g = window.__genesi; return { fori: g.P.fori, prof: g.P.prof, kg: g.P.kg, vento: g.P.vento, incl: g.D2.incl, campo: document.getElementById(i).value, toast: window.__toasts.join(" | ") }; }, id);
  const scrivi = async (id, v) => { await pg.evaluate(() => { window.__toasts.length = 0; });
    await pg.locator("#" + id).scrollIntoViewIfNeeded(); await pg.locator("#" + id).click({ clickCount: 3 }); await pg.keyboard.press("Control+A"); await pg.keyboard.type(v, { delay: 35 }); };
  const parte = await leggi("pFori");
  /* [campo, chiave, come lo mostra il campo, valore digitato, che cosa deve dire la frase] */
  for (const [id, chiave, mostrato, v, frase] of [["pFori", "fori", String(parte.fori), "50", "il massimo è 24:"], ["pProf", "prof", "10", "40", "il massimo è 18:"], ["pKg", "kg", "60", "900", "il massimo è 120:"],
    ["pVento", "vento", "0,8", "9", "il massimo è 4:"], ["pVento", "vento", "0,8", "abc", "non è un numero"], ["pIncl", "incl", String(parte.incl), "60", "il massimo è 30:"]]) {
    await scrivi(id, v); await pg.locator("#meas-in").click(); await pg.waitForTimeout(500);
    const r = await leggi(id);
    dice(r[chiave] === parte[chiave] && r.campo === mostrato && r.toast.includes(frase) && !/generata/i.test(r.toast),
      `⛔ ${id} «${v}»: uscendo dal campo la scena tiene ${JSON.stringify(parte[chiave])}, il campo torna a «${mostrato}» e la frase dice perché («${frase}»)`, JSON.stringify({ scena: r[chiave], campo: r.campo, toast: r.toast.slice(0, 120) }), "guardia");
  }
  /* il gesto solo: si scrive e si preme «Genera volata» SENZA uscire dal campo */
  await scrivi("pFori", "50"); await pg.locator("#btnApply").click(); await pg.waitForTimeout(700);
  const g = await leggi("pFori");
  dice(g.fori === parte.fori && g.campo === String(parte.fori) && g.toast.includes("il massimo è 24:") && !/generata/i.test(g.toast),
    "⛔ «50» nei fori e subito «Genera volata»: resta il messaggio del rifiuto (non «✓ Volata generata»), la scena tiene i suoi fori e il campo torna al valore vero", JSON.stringify({ scena: g.fori, campo: g.campo, toast: g.toast.slice(0, 120) }), "genera");
  /* e un valore buono si genera come prima */
  await pg.waitForTimeout(700); await scrivi("pFori", "18"); await pg.locator("#btnApply").click(); await pg.waitForTimeout(900);
  const v = await leggi("pFori");
  dice(v.fori === 18 && v.campo === "18" && /Volata generata/.test(v.toast), "un valore buono («18» fori) si genera come prima, col suo «✓ Volata generata»", JSON.stringify({ scena: v.fori, campo: v.campo, toast: v.toast }));
}
dice(errori.length === 0, "nessun errore di pagina digitando", errori[0]);

const ATTESE = 9;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato valori fuori limite nel pannello 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 valori digitati, il gesto solo, un valore buono, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["guardia", "genera"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
