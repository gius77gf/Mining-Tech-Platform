/* GENESI — LA HOME: LE FRASI DEI PONTI, SCRITTE DAL PERCORSO VERO.
     node genesi-home-ponti-frasi.mjs [--porta=9004]
     node genesi-home-ponti-frasi.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 premendo DAVVERO i bottoni che scrivono i ponti — «Esporta piano di carico» e «Esporta per
   Sentinella», due volte ciascuno su una volata salvata e riaperta — e tornando alla Home a leggere il riquadro
   «Ponti con le altre app». Con un record solo la frase reggeva; con due:
       «2 volate previste scritte su questo computer · l'ultimo del 10/12/2026»
     · il genere era sbagliato (una volata, una lavorazione: «l'ultima»);
     · per Sentinella era sbagliato anche il senso: quella data è il giorno PREVISTO della volata (l'unica data
       che il record porta), non il giorno in cui è stata scritta — qui la volata del 3 dicembre viene scritta
       DOPO quella del 10, e la frase citava il 10 chiamandolo «l'ultimo».

   ⚠️ LA PRECONDIZIONE: se uno dei quattro file non esce, o la Home non mostra le tre righe, il banco lo dichiara
   fra i NON MISURATI e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: le due lavorazioni della nuvola (riga «Terra») sono SEMINATE nella forma che
   il visore scrive (`genesi-visore-rilievo` prova che la scrive così); piani e volate previste li scrivono i
   bottoni veri. Si prova il lavoro da soli sul computer, non dentro un'organizzazione. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9004;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [MODULO, `["una volata prevista scritta", "volate previste scritte"], ["per il", "l'ultima per il"]),`, `["una volata prevista scritta", "volate previste scritte"], ["del", "l'ultimo del"]),`],
  [MODULO, `["una lavorazione scritta", "lavorazioni scritte"], ["del", "l'ultima del"]),`, `["una lavorazione scritta", "lavorazioni scritte"], ["del", "l'ultimo del"]),`],
];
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-ponti-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ponti-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const NUVOLE = [
  { nome: "fronte-nord.las", puntiMostrati: 250000, puntiTotali: 3000000, data: "2026-08-01 14:32", volume: "1234", puntiRitaglio: 41230 },
  { nome: "fronte-sud.las", puntiMostrati: 88000, puntiTotali: 88000, data: "2026-08-02 09:05", volume: "950", puntiRitaglio: 12040 },
];

console.log(`\n════════ Genesi: le frasi dei ponti nella Home${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 430, height: 900 }, acceptDownloads: true });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(([dd, nv]) => { localStorage.setItem("genesiDisclaimerV1", "1");
  if (!localStorage.getItem("genesiVolate")) { localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); localStorage.setItem("genesiNuvole", JSON.stringify(nv.slice(0, 1))); } }, [D, NUVOLE]);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(900);
await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 12000 }).catch(() => {});

const premi = async (id) => { const d = pg.waitForEvent("download", { timeout: 9000 }).catch(() => null);
  await pg.evaluate((i) => { const e = document.getElementById(i); if (e) e.click(); }, id); const f = await d; await pg.waitForTimeout(700); return f ? f.suggestedFilename() : null; };
const perSentinella = async (data) => { await pg.evaluate(() => document.getElementById("sentOpen").click());
  await pg.waitForFunction(() => document.getElementById("sent-data"), null, { timeout: 6000 }).catch(() => {});
  await pg.evaluate((dd) => { const d = document.getElementById("sent-data"); if (!d) return; d.value = dd; d.dispatchEvent(new Event("input", { bubbles: true })); d.dispatchEvent(new Event("change", { bubbles: true })); }, data);
  const f = await premi("sentExport"); await pg.evaluate(() => document.getElementById("sentClose").click()); await pg.waitForTimeout(300); return f; };
const apri = async () => { await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {}); await pg.waitForTimeout(3200); };
const home = async () => { await pg.evaluate(() => document.querySelector('#bottomnav button[data-scr="home"]').click()); await pg.waitForTimeout(1200);
  return pg.evaluate(() => { const lista = document.getElementById("hgPonti"), lr = lista.getBoundingClientRect();
    return { righe: Object.fromEntries([...lista.querySelectorAll(".hg-item")].map((x) => [x.querySelector("b").textContent, x.querySelector("small").textContent])),
      dentro: [...lista.querySelectorAll(".hg-item")].every((x) => { const q = x.getBoundingClientRect(), s = x.querySelector("small"), rg = document.createRange(); rg.selectNodeContents(s); const tr = rg.getBoundingClientRect();
        return q.left >= lr.left - 1 && q.right <= lr.right + 1 && tr.right <= q.right + 1 && tr.bottom <= q.bottom + 1; }),
      testo: lista.innerText, corpo: document.documentElement.scrollWidth + "/" + innerWidth }; }); };

/* PRIMO GIRO: un piano, una volata prevista (per il 10 dicembre); una lavorazione della nuvola già c'è */
await apri();
const f1 = await premi("btn-piano-csv"); await pg.waitForTimeout(3600);
const f2 = await perSentinella("2026-12-10");
const uno = await home();
/* SECONDO GIRO: si cambia il borraggio (un altro piano) e si manda un'altra volata, prevista PRIMA (3 dicembre) ma scritta DOPO */
await pg.evaluate((nv) => localStorage.setItem("genesiNuvole", JSON.stringify(nv)), NUVOLE);
await apri();
await pg.locator("#dStem").scrollIntoViewIfNeeded().catch(() => {}); await pg.fill("#dStem", "2,4").catch(() => {}); await pg.locator("#dStem").blur().catch(() => {}); await pg.waitForTimeout(800);
const f3 = await premi("btn-piano-csv"); await pg.waitForTimeout(3600);
const f4 = await perSentinella("2026-12-03");
const due = await home();
await pg.setViewportSize({ width: 320, height: 900 }); await pg.waitForTimeout(300);
const stretto = await home();

const file = [f1, f2, f3, f4];
/* il giorno in cui i piani sono stati scritti si legge da ciò che il bottone ha SALVATO, non dall'orologio del
   banco: a cavallo della mezzanotte i due non coinciderebbero, e il banco accuserebbe una frase giusta */
const oggi = await pg.evaluate(() => { try { const a = JSON.parse(localStorage.getItem("genesiPiani") || "[]"), q = String((a[a.length - 1] || {}).quando || ""), m = /^(\d{4})-(\d{2})-(\d{2}) /.exec(q); return m ? m[3] + "/" + m[2] + "/" + m[1] : "?"; } catch (e) { return "?"; } });
if (file.some((x) => !x)) nonMisurati.push("non sono usciti tutti e quattro i file (" + JSON.stringify(file) + "): i bottoni che scrivono i ponti non hanno fatto il loro lavoro");
else if (Object.keys(uno.righe).length !== 3 || Object.keys(due.righe).length !== 3) nonMisurati.push("la Home non mostra le tre righe dei ponti");
else {
  dice(errori.length === 0 && !/\b(null|undefined|NaN|Invalid Date)\b/.test(uno.testo + due.testo) && f2 === "genesi_volata_per_sentinella_2026-12-10.csv" && f4 === "genesi_volata_per_sentinella_2026-12-03.csv",
    "nessun errore di pagina, quattro file usciti dai bottoni veri, nessuna parola del codice nel riquadro", JSON.stringify([errori[0], file]));
  dice(uno.righe.Sentinella === "una volata prevista scritta su questo computer · per il 10/12/2026",
    "⛔ una volata prevista: la data è il giorno PREVISTO, e la frase lo dice («per il 10/12/2026»; prima: «del 10/12/2026», come se fosse il giorno in cui è stata scritta)", uno.righe.Sentinella, "prevista");
  dice(uno.righe.Campo === `un piano di carico scritto su questo computer · del ${oggi}` && uno.righe.Terra === "una lavorazione scritta su questo computer · del 01/08/2026",
    "un piano e una lavorazione: «del» col giorno in cui sono stati scritti (il piano oggi)", JSON.stringify([uno.righe.Campo, uno.righe.Terra]));
  dice(due.righe.Sentinella === "2 volate previste scritte su questo computer · l'ultima per il 10/12/2026",
    "⛔ due volate previste: «l'ultimA per il 10/12/2026» (prima: «l'ultimo del») — ed è quella col giorno più lontano, anche se quella del 3 dicembre è stata scritta dopo", due.righe.Sentinella, "genere-sent");
  dice(due.righe.Campo === `2 piani di carico scritti su questo computer · l'ultimo del ${oggi}` && due.righe.Terra === "2 lavorazioni scritte su questo computer · l'ultima del 02/08/2026",
    "⛔ due piani: «l'ultimO del»; due lavorazioni: «l'ultimA del» (prima: «l'ultimo» anche per le lavorazioni)", JSON.stringify([due.righe.Campo, due.righe.Terra]), "genere-terra");
  dice(due.dentro && due.corpo === "430/430" && stretto.dentro && stretto.corpo === "320/320" && JSON.stringify(stretto.righe) === JSON.stringify(due.righe),
    "a 430 e a 320 px le tre righe stanno nel riquadro e si leggono intere, e la pagina non scorre di lato", JSON.stringify([due.dentro, due.corpo, stretto.dentro, stretto.corpo]));
}

const ATTESE = 6;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato frasi dei ponti nella Home di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["prevista", "genere-sent", "genere-terra"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
