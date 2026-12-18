/* IL FILE TRASCINATO SUL VISORE DEI RILIEVI (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-trascina.mjs [--porta=9513]
     node genesi-visore-trascina.mjs --controprova   (rimette i difetti: DEVE fallire)

   PERCHÉ ESISTE. Il visore (`apps/genesi/nuvola-poc.html`) apre un file anche lasciandolo sulla pagina, e nessun banco
   aveva mai fatto quel gesto: tutti passavano dal bottone «Carica». Fatto il 18/12, due difetti:
     · la cornice «lascialo qui» si spegneva a metà del trascinamento: passando da un elemento all'altro il browser
       manda prima l'ingresso nel nuovo e poi l'uscita dal vecchio, e l'uscita spegneva la cornice con il file ancora
       sopra la pagina. Ora si contano ingressi e uscite;
     · un testo o un collegamento lasciati sulla pagina non portano nessun file: non succedeva niente, e niente lo
       diceva. Ora la riga degli errori lo dice, e il file successivo la pulisce.

   CHE COSA PROVA: la cornice si accende sopra la pagina e si spegne quando il file è lasciato; il file lasciato si apre
   come col bottone; il testo lasciato si dice e non toglie il file già aperto; passando da un elemento all'altro la
   cornice resta accesa, e uscendo dalla pagina si spegne; il file dopo pulisce la frase; nessun errore di pagina.
   Gli eventi si mandano con un `DataTransfer` costruito nella pagina, nell'ordine in cui li manda il browser: un
   trascinamento vero dal sistema operativo, in un browser senza finestra, non si fa. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9513;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* I DIFETTI DA RIMETTERE: l'uscita che spegne la cornice senza contare, e il testo lasciato che non si dice */
const DIFETTI = [
  ["_dentro=Math.max(0, _dentro-1); if(!_dentro) drop.classList.remove('hot');", "drop.classList.remove('hot');"],
  ["if(f) loadFile(f); else $('err').textContent=NESSUN_FILE;", "if(f) loadFile(f);"],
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
const SEGNO = join(R, "__genesi-visore-trascina-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-trascina-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: il file trascinato sul visore dei rilievi${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !!document.getElementById("drop") && !!document.getElementById("err"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(800);

const stato = () => pg.evaluate(() => ({ info: document.getElementById("info").innerText.replace(/\s+/g, " "),
  err: document.getElementById("err").innerText, hot: document.getElementById("drop").classList.contains("hot") }));
/* manda gli eventi `tipi`, nell'ordine, sull'elemento `su`, con un file (nome, testo) o con un testo nudo */
const manda = (su, tipi, nome, testo) => pg.evaluate(([su, tipi, nome, testo]) => {
  const dt = new DataTransfer();
  if (nome) dt.items.add(new File([testo], nome, { type: "text/plain" })); else if (testo) dt.items.add(testo, "text/plain");
  const el = document.getElementById(su);
  for (const t of tipi) el.dispatchEvent(new DragEvent(t, { dataTransfer: dt, bubbles: true, cancelable: true }));
}, [su, tipi, nome, testo]);
const righe = Array.from({ length: 300 }, (_, i) => `${i % 20} ${Math.floor(i / 20)} ${(i % 7) * 0.1}`).join("\n");

if (!(await pg.evaluate(() => !!document.getElementById("drop")))) nonMisurati.push("il riquadro «trascina qui» (#drop) non c'è nella pagina");
else {
  await manda("drop", ["dragenter", "dragover"], "a.xyz", righe);
  const s0 = await stato();
  dice(s0.hot, "con un file sopra la pagina la cornice «lascialo qui» si accende", JSON.stringify(s0));
  await manda("drop", ["drop"], "a.xyz", righe);
  await pg.waitForFunction(() => /Elementi\s*300/.test(document.getElementById("info").innerText), null, { timeout: 10000 }).catch(() => {});
  const s1 = await stato();
  dice(/a\.xyz/.test(s1.info) && /Elementi 300/.test(s1.info) && !s1.hot && !s1.err,
    "il file lasciato si apre come col bottone (300 punti), e la cornice si spegne", JSON.stringify(s1));

  await manda("drop", ["dragenter", "dragover", "drop"], null, "un testo qualunque");
  await pg.waitForTimeout(300);
  const s2 = await stato();
  dice(/un testo o un collegamento non si aprono/.test(s2.err) && /Elementi 300/.test(s2.info) && !s2.hot,
    "⛔ un testo lasciato sulla pagina si dice (prima: niente), e il file già aperto resta", JSON.stringify(s2));

  /* dal riquadro alla riga sotto: ingresso nel nuovo PRIMA dell'uscita dal vecchio, come fa il browser */
  await manda("drop", ["dragenter"], "b.xyz", righe);
  await manda("info", ["dragenter"], "b.xyz", righe);
  await manda("drop", ["dragleave"], "b.xyz", righe);
  const s3 = await stato();
  dice(s3.hot, "⛔ passando da un elemento all'altro col file ancora sopra la pagina, la cornice resta accesa", JSON.stringify(s3));
  await manda("info", ["dragleave"], "b.xyz", righe);
  const s4 = await stato();
  dice(!s4.hot, "e uscendo dalla pagina (l'ultima uscita) si spegne", JSON.stringify(s4));

  await manda("drop", ["dragenter", "dragover", "drop"], "b.xyz", righe);
  await pg.waitForFunction(() => /b\.xyz/.test(document.getElementById("info").innerText), null, { timeout: 10000 }).catch(() => {});
  const s5 = await stato();
  dice(/b\.xyz/.test(s5.info) && !s5.err, "il file lasciato dopo si apre e pulisce la frase del testo", JSON.stringify(s5));
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 7;
console.log(`\nRisultato file trascinato sul visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono la riga del testo che si dice e quella della cornice che resta accesa; le altre cinque restano verdi */
  const attesi = 2;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: coi difetti rimessi cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
