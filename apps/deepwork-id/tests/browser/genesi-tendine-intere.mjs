/* GENESI — OGNI VOCE DI OGNI TENDINA DEL PROGETTO 2D SI LEGGE INTERA, ANCHE A 320 PX (17/12).
     node genesi-tendine-intere.mjs [--porta=9653]
     node genesi-tendine-intere.mjs --controprova   (senza la regola dei 340 px: DEVE cadere)

   PERCHÉ ESISTE. Una tendina chiusa mostra la voce scelta dentro la sua casella, e se la voce è più larga la taglia
   senza un segno: a 320 px «Decking» partiva con «1 · colonna un», e «Bagnato (acqua)» e «Sì, fila di taglio», una
   volta scelte, si leggevano a metà. Il banco del fuori-schermo non lo vede (la casella sta nello schermo: è il testo
   a non starci dentro), e nessuna voce è sbagliata finché qualcuno non la sceglie — per questo si guardano TUTTE le
   voci, non solo quella scelta.
   COME SI MISURA: con tutte le sezioni del pannello aperte, per ogni tendina visibile si misura col font vero della
   casella (`measureText`) la voce più larga contro la larghezza utile (`clientWidth` meno l'imbottitura e la freccia,
   20 px). A 320, 360 e 390 px:
     · nessuna voce più larga della sua casella (con l'elenco delle colpevoli se ce ne sono);
     · le tendine misurate sono almeno 10 (un banco che ne trova zero non ha guardato niente);
   e le stesse domande sulle tendine del pannello ⚙ del 3D;
   più: nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9653;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la regola che dà la riga intera alle tre caselle, tolta */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "@media(max-width:340px){ .dc-f:has(#dDecks),.dc-f:has(#dBagnato),.dc-f:has(#dPresplit){grid-column:1/-1} }", ""],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  const perQui = CONTROPROVA ? DIFETTI.filter(([f]) => p.endsWith(f)) : [];
  if (perQui.length) {
    let t = corpo.toString("utf8");
    for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-tendine-intere-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tendine-intere-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); }
};
console.log(`\n════════ Genesi: ogni voce delle tendine del Progetto 2D si legge intera${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
for (const W of [320, 360, 390]) {
  const pg = await b.newPage({ viewport: { width: W, height: 900 } });
  pg.on("pageerror", (e) => errori.push(`${W}: ${e.message}`));
  await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const fine = Date.now() + 30000;
  while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
  await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
  await pg.evaluate(() => document.querySelectorAll(".dc-sec.closed .dc-sec-h").forEach((x) => x.click())); await pg.waitForTimeout(300);
  await pg.evaluate(() => document.fonts && document.fonts.ready);
  const MISURA = (dove) => {
    const c = document.createElement("canvas").getContext("2d"), tagliate = [];
    let n = 0;
    for (const s of document.querySelectorAll(dove + " select")) {
      if (!s.getBoundingClientRect().width) continue; n++;
      const cs = getComputedStyle(s);
      c.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const utile = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 20;
      for (const o of s.options) { const w = c.measureText(o.text).width; if (w > utile + 0.5) tagliate.push(`${s.id} «${o.text}» ${Math.round(w)} su ${Math.round(utile)} px`); }
    }
    return { n, tagliate };
  };
  const r = await pg.evaluate(MISURA, "#scr-design");
  if (r.n < 10) nonMisurati.push(`${W} px: solo ${r.n} tendine visibili (attese almeno 10): le sezioni non si sono aperte`);
  else {
    dice(r.tagliate.length === 0, `⛔ ${W} px: nessuna voce più larga della sua casella (${r.n} tendine, tutte le voci)`, r.tagliate.join(" · "));
    dice(r.n >= 10, `${W} px: le tendine misurate sono ${r.n}`);
  }
  /* e le tendine del pannello ⚙ del 3D (esplosivo, direzione d'innesco, ritardo) */
  await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(1200);
  await pg.click("#btnParams").catch(() => {}); await pg.waitForTimeout(500);
  const r3 = await pg.evaluate(MISURA, "body");
  if (r3.n < 3) nonMisurati.push(`${W} px: nel pannello ⚙ del 3D solo ${r3.n} tendine visibili (attese almeno 3)`);
  else dice(r3.tagliate.length === 0, `${W} px: anche nel pannello ⚙ del 3D nessuna voce più larga della sua casella (${r3.n} tendine)`, r3.tagliate.join(" · "));
  await pg.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();
const ATTESE = 10;
for (const n of nonMisurati) console.log(`  NON MISURATO  ${n}`);
console.log(`\nRisultato tendine intere del Progetto 2D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko === 1 && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: senza la regola dei 340 px cade la misura a 320" : `✗ CONTROPROVA FALLITA: atteso 1 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (buona ? 0 : 3));
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
