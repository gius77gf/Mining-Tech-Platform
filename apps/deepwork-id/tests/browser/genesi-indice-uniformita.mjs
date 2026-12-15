/* GENESI — L'INDICE DI UNIFORMITÀ NON SI INVENTA: x20 e x80 con un ingresso illeggibile
   ─────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-indice-uniformita.mjs [--porta=8985]
     node genesi-indice-uniformita.mjs --controprova   (rimette i difetti nella risposta HTTP:
                                                        le righe mirate DEVONO cadere, e allora esce 0)

   PERCHÉ ESISTE. Misurato il 28/11 aprendo una volata salvata con la carica scritta a mano e UN
   valore illeggibile. La pagina all'apertura lo dice — «un valore non si legge: diametro … finché
   manca, i numeri che dipendono da lui restano "non calcolabile" invece di essere inventati» — e
   poi, premendo i due bottoni che fanno uscire un documento:
     · diametro illeggibile        → CSV e foglio: «6 / 28 / 93 cm», «calcolata (Kuz-Ram / Rosin-Rammler)»
                                     (la volata sana dà 13 / 28 / 50): `14·B/diam` va a infinito e il
                                     clamp che viene dopo lo chiude sul MINIMO dell'indice. Un clamp
                                     non è una guardia;
     · borraggio illeggibile       → foglio: «Non calcolabile — . », CSV con la ragione VUOTA;
     · sottoperforazione illeggib. → «12 / 28 / 53 cm» dichiarati calcolati (contata zero da un `||0`).
   E, stesso giorno, nelle righe dei DATI DI PROGETTO dello stesso foglio: la sottoperforazione illeggibile
   stampata «0 m» e l'inclinazione illeggibile stampata «0°» — «fora verticale» — dove ogni altro dato scrive «—».
   Cioè la pagina smentiva la propria promessa, su un file che si archivia e su un foglio che si
   porta in cava. La cura è `indiceUniformita` nel modulo (una formula sola per i numeri della volata
   e per la simulazione 3D); questo banco tiene chiuso l'AGGANCIO: i bottoni veri, i file veri.

   ⚠️ PERCHÉ «CARICA A MANO». Con la carica automatica (`kgAuto`) il difetto non esce: senza diametro
   o senza borraggio la carica stessa non si può derivare, diventa illeggibile e spegne tutto il
   resto. Il caso che morde è chi ha scritto i suoi chili: il banco lo costruisce NEI DATI
   (`localStorage`, la chiave che l'app scrive da sé) e ci arriva dalla via vera: Home → «Apri».

   ⚠️ LA PRECONDIZIONE: se la volata non si apre nel 2D la domanda non ha senso. Il caso finisce fra
   i NON MISURATI e il banco non esce zero: un soggetto non misurato non è un soggetto a posto.

   La controprova rimette i difetti nella RISPOSTA HTTP del modulo (il file su disco non si tocca) e
   pretende che cadano proprio le righe che li guardano: una per il diametro, una per la
   sottoperforazione, una per la ragione del borraggio. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8985;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci]. I primi due insieme rifanno il clamp sul
   diametro com'era (`+null` fa 0, `14·B/0` fa infinito, e nessuno lo ferma). */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [MODULO, `H = num(o.H), d = num(o.diam), stem = num(o.stem);`, `H = num(o.H), d = +o.diam, stem = num(o.stem);`],
  [MODULO, `  if (!(d > 0)) parti.push(INDICE_SENZA_CONTO.diametro);\n`, ``],
  [MODULO, `const sub = (o.sub === undefined) ? 0 : num(o.sub);`, `const sub = +o.sub || 0;`],
  /* 06/12: la ragione passa da `conCausaCarica` (la carica automatica nomina il campo vero), il ripiego sull'indice è lo stesso */
  [MODULO, `_cF=conCausaCarica(_fk.che||_ind.che, _fk.come||_ind.come, _auto)`, `_cF=conCausaCarica(_fk.che, _fk.come, _auto)`],
  /* le due righe dei DATI DI PROGETTO che stampavano uno zero al posto di un valore illeggibile */
  [MODULO, `cifreFedeli(_seAssenteZero(D2.sub))`, `cifreFedeli(D2.sub||0)`],   // 15/12: il foglio scrive i parametri con le loro cifre
  [MODULO, `_inclFoglio(_seAssenteZero(D2.incl))`, `_inclFoglio(D2.incl||0)`],   // 02/12: la riga passa da `_inclFoglio`
  /* la riconciliazione che decide sulla bandiera della curva invece che sulla mediana che usa */
  [PAGINA, `+(prev.x50===null?'<div id="ric-x50-manca"`, `+(!k.fragCalcolabile?'<div id="ric-x50-manca"`],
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

/* il contrassegno col proprio pid, riletto DAL SERVER: una porta già occupata e riusata misura la copia di un altro */
const SEGNO = join(R, "__genesi-indice-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-indice-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 260))}` : ""}`); }
};

const DESIGN = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9,
  esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false,
  ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300,
  perRow: 12, file: 1 };

/* apre una volata salvata e fa uscire i due documenti; `ritocca` cambia il progetto salvato */
async function documenti(nome, ritocca) {
  const pg = await b.newPage({ viewport: { width: 430, height: 950 }, acceptDownloads: true });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  const d = { ...DESIGN }; ritocca(d);
  await pg.addInitScript((dd) => {
    localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "12 fori", design: dd }]));
    window.open = () => ({ document: { write: (h) => { window.__doc = (window.__doc || "") + h; }, close() {} }, focus() {}, print() {} });
  }, d);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());   // senza rete vera l'import resterebbe appeso
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => {
    const l = document.getElementById("loginBtn"); if (l) l.click();
    const c = document.getElementById("consensoOk");
    if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
  });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).then(() => true).catch(() => false);
  if (!aperta) { nonMisurati.push(`${nome} (la volata non si è aperta nel 2D)`); await pg.close(); return null; }
  await pg.waitForTimeout(600);
  const apertura = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((t) => t.textContent.trim()).join(" | "));
  /* la riconciliazione (previsto vs reale): la riga di x50, l'avviso, e lo scarto con una misura scritta */
  await pg.evaluate(() => { const o = document.getElementById("riconOpen"); if (o) { o.scrollIntoView({ block: "center" }); o.click(); } });
  await pg.waitForFunction(() => document.getElementById("ric-x50") && getComputedStyle(document.getElementById("riconModal")).display !== "none", null, { timeout: 8000 }).catch(() => {});
  const ricon = await pg.evaluate(() => {
    const m = document.getElementById("riconModal"); if (!m || getComputedStyle(m).display === "none" || !document.getElementById("ric-x50")) return null;
    const campo = document.getElementById("ric-x50"), riga = campo ? campo.parentElement.previousElementSibling : null;
    if (campo) { campo.value = "30"; campo.dispatchEvent(new Event("input", { bubbles: true })); campo.dispatchEvent(new Event("change", { bubbles: true })); }
    const out = { previsto: riga ? riga.textContent.replace(/\s+/g, " ").trim() : null, avviso: !!document.getElementById("ric-x50-manca"),
      testoAvviso: (document.getElementById("ric-x50-manca") || {}).textContent || "", scarto: (document.getElementById("ric-d-x50") || {}).textContent || "" };
    m.style.display = "none"; return out; });
  let csv = null;
  try {
    const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 8000 }), pg.evaluate(() => document.getElementById("btn-scheda-csv")?.click())]);
    csv = readFileSync(await dl.path(), "utf8");
  } catch (e) { csv = null; }
  await pg.evaluate(() => { window.__doc = null; document.getElementById("btn-report")?.click(); });
  await pg.waitForFunction(() => window.__doc && window.__doc.includes("Frammentazione x20"), null, { timeout: 8000 }).catch(() => {});
  const cella = await pg.evaluate(() => {
    const dd = window.__doc || "", i = dd.indexOf("Frammentazione x20"); if (i < 0) return null;
    const j = dd.indexOf("MIC (carica", i);
    return dd.slice(i, j < 0 ? i + 600 : j).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").replace("Frammentazione x20 / x50 / x80", "").trim();
  });
  /* le righe dei dati di progetto: etichetta → valore, come le legge chi ha il foglio in mano */
  const progetto = await pg.evaluate(() => { const o = {}; for (const tr of new DOMParser().parseFromString(window.__doc || "", "text/html").querySelectorAll("tr")) {
    const td = [...tr.children].map((x) => x.textContent.replace(/\s+/g, " ").trim()); if (td.length === 2 && td[0] && !(td[0] in o)) o[td[0]] = td[1]; } return o; });
  await pg.close();
  if (csv === null || cella === null) { nonMisurati.push(`${nome} (${csv === null ? "il CSV della scheda non è uscito" : "il foglio non ha la riga della frammentazione"})`); return null; }
  const righe = Object.fromEntries(csv.split("\n").map((r) => r.replace(/\r$/, "")).filter((r) => r.includes(";")).map((r) => { const i = r.indexOf(";"); return [r.slice(0, i), r.slice(i + 1)]; }));
  return { apertura, errori, cella, progetto, ricon,
    x: [righe["X20 (cm)"], righe["X50 (cm)"], righe["X80 (cm)"]], esito: righe["Esito frammentazione"] || "", perche: righe["Perche la frammentazione non e calcolabile"] || "" };
}

console.log(`\n════════ Genesi: l'indice di uniformità non si inventa${CONTROPROVA ? " · controprova" : ""} ════════`);

/* 0 — il controllo: la volata sana, con la carica a mano */
const sana = await documenti("la volata sana", () => {});
if (sana) {
  dice(sana.errori.length === 0, "volata sana: nessun errore di pagina", sana.errori[0]);
  dice(sana.x.join("/") === "13/28/50" && /^calcolata/.test(sana.esito) && sana.perche === "", "volata sana: il CSV della scheda dice 13 / 28 / 50 cm, «calcolata», nessuna ragione", JSON.stringify([sana.x, sana.esito, sana.perche]));
  dice(/^13 \/ 28 \/ 50 cm/.test(sana.cella), "volata sana: e il foglio stampabile dice lo stesso", sana.cella);
}

/* 1-3 — i tre ingressi illeggibili: la promessa all'apertura, e i due documenti che la mantengono */
const CASI = [
  ["diametro", "diam", "diametro", /diametro del foro non è un numero leggibile/, "6 / 28 / 93", "diam"],
  ["borraggio", "stem", "borraggio", /borraggio non è un numero leggibile/, null, "stem"],
  ["sottoperforazione", "sub", "sottoperforazione", /sottoperforazione non è un numero leggibile/, "12 / 28 / 53", "sub"],
];
for (const [nome, chiave, parola, ragione, inventata, segno] of CASI) {
  console.log(`\n· ${nome} illeggibile, carica a mano`);
  const r = await documenti(`${nome} illeggibile`, (d) => { d[chiave] = null; });
  if (!r) continue;
  dice(r.errori.length === 0, `${nome}: nessun errore di pagina`, r.errori[0]);
  dice(r.apertura.includes("un valore non si legge: " + parola) && /restano «non calcolabile»/.test(r.apertura),
    `${nome}: all'apertura la pagina lo NOMINA e promette «non calcolabile»`, r.apertura);
  dice(r.x[0] === "" && r.x[2] === "" && r.esito === "x50 calcolata (Kuz-Ram), x20 e x80 non calcolabili",
    `⛔ ${nome}: nel CSV x20 e x80 sono VUOTI e l'esito dice quale metà c'è — «x50 calcolata; x20 e x80 non calcolabili»${inventata ? ` (prima: «${inventata} cm», «calcolata»)` : ""}`, JSON.stringify([r.x, r.esito]), segno + "-numeri");
  dice(r.x[1] === "28", `${nome}: x50 resta 28 — la mediana di Kuznetsov non dipende da lui`, r.x[1]);
  dice(ragione.test(r.perche), `⛔ ${nome}: e il CSV dice PERCHÉ, nominando il campo${inventata ? "" : " (prima: ragione vuota)"}`, r.perche, segno + "-ragione");
  dice(/^— \/ 28 \/ — cm x20 e x80 non calcolabili — /.test(r.cella) && ragione.test(r.cella) && !/— \. /.test(r.cella + " ") && !/\d+ \/ \d+ \/ \d+ cm/.test(r.cella),
    `⛔ ${nome}: il foglio stampabile scrive «— / 28 / — cm», poi «x20 e x80 non calcolabili —» con la stessa ragione, e nessuna terna di numeri`, r.cella, segno + "-foglio");
  /* ⛔ E LA RICONCILIAZIONE, che usa SOLO la mediana: sullo scatto del 28/11 diceva «X50 pezzatura — 28 cm» e subito sotto
     «La pezzatura prevista non c’è… lo scostamento non si calcola». La mediana c'è: niente avviso, e lo scarto esce. */
  if (!r.ricon) nonMisurati.push(`${nome} illeggibile (la riconciliazione non si è aperta)`);
  else dice(/28 cm/.test(r.ricon.previsto || "") && r.ricon.avviso === false && /\+2/.test(r.ricon.scarto) && /%/.test(r.ricon.scarto),
    `⛔ ${nome}: la riconciliazione mostra «28 cm», NON dice «la pezzatura prevista non c’è», e con 30 cm misurati lo scarto si calcola`, JSON.stringify(r.ricon), segno + "-ricon");
}

/* 3-ter — quando la mediana NON c'è davvero (manca la carica) l'avviso della riconciliazione resta, con la sua ragione */
{
  console.log("\n· la carica per foro illeggibile: lì la mediana non c'è, e la riconciliazione lo dice");
  const rk = await documenti("carica illeggibile", (d) => { d.kg = null; });
  if (rk) {
    if (!rk.ricon) nonMisurati.push("carica illeggibile (la riconciliazione non si è aperta)");
    else dice(rk.ricon.avviso === true && /La pezzatura prevista non c’è: la carica per foro non è un numero leggibile/.test(rk.ricon.testoAvviso) && !/\d/.test((rk.ricon.previsto || "").replace("cm", "")) && !/%/.test(rk.ricon.scarto),
      "senza la carica: «La pezzatura prevista non c’è: la carica per foro…», nessun numero previsto e nessuno scarto in percentuale", JSON.stringify(rk.ricon));
    dice(rk.esito === "non calcolabile" && rk.x.join("/") === "//" && /^Non calcolabile — la carica per foro/.test(rk.cella), "e CSV e foglio dicono «non calcolabile» per intero: nessuna mediana da mostrare", JSON.stringify([rk.x, rk.esito, rk.cella.slice(0, 60)]));
  }
}
if (sana) { if (!sana.ricon) nonMisurati.push("volata sana (la riconciliazione non si è aperta)"); else dice(/28 cm/.test(sana.ricon.previsto || "") && sana.ricon.avviso === false && /\+2/.test(sana.ricon.scarto), "volata sana: la riconciliazione mostra 28 cm, nessun avviso, e lo scarto con 30 cm misurati", JSON.stringify(sana.ricon)); }

/* 3-bis — I DATI DI PROGETTO SUL FOGLIO: un valore che non si legge si stampa «—», non zero. Trovato il 28/11 rendendo
   illeggibile un campo alla volta (la prova «a tappeto» di `run-kpi`): ogni riga lo faceva già, tranne due — la
   sottoperforazione usciva «0 m» e l'inclinazione «0°», cioè «fora verticale», sul foglio che si porta in cava. */
console.log("\n· i dati di progetto sul foglio: illeggibile si stampa «—»");
if (sana) dice(sana.progetto["Profondità / sottoperf."] === "10 / 0,9 m" && sana.progetto["Inclinazione"] === "0° (verticale)", "volata sana: «Profondità / sottoperf.» 10 / 0,9 m e «Inclinazione» 0° (la volata di prova è verticale: uno zero VERO)", JSON.stringify([sana.progetto["Profondità / sottoperf."], sana.progetto["Inclinazione"]]));
{
  const rs = await documenti("sottoperforazione illeggibile (riga del foglio)", (d) => { d.sub = null; });
  if (rs) dice(rs.progetto["Profondità / sottoperf."] === "10 / — m", "⛔ sottoperforazione illeggibile: il foglio stampa «10 / — m» (prima: «10 / 0 m»)", rs.progetto["Profondità / sottoperf."], "sub-riga");
  const ri = await documenti("inclinazione illeggibile", (d) => { d.incl = null; });
  if (ri) {
    dice(ri.apertura.includes("un valore non si legge: inclinazione"), "inclinazione illeggibile: all'apertura la pagina la NOMINA", ri.apertura);
    dice(ri.progetto["Inclinazione"] === "—°", "⛔ inclinazione illeggibile: il foglio stampa «—°» (prima: «0°», cioè «fora verticale»)", ri.progetto["Inclinazione"], "incl-riga");
    dice(ri.x.join("/") === "13/28/50" && ri.errori.length === 0, "e il resto del foglio non ne risente: la curva resta 13 / 28 / 50, nessun errore di pagina", JSON.stringify([ri.x, ri.errori[0]]));
  }
  const rv = await documenti("inclinazione scritta (15°)", (d) => { d.incl = 15; });
  if (rv) dice(rv.progetto["Inclinazione"] === "15° dalla verticale, piede verso il fronte", "e un'inclinazione scritta si stampa com'è, con la direzione: 15° dalla verticale, piede verso il fronte", rv.progetto["Inclinazione"]);
}

/* 4 — ASSENTE non è ILLEGGIBILE: una volata salvata prima che il campo esistesse non ha un dato corrotto.
   ⚠️ La prima stesura di questa riga pretendeva «12 / 28 / 53» (sottoperforazione a zero): è ciò che fa la FUNZIONE
   a chi la chiama senza la chiave. La PAGINA no: aprendo un progetto senza `sub` tiene il valore che aveva (0,9 m,
   il suo di partenza), e la curva resta 13 / 28 / 50. Misurato lanciando il banco, non dedotto. */
console.log("\n· sottoperforazione ASSENTE (la chiave non c'è): non è un dato illeggibile");
const assente = await documenti("sottoperforazione assente", (d) => { delete d.sub; });
if (assente) {
  dice(assente.x.join("/") === "13/28/50" && /^calcolata/.test(assente.esito) && /^13 \/ 28 \/ 50 cm/.test(assente.cella), "senza la chiave `sub` la pagina tiene la sottoperforazione che aveva, e la curva si conta: 13 / 28 / 50 cm nel CSV e nel foglio", JSON.stringify([assente.x, assente.esito, assente.cella]));
  dice(!/non si legge/.test(assente.apertura), "e all'apertura la pagina non segnala niente: non è un dato corrotto, è un campo che allora non c'era", assente.apertura);
}

const ATTESE = 3 + 7 * CASI.length + 3 + 6 + 2;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato indice di uniformità di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  /* le righe che DEVONO cadere, una famiglia per difetto rimesso */
  const VOLUTI = ["diam-numeri", "diam-foglio", "sub-numeri", "sub-foglio", "stem-ragione", "stem-foglio", "sub-riga", "incl-riga", "stem-ricon"];
  const mancati = VOLUTI.filter((v) => !caduti.has(v));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length ? 2 : (ko > 0 || ok + ko !== ATTESE ? 1 : 0));
