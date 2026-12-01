/* LO SNAP A UN ESTREMO GIÀ DISEGNATO (G48, 19/09) — L'ENDPOINT SNAP
   DELL'EDITOR 2D, IL DELTA VERIFICATO DEL CENSIMENTO CAD.
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-snap-estremo.mjs [--porta=8762]
     node genesi-snap-estremo.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. G34 (13/09) aggancia alla griglia; G48 aggancia a un
   vertice che esiste già sulla pianta (un punto di un tratto libero, del
   fronte o del piede) — quello che un CAD chiama "endpoint snap". La
   parte pura (`estremiDisegno`/`puntoSnapEstremo`) è provata in
   run-kpi.mjs; questo banco prova il COLLEGAMENTO nel canvas vero, che
   `node` non può vedere: il click che aggancia al punto esatto invece del
   punto grezzo sotto il dito, e l'anteprima (l'anello verde) che appare e
   sparisce mentre il cursore si avvicina e si allontana.

   IL CASO CHE CONTA: con lo snap alla griglia SPENTO (default, D2.snap
   inizializzato a false), un click a pochi centimetri da un punto
   esistente deve produrre ESATTAMENTE quel punto, non un punto vicino —
   se no lo snap non sta agganciando, sta solo sembrando di farlo perché
   il click era già preciso. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
/* --scatto=<cartella>: fotografa la tela con l'anteprima sull'estremo, sul medio e (01/12) sull'incrocio, sulla perpendicolare e con l'ortogonale (gli scatti vanno GUARDATI) */
const SCATTO = (process.argv.find((x) => x.startsWith("--scatto=")) || "").slice(9);
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8762;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: torna al SOLO snap alla griglia, come prima di
   G48 — un click vicino a un punto esistente non aggancia più a quel
   punto esatto, resta sul punto grezzo (o sul nodo di griglia, se
   accesa). Tocca solo il ramo "tratto" di d2Down: gli altri usi di
   `_snapXY` restano intatti. */
/* [file, cerca, sostituisci]: il ramo del click torna alla sola griglia (G48), e la regola del medio vive nel MODULO
   (30/11), quindi la sua iniezione va applicata a quel file — il banco applica ogni riga al file che nomina */
const PAGINA = "apps/genesi/genesi.html", MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [PAGINA, `    if(estremo){ mx=estremo.x; my=estremo.y; }
    else if(_orto)`,
   `    if(false){ }
    else if(_orto)`],
  [MODULO, `  const m = puntoSnapEstremo(puntiMediDisegno(profilo, piede, tratti), mx, my, tolleranza);`,
   `  const m = null;`],
  /* 01/12 — senza l'incrocio, il cursore sull'incrocio non aggancia (o aggancia al medio) */
  [MODULO, `  if(x) return { ...x, tipo:'incrocio' };`, `  /* incrocio tolto */`],
  /* 01/12 — senza la perpendicolare, il cursore sul piede non aggancia */
  [MODULO, `  if(pp) return { ...pp, tipo:'perpendicolare' };`, `  /* perpendicolare tolta */`],
  /* 01/12 — l'interruttore «Ortogonale» acceso non cambia il click */
  [PAGINA, `    const _orto=(!estremo && D2.ortho) ? puntoOrtogonale(_da, mx, my) : null;`, `    const _orto=null;`],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  const perQui = CONTROPROVA ? DIFETTI.filter(([f]) => p.endsWith(f)) : [];
  if (perQui.length) {
    let t = corpo.toString("utf8");
    for (const [, a, b] of perQui) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID. Un banco che trova la porta occupata e
   la RIUSA non fallisce: misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-snap-estremo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-snap-estremo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => {
  prove++;
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

async function apriDesign() {
  const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
  pg.__err = []; pg.on("pageerror", (e) => pg.__err.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const scadenza = Date.now() + 25000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
  await pg.waitForTimeout(300);
  await pg.click('#bottomnav button[data-scr="design"]');
  await pg.waitForTimeout(600);
  await pg.click("#dtTratto");
  await pg.waitForTimeout(200);
  return pg;
}
/* Converte un punto in metri (coordinate della mappa) in coordinate di
   VIEWPORT assolute, come genesi-tratti.mjs ma con `mouse.move`/`mouse.down`
   invece di un click sul locator: un click/hover per POSIZIONE relativa a
   un elemento rifiuta di agire se qualcos'altro (qui `#d2-scheda`, il
   pannello sotto il canvas) intercetta quel punto — anche quando il punto
   è dentro il rettangolo del canvas per come lo calcola questa funzione. Il
   mouse vero non ha questo scrupolo: dispatcha dove gli si dice. */
async function puntoVero(pg, mx, my) {
  /* ⛔ 27/11 — LA PIANTA SI PORTA AL CENTRO DELLO SCHERMO PRIMA DI PRENDERNE LE
     COORDINATE. Questo banco muove il mouse VERO a coordinate di schermo, e il
     mouse vero «dispatcha dove gli si dice»: anche sulla barra di navigazione
     in basso, che è fissa e sta SOPRA la pagina. Il giorno in cui i comandi del
     Progetto 2D sono diventati alti 44 px la pianta è scesa di 62 px, il primo
     clic è caduto a y = 825 — sul tasto «Home» — e la schermata è cambiata
     sotto il banco: il secondo clic non trovava più la pianta. Il prodotto non
     c'entrava. `scrollIntoViewIfNeeded` non basta: una pianta dentro lo
     schermo ma SOTTO la barra per lui è «in vista». */
  await pg.evaluate(() => document.getElementById("d2-canvas").scrollIntoView({ block: "center" }));
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate(([mx, my]) => {
    const D2 = window.__genesi.D2, m = D2._m, c = document.getElementById("d2-canvas");
    return { x: (m.startX + mx * m.scale) / c.width, y: (m.faceY + my * m.scale) / c.height };
  }, [mx, my]);
  return { x: box.x + rel.x * box.width, y: box.y + rel.y * box.height };
}
async function clicCanvas(pg, mx, my) {
  const p = await puntoVero(pg, mx, my);
  await pg.mouse.move(p.x, p.y);
  await pg.mouse.down(); await pg.mouse.up();
  await pg.waitForTimeout(150);
}
/* Sposta il mouse di N pixel-schermo veri da un punto della mappa, senza
   ripassare dalla conversione mappa→schermo: è la stessa unità in cui G48
   misura la sua tolleranza (10 px / scala), quindi un offset di pochi
   pixel-schermo resta dentro la finestra di aggancio qualunque sia la
   scala corrente — a differenza di un offset in METRI, che a uno zoom
   diverso potrebbe cadere fuori tolleranza o restare troppo vicino al
   punto di partenza per essere un test onesto. */
async function vicinoA(pg, mx, my, dxPx, dyPx) {
  const p = await puntoVero(pg, mx, my);
  return { x: p.x + dxPx, y: p.y + dyPx };
}
async function muoviA(pg, punto) { await pg.mouse.move(punto.x, punto.y); await pg.waitForTimeout(150); }
async function cliccaA(pg, punto) { await pg.mouse.move(punto.x, punto.y); await pg.mouse.down(); await pg.mouse.up(); await pg.waitForTimeout(150); }

console.log(`\n════════ Genesi: lo snap a un estremo già disegnato (G48)${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await apriDesign();
dice(pg.__err.length === 0, "la pagina non solleva errori", pg.__err.slice(0, 2));
dice((await pg.evaluate(() => window.__genesi.D2.snap)) === false, "lo snap alla griglia parte spento (il caso che conta: solo G48 deve agganciare)");

/* Un primo tratto con due punti veri, da usare come bersaglio dello snap.
   Il punto VERO memorizzato (letto indietro, non assunto) può differire di
   qualche centesimo da (10,5)/(20,8): la conversione schermo→mappa passa
   dal riquadro del canvas in pixel CSS, e l'arrotondamento non è garantito
   zero. Per questo ogni confronto qui sotto usa il punto letto indietro
   come bersaglio, mai il numero che gli è stato chiesto. */
await clicCanvas(pg, 10, 5);
await clicCanvas(pg, 20, 8);
await pg.click("#dtTrattoFine");
await pg.waitForTimeout(200);
const t0 = await pg.evaluate(() => window.__genesi.D2.tratti);
dice(t0.length === 1 && t0[0].pts.length === 2 && t0[0].aperto === false,
  `il tratto bersaglio è chiuso con due punti (letto: ${t0.length} tratti, ${t0[0]?.pts.length} punti)`, t0);
const bersaglio = t0[0].pts[0];

/* L'ANTEPRIMA: avvicinandosi al bersaglio deve comparire (3 px veri di
   distanza, ben dentro i 10 px di tolleranza di G48), allontanandosi deve
   sparire. */
await muoviA(pg, await vicinoA(pg, bersaglio.x, bersaglio.y, 1, 1));
const hoverVicino = await pg.evaluate(() => window.__genesi.d2HoverSnap);
if (SCATTO) await pg.locator("#d2-canvas").screenshot({ path: `${SCATTO}/snap-estremo.png` });
dice(hoverVicino && hoverVicino.x === bersaglio.x && hoverVicino.y === bersaglio.y,
  `l'anteprima aggancia al bersaglio (${bersaglio.x},${bersaglio.y}) quando il cursore è a 3 px (letto: ${JSON.stringify(hoverVicino)})`, hoverVicino);

await clicCanvas(pg, 27, 2); // solo per allontanare il cursore prima dell'hover: nessun effetto su D2 (nessun tratto aperto a quel punto ancora)
const hoverLontano = await pg.evaluate(() => window.__genesi.d2HoverSnap);
dice(hoverLontano === null, `l'anteprima sparisce quando il cursore è lontano da tutto (letto: ${JSON.stringify(hoverLontano)})`, hoverLontano);
const dopoHoverLontano = await pg.evaluate(() => window.__genesi.D2.tratti.length);
dice(dopoHoverLontano === 2, `il click di allontanamento apre comunque un secondo tratto (atteso, serve al prossimo controllo): ${dopoHoverLontano}`, dopoHoverLontano);

/* IL CASO CHE CONTA: un click a 3 px dal bersaglio aggancia ESATTAMENTE
   a quel punto, non al punto grezzo sotto il dito. Il tratto aperto dal
   click di allontanamento qui sopra viene tolto con Ctrl+Z, così il click
   di prova riparte da zero tratti aggiuntivi. */
await pg.keyboard.press("Control+z");
await pg.waitForTimeout(150);
await cliccaA(pg, await vicinoA(pg, bersaglio.x, bersaglio.y, 1, 1));
const t1 = await pg.evaluate(() => window.__genesi.D2.tratti);
const p1 = t1[1]?.pts?.[0];
dice(t1.length === 2 && p1 && p1.x === bersaglio.x && p1.y === bersaglio.y,
  `⛔ un click a 3 px dal bersaglio aggancia ESATTAMENTE a quel punto, non al punto grezzo (letto: ${t1.length} tratti, nuovo punto ${JSON.stringify(p1)}, bersaglio ${JSON.stringify(bersaglio)})`,
  t1);

/* Un click lontano da tutto non aggancia a niente: il secondo punto del
   tratto appena aperto resta vicino a dove il dito ha toccato, non al
   bersaglio (troppo lontano per la tolleranza di 10 px). */
await clicCanvas(pg, 27, 2);
const t2 = await pg.evaluate(() => window.__genesi.D2.tratti);
const p2 = t2[1]?.pts?.[1];
dice(p2 && Math.abs(p2.x - bersaglio.x) > 1 && Math.abs(p2.y - bersaglio.y) > 1,
  `un click lontano da ogni estremo esistente non aggancia al bersaglio (letto: ${JSON.stringify(p2)}, bersaglio ${JSON.stringify(bersaglio)})`, p2);

/* ⏱️ 30/11 — IL PUNTO MEDIO. Lontano dagli estremi del tratto bersaglio, al centro del suo segmento: l'anteprima
   dice «medio», e il click aggancia esattamente il medio (calcolato dai due punti LETTI indietro, non chiesti). */
const b2 = t0[0].pts[1], medio = { x: (bersaglio.x + b2.x) / 2, y: (bersaglio.y + b2.y) / 2 };
await muoviA(pg, await vicinoA(pg, medio.x, medio.y, 1, 1));
const hoverMedio = await pg.evaluate(() => window.__genesi.d2HoverSnap);
if (SCATTO) await pg.locator("#d2-canvas").screenshot({ path: `${SCATTO}/snap-medio.png` });
dice(hoverMedio && hoverMedio.tipo === "medio" && hoverMedio.x === medio.x && hoverMedio.y === medio.y,
  `l'anteprima aggancia al PUNTO MEDIO del segmento (${medio.x},${medio.y}) e lo dichiara (letto: ${JSON.stringify(hoverMedio)})`, hoverMedio);
await cliccaA(pg, await vicinoA(pg, medio.x, medio.y, 1, 1));
const t3 = await pg.evaluate(() => window.__genesi.D2.tratti);
const p3 = t3[t3.length - 1]?.pts?.slice(-1)[0];
dice(p3 && p3.x === medio.x && p3.y === medio.y,
  `⛔ un click a 1 px dal punto medio aggancia ESATTAMENTE il medio (letto: ${JSON.stringify(p3)}, medio ${JSON.stringify(medio)})`, t3);

/* ⏱️ 01/12 — L'INCROCIO. Si chiude il tratto aperto e se ne disegna uno verticale che taglia il segmento bersaglio
   lontano dai suoi estremi e dal suo medio. L'incrocio atteso si CALCOLA dai punti letti indietro (non da quelli
   chiesti), e il click lo scrive arrotondato al centimetro come ogni altro punto del tratto. */
await pg.click("#dtTrattoFine"); await pg.waitForTimeout(150);
const xT = bersaglio.x + (b2.x - bersaglio.x) * 0.3;
await clicCanvas(pg, xT, 1); await clicCanvas(pg, xT, 12);
await pg.click("#dtTrattoFine"); await pg.waitForTimeout(150);
const t4 = await pg.evaluate(() => window.__genesi.D2.tratti), v = t4[t4.length - 1]?.pts || [];
let inc = null;
if (v.length === 2) { const [a, c] = v, rx = b2.x - bersaglio.x, ry = b2.y - bersaglio.y, sx = c.x - a.x, sy = c.y - a.y, den = rx * sy - ry * sx;
  if (den !== 0) { const t = ((a.x - bersaglio.x) * sy - (a.y - bersaglio.y) * sx) / den; inc = { x: bersaglio.x + t * rx, y: bersaglio.y + t * ry }; } }
dice(inc && Math.abs(inc.x - medio.x) > 1, `il tratto che taglia il bersaglio è disegnato, e l'incrocio sta lontano dal medio (incrocio ${JSON.stringify(inc)})`, t4);
await clicCanvas(pg, 27, 12); // apre un tratto nuovo lontano: serve un tratto aperto per avere l'anteprima
await muoviA(pg, await vicinoA(pg, inc.x, inc.y, 1, 1));
const hoverInc = await pg.evaluate(() => window.__genesi.d2HoverSnap);
if (SCATTO) await pg.locator("#d2-canvas").screenshot({ path: `${SCATTO}/snap-incrocio.png` });
dice(hoverInc && hoverInc.tipo === "incrocio" && Math.abs(hoverInc.x - inc.x) < 1e-9 && Math.abs(hoverInc.y - inc.y) < 1e-9,
  `l'anteprima aggancia all'INCROCIO delle due linee e lo dichiara (letto: ${JSON.stringify(hoverInc)})`, hoverInc);
await cliccaA(pg, await vicinoA(pg, inc.x, inc.y, 1, 1));
const t5 = await pg.evaluate(() => window.__genesi.D2.tratti);
const p5 = t5[t5.length - 1]?.pts?.slice(-1)[0];
dice(p5 && p5.x === +inc.x.toFixed(2) && p5.y === +inc.y.toFixed(2),
  `⛔ un click a 1 px dall'incrocio aggancia l'incrocio, al centimetro (letto: ${JSON.stringify(p5)}, incrocio ${JSON.stringify(inc)})`, t5);

/* ⏱️ 01/12 — LA PERPENDICOLARE. Si chiude il tratto e se ne apre uno nuovo in P, sopra il segmento bersaglio; il
   piede della perpendicolare da P (letto indietro) al segmento si CALCOLA dai punti letti, e il cursore vicino al
   piede deve agganciarlo. P è scelto perché il piede cada lontano dal medio e dagli estremi del bersaglio. */
await pg.click("#dtTrattoFine"); await pg.waitForTimeout(150);
await clicCanvas(pg, bersaglio.x + (b2.x - bersaglio.x) * 0.95, 1);
const t6 = await pg.evaluate(() => window.__genesi.D2.tratti), P = t6[t6.length - 1]?.pts?.[0];
let piedeP = null;
if (P) { const rx = b2.x - bersaglio.x, ry = b2.y - bersaglio.y, t = ((P.x - bersaglio.x) * rx + (P.y - bersaglio.y) * ry) / (rx * rx + ry * ry);
  if (t > 0 && t < 1) piedeP = { x: bersaglio.x + t * rx, y: bersaglio.y + t * ry }; }
dice(piedeP && Math.hypot(piedeP.x - medio.x, piedeP.y - medio.y) > 1.5 && Math.hypot(piedeP.x - b2.x, piedeP.y - b2.y) > 1.5,
  `il piede della perpendicolare da ${JSON.stringify(P)} cade dentro il bersaglio, lontano dal medio e dagli estremi (${JSON.stringify(piedeP)})`, t6);
await muoviA(pg, await vicinoA(pg, piedeP.x, piedeP.y, 1, 1));
const hoverPerp = await pg.evaluate(() => window.__genesi.d2HoverSnap);
if (SCATTO) await pg.locator("#d2-canvas").screenshot({ path: `${SCATTO}/snap-perpendicolare.png` });
dice(hoverPerp && hoverPerp.tipo === "perpendicolare" && Math.abs(hoverPerp.x - piedeP.x) < 1e-9 && Math.abs(hoverPerp.y - piedeP.y) < 1e-9,
  `l'anteprima aggancia al piede della PERPENDICOLARE e lo dichiara (letto: ${JSON.stringify(hoverPerp)})`, hoverPerp);
await cliccaA(pg, await vicinoA(pg, piedeP.x, piedeP.y, 1, 1));
const t7 = await pg.evaluate(() => window.__genesi.D2.tratti);
const p7 = t7[t7.length - 1]?.pts?.slice(-1)[0];
dice(p7 && p7.x === +piedeP.x.toFixed(2) && p7.y === +piedeP.y.toFixed(2),
  `⛔ un click a 1 px dal piede aggancia il piede, al centimetro (letto: ${JSON.stringify(p7)}, piede ${JSON.stringify(piedeP)})`, t7);

/* ⏱️ 01/12 — L'ORTOGONALE. Si accende l'interruttore, si chiude il tratto e se ne apre uno in una zona libera; il
   punto dopo, cliccato un po' storto, deve restare sull'orizzontale (poi sulla verticale) del precedente, LETTO
   indietro. E vicino a un punto già disegnato l'aggancio vince sull'ortogonale. */
await pg.click("#dtTrattoFine"); await pg.waitForTimeout(150);
await pg.click("#dlOrto"); await pg.waitForTimeout(150);
dice(await pg.evaluate(() => window.__genesi.D2.ortho === true && document.getElementById("dlOrto").classList.contains("on")), "il bottone «Ortogonale» si accende (stato e aspetto)");
await clicCanvas(pg, 2, 10);
const o0 = (await pg.evaluate(() => window.__genesi.D2.tratti)).slice(-1)[0]?.pts?.[0];
await muoviA(pg, await vicinoA(pg, 8, 10.8, 0, 0));
const hOrto = await pg.evaluate(() => window.__genesi.d2HoverOrto);
if (SCATTO) await pg.locator("#d2-canvas").screenshot({ path: `${SCATTO}/ortogonale.png` });
dice(hOrto && o0 && hOrto.y === o0.y && hOrto.da.x === o0.x, `l'anteprima mostra il punto sull'orizzontale del precedente (letto: ${JSON.stringify(hOrto)}, partenza ${JSON.stringify(o0)})`, hOrto);
await cliccaA(pg, await vicinoA(pg, 8, 10.8, 0, 0));
const o1 = (await pg.evaluate(() => window.__genesi.D2.tratti)).slice(-1)[0]?.pts?.[1];
dice(o1 && o1.y === o0.y && Math.abs(o1.x - 8) < 0.5, `⛔ cliccato storto, il punto resta in ORIZZONTALE (letto: ${JSON.stringify(o1)}, partenza ${JSON.stringify(o0)})`, o1);
await cliccaA(pg, await vicinoA(pg, 8.6, 4, 0, 0));
const o2 = (await pg.evaluate(() => window.__genesi.D2.tratti)).slice(-1)[0]?.pts?.[2];
dice(o2 && o1 && o2.x === o1.x && Math.abs(o2.y - 4) < 0.5, `⛔ e poi in VERTICALE (letto: ${JSON.stringify(o2)}, precedente ${JSON.stringify(o1)})`, o2);
await muoviA(pg, await vicinoA(pg, bersaglio.x, bersaglio.y, 1, 1));
const hVince = await pg.evaluate(() => ({ s: window.__genesi.d2HoverSnap, o: window.__genesi.d2HoverOrto }));
dice(hVince.s && hVince.s.tipo === "estremo" && hVince.o === null, `vicino a un punto già disegnato l'aggancio vince sull'ortogonale (letto: ${JSON.stringify(hVince)})`, hVince);
await pg.click("#dlOrto"); await pg.waitForTimeout(150);

if (CONTROPROVA) {
  dice(colpiti.size === DIFETTI.length,
    `l'iniezione ha trovato e sostituito il suo testo nella pagina servita (${colpiti.size}/${DIFETTI.length})`,
    [...colpiti]);
}

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close();
srv.close();
/* ⏱️ 29/11 — IN CONTROPROVA IL BANCO GIRA IL VERDETTO. Usciva 1 ogni volta che una prova cadeva, cioè proprio
   quando la controprova RIUSCIVA — e 0 se col difetto rimesso non fosse caduto niente. Il giro (`tutti.mjs`)
   giudica `codice === 0` («una controprova riuscita esce con 0: il banco stesso gira il verdetto»), quindi
   questa passata risultava «da guardare» a ogni giro, e sarebbe risultata «a posto» il giorno in cui fosse
   diventata cieca. Riuscita = tutte le iniezioni hanno trovato il loro pezzo E almeno una prova è caduta. */
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
