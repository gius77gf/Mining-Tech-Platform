/* LA BARRA DEL TEMPO COL DITO (Genesi, schermata 3D) — 28/11
   ═══════════════════════════════════════════════════════════════════════════
   IL DIFETTO, misurato prima di toccare il codice. Sul telefono, coi tocchi
   veri (390 e 320 px), trascinare la barra del tempo NON la muoveva: dopo uno
   o due movimenti il browser si riprendeva il gesto (`pointercancel` — senza
   `touch-action` un trascinamento è suo, per scorrere la pagina) e il tempo
   restava dov'era. Sei prove su sei. In più `scrubbing` restava vero per
   sempre, perché la fine del gesto si ascoltava solo su `pointerup`; e la
   barra è alta 26 px, poco più di mezzo dito.

   ⚠️ PERCHÉ NON L'AVEVA VISTO NESSUNO. `genesi-timeline-play-scrub.mjs` copre
   play, pausa e trascinamento dal 21/09, e nella sua intestazione scrive
   «nessun segno di un bug mai corretto». Era vero per lo strumento con cui
   guardava: il MOUSE. Col mouse `pointercancel` non arriva mai. È la regola
   della «seconda domanda» di CLAUDE.md in una veste nuova: un banco che prova
   un gesto con un puntatore solo dice zero sugli altri — e Genesi si usa in
   cava, col telefono.

   CHE COSA PRETENDE (su 390 e su 320, coi tocchi di CDP `Input.dispatchTouchEvent`,
   che passano dalla stessa strada di un dito: gesti, `touch-action`, annulli):
     · trascinando, il tempo arriva dove si porta il dito — dritto, un po'
       storto (12 px in giù) e storto (40 px), verso tre punti DIVERSI (50, 75
       e 25%): un punto solo non distingue «funziona» da «era già lì»;
     · il browser non si riprende il gesto (nessun `pointercancel`);
     · trascinare durante la riproduzione la mette in pausa;
     · l'area che si tocca è alta almeno 44 px sopra la barra di navigazione
       (chiesto al browser pixel per pixel): un tocco 14 px sopra la barra la
       muove, uno 24 px sopra no — e non copre i comandi vicini;
     · se il gesto viene annullato lo stesso (`pointercancel`), la barra NON
       resta «trascinata» col dito alzato; e col mouse nemmeno se perde la
       cattura del puntatore e il tasto si rilascia fuori;
     · e col mouse funziona come prima.

   ⛔ LA PRECONDIZIONE. Se la schermata 3D non è aperta o la barra non è nello
   schermo, il banco NON accusa: scrive NON MISURATO ed esce 2. Un soggetto non
   misurato non è un soggetto a posto, ma non è nemmeno un difetto del prodotto.

   Uso:
     node genesi-linea-tempo-dito.mjs [--porta=8983] [--controprova]
   `--controprova` rimette i difetti UNO PER VOLTA nella pagina servita e
   pretende che ognuno faccia cadere almeno una prova (esce 0 se è così). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8983;
const CONTROPROVA = process.argv.includes("--controprova");
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };
const PAGINA = "apps/genesi/genesi.html";

/* I DIFETTI DA RIMETTERE, uno per volta: [file, com'è adesso, com'era] */
const DIFETTI = [
  /* 0 · il browser torna a riprendersi il trascinamento */
  [PAGINA, "#track{position:relative;height:26px;cursor:pointer;touch-action:none}", "#track{position:relative;height:26px;cursor:pointer}"],
  /* 1 · l'area che si tocca torna alta 26 px */
  [PAGINA, "#track::before{content:\"\";position:absolute;left:0;right:0;top:-9px;bottom:-9px}", ""],
  /* 2 · sul telefono l'area non cresce verso l'alto: restano 40 px, e gli ultimi li copre la navigazione */
  [PAGINA, "@media(max-width:480px){#track::before{top:-18px}}", ""],
  /* 3 · un gesto annullato lascia la barra «trascinata» */
  [PAGINA, "track.addEventListener('pointercancel', fineScrub);\n", ""],
  /* 4 · e una cattura persa pure */
  [PAGINA, "track.addEventListener('lostpointercapture', fineScrub);\n", ""],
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
const SEGNO = join(R, "__genesi-linea-tempo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-linea-tempo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

const stato = (pg) => pg.evaluate(() => ({
  fill: parseFloat(document.getElementById("trackfill").style.width) || 0,
  tstate: document.getElementById("tstate").textContent,
  trascinata: document.getElementById("track").classList.contains("scrubbing"),
}));
const eventi = (pg) => pg.evaluate(() => { const o = {}; for (const n of window.__ev) o[n] = (o[n] || 0) + 1; window.__ev = []; return o; });

async function apri(opz) {
  const ctx = await b.newContext(opz);
  const pg = await ctx.newPage(); const err = []; pg.on("pageerror", (e) => err.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const scadenza = Date.now() + 40000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
  await pg.waitForTimeout(300);
  await pg.evaluate(() => { const n = document.querySelector('#bottomnav button[data-scr="sim"]'); if (n) n.click(); });
  await pg.waitForTimeout(600);
  /* che cosa vede la barra: gli eventi di puntatore, e l'id del puntatore che l'ha presa */
  await pg.evaluate(() => { window.__ev = []; window.__id = null; const t = document.getElementById("track"); if (!t) return;
    for (const n of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) t.addEventListener(n, (e) => { window.__ev.push(n); if (n === "pointerdown") window.__id = e.pointerId; }); });
  return { ctx, pg, err, cdp: await ctx.newCDPSession(pg) };
}
/* LA PRECONDIZIONE: la cosa che deve essere sullo schermo perché le domande abbiano senso */
const pronta = (pg) => pg.evaluate(() => { const t = document.getElementById("track"); if (!t || !window.__genesi || !window.__genesi.SIM) return { ok: false, perche: "la barra o la simulazione non ci sono" };
  const r = t.getBoundingClientRect(); const vista = r.width > 100 && r.top >= 0 && r.bottom <= innerHeight;
  return { ok: vista && window.__genesi.SIM.tEnd > 0 && document.body.classList.contains("scr-sim"), perche: `barra ${Math.round(r.width)}×${Math.round(r.height)} a y=${Math.round(r.top)}, schermo ${innerHeight}, classe «${document.body.className}», durata ${window.__genesi.SIM.tEnd}` }; });

/* UN GIRO INTERO: restituisce le prove [testo, esito, dettaglio] e le righe «non misurato» */
async function giro() {
  const prove = [], nonMisurato = [];
  const dice = (c, t, x) => prove.push([t, !!c, x]);
  for (const [w, h] of [[390, 844], [320, 640]]) {
    const { ctx, pg, err, cdp } = await apri({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
    const pre = await pronta(pg);
    if (!pre.ok) { nonMisurato.push(`${w} px: ${pre.perche}`); await ctx.close(); continue; }
    const box = await pg.locator("#track").boundingBox(); const my = box.y + box.height / 2;
    const tocca = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] });
    const trascina = async (daPct, aPct, giu) => { const x0 = box.x + box.width * daPct / 100, x1 = box.x + box.width * aPct / 100;
      await tocca("touchStart", x0, my); for (let k = 1; k <= 10; k++) { await tocca("touchMove", x0 + (x1 - x0) * k / 10, my + giu * k / 10); await pg.waitForTimeout(16); }
      await tocca("touchEnd"); await pg.waitForTimeout(150); };
    dice((await pg.evaluate(() => getComputedStyle(document.getElementById("track")).touchAction)) === "none", `${w} px · la barra tiene per sé il gesto (touch-action: none)`);
    /* tre trascinamenti verso tre punti diversi */
    for (const [nome, da, a, giu] of [["dritto", 3, 50, 0], ["un po' storto (12 px in giù)", 50, 75, 12], ["storto (40 px in giù)", 75, 25, 40]]) {
      await eventi(pg); await trascina(da, a, giu); const s = await stato(pg), ev = await eventi(pg);
      dice(Math.abs(s.fill - a) <= 4, `${w} px · col dito, ${nome}: il tempo arriva dove si porta il dito (${a}%, letto ${Math.round(s.fill)}%)`, JSON.stringify({ s, ev }));
      dice(!ev.pointercancel && (ev.pointermove || 0) >= 8, `${w} px · ${nome}: il browser non si riprende il gesto (${ev.pointermove || 0} movimenti arrivati, ${ev.pointercancel || 0} annulli)`, JSON.stringify(ev));
      dice(!s.trascinata && s.tstate === "pausa", `${w} px · ${nome}: alzato il dito la barra è libera, e lo stato dice «pausa» (letto «${s.tstate}»)`, JSON.stringify(s));
    }
    /* trascinare durante la riproduzione la ferma */
    await pg.evaluate(() => document.getElementById("play").click()); await pg.waitForTimeout(150);
    const inCorsa = (await stato(pg)).tstate; await trascina(25, 40, 0); const sP = await stato(pg);
    dice(inCorsa === "in corsa" && sP.tstate === "pausa" && Math.abs(sP.fill - 40) <= 4, `${w} px · trascinare durante la riproduzione la mette in pausa dove si lascia il dito (prima «${inCorsa}», poi «${sP.tstate}» al ${Math.round(sP.fill)}%)`, JSON.stringify(sP));
    /* l'area che si tocca: 44 px, non 26 */
    const tocco = async (pct, y) => { await tocca("touchStart", box.x + box.width * pct / 100, y); await pg.waitForTimeout(30); await tocca("touchEnd"); await pg.waitForTimeout(120); return (await stato(pg)).fill; };
    /* ⚠️ SOTTO la barra non si prova a toccare: 5 px più giù comincia la barra di navigazione, e un tocco lì il browser lo
       porta sul bottone più vicino (alla prima stesura di questo banco un tocco 7 px sotto apriva la Home, e i tocchi
       dopo finivano su un collegamento della Home). Sul telefono l'area cresce verso l'ALTO, dove ci sono solo scritte. */
    const dentro = await tocco(60, box.y - 14), fuori = await tocco(10, box.y - 24);
    dice(Math.abs(dentro - 60) <= 4, `${w} px · un tocco 14 px SOPRA la barra la muove: l'area che si tocca è alta quanto un dito (60%, letto ${Math.round(dentro)}%)`);
    dice(Math.abs(fuori - dentro) < 1 && (await pg.evaluate(() => document.body.classList.contains("scr-sim"))), `${w} px · e un tocco 24 px sopra NON la muove: l'area non si è presa il pannello (era ${Math.round(dentro)}%, è ${Math.round(fuori)}%)`);
    /* l'altezza dell'area, chiesta al browser pixel per pixel: quanti px di fila rispondono «la barra» a metà larghezza */
    const alta = await pg.evaluate(() => { const t = document.getElementById("track"), r = t.getBoundingClientRect(), x = r.left + r.width / 2, nav = document.getElementById("bottomnav").getBoundingClientRect(); let su = 0, sopraNav = 0;
      for (let y = Math.round(r.top) - 30; y <= Math.round(r.bottom) + 30; y++) { const e = document.elementFromPoint(x, y); if (e && (e === t || t.contains(e))) { su++; if (y < nav.top) sopraNav++; } } return { su, sopraNav }; });
    dice(alta.sopraNav >= 44, `${w} px · l'area che risponde «la barra» è alta ${alta.su} px, ${alta.sopraNav} sopra la barra di navigazione (≥ 44: quanto un dito)`, JSON.stringify(alta));
    const vicini = await pg.evaluate(() => [...document.querySelectorAll("#play, #tl [data-spd], #bottomnav button")].map((e) => { const r = e.getBoundingClientRect(); const q = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { chi: e.id || e.textContent.trim().slice(0, 12), suo: !!q && (q === e || e.contains(q)) }; }));
    dice(vicini.length >= 5 && vicini.every((v) => v.suo), `${w} px · e non copre i comandi vicini: ${vicini.length} su ${vicini.length} si toccano ancora al loro centro`, JSON.stringify(vicini.filter((v) => !v.suo)));
    /* ⛔ il gesto annullato: la barra non resta «trascinata» */
    await tocca("touchStart", box.x + box.width * 0.2, my); await pg.waitForTimeout(40);
    const giu = (await stato(pg)).trascinata;
    await pg.evaluate(() => document.getElementById("track").dispatchEvent(new PointerEvent("pointercancel", { pointerId: window.__id, bubbles: true }))); await pg.waitForTimeout(40);
    const dopoAnnullo = await stato(pg);
    await pg.evaluate((x) => document.getElementById("track").dispatchEvent(new PointerEvent("pointermove", { pointerId: window.__id, clientX: x, bubbles: true })), box.x + box.width * 0.9); await pg.waitForTimeout(40);
    const dopoMossa = await stato(pg);
    dice(giu && !dopoAnnullo.trascinata && Math.abs(dopoMossa.fill - dopoAnnullo.fill) < 1, `${w} px · ⛔ se il gesto viene annullato la barra non resta «trascinata»: un movimento dopo non sposta il tempo (era ${Math.round(dopoAnnullo.fill)}%, è ${Math.round(dopoMossa.fill)}%)`, JSON.stringify({ giu, dopoAnnullo, dopoMossa }));
    await tocca("touchEnd"); await pg.waitForTimeout(80);
    dice(err.length === 0, `${w} px · la pagina non solleva errori`, err[0]);
    await ctx.close();
  }
  /* col mouse, come prima */
  { const { ctx, pg, err } = await apri({ viewport: { width: 900, height: 780 } });
    const pre = await pronta(pg);
    if (!pre.ok) nonMisurato.push(`mouse a 900 px: ${pre.perche}`);
    else {
      const box = await pg.locator("#track").boundingBox(); const my = box.y + box.height / 2;
      await pg.mouse.move(box.x + 4, my); await pg.mouse.down(); await pg.mouse.move(box.x + box.width * 0.5, my, { steps: 5 }); await pg.mouse.up();
      const s = await stato(pg);
      await pg.mouse.move(box.x + box.width * 0.9, my, { steps: 3 }); const poi = await stato(pg);
      dice(Math.abs(s.fill - 50) <= 3 && !s.trascinata, `col mouse il trascinamento resta com'era: a metà barra il tempo è a metà (letto ${Math.round(s.fill)}%)`, JSON.stringify(s));
      dice(Math.abs(poi.fill - s.fill) < 1, `e rilasciato il tasto, passare sopra la barra non sposta il tempo (era ${Math.round(s.fill)}%, è ${Math.round(poi.fill)}%)`);
      /* ⛔ LA CATTURA CHE SI PERDE, col mouse. Se la barra perde la cattura del puntatore a tasto premuto e il tasto viene
         rilasciato FUORI, il `pointerup` non le arriva più: senza `lostpointercapture` restava «trascinata», e da lì
         bastava passarci sopra col mouse per spostare il tempo.
         ⚠️ Col DITO questa prova non si può fare, ed è misurato: rilasciata la cattura di un tocco, Chromium non
         consegna nessun `lostpointercapture` (il tocco resta legato all'elemento su cui è nato) — la prima stesura
         lo pretendeva lì, e accusava una difesa che il browser, con quel puntatore, non chiama mai. */
      await pg.evaluate(() => { window.__id = null; });
      await pg.mouse.move(box.x + box.width * 0.3, my); await pg.mouse.down(); await pg.waitForTimeout(40);
      const presa = (await stato(pg)).trascinata;
      await pg.evaluate(() => { const t = document.getElementById("track"); try { t.releasePointerCapture(window.__id); } catch (e) {} });
      await pg.mouse.move(box.x + box.width * 0.3, my - 150, { steps: 3 }); await pg.mouse.up(); await pg.waitForTimeout(40);
      const fuori = await stato(pg);
      await pg.mouse.move(box.x + box.width * 0.9, my, { steps: 3 }); await pg.waitForTimeout(40); const sopra = await stato(pg);
      dice(presa && !fuori.trascinata && Math.abs(sopra.fill - fuori.fill) < 1, `⛔ persa la cattura e rilasciato il tasto fuori dalla barra, la barra è libera: passarci sopra non sposta il tempo (era ${Math.round(fuori.fill)}%, è ${Math.round(sopra.fill)}%)`, JSON.stringify({ presa, fuori, sopra }));
      /* a schermo largo l'area cresce di 9 px sopra e sotto, nei margini: i bottoni della velocità restano loro fino al bordo */
      const bott = await pg.evaluate(() => [...document.querySelectorAll("#play, #tl [data-spd]")].map((e) => { const r = e.getBoundingClientRect(); const q = document.elementFromPoint(r.left + r.width / 2, r.bottom - 2); return !!q && (q === e || e.contains(q)); }));
      dice(bott.length >= 4 && bott.every(Boolean), `a schermo largo l'area della barra non copre Play e le velocità: ${bott.filter(Boolean).length} su ${bott.length} rispondono fino a 2 px dal loro bordo inferiore`);
      dice(err.length === 0, "col mouse la pagina non solleva errori", err[0]);
    }
    await ctx.close(); }
  return { prove, nonMisurato };
}

/* 17 per telefono (1 sul gesto, 3×3 sui trascinamenti, 1 sulla pausa, 4 sull'area, 1 sul gesto annullato, 1 sugli
   errori) × 2 telefoni, più 5 col mouse. Un banco che dichiara meno prove di queste si è fermato a metà: esce diverso
   da zero. */
const ATTESE = 39;
console.log(`\n════════ Genesi: la barra del tempo col dito${CONTROPROVA ? " · ⚠️ CONTROPROVA: qui sotto il rosso è quello VOLUTO" : ""} ════════`);
if (!CONTROPROVA) {
  const { prove, nonMisurato } = await giro();
  await b.close(); srv.close();
  for (const riga of nonMisurato) console.log(`  NON MISURATO  ${riga}`);
  let ok = 0, ko = 0;
  for (const [t, esito, x] of prove) { if (esito) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${String(x).slice(0, 300)}` : ""}`); } }
  console.log(`\nRisultato barra del tempo col dito: ${ok} passati, ${ko} falliti  ·  ${prove.length} prove su ${ATTESE} attese${nonMisurato.length ? `  ·  ⚠️ ${nonMisurato.length} superfici NON MISURATE` : ""}`);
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
  console.log(`  difetto ${k} («${DIFETTI[k][1].slice(0, 58)}…»): ${iniettato ? "rimesso" : "⛔ NON TROVATO nella pagina"} · ${cadute.length} prove cadute${cadute.length ? " — " + cadute[0].slice(0, 110) : ""}`);
  if (!iniettato || !cadute.length) tutti = false;
}
difettoAttivo = -1;
await b.close(); srv.close();
console.log(tutti ? `\n✔ CONTROPROVA OK: ognuno dei ${DIFETTI.length} difetti rimessi fa cadere almeno una prova` : `\n✗ CONTROPROVA FALLITA: un difetto non è stato trovato nella pagina, o non ha fatto cadere niente`);
process.exit(tutti ? 0 : 1);
