/* LO STESSO FILE SCELTO DI NUOVO NEL VISORE DEI RILIEVI (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-stesso-file.mjs [--porta=9515]
     node genesi-visore-stesso-file.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Il browser manda «change» a un campo file solo se la scelta è DIVERSA da quella che il campo ricorda.
   Il visore (`apps/genesi/nuvola-poc.html`) non svuotava il campo dopo averlo letto: scegliere di nuovo lo stesso
   rilievo — per ricominciare dopo un ritaglio, o dopo averne lasciato un altro sulla pagina — apriva la finestra del
   sistema e poi non succedeva niente. Tutti i campi file della pagina di Genesi lo svuotano già; il visore no.

   CHE COSA PROVA: il file scelto col bottone si apre; dopo la lettura il campo è VUOTO (è la condizione perché il
   browser rimandi «change» per lo stesso file); scelto un altro file e poi di nuovo il primo, si riapre il primo;
   nessun errore di pagina.
   ⚠️ Il limite, dichiarato: Playwright manda «change» a ogni `setInputFiles`, anche con lo stesso file, quindi la
   riapertura da sola passerebbe anche col difetto. La prova che distingue è quella sul campo vuoto: è lo stato che il
   browser vero guarda per decidere. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9515;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* IL DIFETTO DA RIMETTERE: il campo file che non si svuota dopo la lettura */
const DIFETTI = [
  ["const f=e.target.files[0]; e.target.value=''; if(f) loadFile(f);", "const f=e.target.files[0]; if(f) loadFile(f);"],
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
const SEGNO = join(R, "__genesi-visore-stesso-file-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-stesso-file-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: lo stesso file scelto di nuovo nel visore dei rilievi${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !!document.getElementById("file") && !!document.getElementById("info"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(800);

const info = () => pg.evaluate(() => document.getElementById("info").innerText.replace(/\s+/g, " "));
const righe = (n) => Array.from({ length: n }, (_, i) => `${i % 20} ${Math.floor(i / 20)} ${(i % 7) * 0.1}`).join("\n");
const scegli = (nome, n) => pg.setInputFiles("#file", { name: nome, mimeType: "text/plain", buffer: Buffer.from(righe(n)) });
const aperto = (nome, n) => pg.waitForFunction(([nome, n]) => {
  const t = document.getElementById("info").innerText.replace(/\s+/g, " ");
  return t.includes(nome) && new RegExp("Elementi " + n + "\\b").test(t);
}, [nome, n], { timeout: 10000 }).then(() => true, () => false);

if (!(await pg.evaluate(() => !!document.getElementById("file")))) nonMisurati.push("il campo file del bottone «Carica» (#file) non c'è nella pagina");
else {
  await scegli("a.xyz", 300);
  const a1 = await aperto("a.xyz", 300);
  dice(a1, "il file scelto col bottone si apre (300 punti)", await info());
  const v = await pg.evaluate(() => document.getElementById("file").value);
  dice(v === "", "⛔ dopo la lettura il campo file è vuoto: scegliere di nuovo lo stesso file fa ripartire la lettura (prima: il campo ricordava il file e il browser taceva)", v);

  await scegli("b.xyz", 200);
  const b1 = await aperto("b.xyz", 200);
  await scegli("a.xyz", 300);
  const a2 = await aperto("a.xyz", 300);
  dice(b1 && a2, "scelto un altro file e poi di nuovo il primo, si riapre il primo", await info());
  const v2 = await pg.evaluate(() => document.getElementById("file").value);
  dice(v2 === "", "⛔ e anche dopo la seconda lettura il campo resta vuoto", v2);
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 5;
console.log(`\nRisultato stesso file nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le due righe del campo vuoto; le altre tre restano verdi (Playwright manda «change» comunque) */
  const attesi = 2;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: col difetto rimesso cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
