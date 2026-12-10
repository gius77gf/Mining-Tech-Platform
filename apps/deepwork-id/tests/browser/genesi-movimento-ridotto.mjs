/* GENESI — IL MOVIMENTO RIDOTTO E L'ALONE SOLO COL MOUSE, COME NEL CORE (10/12).
   ─────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-movimento-ridotto.mjs [--porta=9923]
     node genesi-movimento-ridotto.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. Il core rispetta «movimento ridotto» (l'impostazione del sistema per chi le animazioni le spegne) in
   cinque punti; Genesi in nessuno, perché non carica i fogli condivisi da cui le altre app lo prendono. E l'alone
   della Home seguiva qualunque `pointermove`, anche il dito sul telefono, dove il core lo monta solo col mouse vero
   (scatta a ogni tocco e scorrimento, e chiede la geometria della scheda ogni volta).

   LE DOMANDE:
     · col movimento ridotto: una finestra di Genesi si apre senza animazioni in corso, e un bottone non ha transizioni;
       muovendo il mouse sopra una scheda della Home l'alone non si muove;
     · col mouse e senza movimento ridotto: l'alone segue il mouse (la condizione di partenza: se non si muovesse mai,
       la domanda di sopra non proverebbe niente);
     · sul telefono (tocco): un trascinamento sulla scheda non muove l'alone;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9923;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le regole del movimento ridotto spente, l'alone senza guardia */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "@media(prefers-reduced-motion:reduce){\n  *{transition:none!important}", "@media(prefers-reduced-motion:no-preference){\n  *{transition:none!important}"],
  [PAGINA, "if(matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches)\ndocument.querySelectorAll('#scr-home .card')", "document.querySelectorAll('#scr-home .card')"],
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
const SEGNO = join(R, "__genesi-movimento-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-movimento-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: movimento ridotto e alone solo col mouse${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const apri = async (opz) => { const ctx = await b.newContext(opz); const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => !document.getElementById("splash") && document.querySelector("#scr-home .card"), null, { timeout: 20000 }).catch(() => {});
  await pg.waitForTimeout(500); return { ctx, pg }; };
const alone = (pg) => pg.evaluate(() => { const c = document.querySelector("#scr-home .card"); return c ? c.style.getPropertyValue("--mx") : null; });
const sopraScheda = async (pg, tocco) => { const r = await pg.evaluate(() => { const c = document.querySelector("#scr-home .card"); c.scrollIntoView({ block: "center" }); const q = c.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; });
  if (tocco) { await pg.evaluate(({ x, y, w, h }) => { const c = document.querySelector("#scr-home .card"); for (const f of [0.3, 0.5, 0.7]) c.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: x + w * f, clientY: y + h / 2, pointerType: "touch" })); }, r); }
  else { await pg.mouse.move(r.x + r.w * 0.3, r.y + r.h / 2); await pg.mouse.move(r.x + r.w * 0.7, r.y + r.h / 2, { steps: 4 }); }
  await pg.waitForTimeout(150); };
/* 1 · movimento ridotto */
{
  const { ctx, pg } = await apri({ viewport: { width: 1366, height: 860 }, reducedMotion: "reduce" });
  await pg.evaluate(() => { const x = document.getElementById("sitoOpen"); if (x) x.click(); }); await pg.waitForTimeout(60);
  const m = await pg.evaluate(() => { const card = document.querySelector("#sitoModal .gmodal-card"), btn = document.querySelector("#sitoModal button");
    return { animazioni: card ? card.getAnimations().length + document.getElementById("sitoModal").getAnimations().length : null, transizione: btn ? getComputedStyle(btn).transitionDuration : null }; });
  dice(m.animazioni === 0 && /^0s(, 0s)*$/.test(m.transizione || ""), "⛔ col movimento ridotto la finestra si apre senza animazioni e un bottone non ha transizioni", JSON.stringify(m));
  await pg.evaluate(() => { document.getElementById("sitoModal").style.display = "none"; });
  await sopraScheda(pg, false);
  dice(!(await alone(pg)), "⛔ col movimento ridotto l'alone della Home non segue il mouse", await alone(pg));
  await ctx.close();
}
/* 2 · mouse, senza movimento ridotto: la condizione di partenza */
{
  const { ctx, pg } = await apri({ viewport: { width: 1366, height: 860 } });
  await sopraScheda(pg, false);
  const v = await alone(pg);
  if (!v) nonMisurati.push("col mouse l'alone non si è mosso: la domanda sul movimento ridotto non proverebbe niente");
  else dice(true, `col mouse l'alone segue il puntatore (--mx = ${v}): la condizione di partenza c'è`);
  await ctx.close();
}
/* 3 · telefono */
{
  const { ctx, pg } = await apri({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await sopraScheda(pg, true);
  dice(!(await alone(pg)), "⛔ sul telefono un trascinamento sulla scheda non muove l'alone", await alone(pg));
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 5;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato movimento ridotto in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
