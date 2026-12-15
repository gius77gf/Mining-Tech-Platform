/* LE FRASI DI GENESI QUANDO IL NUMERO È UNO — E LA PREVISIONE CHE NON DICE
   SU CHE COSA È TARATA
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-frasi-limite.mjs [--porta=8566]
     node genesi-frasi-limite.mjs --controprova   (rimette i difetti: DEVE fallire)

   PERCHÉ ESISTE. Il 06/08 il filo era «il numero è giusto e a mentire è la
   FRASE». In Genesi ne sono uscite due famiglie, e nessuna delle due si vede
   leggendo il codice — si vedono solo costruendo il caso limite e leggendo il
   testo che esce.

   1. **IL SINGOLARE CHE NON C'ERA.** Undici frasi incollavano un plurale a un
      conto che può valere uno, e sette di quelle undici si raggiungono da un
      file che l'utente sceglie o da un contatore della home:
        · «Consuntivo importato: **1 fori**, 61 kg reali»  (consuntivo di Campo)
        · «File letto (**1 fori**), ma nessuna carica reale…»
        · «Il file ha 1 **righe**.»                        (referti del sismografo)
        · «✓ Piano XML importato: **1 fori** · B 3,00×S 3,50»
        · «✓ Volata importata: **1 fori**»
        · «**1 salvate**» e «**1 lavorazioni**»            (i due contatori della home)
        · «**1 punti** caricati»                            (il rilievo del drone)
        · «Qui **1 fori** fuori finestra»                   (scheda validatori, Relief)
      L'ultima è la peggiore delle sette, perché sta nella scheda in cui si
      decide quanto esplosivo mettere in un foro — e ci si arriva senza fare
      niente di strano: **maglia 3 fori × 2 file, finestra di default 5–15**.
      ⚠️ La forma giusta era in casa: `conta` di
      `shared/deepwork-id-client/dw-shell.js`. Genesi ne aveva una copia più
      debole (`_ricPlur`), che su «1» come STRINGA rispondeva «1 fori» e su
      `null` scriveva la parola «null»; adesso `_ricPlur` **è** `conta` (alias,
      non seconda implementazione — la prova dell'identità sta in `run-kpi`).

   2. **LA PREVISIONE PRESENTATA COME UN FATTO.** Misurato salvando lo stesso
      identico progetto due volte, con in mezzo SOLO l'accensione della legge
      di sito su tre referti (che `sitoFit` dichiara PROVVISORIA):
        · scheda validatori → da «6,4 mm/s · K≈1.906 stimati da Calcare» a
          «2,8 mm/s · ricavati dai tuoi 3 referti · **Legge provvisoria**»;
        · **riconciliazione** → «PPV vibrazione | 6,4 mm/s» e «PPV vibrazione |
          2,8 mm/s»: la STESSA riga, niente accanto;
        · **storico** e **CSV che esce dall'azienda** → idem, e lì restano per
          sempre.
      È la stessa famiglia della bandiera `pochi` collegata a una schermata
      sola (03/08); quella volta la schermata dimenticata era il foglio
      stampato, questa volta è la schermata in cui quel numero diventa uno
      scarto contro il misurato.

   ⚠️ I CASI SI COSTRUISCONO NEI DATI, MAI NEL DOCUMENTO: i file entrano dagli
   `<input type=file>` veri, la legge di sito da `localStorage` (le stesse
   chiavi che l'app scrive da sé). Il file su disco non si tocca.

   ⚠️ E GENESI NON HA `.page`: la navigazione è `setScreen`, che mette
   `scr-<nome>` sul `body`. La prova di aver navigato si legge lì. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8566;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE — quelli veri, com'erano scritti prima del 06/08.
   Si contano i difetti CENTRATI, non le sostituzioni: la pagina viene caricata
   più volte, e un conto crescente direbbe «21 su 7». */
const DIFETTI = [
  // 02/12 · la lettura non scattata contata fra le righe non valide
  ["    if((d>0)&&(w>0)&&!(p>0)&&cellaNonScattata(cp>=0?r[cp]:'')){ nonScattate++; continue; }\n",
   ""],
  // 1 · la volata importata da un file JSON
  ["toast('✓ Volata importata: '+_ricPlur(fori.length,'foro','fori')",
   "toast('✓ Volata importata: '+fori.length+' fori'"],
  // 2 · il consuntivo di carico che torna da Campo, nei due rami
  ["    ? 'Consuntivo importato: '+_ricPlur(_ricCampo.foriReg,'foro','fori')+', '+_ricKg(_ricCampo.kgReale)+' kg reali'\n" +
   "    : 'File letto ('+_ricPlur(_ricCampo.foriTot,'foro','fori')+'), ma nessuna carica reale è registrata dentro');",
   "    ? 'Consuntivo importato: '+_ricCampo.foriReg+' fori, '+_ricKg(_ricCampo.kgReale)+' kg reali'\n" +
   "    : 'File letto ('+_ricCampo.foriTot+' fori), ma nessuna carica reale è registrata dentro');"],
  // 3 · il file dei referti del sismografo
  ["Il file ha <b>'+_sitoCsv.righe.length+'</b> '+(_sitoCsv.righe.length===1?'riga':'righe')+'.",
   "Il file ha <b>'+_sitoCsv.righe.length+'</b> righe."],
  // 4 · il piano XML in entrata
  /* ⏱️ RI-ANCORATA il 09/08: la riga compone `gnum` + `plurale` invece di
     `_ricPlur`, perché il numero viene da un FILE IMPORTATO e non ha tetto —
     `conta` accorda la parola ma non raggruppa, e su un piano da mille fori
     scriveva «1234 fori». Il difetto rimesso resta quello di prima: il plurale
     inchiodato, che su un foro solo dice «1 fori». */
  /* ⏱️ RI-ANCORATA il 09/08 per la terza volta in due giorni, e stavolta
     all'INDIETRO: la riga era `_ricPlur`, è diventata `gnum + plurale` quando
     mancava il raggruppamento, ed è tornata `_ricPlur` appena `conta` di
     `shared/` ha imparato a raggruppare. Il difetto rimesso non cambia — il
     plurale scritto a mano, che su un foro solo direbbe «1 fori». */
  /* ⏱️ 30/11: il conto è dei fori con una posizione leggibile (`pos.length`), non di quelli scritti nel file */
  ["toast('✓ Piano XML importato: '+_ricPlur(pos.length,'foro','fori')+' · B '",
   "toast('✓ Piano XML importato: '+gnum(pos.length,0)+' fori · B '"],
  // 5 · i due contatori della home, e la riga del rilievo
  ["$('hgVolN').textContent=arr.length? _ricPlur(arr.length,'salvata','salvate'):'';",
   "$('hgVolN').textContent=arr.length? (arr.length+' salvate'):'';"],
  ["$('hgNuvN').textContent=nv.length? _ricPlur(nv.length,'lavorazione','lavorazioni'):'';",
   "$('hgNuvN').textContent=nv.length? (nv.length+' lavorazioni'):'';"],
  /* ⛔ TOLTA il 14/09: il giro completo del browser ha preso questa voce
     con «1 non hanno trovato il loro pezzo» — la riga che descriveva non
     esiste più in `genesi.html`, perché G36 (13/09, cantiere B3) ha
     traslocato `_puntiNuvola` in `genesi-data.js` come funzione pura. Il
     caso del singolo punto («1 punto caricato», non «1 punti caricati»)
     non è sparito: vive ora come prova in `run-kpi.mjs`
     ("Genesi · _puntiNuvola: UN punto solo, non «1 punti»"), verificata
     contro il difetto storico. Un'iniezione di controprova che segue il
     suo bersaglio dopo un trasloco non serve più: il bersaglio è una
     funzione pura, provata più vicino a dove vive. */
  // 5b · i due chili che restavano tranquilli sopra il loro stesso trattino
  ["    + riga('Carica reale totale', c.misurabile?_ricKg(c.kgReale)+' kg':'—',\n" +
   "           c.misurabile?'dal file':'nessuna carica reale')",
   "    + riga('Carica reale totale',_ricKg(c.kgReale)+' kg','dal file')",
   /* ⏱️ 15/12 — questa riga è salita nel modulo con `riconCampoHtml` (14/12), e il banco iniettava solo nella pagina: la
      controprova diceva «14/15» e non distingueva più, in un giro che nessun controllo `node` poteva vedere (il pezzo
      esiste, solo in un altro file). Adesso ogni difetto dice in che file sta; senza terzo elemento è la pagina. */
   "apps/genesi/genesi-data.js"],
  // 6 · la scheda in cui si decide la carica
  ["'Qui '+_ricPlur(nLo+nHi,'foro','fori')+' fuori finestra: il livello <b>Relief</b> '+(nLo+nHi===1?'lo':'li')+' segna",
   "'Qui '+(nLo+nHi)+' fori fuori finestra: il livello <b>Relief</b> li segna"],
  // 7 · la base della PPV prevista, nella riconciliazione e nello storico
  ["+'<div id=\"ric-ppv-base\" style=\"margin-top:8px;color:var(--mut);font-size:12px;line-height:1.4\">Base della PPV prevista: '+_ppvBaseHtml(prev.ppvBase)+'</div>'",
   "+''"],
  ["        +'<br><span style=\"color:var(--mut2)\">base PPV: '\n" +
   "          +_rEsc(r.prev&&r.prev.ppvBase&&r.prev.ppvBase.breve ? r.prev.ppvBase.breve : 'non registrata')+'</span>'",
   "        +''"],
  /* ⏱️ 30/11 — la conferma dei referti leggeva le celle con una copia debole del lettore di casa */
  ["  const val=(r,i)=>numIt(r[i]==null?'':r[i]);",
   "  const val=(r,i)=>parseFloat(String(r[i]==null?'':r[i]).replace(',','.'));"],
  /* ⏱️ 01/12 — un file con PIÙ colonne di velocità: la finestra diceva «proposte giuste» e taceva quante erano */
  ["(rico && !map.pScelte?", "(rico?"],
  ["+(map.pScelte?' <b>Il file ha '", "+(false?' <b>Il file ha '"],
  /* ⏱️ 01/12 — un referto senza data prendeva la data dell'importazione */
  ["      ts: dataISOEsiste(dt)?dt:null,", "      ts: dataISOEsiste(dt)?dt:oggiISO(),"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && (p.endsWith("apps/genesi/genesi.html") || p.endsWith("apps/genesi/genesi-data.js"))) {
    let t = corpo.toString("utf8");
    for (const [a, b, f] of DIFETTI) if (p.endsWith(f || "apps/genesi/genesi.html") && t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID. Un banco che trova la porta occupata e la
   RIUSA non fallisce: misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-frasi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-frasi-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0, frasi = 0;
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
/* ogni frase messa alla prova si conta: «nessuna violazione» senza il numero
   dei soggetti non dice se il banco ha guardato qualcosa (regola di casa) */
const frase = (testo, atteso, vietato, nome) => {
  frasi++;
  const t = String(testo == null ? "" : testo).replace(/\s+/g, " ");
  dice(t.includes(atteso) && (!vietato || !t.includes(vietato)), nome, t);
};
/* ⏱️ 12/09: RENDERHOME() LEGGE DA `GDB` (`await genesiData()`), CHE PRIMA
   PROVA UNA MODALITÀ "LIVE" (init dell'SDK identità) prima di ripiegare sul
   locale — misurato: la Home resta con `hgVolN` VUOTO fino a 13-15s in
   questo ambiente, non per colpa dello storico iniettato ma per lo stesso
   motivo dello splash (vedi `vaiA`): la pagina ha semplicemente bisogno di
   più tempo di quanto un'attesa fissa gli conceda. Si RIPROVA la lettura
   ogni 400ms fino a un tetto, invece di leggere una volta sola. */
async function aspettaTesto(pg, leggi, tetto = 25000) {
  const scadenza = Date.now() + tetto;
  let t = "";
  do {
    t = await pg.evaluate(leggi);
    if (t) break;
    await pg.waitForTimeout(400);
  } while (Date.now() < scadenza);
  return t;
}

/* ⏱️ 12/09, seconda misura: NON era un'ordine di intercettazione di
   `window.toast` — era la STESSA causa di `vaiA` e di `genesi-struttura.mjs`,
   in una veste che l'aveva nascosta. `$('fileIn').onchange=...` (riga ~3053
   di genesi.html) viene assegnato durante lo stesso avvio sincrono lento
   (13-20s senza GPU) di `disclaimerChk.onchange`: il caso «1 · i file
   importati» chiama `dai(pg,'fileIn',...)` SUBITO dopo `apri()`, prima che
   quel gestore esista. Il `change` scatta nel vuoto — nessuno lo ascolta —
   e non si ripresenterà mai, quindi `aspettaToast` esauriva i suoi 25s
   aspettando un toast che non sarebbe mai arrivato: non un'attesa più
   lunga, un evento sparato a vuoto. Sostituita l'attesa fissa di 2,6s con
   un'attesa dello sparire di `#splash` (segno che il grosso del cablaggio,
   incluso `fileIn.onchange`, è fatto), tetto 25s — stesso pattern di
   `vaiA` e `genesi-struttura.mjs`. */
async function apri(preludio, coda) {
  const pg = await b.newPage({ viewport: { width: 430, height: 950 } });
  const errori = [];
  pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript(preludio || (() => localStorage.setItem("genesiDisclaimerV1", "1")));
  /* senza rete vera in questo contenitore, l'import da gstatic morirebbe da
     solo dopo ~13 s: lo si taglia subito, come in `genesi-locale.mjs`. */
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html${coda || ""}`, { waitUntil: "domcontentloaded" });
  const scadenzaSplash = Date.now() + 25000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenzaSplash) {
    await pg.waitForTimeout(500);
  }
  await pg.waitForTimeout(300);
  await pg.evaluate(() => {
    const l = document.getElementById("loginBtn"); if (l) l.click();
    const c = document.getElementById("consensoOk");
    if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
    window.__toasts = []; window.__csv = null;
    const o = window.toast;
    window.toast = function (m) { window.__toasts.push(String(m)); return o.apply(this, arguments); };
    const clic = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      if (this.download) { window.__csv = decodeURIComponent(String(this.href).replace(/^data:text\/csv;charset=utf-8,/, "")); return; }
      return clic.apply(this, arguments);
    };
  });
  await pg.waitForTimeout(600);
  pg.__errori = errori;
  return pg;
}
/* ⏱️ 12/09: LO SPLASH D'AVVIO PRENDE FINO A 15-20s A SPARIRE IN QUESTO
   AMBIENTE (senza GPU: la scena 3D iniziale è lenta a costruirsi), non i
   ~1,85s previsti dal suo stesso timer. Un solo click con un'attesa fissa
   cade quasi sempre PRIMA che lo splash sparisca (misurato con
   `elementFromPoint` sul bottone: `DIV#splash`, non il bottone) — non è una
   regressione, lo stesso 28 KO usciva sul commit precedente a questa
   sessione. Si RIPROVA il click ogni 400ms fino a 25s invece di aspettare
   una volta sola. Vedi `genesi-numeri-tranquilli.mjs` per la misura
   completa. */
async function vaiA(pg, schermo) {
  const scadenza = Date.now() + 25000;
  let cls = "";
  do {
    await pg.evaluate((s) => {
      const t = [...document.querySelectorAll("#bottomnav button")].find((x) => x.dataset.scr === s);
      if (t) t.click();
    }, schermo);
    await pg.waitForTimeout(400);
    cls = await pg.evaluate(() => document.body.className);
  } while (!cls.includes("scr-" + schermo) && Date.now() < scadenza);
  dice(cls.includes("scr-" + schermo), `navigato davvero (→ ${schermo})`, cls);
}
const dai = async (pg, id, nome, testo, mime) => {
  await pg.setInputFiles("#" + id, { name: nome, mimeType: mime || "text/csv", buffer: Buffer.from(testo, "utf8") });
  await pg.waitForTimeout(1100);
};
const toasts = (pg) => pg.evaluate(() => { const t = window.__toasts.slice(); window.__toasts = []; return t.join(" | "); });
/* ⏱️ 12/09: come `aspettaTesto` ma per i toast — un `dai()` (setInputFiles)
   subito dopo `apri()` può arrivare prima che la pagina abbia finito di
   agganciare il suo `onchange`, nello stesso ambiente lento descritto sopra.
   Si attende che la coda dei toast non sia vuota, senza svuotarla ad ogni
   giro (altrimenti si perderebbe il toast arrivato tardi). */
const aspettaToast = async (pg, tetto = 25000) => {
  const scadenza = Date.now() + tetto;
  while (Date.now() < scadenza) {
    const n = await pg.evaluate(() => window.__toasts.length);
    if (n > 0) break;
    await pg.waitForTimeout(400);
  }
  return toasts(pg);
};

const UNO = () => {
  localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord",
    data: "2026-07-12", sintesi: "12 fori", design: {} }]));
  localStorage.setItem("genesiNuvole", JSON.stringify([{ nome: "Rilievo drone",
    data: "2026-07-20", puntiMostrati: 1, puntiTotali: 1 }]));
};
const SITO_TRE = () => {
  localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiSito", JSON.stringify({ usa: true, punti: [
    { d: 120, w: 50, ppv: 9.2, fonte: "mano", ts: "2026-06-02", nome: "A" },
    { d: 260, w: 55, ppv: 3.1, fonte: "csv", ts: "2026-06-14", nome: "B" },
    { d: 430, w: 48, ppv: 1.4, fonte: "sentinella", ts: "2026-06-30", nome: "C" }] }));
};

console.log(`\n════════ le frasi di Genesi quando il numero è UNO${CONTROPROVA ? " · controprova" : ""} ════════`);

// ── 1 · I DUE CONTATORI DELLA HOME, E IL RILIEVO DA UN PUNTO ──────────────
console.log("\n· la home con UNA volata salvata e UN rilievo da UN punto");
{
  const pg = await apri(UNO);
  await vaiA(pg, "home");
  frase(await aspettaTesto(pg, () => (document.getElementById("hgVolN") || {}).textContent),
        "1 salvata", "1 salvate", "⛔ il contatore delle volate dice «1 salvata», non «1 salvate»");
  frase(await aspettaTesto(pg, () => (document.getElementById("hgNuvN") || {}).textContent),
        "1 lavorazione", "1 lavorazioni", "⛔ e quello dei rilievi «1 lavorazione»");
  frase(await aspettaTesto(pg, () => (document.getElementById("hgNuvole") || {}).innerText),
        "1 punto caricato", "1 punti", "⛔ e la nuvola da un punto solo dice «1 punto caricato»");
  dice(pg.__errori.length === 0, "la pagina non solleva errori", pg.__errori[0]);
  await pg.close();
}

// ── 2 · I FILE CHE L'UTENTE SCEGLIE, CON UNA RIGA SOLA DENTRO ─────────────
console.log("\n· i file importati con un foro / una riga sola");
{
  const pg = await apri();
  await dai(pg, "fileIn", "volata.json",
    JSON.stringify({ volata: { fori: [{ x: 0, prof: 10, kg: 58, ritardo: "25" }] } }), "application/json");
  frase(await aspettaToast(pg), "1 foro", "1 fori", "⛔ volata JSON da un foro: «✓ Volata importata: 1 foro»");

  await vaiA(pg, "design");
  await dai(pg, "fileXmlIn", "piano.xml",
    '<?xml version="1.0"?><BlastPlan><Holes><Hole Id="1"><Position x="0" y="0"/><Delay>0</Delay><Charge>58</Charge></Hole></Holes></BlastPlan>', "text/xml");
  frase(await toasts(pg), "1 foro", "1 fori", "⛔ piano XML da un foro: «✓ Piano XML importato: 1 foro»");

  await pg.evaluate(() => document.getElementById("riconOpen").click());
  await pg.waitForTimeout(600);
  await dai(pg, "riconCampoFile", "consuntivo.csv",
    "data;turno;foro;carica_prog_kg;carica_reale_kg;scarto_pct\n2026-08-01;mattino;1;58;61;5,2\n");
  frase(await toasts(pg), "Consuntivo importato: 1 foro,", "1 fori",
        "⛔ consuntivo di Campo da un foro: «Consuntivo importato: 1 foro, 61 kg reali»");
  await dai(pg, "riconCampoFile", "piano.csv",
    "data;turno;foro;carica_prog_kg;carica_reale_kg;scarto_pct\n2026-08-01;mattino;1;58;;\n");
  frase(await toasts(pg), "File letto (1 foro)", "1 fori",
        "⛔ e il piano non ancora caricato: «File letto (1 foro), ma nessuna carica reale…»");
  /* e sullo stesso file: i due chili che restavano tranquilli. Fino al 06/08
     il riquadro scriveva «Carica reale totale 0 kg · DAL FILE» sopra il
     trattino che dichiarava «nessuna carica reale» — due righe che si
     smentivano a vista. */
  {
    frasi++;
    const q = await pg.evaluate(() => (document.getElementById("riconBody") || {}).innerText.replace(/\s+/g, " "));
    dice(!/Carica reale totale — 0 kg/.test(q) && /Carica reale totale — NESSUNA CARICA REALE/i.test(q.replace(/\s+/g, " ")),
         "⛔ e «Carica reale totale» non scrive 0 kg dove nessuno ha registrato niente",
         (q.match(/Carica reale totale[^A-Z]{0,60}[A-Z ]{0,30}/) || [])[0]);
  }
  /* il confronto FORO PER FORO (05/09): il progetto aperto ha tre fori
     (f1-1, f1-2, f1-3: la maglia minima dopo l'import XML da un foro). Un
     consuntivo con gli id accoppia per id e dichiara il foro senza riga e la
     riga senza foro; uno senza id accoppia per numero e lo dice. */
  {
    await dai(pg, "riconCampoFile", "consuntivo_id.csv",
      "data;turno;foro;carica_prog_kg;carica_reale_kg;scarto_pct;scarto_kg;squadra;operatore;id_foro\n"
      + "2026-09-05;mattino;1;58;61;5;3;;Rossi;f1-1\n2026-09-05;mattino;2;58;70;21;12;;Rossi;f1-2\n2026-09-05;mattino;9;58;58;0;0;;Rossi;f9-9\n");
    await pg.waitForTimeout(500);
    const q = await pg.evaluate(() => (document.getElementById("riconBody") || {}).innerText.replace(/\s+/g, " "));
    const stati = await pg.$$eval(".ricamp-ft .ricamp-b", (e) => e.map((x) => x.innerText.trim().toLowerCase()));
    const ids = await pg.$$eval(".ricamp-ft .mono", (e) => e.map((x) => x.innerText.trim()));
    frasi++;
    dice(ids.join("|") === "f1-1|f1-2|f1-3" && stati.join("|") === "in linea|fuori 10–25 %|senza riga",
         "⛔ foro per foro: f1-1 in linea (61 su 58), f1-2 fuori (70 su 58), f1-3 senza riga — accoppiati per id, non per posizione", ids.join("|") + " / " + stati.join("|"));
    dice(/Accoppiati per id del foro/.test(q) && /1 foro del progetto senza riga/.test(q) && /1 riga del consuntivo senza foro nel progetto aperto \(f9-9\)/.test(q),
         "⛔ e la nota dichiara la chiave, il foro senza riga e la riga orfana per nome", (q.match(/Accoppiati.{0,260}/) || [])[0]);
    const largo = await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    dice(largo, "la griglia foro per foro non fa scorrere la pagina di lato");
    await dai(pg, "riconCampoFile", "consuntivo_vecchio.csv",
      "data;turno;foro;carica_prog_kg;carica_reale_kg;scarto_pct\n2026-09-05;mattino;1;58;61;5\n2026-09-05;mattino;2;58;;\n");
    await pg.waitForTimeout(500);
    const q2 = await pg.evaluate(() => (document.getElementById("riconBody") || {}).innerText.replace(/\s+/g, " "));
    dice(/Accoppiati per numero/.test(q2) && /senza nessun avviso/.test(q2),
         "⛔ un consuntivo di ieri, senza id: accoppiati per NUMERO, e la nota dice che un foro tolto sposta gli altri", (q2.match(/Accoppiati.{0,200}/) || [])[0]);
    const stati2 = await pg.$$eval(".ricamp-ft .ricamp-b", (e) => e.map((x) => x.innerText.trim().toLowerCase()));
    dice(stati2.join("|") === "in linea|da registrare|senza riga", "e il foro 2 con la carica vuota dice «da registrare», non «in linea»", stati2.join("|"));
  }
  await pg.evaluate(() => { const c = document.getElementById("riconClose"); if (c) c.click(); });
  await pg.waitForTimeout(400);

  await pg.evaluate(() => document.getElementById("sitoOpen").click());
  await pg.waitForTimeout(600);
  await dai(pg, "sitoFile", "referti.csv", "distanza_m;carica_kg;ppv_mms\n120;50;9,2\n");
  frase(await pg.evaluate(() => (document.getElementById("sitoBody") || {}).innerText),
        "Il file ha 1 riga.", "1 righe", "⛔ referti del sismografo, una riga: «Il file ha 1 riga.»");
  /* ⏱️ 01/12 — UN SISMOGRAFO A TRE ASSI: quattro colonne di velocità. La finestra lo dice e non le spaccia per
     «proposte giuste» (delta 5·5 di «Genesi come migliorare ogni aspetto») */
  await pg.evaluate(() => { const c = document.getElementById("sito-imp-no"); if (c) c.click(); });
  await pg.waitForTimeout(300);
  await dai(pg, "sitoFile", "triassiale.csv", "Distanza m;Carica kg;PPV Tran mm/s;PPV Vert mm/s;PPV Long mm/s;PVS mm/s\n120;50;3,1;4,2;2,9;5,0\n");
  frase(await pg.evaluate(() => (document.getElementById("sitoBody") || {}).innerText),
        "Il file ha 4 colonne di velocità", "proposte giuste",
        "⛔ un file a tre assi più il vettore somma: «Il file ha 4 colonne di velocità», e NON «proposte giuste»");
  /* ⏱️ 01/12 — UN FILE SENZA DATE: i referti restano senza data, il messaggio li conta e la scheda della legge lo
     dice nel periodo (delta 8·3). Prima prendevano la data dell'importazione. */
  await pg.evaluate(() => { const c = document.getElementById("sito-imp-no"); if (c) c.click(); });
  await pg.waitForTimeout(300);
  await toasts(pg);
  await dai(pg, "sitoFile", "senza-date.csv", "distanza_m;carica_kg;ppv_mms\n100;40;8\n150;40;5\n220;40;3\n300;40;2\n");
  await pg.evaluate(() => { const c = document.getElementById("sito-imp-ok"); if (c) c.click(); });
  frase(await aspettaToast(pg), "4 senza una data leggibile", null,
        "⛔ quattro referti senza data: il messaggio lo dice («4 senza una data leggibile»)");
  await pg.waitForTimeout(500);
  frase(await pg.evaluate(() => (document.getElementById("sitoBody") || {}).innerText),
        "Periodo dei referti", null, "e la scheda della legge ha la riga del periodo");
  const per = await pg.evaluate(() => { const t = (document.getElementById("sitoBody") || {}).innerText || ""; const m = t.replace(/\s+/g, " ").match(/Periodo dei referti (.{0,40})/); return m ? m[1] : ""; });
  dice(!/\d{2}\/\d{2}\/\d{4}/.test(per) || /senza data/.test(per),
       "⛔ il periodo NON è la data di oggi: o nessuna data, o le date con i senza data contati", per);
  /* ⏱️ 30/11 — e confermando, le celle si leggono all'italiana: «1.200,5» sono milleduecento metri, non 1,2;
     «3,2abc» non è un numero e la riga si conta fra le non valide */
  await pg.evaluate(() => { const c = document.getElementById("sito-imp-no"); if (c) c.click(); });
  await dai(pg, "sitoFile", "referti2.csv", "distanza_m;carica_kg;ppv_mms\n1.200,5;50;9,2\n120;50;3,2abc\n");
  await toasts(pg);   // svuota la cronologia dei messaggi: si legge solo quello della conferma
  await pg.evaluate(() => document.getElementById("sito-imp-ok").click());
  await pg.waitForTimeout(500);
  const fSito = await toasts(pg), corpoSito = await pg.evaluate(() => (document.getElementById("sitoBody") || {}).innerText || "");
  dice(/1 referto importato/.test(fSito) && /1 riga non valida/.test(fSito) && /1\.201 m · 50 kg\/ritardo/.test(corpoSito) && !/\b1,2 m\b/.test(corpoSito),
    `⛔ referti del sismografo: «1.200,5» entra come milleduecento metri («1.201 m» nell'elenco, che dai 100 m non scrive decimali) e «3,2abc» è una riga non valida (letto «${String(fSito).slice(0, 90)}») — prima 1,2 m, e la riga sporca passava`, String(corpoSito).slice(-700));
  /* ⏱️ 02/12 — e un sismografo che NON è scattato («< 0,9», «No Trigger») non ha scritto una riga rotta: resta fuori
     dalla legge, ma il messaggio lo conta a parte invece di chiamarlo «non valida» (ricerca «Contenuto del piano di tiro»). */
  await pg.evaluate(() => { const c = document.getElementById("sito-imp-no"); if (c) c.click(); });
  await dai(pg, "sitoFile", "non-scattati.csv", "distanza_m;carica_kg;ppv_mms\n410;50;< 0,9\n420;50;No Trigger\n430;50;abc\n");
  await toasts(pg);
  await pg.evaluate(() => document.getElementById("sito-imp-ok").click());
  await pg.waitForTimeout(500);
  const fNs = await toasts(pg);
  dice(/2 letture sotto la soglia dello strumento/.test(fNs) && /1 riga non valida/.test(fNs) && !/3 righe non valide/.test(fNs),
    `⛔ «< 0,9» e «No Trigger» sono due letture sotto la soglia dello strumento, «abc» una riga non valida (letto «${String(fNs).slice(0, 160)}»)`, fNs);
  dice(pg.__errori.length === 0, "la pagina non solleva errori", pg.__errori[0]);
  await pg.close();
}

// ── 3 · LA SCHEDA IN CUI SI DECIDE LA CARICA ──────────────────────────────
console.log("\n· scheda validatori: UN foro fuori dalla finestra di relief");
{
  const pg = await apri();
  await vaiA(pg, "design");
  /* maglia 3 fori × 2 file: con la finestra di DEFAULT (5–15 ms/m) un foro
     solo resta fuori. Non è un caso costruito ad arte — è quello che succede
     aggiungendo la seconda fila. */
  await pg.evaluate(() => {
    for (const [id, v] of [["dN", "3"], ["dFile", "2"]]) {
      const e = document.getElementById(id); e.value = v;
      e.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
  await pg.waitForTimeout(900);
  const rel = await pg.evaluate(() => {
    const el = document.getElementById("d2-scheda");
    const r = [...el.querySelectorAll(".sv-row")].find((x) => /Relief per foro/.test(x.querySelector(".sv-lab").textContent));
    return r ? { val: r.querySelector(".sv-val").textContent.trim(), why: r.querySelector(".sv-why").textContent.replace(/\s+/g, " ") } : null;
  });
  dice(!!rel && /0 sotto \/ 1 sopra/.test(rel.val),
       "il caso c'è davvero: un foro solo fuori finestra (3 fori × 2 file, finestra di default)", rel && rel.val);
  frase(rel && rel.why, "Qui 1 foro fuori finestra", "1 fori",
        "⛔ e la scheda che decide la carica dice «Qui 1 foro fuori finestra»");
  frase(rel && rel.why, "<b>Relief</b> lo segna".replace(/<[^>]*>/g, ""), "li segna",
        "⛔ e il pronome lo segue: «lo segna», non «li segna»");
  dice(pg.__errori.length === 0, "la pagina non solleva errori", pg.__errori[0]);
  await pg.close();
}

// ── 4 · LA PREVISIONE CHE DICE SU CHE COSA È TARATA ───────────────────────
console.log("\n· la stessa volata, due leggi: la riconciliazione deve dire quale");
async function base(preludio, atteso, nome) {
  const pg = await apri(preludio);
  await vaiA(pg, "design");
  await pg.evaluate(() => document.getElementById("riconOpen").click());
  await pg.waitForTimeout(700);
  const nota = await pg.evaluate(() => (document.getElementById("ric-ppv-base") || { innerText: "" }).innerText);
  frase(nota, atteso, null, nome);
  // e la stessa cosa nello storico e nel file che esce
  await pg.evaluate(() => {
    const p = document.getElementById("ric-ppv"); if (p) { p.value = "3,0"; p.dispatchEvent(new Event("input", { bubbles: true })); }
    const n = document.getElementById("ric-nome"); if (n) { n.value = "Fronte Est"; n.dispatchEvent(new Event("input", { bubbles: true })); }
    document.getElementById("riconSave").click();
  });
  await pg.waitForTimeout(800);
  const storico = await pg.evaluate(() => {
    const t = (document.getElementById("riconBody") || {}).innerText || "";
    const i = t.indexOf("Fronte Est");
    return i < 0 ? "" : t.slice(i, i + 220);
  });
  frase(storico, "base PPV:", null, `   e lo storico se la porta dietro (${nome.slice(0, 28)}…)`);
  await pg.evaluate(() => document.getElementById("riconExport").click());
  await pg.waitForTimeout(400);
  const csv = String(await pg.evaluate(() => window.__csv) || "");
  frasi++;
  /* G52 (19/09): l'asserzione pretendeva `ppv_prev_base` in FONDO
     all'intestazione — vero quando è stata scritta, falso da quando
     `campo_misfire` si è aggiunto dopo di lei (append-only, come dichiara
     il commento sopra `csvRiconciliazione`: le colonne nuove vanno in
     coda, non prendono il posto delle vecchie). L'invariante vero non è
     mai stato "è l'ultima colonna": è che la colonna ESISTE, per nome
     intero, non come sottostringa di un altro nome. */
  dice(new RegExp("(^|;)ppv_prev_base(;|$)").test(csv.split("\n")[0]),
       "   e il CSV che esce dall'azienda ha la colonna della base", csv.split("\n")[0]);
  dice(pg.__errori.length === 0, "la pagina non solleva errori", pg.__errori[0]);
  const riga = csv.split("\n")[1] || "";
  await pg.close();
  return riga;
}
const rigaLito = await base(null, "stimati da Calcare",
  "⛔ senza referti la riconciliazione dice che K e β vengono dalla litologia");
const rigaSito = await base(SITO_TRE, "3 referti",
  "⛔ con la legge su tre referti dice su quanti è tarata");
{
  const pg = await apri(SITO_TRE);
  await vaiA(pg, "design");
  await pg.evaluate(() => document.getElementById("riconOpen").click());
  await pg.waitForTimeout(700);
  frase(await pg.evaluate(() => (document.getElementById("ric-ppv-base") || { innerText: "" }).innerText),
        "Legge provvisoria", null,
        "⛔ e che sotto gli otto referti è PROVVISORIA — è la bandiera `pochi`, letta anche qui");
  await pg.close();
}
frasi++;
dice(rigaLito.includes("da litologia") && rigaSito.includes("legge di sito · 3 referti · provvisoria"),
     "⛔ e le due righe del CSV non si confondono più: portano scritta la legge da cui vengono",
     rigaLito.split(";").pop() + "  //  " + rigaSito.split(";").pop());

await b.close();
srv.close();
console.log(`\nfrasi messe alla prova nei casi limite: ${frasi}`);
if (CONTROPROVA) {
  console.log(`iniezioni: ${colpiti.size} difetti su ${DIFETTI.length} rimessi nella pagina`);
  if (colpiti.size < DIFETTI.length)
    console.log(`  ⚠️ ${DIFETTI.length - colpiti.size} non hanno trovato il loro pezzo: la controprova vale meno di quello che sembra`);
  console.log(colpiti.size === DIFETTI.length && ko > 0
    ? `✓ il banco SA fallire: ${ko} prove cadute coi difetti rimessi`
    : `✗ coi difetti rimessi il banco non distingue (${ko} cadute, ${colpiti.size}/${DIFETTI.length} iniezioni)`);
  process.exit(colpiti.size === DIFETTI.length && ko > 0 ? 0 : 1);
}
console.log(`Risultato frasi limite di Genesi: ${ok} passati, ${ko} falliti`);
process.exit(ko > 0 ? 1 : 0);
