/* GENESI — UN VALORE FUORI LIMITE SI RIFIUTA DICENDOLO, E NEL CAMPO TORNA QUELLO VERO.
     node genesi-campi-fuori-limite.mjs [--porta=9010]
     node genesi-campi-fuori-limite.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 digitando nei campi del progetto 2D valori che non possono stare lì:
     · nei campi DECIMALI (spalla, profondità, borraggio…) la guardia c'era — toast e valore rimesso — ma il
       messaggio usciva monco: «Per «spalla (m)» il massimo è : «12» è troppo». Il numero del limite mancava,
       perché chi componeva la frase lo cercava dove non era mai stato messo;
     · nei campi INTERI (diametro, fori per fila, file, inclinazione, ritardo fila) non c'era nessuna guardia:
       «500» nel diametro non cambiava il progetto — giusto — ma restava scritto nel campo senza una parola: lo
       schermo diceva Ø 500 e la scheda contava con 102. E l'inclinazione «60» diventava 30 nel progetto, in
       silenzio, col campo che continuava a dire 60.
   Qui si digita davvero, si esce dal campo, e si guardano tre cose: il progetto, il campo, la frase.

   ⚠️ LA PRECONDIZIONE: se la volata salvata non si apre nel 2D, il banco lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: i tre campi interi dentro la sezione chiusa della roccia e del recettore
   (resistenza, modulo, frequenza) passano dalla stessa guardia ma qui non si digitano. La virgola in un campo
   intero la ferma la guardia condivisa mentre si digita (`interi-superfici`): qui si provano i LIMITI. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9010;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `  return { ...gEsito(e.value, { ...lim, ...(opts||{}) }), min: lim.min, max: lim.max };`, `  return gEsito(e.value, { ...lim, ...(opts||{}) });`],
  [PAGINA, `    if((D2_DECIMALI.indexOf(id)>=0 || el.type === 'number') && !guardiaDecimale(el)) return;`, `    if(D2_DECIMALI.indexOf(id)>=0 && !guardiaDecimale(el)) return;`],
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
const SEGNO = join(R, "__genesi-limiti-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-limiti-${process.pid}`)).text();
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
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2, incl: 0 };

console.log(`\n════════ Genesi: i valori fuori limite nei campi del progetto${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 430, height: 900 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && window.__genesi && window.__genesi.D2, null, { timeout: 10000 }).then(() => true).catch(() => false);
if (!aperta) nonMisurati.push("la volata salvata non si è aperta nel 2D");
else {
  await pg.waitForTimeout(3000);
  /* si digita come una persona: tre clic per selezionare, i tasti uno alla volta, poi si tocca un altro campo */
  const digita = async (id, campo, v, altrove) => {
    await pg.evaluate(() => { const t = document.getElementById("toast"); if (t) t.textContent = ""; });
    await pg.locator("#" + id).scrollIntoViewIfNeeded(); await pg.locator("#" + id).click({ clickCount: 3 }); await pg.keyboard.press("Control+A"); await pg.keyboard.type(v, { delay: 35 });
    await pg.locator("#" + altrove).click(); await pg.waitForTimeout(550);
    return pg.evaluate(([c, i]) => ({ progetto: window.__genesi.D2[c], campo: document.getElementById(i).value, toast: (document.getElementById("toast") || {}).textContent || "" }), [campo, id]);
  };
  /* [campo, chiave del progetto, valore di partenza, come lo mostra il campo, oltre il massimo, il massimo, sotto il minimo, il minimo] */
  /* ⏱️ 10/12: il massimo del ritardo fra le file è 300, quello che `valoreCampo` ha sempre applicato — la casella diceva 200
     e rifiutava valori che il progetto usava (prova in run-kpi: «ogni casella … dichiara gli stessi limiti») */
  const INTERI = [["dD", "diam", 102, "102", "500", "160", "10", "50"], ["dN", "perRow", 12, "12", "45", "30", "1", "3"], ["dFile", "file", 2, "2", "9", "6", "0", "1"],
    ["dIncl", "incl", 0, "0", "60", "30", "-5", null], ["dRitFila", "ritardoFila", 84, "84", "900", "300", "2", "8"]];
  for (const [id, campo, parte, mostrato, sopra, mx, sotto, mn] of INTERI) {
    const a = await digita(id, campo, sopra, "dStem"), c = await digita(id, campo, sotto, "dStem");
    dice(a.progetto === parte && a.campo === mostrato && a.toast.includes(`il massimo è ${mx}:`) && a.toast.includes(`«${sopra}»`)
        && c.progetto === parte && c.campo === mostrato && (mn === null ? /negativo non ha senso/.test(c.toast) : c.toast.includes(`serve almeno ${mn}:`)),
      `⛔ ${id} (intero): «${sopra}» e «${sotto}» non entrano nel progetto, il campo torna a «${mostrato}», e la frase dice il limite (prima: nessuna frase, e il valore rifiutato restava nel campo${id === "dIncl" ? " — «60» diventava 30 nel progetto" : ""})`,
      JSON.stringify([a, c]), "interi");
  }
  const DECIMALI = [["dB", "B", 3, "3", "12", "8"], ["dH", "prof", 10, "10", "40", "18"], ["dStem", "stem", 2.2, "2,2", "9", "6"]];
  for (const [id, campo, parte, mostrato, sopra, mx] of DECIMALI) {
    const a = await digita(id, campo, sopra, "dS");
    dice(a.progetto === parte && a.campo === mostrato && a.toast.includes(`il massimo è ${mx}:`) && !/è :/.test(a.toast),
      `⛔ ${id} (decimale): «${sopra}» si rifiuta e la frase dice QUAL È il massimo («il massimo è ${mx}»; prima: «il massimo è : «${sopra}» è troppo»)`, JSON.stringify(a), "numero");
  }
}
dice(errori.length === 0, "nessun errore di pagina digitando", errori[0]);

const ATTESE = 9;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato valori fuori limite nei campi di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (5 campi interi, 3 decimali, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["interi", "numero"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
