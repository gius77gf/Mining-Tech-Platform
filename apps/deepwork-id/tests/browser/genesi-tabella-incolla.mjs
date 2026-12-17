/* GENESI — UNA COLONNA INCOLLATA NELLA TABELLA DEI FORI RIEMPIE I FORI SOTTO (14/12, decisione 96).
     node genesi-tabella-incolla.mjs [--porta=9947]
     node genesi-tabella-incolla.mjs --controprova   (la tabella torna a ignorare l'incolla: DEVE cadere)

   PERCHÉ ESISTE. Fino al 14/12 una colonna copiata da un foglio di calcolo («70,5⏎71⏎72») incollata nella cella della
   carica la guastava (il lettore dei numeri la leggeva 70,57172: corretto in shared/ lo stesso giorno). La decisione 96,
   presa dal fondatore («procedi come meglio credi»), è la strada consigliata: i valori vanno al foro della cella e a
   quelli SOTTO, nell'ordine della tabella, con la regola della cella singola, tutto o niente, un passo da annullare.
   LE DOMANDE, con l'evento «incolla» vero del browser (ClipboardEvent con i dati):
     · tre righe nella carica del primo foro → i primi tre fori hanno 70,5 · 71 · 72, il quarto resta al progetto;
     · il messaggio dice quanti valori e da quale foro;
     · un solo Ctrl+Z li rimette tutti al progetto;
     · una riga che non è un numero → non cambia niente, e il messaggio dice quale riga;
     · un valore solo non viene intercettato (resta il gesto di sempre);
     · trenta righe dal foro 20 su 24 → entrano 5 valori, e il messaggio dice che il resto resta fuori;
     · due righe sull'ultimo foro che ha già quel valore → «Foro 24: carica già così» e la riga avanzata detta (17/12);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9947;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la tabella che ignora l'incolla (com'era prima del 14/12) */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "    if(incollaColonnaForo(t, testo)){ e.preventDefault(); t.value=t.defaultValue; } });", "    });"],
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
const SEGNO = join(R, "__genesi-tabincolla-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tabincolla-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }



const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: una colonna incollata nella tabella dei fori riempie i fori sotto${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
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
const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && window.__genesi && window.__genesi.D2.holes.length === 24 && document.getElementById("ft-apri"), null, { timeout: 12000 }).then(() => true).catch(() => false);
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 25000 }).catch(() => {});
let pronta = false;
if (aperta) {
  await pg.evaluate(() => { const a = document.getElementById("ft-apri"); if (a.getAttribute("aria-expanded") !== "true") a.click(); });
  pronta = await pg.waitForFunction(() => document.querySelectorAll("#ft-corpo .ft-r").length === 24, null, { timeout: 6000 }).then(() => true).catch(() => false);
}
/* incolla nella cella di carica della riga `riga` (0 = la prima mostrata) e dice se l'evento è stato intercettato */
const incolla = (riga, testo) => pg.evaluate(([riga, testo]) => {
  const c = [...document.querySelectorAll('#ft-corpo [data-campo="kg"]')][riga]; if (!c) return null;
  c.focus(); document.getElementById("toast").textContent = "";
  const dt = new DataTransfer(); dt.setData("text/plain", testo);
  const ev = new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true });
  return { preso: !c.dispatchEvent(ev) };
}, [riga, testo]);
/* la carica PROPRIA dei fori nell'ordine della tabella (undefined = segue il progetto) */
const cariche = () => pg.evaluate(() => [...document.querySelectorAll('#ft-corpo [data-campo="kg"]')].map((c) => (window.__genesi.D2.holes[+c.dataset.i] || {}).kg ?? null));
const toastTx = () => pg.evaluate(() => document.getElementById("toast").textContent);
if (!aperta) nonMisurati.push("la volata non si è aperta nel 2D coi suoi 24 fori");
else if (!pronta) nonMisurati.push("la tabella dei fori non si è aperta con 24 righe");
else {
  await incolla(0, "70,5\n71\n72\n"); await pg.waitForTimeout(400);
  let k = await cariche(); const t1 = await toastTx();
  dice(k[0] === 70.5 && k[1] === 71 && k[2] === 72 && k[3] === null, `⛔ tre righe incollate nella carica del primo foro: i primi tre fori 70,5 · 71 · 72, il quarto resta al progetto`, JSON.stringify(k.slice(0, 4)));
  dice(/Incollati 3 valori di carica dal foro 1 in giù/.test(t1), `il messaggio dice quanti valori e da quale foro`, t1);
  await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.waitForTimeout(150);
  await pg.keyboard.press("Control+z"); await pg.waitForTimeout(400);
  k = await cariche();
  dice(t1 && /Incollati/.test(t1) && k.slice(0, 3).every((x) => x === null), `⛔ un solo Ctrl+Z rimette tutti e tre i fori al progetto`, JSON.stringify(k.slice(0, 4)));
  await incolla(0, "70\nabc\n72"); await pg.waitForTimeout(400);
  k = await cariche(); const t2 = await toastTx();
  dice(k.slice(0, 3).every((x) => x === null) && /Riga 2 di quelle incollate/.test(t2) && /Non è cambiato niente/.test(t2), `⛔ una riga che non è un numero: non cambia niente, e il messaggio dice quale riga`, `${JSON.stringify(k.slice(0, 3))} · ${t2}`);
  const uno = await incolla(0, "65");
  dice(uno && uno.preso === false, `un valore solo non viene intercettato: resta il gesto di sempre`, JSON.stringify(uno));
  await pg.evaluate(() => { const c = document.querySelector('#ft-corpo [data-campo="kg"]'); c.value = c.defaultValue; c.blur(); });
  await incolla(19, Array.from({ length: 30 }, (_, i) => String(50 + i)).join("\n")); await pg.waitForTimeout(400);
  k = await cariche(); const t3 = await toastTx();
  dice(k[19] === 50 && k[23] === 54 && k[18] === null && /Incollati 5 valori/.test(t3) && /25 righe restano fuori/.test(t3), `trenta righe dal foro 20 su 24: entrano 5 valori, e il messaggio dice che 25 restano fuori`, `${JSON.stringify(k.slice(18))} · ${t3}`);
  /* ⏱️ 17/12 — due righe sull'ULTIMO foro, col valore che ha già: cambia zero fori. Il messaggio diceva «1 fori: carica
     già così» e taceva la riga rimasta fuori; adesso nomina il foro come lo nomina la conferma, e dice la riga avanzata. */
  await incolla(23, "54\n99"); await pg.waitForTimeout(400);
  k = await cariche(); const t4 = await toastTx();
  const avviso4 = await pg.evaluate(() => document.getElementById("toast").classList.contains("err"));
  dice(k[23] === 54 && avviso4 && /^Foro 24: carica già così — 1 riga resta fuori: non ci sono altri fori sotto$/.test(t4),
    `due righe sull'ultimo foro, che ha già quel valore: «Foro 24: carica già così», e la riga avanzata si dice col colore d'avviso (non «1 fori»)`, `${k[23]} · ${t4}`);
}
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close(); srv.close();
const ATTESE = 8;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")} — un soggetto non misurato non è un soggetto a posto.`);
console.log(`\nRisultato colonna incollata nella tabella dei fori di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo)`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ok + ko === ATTESE && ko === 6;
  console.log(buona ? "✔ CONTROPROVA OK: con la tabella che ignora l'incolla il banco cade dove deve" : `✗ CONTROPROVA FALLITA: attesi 6 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
