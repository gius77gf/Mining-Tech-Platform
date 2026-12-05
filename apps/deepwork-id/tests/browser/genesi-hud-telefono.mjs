/* GENESI — BUSSOLA E SCALA DEL 3D SI VEDONO ANCHE SUL TELEFONO (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-hud-telefono.mjs [--porta=9777]
     node genesi-hud-telefono.mjs --controprova   (rimette la posizione fissa: DEVE cadere)

   PERCHÉ ESISTE. La bussola d'orientamento e la barra di scala della simulazione 3D erano fisse a 44 e 14 px dal
   fondo, nell'angolo a destra. Sotto i ~440 px la barra del tempo e la barra in basso prendono tutta la larghezza:
   misurato il 05/12, `elementFromPoint` al centro della bussola rispondeva `bottomnav` su iPhone SE e Pixel 5 —
   due strumenti invisibili su ogni telefono, e nessun banco lo guardava perché sul computer l'angolo è libero.
   Adesso `hudUpdate` misura chi occupa l'angolo e li porta appena sopra.

   LE DOMANDE, su iPhone SE, Pixel 5, un tablet 820×1180 e un computer 1366×860:
     · il centro della bussola è della bussola (resa toccabile per il solo hit-test: è `pointer-events:none`);
     · il centro della scritta della scala è della scala;
     · sul computer, dove l'angolo è libero, la scala resta a 14 px dal fondo (la cura non sposta chi stava bene).
   ⚠️ La precondizione: se la pagina non arriva al 3D o i due elementi non ci sono, il banco lo dichiara. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9777;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "  hudScala.style.bottom=base+'px'; hudNord.style.bottom=(base+30)+'px';\n", ""],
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
const SEGNO = join(R, "__genesi-hud-telefono-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-hud-telefono-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium, devices } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: bussola e scala del 3D si vedono anche sul telefono${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const SCHERMI = [["iPhone SE", devices["iPhone SE"]], ["Pixel 5", devices["Pixel 5"]], ["tablet 820×1180", { viewport: { width: 820, height: 1180 } }],
  ["computer 1366×860", { viewport: { width: 1366, height: 860 } }]];

for (const [nome, opz] of SCHERMI) {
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
    const n = document.getElementById("hudNord"), s = document.getElementById("hudScala");
    if (!document.body.className.includes("scr-sim") || !n || !s) return null;
    const chi = (el, x, y) => { const v = el.style.pointerEvents; el.style.pointerEvents = "auto"; const e = document.elementFromPoint(x, y); el.style.pointerEvents = v;
      return e ? (el.contains(e) ? "suo" : (e.closest("[id]") || e).id || e.tagName) : "fuori"; };
    const rn = n.getBoundingClientRect(), t = s.children[1], rt = t.getBoundingClientRect();
    return { nord: chi(n, rn.left + rn.width / 2, rn.top + rn.height / 2), scala: chi(s, rt.left + rt.width / 2, rt.top + rt.height / 2),
      fondoScala: Math.round(innerHeight - s.getBoundingClientRect().bottom), testo: t.textContent };
  });
  if (!m) { nonMisurati.push(`${nome}: la pagina non è arrivata al 3D, o bussola e scala non ci sono`); await ctx.close(); continue; }
  dice(m.nord === "suo", `⛔ ${nome}: il centro della bussola è della bussola (lì risponde ${m.nord})`, JSON.stringify(m));
  dice(m.scala === "suo", `⛔ ${nome}: la scritta della scala («${m.testo}») si vede (lì risponde ${m.scala})`, JSON.stringify(m));
  if (nome.startsWith("computer")) dice(m.fondoScala === 14, `${nome}: dove l'angolo è libero la scala resta a 14 px dal fondo (${m.fondoScala})`, JSON.stringify(m));
  dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 13;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log(CONTROPROVA ? "   (controprova: il verdetto lo decide il rosso qui sopra)" : "   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato bussola e scala del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 per schermo × 4, più la posizione sul computer)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
