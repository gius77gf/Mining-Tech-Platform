/* IL CURSORE DEL RITAGLIO NON ASPETTA IL CONTO DEI PUNTI (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-ritaglio-fluido.mjs [--porta=9516]
     node genesi-visore-ritaglio-fluido.mjs --controprova   (rimette i difetti: DEVE fallire)
     node genesi-visore-ritaglio-fluido.mjs --controprova --difetto=1   (solo quelli indicati, contati da 0)

   PERCHÉ ESISTE. Nel visore dei rilievi (`apps/genesi/nuvola-poc.html`) ogni passo di un cursore del ritaglio rifaceva
   il conto dei punti e il volume scorrendo TUTTA la nuvola (fino a 700.000 punti): 70–120 ms a passo su questa
   macchina, 300–550 ms con un telefono lento simulato (CPU ×4). Trascinando, il ritaglio andava a scatti. Ora il
   cursore aggiorna subito la scatola e le misure, la riga dice che il conto è da rifare, e il conto si fa quando il
   cursore si ferma (0,2 s) — o subito, se si lascia la pagina prima.

   CHE COSA PROVA, su una nuvola di 300.000 punti:
     · caricato il file, la riga porta subito punti e volume;
     · subito dopo un passo del cursore la scatola è già quella nuova e la riga dice che il conto è da rifare (non
       il numero vecchio, che con la scatola spostata sarebbe falso);
     · dieci passi costano in media meno di 15 ms ciascuno (prima ~40 ms su questa macchina, senza rallentarla);
     · fermo il cursore, la riga porta il conto nuovo, minore di quello di tutta la nuvola, e il rilievo salvato per
       la Home porta lo stesso numero;
     · lasciando la pagina subito dopo un passo, il rilievo salvato porta già il ritaglio nuovo;
     · cambiando la cella il volume si rifà subito (l'evento non deve finire nel parametro «veloce»);
     · (18/12, dopo) mentre il conto è in sospeso la riga tiene l'altezza che aveva — la frase d'attesa è più corta e
       il bottone «Esporta» sotto saltava di una riga a ogni pausa del dito — e il conto libera l'altezza;
     · (18/12, dopo) «Ritaglio vuoto: allarga i cursori» se ne va appena il ritaglio cambia (restava in rosso accanto
       a «400 punti»);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9516;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* I DIFETTI DA RIMETTERE: il cursore che rifà tutto il conto a ogni passo, l'uscita dalla pagina che non chiude il
   conto rimasto in sospeso, e la cella che passa l'evento come «veloce».
   ⚠️ Il primo rimette il conto a ogni passo SENZA argomenti: con `updateCrop` nudo l'evento finirebbe nel parametro
   «veloce» e il conto non si farebbe mai — che è il terzo difetto, non il primo (visto alla prima controprova). */
const TUTTI = [
  ["$(id).addEventListener('input', ritaglioMosso)", "$(id).addEventListener('input', ()=>updateCrop())"],
  ["addEventListener('pagehide', contaRitaglioOra);", ""],
  ["$('cella').addEventListener('change', ()=>updateCrop());", "$('cella').addEventListener('change', updateCrop);"],
  ["if(!cd.style.minHeight) cd.style.minHeight=cd.getBoundingClientRect().height+'px';", ""],
  ["$('cropdim').innerHTML=_misure+cntTxt+volTxt; $('cropdim').style.minHeight='';", "$('cropdim').innerHTML=_misure+cntTxt+volTxt;"],
  ["  if($('err').textContent===RITAGLIO_VUOTO) $('err').textContent='';", ""],
];
/* le righe che ogni difetto fa cadere: il conto a ogni passo fa cadere la riga «da rifare», il tempo, e l'uscita
   dalla pagina (il rilievo porta già il numero nuovo PRIMA di uscire); l'uscita senza conto fa cadere l'uscita; la
   cella fa cadere la cella */
const CADONO = [["riga", "tempo", "uscita"], ["uscita"], ["cella"], ["altezza"], ["libera"], ["vuoto"]];
/* col primo difetto il cursore non passa più dalla parte veloce: l'altezza non si fissa e non si libera, quindi il
   quarto e il quinto, messi insieme a lui, non fanno cadere niente */
const SPENTI_DAL_PRIMO = new Set([3, 4]);
const SCELTI = ((process.argv.find((a) => a.startsWith("--difetto=")) || "").split("=")[1] || "").split(",").filter(Boolean).map(Number);
const IDX = SCELTI.length ? SCELTI : TUTTI.map((_, i) => i);
const DIFETTI = IDX.map((i) => TUTTI[i]);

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
const SEGNO = join(R, "__genesi-visore-ritaglio-fluido-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-ritaglio-fluido-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: il cursore del ritaglio non aspetta il conto dei punti${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !!document.getElementById("file") && !!document.getElementById("xmin"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(800);
await pg.evaluate(() => { try { localStorage.removeItem("genesiNuvole"); } catch (e) {} });

const N = 300000, lato = Math.ceil(Math.sqrt(N)), righe = [];
for (let i = 0; i < N; i++) { const x = i % lato, y = Math.floor(i / lato); righe.push(`${x * 0.1} ${y * 0.1} ${Math.sin(x / 30) * 3 + Math.cos(y / 40) * 2}`); }
await pg.setInputFiles("#file", { name: "fronte.xyz", mimeType: "text/plain", buffer: Buffer.from(righe.join("\n")) });
const caricato = await pg.waitForFunction(() => /punt[oi]<\/b>/.test(document.getElementById("cropdim").innerHTML) && /volume ≈/.test(document.getElementById("cropdim").textContent),
  null, { timeout: 120000 }).then(() => true, () => false);

/* il numero di punti nella riga del ritaglio, o null se la riga non ne porta */
const PUNTI = (t) => { const m = String(t).match(/([\d.]+) punt[oi]/); return m ? Number(m[1].replace(/\./g, "")) : null; };
const ultimoRecord = "(() => { try { const a = JSON.parse(localStorage.getItem('genesiNuvole') || '[]'); return a[a.length - 1] || null; } catch (e) { return null; } })()";

if (!caricato) nonMisurati.push("la nuvola di 300.000 punti non si è aperta con la riga del ritaglio completa: la scena del banco non c'è");
else {
  const r0 = await pg.evaluate(() => document.getElementById("cropdim").textContent.replace(/\s+/g, " "));
  const tutti = PUNTI(r0);
  dice(tutti === N && /volume ≈/.test(r0), `caricato il file, la riga porta subito punti (${N}) e volume`, r0);

  /* un passo: xmax a 60, letto nello STESSO giro del gestore */
  const p1 = await pg.evaluate(() => { const e = document.getElementById("xmax"), prima = window._crop.x1, cd = document.getElementById("cropdim");
    const hPrima = cd.getBoundingClientRect().height;
    e.value = "60"; e.dispatchEvent(new Event("input", { bubbles: true }));
    return { prima, dopo: window._crop.x1, riga: cd.textContent.replace(/\s+/g, " "), hPrima, hDopo: cd.getBoundingClientRect().height }; });
  dice(p1.dopo < p1.prima && /li conto appena il cursore si ferma/.test(p1.riga) && PUNTI(p1.riga) === null,
    "⛔ subito dopo un passo del cursore la scatola è già quella nuova e la riga dice che il conto è da rifare (prima: rifaceva tutto il conto prima di lasciar andare il cursore)", JSON.stringify(p1));

  dice(Math.abs(p1.hDopo - p1.hPrima) < 0.5,
    `⛔ mentre il conto è in sospeso la riga del ritaglio tiene la sua altezza: ${p1.hPrima} → ${p1.hDopo} px (prima: la frase d'attesa la accorciava e il bottone sotto saltava)`,
    JSON.stringify({ hPrima: p1.hPrima, hDopo: p1.hDopo }));

  const tempi = await pg.evaluate(() => { const e = document.getElementById("xmin"), out = [];
    for (let v = 2; v <= 20; v += 2) { e.value = String(v); const t0 = performance.now(); e.dispatchEvent(new Event("input", { bubbles: true })); out.push(performance.now() - t0); }
    return out; });
  const media = tempi.reduce((a, x) => a + x, 0) / tempi.length;
  dice(media < 15, `⛔ dieci passi del cursore costano in media meno di 15 ms ciascuno su ${N} punti: ${media.toFixed(1)} ms`, tempi.map((x) => x.toFixed(1)).join(" "));

  await pg.waitForTimeout(900);
  const p2 = await pg.evaluate((q) => ({ riga: document.getElementById("cropdim").textContent.replace(/\s+/g, " "), rec: eval(q), minH: document.getElementById("cropdim").style.minHeight }), ultimoRecord);
  const n2 = PUNTI(p2.riga);
  dice(n2 !== null && n2 > 0 && n2 < tutti && /volume ≈/.test(p2.riga) && p2.rec && p2.rec.puntiRitaglio === n2,
    `fermo il cursore, la riga porta il conto nuovo (${n2} punti su ${tutti}) e il rilievo salvato per la Home lo stesso numero`,
    JSON.stringify({ riga: p2.riga.slice(0, 160), puntiRitaglio: p2.rec && p2.rec.puntiRitaglio }));

  dice(p2.minH === "", "⛔ fatto il conto, la riga libera l'altezza che teneva (se no non si accorcerebbe più quando il conto è più corto)", JSON.stringify({ minHeight: p2.minH }));

  /* lasciare la pagina subito dopo un passo: il conto rimasto in sospeso si fa lì */
  const p3 = await pg.evaluate((q) => { const e = document.getElementById("xmax"); e.value = "40"; e.dispatchEvent(new Event("input", { bubbles: true }));
    const subito = eval(q); window.dispatchEvent(new Event("pagehide")); return { primaDiUscire: subito && subito.puntiRitaglio, dopo: (eval(q) || {}).puntiRitaglio }; }, ultimoRecord);
  dice(p3.primaDiUscire === n2 && Number.isFinite(p3.dopo) && p3.dopo < n2,
    "⛔ lasciando la pagina subito dopo un passo, il rilievo salvato per la Home porta già il ritaglio nuovo (non quello di prima)", JSON.stringify(p3));

  /* la cella: un evento «change» che non deve finire nel parametro «veloce» */
  const p4 = await pg.evaluate(() => { const s = document.getElementById("cella"), o = [...s.options].find((x) => x.value && x.value !== s.value);
    if (!o) return null; s.value = o.value; s.dispatchEvent(new Event("change", { bubbles: true }));
    return document.getElementById("cropdim").textContent.replace(/\s+/g, " "); });
  if (p4 === null) nonMisurati.push("la tendina della cella non ha una seconda voce da scegliere");
  else dice(/volume ≈/.test(p4) && PUNTI(p4) !== null && !/li conto appena/.test(p4),
    "⛔ cambiando la cella il volume si rifà subito (l'evento passato come «veloce» faceva saltare il conto)", p4);

  /* il ritaglio vuoto: «Esporta» lo dice, e appena il ritaglio cambia la frase se ne va (letta nello stesso giro) */
  await pg.evaluate(() => { for (const [id, v] of [["xmin", "51"], ["xmax", "51"]]) { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); } });
  await pg.waitForTimeout(600);
  await pg.click("#export").catch(() => {}); await pg.waitForTimeout(300);
  const p5 = await pg.evaluate(() => { const err = document.getElementById("err"), prima = err.textContent, e = document.getElementById("xmax");
    e.value = "90"; e.dispatchEvent(new Event("input", { bubbles: true })); return { prima, dopo: err.textContent }; });
  dice(/Ritaglio vuoto/.test(p5.prima) && p5.dopo === "",
    "⛔ «Ritaglio vuoto» se ne va appena si allarga il ritaglio (prima: restava in rosso accanto ai punti contati)", JSON.stringify(p5));
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 10;
console.log(`\nRisultato cursore del ritaglio nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const attesi = new Set(IDX.filter((i) => !(IDX.includes(0) && SPENTI_DAL_PRIMO.has(i))).flatMap((i) => CADONO[i])).size;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: coi difetti rimessi cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
