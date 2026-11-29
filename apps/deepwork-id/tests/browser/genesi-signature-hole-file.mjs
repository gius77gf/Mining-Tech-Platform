/* GENESI — LA SIGNATURE-HOLE: UN FILE COL TEMPO IN SECONDI NON ENTRA COME SE FOSSE IN MILLISECONDI.
     node genesi-signature-hole-file.mjs [--porta=9017]
     node genesi-signature-hole-file.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 usando «Signature-hole → Importa onda foro singolo» con file piccoli scritti in modi diversi.
     · La STESSA onda di 200 campioni: col tempo in millisecondi dava «dt 0,50 ms», composito 4,22 mm/s
       (amplificazione ×1,07); col tempo in SECONDI — come lo esportano molti sismografi — entrava senza una
       parola come «dt 0,05 ms», composito 3,94 mm/s e ×1,00. Il lettore portava a 0,05 ms ogni passo più
       fitto: l'onda si leggeva schiacciata in 10 ms, i fori non si sovrapponevano mai, e il PPV previsto usciva
       più basso e tranquillo. Adesso un passo sotto 0,05 ms si RIFIUTA, e la frase dice che cosa è stato letto
       e che cosa fare — senza indovinare l'unità.
     · «Esporta composito» senza onda diceva «Importa prima un&rsquo;onda», col codice HTML a vista.

   ⚠️ Il banco NON porta dentro i numeri del composito: li legge dal file in millisecondi e pretende che
   restino quelli dopo il rifiuto, e che il file all'inglese dia gli stessi.
   ⚠️ LA PRECONDIZIONE: se la finestra non si apre o il file in ms non entra, lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: il calcolo della somma ritardata non è toccato né giudicato qui. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9017;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html", MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [MODULO, `  if(passo<ONDA_PASSO_MIN_MS*(1-1e-6)) return null;\n`, ``],
  [PAGINA, `toast('Importa prima un’onda')`, `toast('Importa prima un&rsquo;onda')`],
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
const SEGNO = join(R, "__genesi-sigfile-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sigfile-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: i file della Signature-hole${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "it-IT", acceptDownloads: true });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2800);
await pg.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = function (m) { window.__toasts.push(String(m)); return t.apply(this, arguments); }; });
await pg.evaluate(() => { const e = document.getElementById("sigOpen"); if (e) e.click(); });
const su = await pg.waitForFunction(() => { const e = document.getElementById("sigModal"); return e && getComputedStyle(e).display !== "none" && document.getElementById("sigFile"); }, null, { timeout: 8000 }).then(() => true).catch(() => false);

/* la stessa onda smorzata, scritta come si vuole: passo, separatore di colonna, segno decimale */
const onda = (n, passo, sep, dec, testa) => { let s = testa ? testa + "\n" : ""; for (let i = 0; i < n; i++) { const a = 5 * Math.sin(i / n * Math.PI * 6) * Math.exp(-3 * i / n); s += String(+(i * passo).toFixed(6)).replace(".", dec) + sep + a.toFixed(4).replace(".", dec) + "\n"; } return s; };
const finestra = () => pg.evaluate(() => { const t = (document.getElementById("sigBody").innerText || "").replace(/\s+/g, " ");
  const g = (re) => { const m = t.match(re); return m ? m[1] : null; };
  return { campioni: g(/Onda importata: ([\d.]+) campioni/), dt: g(/dt ([\d,]+) ms/), composito: g(/PPV composito previsto ([\d,]+) mm\/s/), amplif: g(/×([\d,]+)/), testo: t.slice(0, 90) }; });
const importa = async (testo) => { await pg.evaluate(() => { window.__toasts.length = 0; });
  await pg.setInputFiles("#sigFile", { name: "onda prova.csv", mimeType: "text/csv", buffer: Buffer.from(testo, "utf8") }); await pg.waitForTimeout(600);
  return { ...(await finestra()), frasi: await pg.evaluate(() => window.__toasts.join(" | ")) }; };

if (!su) nonMisurati.push("la finestra della Signature-hole non si è aperta");
else {
  await pg.evaluate(() => { window.__toasts.length = 0; }); await pg.locator("#sigExport").click(); await pg.waitForTimeout(400);
  const senza = await pg.evaluate(() => window.__toasts.join(" | "));
  dice(senza === "Importa prima un’onda", "«Esporta composito» senza onda: la frase è «Importa prima un’onda», senza il codice HTML a vista (prima: «un&rsquo;onda»)", senza, "entita");
  const ms = await importa(onda(200, 0.5, ";", ",", "tempo_ms;ampiezza"));
  if (ms.campioni !== "200" || ms.dt !== "0,50" || !ms.composito) nonMisurati.push("il file in millisecondi non è entrato come 200 campioni a 0,50 ms: " + JSON.stringify(ms));
  else {
    const sec = await importa(onda(200, 0.0005, ";", ".", "t_s;v"));
    dice(/in secondi, moltiplicala per 1000/.test(sec.frasi) && /avanza di 0,0005 per campione/.test(sec.frasi) && sec.dt === ms.dt && sec.composito === ms.composito,
      `⛔ la stessa onda col tempo in SECONDI: NON entra — la frase dice che cosa è stato letto e che cosa fare, e nella finestra resta l'onda di prima (dt ${ms.dt} ms, composito ${ms.composito} mm/s). Prima: entrava come «dt 0,05 ms» con un composito più basso`, JSON.stringify(sec), "secondi");
    const ing = await importa(onda(200, 0.5, ",", ".", "time,vel"));
    dice(ing.frasi === "" && ing.dt === ms.dt && ing.composito === ms.composito && ing.amplif === ms.amplif, "scritta all'inglese (virgola fra le colonne, punto decimale) è la stessa onda: stesso passo, stesso composito, stessa amplificazione", JSON.stringify(ing));
    const fitta = await importa(onda(200, 0.05, ";", ",", ""));
    dice(fitta.frasi === "" && fitta.dt === "0,05" && fitta.campioni === "200", "un passo di 0,05 ms esatti (20.000 Hz) si legge: il limite è compreso", JSON.stringify(fitta));
    const due = await importa("0;0\n1;5\n");
    dice(/almeno tre righe/.test(due.frasi) && due.dt === "0,05", "due righe sole: rifiutate con la frase di sempre, e la finestra tiene l'onda di prima", JSON.stringify(due));
    const dl = pg.waitForEvent("download", { timeout: 8000 }).catch(() => null);
    await pg.locator("#sigExport").click(); const f = await dl, righe = f ? readFileSync(await f.path(), "utf8").split(/\r?\n/).filter(Boolean) : null;
    if (!righe) nonMisurati.push("il composito non è uscito come file");
    else dice(righe[0] === "tempo_ms;ampiezza" && righe.length > 200 && /^0\.00;/.test(righe[1]) && /^genesi_composito_/.test(f.suggestedFilename()), `con un'onda dentro «Esporta composito» fa uscire il file (${righe.length - 1} righe, intestazione tempo_ms;ampiezza)`, JSON.stringify([f.suggestedFilename(), righe.slice(0, 2)]));
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 7;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato file della Signature-hole di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (la frase, 4 file, il file che esce, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["entita", "secondi"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
