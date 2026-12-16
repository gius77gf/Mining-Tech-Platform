/* GENESI — LA RAGIONE PER CUI UN'ONDA DEL SISMOGRAFO VIENE RIFIUTATA RESTA NELLA FINESTRA (16/12).
     node genesi-onda-rifiuto.mjs [--porta=9585]
     node genesi-onda-rifiuto.mjs --controprova   (la ragione non resta: DEVE cadere)

   PERCHÉ ESISTE. Un'onda con un buco nei campioni si rifiuta con una frase di 265 caratteri (dove salta il tempo, di
   quanto, che cosa fare) in un toast rosso da 4,2 secondi. Dal 16/12 resta in cima alla finestra della Signature-hole
   (`#sig-rifiuto`) finché non arriva un'onda buona.
   LE DOMANDE:
     · un'onda col buco: cinque secondi dopo, col toast sparito, la finestra dice ancora dove salta il tempo e il nome
       del file;
     · un secondo rifiuto non accumula due riquadri;
     · un'onda buona dopo toglie il riquadro;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9585;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la ragione del rifiuto non resta nella finestra */
const DIFETTI = [["apps/genesi/genesi.html", "  const body=$('sigBody'); if(!body) return;\n  const v=$('sig-rifiuto');", "  const body=null; if(!body) return;\n  const v=$('sig-rifiuto');"]];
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
const SEGNO = join(R, "__genesi-onda-rifiuto-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-onda-rifiuto-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: la ragione del rifiuto di un'onda resta nella finestra${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 360, height: 780 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
const aperta = await pg.evaluate(() => { const b = document.getElementById("sigOpen"); if (b) { b.click(); return true; } return false; });
await pg.waitForTimeout(400);
const dai = async (nome, testo) => { await pg.setInputFiles("#sigFile", { name: nome, mimeType: "text/csv", buffer: Buffer.from(testo) }); await pg.waitForTimeout(600); };
const riquadri = () => pg.evaluate(() => [...document.querySelectorAll("#sig-rifiuto")].map((e) => e.innerText));
if (!aperta || !(await pg.evaluate(() => !!document.getElementById("sigBody")))) nonMisurati.push("la finestra della Signature-hole non si apre (#sigOpen / #sigBody)");
else {
  await dai("onda-col-buco.csv", "t_ms;v\n0;1\n1;2\n3;1\n4;0\n5;1\n");
  await pg.waitForTimeout(5000);
  const visibile = await pg.evaluate(() => document.getElementById("toast").classList.contains("show"));
  const r1 = await riquadri();
  dice(!visibile && r1.length === 1 && /fra 1 e 3 ms il tempo salta di 2 ms/.test(r1[0]) && /onda-col-buco\.csv/.test(r1[0]),
    `⛔ cinque secondi dopo, col toast ${visibile ? "ancora visibile" : "sparito"}, la finestra dice ancora dove salta il tempo, e di quale file`, JSON.stringify(r1));
  await dai("non-un-csv.csv", "x;y\nabc;def\n");
  const r2 = await riquadri();
  dice(r2.length === 1 && /tempo in ms e ampiezza/.test(r2[0]), `un secondo rifiuto prende il posto del primo, non si accumula (${r2.length} riquadri)`, JSON.stringify(r2));
  await dai("onda-buona.csv", "t_ms;v\n0;0\n1;2\n2;5\n3;2\n4;0\n5;-1\n6;0\n");
  const r3 = await riquadri();
  dice(r3.length === 0, "un'onda buona dopo toglie il riquadro", JSON.stringify(r3));
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato rifiuto dell'onda nella finestra di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le due righe che leggono il riquadro; «l'onda buona lo toglie» resta vera (non c'è niente da togliere) */
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: senza il riquadro cadono le due righe che lo leggono ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
