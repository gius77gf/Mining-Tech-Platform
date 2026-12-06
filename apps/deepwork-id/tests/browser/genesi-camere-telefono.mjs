/* GENESI — LE CAMERE DEL 3D SI SCELGONO ANCHE SUL TELEFONO (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-camere-telefono.mjs [--porta=9779]
     node genesi-camere-telefono.mjs --controprova   (rimette `#cams{display:none}`: DEVE cadere)

   PERCHÉ ESISTE. Dal primo giorno del repository c'era, sotto i 760 px, `#cams{display:none}`, senza una ragione
   scritta: sul telefono non si potevano scegliere «Drone», «Laterale» o «Libera» — e la guida rapida le elenca.
   Adesso le quattro camere sono una riga sotto la barra in alto, con le etichette intere («Da terra 50 m» dice la
   sua distanza: decisione 31). «Modella fronte» resta solo su computer, dichiarato nel foglio di stile.

   LE DOMANDE, su iPhone SE, Pixel 5, 430×900 e un computer 1366×860:
     · i quattro bottoni delle camere si vedono e il loro centro è loro (non della barra in alto né della bussola);
     · non si sovrappongono a nessun bottone della barra in alto;
     · premuto «Drone», la camera è davvero la 2 (`camIdx` 1) e il bottone è acceso;
     · sul telefono, aperto «⚙ Parametri», la riga si toglie (il pannello sale fin lì);
     · sul computer la colonna resta a destra, sotto la barra, come prima.
   ⚠️ La precondizione: se la pagina non arriva al 3D, il banco lo dichiara. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9779;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "  #cams{flex-direction:row;flex-wrap:wrap;justify-content:flex-end;left:12px;right:12px;gap:5px}\n", "  #cams{display:none}\n"],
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
const SEGNO = join(R, "__genesi-camere-telefono-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-camere-telefono-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium, devices } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: le camere del 3D si scelgono anche sul telefono${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const SCHERMI = [["iPhone SE", devices["iPhone SE"], true], ["Pixel 5", devices["Pixel 5"], true], ["430×900", { viewport: { width: 430, height: 900 } }, true],
  ["computer 1366×860", { viewport: { width: 1366, height: 860 } }, false]];

for (const [nome, opz, telefono] of SCHERMI) {
  const ctx = await b.newContext(opz); const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  const m = await pg.evaluate(() => {
    if (!document.body.className.includes("scr-sim")) return null;
    const cams = [...document.querySelectorAll("#cams [data-cam]")];
    const top = [...document.querySelectorAll("#topright .btn, #topright .chip")].filter((e) => e.getBoundingClientRect().width > 0).map((e) => e.getBoundingClientRect());
    const nord = document.getElementById("hudNord"); const rn = nord ? nord.getBoundingClientRect() : null;
    const tocca = (a, c) => a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1;
    return cams.map((e) => { const r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; const h = document.elementFromPoint(x, y);
      return { t: e.firstChild.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height), suo: !!(h && e.contains(h)), chi: h ? (h.id || h.tagName) : null,
        sopraTop: top.some((c) => tocca(r, c)), sopraNord: !!(rn && tocca(r, rn)), destra: Math.round(innerWidth - r.right), y: Math.round(r.top) }; });
  });
  if (!m || m.length !== 4) { nonMisurati.push(`${nome}: la pagina non è arrivata al 3D, o le camere non sono quattro (${JSON.stringify(m)})`); await ctx.close(); continue; }
  dice(m.every((c) => c.w > 0 && c.suo), `⛔ ${nome}: i quattro bottoni delle camere si vedono e si premono (${m.map((c) => c.t + (c.suo ? "" : " → " + c.chi)).join(" · ")})`, JSON.stringify(m));
  dice(m.every((c) => !c.sopraTop && !c.sopraNord), `${nome}: non si sovrappongono alla barra in alto né alla bussola`, JSON.stringify(m));
  await pg.evaluate(() => { const d = document.querySelector('#cams [data-cam="1"]'); const r = d.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (e) e.click(); });
  await pg.waitForTimeout(600);
  const dr = await pg.evaluate(() => ({ idx: window.__genesi.camIdx, on: document.querySelector('#cams [data-cam="1"]').classList.contains("on") }));
  dice(dr.idx === 1 && dr.on, `⛔ ${nome}: premuto «Drone» nel punto del bottone, la camera è il drone e il bottone è acceso`, JSON.stringify(dr));
  if (telefono) {
    await pg.evaluate(() => document.getElementById("btnParams").click()); await pg.waitForTimeout(400);
    const via = await pg.evaluate(() => ({ params: getComputedStyle(document.getElementById("params")).display, cams: getComputedStyle(document.getElementById("cams")).display }));
    dice(via.params !== "none" && via.cams === "none", `${nome}: aperti i parametri, la riga delle camere si toglie (il pannello sale fin lì)`, JSON.stringify(via));
  } else dice(m.every((c) => c.destra >= 10 && c.destra <= 30) && m[0].y < m[1].y, `${nome}: la colonna delle camere resta a destra, una sotto l'altra, come prima`, JSON.stringify(m));
  dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 20;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log(CONTROPROVA ? "   (controprova: il verdetto lo decide il rosso qui sopra)" : "   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato camere del 3D di Genesi al telefono: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (5 per schermo × 4)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
