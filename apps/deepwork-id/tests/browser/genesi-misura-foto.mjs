/* GENESI — LA MISURA ASSISTITA DELLA PEZZATURA DALLA FOTO, USATA COME LA USA UNA PERSONA (09/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-misura-foto.mjs [--porta=9786]
     node genesi-misura-foto.mjs --controprova   (rimette i difetti: DEVE cadere)

   PERCHÉ ESISTE. La finestra «📷 Misura dalla foto» (pannello Parametri del 3D, sotto il confronto con le misure
   reali) fa tracciare all'operatore un riferimento di lunghezza nota e i blocchi del cumulo; il conto è
   `misuraFotoFrammenti` nel modulo (provata in run-kpi), ma il passaggio dai TOCCHI ai numeri lo fa la pagina: i punti
   portati da pixel di schermo a pixel della foto, il blocco che si chiude toccando vicino al primo punto, e le
   misure che entrano nel campo del confronto in una forma che `misureScritte` legge senza ambiguità.

   LE DOMANDE, su una foto costruita qui (800×600: un quadrato di 100 px, uno di 200 px e un riferimento di 200 px
   dichiarato 100 cm, cioè 0,5 cm per pixel), a 1366×860 col mouse e a 320×640 col dito:
     · senza riferimento la finestra non inventa una scala: dice che manca, e «Usa queste misure» non scrive niente;
     · ⏱️ 15/12: una lunghezza scritta male («1,5 m») non riceve la frase del campo vuoto («Scrivi prima…»), ma
       quella che dice perché non si legge — e il riferimento non parte;
     · il modo attivo si vede (`.on`) e uno solo per volta;
     · toccare vicino al primo punto chiude il blocco;
     · i due blocchi valgono 56,4 e 112,8 cm (il cerchio di area uguale: √(4·2500/π) e √(4·10000/π));
     · «Usa queste misure» scrive «56,4 112,8» nel confronto, e il confronto dice x50 misurato 81,1 cm;
     · ⏱️ lo ZOOM (09/12): «+» due volte porta la foto a ×2 (la tela larga il doppio del riquadro, «−» acceso);
     · trascinare sulla foto non aggiunge un punto (sul telefono, a ×2, scorre la foto);
     · un quadrato di 50 px (25 cm di lato) tracciato a ×2, scorrendo il riquadro per raggiungerne gli angoli, vale
       28,2 cm (√(4·625/π)): i tocchi tornano ai pixel giusti della foto anche ingrandita e spostata;
     · ⏱️ la RICONCILIAZIONE (09/12): la finestra mostra l'x50 misurato e da dove viene («2 blocchi tracciati sulla
       foto»), il bottone lo scrive nel campo reale, la riga salvata se lo porta dietro — e un numero ritoccato a mano
       dopo il bottone si salva SENZA provenienza, perché è diventato un numero a mano.
   ⚠️ Se la finestra non si apre o la foto non si carica, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9786;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — il blocco non si chiude più toccando vicino al primo punto; la
   dimensione torna il lato del quadrato invece del cerchio di area uguale; le misure entrano separate da virgole,
   che `misureScritte` legge come… virgole decimali o separatori a seconda dei casi */
const PAGINA = "apps/genesi/genesi.html", MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [PAGINA, "Math.hypot(p.x-c0.x,p.y-c0.y) < 14*p.scala", "false"],
  [MODULO, "Math.sqrt(4*acm/Math.PI)", "Math.sqrt(acm)"],
  [PAGINA, ".replace('.',',')).join(' ')", ").join(',')"],
  [PAGINA, "if(Math.hypot(ev.clientX-g.x, ev.clientY-g.y) > 10) return;", ""],
  [PAGINA, "c.style.width=(nz*100)+'%';", ""],
  [PAGINA, "m.daFoto = _fotoInviate!==null && inp.value===_fotoInviate;", "m.daFoto = false;"],
  [PAGINA, "String($('ric-x50').value).trim()===_ricX50Da.testo", "true"],
  [PAGINA, "toast(l.vuoto ? 'Scrivi prima quanti cm è lungo il riferimento' : messaggioNumero(", "toast(true ? 'Scrivi prima quanti cm è lungo il riferimento' : messaggioNumero("],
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
const SEGNO = join(R, "__genesi-misura-foto-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-misura-foto-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: la misura della pezzatura dalla foto, toccata davvero${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

for (const [nome, W, H, dito] of [["computer 1366×860", 1366, 860, false], ["telefono 320×640", 320, 640, true]]) {
  console.log(`\n  ── ${nome} ──`);
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: dito, hasTouch: dito });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  if (W < 760) { await pg.evaluate(() => { const x = document.getElementById("btnParams"); if (x) x.click(); }); await pg.waitForTimeout(500); }
  await pg.evaluate(() => { const o = document.getElementById("fotoOpen"); if (o) { o.scrollIntoView(); o.click(); } });
  await pg.waitForTimeout(300);
  const aperta = await pg.evaluate(() => { const m = document.getElementById("fotoModal"); return !!m && getComputedStyle(m).display !== "none"; });
  if (!aperta) { nonMisurati.push(`${nome}: la finestra «Misura dalla foto» non si è aperta`); await ctx.close(); continue; }
  const png = await pg.evaluate(() => { const c = document.createElement("canvas"); c.width = 800; c.height = 600; const x = c.getContext("2d");
    x.fillStyle = "#6b6255"; x.fillRect(0, 0, 800, 600); x.fillStyle = "#9a8f7d"; x.fillRect(100, 100, 100, 100); x.fillRect(400, 250, 200, 200); x.fillRect(650, 60, 50, 50);
    x.fillStyle = "#ffab00"; x.fillRect(100, 520, 200, 6); return c.toDataURL("image/png").split(",")[1]; });
  await pg.setInputFiles("#fotoFile", { name: "cumulo.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") });
  await pg.waitForFunction(() => document.getElementById("fotoCan").width === 800, null, { timeout: 5000 }).catch(() => {});
  if (await pg.evaluate(() => document.getElementById("fotoCan").width) !== 800) { nonMisurati.push(`${nome}: la foto non si è caricata nella finestra`); await ctx.close(); continue; }
  const tocca = async (x, y) => {
    const r = await pg.evaluate(() => { const c = document.getElementById("fotoCan"); c.scrollIntoView({ block: "center" }); const q = c.getBoundingClientRect(); return { l: q.left, t: q.top, w: q.width, cw: c.width, ch: c.height, h: q.height }; });
    const px = r.l + x / r.cw * r.w, py = r.t + y / r.ch * r.h;
    if (dito) await pg.touchscreen.tap(px, py); else await pg.mouse.click(px, py);
    await pg.waitForTimeout(60);
  };
  const quadrati = async () => {
    await pg.click("#fotoModoBlocco");
    for (const [x, y] of [[100, 100], [200, 100], [200, 200], [100, 200]]) await tocca(x, y);
    await tocca(101, 101);                                       // vicino al primo punto: chiude
    for (const [x, y] of [[400, 250], [600, 250], [600, 450], [400, 450]]) await tocca(x, y);
    await pg.click("#fotoChiudiBlocco");
  };
  /* 1 · senza riferimento */
  await quadrati();
  const senza = await pg.evaluate(() => ({ res: document.getElementById("fotoRes").innerText.replace(/\s+/g, " "), prima: document.getElementById("meas-in").value }));
  await pg.click("#fotoUsa"); await pg.waitForTimeout(200);
  const dopoSenza = await pg.evaluate(() => document.getElementById("meas-in").value);
  dice(/manca la misura di riferimento/.test(senza.res) && dopoSenza === senza.prima,
    `⛔ senza riferimento la finestra dice che manca, e «Usa queste misure» non scrive niente nel confronto`, senza.res);
  const modi = await pg.evaluate(() => ["fotoModoBlocco", "fotoModoScala"].map((id) => document.getElementById(id).classList.contains("on")));
  dice(modi[0] === true && modi[1] === false, `il modo attivo si vede, uno solo per volta (Blocco acceso, Riferimento spento)`, JSON.stringify(modi));
  const nBlocchi = await pg.evaluate(() => (document.getElementById("fotoRes").innerText.match(/blocchi tracciati: (\d+)/) || [])[1]);
  dice(nBlocchi === "2", `⛔ toccare vicino al primo punto chiude il blocco: 2 blocchi tracciati (letto ${nBlocchi})`, nBlocchi);
  /* 1b · ⏱️ 15/12 — la lunghezza del riferimento scritta male: «Scrivi prima» si diceva anche a chi aveva scritto */
  await pg.click("#fotoModoScala");
  const frase = async (v) => { await pg.fill("#fotoCm", v); await pg.evaluate(() => { document.getElementById("toast").textContent = ""; });
    await tocca(100, 523); await pg.waitForTimeout(120);
    return pg.evaluate(() => ({ t: document.getElementById("toast").textContent.replace(/\s+/g, " ").trim(),
      rif: (document.getElementById("fotoRes").innerText.match(/Riferimenti: (\d+)/) || [])[1] })); };
  const male = await frase("1,5 m"), vuoto = await frase("");
  dice(/«1,5 m» non è un numero/.test(male.t) && !/Scrivi prima/.test(male.t) && /Scrivi prima/.test(vuoto.t) && male.rif === "0" && vuoto.rif === "0",
    `⛔ «1,5 m» nella lunghezza: la finestra dice che non è un numero (non «Scrivi prima»), e il riferimento non parte`, JSON.stringify({ male, vuoto }));
  await pg.click("#fotoModoBlocco");
  /* 2 · col riferimento */
  await pg.click("#fotoModoScala"); await pg.fill("#fotoCm", "100");
  await tocca(100, 523); await tocca(300, 523);
  const res = await pg.evaluate(() => document.getElementById("fotoRes").innerText.replace(/\s+/g, " "));
  dice(/x50 dalla foto 81,1 cm su 2 blocchi/.test(res) && /il più piccolo tracciato 56,4 cm/.test(res) && /non vagliatura/.test(res),
    `⛔ con 100 cm su 200 px: x50 81,1 cm su 2 blocchi, il più piccolo 56,4 cm, e la frase dice che non è una vagliatura`, res);
  await pg.click("#fotoUsa"); await pg.waitForTimeout(300);
  const finale = await pg.evaluate(() => ({ campo: document.getElementById("meas-in").value, conf: document.getElementById("meas-res").innerText.replace(/\s+/g, " "),
    chiusa: getComputedStyle(document.getElementById("fotoModal")).display === "none" }));
  dice(finale.campo === "56,4 112,8" && /x50 misurato 81,1 cm/.test(finale.conf) && finale.chiusa,
    `⛔ «Usa queste misure» scrive «56,4 112,8» nel confronto, che dice x50 misurato 81,1 cm, e la finestra si chiude`, JSON.stringify(finale));
  /* 3 · lo zoom */
  await pg.evaluate(() => document.getElementById("fotoOpen").click()); await pg.waitForTimeout(200);
  await pg.click("#fotoPiu"); await pg.click("#fotoPiu"); await pg.waitForTimeout(150);
  const z = await pg.evaluate(() => { const v = document.getElementById("fotoVista"), c = document.getElementById("fotoCan");
    return { rap: c.getBoundingClientRect().width / v.clientWidth, tx: document.getElementById("fotoZoomTx").textContent, meno: !document.getElementById("fotoMeno").disabled }; });
  dice(Math.abs(z.rap - 2) < 0.03 && z.tx === "×2" && z.meno, `«+» due volte: la foto a ×2, larga il doppio del riquadro, e «−» si può premere`, JSON.stringify(z));
  await pg.click("#fotoModoBlocco");
  const vista = async (x, y) => pg.evaluate(([x, y]) => { const v = document.getElementById("fotoVista"), c = document.getElementById("fotoCan");
    v.scrollIntoView({ block: "center" }); let q = c.getBoundingClientRect();
    v.scrollLeft = x / c.width * q.width - v.clientWidth / 2; v.scrollTop = y / c.height * q.height - v.clientHeight / 2;
    q = c.getBoundingClientRect(); return { px: q.left + x / c.width * q.width, py: q.top + y / c.height * q.height, sl: v.scrollLeft }; }, [x, y]);
  /* il trascinamento: sul telefono un dito che scorre (CDP, perché Playwright non ha un trascinamento col dito), col mouse un tiro */
  const a = await vista(300, 300);
  if (dito) { const cdp = await ctx.newCDPSession(pg);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: a.px, y: a.py }] });
    for (let k = 1; k <= 6; k++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: a.px - k * 12, y: a.py }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); }
  else { await pg.mouse.move(a.px, a.py); await pg.mouse.down(); await pg.mouse.move(a.px - 70, a.py, { steps: 6 }); await pg.mouse.up(); }
  await pg.waitForTimeout(250);
  const trascina = await pg.evaluate(() => ({ stato: document.getElementById("fotoStato").textContent, sl: document.getElementById("fotoVista").scrollLeft }));
  dice(!/Blocco in corso/.test(trascina.stato) && (!dito || trascina.sl > a.sl + 20),
    dito ? `⛔ trascinare il dito sulla foto ingrandita la fa scorrere e non aggiunge un punto` : `⛔ trascinare col mouse sulla foto non aggiunge un punto`, JSON.stringify({ ...trascina, prima: a.sl }));
  for (const [x, y] of [[650, 60], [700, 60], [700, 110], [650, 110]]) { const q = await vista(x, y);
    if (dito) await pg.touchscreen.tap(q.px, q.py); else await pg.mouse.click(q.px, q.py); await pg.waitForTimeout(60); }
  await pg.click("#fotoChiudiBlocco"); await pg.waitForTimeout(100);
  const r3 = await pg.evaluate(() => document.getElementById("fotoRes").innerText.replace(/\s+/g, " "));
  dice(/blocchi tracciati: 3/.test(r3) && /il più piccolo tracciato 28,2 cm/.test(r3),
    `⛔ il quadrato da 50 px tracciato a ×2 e col riquadro spostato vale 28,2 cm: i tocchi tornano ai pixel giusti della foto`, r3);
  /* 4 · la riconciliazione */
  await pg.evaluate(() => { document.getElementById("fotoClose").click(); document.getElementById("riconOpen").click(); });
  await pg.waitForFunction(() => document.getElementById("ric-x50"), null, { timeout: 5000 }).catch(() => {});
  const riga = await pg.evaluate(() => { const r = document.getElementById("ric-x50-misure"); return r ? r.innerText.replace(/\s+/g, " ") : ""; });
  dice(/x50 misurato: 81,1 cm \(2 blocchi tracciati sulla foto\)/.test(riga),
    `⛔ la riconciliazione mostra l'x50 misurato e da dove viene: «81,1 cm (2 blocchi tracciati sulla foto)»`, riga);
  await pg.evaluate(() => { const b = document.getElementById("ric-usa-misure"); if (b) b.click(); });
  const dopoBott = await pg.evaluate(() => ({ v: document.getElementById("ric-x50").value, d: document.getElementById("ric-d-x50").innerText }));
  dice(dopoBott.v === "81,1" && dopoBott.d.trim() !== "—", `il bottone scrive 81,1 nel campo reale, e lo scostamento si calcola`, JSON.stringify(dopoBott));
  const storico = async () => pg.evaluate(() => document.getElementById("riconBody").innerText.replace(/\s+/g, " "));
  await pg.evaluate(() => { const n = document.getElementById("ric-nome"); if (n) n.value = "Prova foto"; const v = document.getElementById("riconSave"); if (v) v.click(); });
  await pg.waitForFunction(() => /Storico \(1\)/.test(document.getElementById("riconBody").innerText), null, { timeout: 5000 }).catch(() => {});
  const st1 = await storico();
  dice(/Prova foto — X50 [^→]+→81,1 cm \(da 2 blocchi tracciati sulla foto\)/.test(st1), `⛔ la riga salvata dice «81,1 cm (da 2 blocchi tracciati sulla foto)»`, st1.slice(st1.indexOf("Storico"), st1.indexOf("Storico") + 200));
  /* col difetto rimesso il bottone può mancare: il passo non deve morire, deve far cadere la sua asserzione */
  await pg.evaluate(() => { const b = document.getElementById("ric-usa-misure"); if (b) b.click(); const x = document.getElementById("ric-x50"); if (!x) return;
    x.value = "80,5"; x.dispatchEvent(new Event("input")); document.getElementById("ric-nome").value = "Prova ritoccata"; document.getElementById("riconSave").click(); });
  await pg.waitForFunction(() => /Storico \(2\)/.test(document.getElementById("riconBody").innerText), null, { timeout: 5000 }).catch(() => {});
  const st2 = await storico();
  const r2 = (st2.match(/Prova ritoccata — X50 [^·]+·/) || [""])[0];
  dice(/→80,5 cm ·/.test(r2) && !/\(da /.test(r2), `⛔ ritoccato a mano dopo il bottone, si salva senza provenienza: «80,5 cm» e basta`, r2 || st2.slice(0, 200));
  dice(errori.length === 0, `nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 28;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato misura dalla foto di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (14 per schermo × 2)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
