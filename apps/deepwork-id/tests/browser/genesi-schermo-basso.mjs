/* GENESI — IL 3D COL TELEFONO IN ORIZZONTALE: NESSUN COMANDO COPERTO, UNA VISTA CHE SI VEDE (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-schermo-basso.mjs [--porta=9784]
     node genesi-schermo-basso.mjs --controprova   (spegne il modo «schermo basso»: DEVE cadere)

   PERCHÉ ESISTE. Col telefono di traverso lo schermo è largo e BASSO, e nessun banco lo guardava. Misurato il 05/12
   con la simulazione aperta: su un iPhone 12 (750×340) la barra del tempo e la barra in basso prendevano 235 px, la
   vista 3D ne restava 51 e la barra del tempo stava sopra quella in basso; su un Pixel 5 (802×293, più largo dei
   760 px del telefono dritto) la colonna delle camere stava sopra la barra del tempo — «Drone» e «Laterale» non si
   premevano — e il pannello dei parametri restava aperto in mezzo alla scena. Adesso c'è un modo «schermo basso»
   (`@media (max-height:500px)`): barra in basso compatta, barra del tempo su una riga, camere in riga, parametri
   aperti dal loro bottone.

   LE DOMANDE, su iPhone 12 e Pixel 5 in orizzontale e su un computer 1366×860:
     · ogni comando visibile (barra in alto, camere, barra del tempo, barra in basso) ha il centro suo;
     · i comandi e il cursore della barra del tempo non stanno sotto la barra in basso (il BORDO sì, di 9 px, su
       ogni schermo e da prima: la barra del tempo sta a 80 px dal fondo e quella in basso ne è alta 89 — cade
       dentro i 13 px di margine interno della barra del tempo, e non copre niente; dichiarato, non corretto);
     · fra la riga delle camere e la barra del tempo restano almeno 55 px di scena;
     · aperti i parametri, il pannello sta fra la barra in alto e la barra del tempo, e le camere si tolgono;
     · sul computer il modo non scatta: camere in colonna e barra del tempo a 80 px dal fondo, come prima.
   ⚠️ La precondizione: se la pagina non arriva al 3D, il banco lo dichiara. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9784;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "@media (max-height:500px){\n  #bottomnav{padding:4px 6px}", "@media (max-height:1px){\n  #bottomnav{padding:4px 6px}"],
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

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID */
const SEGNO = join(R, "__genesi-schermo-basso-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-schermo-basso-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium, devices } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il 3D col telefono in orizzontale${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const SCHERMI = [["iPhone 12 in orizzontale", devices["iPhone 12 landscape"], true], ["Pixel 5 in orizzontale", devices["Pixel 5 landscape"], true],
  ["computer 1366×860", { viewport: { width: 1366, height: 860 } }, false]];
const tocca = `(a, c) => a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1`;

for (const [nome, opz, basso] of SCHERMI) {
  const ctx = await b.newContext(opz); const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForTimeout(2500);
  /* ⏱️ 17/12 — la HOME col telefono girato: il marchio alto 133 px lasciava la prima scheda sotto la barra in basso */
  await pg.evaluate(() => { const h = document.querySelector('#bottomnav button[data-scr="home"]'); if (h) h.click(); }); await pg.waitForTimeout(600);
  const home = await pg.evaluate(() => { const c = document.querySelector("#scr-home .card"), n = document.getElementById("bottomnav"), l = document.querySelector("#scr-home .h-logo svg");
    if (!c || !n || !l || c.getBoundingClientRect().height < 1) return null;
    const r = c.getBoundingClientRect(), tit = c.querySelector("h3").getBoundingClientRect(), cx = r.left + r.width / 2, cy = Math.min(r.top + r.height / 2, n.getBoundingClientRect().top - 8);
    const h = document.elementFromPoint(cx, cy);
    return { titoloBottom: Math.round(tit.bottom), cardTop: Math.round(r.top), barraTop: Math.round(n.getBoundingClientRect().top), toccaLei: !!(h && c.contains(h)), logo: Math.round(l.getBoundingClientRect().width) }; });
  if (!home) nonMisurati.push(`${nome}: la Home non si è vista`);
  /* la domanda è «la prima scheda si legge e si tocca?», non «sta intera»: su 293 px utili (Pixel 5 girato) una scheda
     di 104 px, il titolo e il marchio non ci stanno tutti, e il marchio non si toglie */
  else if (basso) dice(home.titoloBottom <= home.barraTop - 8 && home.toccaLei && home.logo < 116,
    `⛔ ${nome}: nella Home il titolo della prima scheda sta sopra la barra in basso (${home.titoloBottom} < ${home.barraTop}) e la scheda si tocca, col marchio più piccolo (${home.logo} px)`, JSON.stringify(home));
  else dice(home.logo === 116, `${nome}: nella Home il marchio resta a 116 px (il modo «schermo basso» non scatta)`, JSON.stringify(home));
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  const m = await pg.evaluate((toccaS) => { if (!document.body.className.includes("scr-sim")) return null; const tc = eval(toccaS);
    const R = (id) => document.getElementById(id).getBoundingClientRect();
    const ctr = [...document.querySelectorAll("#topright .btn, #topright .chip, #cams .btn, #tl button, #bottomnav button")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight && r.bottom > 0; });
    const coperti = ctr.filter((e) => { const r = e.getBoundingClientRect(); const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !(h && e.contains(h)); }).map((e) => e.id || e.textContent.trim().slice(0, 12));
    const cams = document.getElementById("cams"), tl = R("tl"), nav = R("bottomnav"), rc = cams.getBoundingClientRect();
    return { n: ctr.length, coperti, tlSuNav: tc(R("track"), nav) || tc(document.getElementById("tlrow1").getBoundingClientRect(), nav), scena: Math.round(tl.top - Math.max(rc.bottom, R("topright").bottom)), camsRiga: getComputedStyle(cams).flexDirection === "row",
      tlFondo: Math.round(innerHeight - tl.bottom) }; }, tocca);
  if (!m) { nonMisurati.push(`${nome}: la pagina non è arrivata al 3D`); await ctx.close(); continue; }
  dice(m.n >= 15 && m.coperti.length === 0, `⛔ ${nome}: ogni comando visibile ha il centro suo (${m.n} comandi${m.coperti.length ? ", coperti: " + m.coperti.join(", ") : ""})`, JSON.stringify(m));
  dice(!m.tlSuNav, `${nome}: i comandi e il cursore della barra del tempo non stanno sotto la barra in basso`, JSON.stringify(m));
  if (basso) {
    dice(m.scena >= 55, `⛔ ${nome}: fra la barra in alto e la barra del tempo restano almeno 55 px di scena (${m.scena})`, JSON.stringify(m));
    await pg.evaluate(() => document.getElementById("btnParams").click()); await pg.waitForTimeout(400);
    const p = await pg.evaluate((toccaS) => { const tc = eval(toccaS); const P = document.getElementById("params"), r = P.getBoundingClientRect();
      return { aperto: getComputedStyle(P).display !== "none", suTl: tc(r, document.getElementById("tl").getBoundingClientRect()), sottoBarra: r.top >= document.getElementById("topright").getBoundingClientRect().bottom - 1,
        camsVia: getComputedStyle(document.getElementById("cams")).display === "none" }; }, tocca);
    dice(p.aperto && !p.suTl && p.sottoBarra && p.camsVia, `${nome}: aperti i parametri, il pannello sta fra la barra in alto e la barra del tempo e le camere si tolgono`, JSON.stringify(p));
  } else dice(!m.camsRiga && m.tlFondo === 80, `${nome}: il modo «schermo basso» non scatta — camere in colonna, barra del tempo a 80 px dal fondo (${m.tlFondo})`, JSON.stringify(m));
  dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 17;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log(CONTROPROVA ? "   (controprova: il verdetto lo decide il rosso qui sopra)" : "   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato 3D di Genesi col telefono in orizzontale: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 per telefono × 2, 5 sul computer)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
