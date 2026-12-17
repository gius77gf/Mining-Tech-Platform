/* GENESI — IL RITARDO CHE NON SI LEGGE NON DIVENTA «TUTTI I FORI A ZERO MILLISECONDI»
   ──────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-ritardo-illeggibile.mjs [--porta=8987]
     node genesi-ritardo-illeggibile.mjs --controprova   (rimette i difetti nella risposta HTTP del modulo:
                                                           le righe mirate DEVONO cadere, e allora esce 0)

   PERCHÉ ESISTE. Misurato il 28/11 aprendo una volata salvata (24 fori su due file, carica a mano) col
   «ritardo tra fori» rovinato. La pagina all'apertura avvisa: «un valore non si legge: ritardo tra fori…
   finché manca, i numeri che dipendono da lui restano "non calcolabile" invece di essere inventati». E poi:
     · la sequenza faceva `distanza × null` = 0: tutti i fori di una fila a **0 ms**, scritti come tempi veri;
     · scheda e foglio: «MIC **696 kg** — partono insieme a 0 ms» (la vera: 58) e «PPV **44,0 mm/s — SUPERA**:
       riduci la MIC, meno kg per foro» (la vera: 6,4): un allarme fabbricato, con un consiglio sbagliato;
     · il **piano d'innesco XML** — il file che legge chi programma i detonatori — usciva con `<HoleDelay>0`,
       ogni foro `<Delay>0.0`, `<MaxInstantCharge>696.0` e NESSUNA riga «ATTENZIONE».
   Col ritardo fra FILE rovinato: la sequenza ripiegava in silenzio su due volte quello fra fori, e l'XML
   scriveva `<RowDelay>0` con i fori sequenziati a 84 ms — il file in disaccordo con sé stesso.
   La cura è nella RADICE (`ritardiDellaSequenza` + `sequenzaSuMaglia`: senza un ritardo leggibile i fori
   restano senza tempo) e nel punto unico della MIC mostrata (`micDaMostrareDi`). Questo banco tiene chiuso
   l'aggancio: volata salvata → «Apri» → la scheda, il foglio, e il file XML scaricato davvero.

   ⚠️ LA PRECONDIZIONE: se la volata non si apre nel 2D o il file non esce, il caso finisce fra i NON MISURATI
   e il banco non esce zero.
   ⏱️ SECONDO PASSO, stesso giorno: tre righe della scheda usavano ancora un ritardo di ripiego, ognuna il
   suo — «Timing inter-fila» (`ritardoFila||ritardo`), «Forma cumulo» (`ritardoFila||ritardo*2`) e «Scatter
   innesco» (`ritardo||42`). Sullo schermo: «Forma cumulo 28,0 ms/m · sovra-throw» sotto una MIC «non
   calcolabile», «ruotato di ~NaN°» con una parola nel campo, «~2% del ritardo inter-foro» dove il vero è il
   27%. E sui dati sani due righe si contraddicevano: col ritardo tra file a zero la sequenza spara a due
   volte quello tra fori, e «Timing inter-fila» diceva 14 ms/m dove «Forma cumulo» ne diceva 28. Adesso le
   tre chiedono i ritardi a `ritardiDellaScheda` / `scatterDellaVolata`, e questo banco le guarda.
   ⏱️ TERZO PASSO: «Simula questa volata» partiva lo stesso, con tutti e 24 i fori a 0 ms (`h.tDet||0`) — la
   simulazione di uno sparo simultaneo che nessuno ha progettato. Adesso si ferma e dice quale ritardo
   riscrivere (`nonSimulaSenzaTempi`); il banco preme il bottone per ultimo, perché cambia schermo.
   ⏱️ QUARTO PASSO: con la sequenza «riga per riga» il ritardo tra fori non serviva alla sequenza, quindi la
   simulazione PARTIVA anche se quel campo era rovinato (dal 29/11, decisione 41, la riga lo usa e non parte più;
   il caso che resta è quello coi tempi tutti messi a mano) — e lì l'indice di uniformità divideva lo scatter per uno
   (`_sdT/Math.max(1,rit)`): n 1,17 invece di 1,74, x80 58 cm invece di 45. Adesso la curva è «non calcolabile»
   col nome del campo, e la mediana resta. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8987;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — la sequenza che inventa i tempi, la MIC mostrata che tace, il Delay a zero */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  /* ⏱️ 14/12 — riancorata nel modulo: la forma del cumulo è `formaCumulo`, dove il progetto è `d` */
  [MODULO, `  const _rit=ritardiDellaScheda(d);
  if(!_rit.calcolabile) return { calcolabile:false, perche:_rit.che+'. '+_rit.come };
  const B=_gm.B, S=_gm.S, tHole=_rit.tForo, tRow=_rit.tFila, Hb=d.prof,`, `  const B=_gm.B, S=_gm.S, tHole=d.ritardo, tRow=d.ritardoFila||tHole*2, Hb=d.prof,`],
  [PAGINA, `_ritS=ritardiDellaScheda(D2), msmRow=(_ritS.tFila===null?null:_ritS.tFila/B),`, `_ritS={tFila:(D2.ritardoFila||rit)||null}, msmRow=(D2.ritardoFila||rit)/B,`],
  [MODULO, `  else if (ld === null) {`, `  else if (false) {`],
  [PAGINA, `  const _st=nonSimulaSenzaTempi(D2); if(_st){ toast(_st); return; }\n`, ``],
  [PAGINA, "`<b>${gnum(SIM.fori.length,0)} ${plurale(SIM.fori.length,'foro','fori')}</b>", "`<b>${gnum(P.fori,0)} ${plurale(P.fori,'foro','fori')}</b>"],
  [PAGINA, `    if(_prec.quota===null) nU=null;
    else { const _RsT=_prec.quota,`, `    { const _RsT=_prec.ms/Math.max(1,rit),`],
  [MODULO, `  if(!_rit.calcolabile){\n`, `  if(false){\n`],
  [MODULO, `  const tRow=(_rit.tFila===null) ? 0 : _rit.tFila;\n`, `  const tRow=tRowRaw||tHole*2;\n`],
  [MODULO, `  const _senzaRit=_micSenzaRitardo(D2);\n`, `  const _senzaRit=null;\n`],
  [MODULO, `    xml+='      '+_tag('Delay','ms',h.tDet,1)+'\\n';`, `    xml+='      <Delay unit="ms">'+e((+h.tDet||0).toFixed(1))+'</Delay>\\n';`],
  [MODULO, `  xml+='    '+_tag('HoleDelay','ms',p.ritardo)+'\\n';`, `  xml+='    <HoleDelay unit="ms">'+e(+p.ritardo||0)+'</HoleDelay>\\n';`],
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
const SEGNO = join(R, "__genesi-ritardo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ritardo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const DESIGN = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9,
  esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false,
  ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300,
  perRow: 12, file: 2 };

/* volata salvata → «Apri» → legge lo stato, la scheda, il foglio, e scarica il piano d'innesco */
async function apri(nome, ritocca) {
  const pg = await b.newPage({ viewport: { width: 430, height: 950 }, acceptDownloads: true });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  const d = { ...DESIGN }; ritocca(d);
  await pg.addInitScript((dd) => {
    localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "fori", design: dd }]));
    window.open = () => ({ document: { write: (h) => { window.__doc = (window.__doc || "") + h; }, close() {} }, focus() {}, print() {} });
  }, d);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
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
  const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && document.querySelectorAll("#d2-scheda .sv-row").length > 10, null, { timeout: 12000 }).then(() => true).catch(() => false);
  if (!aperta) { nonMisurati.push(`${nome} (la volata non si è aperta nel 2D)`); await pg.close(); return null; }
  await pg.waitForTimeout(500);
  const apertura = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((t) => t.textContent.trim()).join(" | "));
  const stato = await pg.evaluate(() => { const D = window.__genesi.D2; return { n: D.holes.length, conTempo: D.holes.filter((h) => typeof h.tDet === "number" && Number.isFinite(h.tDet)).length, aZero: D.holes.filter((h) => h.tDet === 0).length, ultimo: D.lastDet }; });
  const scheda = await pg.evaluate(() => Object.fromEntries([...document.querySelectorAll("#d2-scheda .sv-row")].map((r) => r.textContent.replace(/\s+/g, " ").trim()).filter((t) => /^(MIC|PPV al recettore|Airblast)/.test(t)).map((t) => [t.slice(0, 3), t])));
  /* le righe che parlano di ritardi: valore e spiegazione, lette per etichetta */
  const righe = await pg.evaluate(() => Object.fromEntries(["Timing inter-fila", "Forma cumulo", "Direzione cumulo", "Scatter innesco"].map((lab) => {
    const el = document.querySelector(`#d2-scheda .sv-row[data-lab="${lab}"]`);
    return [lab, el ? (el.querySelector(".sv-val")?.textContent || "").replace(/\s+/g, " ").trim() + " ¦ " + el.textContent.replace(/\s+/g, " ").trim() : null];
  })));
  if (Object.values(righe).some((v) => v === null)) { nonMisurati.push(`${nome} (una riga dei ritardi non è nella scheda: ${Object.entries(righe).filter(([, v]) => v === null).map(([k]) => k).join(", ")})`); await pg.close(); return null; }
  let xml = null;
  try { const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 8000 }), pg.evaluate(() => document.getElementById("btn-innesco-xml")?.click())]); xml = readFileSync(await dl.path(), "utf8"); } catch (e) { xml = null; }
  await pg.evaluate(() => { window.__doc = null; document.getElementById("btn-report")?.click(); });
  await pg.waitForFunction(() => window.__doc && window.__doc.includes("MIC (carica"), null, { timeout: 8000 }).catch(() => {});
  const foglio = await pg.evaluate(() => { const dd = new DOMParser().parseFromString(window.__doc || "", "text/html"), o = {}; for (const tr of dd.querySelectorAll("tr")) { const td = [...tr.children].map((x) => x.textContent.replace(/\s+/g, " ").trim()); if (td.length === 2 && td[0] && !(td[0] in o)) o[td[0]] = td[1]; }
    return { mic: o["MIC (carica massima per ritardo)"] || null, ppv: Object.entries(o).filter(([n]) => /^PPV al recettore/.test(n)).map(([, v]) => v)[0] || null, ritardi: o["Ritardo foro / fila"] || null, nonAssegnati: ((window.__doc || "").match(/non assegnato/g) || []).length }; });
  /* per ultimo, perché cambia schermo: «Simula questa volata» */
  await pg.evaluate(() => document.getElementById("d2-cta")?.click());
  await pg.waitForFunction(() => document.body.className.includes("scr-sim") || [...document.querySelectorAll(".toast, .dw-toast, #toast")].some((t) => /simulazione/i.test(t.textContent)), null, { timeout: 8000 }).catch(() => {});
  await pg.waitForTimeout(400);
  const sim = await pg.evaluate(() => { const S = window.__genesi.SIM || {}, f = S.fori || [];
    const fr = S.frag || {};
    return { schermo: document.body.className, toast: [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((t) => t.textContent.trim()).join(" | "), fori: f.length, aZero: f.filter((x) => x.tNom === 0).length,
      info: (document.getElementById("infochip")?.textContent || "").replace(/\s+/g, " ").trim(), n: fr.n === undefined ? "assente" : fr.n, x50: fr.x50, curva: fr.calcolabile, mediana: fr.medianaCalcolabile, chip: (document.getElementById("fragchip")?.textContent || "").replace(/\s+/g, " ").trim() }; });
  await pg.close();
  if (xml === null || foglio.mic === null) { nonMisurati.push(`${nome} (${xml === null ? "il piano d'innesco XML non è uscito" : "il foglio non ha la riga della MIC"})`); return null; }
  const piano = { holeDelay: (xml.match(/<HoleDelay[^\n]*/) || [""])[0].trim(), rowDelay: (xml.match(/<RowDelay[^\n]*/) || [""])[0].trim(), ultimo: (xml.match(/<LastDetonation[^\n]*/) || [""])[0].trim(), mic: (xml.match(/<MaxInstantCharge[^\n]*/) || [""])[0].trim(),
    delayConNumero: (xml.match(/<Delay unit="ms">[^<]*<\/Delay>/g) || []).length, delaySenza: (xml.match(/<Delay unit="ms" status="non-calcolabile"\/>/g) || []).length, attenzione: (xml.match(/ATTENZIONE/g) || []).length, fori: (xml.match(/<Hole id=/g) || []).length };
  return { apertura, errori, stato, scheda, righe, foglio, piano, sim };
}

console.log(`\n════════ Genesi: il ritardo che non si legge${CONTROPROVA ? " · controprova" : ""} ════════`);

/* 0 — la volata sana */
const sana = await apri("la volata sana", () => {});
if (sana) {
  /* ⚠️ l'ultimo tempo NON si scrive qui: si legge dallo stato e si confronta col file. La prima stesura pretendeva
     «546 ms» (il conto fatto da node su una maglia non sfalsata); la volata della pagina è sfalsata e finisce a 567. */
  dice(sana.errori.length === 0 && sana.stato.n === 24 && sana.stato.conTempo === 24 && sana.stato.ultimo > 400, `volata sana: 24 fori, tutti con un tempo (l'ultimo a ${sana.stato.ultimo} ms), nessun errore di pagina`, JSON.stringify([sana.errori[0], sana.stato]));
  dice(/^MIC \(carica\/ritardo\)58 kg/.test(sana.scheda.MIC || "") && /^PPV al recettore6,4 mm\/s/.test(sana.scheda.PPV || ""), "volata sana: la scheda dice MIC 58 kg e PPV 6,4 mm/s", JSON.stringify(sana.scheda).slice(0, 200));
  dice(sana.piano.fori === 24 && sana.piano.delayConNumero === 24 && sana.piano.delaySenza === 0 && sana.piano.attenzione === 0 && /">42<\/HoleDelay>/.test(sana.piano.holeDelay) && sana.piano.ultimo.includes(">" + Number(sana.stato.ultimo).toFixed(1) + "</LastDetonation>"),
    "volata sana: il piano d'innesco ha 24 Delay coi loro numeri, HoleDelay 42, l'ultimo tempo è quello dello stato, nessun avviso", JSON.stringify(sana.piano));
  dice(/^28,0 ms\/m/.test(sana.righe["Timing inter-fila"]) && /^28,0 ms\/m · troppo disteso/.test(sana.righe["Forma cumulo"]) && /^~23°/.test(sana.righe["Direzione cumulo"]) && /^11,3 ms/.test(sana.righe["Scatter innesco"]) && /~27% del ritardo inter-foro/.test(sana.righe["Scatter innesco"]),
    "volata sana: «Timing inter-fila» 28,0 ms/m, «Forma cumulo» 28,0 ms/m, direzione ~23°, scatter 11,3 ms (~27%) — i numeri di prima", JSON.stringify(sana.righe).slice(0, 300));
  dice(/scr-sim/.test(sana.sim.schermo) && sana.sim.fori === 24 && sana.sim.aZero === 1, "volata sana: «Simula questa volata» parte, coi 24 fori e uno solo a 0 ms", JSON.stringify(sana.sim).slice(0, 300));
  dice(/^24 fori ·/.test(sana.sim.info), "⛔ e il riquadro del 3D dice «24 fori», quanti ne ha la scena (prima: «12 fori», i fori PER FILA, su due file)", sana.sim.info.slice(0, 120), "conta-fori");
}

/* 1 — il ritardo tra FORI non si legge */
console.log("\n· ritardo tra fori illeggibile");
const rf = await apri("ritardo tra fori illeggibile", (d) => { d.ritardo = null; });
if (rf) {
  dice(rf.errori.length === 0, "nessun errore di pagina: la pagina regge i fori senza tempo", rf.errori[0]);
  dice(rf.apertura.includes("un valore non si legge: ritardo tra fori") && /restano «non calcolabile»/.test(rf.apertura), "all'apertura la pagina lo NOMINA e promette «non calcolabile»", rf.apertura);
  dice(rf.stato.n === 24 && rf.stato.conTempo === 0 && rf.stato.aZero === 0, "⛔ NESSUN foro ha un tempo — prima tutta la prima fila era a 0 ms", JSON.stringify(rf.stato), "tempi");
  dice(/^MIC \(carica\/ritardo\)non calcolabile/.test(rf.scheda.MIC || "") && /ritardo tra fori non è un numero leggibile/.test(rf.scheda.MIC || "") && !/\d+ kg/.test((rf.scheda.MIC || "").slice(0, 40)),
    "⛔ la scheda dice «MIC non calcolabile» e nomina il ritardo tra fori (prima: «696 kg»)", rf.scheda.MIC, "mic");
  dice(/^PPV al recettorenon calcolabile/.test(rf.scheda.PPV || "") && !/SUPERA/.test(JSON.stringify(rf.scheda)) && /^Airblast[^0-9]*non calcolabile/.test(rf.scheda.Air || ""),
    "⛔ PPV e airblast «non calcolabile», e nessun «SUPERA» (prima: «44,0 mm/s — SUPERA: riduci la MIC»)", JSON.stringify(rf.scheda).slice(0, 300), "ppv");
  dice(/^Non calcolabile — il ritardo tra fori non è un numero leggibile/.test(rf.foglio.mic) && /Non si può dire se è sotto soglia/.test(rf.foglio.ppv || "") && /^— \/ 84 ms/.test(rf.foglio.ritardi || "") && rf.foglio.nonAssegnati >= 24,
    "il foglio stampabile: MIC «Non calcolabile — il ritardo…», PPV «non si può dire», «— / 84 ms», e 24 righe «non assegnato» nella tabella dei fori", JSON.stringify(rf.foglio).slice(0, 300), "foglio");
  dice(rf.piano.fori === 24 && rf.piano.delaySenza === 24 && rf.piano.delayConNumero === 0, "⛔ il piano d'innesco: i 24 Delay escono SENZA valore (prima: 24 volte «0.0»)", JSON.stringify(rf.piano), "delay");
  dice(/status="non-calcolabile"/.test(rf.piano.holeDelay) && /status="non-calcolabile"/.test(rf.piano.ultimo) && /status="non-calcolabile"/.test(rf.piano.mic) && /">84<\/RowDelay>/.test(rf.piano.rowDelay),
    "⛔ HoleDelay, LastDetonation e MaxInstantCharge dichiarati «non-calcolabile»; RowDelay, che si legge, resta 84", JSON.stringify(rf.piano), "holedelay");
  dice(rf.piano.attenzione >= 2, `e il file avvisa in testa (${rf.piano.attenzione} righe «ATTENZIONE»; prima: zero)`, rf.piano.attenzione);
  dice(/^non calcolabile/.test(rf.righe["Forma cumulo"]) && /^non calcolabile/.test(rf.righe["Direzione cumulo"]) && /ritardo tra fori non è un numero leggibile/.test(rf.righe["Forma cumulo"]) && !/isocrono|ruotato/.test(rf.righe["Direzione cumulo"]),
    "⛔ «Forma cumulo» e «Direzione cumulo» dicono «non calcolabile» e nominano il ritardo tra fori (prima: «28,0 ms/m · sovra-throw» e «angolo isocrono 0°»)", JSON.stringify([rf.righe["Forma cumulo"], rf.righe["Direzione cumulo"]]).slice(0, 300), "cumulo");
  dice(/^non calcolabile/.test(rf.righe["Scatter innesco"]) && !/%/.test(rf.righe["Scatter innesco"]), "⛔ «Scatter innesco» dice «non calcolabile» (prima: «0,8 ms — ~84% del ritardo inter-foro», di un ritardo che non c'è)", rf.righe["Scatter innesco"]);
  dice(/^28,0 ms\/m/.test(rf.righe["Timing inter-fila"]), "e «Timing inter-fila» resta 28,0 ms/m: il ritardo tra file si legge, e la riga non ne chiede altri", rf.righe["Timing inter-fila"]);
  dice(/scr-design/.test(rf.sim.schermo) && !/scr-sim/.test(rf.sim.schermo) && /La simulazione non parte: nessun foro ha un tempo di sparo/.test(rf.sim.toast) && /Reimposta il ritardo tra fori/.test(rf.sim.toast),
    "⛔ «Simula questa volata» NON parte, e dice quale ritardo riscrivere (prima: partiva con tutti e 24 i fori a 0 ms, senza una parola)", JSON.stringify(rf.sim).slice(0, 300), "simula");
}

/* 2 — il ritardo tra FILE non si legge, con due file */
console.log("\n· ritardo tra file illeggibile, due file");
const rr = await apri("ritardo tra file illeggibile", (d) => { d.ritardoFila = null; });
if (rr) {
  dice(rr.errori.length === 0 && rr.apertura.includes("un valore non si legge: ritardo tra file"), "nessun errore di pagina, e all'apertura la pagina nomina il ritardo tra file", JSON.stringify([rr.errori[0], rr.apertura.slice(0, 120)]));
  dice(rr.stato.conTempo === 0, "⛔ nessun foro ha un tempo: la sequenza non ripiega più in silenzio su «due volte il ritardo tra fori»", JSON.stringify(rr.stato), "fila-tempi");
  dice(/^MIC \(carica\/ritardo\)non calcolabile/.test(rr.scheda.MIC || "") && /ritardo tra file non è un numero leggibile/.test(rr.scheda.MIC || ""), "la scheda dice «MIC non calcolabile» e nomina il ritardo tra FILE", rr.scheda.MIC);
  dice(/status="non-calcolabile"/.test(rr.piano.rowDelay) && /">42<\/HoleDelay>/.test(rr.piano.holeDelay) && rr.piano.delaySenza === 24,
    "il piano d'innesco: RowDelay «non-calcolabile», HoleDelay 42, e i Delay senza valore (prima: RowDelay 0 con i fori sequenziati a 84)", JSON.stringify(rr.piano));
  dice(/^non calcolabile/.test(rr.righe["Timing inter-fila"]) && /ritardo tra file non è un numero leggibile/.test(rr.righe["Timing inter-fila"]),
    "⛔ «Timing inter-fila» dice «non calcolabile» e nomina il ritardo tra file (prima: «14,0 ms/m — buono spostamento del cumulo», col ritardo tra FORI al suo posto)", rr.righe["Timing inter-fila"], "timing-fila");
  dice(/^non calcolabile/.test(rr.righe["Forma cumulo"]) && /^non calcolabile/.test(rr.righe["Scatter innesco"]) && !/%/.test(rr.righe["Scatter innesco"]),
    "⛔ «Forma cumulo» e «Scatter innesco» pure (prima: «28,0 ms/m · sovra-throw» e «~2% del ritardo inter-foro» — il vero, coi tempi, è il 27%)", JSON.stringify([rr.righe["Forma cumulo"], rr.righe["Scatter innesco"]]).slice(0, 300), "scatter");
  dice(/scr-design/.test(rr.sim.schermo) && !/scr-sim/.test(rr.sim.schermo) && /La simulazione non parte/.test(rr.sim.toast) && /Reimposta il ritardo tra file/.test(rr.sim.toast),
    "e «Simula questa volata» non parte: nomina il ritardo tra FILE", JSON.stringify(rr.sim).slice(0, 300));
}

/* 3 — lo stesso campo rovinato, ma con UNA fila: quel ritardo non serve a nessuno, e tutto si conta */
console.log("\n· ritardo tra file illeggibile, una fila sola: non serve");
const r1 = await apri("ritardo tra file illeggibile, una fila", (d) => { d.ritardoFila = null; d.file = 1; });
if (r1) {
  dice(r1.errori.length === 0 && r1.stato.n === 12 && r1.stato.conTempo === 12 && r1.stato.ultimo === 462, "12 fori, tutti con un tempo, l'ultimo a 462 ms", JSON.stringify(r1.stato));
  dice(/^MIC \(carica\/ritardo\)58 kg/.test(r1.scheda.MIC || "") && r1.piano.delayConNumero === 12 && r1.piano.delaySenza === 0, "la MIC si conta (58 kg) e il piano d'innesco ha i suoi 12 Delay", JSON.stringify([r1.scheda.MIC, r1.piano]).slice(0, 300));
}

/* 4 — una PAROLA nel ritardo tra file e il ritardo tra fori vuoto: nessun «NaN» sullo schermo */
console.log("\n· una parola nel ritardo tra file, e il ritardo tra fori vuoto");
const rp = await apri("una parola nel ritardo tra file", (d) => { d.ritardoFila = "abc"; d.ritardo = null; });
if (rp) {
  const tutte = Object.values(rp.righe).join(" ¦ ");
  dice(rp.errori.length === 0 && !/NaN|undefined/.test(tutte), "⛔ nessun «NaN» nelle righe dei ritardi (prima: «baricentro ruotato di ~NaN°»)", tutte.slice(0, 300), "nan");
  dice(/^non calcolabile/.test(rp.righe["Forma cumulo"]) && /non sono numeri leggibili/.test(rp.righe["Forma cumulo"]) && !/serrato|intermedio|disteso|al limite/.test(rp.righe["Forma cumulo"]),
    "e «Forma cumulo» nomina tutt'e due i ritardi, senza un verdetto («serrato/compatto» era un'accusa di backbreak su niente)", rp.righe["Forma cumulo"]);
}

/* 5 — il ritardo tra file a ZERO: vale due volte quello tra fori, e le due righe che lo usano dicono lo stesso numero */
console.log("\n· ritardo tra file a zero: la sequenza usa il doppio di quello tra fori");
const rz = await apri("ritardo tra file a zero", (d) => { d.ritardoFila = 0; });
if (rz) {
  const msm = (t) => (String(t).match(/^([\d,]+) ms\/m/) || [])[1] || null;
  dice(rz.errori.length === 0 && rz.stato.conTempo === 24 && rz.stato.ultimo === sana?.stato.ultimo, "la sequenza si calcola come con 84 scritto (stesso ultimo tempo della volata sana)", JSON.stringify([rz.stato, sana?.stato.ultimo]));
  dice(msm(rz.righe["Timing inter-fila"]) !== null && msm(rz.righe["Timing inter-fila"]) === msm(rz.righe["Forma cumulo"]) && msm(rz.righe["Forma cumulo"]) === "28,0",
    "⛔ «Timing inter-fila» e «Forma cumulo» dicono lo STESSO ritardo per metro, 28,0 (prima: 14,0 «buono» e 28,0 «sovra-throw» sulla stessa volata)", JSON.stringify([rz.righe["Timing inter-fila"].slice(0, 60), rz.righe["Forma cumulo"].slice(0, 60)]), "coerenza");
}

/* 6 — «riga per riga». Dal 29/11 (decisione 41) la riga spara i fori della fila col ritardo tra fori, quindi senza
   quel ritardo NON parte, come la diagonale. La difesa sull'uniformità resta, sul caso in cui la simulazione parte
   davvero senza quel ritardo: ogni foro ha il suo tempo messo a mano. */
console.log("\n· sequenza «riga per riga»: senza ritardo tra fori non parte; coi tempi a mano parte, e l'uniformità non divide per uno");
const gs = await apri("riga per riga, sana", (d) => { d.sequenza = "riga"; });
const gn = await apri("riga per riga, ritardo tra fori illeggibile", (d) => { d.sequenza = "riga"; d.ritardo = null; });
const aMano = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 12; c++) aMano.push({ id: `f${r + 1}-${c + 1}`, mx: +(c * 3.5 + (r % 2 ? 1.75 : 0)).toFixed(3), my: 3 + r * 3, tMano: r * 546 + c * 42 });
const gm = await apri("riga per riga, ritardo tra fori illeggibile, tempi a mano", (d) => { d.sequenza = "riga"; d.ritardo = null; d.holes = aMano; });
if (gs && gn && gm) {
  dice(/scr-sim/.test(gs.sim.schermo) && gs.sim.curva === true && typeof gs.sim.n === "number" && gs.sim.n > 1.4 && gs.sim.n < 2.2 && /Kuz-Ram \(n=/.test(gs.sim.chip),
    `«riga per riga» sana: la simulazione parte e l'indice di uniformità è un numero (n = ${gs.sim.n})`, JSON.stringify(gs.sim).slice(0, 300));
  dice(/scr-design/.test(gn.sim.schermo) && !/scr-sim/.test(gn.sim.schermo) && /La simulazione non parte/.test(gn.sim.toast) && /Reimposta il ritardo tra fori/.test(gn.sim.toast),
    "⛔ col ritardo tra fori illeggibile «riga per riga» NON parte e nomina quel ritardo (decisione 41: la fila spara col ritardo tra fori)", JSON.stringify(gn.sim).slice(0, 300));
  dice(/scr-sim/.test(gm.sim.schermo) && gm.sim.fori === 24, "coi 24 tempi messi a mano la simulazione PARTE anche senza ritardo tra fori", JSON.stringify(gm.sim).slice(0, 200));
  dice(gm.sim.n === null && gm.sim.curva === false && gm.sim.mediana === true && gm.sim.x50 === gs.sim.x50 && /x20 e x80 non calcolabili/.test(gm.sim.chip) && /ritardo tra fori non è un numero leggibile/.test(gm.sim.chip) && !/n=\d/.test(gm.sim.chip),
    `⛔ e l'indice di uniformità NON è un numero inventato: la curva è «non calcolabile» col nome del campo, la mediana resta ${gs.sim.x50} cm (prima: n 1,17 invece di ${gs.sim.n}, dallo scatter diviso per uno)`, JSON.stringify(gm.sim).slice(0, 400), "uniformita");
}

const ATTESE = 6 + 13 + 7 + 2 + 2 + 2 + 4;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato ritardo illeggibile di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["tempi", "mic", "ppv", "foglio", "delay", "holedelay", "fila-tempi", "cumulo", "timing-fila", "scatter", "nan", "coerenza", "simula", "uniformita", "conta-fori"];
  const mancati = VOLUTI.filter((v) => !caduti.has(v));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length ? 2 : (ko > 0 || ok + ko !== ATTESE ? 1 : 0));
