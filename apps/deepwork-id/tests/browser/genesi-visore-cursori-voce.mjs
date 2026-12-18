/* I CURSORI DEL RITAGLIO DICONO LA MISURA A CHI NON VEDE LO SCHERMO (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-cursori-voce.mjs [--porta=9517]
     node genesi-visore-cursori-voce.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. I sei cursori del ritaglio nel visore dei rilievi (`apps/genesi/nuvola-poc.html`) hanno un nome
   («Larghezza massima del ritaglio»), ma il loro valore è la posizione grezza da 0 a 100: un lettore di schermo diceva
   «60», che non vuol dire niente. Adesso ognuno porta `aria-valuetext` con la misura, nell'unità della riga del
   ritaglio (metri, o unità della nuvola), contata dall'inizio della nuvola o dal basso per la quota.

   CHE COSA PROVA: la forma della voce sui sei cursori; da dove si conta; aperto su tutto, la larghezza va da 0 alla
   larghezza scritta nella riga del ritaglio; spostato un cursore, la voce segue ed è il numero della riga; nessun
   errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9517;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* IL DIFETTO DA RIMETTERE: i cursori senza la misura detta a voce */
const DIFETTI = [
  ["    $(id).setAttribute('aria-valuetext', gfix(frac(id)*l,1)+' '+(_georef?'metri':'unità nuvola')+' '+da);", "    ;"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/nuvola-poc.html")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa una porta occupata misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-visore-cursori-voce-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-cursori-voce-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

console.log(`\n════════ Genesi: i cursori del ritaglio dicono la misura a chi non vede lo schermo${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !!document.getElementById("file") && !!document.getElementById("xmin"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(800);

/* una griglia di 40 × 25 punti a passo 0,5: larga 19,5 e profonda 12,0, quote fra 0 e 3 */
const righe = Array.from({ length: 1000 }, (_, i) => `${(i % 40) * 0.5} ${Math.floor(i / 40) * 0.5} ${(i % 7) * 0.5}`).join("\n");
await pg.setInputFiles("#file", { name: "fronte.xyz", mimeType: "text/plain", buffer: Buffer.from(righe) });
const aperto = await pg.waitForFunction(() => /punt[oi]/.test(document.getElementById("cropdim").textContent), null, { timeout: 20000 }).then(() => true, () => false);
const voci = () => pg.evaluate(() => Object.fromEntries(["xmin", "xmax", "ymin", "ymax", "zmin", "zmax"].map((id) => [id, document.getElementById(id).getAttribute("aria-valuetext")])));
const num = (s) => Number(String(s || "").split(" ")[0].replace(",", "."));

if (!aperto) nonMisurati.push("la nuvola di prova non si è aperta: la riga del ritaglio non è mai comparsa");
else {
  const v0 = await voci();
  const forma = Object.values(v0).every((s) => /^\d+,\d (unità nuvola|metri) (dall'inizio|dal basso)$/.test(s || ""));
  dice(forma, "⛔ ognuno dei sei cursori dice la misura con l'unità e da dove si conta (prima: solo la posizione grezza, «0» o «100»)", JSON.stringify(v0));
  dice(/dal basso$/.test(v0.zmin || "") && /dal basso$/.test(v0.zmax || "") && /dall'inizio$/.test(v0.xmax || ""),
    "⛔ la quota si conta dal basso, larghezza e profondità dall'inizio della nuvola", JSON.stringify(v0));
  const riga0 = await pg.evaluate(() => document.getElementById("cropdim").textContent);
  const L0 = Number(((riga0.match(/([\d,]+) L/) || [])[1] || "").replace(",", "."));
  dice(num(v0.xmin) === 0 && Math.abs(num(v0.xmax) - L0) < 0.05,
    `aperto su tutto, la larghezza va da 0 alla larghezza della riga del ritaglio (${L0})`, JSON.stringify({ xmin: v0.xmin, xmax: v0.xmax, L0 }));
  await pg.evaluate(() => { const e = document.getElementById("xmax"); e.value = "50"; e.dispatchEvent(new Event("input", { bubbles: true })); });
  const v1 = await voci();
  const riga1 = await pg.evaluate(() => document.getElementById("cropdim").textContent);
  const L1 = Number(((riga1.match(/([\d,]+) L/) || [])[1] || "").replace(",", "."));
  dice(Math.abs(num(v1.xmax) - L0 / 2) < 0.06 && Math.abs(num(v1.xmax) - L1) < 0.05,
    `⛔ spostato il cursore a metà, la sua voce segue: ${v1.xmax} (la riga del ritaglio dice ${L1} L)`, JSON.stringify({ xmax: v1.xmax, L1 }));
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 5;
console.log(`\nRisultato voce dei cursori del ritaglio di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le quattro righe sulla voce; resta verde solo «nessun errore di pagina» */
  const attesi = 4;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: col difetto rimesso cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
