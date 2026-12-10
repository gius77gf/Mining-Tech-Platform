/* GENESI — L'«APPROFONDIMENTO» SI COMPORTA COME LE ALTRE FINESTRE: ESC, TASTIERA DENTRO, FUOCO CHE TORNA (10/12).
   ─────────────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-approfondimento-esc.mjs [--porta=9931]
     node genesi-approfondimento-esc.mjs --controprova   (lo toglie dall'aggancio: DEVE cadere)

   PERCHÉ ESISTE. Le sei finestre `.gmodal` di Genesi si chiudono con Esc e tengono la tastiera dentro
   (`genesi-finestre-esc`); l'«Approfondimento» di esplosivo e innesco (`#esplInfo`) è una finestra anche lei ma non è
   una `.gmodal`: si chiudeva col tocco fuori (senza la guardia sul trascinamento) e non con Esc, e Tab ne usciva.

   LE DOMANDE, a 1366×860, aprendo l'approfondimento dell'esplosivo col fuoco sul suo bottone e Invio:
     · 20 Tab restano dentro;
     · Esc lo chiude, e il fuoco torna sul bottone che l'aveva aperto;
     · riaperto, un trascinamento cominciato dentro e finito fuori non lo chiude; un tocco sullo sfondo sì;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9931;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — l'«Approfondimento» fuori dall'aggancio delle finestre */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "const FINESTRE='.gmodal, #esplInfo';", "const FINESTRE='.gmodal';"],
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
const SEGNO = join(R, "__genesi-appr-esc-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-appr-esc-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: l'Approfondimento come le altre finestre${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => document.querySelector('#bottomnav button[data-scr="sim"]').click()); await pg.waitForTimeout(600);
const visibile = () => pg.evaluate(() => getComputedStyle(document.getElementById("esplInfo")).display !== "none");
const apriDaTastiera = async () => { await pg.evaluate(() => { const b = document.getElementById("pEsplInfo"); if (b) { b.scrollIntoView({ block: "center" }); b.focus(); } }); await pg.keyboard.press("Enter"); await pg.waitForTimeout(300); };
await apriDaTastiera();
if (!(await visibile())) nonMisurati.push("l'approfondimento non si è aperto da #pEsplInfo");
else {
  let fuori = 0; for (let k = 0; k < 20; k++) { await pg.keyboard.press("Tab"); if (!(await pg.evaluate(() => document.getElementById("esplInfo").contains(document.activeElement)))) fuori++; }
  dice(fuori === 0, "⛔ 20 Tab restano dentro l'approfondimento", `${fuori} su 20 fuori`);
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(250);
  const r = { aperto: await visibile(), fuoco: await pg.evaluate(() => (document.activeElement || {}).id || null) };
  dice(!r.aperto && r.fuoco === "pEsplInfo", "⛔ Esc lo chiude e il fuoco torna sul bottone che l'aveva aperto", JSON.stringify(r));
  await pg.evaluate(() => { document.getElementById("esplInfo").style.display = "none"; });
  await apriDaTastiera();
  const c = await pg.evaluate(() => { const q = document.querySelector("#esplInfo .ei-card").getBoundingClientRect(); return { x: q.x + 30, y: q.y + 20 }; });
  await pg.mouse.move(c.x, c.y); await pg.mouse.down(); await pg.mouse.move(6, 6, { steps: 5 }); await pg.mouse.up(); await pg.waitForTimeout(200);
  const dopoTrascina = await visibile();
  await pg.mouse.click(6, 6); await pg.waitForTimeout(200);
  const dopoFuori = await visibile();
  dice(dopoTrascina && !dopoFuori, "un trascinamento dentro→fuori non lo chiude, un tocco sullo sfondo sì", JSON.stringify({ dopoTrascina, dopoFuori }));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 4;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato Approfondimento come le altre finestre: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: fuori dall'aggancio il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
