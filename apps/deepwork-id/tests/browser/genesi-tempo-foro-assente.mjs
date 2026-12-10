/* GENESI — LA SCHEDA DEL FORO NON SCRIVE «0 ms» PER UN TEMPO CHE NON SI SA, NÉ LA CHIAVE DELLA SEQUENZA (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-tempo-foro-assente.mjs [--porta=9861]
     node genesi-tempo-foro-assente.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. Con il ritardo del progetto illeggibile il tempo di un foro è `null` — l'apertura lo dice («un valore
   non si legge: ritardo tra fori») — ma la scheda del foro (clic sul foro nella pianta) scriveva nella casella del
   ritardo **0** ms con accanto «dallo schema «diagonale»»: un foro a tempo zero, calcolato, cioè il primo della volata.
   E su una volata a V la stessa riga scriveva la chiave del codice, «dallo schema «vcut»».

   LE DOMANDE, a 1366×860, cliccando davvero il quarto foro sulla pianta:
     · ritardo del progetto assente → la casella è VUOTA e accanto c'è «non calcolabile»;
     · ritardo presente → la casella ha il tempo del foro (un numero) e accanto «dallo schema «diagonale»»;
     · sequenza V-cut → accanto «dallo schema «V-cut»», non «vcut»;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9861;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — lo zero nella casella, la nota «dallo schema» anche senza tempo,
   la chiave della sequenza al posto del nome */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `value="'+_tempoCampo(h.tDet)+'" placeholder="non calcolabile"`, `value="'+perCampo(h.tDet||0,1)+'" placeholder="non calcolabile"`],
  [PAGINA, "      : (_tempoCampo(h.tDet)===''\n", "      : (false\n"],
  [PAGINA, "dallo schema «'+(nomeSequenza(D2.sequenza)||D2.sequenza||'diagonale')+'»", "dallo schema «'+(D2.sequenza||'diagonale')+'»"],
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
const SEGNO = join(R, "__genesi-tempo-foro-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tempo-foro-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: la scheda del foro e un tempo che non si sa${CONTROPROVA ? " · controprova" : ""} ════════`);

const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
async function schedaForo(design) {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, design);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => document.getElementById("d2-canvas").scrollIntoView({ block: "center" })); await pg.waitForTimeout(300);
  const p = await pg.evaluate(() => { const D2 = window.__genesi && window.__genesi.D2; if (!D2 || !D2.holes[3] || !D2._m) return null; const h = D2.holes[3], m = D2._m, c = document.getElementById("d2-canvas").getBoundingClientRect();
    return { x: c.left + (m.startX + h.mx * m.scale) / m.u, y: c.top + (m.faceY + h.my * m.scale) / m.u }; });
  let r = null;
  if (p) { await pg.mouse.click(p.x, p.y);
    await pg.waitForFunction(() => !!document.getElementById("diRit"), null, { timeout: 5000 }).catch(() => {});
    r = await pg.evaluate(() => { const e = document.getElementById("diRit"); return e ? { valore: e.value, riga: e.parentElement.innerText.replace(/\s+/g, " ") } : null; }); }
  await ctx.close();
  return { r, errori };
}
const a1 = await schedaForo({ ...BASE, ritardo: null });
if (!a1.r) nonMisurati.push("ritardo assente: la scheda del foro non si è aperta col clic");
else {
  dice(a1.r.valore === "", "⛔ ritardo del progetto assente: la casella del ritardo del foro è VUOTA (prima: «0»)", JSON.stringify(a1.r));
  dice(/non calcolabile/.test(a1.r.riga) && !/dallo schema/.test(a1.r.riga), "⛔ e accanto dice «non calcolabile», non «dallo schema»", a1.r.riga);
}
const a2 = await schedaForo(BASE);
if (!a2.r) nonMisurati.push("ritardo presente: la scheda del foro non si è aperta col clic");
else dice(/^\d+(,\d)?$/.test(a2.r.valore) && /dallo schema «diagonale»/.test(a2.r.riga), "ritardo presente: la casella ha il tempo del foro e accanto «dallo schema «diagonale»»", JSON.stringify(a2.r));
const a3 = await schedaForo({ ...BASE, sequenza: "vcut" });
if (!a3.r) nonMisurati.push("V-cut: la scheda del foro non si è aperta col clic");
else dice(/dallo schema «V-cut»/.test(a3.r.riga), "⛔ sequenza V-cut: accanto c'è il nome, «V-cut», non la chiave «vcut»", a3.r.riga);
dice([...a1.errori, ...a2.errori, ...a3.errori].length === 0, "nessun errore di pagina", [...a1.errori, ...a2.errori, ...a3.errori][0]);

await b.close(); srv.close();
const ATTESE = 5;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato tempo del foro assente in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
