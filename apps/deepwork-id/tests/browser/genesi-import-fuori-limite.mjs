/* GENESI — UNA VOLATA IMPORTATA CON VALORI FUORI DAI LIMITI LO DICE (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-import-fuori-limite.mjs [--porta=9859]
     node genesi-import-fuori-limite.mjs --controprova   (toglie la frase: DEVE cadere)

   PERCHÉ ESISTE. L'import di un `.volata.json` nel 3D stringe carica e profondità ai limiti del progetto (5–200 kg,
   6–18 m) — giusto — ma lo faceva in silenzio: un file con 250 kg per foro e 22 m di banco rientrava come 200 e 18,
   e il messaggio diceva solo «✓ Volata importata: 12 fori». È la famiglia del 10/12 (un valore che cambia senza che
   nessuno lo dica). Il limite resta; il messaggio adesso dice quale valore del file non è entrato e che cosa si usa.

   LE DOMANDE, a 1366×860 nel 3D:
     · un file con 250 kg e 22 m: il messaggio nomina tutt'e due («250 kg» → «200 kg», «22 m» → «18 m») e i campi
       del pannello dicono 200 e 18;
     · un file con 58 kg e 10 m: nessun avviso di limiti (un avviso che scatta sempre non avvisa);
     · un file con spalla 12 m, borraggio 0,2 m e inclinazione 45°: detti tutti e tre; e un diametro di 102,4 mm, che
       diventa 102 perché è un intero, non viene accusato;
     · (10/12, sera) un file con 180 fori su 6 file: la scena 3D è a una fila sola e ne disegna al massimo 24 — il
       messaggio diceva «180 fori» e basta. Ora dice quale fila mostra e quanti fori, e il pannello ne ha 24; sul
       file da 12 fori a una fila non dice niente in più;
     · (10/12, sera) un file a 3 file con 42 ms fra i fori e 65 fra le file: la scena usa 42 (prima la mediana su tutti
       i fori faceva 19 → 25); e un file con 35 ms fra i fori, che la scena non sa disegnare: il messaggio lo dice
       («uso 25 ms») invece di cambiarlo in silenzio;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9859;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la frase dei valori stretti tolta dal messaggio */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "+(_stretti.length?' — ⚠️ '+_stretti.join('; '):''));", ");"],
  /* il diametro arrotondato accusato di essere fuori dai limiti */
  [PAGINA, "Math.abs((intero?Math.round(v):v)-u)>1e-9", "Math.abs(v-u)>1e-9"],
  /* l'import del piano XML nel 2D: la frase dei valori stretti tolta */
  [PAGINA, "      +(_strettiXml.length ? ' — ⚠️ '+_strettiXml.join('; ') : ''),", "      +'',"],
  /* (10/12) la nota della scena tolta: «180 fori» e la scena ne mostra 24 senza una parola */
  [PAGINA, "+(_scena.nota?' — '+_scena.nota:'')", ""],
  /* (10/12) il passo letto da TUTTI i fori, e il passo fuori catalogo taciuto */
  [PAGINA, "    const ritardi = _scena.riga.map(", "    const ritardi = fori.map("],
  [PAGINA, "+(_passo.fuori?' — ⚠️ il passo fra i fori del file ('+gnum(_passo.letto,1)+' ms) non è fra quelli della scena (17, 25, 42, 65 ms): uso '+_passo.passo+' ms':'')", ""],
  /* (15/12) il ritardo vuoto letto come zero, e la virgola cancellata */
  ["apps/genesi/genesi-data.js", "  if (t === '') return null;\n  const n = numIt(t);", "  if (t === '') return 0;\n  const n = numIt(t);"],
  [PAGINA, "const sp=un==='°'?'':'\\u00a0';", "const sp=un==='°'?'':' ';"],
  [PAGINA, "['la spalla',numeroDiFile(geom.spalla_m,'m'),SPALLA,'m',2]", "['la spalla',parseFloat(geom.spalla_m),SPALLA,'m',2]"],
  ["apps/genesi/genesi-data.js", "  const n = numeroDiFile(v, 'ms');", "  const n = parseFloat(String(v == null ? '' : v).replace(/[^\\d.]/g, '')) || 0;   /* la lettura di prima, intera */"],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    let t = null;
    for (const [file, da, a] of DIFETTI) {
      if (!p.endsWith(file)) continue;
      if (t === null) t = corpo.toString("utf8");
      if (t.includes(da)) { colpiti.add(da); t = t.split(da).join(a); }
    }
    if (t !== null) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-import-limite-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-import-limite-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: l'import di una volata fuori dai limiti lo dice${CONTROPROVA ? " · controprova" : ""} ════════`);

const { writeFileSync: scrivi, mkdtempSync } = await import("node:fs");
const { tmpdir } = await import("node:os");
const TMP = mkdtempSync(join(tmpdir(), "genesi-import-limite-"));
const fileVolata = (kg, prof, geo, diam) => { const fori = []; for (let i = 0; i < 12; i++) fori.push({ id: "f1-" + (i + 1), x: i * 3.5, y: 3, kg, prof, ritardo: i * 42 });
  const f = join(TMP, `v-${kg}-${prof}-${geo ? "geo" : "base"}.volata.json`);
  scrivi(f, JSON.stringify({ schemaV: 2, volata: { fori, default: { carica_kg: kg, profondita_m: prof, diametro_mm: diam || 102, ritardo_ms: 42 },
    geometria: { spalla_m: 3, interasse_m: 3.5, file: 1, ...(geo || {}) } } }));
  return f; };
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { localStorage.setItem("genesiDisclaimerV1", "1"); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const x = [...document.querySelectorAll("#bottomnav button")].find((y) => y.dataset.scr === "sim"); if (x) x.click(); });
await pg.waitForTimeout(1500);
const importa = async (f) => {
  /* (10/12) ogni messaggio si registra mentre esce: un messaggio che arriva subito dopo (la «qualità ridotta» sotto
     carico) prendeva il posto di quello dell'import prima che il banco lo leggesse, e il caso risultava non misurato */
  await pg.evaluate(() => {
    document.querySelectorAll(".toast,#toast").forEach((t) => { t.textContent = ""; });
    window.__messaggi = [];
    if (!window.__toastAvvolto && typeof window.toast === "function") {
      const orig = window.toast; window.__toastAvvolto = true;
      window.toast = function (m) { try { window.__messaggi.push(String(m)); } catch (e) {} return orig.apply(this, arguments); };
    }
  });
  /* non un'attesa fissa: sotto carico 1,8 s non bastavano sempre, e la controprova cadeva una volta su due — si aspetta
     il messaggio dell'import (riuscito o fallito), fino a 10 s */
  await pg.setInputFiles("#fileIn", f);
  await pg.waitForFunction(() => /Volata importata|Import fallito/.test([...(window.__messaggi || []), ...[...document.querySelectorAll(".toast,#toast")].map((t) => t.textContent)].join(" ")), null, { timeout: 10000 }).catch(() => {});
  /* (15/12) numero e unità stanno uniti da uno spazio che non si spezza: le domande qui sotto leggono il testo con lo
     spazio normale, e `grezzo` resta per la sola prova che quello spazio ci sia */
  return pg.evaluate(() => ({ grezzo: [...(window.__messaggi || [])].join(" "), msg: [...(window.__messaggi || []).filter((m) => /Volata importata|Import fallito/.test(m)), ...[...document.querySelectorAll(".toast,#toast")].map((t) => t.textContent)].join(" ").replace(/\u00a0/g, " "),
    kg: (document.getElementById("pKg") || {}).value, prof: (document.getElementById("pProf") || {}).value }));
};
const a1 = await importa(fileVolata(250, 22));
if (!/Volata importata/.test(a1.msg)) nonMisurati.push(`il file da 250 kg non è stato importato («${a1.msg.slice(0, 120)}»)`);
else {
  dice(/carica del file \(250 kg\) è fuori dai limiti: uso 200 kg/.test(a1.msg) && /profondità del file \(22 m\) è fuori dai limiti: uso 18 m/.test(a1.msg),
    "⛔ 250 kg e 22 m: il messaggio dice che non sono entrati e che cosa si usa (200 kg, 18 m)", a1.msg);
  dice(a1.kg === "200" && a1.prof === "18", "e i campi del pannello dicono 200 e 18", `${a1.kg} / ${a1.prof}`);
}
const a2 = await importa(fileVolata(58, 10));
if (!/Volata importata/.test(a2.msg)) nonMisurati.push(`il file da 58 kg non è stato importato («${a2.msg.slice(0, 120)}»)`);
else {
  dice(!/fuori dai limiti/.test(a2.msg), "58 kg e 10 m: nessun avviso di limiti", a2.msg);
  dice(!/la scena/.test(a2.msg), "12 fori su una fila: la scena è il file, il messaggio non aggiunge niente", a2.msg);
}
/* e la geometria: spalla, borraggio e inclinazione fuori dai limiti si dicono; un diametro di 102,4 mm, che diventa 102
   perché il diametro è un intero, NON è «fuori dai limiti» */
const a3 = await importa(fileVolata(58, 10, { spalla_m: 12, borraggio_m: 0.2, inclinazione_gradi: 45 }, 102.4));
if (!/Volata importata/.test(a3.msg)) nonMisurati.push(`il file con la geometria fuori dai limiti non è stato importato («${a3.msg.slice(0, 120)}»)`);
else {
  dice(/spalla del file \(12 m\) è fuori dai limiti: uso 8 m/.test(a3.msg) && /borraggio del file \(0,2 m\) è fuori dai limiti: uso 0,5 m/.test(a3.msg)
    && /inclinazione del file \(45°\) è fuori dai limiti: uso 30°/.test(a3.msg), "⛔ spalla 12 m, borraggio 0,2 m e inclinazione 45°: detti, coi valori usati", a3.msg);
  dice(!/diametro del file/.test(a3.msg), "un diametro di 102,4 mm arrotondato a 102 non è «fuori dai limiti»", a3.msg);
}
/* (10/12) un file a sei file da trenta fori: la scena 3D è a una fila sola, e mostra al massimo 24 fori */
const fileSeiFile = (() => { const fori = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 30; i++) fori.push({ id: `f${r + 1}-${i + 1}`, x: i * 3.5, y: 3 + r * 3, kg: 58, prof: 10, ritardo: (i + r) * 42, fila: r + 1 });
  const f = join(TMP, "sei-file.volata.json");
  scrivi(f, JSON.stringify({ schemaV: 1, volata: { fori, default: { carica_kg: 58, profondita_m: 10, diametro_mm: 102, ritardo_ms: 42 }, geometria: { spalla_m: 3, interasse_m: 3.5, file: 6 } } }));
  return f; })();
const a4 = await importa(fileSeiFile);
if (!/Volata importata/.test(a4.msg)) nonMisurati.push(`il file a sei file non è stato importato («${a4.msg.slice(0, 120)}»)`);
else {
  const fori3d = await pg.evaluate(() => (document.getElementById("pFori") || {}).value);
  dice(/180 fori/.test(a4.msg) && /la scena 3D è a una fila sola e ne disegna al massimo 24: mostra i primi 24 dei 30 della prima delle 6 file/.test(a4.msg),
    "⛔ 180 fori su 6 file: il messaggio dice che la scena mostra la prima fila, e 24 fori dei suoi 30", a4.msg);
  dice(fori3d === "24", "e il pannello del 3D ha 24 fori", fori3d);
}
/* (10/12) il passo fra i fori: dalla fila che la scena mostra, e detto quando la scena non lo sa disegnare */
const filePassi = (h, f, nf) => { const fori = []; for (let r = 0; r < nf; r++) for (let i = 0; i < 10; i++) fori.push({ id: `f${r + 1}-${i + 1}`, x: i * 3.5, kg: 58, prof: 10, ritardo: i * h + r * f, ...(nf > 1 ? { fila: r + 1 } : {}) });
  const fl = join(TMP, `passi-${h}-${f}-${nf}.volata.json`);
  scrivi(fl, JSON.stringify({ schemaV: 1, volata: { fori, default: { carica_kg: 58, profondita_m: 10, diametro_mm: 102 }, geometria: { spalla_m: 3, interasse_m: 3.5, file: nf } } }));
  return fl; };
const a5 = await importa(filePassi(42, 65, 3));
if (!/Volata importata/.test(a5.msg)) nonMisurati.push(`il file a tre file 42/65 ms non è stato importato («${a5.msg.slice(0, 120)}»)`);
else {
  const rit = await pg.evaluate(() => (document.getElementById("pRit") || {}).value);
  dice(rit === "42" && !/il passo fra i fori/.test(a5.msg), "⛔ 3 file, 42 ms fra i fori e 65 fra le file: la scena usa 42 (prima: 25, la mediana mescolava le file)", `${rit} · ${a5.msg}`);
}
const a6 = await importa(filePassi(35, 0, 1));
if (!/Volata importata/.test(a6.msg)) nonMisurati.push(`il file a 35 ms non è stato importato («${a6.msg.slice(0, 120)}»)`);
else dice(/il passo fra i fori del file \(35 ms\) non è fra quelli della scena \(17, 25, 42, 65 ms\): uso 25 ms/.test(a6.msg),
  "⛔ un passo di 35 ms, che la scena non sa disegnare: il messaggio lo dice e dice che cosa usa", a6.msg);
/* ⏱️ 15/12 — il ritardo scritto come TESTO, come lo scrive il core («42ms», e vuoto per i fori senza): sette fori col
   ritardo e cinque vuoti in fondo. Letti «0 ms», i vuoti capovolgevano il verso di sparo; e «17,5ms» diventava 175. */
const fileTesto = (nome, rit) => { const fori = []; for (let i = 0; i < 12; i++) fori.push({ id: "f1-" + (i + 1), x: i * 3.5, y: 3, kg: 58, prof: 10, ritardo: rit(i) });
  const fl = join(TMP, nome + ".volata.json");
  scrivi(fl, JSON.stringify({ schemaV: 1, volata: { fori, default: { carica_kg: 58, profondita_m: 10, diametro_mm: 102 }, geometria: { spalla_m: 3, interasse_m: 3.5, file: 1 } } }));
  return fl; };
const a7 = await importa(fileTesto("core-vuoti", (i) => (i < 7 ? 42 * (i + 1) + "ms" : "")));
if (!/Volata importata/.test(a7.msg)) nonMisurati.push(`il file coi ritardi vuoti non è stato importato («${a7.msg.slice(0, 120)}»)`);
else {
  const dir = await pg.evaluate(() => (document.getElementById("pDir") || {}).value);
  dice(dir === "sx" && /5 fori della fila non hanno un ritardo che si legga: passo e verso vengono dagli altri/.test(a7.msg),
    "⛔ cinque fori senza ritardo in fondo alla fila: il verso resta da sinistra, e il messaggio li conta", `${dir} · ${a7.msg}`);
}
const a8 = await importa(fileTesto("virgola", (i) => String(17.5 * i).replace(".", ",") + "ms"));
if (!/Volata importata/.test(a8.msg)) nonMisurati.push(`il file a «17,5ms» non è stato importato («${a8.msg.slice(0, 120)}»)`);
else dice(/il passo fra i fori del file \(17,5 ms\)/.test(a8.msg), "⛔ «17,5ms» fra un foro e l'altro: il passo letto è 17,5 ms (prima 70)", a8.msg);
/* ⏱️ 15/12 — la geometria scritta come TESTO con la virgola: «12,5» e «0,2» erano 12 e 0 per `parseFloat` */
const a9 = await importa(fileVolata(58, 10, { spalla_m: "12,5", borraggio_m: "0,2" }));
if (!/Volata importata/.test(a9.msg)) nonMisurati.push(`il file con la geometria scritta come testo non è stato importato («${a9.msg.slice(0, 120)}»)`);
else dice(/spalla del file \(12,5 m\) è fuori dai limiti: uso 8 m/.test(a9.msg) && /borraggio del file \(0,2 m\) è fuori dai limiti: uso 0,5 m/.test(a9.msg),
  "⛔ spalla «12,5» e borraggio «0,2» scritti come testo: letti 12,5 e 0,2 (prima 12 e 0)", a9.msg);
if (/Volata importata/.test(a9.msg)) dice(/\(12,5\u00a0m\) è fuori dai limiti: uso 8\u00a0m/.test(a9.grezzo),
  "numero e unità non si separano andando a capo (spazio che non si spezza: sul telefono «uso 8» e «m» finivano su due righe)", a9.grezzo);
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
await ctx.close();

/* ⏱️ 10/12 — IL PIANO XML NEL 2D, stesso stringere muto: il piano lo scrive Genesi stessa (il bottone di export), poi
   gli si cambiano tre valori — ritardo fra le file 400 ms, inclinazione 45°, diametro 102,4 mm — e lo si rilegge */
{
  const ctx2 = await b.newContext({ viewport: { width: 1366, height: 860 } });
  const pg2 = await ctx2.newPage();
  const errori2 = []; pg2.on("pageerror", (e) => errori2.push(e.message));
  await pg2.addInitScript(() => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: { B: 3, S: 3.5, diam: 102,
      prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", incl: 12,
      sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 } }]));
    window.__usciti = []; const vero = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () { if (this.download) { window.__usciti.push({ nome: this.download, href: this.href }); return; } return vero.call(this); }; });
  await pg2.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg2.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg2.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg2.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg2.waitForTimeout(2500);
  await pg2.evaluate(() => { window.__usciti.length = 0; const x = document.getElementById("btn-innesco-xml"); if (x) x.click(); });
  await pg2.waitForFunction(() => window.__usciti.some((x) => /\.xml$/.test(x.nome)), null, { timeout: 10000 }).catch(() => {});
  const u = await pg2.evaluate(() => window.__usciti.find((x) => /\.xml$/.test(x.nome)));
  const xml = decodeURIComponent(((u && u.href) || "").split(",").slice(1).join(","));
  const mod = xml.replace(/(<HoleInclination[^>]*>)[^<]*/, "$145").replace(/(<HoleDiameter[^>]*>)[^<]*/, "$1102.4").replace(/(<RowDelay[^>]*>)[^<]*/, "$1400");
  if (!xml || mod === xml) nonMisurati.push("il piano XML non è uscito dal bottone, o non porta i tre valori da cambiare");
  else {
    await pg2.evaluate(() => document.querySelectorAll(".toast,#toast").forEach((t) => { t.textContent = ""; }));
    await pg2.setInputFiles("#fileXmlIn", { name: "piano.xml", mimeType: "application/xml", buffer: Buffer.from(mod, "utf8") });
    await pg2.waitForFunction(() => /Piano XML importato|Import XML fallito/.test([...document.querySelectorAll(".toast,#toast")].map((t) => t.textContent).join(" ")), null, { timeout: 10000 }).catch(() => {});
    const m = await pg2.evaluate(() => [...document.querySelectorAll(".toast,#toast")].map((t) => t.textContent).join(" "));
    if (!/Piano XML importato/.test(m)) nonMisurati.push(`il piano XML non è stato importato («${m.slice(0, 120)}»)`);
    else {
      dice(/ritardo fra le file del file \(400 ms\) è fuori dai limiti: uso 300 ms/.test(m) && /inclinazione del file \(45°\) è fuori dai limiti: uso 30°/.test(m),
        "⛔ piano XML nel 2D: ritardo fra le file 400 ms e inclinazione 45° detti, coi valori usati", m);
      dice(!/diametro del file/.test(m), "piano XML: il diametro di 102,4 mm arrotondato a 102 non è accusato", m);
    }
  }
  dice(errori2.length === 0, "piano XML: nessun errore di pagina", errori2[0]);
  await ctx2.close();
}

await b.close(); srv.close();
const ATTESE = 18;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato import fuori dai limiti di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 1 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: senza la frase il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
