/* GENESI — IL PANNELLO «PARAMETRI» DEL 3D: SI ARRIVA IN FONDO, E I SUOI NUMERI SONO QUELLI DEL 2D.
     node genesi-pannello-3d.mjs [--porta=8990]
     node genesi-pannello-3d.mjs --controprova        (rimette i difetti: DEVE cadere dove dichiara)
     node genesi-pannello-3d.mjs --controprova=cima   (rimette SOLO il difetto sull'altezza massima)

   Nato il 28/11 da una seconda passata sulla schermata 3D (scatti guardati a 430 e 320 px, poi misurati):
     · sotto i 480 px la barra del tempo va su due righe ed è alta 141 px; il pannello «Parametri», fermo a
       154 px dal fondo, le finiva SOTTO per 66 px: scorso fino in fondo, l'ultima opzione («Audio») restava
       coperta dalla barra e non si poteva toccare. Misurato a 5 larghezze × 4 altezze: 20 casi su 20;
     · il riquadro in alto diceva «sequenza 560 ms» dove il 2D della STESSA volata dice 567: stampava l'ultimo
       tempo dopo lo scatter d'innesco che la simulazione aggiunge di proposito (il campione), non il nominale;
     · «n=1.68» e «Fini <2.5 cm» col punto, accanto a «PF 0,55 kg/m³» con la virgola.
   ⏱️ Stessa sera, gli strumenti del pannello (lo scatto guardato, poi quattro misure):
     · la pezzatura obiettivo «35,5» dava la maglia di «35»: il campo era letto con `parseFloat`, che alla virgola
       si ferma;
     · «abc» nell'obiettivo e «boh» nelle misure non ricevevano una parola di risposta;
     · il campione «Kuz-Ram» della legenda del grafico non era dipinto: una linea orizzontale col tratto a
       gradiente ha il riquadro alto zero. Qui si CONTANO i pixel colorati dove sta il campione (uno scatto del
       suo rettangolo, riletto su una tela): prima 0, contro i 205 del campione «Misurato»;
     · il vento nasceva «0.8».
   La domanda sul fondo si fa col browser e non col conto dei px: `elementFromPoint` al centro dell'ultimo
   comando, che deve rispondere quel comando (o un suo discendente) — non un antenato, non la barra.

   ⚠️ DUE CONTROPROVE, PERCHÉ DUE DIFETTI SI ESCLUDONO: togliendo la regola intera il pannello torna a 154 px dal
   fondo (e finisce sotto la barra), ma lì non sale mai fino ai bottoni in alto; quel secondo difetto esiste solo
   CON i 228 px e SENZA il limite sull'altezza. Una controprova sola avrebbe dichiarato «cima» non distinguibile.
   ⚠️ LA PRECONDIZIONE: se la volata non si apre, la simulazione non parte o il pannello non compare, il banco
   lo dichiara fra i NON MISURATI e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: schermi più larghi di 630 px (lì il pannello è una colonna a sinistra, un'altra
   forma), e il telefono coricato. E «Numero fori» nel pannello, che su una volata a più file mostra i fori PER
   FILA: è una voce aperta di roadmap, non una cosa che questo banco giudica. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const _arg = process.argv.find((a) => a.startsWith("--controprova")) || "";
const CONTROPROVA = !!_arg, SOLO_CIMA = _arg === "--controprova=cima";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8990;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `  @media(max-width:480px){ #params{bottom:228px;max-height:min(44vh, calc(100vh - 344px))} }\n`, ``],
  [PAGINA, `const seq = Math.round(SIM.fori.length ? Math.max(...SIM.fori.map(f=>f.tNom)) : 0), fr = SIM.frag;`, `const seq = Math.round(SIM.lastDet), fr = SIM.frag;`],
  [PAGINA, "Kuz-Ram (n=${gfix(fr.n,2)})", "Kuz-Ram (n=${fr.n})"],
  [PAGINA, "Fini &lt;${gfix(_fThr,1)} cm", "Fini &lt;${_fThr} cm"],
  [PAGINA, `  const _lt=gLeggi('inv-x50'), t=_lt.ok ? _lt.valore : NaN;
  if(!(t>0)){ out.innerHTML = _lt.vuoto ? '' : '<span id="inv-nonletto" style="color:var(--mut2)">scrivi la pezzatura obiettivo come un numero maggiore di zero, in cm (es. 35 o 35,5)</span>'; return; }`, `  const t=parseFloat(inp.value);
  if(!(t>0)){ out.innerHTML=''; return; }`],
  [PAGINA, ` : (inp.value.trim() ? '<span id="meas-nonlette" style="color:var(--mut2)">non leggo nessuna misura: scrivi le dimensioni in cm, separate da uno spazio (es. 12 18 25)</span>' : ''); return; }`, ` : ''; return; }`],
  /* ⏱️ 14/12 — la curva granulometrica è salita nel modulo: il campione della legenda si rimette LÀ */
  ["apps/genesi/genesi-data.js", '<rect x="${padL}" y="${legY-3}" width="12" height="2" fill="url(#fragG)"/>', '<line x1="${padL}" y1="${legY-2}" x2="${padL+12}" y2="${legY-2}" stroke="url(#fragG)" stroke-width="2"/>'],
  [PAGINA, `id="pVento" min="-4" max="4" step="0.2" value="0,8">`, `id="pVento" min="-4" max="4" step="0.2" value="0.8">`],
  /* ⏱️ 29/11 — IL VENTO HA DUE SCRITTORI, e la controprova ne rimetteva uno solo. Dal giorno in cui il pannello rimette
     i suoi campi con `rimettiParametri3D` (che scrive anche il vento, con la virgola), arrivando al 3D da «Simula questa
     volata» l'attributo dell'HTML non decide più niente: con la sola iniezione qui sopra il campo restava «0,8» e la riga
     mirata non cadeva (6 su 7) — «difeso in profondità», la seconda delle cinque cause. Si toglie tutto lo strato. */
  [PAGINA, `gsv('pProf',P.prof,1); gsv('pKg',P.kg,0); gsv('pVento',P.vento,1);`, `gsv('pProf',P.prof,1); gsv('pKg',P.kg,0); $('pVento').value=P.vento;`],
];
/* il difetto che si vede solo CON la regola nuova: senza il limite sull'altezza, sugli schermi bassi il pannello sale sui bottoni */
const DIFETTI_CIMA = [
  [PAGINA, `bottom:228px;max-height:min(44vh, calc(100vh - 344px))`, `bottom:228px`],
];
const ATTIVI = SOLO_CIMA ? DIFETTI_CIMA : DIFETTI;
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    const perQui = ATTIVI.filter(([file]) => p.endsWith(file));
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
const SEGNO = join(R, "__genesi-pannello3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-pannello3d-${process.pid}`)).text();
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
const LARGHEZZE = [480, 430, 390, 360, 320], ALTEZZE = [900, 844, 667, 568];

console.log(`\n════════ Genesi: il pannello «Parametri» del 3D${CONTROPROVA ? " · controprova" + (SOLO_CIMA ? " (altezza massima)" : "") : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => {
  localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }]));
}, DESIGN);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(900);
await pg.evaluate(() => {
  const l = document.getElementById("loginBtn"); if (l) l.click();
  const c = document.getElementById("consensoOk");
  if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
});
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && window.__genesi && window.__genesi.D2.holes.length === 24 && typeof window.__genesi.D2.lastDet === "number", null, { timeout: 12000 }).then(() => true).catch(() => false);
let ultimo2D = null, pronto = false;
if (!aperta) nonMisurati.push("la volata non si è aperta nel 2D coi suoi 24 fori");
else {
  ultimo2D = await pg.evaluate(() => window.__genesi.D2.lastDet);
  await pg.evaluate(() => document.getElementById("d2-cta").click());
  const inSim = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi.SIM && window.__genesi.SIM.fori.length === 24, null, { timeout: 10000 }).then(() => true).catch(() => false);
  if (!inSim) nonMisurati.push("«Simula questa volata» non ha portato al 3D con 24 fori");
  else {
    await pg.evaluate(() => { if (!document.body.classList.contains("show-params")) document.getElementById("btnParams").click(); });
    pronto = await pg.waitForFunction(() => { const p = document.getElementById("params"); /* ⚠️ `offsetParent` di un elemento `position:fixed` è SEMPRE nullo: non dice se si vede. Si chiede lo stile. */
      return p && getComputedStyle(p).display !== "none" && p.getBoundingClientRect().height > 100 && p.scrollHeight > p.clientHeight; }, null, { timeout: 6000 }).then(() => true).catch(() => false);
    if (!pronto) nonMisurati.push("il pannello «Parametri» non è comparso (o non ha niente da scorrere)");
  }
}

if (pronto) {
  /* 1 — i numeri del riquadro sono quelli del 2D, scritti come gli altri */
  const t = await pg.evaluate(() => ({ info: document.getElementById("infochip").textContent.replace(/\s+/g, " ").trim(), frag: document.getElementById("fragchip").textContent.replace(/\s+/g, " ").trim(),
    nominale: Math.max(...window.__genesi.SIM.fori.map((f) => f.tNom)), campione: window.__genesi.SIM.lastDet }));
  dice(errori.length === 0 && /^24 fori ·/.test(t.info), "nessun errore di pagina, e il riquadro del 3D è quello della volata a due file (24 fori)", errori[0] || t.info);
  dice(Math.round(t.campione) !== Math.round(ultimo2D), `la precondizione della prova: su questa volata l'ultimo tempo CAMPIONATO (${Math.round(t.campione)} ms) è diverso dal nominale (${ultimo2D} ms) — se fossero uguali la riga qui sotto non distinguerebbe`, JSON.stringify([t.campione, ultimo2D]));
  dice(t.info.includes(`sequenza ${Math.round(ultimo2D)} ms`) && Math.round(t.nominale) === Math.round(ultimo2D),
    `⛔ il riquadro dice «sequenza ${Math.round(ultimo2D)} ms», la durata che dice il 2D (prima: ${Math.round(t.campione)} ms, l'ultimo tempo dopo lo scatter)`, t.info, "nominale");
  dice(/Kuz-Ram \(n=\d,\d\d\)/.test(t.frag) && /Fini <\d,\d cm/.test(t.frag) && !/\d\.\d/.test(t.info + " " + t.frag),
    "⛔ i decimali del riquadro escono con la virgola, come gli altri numeri («n=1,68», «<2,5 cm»; prima col punto)", (t.info + " ‖ " + t.frag).slice(0, 200), "virgole");

  /* 1b — gli strumenti del pannello: la virgola, l'ingresso che non si legge, la legenda, il vento */
  const scrivi = async (id, v) => { await pg.fill("#" + id, v); await pg.dispatchEvent("#" + id, "input"); await pg.dispatchEvent("#" + id, "change"); await pg.waitForTimeout(220); };
  const testo = (id) => pg.evaluate((i) => (document.getElementById(i)?.textContent || "").replace(/\s+/g, " ").trim(), id);
  await scrivi("inv-x50", "35"); const i35 = (await testo("inv-res")).slice(0, 40);
  await scrivi("inv-x50", "35,5"); const i355v = (await testo("inv-res")).slice(0, 40);
  await scrivi("inv-x50", "35.5"); const i355p = (await testo("inv-res")).slice(0, 40);
  dice(/^B \d,\d\d × S \d,\d\d m/.test(i35) && i355v === i355p && i355v !== i35, "⛔ pezzatura obiettivo «35,5»: la stessa maglia di «35.5», e diversa da «35» (prima la virgola troncava, e usciva quella di 35)", JSON.stringify([i35, i355v, i355p]), "virgola-inversa");
  await scrivi("inv-x50", "abc"); const iAbc = await testo("inv-res");
  await scrivi("meas-in", "boh"); const mBoh = await testo("meas-res");
  await scrivi("inv-x50", ""); await scrivi("meas-in", ""); const vuoti = (await testo("inv-res")) + (await testo("meas-res"));
  dice(/numero maggiore di zero/.test(iAbc) && /non leggo nessuna misura/.test(mBoh) && vuoti === "", "⛔ un ingresso che non si legge non resta muto («abc», «boh»: dice come scriverlo), e i campi vuoti restano senza messaggi", JSON.stringify([iAbc.slice(0, 50), mBoh.slice(0, 50), vuoti]), "muto");
  await scrivi("meas-in", "12 18 25 30 45 60");
  await pg.evaluate(() => { const pan = document.getElementById("params"); pan.scrollTop = document.getElementById("meastool").offsetTop - 8; });
  await pg.waitForTimeout(300);
  /* il campione è l'elemento disegnato SUBITO PRIMA della sua parola; se ne conta il colore su uno scatto del suo rettangolo */
  const campioni = await pg.evaluate(() => [...document.querySelectorAll("#meas-res svg text")].filter((t) => /^(Kuz-Ram|Misurato)$/.test(t.textContent.trim()) && t.previousElementSibling).map((t) => { const q = t.previousElementSibling.getBoundingClientRect(); return { chi: t.textContent.trim(), x: q.x, y: q.y, w: q.width, h: q.height }; }));
  const colorati = {};
  for (const c of campioni) {
    const b64 = (await pg.screenshot({ clip: { x: Math.floor(c.x) - 1, y: Math.floor(c.y + c.h / 2) - 4, width: Math.ceil(c.w) + 2, height: 8 } })).toString("base64");
    colorati[c.chi] = await pg.evaluate(async (d) => { const im = new Image(); im.src = "data:image/png;base64," + d; await im.decode(); const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const x = cv.getContext("2d"); x.drawImage(im, 0, 0);
      const px = x.getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 0; i < px.length; i += 4) { const mx = Math.max(px[i], px[i + 1], px[i + 2]), mn = Math.min(px[i], px[i + 1], px[i + 2]); if (mx > 150 && mx - mn > 70) n++; } return n; }, b64);
  }
  if (campioni.length !== 2) nonMisurati.push(`la legenda del grafico (trovati ${campioni.length} campioni su 2)`);
  else dice(colorati["Kuz-Ram"] > 10 && colorati["Misurato"] > 10, `⛔ la legenda del grafico DISEGNA i suoi due campioni (pixel colorati: Kuz-Ram ${colorati["Kuz-Ram"]}, Misurato ${colorati["Misurato"]}; prima Kuz-Ram 0)`, JSON.stringify([campioni, colorati]), "legenda");
  const vento = await pg.evaluate(() => document.getElementById("pVento").value);
  dice(vento === "0,8", "il vento nasce «0,8», con la virgola come gli altri campi (prima «0.8»)", vento, "vento");
  await scrivi("meas-in", "");
  await pg.evaluate(() => { document.getElementById("params").scrollTop = 0; });

  /* 2 — a ogni schermo da telefono: in fondo al pannello ci si arriva, e i bottoni in alto restano liberi */
  for (const w of LARGHEZZE) for (const h of ALTEZZE) {
    await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(220);
    const r = await pg.evaluate(() => {
      const pan = document.getElementById("params"), tl = document.getElementById("tl");
      /* «questo punto è mio»: l'elemento o un suo DISCENDENTE, mai un antenato */
      const tocca = (el) => { const q = el.getBoundingClientRect(), e = document.elementFromPoint(Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)); return { si: !!e && (e === el || el.contains(e)), chi: e ? (e.id || e.className || e.tagName).toString().slice(0, 24) : "niente" }; };
      pan.scrollTop = pan.scrollHeight;
      const comandi = [...pan.querySelectorAll("label.lay, .row")].filter((e) => e.offsetParent), ultimo = comandi[comandi.length - 1];
      const fondo = ultimo ? tocca(ultimo) : { si: false, chi: "nessun comando" }, pr = pan.getBoundingClientRect(), tr = tl.getBoundingClientRect();
      pan.scrollTop = 0;
      const alti = [...document.querySelectorAll("button")].filter((e) => e.offsetParent && !pan.contains(e) && !tl.contains(e) && e.getBoundingClientRect().bottom < 130 && e.getBoundingClientRect().width > 20);
      /* due domande: il centro del bottone risponde il bottone, E il pannello non gli sale sopra nemmeno per un pezzo */
      const coperti = alti.filter((e) => !tocca(e).si || e.getBoundingClientRect().bottom > pr.top + 0.5).map((e) => (e.id || e.textContent).trim().slice(0, 14));
      return { comandi: comandi.length, ultimo: ultimo ? (ultimo.id || ultimo.textContent).trim().slice(0, 20) : null, fondo, pan: Math.round(pr.top) + "→" + Math.round(pr.bottom), barra: Math.round(tr.top) + "→" + Math.round(tr.bottom), alti: alti.length, coperti, visibile: pr.height > 80 };
    });
    if (!r.visibile || r.comandi < 5 || r.alti < 3) { nonMisurati.push(`${w}×${h} (pannello ${r.pan}, ${r.comandi} comandi, ${r.alti} bottoni in alto)`); continue; }
    dice(r.fondo.si, `${w}×${h}: scorso in fondo, l'ultimo comando («${r.ultimo}») si tocca — pannello ${r.pan}, barra del tempo ${r.barra}`, `al suo centro risponde «${r.fondo.chi}»`, w <= 480 ? "fondo" : undefined);
    dice(r.coperti.length === 0, `${w}×${h}: i ${r.alti} bottoni in alto restano liberi col pannello aperto (toccabili al centro, e il pannello non ci sale sopra)`, r.coperti.join(", ") + " · pannello " + r.pan, h === 568 ? "cima" : undefined);
  }
}

const ATTESE = 8 + LARGHEZZE.length * ALTEZZE.length * 2;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato pannello del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 sui numeri, 4 sugli strumenti, ${LARGHEZZE.length} larghezze × ${ALTEZZE.length} altezze × 2)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = SOLO_CIMA ? ["cima"] : ["nominale", "virgole", "fondo", "virgola-inversa", "muto", "legenda", "vento"];
  const mancati = VOLUTI.filter((v) => !caduti.has(v));
  console.log(`(iniezioni: ${colpiti.size}/${ATTIVI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === ATTIVI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
