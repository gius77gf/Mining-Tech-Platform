/* GENESI — A SCENA FERMA IL 3D NON SI DISEGNA 60 VOLTE AL SECONDO.
     node genesi-disegno-a-riposo.mjs [--porta=9031]
     node genesi-disegno-a-riposo.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato l'01/12 dal confronto col codice della ricerca «Genesi come migliorare ogni aspetto» (sezione 4: «disegno solo
   quando qualcosa cambia»). Il ciclo ridisegnava la scena a ogni fotogramma anche a sparo fermo e senza nessuno che
   tocca lo schermo: batteria e calore, sul telefono, per un'immagine che non cambia. Adesso, fermo e senza tocchi né
   cambi di tempo da 2 s, si disegna ogni 150 ms; al primo tocco o istante nuovo si torna al ritmo pieno.

   COME SI MISURA. `__genesi.disegno` dà due contatori: i GIRI del ciclo (quanti fotogrammi il browser offre) e i
   DISEGNI fatti davvero. In un browser senza scheda grafica un disegno a piena qualità dura un terzo di secondo, e
   allora giri e disegni coincidono comunque: la misura si fa in qualità Base su una finestra piccola, dove il browser
   offre ~60 giri al secondo come un telefono vero.
   ⚠️ LA PRECONDIZIONE: se da fermo i giri non arrivano a 20 al secondo la macchina è troppo lenta per distinguere, e
   il banco lo dichiara (NON MISURATO) invece di uscire zero.
   ⏱️ 10/12 — ERA 30, E SCATTAVA PER COLPA DEL DIFETTO STESSO. La precondizione si misura nello stato «fermo», e col
   difetto rimesso la scena da ferma ridisegna a ogni giro: ogni giro costa un disegno 3D, e i giri SCENDONO (misurato:
   55,4 da sano, 30,6 col difetto, e in un giro completo 27,8). Così la controprova si dichiarava non misurata proprio
   quando il difetto c'era, e usciva 3. La domanda vera è un'altra: i giri devono essere abbastanza da far superare il
   limite di 10 disegni al secondo a una scena che disegna sempre — e il doppio del limite basta. Con 20, la controprova
   cade dove deve («30,6 disegni su 30,6 giri, al massimo 10»), e la passata sana resta 5/5. Quattro stati, perché un punto solo non distingue: fermo,
   toccato, di nuovo fermo, in riproduzione — una «cura» che non disegnasse mai passerebbe il primo e cadrebbe sugli altri. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9031;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  /* il riposo tolto: si disegna a ogni giro, fermo o no */
  [PAGINA, `contaGiri++; if(!aRiposo || now - ultimoDisegno >= RIPOSO_OGNI_MS){`, `contaGiri++; if(true){`],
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
const SEGNO = join(R, "__genesi-riposo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-riposo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

console.log(`\n════════ Genesi: a scena ferma il 3D si disegna a riposo${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const cx = await b.newContext({ viewport: { width: 360, height: 300 }, locale: "it-IT" });
await cx.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
const pg = await cx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" }); await pg.waitForTimeout(2500);
await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
const dentro = await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).then(() => true).catch(() => false);
if (!dentro) nonMisurati.push("il 3D non si è aperto");
else {
  await pg.evaluate(() => window.__genesi.setQuality("Base")); await pg.waitForTimeout(3500);
  const D = () => pg.evaluate(() => window.__genesi.disegno);
  const misura = async (fn) => { const a = await D(), t0 = Date.now(); await fn(); const z = await D(), s = (Date.now() - t0) / 1000;
    return { giri: +((z.giri - a.giri) / s).toFixed(1), disegni: +((z.disegni - a.disegni) / s).toFixed(1), aRiposo: z.aRiposo }; };
  const fermo = await misura(() => pg.waitForTimeout(3000));
  if (fermo.giri < 20) nonMisurati.push(`da fermo il browser offre ${fermo.giri} giri al secondo: troppo pochi per distinguere il riposo`);
  else {
    dice(fermo.aRiposo && fermo.disegni <= 10, `⛔ fermo e intoccato: ${fermo.disegni} disegni al secondo su ${fermo.giri} giri (al massimo 10)`, JSON.stringify(fermo), "riposo");
    const toccato = await misura(async () => { for (let i = 0; i < 20; i++) { await pg.mouse.move(120 + i * 4, 150); await pg.waitForTimeout(100); } });
    dice(!toccato.aRiposo && toccato.disegni >= 0.6 * toccato.giri, `toccato: ritmo pieno (${toccato.disegni} disegni su ${toccato.giri} giri)`, JSON.stringify(toccato));
    await pg.waitForTimeout(2500);
    const ancora = await misura(() => pg.waitForTimeout(2000));
    dice(ancora.aRiposo && ancora.disegni <= 10, `2 s dopo l'ultimo tocco torna a riposo (${ancora.disegni} disegni al secondo)`, JSON.stringify(ancora), "riposo2");
    await pg.evaluate(() => { const p = document.getElementById("play"); if (p) p.click(); }); await pg.waitForTimeout(200);
    const corsa = await misura(() => pg.waitForTimeout(2000));
    dice(!corsa.aRiposo && corsa.disegni >= 0.9 * corsa.giri, `in riproduzione: un disegno a ogni giro (${corsa.disegni} su ${corsa.giri})`, JSON.stringify(corsa));
  }
}
await cx.close();
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 5;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato disegno a riposo (Genesi): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (fermo, toccato, di nuovo fermo, in corsa, errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["riposo", "riposo2"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
