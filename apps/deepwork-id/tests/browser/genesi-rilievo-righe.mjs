/* GENESI — NEL RILIEVO DI DEVIAZIONE, OGNI FORO STA SULLA SUA RIGA COL SUO VALORE (17/12).
     node genesi-rilievo-righe.mjs [--porta=9659]
     node genesi-rilievo-righe.mjs --controprova   (il foro senza rilievo torna a una cella sola: DEVE cadere)

   PERCHÉ ESISTE. Il riquadro del rilievo («📡 Importa rilievo deviazione fori») elenca i fori in una griglia a DUE
   colonne — il nome a sinistra, «spalla di progetto → spalla vera» a destra. Fino al 17/12 un foro SENZA rilievo
   scriveva una cella sola: da lì le celle scivolavano di un posto, due fori senza rilievo finivano sulla stessa riga,
   e con un numero DISPARI di fori senza rilievo prima di uno misurato il nome di quello misurato andava a destra e il
   suo valore sotto, a sinistra, accanto al nome del foro dopo. Cioè il numero che conta — la spalla vera — si leggeva
   accanto al foro sbagliato. Nessun banco lo vedeva: il testo c'era tutto, era la sua POSIZIONE a mentire.
   LE DOMANDE, a 390 e a 1366 px, su una volata da 24 fori con un rilievo che misura il 2°, il 5° e il 6° (davanti al
   2° c'è un foro senza rilievo, davanti al 5° tre: il caso dispari due volte):
     · ogni foro ha la sua riga: il nome di ognuno dei 24 sta nella colonna di sinistra;
     · il valore di ogni foro misurato sta sulla STESSA riga del suo nome (stessa altezza), nella colonna di destra, e
       il nome è quello del foro del file (2, 5, 6), non del vicino;
     · ogni foro senza rilievo lo dice sulla sua riga;
   e lo stesso nel pannello accanto, «Spalla (burden) per foro», con due fori «non calcolabile» davanti agli altri;
   più: nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9659;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il foro senza rilievo in una cella sola, com'era prima del 17/12 */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `    if(!x.misurabile) return '<div><b>'+x.numero+'</b> <span class="mono">'+_rEsc(x.id||'')+'</span></div><div class="r" style="color:var(--mut);font-size:12px;">non calcolabile</div>';`,
           `    if(!x.misurabile) return '<div><b>'+x.numero+'</b> <span class="mono">'+_rEsc(x.id||'')+'</span><span style="color:var(--mut);font-size:12px;"> · non calcolabile</span></div>';`],
  [PAGINA, `    if(!x.misurato) return '<div><b>'+x.numero+'</b> <span class="mono">'+_rEsc(x.id||'')+'</span></div><div class="r" style="color:var(--mut);font-size:12px;">senza rilievo</div>';`,
           `    if(!x.misurato) return '<div><b>'+x.numero+'</b> <span class="mono">'+_rEsc(x.id||'')+'</span><span style="color:var(--mut);font-size:12px;"> · senza rilievo</span></div>';`],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  const perQui = CONTROPROVA ? DIFETTI.filter(([f]) => p.endsWith(f)) : [];
  if (perQui.length) {
    let t = corpo.toString("utf8");
    for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-rilievo-righe-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-rilievo-righe-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); }
};
console.log(`\n════════ Genesi: nel rilievo di deviazione ogni foro sta sulla sua riga${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const CSV = "foro;dx_m;dy_m\n2;0.20;0.10\n5;-0.30;0.05\n6;0.1;0.2\n";
const errori = [];
for (const [W, H] of [[390, 844], [1366, 860]]) {
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  pg.on("pageerror", (e) => errori.push(`${W}: ${e.message}`));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForFunction(() => window.__genesi && window.__genesi.D2 && window.__genesi.D2.holes.length === 24, null, { timeout: 15000 }).catch(() => {});
  await pg.setInputFiles("#rilievoDevFile", { name: "rilievo.csv", mimeType: "text/csv", buffer: Buffer.from(CSV, "utf8") });
  await pg.waitForFunction(() => /Rilievo importato/.test((document.getElementById("d2-rilievo-esito") || {}).innerText || ""), null, { timeout: 8000 }).catch(() => {});
  await pg.evaluate(() => { const e = document.getElementById("d2-rilievo-esito"); if (e) e.scrollIntoView({ block: "start" }); });
  await pg.waitForTimeout(300);
  /* le celle della griglia dei fori, con la loro colonna (sinistra/destra) e la loro altezza */
  const griglia = (idBox) => pg.evaluate((idBox) => {
    const box = document.getElementById(idBox); if (!box) return null;
    const grid = [...box.querySelectorAll("div")].find((d) => getComputedStyle(d).display === "grid"); if (!grid) return null;
    const gx = grid.getBoundingClientRect().left;
    return [...grid.children].map((c) => { const r = c.getBoundingClientRect();
      return { t: c.innerText.replace(/\s+/g, " ").trim(), sx: r.left - gx < 4, y: Math.round(r.top) }; });
  }, idBox);
  const g = await griglia("d2-rilievo-esito");
  if (!g || !g.length) { nonMisurati.push(`${W} px: il riquadro del rilievo non ha la griglia dei fori`); await pg.close(); continue; }
  const nomi = g.filter((c) => /^\d+ f\d+-\d+/.test(c.t));
  dice(nomi.length === 24 && nomi.every((c) => c.sx), `⛔ ${W} px: i 24 fori stanno tutti nella colonna di sinistra, uno per riga`,
    nomi.filter((c) => !c.sx).map((c) => c.t).join(" · ") || `${nomi.length} nomi`);
  const valori = g.filter((c) => /→/.test(c.t));
  const accanto = valori.map((v) => ({ v: v.t, nome: (g.find((c) => c.sx && c.y === v.y && /^\d+ f/.test(c.t)) || {}).t || "—" }));
  dice(valori.length === 3 && valori.every((v) => !v.sx) && accanto.map((a) => a.nome.split(" ")[0]).join(",") === "2,5,6",
    `⛔ ${W} px: i 3 valori misurati stanno a destra, sulla stessa riga del LORO foro (2, 5 e 6, quelli del file)`, JSON.stringify(accanto));
  const senza = g.filter((c) => /^senza rilievo$|· senza rilievo$/.test(c.t)).length;
  dice(senza === 21, `${W} px: i 21 fori senza rilievo lo dicono (${senza})`, senza);
  /* IL PANNELLO ACCANTO, «Spalla (burden) per foro»: stessa griglia, stesso difetto col foro «non calcolabile». Due
     fori resi non calcolabili (il 1° e il 3°) davanti ai calcolabili: il caso dispari. */
  await pg.evaluate(() => { const H = window.__genesi.D2.holes; H[0].burdenVero = null; H[2].burdenVero = null;
    const b = document.getElementById("btn-burden-foro"); if (b) b.click(); });
  await pg.waitForTimeout(300);
  const gb = await griglia("d2-burden-esito");
  if (!gb || !gb.length) nonMisurati.push(`${W} px: il riquadro della spalla per foro non ha la griglia dei fori`);
  else {
    const nb = gb.filter((c) => /^\d+ f\d+-\d+/.test(c.t));
    dice(nb.length === 24 && nb.every((c) => c.sx), `⛔ ${W} px, spalla per foro: i 24 fori stanno tutti a sinistra, uno per riga`,
      nb.filter((c) => !c.sx).map((c) => c.t).join(" · ") || `${nb.length} nomi`);
    const vb = gb.filter((c) => /→/.test(c.t));
    const malposti = vb.filter((v) => v.sx || !gb.some((c) => c.sx && c.y === v.y && /^\d+ f/.test(c.t)));
    dice(vb.length === 22 && !malposti.length && gb.filter((c) => /non calcolabile/.test(c.t) && !c.sx).length === 2,
      `⛔ ${W} px, spalla per foro: 22 valori a destra sulla riga del loro foro, e i 2 «non calcolabile» anche`, `${vb.length} valori, ${malposti.length} fuori posto`);
  }
  await pg.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();
const ATTESE = 11;
for (const n of nonMisurati) console.log(`  NON MISURATO  ${n}`);
console.log(`\nRisultato righe del rilievo di deviazione di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 4 && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: con la cella sola i fori scivolano e il banco cade" : `✗ CONTROPROVA FALLITA: attesi almeno 4 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (buona ? 0 : 3));
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
