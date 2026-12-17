/* IL VISORE LEGGE UNA NUVOLA GRANDE SENZA FERMARE LA PAGINA (16/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-lettore.mjs [--porta=9406]
     node genesi-visore-lettore.mjs --controprova   (i due difetti: DEVE cadere)
     node genesi-visore-lettore.mjs --controprova --difetto=1   (il lavoratore non parte: la lettura torna nella pagina)
     node genesi-visore-lettore.mjs --controprova --difetto=2,3 (una lettura superata torna a sostituire la più recente:
                                                                 le due guardie insieme, perché una sola regge da sé)
     node genesi-visore-lettore.mjs --controprova --difetto=3   (una lettura superata non ferma il lavoratore: la nuova aspetta in fila)

   PERCHÉ ESISTE. Una nuvola da drone di qualche milione di punti si leggeva nella pagina: secondi (decine sul telefono)
   in cui niente rispondeva, e Android propone di chiudere una pagina che non risponde. Dal 16/12 la lettura si fa in un
   lavoratore a parte (`nuvola-lettore.js`) con le stesse funzioni, e la pagina resta viva.
   LE DOMANDE. (1) la nuvola arriva intera e uguale: i punti mostrati e il totale del file sono quelli di una lettura
   fatta in `node` con le stesse funzioni; (2) durante la lettura la pagina non resta ferma: il blocco più lungo
   (`longtask`) è sotto il 60% della lettura misurata in `node` sullo stesso file — chi blocca davvero la pagina
   impiega TUTTO il tempo della lettura; (3) un file senza punti dice perché (dal 17/12 la frase di `nuvolaSenzaPunti`;
   prima era «nessun punto letto»), e un file che il
   lettore rifiuta dice la stessa frase di prima (il LAZ), passando dal lavoratore.
   La controprova punta il lavoratore a un file che non c'è: la pagina deve leggere da sola (la nuvola arriva lo
   stesso: è il ripiego) e il blocco lungo deve tornare — cioè cade solo la domanda (2), ed è giusto così. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9406;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: il lavoratore che non parte (la pagina legge da sola, come prima del 16/12) */
const TUTTI = [
  ["new Worker(new URL('./nuvola-lettore.js', import.meta.url)", "new Worker(new URL('./nuvola-lettore-assente.js', import.meta.url)", "apps/genesi/nuvola-poc.html"],
  /* 2 (16/12, dalla revisione): la lettura superata da una più recente torna a sostituirla quando finisce */
  ["      const p = await leggiFuoriPagina(f.name, buf);\n      if(superata()) return;\n", "      const p = await leggiFuoriPagina(f.name, buf);\n", "apps/genesi/nuvola-poc.html"],
  /* 3 (16/12, dalla seconda revisione): una lettura superata non ferma il lavoratore, e il file nuovo aspetta in fila */
  ["if(_inAttesa.size) fermaLettore();", "", "apps/genesi/nuvola-poc.html"],
];
/* `--difetto=2,3`: più difetti insieme. Dal 16/12 il 2 da solo NON fa cadere niente, ed è giusto: la lettura superata
   ha due guardie indipendenti (il controllo dopo la lettura, e il lavoratore fermato — il 3), e il danno vero si vede
   solo togliendo tutto lo strato. */
const SOLO = ((process.argv.find((a) => a.startsWith("--difetto=")) || "").split("=")[1] || "").split(",").map(Number).filter(Boolean);
const DIFETTI = SOLO.length ? SOLO.map((k) => TUTTI[k - 1]) : TUTTI;

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    /* ogni difetto si applica al SUO file */
    let t = corpo.toString("utf8"), toccato = false;
    for (const [a, b, f] of DIFETTI) {
      if (!p.endsWith(f || "apps/genesi/genesi.html")) continue;
      if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); toccato = true; }
    }
    if (toccato) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che trova la porta occupata e la RIUSA non fallisce, misura la copia
   di qualcun altro. */
const SEGNO = join(R, "__genesi-visore-lettore-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-lettore-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

/* la nuvola di prova, e la lettura di riferimento in `node` con le stesse funzioni */
const N = 1500000;
let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const parti = []; for (let i = 0; i < N; i++) parti.push((rnd() * 200).toFixed(3) + " " + (rnd() * 100).toFixed(3) + " " + (rnd() * 30).toFixed(3));
const TESTO = parti.join("\n"); parti.length = 0;
const { parseXYZ, nuvolaSenzaPunti } = await import(join(R, "apps/genesi/pointcloud.js"));
const t0 = performance.now(); const rif = parseXYZ(TESTO); const tNode = performance.now() - t0;

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => { prove++; if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

const pg = await b.newPage({ viewport: { width: 1280, height: 800 } });
const err = []; pg.on("pageerror", (e) => err.push(e.message));
await pg.addInitScript(() => { window.__lunghi = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lunghi.push(e.duration); }).observe({ type: "longtask", buffered: true }); });
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(1500);
const info = () => pg.evaluate(() => ({ info: document.getElementById("info").innerText, err: document.getElementById("err").textContent }));
const attendi = async (pred, ms = 60000) => { const fine = Date.now() + ms; let x; while (Date.now() < fine) { x = await info(); if (pred(x)) return x; await pg.waitForTimeout(200); } return x; };

console.log(`\n════════ Genesi: il visore legge una nuvola grande senza fermare la pagina${CONTROPROVA ? " · controprova" : ""} ════════`);
await pg.evaluate(() => { window.__lunghi = []; });
/* ⚠️ il file si passa DA DISCO: passato come dati, Playwright lo ricostruisce dentro la pagina (`atob` di 50 MB) e quel
   blocco — 3,2 s, misurato col profilo — è suo, non di Genesi: copriva la differenza fra le due letture. */
const FILE = join(tmpdir(), `genesi-visore-lettore-${process.pid}.xyz`); writeFileSync(FILE, TESTO);
const tScelta = Date.now();
await pg.setInputFiles("#file", FILE);
const mentre = (await info()).info;
const fine = await attendi((x) => !/Lettura/.test(x.info) && (x.info.length > 0 || x.err.length > 0));
const msGrande = Date.now() - tScelta;
const lunghi = await pg.evaluate(() => window.__lunghi.slice());
const massimo = Math.max(0, ...lunghi);
const numeri = (fine.info.match(/[\d.]+/g) || []).map((x) => +x.replace(/\./g, ""));
console.log(`  [misura] ${N} punti · lettura in node ${Math.round(tNode)} ms · blocco più lungo della pagina ${Math.round(massimo)} ms (${lunghi.length} blocchi)`);
dice(!fine.err && numeri.includes(rif.count) && numeri.includes(rif.total), `la nuvola arriva come la legge node: ${rif.count} punti mostrati di ${rif.total}`, fine.info.slice(0, 200) + " " + fine.err);
const MB = Buffer.byteLength(TESTO) / 1048576;
dice(/^Lettura di un file da [\d,]+ MB…$/.test(mentre) && Math.abs(+mentre.match(/([\d,]+) MB/)[1].replace(",", ".") - MB) < 0.06, `mentre legge dice quanto è grande il file («${mentre}», il file è ${MB.toFixed(1)} MB)`, mentre);
/* ⏱️ 16/12 — LA SOGLIA ERA «UN TERZO», SCELTA A OCCHIO, E CADEVA IN MEZZO AI VALORI SANI. Anche col lavoratore la pagina
   fa un blocco suo: costruisce la scena dei 500.000 punti mostrati (`placeCloud`), e quello non dipende da chi legge.
   Misurato: da sano il rapporto blocco/lettura è stato 0,19 · 0,20 · 0,25 · 0,28 · 0,34 — e il giro 31 ha accusato il
   prodotto su 468 ms contro 463, con altri banchi accesi sulla stessa macchina. Col difetto rimesso il rapporto è 1,36,
   e NON può scendere sotto 1: chi legge dentro la pagina la blocca per tutta la lettura, più la scena. Il 60% sta fra le
   due famiglie con margine da tutt'e due le parti; non è più permissivo verso il difetto, che resta oltre il doppio. */
dice(massimo < tNode * 0.6, `⛔ durante la lettura la pagina non resta ferma: il blocco più lungo (${Math.round(massimo)} ms) è sotto il 60% della lettura (${Math.round(tNode)} ms; da sano è fra il 19 e il 34%, col difetto oltre il 100%)`, massimo);
/* ⛔ L'ULTIMO FILE SCELTO VINCE: la nuvola grande, e subito dopo una da tre punti. Quando la grande finisce di leggersi
   sullo schermo deve restare la piccola. Senza il controllo restava la grande (misurato con la controprova). */
/* ⚠️ un'ALTRA copia col suo nome: scegliere di nuovo lo stesso file non fa partire niente (il campo non cambia), e la
   prima stesura di questa prova misurava la nuvola caricata prima — verde col difetto rimesso. */
const FILE2 = FILE.replace(/\.xyz$/, "-bis.xyz"); writeFileSync(FILE2, TESTO);
await pg.setInputFiles("#file", FILE2);
/* 600 ms: il file è già passato al lavoratore (letto dal disco in ~50 ms) e la lettura (~1,3 s) non è finita. Prima,
   lo ferma il controllo dopo la lettura dal disco — l'altra metà della stessa difesa: misurato, con 150 ms la
   controprova non distingueva. */
await pg.waitForTimeout(600);
console.log(`  [misura] quando si sceglie la piccola, il visore dice: «${(await info()).info.replace(/\s+/g, " ").slice(0, 60)}»`);
/* un OBJ di tre vertici: si legge NELLA pagina (non dal lavoratore, che lavora in fila), quindi finisce prima della grande */
await pg.setInputFiles("#file", { name: "piccola.obj", mimeType: "text/plain", buffer: Buffer.from("v 1 2 3\nv 4 5 6\nv 7 8 10\n") });
await pg.waitForTimeout(Math.max(4000, tNode * 3));
const dopo = await info();
const nDopo = (dopo.info.match(/[\d.]+/g) || []).map((x) => +x.replace(/\./g, ""));
dice(/piccola\.obj/.test(dopo.info) && nDopo.includes(3) && !nDopo.includes(rif.total), `⛔ scelta una nuvola grande e subito dopo una piccola, quando la grande finisce resta la piccola («${dopo.info.replace(/\s+/g, " ").slice(0, 90)}»)`, dopo.info);
/* ⛔ UNA LETTURA SUPERATA FERMA IL LAVORATORE: di nuovo la grande, e dopo 300 ms una .xyz piccola — che passa anche lei
   dal lavoratore. Senza fermarlo la piccola aspetterebbe in fila la fine della grande (su un telefono, decine di
   secondi); fermandolo ne parte uno fresco e la piccola arriva subito. La soglia si ricava dalla lettura della grande misurata
   in QUESTA pagina (metà di quello che le resterebbe in fila): misurato 218 ms con la correzione, 1.249 e 1.495 senza. */
const ATTESA = 300;
await pg.setInputFiles("#file", FILE);
await pg.waitForTimeout(ATTESA);
const FILE3 = FILE.replace(/\.xyz$/, "-piccola.xyz"); writeFileSync(FILE3, "1 2 3\n4 5 6\n7 8 10\n");
const tPiccola = Date.now();
await pg.setInputFiles("#file", FILE3);
const arrivata = await attendi((x) => /piccola\.xyz/.test(x.info), 30000);
const msPiccola = Date.now() - tPiccola;
console.log(`  [misura] la piccola .xyz scelta mentre la grande si legge arriva dopo ${msPiccola} ms (la grande, da sola, ${msGrande} ms nella pagina: in fila arriverebbe dopo circa ${msGrande - ATTESA} ms)`);
dice(/piccola\.xyz/.test(arrivata.info) && msPiccola < (msGrande - ATTESA) / 2, `⛔ la piccola non aspetta in fila la grande: arriva in ${msPiccola} ms, sotto la metà dei ${msGrande - ATTESA} che le resterebbero in fila`, arrivata.info);
await pg.waitForTimeout(Math.max(3000, tNode * 2));
dice(/piccola\.xyz/.test((await info()).info), "e quando la grande avrebbe finito, sullo schermo resta la piccola", (await info()).info);
const TESTO_VUOTO = "# niente\nsolo testo\n";   // 17/12: la frase attesa la dà il modulo, non si ricopia qui
await pg.setInputFiles("#file", { name: "vuota.xyz", mimeType: "text/plain", buffer: Buffer.from(TESTO_VUOTO) });
const vuota = await attendi((x) => x.err.length > 0, 15000);
dice(vuota.err === "Errore: " + nuvolaSenzaPunti(parseXYZ(TESTO_VUOTO)) && /l’unica riga scritta non ha tre numeri/.test(vuota.err),
  "un file senza punti dice perché (la riga che non è un punto) e com'è fatta una riga, passando dal lavoratore", vuota.err);
const laz = Buffer.alloc(400); laz.write("LASF", 0); laz[104] = 0x83;
await pg.setInputFiles("#file", { name: "rilievo.laz", mimeType: "application/octet-stream", buffer: laz });
const compresso = await attendi((x) => x.err.length > 0, 15000);
dice(/LAZ/.test(compresso.err) && /^Errore: /.test(compresso.err), "e la frase con cui il lettore rifiuta un LAZ arriva dal lavoratore com'era", compresso.err);
dice(err.length === 0, "la pagina non solleva errori", err.slice(0, 2));
if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato il suo pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close(); srv.close(); try { unlinkSync(FILE); unlinkSync(FILE2); unlinkSync(FILE3); } catch (e) {}
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
