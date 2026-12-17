/* GENESI — LA HOME: OGNI RILIEVO SALVATO DICE IL SUO VOLUME CON LA SUA UNITÀ.
     node genesi-home-rilievi.mjs [--porta=9002]
     node genesi-home-rilievi.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 da una seconda passata sul riquadro «Drone & rilievi 3D», coi record NELLA FORMA CHE IL VISORE
   SCRIVE DAVVERO (scatti guardati a 430 e 320 px, poi misurati). I banchi che c'erano seminavano `volume: 1234`
   e la data già all'italiana: guardavano il posto giusto con dati che il visore non produce. Coi dati veri:
     · su una nuvola senza coordinate reali il visore salva il volume come testo — «1234 u³», unità della
       nuvola — e la Home scriveva «volume ≈ — m³»: il valore misurato sparito, e un'unità non dichiarabile;
     · un volume misurato a zero non compariva affatto;
     · la data usciva in forma tecnica («2026-08-01 14:32») a due dita dalle volate, scritte all'italiana.

   ⚠️ LA PRECONDIZIONE: se la Home non mostra le sei righe attese il banco lo dichiara fra i NON MISURATI e non
   esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: qui i record si SEMINANO nella forma letta dal sorgente del visore
   (`nuvola-poc.html`: `volume = Math.round(v.volume) + (georeferenziato ? '' : ' u³')`, `data = timbroLocale()`);
   non si carica una nuvola vera nel visore. Se il visore cambiasse il modo di scrivere, questo banco non lo
   saprebbe: la forma è scritta qui sopra perché chi lo tocca la confronti. La data ha SEMPRE avuto quella forma
   (prima del 01/08 in ora di Greenwich, poi locale): una data che non esiste non si scrive, e la pagina non
   decide dalla forma (regola 30 di `run-stile`). E la Home mostra TUTTI i rilievi, dal più recente (17/12: prima
   gli ultimi sei, «per scelta di disegno» — una scelta che lasciava l'intestazione a dire un numero più grande delle righe). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9002;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [MODULO, `(vol.unita === 'u³' ? ' u³ (unità della nuvola, non m³)' : ' m³')`, `' m³'`],
  [MODULO, `if (v === undefined || v === null || v === '') return { scritto: false, leggibile: false, valore: null, unita: null };`, `if (!v) return { scritto: false, leggibile: false, valore: null, unita: null };`],
  [MODULO, `const volume = !vol.scritto ? '' : !vol.leggibile ? 'volume non leggibile'`, `const volume = !vol.scritto ? '' : !vol.leggibile ? 'volume ≈ — m³'`],
  [PAGINA, `_rr=rigaRilievoSalvato(e, dataISOEsiste(_dr.slice(0,10)) ? gdata(_dr) : '');`, `_rr=rigaRilievoSalvato(e, _dr);`],
  [MODULO, `  return { nome: nome || 'Rilievo senza nome', senzaNome: !nome,`, `  return { nome: nome, senzaNome: false,`],
  /* 17/12: la Home tornava a mostrare solo gli ultimi sei, con l'intestazione che dice il totale */
  [PAGINA, `    ? nv.slice().reverse().map(e=>{`, `    ? nv.slice(-6).reverse().map(e=>{`],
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
const SEGNO = join(R, "__genesi-rilievi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-rilievi-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

const LUNGO = "2026-07-12_fronte_nord_rilievo_DJI_M300_L1_densificata_finale_v3.laz";
/* nell'ordine in cui il visore li ha salvati: la Home li mostra dal più recente */
const RILIEVI = [
  /* 17/12: due rilievi PIÙ VECCHI in testa — la Home li mostra in fondo, e le prime sei righe restano quelle di sempre */
  { nome: "gradone-marzo.las", puntiMostrati: 90000, puntiTotali: 90000, data: "2026-03-10 08:15", volume: 880, puntiRitaglio: 5000 },
  { nome: "gradone-aprile.las", puntiMostrati: 90000, puntiTotali: 90000, data: "2026-04-14 08:40", volume: 910, puntiRitaglio: 5100 },
  { nome: "fronte-nord.las", puntiMostrati: 250000, puntiTotali: 3000000, data: "2026-08-01 14:32", volume: 1234, puntiRitaglio: 41230 },
  { nome: "cumulo-piazzale.ply", puntiMostrati: 88000, puntiTotali: 88000, data: "2026-08-02 09:05", volume: "1234 u³", puntiRitaglio: 12040 },
  { nome: "ritaglio-basso.las", puntiMostrati: 88000, puntiTotali: 88000, data: "2026-08-03 09:05", volume: 0, puntiRitaglio: 310 },
  { nome: "volume-rotto.las", puntiMostrati: 88000, puntiTotali: 88000, data: "2026-02-30 10:00", volume: "abc" },
  { nome: LUNGO, punti: 120000, data: "2026-07-30 16:20" },
  { nome: "", puntiMostrati: 500, puntiTotali: 500, data: "2026-08-05 07:00", volume: "0 u³", puntiRitaglio: 1 },
];

console.log(`\n════════ Genesi: i rilievi salvati nella Home${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((nv) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiNuvole", JSON.stringify(nv)); }, RILIEVI);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector("#hgNuvole .hg-item"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(900);
await pg.evaluate(() => {
  const l = document.getElementById("loginBtn"); if (l) l.click();
  const c = document.getElementById("consensoOk");
  if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
});
const pronta = await pg.waitForFunction(() => document.querySelectorAll("#hgNuvole .hg-item").length >= 6, null, { timeout: 12000 }).then(() => true).catch(() => false);
if (!pronta) nonMisurati.push("la Home non mostra i sei rilievi salvati (ne mostra " + (await pg.evaluate(() => document.querySelectorAll("#hgNuvole .hg-item").length)) + ")");

if (pronta) for (const w of [430, 320]) {
  await pg.setViewportSize({ width: w, height: 900 }); await pg.waitForTimeout(350);
  const r = await pg.evaluate(() => {
    const lista = document.getElementById("hgNuvole"), lr = lista.getBoundingClientRect();
    const righe = [...lista.querySelectorAll(".hg-item")].map((it) => {
      it.scrollIntoView({ block: "nearest" });
      const n = it.querySelector(".t b"), s = it.querySelector(".t small"), q = it.getBoundingClientRect();
      /* la riga sotto si legge TUTTA? il rettangolo del suo testo vero sta dentro la riga */
      const rg = document.createRange(); rg.selectNodeContents(s); const tr = rg.getBoundingClientRect();
      return { nome: n.textContent, title: n.getAttribute("title"), sotto: s.textContent,
        sottoDentro: !s.textContent || (tr.left >= q.left - 1 && tr.right <= q.right + 1 && tr.bottom <= q.bottom + 1),
        dentroLista: q.left >= lr.left - 1 && q.right <= lr.right + 1 };
    });
    return { righe, testo: lista.innerText, conta: (document.getElementById("hgNuvN") || {}).textContent, corpo: document.documentElement.scrollWidth + "/" + innerWidth };
  });
  /* la Home li mostra dal più recente: l'ultimo salvato è il primo della lista */
  const [senzaNome, vecchio, rotto, zero, cumulo, fronte] = r.righe;
  dice(errori.length === 0 && !/\b(null|undefined|NaN|Invalid Date)\b/.test(r.testo) && r.corpo === w + "/" + w,
    `a ${w} px: nessun errore di pagina, nessuna parola del codice, la pagina non scorre di lato`, JSON.stringify([errori[0], r.corpo]));
  dice(r.righe.length === RILIEVI.length && new RegExp("^" + RILIEVI.length + " lavorazioni$").test(r.conta || "") && r.righe[RILIEVI.length - 1]?.nome === "gradone-marzo.las",
    `⛔ a ${w} px la Home elenca TUTTE le ${RILIEVI.length} lavorazioni che la sua intestazione conta, fino alla più vecchia (prima: le ultime sei, sotto «8 lavorazioni»)`,
    JSON.stringify([r.righe.length, r.conta, r.righe.at(-1)?.nome]), "tutte");
  dice(cumulo.sotto === "02/08/2026 alle 09:05 · 12.040 punti nel ritaglio · volume ≈ 1.234 u³ (unità della nuvola, non m³)",
    `⛔ a ${w} px il volume di una nuvola SENZA coordinate reali si legge col suo valore e la sua unità (prima: «volume ≈ — m³»)`, cumulo.sotto, "unita");
  dice(/ · volume ≈ 0 m³$/.test(zero.sotto) && / · volume ≈ 0 /.test(senzaNome.sotto),
    `⛔ a ${w} px un volume misurato a ZERO si scrive (prima: spariva, come se nessuno l'avesse calcolato)`, JSON.stringify([zero.sotto, senzaNome.sotto]), "zero");
  dice(rotto.sotto === "88.000 punti caricati · volume non leggibile" && !/—/.test(r.testo),
    `⛔ a ${w} px un volume scritto e non leggibile si DICHIARA, senza un trattino con «m³» accanto; e una data che non esiste (30 febbraio) non si scrive`, rotto.sotto, "illeggibile");
  dice(fronte.sotto === "01/08/2026 alle 14:32 · 41.230 punti nel ritaglio · volume ≈ 1.234 m³" && vecchio.sotto === "30/07/2026 alle 16:20 · 120.000 punti caricati",
    `a ${w} px la data è scritta all'italiana («01/08/2026 alle 14:32», non «2026-08-01 14:32»), e un record di prima resta com'era`, JSON.stringify([fronte.sotto, vecchio.sotto]), "data");
  dice(senzaNome.nome === "Rilievo senza nome" && vecchio.title === LUNGO && r.righe.every((x) => x.sottoDentro && x.dentroLista),
    `a ${w} px un rilievo senza nome ha un nome dichiarato, il nome lungo sta intero nel \`title\`, e ogni riga sotto si legge tutta dentro l'elenco`,
    JSON.stringify([senzaNome.nome, vecchio.title, r.righe.map((x) => [x.sottoDentro, x.dentroLista])]), "senza-nome");
}

const ATTESE = 14;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato rilievi salvati nella Home di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (7 per larghezza × 2)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["unita", "zero", "illeggibile", "data", "senza-nome", "tutte"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
