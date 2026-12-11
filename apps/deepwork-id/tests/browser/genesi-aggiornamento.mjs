/* GENESI — CHI L'HA GIÀ APERTA RICEVE L'AGGIORNAMENTO, E SENZA RETE SI APRE LO STESSO (11/12).
     node genesi-aggiornamento.mjs [--porta=9937]
     node genesi-aggiornamento.mjs --controprova=rete      (il codice torna a uscire dalla cache prima: DEVE cadere)
     node genesi-aggiornamento.mjs --controprova=ricarica  (la pagina non si ricarica dopo l'import mancato: DEVE cadere)
     node genesi-aggiornamento.mjs --controprova=attesa    (la pagina aspetta la rete senza limite: DEVE cadere)
     node genesi-aggiornamento.mjs --controprova=corsa     (la pagina arrivata tardi entra nella cache: DEVE cadere)
     node genesi-aggiornamento.mjs --controprova=registra  (la copia senza rete si registra solo all'evento `load`: DEVE cadere)

   PERCHÉ ESISTE. Il service worker di Genesi (`genesi-sw.js`) serviva i file .js dalla cache PER SEMPRE e la pagina dalla
   rete, col nome della cache mai cambiato dal primo giorno del repository. Misurato aprendo Genesi coi file di una
   settimana prima (il commit VECCHIO qui sotto) e poi con quelli di oggi: la pagina nuova chiedeva al modulo vecchio
   una funzione che non aveva («does not provide an export named 'bloccoSulBordo'») e restava sullo schermo d'avvio —
   per chiunque l'avesse già aperta, a ogni aggiornamento. Questo banco rifà quel giro con un server che cambia i file
   sotto i piedi del browser, come fa la pubblicazione:
     1. due visite coi file VECCHI (il worker vecchio prende il controllo e mette in cache);
     2. i file di OGGI: entro 20 secondi Genesi è partita (la prima apertura, servita dal worker vecchio, muore; lo
        script in testa alla pagina riconosce l'import mancato e ricarica una volta), e la cache vecchia non c'è più;
     3. SENZA RETE: si riapre dalla cache, e parte;
     4. un aggiornamento DOPO il passaggio (un file di Genesi cambiato): la prima apertura lo vede già, senza ricariche;
     5. ⏱️ col SEGNALE DEBOLE (ogni file risponde 4 secondi dopo): Genesi parte entro 12 secondi. Misurato l'11/12: con
        la rete sempre prima ci voleva 22,3 s (ogni modulo aspettava la rete), col worker vecchio 6,3, con quello di
        adesso 5,6 — la pagina si chiede alla rete per al massimo 3 s, e i suoi moduli vengono dallo STESSO posto;
     6. e la pagina arrivata TARDI dalla rete non entra nella cache: se ci entrasse, la volta dopo senza rete si
        aprirebbe una pagina nuova coi moduli vecchi. Qui la pagina tarda importa un nome che il modulo in cache non ha:
        senza rete, dopo, Genesi deve partire lo stesso.
     0. ⏱️ da un browser PULITO la pagina di oggi registra la copia per lavorare senza rete. Fino all'11/12 la
        registrazione aspettava l'evento `load`, che a pagina veloce era già passato quando il modulo ci arrivava: mai
        registrata. La nascondeva il proxy del contenitore, che rallentava i font: per questo il banco li BLOCCA (i
        caratteri di Google), così misura lo stesso con e senza proxy — prima, lanciato dal giro (che toglie il proxy),
        si dichiarava NON MISURATO e da solo passava.
   ⚠️ La pagina VECCHIA ha lo stesso difetto, quindi nella fase «file vecchi» il worker vecchio lo registra il banco:
   simula chi l'aveva avuto registrato (con una pagina lenta), che è il caso da provare.
   ⚠️ Il commit vecchio deve esistere nella storia: in una copia superficiale il banco lo dichiara NON MISURATO. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CP = (process.argv.find((a) => a.startsWith("--controprova=")) || "").split("=")[1] || "";
if (process.argv.includes("--controprova") || (CP && !["rete", "ricarica", "attesa", "corsa", "registra"].includes(CP))) { console.error("✗ la controprova si sceglie: --controprova=rete | ricarica | attesa | corsa | registra"); process.exit(2); }
const CONTROPROVA = !!CP;
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9937;
const VECCHIO = "c5d97f9d";   // 03/12: il service worker di prima, coi moduli di una settimana prima
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci], uno per controprova */
const SW = "apps/genesi/genesi-sw.js", PAGINA = "apps/genesi/genesi.html";
const TUTTI_I_DIFETTI = {
  rete: [SW, "  e.respondWith(fetch(e.request).then(resp => metti(e.request, resp))\n", "  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => metti(e.request, resp)))\n"],
  attesa: [SW, "const ATTESA = 3000;", "const ATTESA = 600000;"],
  corsa: [SW, "      const rete = fetch(e.request);\n", "      const rete = fetch(e.request).then(resp => metti(e.request, resp));\n"],
  registra: [PAGINA, "  if(document.readyState==='complete') _registraSw(); else window.addEventListener('load', _registraSw);", "  window.addEventListener('load', _registraSw);"],
  ricarica: [PAGINA, "var via=function(){ location.reload(); };", "var via=function(){};"],
};
const DIFETTI = CP ? [TUTTI_I_DIFETTI[CP]] : [];
const colpiti = new Set();
const SEGNO = ";globalThis.__genesiNuovissima=1;\n";

let fase = "vecchia", ritardo = 0;
/* i file vecchi si leggono da git UNA volta: rileggerli a ogni richiesta rendeva lenta l'installazione del worker
   vecchio, e sotto il carico del giro intero non prendeva il controllo nei tempi fissi di prima (11/12, NON MISURATO) */
const VECCHI = new Map();
/* la pagina «ultima» importa un nome che solo il modulo «ultimo» ha: messi insieme con un modulo più vecchio, muore */
const ULTIMA_PAGINA = ["import { gnum, gseg", "import { __segnoUltima } from './genesi-formato.js';\nimport { gnum, gseg"];
const ULTIMO_MODULO = "\nexport const __segnoUltima = 1;\n";
const srv = createServer((q, s) => {
  const rel = decodeURIComponent(q.url.split("?")[0]).replace(/^\/+/, "");
  if (rel === "__pid") { s.writeHead(200); return s.end(String(process.pid)); }
  let corpo = null;
  if (fase === "vecchia") {
    if (!VECCHI.has(rel)) { try { VECCHI.set(rel, execFileSync("git", ["-C", R, "show", VECCHIO + ":" + rel], { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] })); } catch (e) { VECCHI.set(rel, null); } }
    corpo = VECCHI.get(rel);
  }
  else {
    const p = join(R, rel);
    if (existsSync(p) && statSync(p).isFile()) corpo = readFileSync(p);
    if (corpo) {
      let t = null;
      for (const [file, a, b] of DIFETTI) if (rel === file) { t = t ?? corpo.toString("utf8"); if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
      if ((fase === "nuovissima" || fase === "ultima") && rel === "apps/genesi/genesi-formato.js") t = (t ?? corpo.toString("utf8")) + SEGNO;
      if (fase === "ultima" && rel === "apps/genesi/genesi-formato.js") t += ULTIMO_MODULO;
      if (fase === "ultima" && rel === "apps/genesi/genesi.html") t = (t ?? corpo.toString("utf8")).replace(ULTIMA_PAGINA[0], ULTIMA_PAGINA[1]);
      if (t !== null) corpo = Buffer.from(t, "utf8");
    }
  }
  const manda = () => { if (!corpo) { s.writeHead(404); return s.end("no"); }
    s.writeHead(200, { "content-type": TIPI[extname(rel)] || "application/octet-stream" }); s.end(corpo); };
  if (ritardo) setTimeout(manda, ritardo); else manda();
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER: su una porta occupata da un altro misurerei la sua copia */
if ((await (await fetch(`http://127.0.0.1:${PORTA}/__pid`)).text()) !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); }

let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: chi l'ha già aperta riceve l'aggiornamento, e senza rete si apre lo stesso${CONTROPROVA ? " · controprova " + CP : ""} ════════`);

let vecchioC = true; try { execFileSync("git", ["-C", R, "cat-file", "-e", VECCHIO + "^{commit}"], { stdio: "ignore" }); } catch (e) { vecchioC = false; }
if (!vecchioC) nonMisurati.push(`il commit ${VECCHIO} non è nella storia (copia superficiale? \`git fetch --unshallow origin\`)`);
else {
  const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
  /* i caratteri di Google falliscono SUBITO, a livello di rete del browser: niente proxy e i loro domini che non si
     risolvono. NON con `route`: l'intercettazione di Playwright fa passare ogni richiesta dal banco e RALLENTA il
     caricamento — cioè ricrea da sola il ritardo che nasconde il difetto della registrazione (misurato: con `route`
     la controprova «registra» non cadeva). */
  const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium",
    args: ["--no-proxy-server", "--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND"] });
  /* Firebase (gstatic) si toglie come negli altri banchi; i caratteri li toglie la rete del browser (sopra) */
  const blocca = async (x) => { await x.route("https://www.gstatic.com/**", (r) => r.abort()); };
  /* 0 · da un browser pulito, con la pagina di oggi */
  { fase = "nuova";
    const c0 = await b.newContext(); await blocca(c0); const p0 = await c0.newPage();
    await p0.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`);
    await p0.waitForFunction(() => !document.getElementById("splash") && !!(window.__genesi && window.__genesi.GDB), null, { timeout: 20000 }).catch(() => {});
    /* NON `waitForFunction(async …)`: una funzione asincrona restituisce una promessa, e una promessa vale «vero» —
       la prima stesura di questa riga passava SEMPRE, anche col difetto rimesso (misurato con la controprova). Si
       chiede la risposta vera, a intervalli, per 10 secondi. */
    let reg = false;
    for (let k = 0; k < 20 && !reg; k++) { reg = await p0.evaluate(async () => !!(await navigator.serviceWorker.getRegistration())).catch(() => false); if (!reg) await p0.waitForTimeout(500); }
    const stato = await p0.evaluate(() => document.readyState).catch(() => "?");
    dice(reg, `⛔ da un browser pulito la pagina di oggi registra la copia per lavorare senza rete (caricamento «${stato}» prima che il modulo ci arrivasse)`);
    await c0.close(); fase = "vecchia"; }
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await blocca(ctx);
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(fase + ": " + e.message));
  const URL_ = `http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`;
  const viva = (ms) => pg.waitForFunction(() => !document.getElementById("splash") && !!(window.__genesi && window.__genesi.GDB), null, { timeout: ms }).then(() => true, () => false);
  const cache = () => pg.evaluate(async () => caches.keys()).catch(() => null);
  /* 1 · coi file vecchi */
  /* non un'attesa fissa: si aspetta che il worker vecchio sia ATTIVO e poi che CONTROLLI la pagina, col margine che
     serve sotto carico (al giro intero 2 × 3,5 s non bastavano) */
  await pg.goto(URL_);
  /* la pagina vecchia ha lo stesso difetto della registrazione: il worker vecchio lo registra il banco */
  await pg.evaluate(() => navigator.serviceWorker.register("./genesi-sw.js").then(() => true, () => false)).catch(() => false);
  await pg.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise((ok) => setTimeout(() => ok(false), 45000))])).catch(() => false);
  for (let k = 0; k < 3; k++) {
    await pg.reload().catch(() => {});
    if (await pg.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 }).then(() => true, () => false)) break;
  }
  await pg.waitForTimeout(1500);
  const prima = await pg.evaluate(async () => ({ ctl: !!navigator.serviceWorker.controller, cache: await caches.keys() })).catch((e) => ({ errore: e.message }));
  if (!(prima.ctl && JSON.stringify(prima.cache) === '["genesi-v3"]')) nonMisurati.push(`coi file vecchi il worker vecchio non ha preso il controllo: ${JSON.stringify(prima)}`);
  else {
    console.log(`  (coi file vecchi: il worker vecchio controlla la pagina, cache ${JSON.stringify(prima.cache)})`);
    /* 2 · i file di oggi */
    fase = "nuova"; const e0 = errori.length;
    await pg.reload().catch(() => {});
    const partita = await viva(20000);
    const importMancato = errori.slice(e0).some((m) => /export named/.test(m));
    dice(partita, `⛔ coi file di oggi Genesi parte entro 20 secondi${importMancato ? " (la prima apertura, servita dal worker vecchio, è morta sull'import mancato e la pagina si è ricaricata da sé)" : ""}`,
      errori.slice(e0).join(" · "));
    const c2 = await cache();
    dice(JSON.stringify(c2) === '["genesi-v4"]', `e la cache vecchia non c'è più: resta solo quella nuova`, JSON.stringify(c2));
    /* 3 · senza rete */
    await ctx.setOffline(true);
    await pg.reload({ timeout: 20000 }).catch(() => {});
    dice(await viva(15000), `senza rete si riapre dalla cache, e parte`);
    await ctx.setOffline(false);
    /* 4 · un aggiornamento DOPO il passaggio */
    fase = "nuovissima";
    await pg.reload().catch(() => {});
    const parte4 = await viva(15000);
    const segno = await pg.evaluate(() => globalThis.__genesiNuovissima === 1).catch(() => false);
    dice(parte4 && segno, `⛔ un file di Genesi cambiato dopo il passaggio arriva alla PRIMA apertura (il codice viene dalla rete, non dalla cache)`, `parte ${parte4} · file nuovo ${segno}`);
    /* 5 · il segnale debole, mentre sul server c'è già una versione ancora più nuova */
    fase = "ultima"; ritardo = 4000; const e5 = errori.length;
    const t5 = Date.now();
    await pg.reload({ waitUntil: "commit", timeout: 60000 }).catch(() => {});
    const parte5 = await viva(30000), sec5 = (Date.now() - t5) / 1000;
    dice(parte5 && sec5 <= 12, `⛔ col segnale debole (ogni file 4 s) Genesi parte entro 12 secondi: ${sec5.toFixed(1)} s`, `parte ${parte5} · ${sec5.toFixed(1)} s · ${errori.slice(e5).join(" · ")}`);
    /* 6 · la pagina tarda è arrivata nel frattempo: non deve stare nella cache accanto ai moduli vecchi */
    await pg.waitForTimeout(6000);
    ritardo = 0; await ctx.setOffline(true);
    await pg.reload({ timeout: 20000 }).catch(() => {});
    dice(await viva(15000), `⛔ e senza rete, dopo, Genesi parte ancora: la pagina arrivata tardi non è finita in cache coi moduli vecchi`, errori.slice(e5).join(" · "));
    await ctx.setOffline(false);
  }
  await b.close();
}
srv.close();

const ATTESE = 7;
console.log(`\nRisultato aggiornamento di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 1;
  console.log(buona ? `CONTROPROVA (${CP}): il difetto rimesso fa cadere la sua riga ✔` : `✗ CONTROPROVA FALLITA (${CP}): atteso 1 KO, trovati ${ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
