/* GENESI — IL REGOLATORE DELLA QUALITÀ MISURA SOLO IL 3D.
     node genesi-qualita-solo-nel-3d.mjs [--porta=9014]
     node genesi-qualita-solo-nel-3d.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato il 29/11 inseguendo un'accusa falsa di un altro banco: a macchina carica una frase «Qualità ridotta a
   Base per fluidità» copriva quella di un rifiuto. Cercando chi la dice: `fpsTick` contava i fotogrammi di
   OGNI schermata. Misurato con un disegno lento (un fotogramma ogni 125 ms) sulla Home e sul progetto 2D,
   dove il 3D non si disegna: a ~5 secondi «Qualità ridotta a Media per fluidità», a ~9 «…a Base».
     · una frase sulla qualità dove non c'è niente la cui qualità possa scendere, che copre le altre;
     · il 3D che poi si apre già al minimo, per una lentezza che non è sua — e non risale da solo.
   Adesso i fotogrammi si contano solo col 3D a schermo, e uscendo il conto riparte da zero.

   Il banco rallenta `requestAnimationFrame` a comando (come `genesi-qualita-non-ferma.mjs`) e REGISTRA tutte
   le frasi. ⚠️ Prova i due versi: fuori dal 3D il regolatore tace, DENTRO lavora ancora — una cura che lo
   spegnesse del tutto passerebbe la prima metà e toglierebbe la funzione.

   ⚠️ LA PRECONDIZIONE: se il progetto o il 3D non si aprono, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9014;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `  if(!inScena){ fpsAcc=0; fpsN=0; fpsLow=0; return; }\n`, ``],
  [PAGINA, `document.body.classList.contains('scr-sim') && !_finestraSopraLaScena();`, `document.body.classList.contains('scr-sim');`],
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
const SEGNO = join(R, "__genesi-qualita3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-qualita3d-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: il regolatore della qualità misura solo il 3D${CONTROPROVA ? " · controprova" : ""} ════════`);

const LENTO = 9000;
const apri = async () => {
  const cx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "it-IT" });
  /* i fotogrammi rallentati a comando: finché `__lento` è falso la pagina va come va */
  await cx.addInitScript(() => { const vero = window.requestAnimationFrame.bind(window); let ultimo = 0; window.__lento = false;
    window.requestAnimationFrame = (cb) => vero(function giro(t) { if (window.__lento && t - ultimo < 125) return vero(giro); ultimo = t; cb(t); }); });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.waitForTimeout(600);
  await pg.evaluate(() => { window.__toasts = []; const t = window.toast; window.toast = function (m) { window.__toasts.push([Math.round(performance.now()), String(m)]); return t.apply(this, arguments); }; });
  return { cx, pg };
};
const stato = (pg) => pg.evaluate(() => ({ schermo: (document.body.className.match(/scr-\w+/) || [""])[0], q: (document.getElementById("qlab") || {}).textContent, ora: Math.round(performance.now()),
  qualita: window.__toasts.filter((t) => /Qualità ridotta/.test(t[1])) }));
const errori = [];

/* 1. LA HOME */
{
  const { cx, pg } = await apri();
  const prima = await stato(pg);
  if (prima.schermo !== "scr-home" || prima.q !== "Piena") nonMisurati.push("la Home non è partita a qualità piena: " + JSON.stringify(prima));
  else {
    await pg.evaluate(() => { window.__lento = true; }); await pg.waitForTimeout(LENTO);
    const s = await stato(pg);
    dice(s.qualita.length === 0 && s.q === "Piena", `⛔ sulla Home, ${LENTO / 1000} secondi di disegno lento: nessuna frase «Qualità ridotta» e la qualità del 3D resta «Piena» (prima: Media a ~5 s, Base a ~9)`, JSON.stringify(s), "fuori-home");
  }
  await cx.close();
}
/* 2. IL PROGETTO 2D, e poi — sulla stessa pagina, sempre lenta — il 3D */
{
  const { cx, pg } = await apri();
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
  await pg.waitForTimeout(2500);
  const prima = await stato(pg);
  if (prima.schermo !== "scr-design" || prima.q !== "Piena") nonMisurati.push("il progetto 2D non si è aperto a qualità piena: " + JSON.stringify(prima));
  else {
    await pg.evaluate(() => { window.__toasts.length = 0; window.__lento = true; }); await pg.waitForTimeout(LENTO);
    const s = await stato(pg);
    dice(s.qualita.length === 0 && s.q === "Piena", `⛔ sul progetto 2D, ${LENTO / 1000} secondi di disegno lento: nessuna frase «Qualità ridotta» e la qualità del 3D resta «Piena»`, JSON.stringify(s), "fuori-progetto");
    /* si entra nel 3D: lì il regolatore deve lavorare ancora, e contare da quando si entra */
    await pg.evaluate(() => { const n = document.querySelector('#bottomnav button[data-scr="sim"]'); if (n) n.click(); });
    const dentro = await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 8000 }).then(() => true).catch(() => false);
    if (!dentro) nonMisurati.push("dal progetto il 3D non si è aperto");
    else {
      const entrata = (await stato(pg)).ora;
      await pg.waitForFunction(() => window.__toasts.some((t) => /Qualità ridotta/.test(t[1])), null, { timeout: 15000 }).catch(() => {});
      const d = await stato(pg), primaFrase = d.qualita[0];
      dice(!!primaFrase && d.q !== "Piena", "DENTRO il 3D, col disegno lento, il regolatore lavora ancora: la qualità scende e lo dice", JSON.stringify(d));
      dice(!!primaFrase && primaFrase[0] - entrata >= 2500, `e conta da quando si entra: la prima frase arriva ${primaFrase ? ((primaFrase[0] - entrata) / 1000).toFixed(1) : "?"} s dopo l'ingresso (tre secondi lenti DEL 3D, non quelli passati fuori)`, JSON.stringify({ entrata, primaFrase }), "da-capo");
    }
  }
  await cx.close();
}
/* 3. ⏱️ 09/12 — DENTRO il 3D, ma con una finestra sopra (la misura dalla foto): la finestra ha lo sfondo sfocato e
   rallenta da sola; il regolatore non deve abbassare la scena né parlare sopra la finestra */
{
  const { cx, pg } = await apri();
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { const n = document.querySelector('#bottomnav button[data-scr="sim"]'); if (n) n.click(); });
  const dentro = await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 8000 }).then(() => true).catch(() => false);
  const aperta = dentro && await pg.evaluate(() => { const o = document.getElementById("fotoOpen"); if (o) o.click(); return getComputedStyle(document.getElementById("fotoModal")).display !== "none"; });
  const prima = await stato(pg);
  if (!dentro || !aperta || prima.q !== "Piena") nonMisurati.push("il 3D con la finestra della foto sopra non si è aperto a qualità piena: " + JSON.stringify({ dentro, aperta, prima }));
  else {
    await pg.evaluate(() => { window.__toasts.length = 0; window.__lento = true; }); await pg.waitForTimeout(LENTO);
    const s = await stato(pg);
    dice(s.qualita.length === 0 && s.q === "Piena", `⛔ nel 3D con la finestra della foto SOPRA, ${LENTO / 1000} secondi di disegno lento: nessuna «Qualità ridotta» sopra le frasi della finestra, e la scena resta «Piena»`, JSON.stringify(s), "finestra");
  }
  await cx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 6;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato regolatore della qualità solo nel 3D (Genesi): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (Home, progetto, due dentro il 3D, il 3D sotto una finestra, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["fuori-home", "fuori-progetto", "finestra"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
