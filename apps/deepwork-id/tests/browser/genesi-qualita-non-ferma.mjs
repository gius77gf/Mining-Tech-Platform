/* LA QUALITÀ CHE SI ABBASSA NON FERMA LO SPARO (Genesi, schermata 3D) — 28/11
   ═══════════════════════════════════════════════════════════════════════════
   IL DIFETTO, misurato prima di toccare il codice. Quando i fotogrammi restano
   sotto i 24 al secondo per tre secondi, il regolatore (`fpsTick`) abbassa la
   qualità — Piena → Media → Base — e rifà la scena con `rebuild()`. Ma
   `rebuild()` riporta il tempo a ZERO e mette in pausa: giusto per una volata
   nuova, sbagliato qui. Su un disegno a 10 fotogrammi al secondo: premuto
   Play, a 12–17 secondi lo sparo tornava a 0 ms, «pronto», fermo; e di nuovo
   a 20–25. Due interruzioni nella prima riproduzione, sui dispositivi lenti —
   quelli per cui il regolatore esiste — con il solo messaggio «Qualità ridotta».

   ⚠️ COME SI È FATTO TROVARE. Non guardando il regolatore: un ALTRO banco
   (`genesi-timeline-play-scrub.mjs`) è caduto una volta su quattro a macchina
   carica, con «pronto» e 0% letti dopo un trascinamento. Rilanciato da solo,
   tre volte verde. Era il caso da manuale del rosso che non si riproduce — e
   sotto c'era un difetto vero del prodotto, che a macchina carica capitava in
   mezzo ai passi di quel banco. Trentasei giri a CPU rallentata sul
   trascinamento non l'hanno riprodotto, perché la causa non stava lì: l'ha
   trovata l'elenco di CHI riporta il tempo a zero (quattro punti, uno solo
   non comandato da chi usa l'app).

   COME SI RENDE CERTO. I fotogrammi veri dipendono dalla macchina: qui si
   rallenta `requestAnimationFrame` nella pagina (un fotogramma ogni 125 ms,
   cioè 8 al secondo) DOPO aver premuto Play, così il regolatore scatta allo
   stesso modo dappertutto. Quattro stati, perché un punto solo non distingue:
     · in corsa → resta in corsa, e il tempo non torna indietro (due discese);
     · in pausa a un certo tempo → resta lì, in pausa;
     · mai partita → resta «pronto» a zero;
     · arrivata in fondo → resta in fondo, non torna all'inizio.

   ⛔ LA PRECONDIZIONE. Se al momento di cominciare la qualità non è «Piena»
   (una macchina già lenta l'ha abbassata durante il caricamento), o se entro
   25 secondi il regolatore non scatta, il banco NON accusa: NON MISURATO, esce 2.

   Uso:
     node genesi-qualita-non-ferma.mjs [--porta=8984] [--controprova]
   `--controprova` rimette i difetti UNO PER VOLTA e pretende che ognuno faccia
   cadere almeno una prova (esce 0 se è così). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { aspettaScena3D } from "./giro.mjs";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8984;
const CONTROPROVA = process.argv.includes("--controprova");
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };
const PAGINA = "apps/genesi/genesi.html";

/* I DIFETTI DA RIMETTERE, uno per volta: [file, com'è adesso, com'era] */
const DIFETTI = [
  /* 0 · com'era: la scena rifatta riporta il tempo a zero, in pausa */
  [PAGINA, "      fpsLow = 0; rebuild(); setSimT(Math.min(t0, SIM.tEnd), true); if(andava) setPlaying(true);\n", "      fpsLow = 0; rebuild();\n"],
  /* 1 · il tempo resta, ma lo sparo che stava andando si ferma lo stesso */
  /* (10/12: la frase passa ora da `toastQuandoLibero`, che aspetta il messaggio a schermo) */
  [PAGINA, " if(andava) setPlaying(true);\n      toastQuandoLibero('Qualità ridotta a '", "\n      toastQuandoLibero('Qualità ridotta a '"],
];
let difettoAttivo = -1, iniettato = false;

const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (difettoAttivo >= 0 && p.endsWith(DIFETTI[difettoAttivo][0])) {
    const [, a, b] = DIFETTI[difettoAttivo]; let t = corpo.toString("utf8");
    if (t.split(a).length === 2) { t = t.replace(a, b); iniettato = true; }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che trova la porta occupata e
   la RIUSA non fallisce, misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-qualita-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-qualita-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

const leggi = (pg) => pg.evaluate(() => ({
  q: document.getElementById("qlab").textContent, simT: Math.round(window.__genesi.simT), tEnd: Math.round(window.__genesi.SIM.tEnd),
  tstate: document.getElementById("tstate").textContent, play: document.getElementById("play").textContent,
  toast: (document.getElementById("toast") || {}).textContent || "",
}));

async function apri() {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  /* i fotogrammi rallentati a comando: finché `__lento` è falso la pagina va come va */
  await ctx.addInitScript(() => { const vero = window.requestAnimationFrame.bind(window); let ultimo = 0; window.__lento = false;
    window.requestAnimationFrame = (cb) => vero(function giro(t) { if (window.__lento && t - ultimo < 125) return vero(giro); ultimo = t; cb(t); }); });
  const pg = await ctx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const scadenza = Date.now() + 40000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(300);
  await pg.evaluate(() => { const n = document.querySelector('#bottomnav button[data-scr="sim"]'); if (n) n.click(); });
  await pg.waitForTimeout(300);
  /* 18/12 — si aspetta che la scena sia disegnata la prima volta: prima, a macchina carica, «mai partita» leggeva
     «preparo la scena…» e il caso usciva non misurato (giro 48) */
  await aspettaScena3D(pg);
  return { ctx, pg, err };
}
/* aspetta che la qualità diventi `quale`, tenendo l'ultimo tempo letto PRIMA del cambio */
async function finoA(pg, quale, ms) {
  const fine = Date.now() + ms; let prima = await leggi(pg);
  while (Date.now() < fine) { const s = await leggi(pg); if (s.q === quale) return { prima, dopo: s }; prima = s; await pg.waitForTimeout(120); }
  return null;
}

async function giro() {
  const prove = [], nonMisurato = [];
  const dice = (c, t, x) => prove.push([t, !!c, x]);
  const casi = [
    /* ⚠️ si aspetta lo STATO, non un tempo: a macchina carica mezzo secondo dopo il Play il primo fotogramma non è ancora
       passato, il tempo è ancora 0 e la pagina dice ancora «pronto» — la prima stesura aspettava 500 ms e, una volta su
       due, dichiarava il caso non misurato. */
    ["in corsa", async (pg) => { await pg.evaluate(() => document.getElementById("play").click()); await pg.waitForFunction(() => window.__genesi.simT > 0, null, { timeout: 8000 }).catch(() => {}); }],
    ["in pausa", async (pg) => { await pg.evaluate(() => document.getElementById("play").click()); await pg.waitForFunction(() => window.__genesi.simT > 0, null, { timeout: 8000 }).catch(() => {}); await pg.evaluate(() => document.getElementById("play").click()); await pg.waitForTimeout(100); }],
    ["mai partita", async () => {}],
    /* in fondo ci si arriva trascinando OLTRE il bordo destro (lì `trackT` chiude a 1): un clic sull'ultimo pixel dà 99,7%, cioè «pausa» */
    ["in fondo", async (pg) => { const box = await pg.locator("#track").boundingBox(), y = box.y + box.height / 2; await pg.mouse.move(box.x + box.width * 0.6, y); await pg.mouse.down(); await pg.mouse.move(box.x + box.width + 30, y, { steps: 4 }); await pg.mouse.up(); await pg.waitForTimeout(150); }],
  ];
  for (const [nome, prepara] of casi) {
    const { ctx, pg, err } = await apri();
    const s0 = await leggi(pg).catch(() => null);
    if (!s0 || s0.q !== "Piena" || !(s0.tEnd > 0)) { nonMisurato.push(`${nome}: all'avvio la qualità è «${s0 && s0.q}», non «Piena» (la macchina l'ha già abbassata), o la simulazione non c'è`); await ctx.close(); continue; }
    await prepara(pg); const partenza = await leggi(pg);
    const attesa = { "in corsa": ["in corsa", "❚❚"], "in pausa": ["pausa", "▶"], "mai partita": ["pronto", "▶"], "in fondo": ["fine", "▶"] }[nome];
    if (partenza.tstate !== attesa[0] || partenza.q !== "Piena") { nonMisurato.push(`${nome}: la scena non è arrivata allo stato di partenza (letto «${partenza.tstate}», qualità ${partenza.q})`); await ctx.close(); continue; }
    await pg.evaluate(() => { window.__lento = true; });
    let passo = partenza;
    for (const quale of ["Media", "Base"]) {
      const r = await finoA(pg, quale, 25000);
      if (!r) { nonMisurato.push(`${nome}: in 25 secondi il regolatore non ha portato la qualità a «${quale}»`); break; }
      const { prima, dopo } = r; await pg.waitForTimeout(250); const poi = await leggi(pg);
      if (nome === "in corsa") {
        dice(dopo.tstate === "in corsa" && dopo.play === "❚❚" && dopo.simT >= prima.simT - 1 && dopo.simT > 0, `in corsa · qualità → ${quale}: lo sparo NON si ferma e il tempo non torna indietro (prima ${prima.simT} ms, dopo ${dopo.simT} ms, «${dopo.tstate}» ${dopo.play})`, JSON.stringify({ prima, dopo }));
        dice(poi.simT > dopo.simT && poi.tstate === "in corsa", `in corsa · qualità → ${quale}: e un quarto di secondo dopo sta ancora andando (${dopo.simT} → ${poi.simT} ms)`, JSON.stringify(poi));
      } else if (nome === "in pausa") {
        dice(dopo.simT === partenza.simT && dopo.tstate === "pausa" && dopo.play === "▶" && poi.simT === partenza.simT, `in pausa · qualità → ${quale}: il tempo resta dov'era (${partenza.simT} ms, letto ${dopo.simT}), in pausa — né azzerato né ripartito da solo`, JSON.stringify({ partenza, dopo, poi }));
      } else if (nome === "mai partita") {
        dice(dopo.simT === 0 && dopo.tstate === "pronto" && dopo.play === "▶" && poi.simT === 0, `mai partita · qualità → ${quale}: resta «pronto» a zero, non parte da sola`, JSON.stringify({ dopo, poi }));
      } else {
        dice(dopo.tstate === "fine" && dopo.simT === dopo.tEnd && dopo.play === "▶", `in fondo · qualità → ${quale}: resta in fondo («${dopo.tstate}», ${dopo.simT} di ${dopo.tEnd} ms), non torna all'inizio`, JSON.stringify({ partenza, dopo }));
      }
      dice(new RegExp("Qualità ridotta a " + quale).test(dopo.toast) || new RegExp("Qualità ridotta a " + quale).test(poi.toast), `${nome} · qualità → ${quale}: e il messaggio lo dice`, JSON.stringify([dopo.toast, poi.toast]));
      passo = poi;
    }
    dice(err.length === 0, `${nome} · la pagina non solleva errori`, err[0]);
    await ctx.close();
  }
  return { prove, nonMisurato };
}

/* in corsa 2×3, in pausa 2×2, mai partita 2×2, in fondo 2×2, più 4 sugli errori. Un banco che dichiara meno prove di
   queste si è fermato a metà: esce diverso da zero. */
const ATTESE = 22;
console.log(`\n════════ Genesi: la qualità che si abbassa non ferma lo sparo${CONTROPROVA ? " · ⚠️ CONTROPROVA: qui sotto il rosso è quello VOLUTO" : ""} ════════`);
if (!CONTROPROVA) {
  const { prove, nonMisurato } = await giro();
  await b.close(); srv.close();
  for (const riga of nonMisurato) console.log(`  NON MISURATO  ${riga}`);
  let ok = 0, ko = 0;
  for (const [t, esito, x] of prove) { if (esito) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${String(x).slice(0, 300)}` : ""}`); } }
  console.log(`\nRisultato qualità che non ferma lo sparo: ${ok} passati, ${ko} falliti  ·  ${prove.length} prove su ${ATTESE} attese${nonMisurato.length ? `  ·  ⚠️ ${nonMisurato.length} casi NON MISURATI` : ""}`);
  if (nonMisurato.length) process.exit(2);
  process.exit(ko > 0 || prove.length !== ATTESE ? 1 : 0);
}
/* ── CONTROPROVA: un difetto per volta, e ognuno deve far cadere almeno una prova */
let tutti = true;
{ const sano = await giro(); const rosse = sano.prove.filter((p) => !p[1]).length;
  console.log(`  passata sana: ${sano.prove.length - rosse} passati, ${rosse} falliti${sano.nonMisurato.length ? " · NON MISURATO: " + sano.nonMisurato.join(" | ") : ""}`);
  if (rosse || sano.nonMisurato.length || sano.prove.length !== ATTESE) { tutti = false; console.log("  ✗ la passata sana non è pulita: la controprova non avrebbe un termine di paragone"); } }
for (let k = 0; k < DIFETTI.length && tutti; k++) {
  difettoAttivo = k; iniettato = false;
  const { prove } = await giro(); const cadute = prove.filter((p) => !p[1]).map((p) => p[0]);
  console.log(`  difetto ${k}: ${iniettato ? "rimesso" : "⛔ NON TROVATO nella pagina"} · ${cadute.length} prove cadute${cadute.length ? " — " + cadute[0].slice(0, 130) : ""}`);
  if (!iniettato || !cadute.length) tutti = false;
}
difettoAttivo = -1;
await b.close(); srv.close();
console.log(tutti ? `\n✔ CONTROPROVA OK: ognuno dei ${DIFETTI.length} difetti rimessi fa cadere almeno una prova` : `\n✗ CONTROPROVA FALLITA: un difetto non è stato trovato nella pagina, o non ha fatto cadere niente`);
process.exit(tutti ? 0 : 1);
