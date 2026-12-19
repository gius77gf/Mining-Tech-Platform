/* GENESI — UNA FRASE DETTA MENTRE UNA FINESTRA È APERTA SI LEGGE: NIENTE LE SI DIPINGE SOPRA.
     node genesi-frase-sopra-le-finestre.mjs [--porta=9016]
     node genesi-frase-sopra-le-finestre.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato il 29/11 da uno SCATTO: nella Signature-hole la frase di un rifiuto era un rettangolo rosso sfocato
   dietro la finestra. Il toast di Genesi stava a `z-index:40`, e undici piani fissi gli stavano sopra — le
   cinque finestre `.gmodal` (220), `.modal-ov` (300), l'accesso (150), il consenso (90), la barra in basso.
   Quindi ogni frase detta con una finestra aperta — «Senza la distanza non posso salvare», «l'oversize non è
   un numero», «Importa prima un'onda» — finiva SOTTO la finestra: premi il bottone e non succede niente.
   ⛔ E nessun banco lo vedeva, perché tutti leggevano il TESTO della frase dal DOM: il testo c'era.

   LA DOMANDA DI QUESTO BANCO È UN'ALTRA: *chi si dipinge sopra la frase?* La frase è `pointer-events:none`,
   e `elementFromPoint` salta chi non si può toccare: per il solo hit-test la si rende toccabile, si misura in
   tre punti (centro e due angoli), si ripristina. E si conta quanti piani fissi stanno più in alto di lei.
   In più la LARGHEZZA: con `left:50%` e nessuna larghezza la frase si stringeva in metà schermo (195 px su 390).

   ⚠️ LA PRECONDIZIONE: se una finestra non si apre o il gesto non fa dire niente, lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: qui si provano cinque finestre su sei (quelle che dicono una frase con un
   gesto solo; la sesta, Sentinella, la copre la domanda sui piani, che le conta tutte). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9016;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `transform:translateX(-50%);z-index:999;background:var(--panel2);`, `transform:translateX(-50%);z-index:40;background:var(--panel2);`],
  [PAGINA, `transition:opacity .25s;\n  width:max-content;max-width:90vw;text-align:center;line-height:1.35;overflow-wrap:break-word}`, `transition:opacity .25s}`],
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
const SEGNO = join(R, "__genesi-frasesopra-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-frasesopra-${process.pid}`)).text();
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
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: una frase detta con una finestra aperta si legge${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
/* la frase «aperta nel 2D» deve essersene andata, se no si misura lei */
await pg.waitForFunction(() => +getComputedStyle(document.getElementById("toast")).opacity < 0.05, null, { timeout: 12000 }).catch(() => {});
await pg.waitForTimeout(600);

/* chi si dipinge sopra la frase? */
const chiSopra = () => pg.evaluate(() => { const t = document.getElementById("toast"), r = t.getBoundingClientRect(), c = getComputedStyle(t);
  if (!(r.width > 0) || +c.opacity < 0.5 || !t.textContent.trim()) return { detta: false };
  const prima = t.style.pointerEvents; t.style.pointerEvents = "auto";
  const sopra = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 6, r.top + 6], [r.right - 6, r.bottom - 6]].map(([x, y]) => { const e = document.elementFromPoint(x, y);
    return e === t || (e && t.contains(e)) ? "la frase" : (e ? e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") : "niente"); });
  t.style.pointerEvents = prima;
  return { detta: true, testo: t.textContent.slice(0, 60), sopra, larga: Math.round(r.width), dentro: r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight }; });
const aspettaFrase = () => pg.waitForFunction(() => { const t = document.getElementById("toast"); return t.textContent.trim() && +getComputedStyle(t).opacity > 0.9; }, null, { timeout: 5000 }).then(() => true).catch(() => false);
const CASI = [
  ["Legge di sito → «Aggiungi» a campi vuoti", "sitoOpen", "sitoModal", async () => { await pg.locator("#sito-add").click(); }],
  ["Riconciliazione → oversize «abc» e «Salva»", "riconOpen", "riconModal", async () => { await pg.locator("#ric-ovs").scrollIntoViewIfNeeded(); await pg.locator("#ric-ovs").click(); await pg.keyboard.type("abc"); await pg.locator("#riconSave").click(); }],
  ["Signature-hole → «Esporta composito» senza onda", "sigOpen", "sigModal", async () => { await pg.locator("#sigExport").click(); }],
  /* ⏱️ 19/12: le due che dicono una frase con un gesto solo e non c'erano — la foto (nata il 12/12) e il confronto A/B */
  ["Misura dalla foto → «Usa queste misure» senza nessun blocco", "fotoOpen", "fotoModal", async () => { await pg.locator("#fotoUsa").click(); }],
  ["Confronto A/B → «Esporta» senza i due progetti", "cmpShow", "cmpModal", async () => { await pg.locator("#cmpExport").click(); }],
];
let lunga = null;
for (const [nome, apre, modale, gesto] of CASI) {
  await pg.evaluate((a) => { const e = document.getElementById(a); if (e) e.click(); }, apre);
  const su = await pg.waitForFunction((m) => { const e = document.getElementById(m); return e && getComputedStyle(e).display !== "none"; }, modale, { timeout: 6000 }).then(() => true).catch(() => false);
  if (!su) { nonMisurati.push(nome + ": la finestra non si è aperta"); continue; }
  await pg.waitForTimeout(500);
  await pg.evaluate(() => { document.getElementById("toast").textContent = ""; });
  await gesto();
  if (!(await aspettaFrase())) { nonMisurati.push(nome + ": il gesto non ha fatto dire niente"); }
  else {
    const s = await chiSopra();
    if (!s.detta) nonMisurati.push(nome + ": la frase non si è potuta misurare");
    else { dice(s.sopra.every((x) => x === "la frase") && s.dentro, `⛔ ${nome}: la frase si legge — nei tre punti misurati sopra di lei non si dipinge nessuno (prima: la finestra)`, JSON.stringify(s), "sopra");
      if (!lunga || s.larga > lunga.larga) lunga = s; }
  }
  await pg.waitForFunction(() => +getComputedStyle(document.getElementById("toast")).opacity < 0.05, null, { timeout: 12000 }).catch(() => {});
  await pg.evaluate((m) => { document.getElementById(m).style.display = "none"; }, modale);
}
/* i piani: nessun elemento fisso sta più in alto della frase */
const piani = await pg.evaluate(() => { const zt = +getComputedStyle(document.getElementById("toast")).zIndex;
  const fissi = [...document.querySelectorAll("body *")].filter((e) => e.id !== "toast" && getComputedStyle(e).position === "fixed" && Number.isFinite(+getComputedStyle(e).zIndex));
  return { zt, guardati: fissi.length, sopra: fissi.filter((e) => +getComputedStyle(e).zIndex >= zt).map((e) => (e.id || String(e.className).split(" ")[0]) + ":" + getComputedStyle(e).zIndex) }; });
if (piani.guardati < 8) nonMisurati.push(`i piani fissi della pagina: ne ho trovati solo ${piani.guardati}, ne aspettavo almeno 8`);
else dice(piani.sopra.length === 0, `⛔ nessuno dei ${piani.guardati} piani fissi della pagina sta più in alto della frase (z ${piani.zt}) — prima undici: le cinque finestre, l'accesso, il consenso, la barra…`, JSON.stringify(piani.sopra), "piani");
/* la larghezza: una frase lunga usa lo schermo, non la sua metà */
if (!lunga) nonMisurati.push("nessuna frase da misurare in larghezza");
else dice(lunga.larga >= 300 && lunga.larga <= 390 * 0.9 + 1, `⛔ su un telefono da 390 px una frase lunga è larga ${lunga.larga} px: usa lo schermo fino al 90% (prima: 195 px, la metà, e andava su sette righe)`, JSON.stringify(lunga), "larga");
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 8;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato frase sopra le finestre di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (5 finestre, i piani, la larghezza, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["sopra", "piani", "larga"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
