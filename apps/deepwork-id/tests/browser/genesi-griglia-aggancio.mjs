/* GENESI — LA GRIGLIA DEL PROGETTO 2D AGGANCIA AL PASSO SCELTO (17/12).
     node genesi-griglia-aggancio.mjs [--porta=8764]
     node genesi-griglia-aggancio.mjs --controprova   (la tendina del passo non cambia più il passo: DEVE cadere)

   PERCHÉ ESISTE. La griglia del 2D (G34, 13/09) è provata nel modulo (`_snapXY`, `snapAGriglia`) e il bottone «Griglia»
   viene premuto da un banco di impaginazione; ma la TENDINA DEL PASSO (`#dlSnapPasso`, 0,10 · 0,25 · 0,50 · 1,00 m) non
   la nominava nessun banco: il 17/12 era uno dei diciassette comandi di Genesi che nessuna prova del browser tocca. Il
   suo collegamento è una riga sola nella pagina, e se si stacca la griglia resta a 0,25 m qualunque passo si scelga —
   senza un errore e senza niente di strano a vedersi, perché i punti cadono comunque su una griglia.
   LE DOMANDE, col mouse vero sulla tela:
     · la griglia parte spenta e la tendina del passo non si vede;
     · accesa, la tendina compare e il messaggio dice il passo («0,25 m»);
     · scelto 1,00 m, due punti di un tratto cadono sui metri interi (10,3;5,4 → 10;5 e 20,6;8,3 → 21;8);
     · scelto 0,50 m, un punto cade sul mezzo metro (12,2;6,8 → 12;7) — il passo nuovo vale, non quello di prima;
     · un foro messo a mano con lo strumento «Fori» cade anche lui sul passo scelto;
     · spenta la griglia, il punto resta dove si tocca (a meno di un centimetro di conversione);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8764;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la tendina del passo staccata dal passo */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "D2.snapPasso=Math.max(0.01,+$('dlSnapPasso').value||0.25);", "D2.snapPasso=D2.snapPasso;"],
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* ⛔ il contrassegno col proprio pid: un server estraneo sulla porta farebbe misurare la copia di un altro */
const SEGNO = join(R, "__genesi-griglia-aggancio-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-griglia-aggancio-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};
console.log(`\n════════ Genesi: la griglia del Progetto 2D aggancia al passo scelto${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]');
await pg.waitForTimeout(600);
const pronta = await pg.evaluate(() => !!(window.__genesi && window.__genesi.D2 && window.__genesi.D2._m && document.getElementById("dlSnap")));

/* metri della mappa → punto di schermo, con la tela portata al centro (la barra in basso è fissa e sta sopra) */
async function punto(mx, my) {
  await pg.evaluate(() => document.getElementById("d2-canvas").scrollIntoView({ block: "center" }));
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate(([mx, my]) => {
    const m = window.__genesi.D2._m, c = document.getElementById("d2-canvas");
    return { x: (m.startX + mx * m.scale) / c.width, y: (m.faceY + my * m.scale) / c.height };
  }, [mx, my]);
  return { x: box.x + rel.x * box.width, y: box.y + rel.y * box.height, dentro: rel.x > 0.06 && rel.x < 0.94 && rel.y > 0.04 && rel.y < 0.96 };
}
async function clic(mx, my) {
  const p = await punto(mx, my);
  await pg.mouse.move(p.x, p.y); await pg.mouse.down(); await pg.mouse.up(); await pg.waitForTimeout(150);
  return p.dentro;
}
const ultimoPunto = () => pg.evaluate(() => { const t = window.__genesi.D2.tratti.slice(-1)[0]; return t ? t.pts[t.pts.length - 1] : null; });
const toastTx = () => pg.evaluate(() => document.getElementById("toast").textContent);
const passoVisibile = () => pg.evaluate(() => { const f = document.getElementById("dlSnapPassoF"); return !!f && getComputedStyle(f).display !== "none"; });

if (!pronta) nonMisurati.push("il Progetto 2D non si è aperto con la tela e il bottone «Griglia»");
else {
  dice((await pg.evaluate(() => window.__genesi.D2.snap)) === false && !(await passoVisibile()),
    "la griglia parte spenta e la tendina del passo non si vede");
  await pg.click("#dlSnap"); await pg.waitForTimeout(200);
  const t0 = await toastTx();
  dice((await pg.evaluate(() => window.__genesi.D2.snap)) === true && (await passoVisibile()) && /Griglia attiva — passo 0,25 m/.test(t0),
    "accesa, la tendina del passo compare e il messaggio dice «passo 0,25 m»", t0);

  await pg.selectOption("#dlSnapPasso", "1"); await pg.waitForTimeout(150);
  await pg.click("#dtTratto"); await pg.waitForTimeout(200);
  const d1 = await clic(10.3, 5.4), p1 = await ultimoPunto();
  const d2 = await clic(20.6, 8.3), p2 = await ultimoPunto();
  if (!d1 || !d2) nonMisurati.push("i punti 10,3;5,4 e 20,6;8,3 non cadono dentro la tela a questa larghezza");
  else dice(p1 && p2 && p1.x === 10 && p1.y === 5 && p2.x === 21 && p2.y === 8,
    "⛔ passo 1,00 m: i due punti del tratto cadono sui metri interi (10;5 e 21;8)", JSON.stringify([p1, p2]));

  await pg.selectOption("#dlSnapPasso", "0.5"); await pg.waitForTimeout(150);
  const d3 = await clic(12.2, 6.8), p3 = await ultimoPunto();
  if (!d3) nonMisurati.push("il punto 12,2;6,8 non cade dentro la tela");
  else dice(p3 && p3.x === 12 && p3.y === 7, "⛔ passo 0,50 m: il punto cade sul mezzo metro (12;7), non sul passo di prima", JSON.stringify(p3));
  await pg.click("#dtTrattoFine"); await pg.waitForTimeout(150);

  /* un foro a mano: dietro l'ultima fila, lontano dai fori che ci sono (se no il tocco seleziona un foro) */
  await pg.click("#dtFori"); await pg.waitForTimeout(150);
  const dietro = await pg.evaluate(() => Math.max(...window.__genesi.D2.holes.map((h) => +h.my || 0)));
  const fy = Math.round(dietro) + 2.2, fx = 6.3;
  const prima = await pg.evaluate(() => window.__genesi.D2.holes.length);
  const d4 = await clic(fx, fy);
  const nuovo = await pg.evaluate((n) => { const h = window.__genesi.D2.holes; return h.length > n ? h[h.length - 1] : null; }, prima);
  if (!d4) nonMisurati.push(`il punto del foro nuovo (${fx};${fy}) non cade dentro la tela`);
  else dice(nuovo && nuovo.mx === 6.5 && nuovo.my === Math.round(fy * 2) / 2,
    `⛔ un foro messo a mano con «Fori» cade sul passo scelto (${fx};${fy} → 6,5;${Math.round(fy * 2) / 2})`, JSON.stringify(nuovo));

  await pg.click("#dlSnap"); await pg.waitForTimeout(150);
  await pg.click("#dtTratto"); await pg.waitForTimeout(150);
  const d5 = await clic(13.37, 4.21), p5 = await ultimoPunto();
  if (!d5) nonMisurati.push("il punto 13,37;4,21 non cade dentro la tela");
  else dice(p5 && Math.abs(p5.x - 13.37) < 0.1 && Math.abs(p5.y - 4.21) < 0.1 && !(p5.x === 13.5 && p5.y === 4),
    "spenta la griglia, il punto resta dove si tocca (13,37;4,21 a meno della conversione)", JSON.stringify(p5));
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));

const ATTESE = 7;
await b.close(); srv.close();
for (const n of nonMisurati) console.log(`  NON MISURATO  ${n}`);
console.log(`\nRisultato griglia del Progetto 2D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo)`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ok + ko === ATTESE && ko === 3;
  console.log(buona ? "✔ CONTROPROVA OK: con la tendina del passo staccata il banco cade dove deve" : `✗ CONTROPROVA FALLITA: attesi 3 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (buona ? 0 : 3));
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
