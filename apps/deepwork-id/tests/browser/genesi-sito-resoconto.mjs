/* GENESI — IL RESOCONTO DELL'IMPORT DEI REFERTI RESTA NELLA FINESTRA DELLA LEGGE DI SITO (16/12).
     node genesi-sito-resoconto.mjs [--porta=9579]
     node genesi-sito-resoconto.mjs --controprova   (il resoconto non si scrive: DEVE cadere)

   PERCHÉ ESISTE. Importando i referti del sismografo, il messaggio conta i doppioni, le righe non valide, le letture
   sotto soglia e quelle senza data: fino a 230 caratteri in un toast da 4,2 secondi. Dal 16/12 restano in cima alla
   finestra (`#sito-import-esito`) finché non si ridisegna, come il consuntivo di Campo nella sua.
   LE DOMANDE:
     · un file pulito non lascia il riquadro (niente da dire oltre al conto);
     · un file con un doppione, una riga non valida, una lettura sotto soglia e una senza data lascia il riquadro, e
       cinque secondi dopo — col toast sparito — dice tutte e quattro le cose;
     · una voce per riga;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9579;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il resoconto non resta nella finestra */
const DIFETTI = [["apps/genesi/genesi.html", "  { const _b=$('sitoBody'); if(_b && / · /.test(_msgSito))", "  { const _b=$('sitoBody'); if(false)"]];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    const perQui = DIFETTI.filter(([file]) => p.endsWith(file));
    if (perQui.length) {
      let t = corpo.toString("utf8");
      for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
      corpo = Buffer.from(t, "utf8");
    }
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-sito-resoconto-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sito-resoconto-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-proxy-server"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: il resoconto dell'import dei referti resta nella finestra${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 360, height: 780 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
await pg.evaluate(() => { const b = document.getElementById("sitoOpen"); if (b) b.click(); }); await pg.waitForTimeout(400);
const importa = async (testo) => {
  await pg.setInputFiles("#sitoFile", { name: "referti.csv", mimeType: "text/csv", buffer: Buffer.from(testo) }); await pg.waitForTimeout(500);
  const c = await pg.evaluate(() => { const b = document.getElementById("sito-imp-ok"); if (b) { b.click(); return true; } return false; });
  await pg.waitForTimeout(500); return c;
};
const riquadro = () => pg.evaluate(() => { const e = document.getElementById("sito-import-esito"); return e ? { testo: e.innerText, righe: e.querySelectorAll("br").length } : null; });
if (!(await importa("data;distanza_m;carica_kg;ppv_mms\n2026-11-01;110;45;2,8\n"))) nonMisurati.push("la finestra della legge di sito non ha chiesto la conferma dell'import (#sito-imp-ok)");
else {
  const r0 = await riquadro();
  dice(!r0, "un file pulito non lascia il riquadro", JSON.stringify(r0));
  await importa("data;distanza_m;carica_kg;ppv_mms\n2026-11-01;120;50;3,2\n2026-11-01;120;50;3,2\n2026-11-02;150;40;abc\n2026-11-03;200;40;< 0,5\n;250;45;1,1\n");
  await pg.waitForTimeout(5000);
  const visibile = await pg.evaluate(() => document.getElementById("toast").classList.contains("show"));
  const r1 = await riquadro() || { testo: "", righe: 0 };
  dice(!visibile && /doppione/.test(r1.testo) && /riga non valida/.test(r1.testo) && /sotto la soglia/.test(r1.testo) && /senza una data/.test(r1.testo),
    `⛔ cinque secondi dopo, col toast ${visibile ? "ancora visibile" : "sparito"}, il riquadro dice doppione, riga non valida, sotto soglia e senza data`, r1.testo);
  dice(r1.righe >= 4, `una voce per riga (${r1.righe} a capo)`, JSON.stringify(r1));
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato resoconto dell'import dei referti in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: senza il riquadro cadono le due righe che lo leggono ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
