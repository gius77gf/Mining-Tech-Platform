/* GENESI — LA LEGGE DI SITO: UN REFERTO SCRITTO A MANO NON CAMBIA NUMERO ENTRANDO.
     node genesi-legge-sito-referto.mjs [--porta=9012]
     node genesi-legge-sito-referto.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 usando «Legge di sito → Aggiungi un referto» come chi ricopia il foglio del sismografo:
     · una distanza di «1.250» m — milleduecentocinquanta, col punto delle migliaia — entrava come 1,25 m, con
       «Referto aggiunto». Nella legge finiva un punto a un metro e un quarto dalla volata con la PPV di uno a
       più di un chilometro: una pendenza che non sta in piedi, o — con altri referti intorno — una legge
       sbagliata e plausibile. È la legge che poi prevede le vibrazioni;
     · per ogni altro valore che non andava («300 m», «abc», un negativo, un campo vuoto) la frase era una sola
       per tutti e tre i campi, senza dire quale.
   Adesso i tre campi li legge il lettore di casa: su «1.250» chiede, e dice quale campo non va e perché.

   ⚠️ LA PRECONDIZIONE: se la finestra non si apre, il banco lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: qui si provano i referti scritti A MANO. L'importazione da file (le colonne
   scelte dall'utente) ha un lettore suo, misurato a parte e lasciato com'è; i referti si leggono dalla chiave
   del browser, cioè lavorando da soli sul computer. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9012;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `    const r=gLeggi(id,{positivo:true});\n    if(!r.ok){ toast(messaggioNumero(r, nome, { min:r.min, max:r.max, unita }), 'err'); if($(id)) $(id).focus(); return; }`,
    `    const _v=$(id)?$(id).value:'', _n=_v===''?NaN:+String(_v).replace(',','.'), r={ ok:_n>0, valore:_n };\n    if(!r.ok){ toast('Servono distanza, carica per ritardo e PPV, tutte maggiori di zero'); return; }`],
  /* 14/12 — il referto torna a sparire con un tocco, senza conferma */
  [PAGINA, `    const i=+b.dataset.sitoDel, p=(sitoStore().punti||[])[i]; if(!p) return;\n`,
    `    const i=+b.dataset.sitoDel, p=(sitoStore().punti||[])[i]; if(!p) return; { const st=sitoStore(); st.punti.splice(i,1); sitoSalva(st); sitoRender(); return; }\n`],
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
const SEGNO = join(R, "__genesi-sito-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sito-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: i referti scritti a mano nella Legge di sito${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 390, height: 664 }, locale: "it-IT", acceptDownloads: true });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2800);
await pg.evaluate(() => { const e = document.getElementById("sitoOpen"); if (e) e.click(); });
const su = await pg.waitForFunction(() => document.getElementById("sito-add") && getComputedStyle(document.getElementById("sitoModal")).display !== "none", null, { timeout: 8000 }).then(() => true).catch(() => false);
if (!su) nonMisurati.push("la finestra della Legge di sito non si è aperta");
else {
  await pg.waitForTimeout(500);
  const punti = () => pg.evaluate(() => { for (const k of Object.keys(localStorage)) { if (!/sito/i.test(k)) continue; try { const o = JSON.parse(localStorage.getItem(k)); if (o && Array.isArray(o.punti)) return o.punti.map((p) => [p.d, p.w, p.ppv]); } catch (e) {} } return []; });
  /* si scrive come chi ricopia il foglio del sismografo, poi si preme «Aggiungi» */
  const aggiungi = async (d, w, p) => {
    for (const [id, v] of [["sito-d", d], ["sito-w", w], ["sito-p", p]]) { await pg.locator("#" + id).scrollIntoViewIfNeeded(); await pg.fill("#" + id, ""); if (v) { await pg.locator("#" + id).click(); await pg.keyboard.type(v, { delay: 25 }); } }
    await pg.evaluate(() => { const t = document.getElementById("toast"); if (t) t.textContent = ""; });
    const prima = (await punti()).length;
    await pg.locator("#sito-add").click(); await pg.waitForTimeout(500);
    const dopo = await punti();
    return { aggiunto: dopo.length > prima ? dopo[dopo.length - 1] : null, quanti: dopo.length, toast: await pg.evaluate(() => (document.getElementById("toast") || {}).textContent || ""), fuoco: await pg.evaluate(() => (document.activeElement || {}).id || "") };
  };
  let r = await aggiungi("1.250", "58", "0,9");
  dice(r.aggiunto === null && /1250 m/.test(r.toast) && /1,25 m/.test(r.toast) && r.fuoco === "sito-d",
    "⛔ distanza «1.250» m: NON entra (prima: entrava come 1,25 m, con «Referto aggiunto») — la frase dice che può essere 1250 o 1,25 e chiede, col cursore sul campo", JSON.stringify(r), "migliaia");
  r = await aggiungi("1250", "58", "0,9");
  dice(JSON.stringify(r.aggiunto) === "[1250,58,0.9]" && /Referto aggiunto/.test(r.toast), "riscritta «1250» entra: 1250 m, 58 kg, 0,9 mm/s", JSON.stringify(r));
  r = await aggiungi("120", "58,5", "6.4");
  dice(JSON.stringify(r.aggiunto) === "[120,58.5,6.4]", "virgola e punto decimale valgono tutt'e due: «58,5» kg e «6.4» mm/s entrano come sono", JSON.stringify(r));
  r = await aggiungi("300 m", "58", "2,1");
  dice(r.aggiunto === null && /la distanza del punto di misura/.test(r.toast) && /«300 m»/.test(r.toast),
    "⛔ distanza «300 m» (con l'unità scritta): non entra, e la frase dice QUALE campo non si legge (prima: una frase sola per tutti e tre)", JSON.stringify(r), "nome");
  r = await aggiungi("200", "58", "abc");
  dice(r.aggiunto === null && /la PPV misurata/.test(r.toast) && r.fuoco === "sito-p", "⛔ PPV «abc»: non entra, la frase nomina la PPV e il cursore va su quel campo", JSON.stringify(r), "nome");
  r = await aggiungi("90", "", "3");
  dice(r.aggiunto === null && /la carica per ritardo/.test(r.toast) && r.quanti === 2, "carica lasciata vuota: non entra, e la frase nomina la carica; nello storico restano i due referti buoni", JSON.stringify(r), "nome");
  const dl = pg.waitForEvent("download", { timeout: 8000 }).catch(() => null);
  await pg.evaluate(() => document.getElementById("sitoExport").click()); const f = await dl, csv = f ? readFileSync(await f.path(), "utf8").split(/\r?\n/).filter(Boolean) : null;
  if (!csv) nonMisurati.push("il file dei referti non è uscito");
  else dice(csv.length === 3 && /;1250;58;0\.9;/.test(csv[1]) && /;120;58\.5;6\.4;/.test(csv[2]), "nel file che esce ci sono i due referti, coi numeri che sono stati scritti", csv.slice(1).join(" ⏎ "));
  /* ⛔ 14/12 — ELIMINARE UN REFERTO: era un tocco senza conferma, e un referto entra nella legge di sito */
  const premiCroce = async () => { await pg.locator("#sitoModal [data-sito-del]").first().scrollIntoViewIfNeeded(); await pg.locator("#sitoModal [data-sito-del]").first().click(); await pg.waitForTimeout(300); };
  const finestra = () => pg.evaluate(() => { const m = document.getElementById("modal"), t = document.getElementById("modal-title"), c = document.getElementById("modal-body");
    const bt = [...document.querySelectorAll("#modal-foot .mbtn")].find((x) => /Elimina/.test(x.textContent));
    let sopra = false; if (bt) { const r = bt.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); sopra = !!e && (e === bt || bt.contains(e)); }
    return { aperta: !!m && m.classList.contains("show"), titolo: t ? t.textContent : "", corpo: c ? c.innerText : "", sopra }; });
  await premiCroce();
  const w = await finestra();
  dice(w.aperta && /Eliminare il referto/.test(w.titolo) && /1\.250 m · 58 kg\/ritardo · 0,9 mm\/s/.test(w.corpo) && /Non si può annullare/.test(w.corpo) && w.sopra,
    "⛔ la ✕ di un referto chiede conferma, dice QUALE referto si perde, e il bottone «Elimina» sta sopra la finestra della legge (si può toccare)", JSON.stringify(w), "conferma");
  await pg.evaluate(() => { const a = [...document.querySelectorAll("#modal-foot .mbtn")].find((x) => /Annulla/.test(x.textContent)); if (a) a.click(); });
  await pg.waitForTimeout(300);
  dice((await punti()).length === 2, "«Annulla»: i due referti restano", JSON.stringify(await punti()), "conferma");
  await premiCroce();
  await pg.evaluate(() => { const t = document.getElementById("toast"); if (t) t.textContent = ""; const e = [...document.querySelectorAll("#modal-foot .mbtn")].find((x) => /Elimina/.test(x.textContent)); if (e) e.click(); });
  await pg.waitForTimeout(500);
  const dopo = await punti(), tst = await pg.evaluate(() => (document.getElementById("toast") || {}).textContent || "");
  dice(dopo.length === 1 && JSON.stringify(dopo[0]) === "[120,58.5,6.4]" && /eliminato: la legge di sito è ricalcolata/.test(tst),
    "«Elimina»: va via QUEL referto (1250 m) e resta l'altro, e lo dice", JSON.stringify({ dopo, tst }));
}
dice(errori.length === 0, "nessun errore di pagina digitando", errori[0]);

const ATTESE = 11;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato referti a mano nella Legge di sito di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 referti digitati, il file, 3 sull'eliminazione, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["migliaia", "nome", "conferma"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
