/* GENESI — IL FILE DEL RITAGLIO DICE CHE COSA CONTIENE (11/12).
     node genesi-visore-ritaglio.mjs [--porta=9943]
     node genesi-visore-ritaglio.mjs --controprova   (la pagina torna a esportare alla cieca: DEVE cadere)

   PERCHÉ ESISTE. «Esporta ritaglio (.xyz)» del visore scriveva i punti DISEGNATI. Su un rilievo più grande del tetto
   di disegno (`MAXPTS`, 700.000) sono un punto ogni N del file, e né il file né la pagina lo dicevano: chi riapriva il
   ritaglio altrove aveva una frazione della nuvola credendo di averla tutta. Il colore del file si perdeva, e per una
   superficie ogni vertice usciva tante volte quanti i triangoli che lo toccano. Adesso il testo lo compone
   `testoRitaglio` (pointcloud.js, provata in run-pointcloud) e accanto al bottone una nota dice che cosa c'è.
   QUI si preme il bottone vero e si apre il file che esce.
   ⚠️ Il tetto di disegno è ABBASSATO A 1.000 dal server di questo banco (nella sola risposta, mai sul file): così il
   campione si vede con 3.000 punti invece di 700.000. È una scena costruita, e lo dice.
   LE DOMANDE:
     · nuvola colorata da 3.000 punti georeferenziati → il file ha i 1.000 punti mostrati, col colore 0…255 del file e le
       coordinate vere; la nota dice «1 ogni 3» e «3.000 in tutto»;
     · nuvola senza colore → tre colonne, nessuna nota (il rilievo è intero);
     · superficie OBJ → ogni vertice una volta sola, e la nota dice che i triangoli non ci sono. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9943;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* la scena: il tetto di disegno abbassato (sempre, anche nella passata sana) */
const SCENA = [["apps/genesi/pointcloud.js", "export const MAXPTS = 700000;", "export const MAXPTS = 1000;"]];
/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la pagina esporta senza colore, senza campione, senza superficie */
const PAGINA = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [PAGINA, "if(campione.coloreDelFile) col=obj.geometry.attributes.color.array;", ""],
  [PAGINA, "step:obj.isPoints?campione.step:1, total:campione.total, superficie });", "step:1, total:campione.total, superficie:false });"],
];
const colpiti = new Set(), scena = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  const qui = SCENA.concat(CONTROPROVA ? DIFETTI : []).filter(([file]) => p.endsWith(file));
  if (qui.length) {
    let t = corpo.toString("utf8");
    for (const d of qui) { const [, a, b] = d; if (t.includes(a)) { (SCENA.includes(d) ? scena : colpiti).add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-ritaglio-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ritaglio-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

/* ---- i file ---- */
const colorata = Array.from({ length: 3000 }, (_, i) => `${(4500000 + (i % 60) * 0.5).toFixed(3)} ${(650000 + Math.floor(i / 60) * 0.5).toFixed(3)} ${(300 + (i % 7) * 0.3).toFixed(3)} ${120 + (i % 3)} 90 60`).join("\n");
const grigia = Array.from({ length: 400 }, (_, i) => `${(i % 20) * 0.5} ${Math.floor(i / 20) * 0.5} ${(i % 5) * 0.2}`).join("\n");
/* una griglia 10×10 di vertici, 162 triangoli: ogni vertice interno ne tocca sei */
const vObj = [], fObj = [];
for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) vObj.push(`v ${i} ${j} ${((i * j) % 4) * 0.5}`);
for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const a = j * 10 + i + 1; fObj.push(`f ${a} ${a + 1} ${a + 11}`, `f ${a} ${a + 11} ${a + 10}`); }
const superficie = vObj.join("\n") + "\n" + fObj.join("\n") + "\n";

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: il file del ritaglio dice che cosa contiene${CONTROPROVA ? " · controprova" : ""} ════════`);
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://fonts.googleapis.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
const pronto = await pg.waitForFunction(() => document.getElementById("file") && document.getElementById("export"), null, { timeout: 15000 }).then(() => true, () => false);

async function esporta(nome, testo) {
  await pg.evaluate(() => { document.getElementById("err").textContent = ""; document.getElementById("info").textContent = ""; document.getElementById("file").value = ""; });
  await pg.setInputFiles("#file", { name: nome, mimeType: "text/plain", buffer: Buffer.from(testo) });
  const aperto = await pg.waitForFunction(() => /Triangoli|Elementi/.test(document.getElementById("info").innerText) && getComputedStyle(document.getElementById("crop")).display !== "none", null, { timeout: 15000 }).then(() => true, () => false);
  if (!aperto) { nonMisurati.push(`${nome}: il visore non l'ha aperto, o il ritaglio non è comparso`); return null; }
  await pg.waitForTimeout(400);
  const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 10000 }).catch(() => null), pg.click("#export")]);
  if (!dl) { nonMisurati.push(`${nome}: premuto «Esporta ritaglio», nessun file è uscito`); return null; }
  const percorso = await dl.path();
  /* 18/12 — la prima riga nomina le colonne (X Y Z, e Red Green Blue col colore): il lettore di testo di PDAL la pretende */
  const [testa, ...righe] = readFileSync(percorso, "utf8").split("\n").filter(Boolean);
  const nota = await pg.evaluate(() => document.getElementById("exportNota").textContent);
  const info = await pg.evaluate(() => document.getElementById("info").innerText.replace(/\n/g, " | "));
  return { testa, righe, nota, info };
}

if (!pronto) nonMisurati.push("il visore non si è aperto");
else {
  dice(scena.size === SCENA.length, `la scena c'è: il tetto di disegno abbassato a 1.000 nella risposta del server`);
  const c = await esporta("rilievo-colorato.xyz", colorata);
  if (c) {
    const campi = c.righe.map((r) => r.split(" "));
    const vere = campi.every((f) => +f[0] >= 4500000 && +f[0] < 4500030 && +f[1] >= 650000 && +f[1] < 650030 && +f[2] >= 300 && +f[2] < 302);
    dice(c.testa === "X Y Z Red Green Blue" && c.righe.length === 1000 && vere, `nuvola da 3.000 punti con tetto a 1.000: sotto la riga dei nomi, il file ha i 1.000 punti mostrati, alle coordinate vere`, `${c.testa} · ${c.righe.length} righe · ${c.righe[0]}`);
    dice(campi.every((f) => f.length === 6 && +f[3] >= 120 && +f[3] <= 122 && f[4] === "90" && f[5] === "60"), `⛔ il colore del file esce com'era (0…255), non si perde`, c.righe[0]);
    dice(/Nel file ci sono i 1\.000 punti mostrati: 1 ogni 3 di quelli del rilievo \(3\.000 in tutto\)/.test(c.nota), `⛔ accanto al bottone una nota dice che è un campione, e di quanto`, c.nota || "(nessuna nota)");
  }
  const g = await esporta("rilievo-grigio.xyz", grigia);
  if (g) {
    dice(g.testa === "X Y Z" && g.righe.length === 400 && g.righe.every((r) => r.split(" ").length === 3), `nuvola intera senza colore: «X Y Z» e 400 righe a tre colonne (la scala per quota non è un dato)`, `${g.testa} · ${g.righe.length} · ${g.righe[0]}`);
    dice(g.nota === "", `e nessuna nota, perché il rilievo è intero`, g.nota);
  }
  const m = await esporta("gradone.obj", superficie);
  if (m) {
    dice(m.testa === "X Y Z" && m.righe.length === 100 && new Set(m.righe).size === 100, `⛔ superficie OBJ di 100 vertici e 162 triangoli: 100 righe, ogni vertice una volta sola`, `${m.righe.length} righe, ${new Set(m.righe).size} diverse`);
    dice(/100 vertici della superficie[\s\S]*i triangoli non ci sono/.test(m.nota), `e la nota dice che sono i vertici, non i triangoli`, m.nota || "(nessuna nota)");
  }
}
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 9;
console.log(`\nRisultato ritaglio del visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* 18/12: 4 → 5 — senza il colore anche la riga dei nomi cambia («X Y Z» invece di «X Y Z Red Green Blue»), e la riga dei 1.000 punti lo vede */
  const buona = colpiti.size === DIFETTI.length && ko === 5 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: con la pagina che esporta alla cieca cadono la riga dei nomi, colore, nota del campione, vertici ripetuti e loro nota ✔" : `✗ CONTROPROVA FALLITA: attesi 5 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
