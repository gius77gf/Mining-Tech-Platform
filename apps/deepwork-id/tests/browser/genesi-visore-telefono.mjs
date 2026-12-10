/* GENESI — IL VISORE DEL RILIEVO SUL TELEFONO DICE SOLO I GESTI CHE SI POSSONO FARE (10/12).
   ─────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-telefono.mjs [--porta=9917]
     node genesi-visore-telefono.mjs --controprova   (rimette il riquadro sul telefono: DEVE cadere)

   PERCHÉ ESISTE. Aperto `nuvola-poc.html` su un telefono (390 px, tocco): sotto «Carica 3D» c'era il riquadro
   tratteggiato «…oppure trascina qui il file», ma nel browser di un telefono un file non si trascina. La riga dei
   gesti invece era già giusta (col dito dice «Un dito: ruota · due dita: zoom e sposta»).
   ⚠️ Una prima misura senza `hasTouch` aveva accusato anche quella riga: era il righello — una finestra stretta col
   mouse non è un telefono.

   LE DOMANDE:
     · telefono (390 px, tocco): il riquadro del trascinamento non si vede; la riga dei gesti dice il dito, non il mouse;
     · computer (1366 px, mouse): il riquadro si vede, e la riga dice il mouse;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9917;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il riquadro del trascinamento mostrato anche sul telefono */
const VISORE = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [VISORE, "  @media (hover:none) and (pointer:coarse) and (max-width:600px){ #drop{ display:none; } }\n", ""],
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
const SEGNO = join(R, "__genesi-visore-tel-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-tel-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il visore del rilievo sul telefono${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
for (const [L, H, tel] of [[390, 844, true], [1366, 860, false]]) {
  const ctx = await b.newContext({ viewport: { width: L, height: H }, ...(tel ? { hasTouch: true, isMobile: true } : {}) });
  const pg = await ctx.newPage();
  pg.on("pageerror", (e) => errori.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("drop") && document.getElementById("hint"), null, { timeout: 15000 }).catch(() => {});
  const m = await pg.evaluate(() => { const vis = (sel) => { const x = document.querySelector(sel); return !!x && getComputedStyle(x).display !== "none" && x.getBoundingClientRect().width > 0; };
    return { drop: vis("#drop"), mouse: vis("#hint .h-mouse"), dito: vis("#hint .h-tocco"), esiste: !!document.getElementById("drop") }; });
  if (!m.esiste) { nonMisurati.push(`${L} px: il visore non ha il riquadro del trascinamento`); await ctx.close(); continue; }
  if (tel) dice(!m.drop && m.dito && !m.mouse, "⛔ telefono: niente riquadro «trascina qui il file», e la riga dei gesti dice il dito", JSON.stringify(m));
  else dice(m.drop && m.mouse && !m.dito, "computer: il riquadro c'è, e la riga dei gesti dice il mouse", JSON.stringify(m));
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 3;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato visore del rilievo sul telefono: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 1 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: col riquadro sul telefono il banco cade (${ko === 1 ? "1 prova" : ko + " prove"})` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
