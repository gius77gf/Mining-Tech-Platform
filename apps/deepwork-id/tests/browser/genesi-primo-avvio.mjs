/* GENESI — IL PRIMO AVVIO: L'AVVERTENZA SI LEGGE DALL'INIZIO E «HO CAPITO» SI PUÒ PREMERE.
     node genesi-primo-avvio.mjs [--porta=9006]
     node genesi-primo-avvio.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 dalla passata sulle finestre di Genesi, misurando col TOCCO VERO (non con un click da codice,
   che arriva al bottone anche quando sopra c'è qualcos'altro). Al primo avvio compare l'avvertenza col bottone
   «Ho capito»:
     · a 320×568, a 360×600 e col telefono in orizzontale (667×375) il bottone stava SOTTO la barra in basso
       (l'avvertenza era a z-index 50, la barra a 70). Il tocco finiva sulla barra — a 360×600 cambiava
       schermata dietro il velo — e l'avvertenza restava aperta: su quei telefoni non si entrava in Genesi;
     · quando la scheda è più alta dello schermo il centraggio la tagliava in alto, dove non si scorre: a
       320×568 il titolo cominciava 26 px sopra lo schermo;
     · «Ho capito» era alto 32 px (la misura della casa per un tocco è 44).

   Come farebbe una persona: si spunta la casella col dito, si scorre fino al bottone se non si vede, lo si
   tocca al centro. Poi si guarda che cosa è successo DAVVERO: l'avvertenza chiusa, il consenso salvato, la
   schermata rimasta la Home.

   ⏱️ 29/11, stessa giornata — IL BANCO PASSA DALL'ACCESSO, COME IL CLIENTE. Su `127.0.0.1` e `localhost` Genesi
   SALTA la schermata d'accesso (modo sviluppo): quindi nessun banco l'aveva mai misurata, mentre chi usa il
   prodotto la vede a ogni avvio. Qui la pagina si apre da `127.0.0.2` — lo stesso computer, ma un indirizzo che
   per Genesi non è «di sviluppo» — e «Accedi» si tocca davvero. Misurato così: l'accesso funzionava a tutte le
   misure, ma col telefono in orizzontale la scheda era tagliata in alto, dove non si scorre.

   ⚠️ LA PRECONDIZIONE: se a una misura l'accesso o l'avvertenza non compaiono, quella misura va fra i NON
   MISURATI e il banco non esce zero. E se `127.0.0.2` non risponde (un sistema che non instrada tutta la rete
   127/8 su sé stesso) il banco si ferma dicendolo: da `127.0.0.1` misurerebbe un altro percorso.
   ⚠️ FUORI PERIMETRO, DICHIARATO: qui il browser non ha barre proprie; su un telefono vero lo spazio visibile è
   più basso di quello dichiarato dal modello — è la ragione per cui si provano anche 360×600 e l'orizzontale. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9006;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html", CASA = "127.0.0.2";
const DIFETTI = [
  [PAGINA, `#screen-login{position:fixed;inset:0;z-index:150;display:none;padding:20px;overflow-y:auto;`, `#screen-login{position:fixed;inset:0;z-index:150;display:none;align-items:center;justify-content:center;padding:20px;`],
  [PAGINA, `#screen-login .lg-wrap{position:relative;width:100%;max-width:344px;margin:auto}`, `#screen-login .lg-wrap{position:relative;width:100%;max-width:344px}`],
  [PAGINA, `#consenso{position:fixed;inset:0;z-index:90;`, `#consenso{position:fixed;inset:0;z-index:50;`],
  [PAGINA, `display:flex;padding:20px;overflow-y:auto}\n#consenso .card{max-width:520px;margin:auto;`, `display:flex;align-items:center;justify-content:center;padding:20px}\n#consenso .card{max-width:520px;`],
  [PAGINA, `#consenso .foot .btn{min-height:44px;min-width:44px}`, ``],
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
const SEGNO = join(R, "__genesi-avvio-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-avvio-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
  const eco2 = await fetch(`http://${CASA}:${PORTA}/__genesi-avvio-${process.pid}`).then((r) => r.text()).catch(() => "");
  if (eco2.trim() !== String(process.pid)) { console.error(`✗ ${CASA} non risponde col mio server: da 127.0.0.1 Genesi salta l'accesso, e misurerei un altro percorso. NON MISURATO.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

console.log(`\n════════ Genesi: il primo avvio${CONTROPROVA ? " · controprova" : ""} ════════`);

const tuttiErrori = [];
for (const [w, h, nome] of [[320, 568, "telefono piccolo"], [360, 600, "telefono con le barre del browser"], [667, 375, "telefono in orizzontale"], [568, 320, "telefono piccolo in orizzontale"], [390, 664, "telefono"], [1100, 800, "computer"]]) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, locale: "it-IT", hasTouch: true });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => tuttiErrori.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://${CASA}:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const dove = `${w}×${h} (${nome})`;
  /* L'ACCESSO, come lo vede il cliente: compare dopo la schermata d'avvio */
  const accessoSu = await pg.waitForFunction(() => { const l = document.getElementById("screen-login"), c = l && getComputedStyle(l); return c && c.display !== "none" && c.opacity === "1" && !document.getElementById("splash"); }, null, { timeout: 15000 }).then(() => true).catch(() => false);
  if (!accessoSu) { nonMisurati.push(`a ${dove} la schermata d'accesso non è comparsa`); await cx.close(); continue; }
  await pg.waitForTimeout(700);   // l'animazione d'ingresso sposta la scheda: si misura da ferma
  const acc = await pg.evaluate(() => { const lg = document.getElementById("screen-login"); lg.scrollTop = 0;
    return { scheda: Math.round(lg.querySelector(".lg-box").getBoundingClientRect().top), marchio: Math.round(lg.querySelector(".lg-word").getBoundingClientRect().top) }; });
  const toccabile = async (id, ms) => { const fine = Date.now() + ms; for (;;) { const libero = await pg.evaluate((i) => { const el = document.getElementById(i), r = el.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && (e === el || el.contains(e)); }, id); if (libero || Date.now() > fine) return libero; await pg.waitForTimeout(150); } };
  await pg.locator("#loginBtn").scrollIntoViewIfNeeded().catch(() => {});
  await toccabile("loginBtn", 4000);
  const ca = await pg.evaluate(() => { const r = document.getElementById("loginBtn").getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, Math.round(r.height)]; });
  if (ca[1] >= 0 && ca[1] <= h) await pg.touchscreen.tap(ca[0], ca[1]);
  const su = await pg.waitForFunction(() => getComputedStyle(document.getElementById("consenso")).display !== "none", null, { timeout: 8000 }).then(() => true).catch(() => false);
  dice(acc.scheda >= 0 && acc.marchio >= 0 && ca[2] >= 44 && su,
    `⛔ ${dove}: la scheda dell'accesso comincia DENTRO lo schermo, e toccato «Accedi» si entra (prima, in orizzontale: scheda tagliata in alto, dove non si scorre)`, JSON.stringify({ ...acc, accediAlto: ca[2], entrato: su }), "accesso");
  if (!su) { nonMisurati.push(`a ${dove} l'avvertenza del primo avvio non è comparsa dopo l'accesso`); await cx.close(); continue; }
  await pg.waitForFunction(() => getComputedStyle(document.getElementById("screen-login")).display === "none", null, { timeout: 4000 }).catch(() => {});
  await pg.waitForTimeout(300);
  const prima = await pg.evaluate(() => { const co = document.getElementById("consenso"), card = co.querySelector(".card"), okb = document.getElementById("consensoOk").getBoundingClientRect();
    co.scrollTop = 0; return { cima: Math.round(card.getBoundingClientRect().top), titolo: Math.round(card.querySelector("h2").getBoundingClientRect().top), okAlto: Math.round(okb.height), okLargo: Math.round(okb.width), corpo: document.documentElement.scrollWidth + "/" + innerWidth }; });
  dice(prima.cima >= 0 && prima.titolo >= 0 && prima.corpo === w + "/" + w,
    `⛔ ${dove}: la scheda dell'avvertenza comincia DENTRO lo schermo, col titolo che si legge (prima, a 320×568: 26 px sopra, dove non si scorre)`, JSON.stringify(prima), "cima");
  dice(prima.okAlto >= 44 && prima.okLargo >= 44, `${dove}: «Ho capito» è alto almeno 44 px (prima: 32)`, JSON.stringify([prima.okLargo, prima.okAlto]), "misura");
  /* come una persona: spunta col dito, scorre fino al bottone, lo tocca al centro */
  const centro = (id) => pg.evaluate((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, id);
  /* ⚠️ LA PRECONDIZIONE DEL TOCCO: la schermata d'accesso SVANISCE sopra l'avvertenza per qualche decimo di
     secondo, e un tocco partito in quel momento finisce su di lei (misurato: sotto carico la casella restava
     non spuntata, una volta su otto — un'accusa intermittente a un prodotto sano). Una persona aspetta di
     vedere la casella: qui si aspetta che al suo centro ci sia LEI. Se dopo sei secondi sopra c'è ancora
     qualcos'altro si tocca lo stesso, e la riga cade dicendo chi la copre: quello sì sarebbe un difetto. */
  const sopra = (id) => pg.evaluate((i) => { const el = document.getElementById(i), r = el.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !e ? "niente (fuori schermo)" : (e === el || el.contains(e) || (e.closest("label") && e.closest("label").contains(el))) ? "" : e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + " in " + ((e.closest("[id]") || {}).id || "?"); }, id);
  const aspettaToccabile = async (id, ms) => { const fine = Date.now() + ms; let chi = await sopra(id); while (chi && Date.now() < fine) { await pg.waitForTimeout(150); chi = await sopra(id); } return chi; };
  await pg.locator("#disclaimerChk").scrollIntoViewIfNeeded().catch(() => {});
  const copreCasella = await aspettaToccabile("disclaimerChk", 6000);
  const c1 = await centro("disclaimerChk"); await pg.touchscreen.tap(c1[0], c1[1]);
  await pg.waitForFunction(() => document.getElementById("disclaimerChk").checked, null, { timeout: 2500 }).catch(() => {});
  await pg.locator("#consensoOk").scrollIntoViewIfNeeded().catch(() => {}); await pg.waitForTimeout(250);
  const copreBottone = await aspettaToccabile("consensoOk", 2500);
  const c2 = await centro("consensoOk"), inSchermo = c2[1] >= 0 && c2[1] <= h;
  if (inSchermo) await pg.touchscreen.tap(c2[0], c2[1]);
  await pg.waitForFunction(() => getComputedStyle(document.getElementById("consenso")).display === "none", null, { timeout: 2500 }).catch(() => {});
  const dopo = await pg.evaluate(() => ({ spuntata: document.getElementById("disclaimerChk").checked, chiusa: getComputedStyle(document.getElementById("consenso")).display === "none", schermata: document.body.className.replace(/\s+/g, " ").trim(), accettato: localStorage.getItem("genesiDisclaimerV1") }));
  dice(dopo.spuntata && inSchermo && dopo.chiusa && dopo.accettato === "1" && /\bscr-home\b/.test(dopo.schermata),
    `⛔ ${dove}: spuntata la casella e toccato «Ho capito», l'avvertenza si CHIUDE, il consenso è salvato e si resta sulla Home (prima, sui telefoni bassi: il tocco finiva sulla barra in basso)`,
    JSON.stringify({ ...dopo, bottoneNelloSchermo: inSchermo, yDelBottone: Math.round(c2[1]), sopraLaCasella: copreCasella || "lei", sopraIlBottone: copreBottone || "lui" }), "tocco");
  await cx.close();
}
dice(tuttiErrori.length === 0, "nessun errore di pagina al primo avvio, alle sei misure", tuttiErrori[0]);

const ATTESE = 25;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato primo avvio di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 per misura × 6, più gli errori di pagina)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["accesso", "cima", "misura", "tocco"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
