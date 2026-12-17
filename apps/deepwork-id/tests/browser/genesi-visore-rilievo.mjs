/* GENESI — IL VISORE DEI RILIEVI: QUELLO CHE SCRIVE SOTTO LA NUVOLA SI LEGGE, E DICE LE UNITÀ GIUSTE.
     node genesi-visore-rilievo.mjs [--porta=9003]
     node genesi-visore-rilievo.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 seguendo un rilievo dal visore alla Home, con una nuvola VERA caricata nel visore (un cono
   scritto qui, in .xyz) — scatti guardati a 430 e 320 px, poi misurati. Quattro difetti:
     · la tendina «Lato cella» usciva dal pannello di 24–32 px a OGNI larghezza (anche sul computer): la riga è
       una griglia a tre colonne, la tendina ne occupava una, larga quanto la sua voce più lunga;
     · i decimali col punto — «30.0 L × 6.0 H × 30.0 P» — e il volume senza il punto delle migliaia («1425 u³»)
       accanto ai punti che lo avevano («17.661»), mentre la Home lo scrive «1.425»;
     · su una nuvola senza coordinate reali la riga diceva «griglia 0,50 m, base 2,06 u»: la stessa lunghezza con
       due unità, e una delle due (i metri) è proprio quella che il visore dichiara di non poter garantire;
     · il suggerimento in basso parlava di mouse, rotella e tasto destro anche su un telefono.
   E in coda il percorso intero: il volume calcolato QUI, su una nuvola senza coordinate, arriva nella Home con
   la sua unità (è la precondizione che `genesi-home-rilievi` dichiarava di non poter provare: lì i record si
   seminano, qui li scrive il visore).

   ⚠️ LA PRECONDIZIONE: se il visore non arriva a scrivere il volume sotto la nuvola, la passata va fra i NON
   MISURATI e il banco non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: sul telefono il pannello copre gran parte della nuvola (a 430 px ne restano
   116 a destra) e i cursori del ritaglio sono alti 16 px: il visore si dichiara «prova» e quel ridisegno non è
   stato fatto — questo banco non lo giudica. «Senza coordinate reali» è la regola del visore (coordinate
   piccole): se sia giusta per una nuvola in metri locali è una scelta di prodotto che qui non si tocca. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9003;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const VISORE = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [VISORE, `<select id="cella" style="grid-column:2 / -1;min-width:0;width:100%;`, `<select id="cella" style="flex:1 1 auto;`],
  [VISORE, `gfix(x1-x0,1)+' L × '+gfix(z1-z0,1)+' H × '+gfix(y1-y0,1)+' P</b>`, `(x1-x0).toFixed(1)+' L × '+(z1-z0).toFixed(1)+' H × '+(y1-y0).toFixed(1)+' P</b>`],
  [VISORE, `(griglia '+gfix(_cella,2)+(_georef?' m':' u')`, `(griglia '+gfix(_cella,2)+' m'`],
  [VISORE, `gnum(Math.round(v.volume),0)+(_georef?' m³':' u³')`, `Math.round(v.volume).toLocaleString('it-IT',{useGrouping:false})+(_georef?' m³':' u³')`],
  [VISORE, `  @media(pointer:coarse){ #hint .h-mouse{ display:none; } #hint .h-tocco{ display:inline; } }`, ``],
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
const SEGNO = join(R, "__genesi-visore-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

/* un cono di raggio 15 e altezza 6, un punto ogni 20 cm: 17.661 punti. Vicino allo zero = senza coordinate
   reali per il visore; a 500.000 / 4.500.000 = georeferenziato */
const cono = (ox, oy, oz) => { const righe = [];
  for (let x = -15; x <= 15; x += 0.2) for (let y = -15; y <= 15; y += 0.2) { const d = Math.hypot(x, y); if (d > 15) continue;
    righe.push(`${(ox + x).toFixed(3)} ${(oy + y).toFixed(3)} ${(oz + 6 * (1 - d / 15)).toFixed(3)}`); }
  return Buffer.from(righe.join("\n"), "utf8"); };
const PASSATE = [
  { w: 430, h: 800, tocco: true, reale: false, file: "cono_locale.xyz", xyz: cono(20, 30, 2) },
  { w: 320, h: 800, tocco: true, reale: false, file: "cono_locale.xyz", xyz: cono(20, 30, 2) },
  { w: 1100, h: 800, tocco: false, reale: true, file: "cono_cava.xyz", xyz: cono(500000, 4500000, 340) },
];

console.log(`\n════════ Genesi: il visore dei rilievi${CONTROPROVA ? " · controprova" : ""} ════════`);

for (const P of PASSATE) {
  const nome = `${P.w} px, ${P.tocco ? "tocco" : "mouse"}, nuvola ${P.reale ? "georeferenziata" : "senza coordinate reali"}`;
  const cx = await b.newContext({ viewport: { width: P.w, height: P.h }, hasTouch: P.tocco, isMobile: P.tocco });
  const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`);
  await pg.waitForSelector("#file", { state: "attached", timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1200);
  await pg.setInputFiles("#file", { name: P.file, mimeType: "text/plain", buffer: P.xyz }).catch(() => {});
  const pronta = await pg.waitForFunction(() => /volume ≈/.test((document.getElementById("cropdim") || {}).textContent || ""), null, { timeout: 20000 }).then(() => true).catch(() => false);
  if (!pronta) { nonMisurati.push(`${nome}: il visore non ha scritto il volume sotto la nuvola (${errori[0] || "nessun errore di pagina"})`); await cx.close(); continue; }
  await pg.waitForTimeout(400);
  const v = await pg.evaluate(() => {
    const q = (id) => document.getElementById(id), box = (e) => e.getBoundingClientRect();
    const pan = q("panel"), sel = q("cella"), hint = q("hint"), hb = box(hint);
    let rec = null; try { const a = JSON.parse(localStorage.getItem("genesiNuvole") || "[]"); rec = a[a.length - 1] || null; } catch (e) {}
    return { info: q("info").innerText.replace(/\s+/g, " "), riga: q("cropdim").textContent.replace(/\s+/g, " "), hint: hint.innerText.replace(/\s+/g, " ").trim(),
      hintDentro: hb.left >= 0 && hb.right <= innerWidth + 1 && hb.bottom <= innerHeight + 1, panScorre: pan.scrollWidth - pan.clientWidth,
      tendinaFuori: Math.round(box(sel).right - (box(pan).left + pan.clientLeft + pan.clientWidth)), opzioni: [...sel.options].filter((o) => o.value).map((o) => o.textContent),
      volume: rec && rec.volume, corpo: document.documentElement.scrollWidth + "/" + innerWidth };
  });
  const u = P.reale ? "m" : "u";
  dice(errori.length === 0 && v.volume != null && v.corpo === P.w + "/" + P.w && !/\b(null|undefined|NaN)\b/.test(v.info + v.riga),
    `${nome}: nessun errore di pagina, il volume è salvato, nessuna parola del codice, la pagina non scorre di lato`, JSON.stringify([errori[0], v.volume, v.corpo]));
  dice(v.panScorre <= 1 && v.tendinaFuori <= 0,
    `⛔ ${nome}: la tendina «Lato cella» sta DENTRO il pannello, che non scorre di lato (prima: 24–32 px fuori)`, JSON.stringify({ pannelloScorreDi: v.panScorre, tendinaFuoriDi: v.tendinaFuori }), "tendina");
  dice(/Dimensioni 30,0 × 6,0 × 30,0/.test(v.info) && /Ritaglio: 30,0 L × 6,0 H × 30,0 P/.test(v.riga) && !/\d\.\d [L×HP]/.test(v.info + " " + v.riga),
    `⛔ ${nome}: le misure hanno la virgola («30,0 L × 6,0 H × 30,0 P»; prima: «30.0 L × 6.0 H»)`, v.riga.slice(0, 90), "virgola");
  dice(new RegExp(`\\(griglia \\d+,\\d{2} ${u}, quota di base [\\d.]+,\\d{2} ${u} — stima\\)`).test(v.riga) && new RegExp(`volume ≈ [\\d.]+ ${u}³`).test(v.riga) && v.opzioni.length === 4 && v.opzioni.every((o) => new RegExp(`^\\d,\\d{2} ${u}( —|$)`).test(o))
      && (P.reale ? /\(metri\)/.test(v.riga) && typeof v.volume === "string" && !/u³/.test(v.volume) : /\(unità nuvola\)/.test(v.riga) && / u³$/.test(String(v.volume))),
    `⛔ ${nome}: griglia, base, volume e voci della tendina hanno la STESSA unità («${u}»; prima, senza coordinate: «griglia 0,50 m, base 2,06 u»)`, JSON.stringify([v.riga.slice(60, 150), v.opzioni]), "unita");
  dice(/· 17\.661 punti ·/.test(v.riga) && /volume ≈ \d\.\d{3} [mu]³/.test(v.riga) && /Elementi 17\.661/.test(v.info),
    `⛔ ${nome}: il volume ha il punto delle migliaia come i punti accanto e come la Home (prima: «17.661 punti · volume ≈ 1425»)`, v.riga.slice(30, 120), "migliaia");
  dice(v.hintDentro && v.hint === (P.tocco ? "Un dito: ruota · due dita: zoom e sposta" : "Mouse: ruota · rotella: zoom · tasto destro: sposta"),
    `⛔ ${nome}: il suggerimento parla ${P.tocco ? "di DITA (prima: mouse, rotella e tasto destro su un telefono)" : "di mouse"}, e sta nello schermo`, JSON.stringify([v.hint, v.hintDentro]), "tocco");

  if (P.w === 430) {
    /* IL PERCORSO INTERO: il rilievo che il visore ha appena scritto, letto nella Home */
    await pg.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
    await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
    await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector("#hgNuvole .hg-item"), null, { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(900);
    await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
    const inHome = await pg.waitForFunction(() => document.querySelectorAll("#hgNuvole .hg-item").length === 1, null, { timeout: 12000 }).then(() => true).catch(() => false);
    if (!inHome) nonMisurati.push("la Home non mostra il rilievo appena scritto dal visore");
    else {
      const riga = await pg.evaluate(() => { const it = document.querySelector("#hgNuvole .hg-item"); return it.querySelector("b").textContent + " | " + it.querySelector("small").textContent; });
      const volVisore = (/volume ≈ ([\d.]+) u³/.exec(v.riga) || [])[1];
      dice(!!volVisore && riga.startsWith("cono_locale.xyz | ") && riga.endsWith(` · 17.661 punti nel ritaglio · volume ≈ ${volVisore} u³ (unità della nuvola, non m³)`) && /\| \d{2}\/\d{2}\/\d{4} alle \d{2}:\d{2} · /.test(riga) && errori.length === 0,
        `⛔ il percorso intero: il volume che il visore ha calcolato senza coordinate reali (${volVisore} u³) arriva nella Home con la STESSA cifra e la sua unità`, riga);
    }
  }
  await cx.close();
}

const ATTESE = 19;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato visore dei rilievi di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 per passata × 3, più il percorso fino alla Home)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["tendina", "virgola", "unita", "migliaia", "tocco"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
