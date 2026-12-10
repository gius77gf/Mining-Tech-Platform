/* GENESI — LA GUIDA RAPIDA DEL 3D SI LEGGE E SI CHIUDE A OGNI LARGHEZZA (04/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-guida-rapida.mjs [--porta=9771]
     node genesi-guida-rapida.mjs --controprova   (rimette il difetto: DEVE cadere)

   PERCHÉ ESISTE. Il «?» della simulazione 3D apre la guida rapida (`#helpcard`), e nessun banco la apriva mai.
   Aperta il 04/12 a tre larghezze: è alta 531 px e parte a 60, la barra in basso parte sempre 89 px sopra il
   fondo. A 320×640 finiva a 593 contro una barra a 551: l'ultima frase e il bottone «Chiudi» stavano SOTTO la
   barra, e `elementFromPoint` al centro del bottone rispondeva la barra. Adesso la guida si ferma sopra la barra e
   scorre dentro di sé.

   LE DOMANDE, a 320×640, 430×900 e 1366×860:
     · la guida si apre;
     · il suo fondo sta sopra la barra in basso;
     · portato in vista dentro la guida, il centro del bottone «Chiudi» è del bottone (non della barra);
     · premuto, la guida si chiude.
   ⚠️ La precondizione: se il «?» non c'è o la pagina non arriva al 3D, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9771;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la guida senza limite d'altezza, come prima del 04/12 */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  /* 10/12 — la riga del modellatore mostrata anche dove il bottone non c'è */
  [PAGINA, `@media (max-width:760px){ #helpcard .h-modella{display:none} }`, ``],
  [PAGINA, `#helpcard{max-height:calc(100vh - 160px);max-height:calc(100dvh - 160px);overflow-y:auto;overscroll-behavior:contain}`, ``],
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
const SEGNO = join(R, "__genesi-guida-rapida-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-guida-rapida-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: la guida rapida del 3D si legge e si chiude a ogni larghezza${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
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

const pronto = await pg.evaluate(() => !!document.getElementById("btnHelp") && !!document.getElementById("helpcard") && document.body.className.includes("scr-sim"));
if (!pronto) nonMisurati.push("la pagina non è arrivata al 3D, o il «?» non c'è");
else for (const [w, h] of [[320, 640], [430, 900], [1366, 860]]) {
  await pg.setViewportSize({ width: w, height: h });
  await pg.waitForTimeout(500);
  await pg.evaluate(() => { document.getElementById("helpcard").style.display = "none"; document.getElementById("btnHelp").click(); });
  await pg.waitForTimeout(300);
  const m = await pg.evaluate(() => {
    const hc = document.getElementById("helpcard"), nv = document.getElementById("bottomnav"), c = document.getElementById("btnHelpClose");
    const r = hc.getBoundingClientRect(), n = nv ? nv.getBoundingClientRect() : null;
    if (c) c.scrollIntoView({ block: "nearest" });
    const rc = c ? c.getBoundingClientRect() : null;
    const sopra = rc ? document.elementFromPoint(rc.left + rc.width / 2, rc.top + rc.height / 2) : null;
    return { aperta: getComputedStyle(hc).display !== "none", fondo: Math.round(r.bottom), barra: n ? Math.round(n.top) : null,
      chiudi: !!c, suo: !!(c && sopra && c.contains(sopra)), chi: sopra ? (sopra.id || sopra.tagName) : null };
  });
  if (!m.aperta || !m.chiudi || m.barra === null) { nonMisurati.push(`${w}×${h}: la guida non si apre, o manca il bottone o la barra (${JSON.stringify(m)})`); continue; }
  dice(m.fondo <= m.barra, `${w}×${h}: la guida finisce sopra la barra in basso (fondo ${m.fondo}, barra a ${m.barra})`, JSON.stringify(m));
  dice(m.suo, `⛔ ${w}×${h}: il centro del bottone «Chiudi» è del bottone, non di chi gli sta sopra (lì risponde ${m.chi})`, JSON.stringify(m));
  /* 10/12 — la guida non spiega un comando che su questo schermo non c'è: a 320 px descriveva «✋ Modella fronte», il
     cui bottone sotto i 760 px è nascosto di proposito. La riga e il bottone si vedono insieme o spariscono insieme. */
  const mo = await pg.evaluate(() => { const v = (e) => !!e && getComputedStyle(e).display !== "none"; return { bottone: v(document.getElementById("btnModella")), riga: v(document.querySelector("#helpcard .h-modella")) }; });
  dice(mo.bottone === mo.riga, `⛔ ${w}×${h}: la riga «✋ Modella fronte» della guida e il suo bottone ci sono o mancano insieme (riga ${mo.riga ? "sì" : "no"}, bottone ${mo.bottone ? "sì" : "no"})`, JSON.stringify(mo));
  await pg.evaluate(() => { const c = document.getElementById("btnHelpClose"); const r = c.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (e) e.click(); });
  await pg.waitForTimeout(300);
  const chiusa = await pg.evaluate(() => getComputedStyle(document.getElementById("helpcard")).display === "none");
  dice(chiusa, `${w}×${h}: premendo nel punto del «Chiudi» la guida si chiude`);
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 13;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato guida rapida di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 per larghezza × 3, più gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
