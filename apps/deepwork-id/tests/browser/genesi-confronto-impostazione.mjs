/* GENESI — IL CONFRONTO A/B: LA RIGA «IMPOSTAZIONE» E LA DATA DELLO SCATTO SI LEGGONO.
     node genesi-confronto-impostazione.mjs [--porta=9007]
     node genesi-confronto-impostazione.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 dal percorso vero: una volata salvata, riaperta, «Salva come A», «Salva come B», «Confronta
   A/B», «Esporta confronto (CSV)». La riga «Impostazione» era composta incollando i numeri così come sono:
     · con una maglia a decimali: «2.75×3.25 m · Ø102 · 12.5 m», col punto;
     · col diametro illeggibile: «3×3.5 m · Ønull · 10 m»; con la profondità rovinata: «… · abc m» — sullo
       schermo E nel file;
     · e in testa alle colonne la data dello scatto in forma tecnica («2026-11-29 02:52»).
   Adesso la riga la compone `impostazioneVolata` nel modulo: ogni pezzo è un numero all'italiana, o dice che
   non si legge.

   ⚠️ LA PRECONDIZIONE: se la tabella del confronto non compare o il file non esce, il caso va fra i NON MISURATI
   e il banco non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: con la SPALLA illeggibile non c'è una pianta e «Salva come A» si rifiuta, a
   ragione: quel caso qui non si può costruire (lo prova `run-kpi` sulla funzione). Gli scatti salvati PRIMA
   portano la riga com'era: non si riscrive il passato. Nel file la data resta in forma tecnica, di proposito:
   è un file, e chi lo apre con un altro programma la ordina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9007;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [MODULO, `    maglia:impostazioneVolata(D2) };`, `    maglia:B+'×'+S+' m · Ø'+D2.diam+' · '+D2.prof+' m' };`],
  [PAGINA, `font-size:11px">'+_rEsc(gdata(A.ts))+'</span></div>'`, `font-size:11px">'+A.ts+'</span></div>'`],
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
const SEGNO = join(R, "__genesi-cmp-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-cmp-${process.pid}`)).text();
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
const CASI = [
  ["una maglia coi decimali", { B: 2.75, S: 3.25, prof: 12.5 }, "2,75×3,25 m · Ø102 · 12,5 m", "virgola"],
  ["il diametro illeggibile", { diam: null }, "3×3,5 m · diametro non leggibile · 10 m", "parole"],
  ["la profondità rovinata («abc»)", { prof: "abc" }, "3×3,5 m · Ø102 · profondità non leggibile", "parole"],
];

console.log(`\n════════ Genesi: la riga «Impostazione» del confronto A/B${CONTROPROVA ? " · controprova" : ""} ════════`);

const tuttiErrori = [];
for (const [nome, q, attesa, segno] of CASI) {
  const cx = await b.newContext({ viewport: { width: 430, height: 900 }, locale: "it-IT", acceptDownloads: true });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => tuttiErrori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, { ...D, ...q });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(900);
  await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 12000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
  await pg.waitForTimeout(3000);
  for (const id of ["cmpSaveA", "cmpSaveB"]) { await pg.evaluate((i) => document.getElementById(i).click(), id); await pg.waitForTimeout(450); }
  await pg.evaluate(() => document.getElementById("cmpShow").click());
  const su = await pg.waitForFunction(() => { const g = document.querySelector("#cmpBody > div"); return g && [...g.children].some((x) => x.textContent.trim() === "Impostazione"); }, null, { timeout: 8000 }).then(() => true).catch(() => false);
  if (!su) { nonMisurati.push(`con ${nome} la tabella del confronto non è comparsa`); await cx.close(); continue; }
  const v = await pg.evaluate(() => { const c = [...document.querySelector("#cmpBody > div").children].map((x) => x.textContent.replace(/\s+/g, " ").trim()), i = c.indexOf("Impostazione");
    return { testaA: c[1], testaB: c[2], a: c[i + 1], b: c[i + 2], testo: document.getElementById("cmpBody").innerText }; });
  const scarico = pg.waitForEvent("download", { timeout: 8000 }).catch(() => null);
  await pg.evaluate(() => document.getElementById("cmpExport").click());
  const f = await scarico, csv = f ? readFileSync(await f.path(), "utf8") : null;
  if (csv === null) { nonMisurati.push(`con ${nome} il file del confronto non è uscito`); await cx.close(); continue; }
  const rigaCsv = csv.split(/\r?\n/).find((r) => r.startsWith("Maglia;")) || "";
  dice(v.a === attesa && v.b === attesa && !/\b(null|undefined|NaN)\b/.test(v.testo),
    `⛔ ${nome}: sullo schermo la riga «Impostazione» dice «${attesa}», e nella tabella non c'è nessuna parola del codice`, JSON.stringify([v.a, v.b]), segno);
  dice(rigaCsv === `Maglia;${attesa};${attesa}` && !/\b(null|undefined|NaN)\b/.test(csv),
    `⛔ ${nome}: nel file del confronto la riga è la stessa dello schermo, senza parole del codice`, rigaCsv, segno);
  if (nome === CASI[0][0])
    dice(/^A \d{2}\/\d{2}\/\d{4} alle \d{2}:\d{2}$/.test(v.testaA) && /^B \d{2}\/\d{2}\/\d{4} alle \d{2}:\d{2}$/.test(v.testaB) && /^\uFEFFKPI;A \(\d{4}-\d{2}-\d{2} \d{2}:\d{2}\);B \(/.test(csv),
      "in testa alle colonne la data dello scatto è scritta all'italiana («29/11/2026 alle 02:52»; prima: «2026-11-29 02:52») — nel file resta tecnica, di proposito, e il file apre col segno UTF-8 che fa leggere gli accenti a Excel (decisione 36)", JSON.stringify([v.testaA, v.testaB, csv.split(/\r?\n/)[0]]), "data");
  await cx.close();
}
dice(tuttiErrori.length === 0, "nessun errore di pagina nei tre casi", tuttiErrori[0]);

const ATTESE = 8;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato riga «Impostazione» del confronto di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 per caso × 3, la data, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["virgola", "parole", "data"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
