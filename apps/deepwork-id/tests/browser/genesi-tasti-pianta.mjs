/* I TASTI DELLA PIANTA PREMONO I BOTTONI CHE CI SONO GIÀ (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-tasti-pianta.mjs [--porta=9514]
     node genesi-tasti-pianta.mjs --controprova               (i tasti spenti: DEVE fallire)
     node genesi-tasti-pianta.mjs --controprova --difetto=3,4 (le due guardie tolte: DEVE fallire)

   PERCHÉ ESISTE. Misurato il 18/12 sul Progetto 2D: scelto un foro, Canc, Backspace e Invio non facevano niente; a metà
   di un tratto, Esc e Invio nemmeno — l'unica strada era il bottone. Ora ogni tasto preme il bottone che fa la stessa
   cosa («✕ Elimina» nella scheda del foro, «✕ Elimina selezionati», «✓ Fine tratto»): blocco degli strati, annulla e
   messaggio restano quelli del bottone. E «✕ Elimina» adesso dice che cosa ha tolto («Foro N eliminato»), come già
   faceva «Elimina selezionati»: col tasto il foro spariva senza una parola.

   CHE COSA PROVA (430 px, la tela di `genesi-d2-undo.mjs`):
     · Canc sul foro scelto lo toglie, lo dice, e Ctrl+Z lo rimette;
     · Backspace senza nessun foro scelto non fa niente;
     · Canc con due fori scelti (Maiusc+clic) li toglie tutti e due e lo dice;
     · con i fori bloccati Canc non toglie niente e lo dice;
     · a metà di un tratto Esc lo chiude coi suoi punti, e Invio pure;
     · Invio col fuoco su un bottone è del bottone: il tratto resta aperto;
     · Canc col fuoco in un campo è del campo; Canc con una finestra aperta sopra non tocca la pianta;
     · i tre bottoni dicono il tasto che li preme, nel suggerimento e in `aria-keyshortcuts`;
     · nessun errore di pagina.
   Le frecce NON spostano il foro, ed è una scelta: sarebbe un comportamento nuovo, non un bottone che c'è già. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9514;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE, in due gruppi che non si coprono a vicenda:
   1-2 (il gruppo di tutti): i tasti che non premono niente — Canc e Fine tratto;
   3-4 (`--difetto=3,4`): le due guardie — la finestra sopra e Invio sul bottone. Insieme ai primi due sarebbero
   invisibili, perché un tasto che non preme niente non può premere nel momento sbagliato. In quest'ordine: la terza
   cerca anche la riga che la quarta toglie, quindi va applicata prima. */
const TUTTI = [
  ["premi(D2.selMulti.length ? 'dtEliminaSel' : 'diDel');", "void 0;"],
  ["&& D2.tool==='tratto') premi('dtTrattoFine');", "&& D2.tool==='tratto') void 0;"],
  ["(t&&t.isContentEditable)) return;\n  if(_finestraSopraLaScena()) return;\n  if(e.key==='Enter' && t && t.closest", "(t&&t.isContentEditable)) return;\n  if(e.key==='Enter' && t && t.closest"],
  ["  if(e.key==='Enter' && t && t.closest && t.closest('button,a[href],[role=\"button\"],summary')) return;\n  const premi=", "  const premi="],
];
const SOLO = ((process.argv.find((a) => a.startsWith("--difetto=")) || "").split("=")[1] || "").split(",").map(Number).filter(Boolean);
const DIFETTI = SOLO.length ? SOLO.map((k) => TUTTI[k - 1]) : TUTTI.slice(0, 2);

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/genesi.html")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa una porta occupata misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-tasti-pianta-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tasti-pianta-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

console.log(`\n════════ Genesi: i tasti della pianta premono i bottoni che ci sono già${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]');
await pg.waitForTimeout(800);
/* ogni messaggio mostrato, non solo l'ultimo: la scena può mandarne un altro subito dopo */
await pg.evaluate(() => { const t = document.getElementById("toast"); window.__toast = []; if (!t) return;
  new MutationObserver(() => window.__toast.push(t.textContent || "")).observe(t, { childList: true, characterData: true, subtree: true }); });
const toasts = () => pg.evaluate(() => { const v = window.__toast.slice(); window.__toast.length = 0; return v.join(" | "); });

/* il punto della tela in coordinate di schermo vere: il mouse va dove andrebbe quello di una persona */
async function punto(mx, my) {
  await pg.evaluate(() => document.getElementById("d2-canvas").scrollIntoView({ block: "center" }));
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate(([mx, my]) => { const D2 = window.__genesi.D2, m = D2._m, c = document.getElementById("d2-canvas");
    return { x: (m.startX + mx * m.scale) / c.width, y: (m.faceY + my * m.scale) / c.height }; }, [mx, my]);
  return { x: box.x + rel.x * box.width, y: box.y + rel.y * box.height };
}
async function clic(mx, my, maiusc) {
  const p = await punto(mx, my);
  if (maiusc) await pg.keyboard.down("Shift");
  await pg.mouse.move(p.x, p.y); await pg.mouse.down(); await pg.mouse.up();
  if (maiusc) await pg.keyboard.up("Shift");
  await pg.waitForTimeout(200);
}
const st = () => pg.evaluate(() => { const D = window.__genesi.D2; return { fori: D.holes.length, sel: D.sel, multi: D.selMulti.length, tool: D.tool,
  ultimo: D.tratti.length ? { punti: D.tratti[D.tratti.length - 1].pts.length, aperto: D.tratti[D.tratti.length - 1].aperto } : null }; });
const tasto = async (k) => { await pg.keyboard.press(k); await pg.waitForTimeout(250); };
/* il fuoco fuori da ogni comando: dove sta quando si è appena toccata la tela */
const fuocoAlCorpo = () => pg.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });

/* 1 · Canc sul foro scelto */
{
  await clic(0, 3); await fuocoAlCorpo(); await toasts();
  const s0 = await st();
  if (s0.sel !== 0) nonMisurati.push(`Canc: il primo foro non risulta scelto (sel ${s0.sel})`);
  else {
    await tasto("Delete");
    const s1 = await st(), t1 = await toasts();
    await tasto("Control+z");
    const s2 = await st();
    dice(s1.fori === s0.fori - 1 && /Foro 1 eliminato/.test(t1) && s2.fori === s0.fori,
      `⛔ Canc sul foro scelto lo toglie e lo dice («${t1}»), e Ctrl+Z lo rimette (${s0.fori} → ${s1.fori} → ${s2.fori})`, JSON.stringify({ s0, s1, s2, t1 }));
  }
}
/* 2 · Backspace senza nessun foro scelto */
{
  await pg.evaluate(() => { const D = window.__genesi.D2; D.sel = -1; D.selMulti = []; });
  const s0 = await st(); await tasto("Backspace"); const s1 = await st();
  dice(s1.fori === s0.fori, `Backspace senza nessun foro scelto non toglie niente (${s0.fori} → ${s1.fori})`, JSON.stringify(s1));
}
/* 3 · Canc con due fori scelti */
{
  await clic(0, 3); await clic(3.5, 3, true); await clic(7, 3, true); await fuocoAlCorpo(); await toasts();
  const s0 = await st();
  if (s0.multi < 2) nonMisurati.push(`Canc su più fori: la selezione multipla non si è fatta (${s0.multi} scelti)`);
  else {
    await tasto("Delete");
    const s1 = await st(), t1 = await toasts();
    dice(s1.fori === s0.fori - s0.multi && new RegExp(`${s0.multi} fori eliminati`).test(t1),
      `⛔ Canc con ${s0.multi} fori scelti li toglie tutti e lo dice («${t1}»)`, JSON.stringify({ s0, s1, t1 }));
    await tasto("Control+z");
  }
}
/* 4 · fori bloccati */
{
  await clic(0, 3); await fuocoAlCorpo();
  await pg.click('.ds-lucchetto[data-strato="fori"]', { timeout: 3000 }).catch(() => {});
  await fuocoAlCorpo(); await toasts();
  const bloccato = await pg.evaluate(() => window.__genesi.D2.strati.fori.bloccato);
  const s0 = await st();
  if (!bloccato || s0.sel < 0) nonMisurati.push(`fori bloccati: il lucchetto non ha bloccato, o nessun foro è scelto (bloccato ${bloccato}, sel ${s0.sel})`);
  else {
    await tasto("Delete");
    const s1 = await st(), t1 = await toasts();
    dice(s1.fori === s0.fori && /bloccati/.test(t1), `⛔ con i fori bloccati Canc non toglie niente e lo dice («${t1}»)`, JSON.stringify({ s0, s1, t1 }));
  }
  await pg.click('.ds-lucchetto[data-strato="fori"]', { timeout: 3000 }).catch(() => {});
}
/* 5 · Esc e Invio a metà di un tratto */
await pg.click("#dtTratto", { timeout: 3000 }).catch(() => {});
await pg.waitForTimeout(200);
for (const [k, nome] of [["Escape", "Esc"], ["Enter", "Invio"]]) {
  await clic(10, 5); await clic(20, 8); await fuocoAlCorpo(); await toasts();
  const s0 = await st();
  if (!s0.ultimo || !s0.ultimo.aperto) { nonMisurati.push(`${nome}: il tratto a metà non c'è (${JSON.stringify(s0.ultimo)})`); continue; }
  await tasto(k);
  const s1 = await st(), t1 = await toasts();
  dice(s1.ultimo && !s1.ultimo.aperto && s1.ultimo.punti === s0.ultimo.punti && /Tratto chiuso/.test(t1),
    `⛔ a metà di un tratto ${nome} lo chiude coi suoi ${s0.ultimo.punti} punti e lo dice («${t1}»)`, JSON.stringify({ s0, s1, t1 }));
}
/* 6 · Invio col fuoco su un bottone */
{
  await clic(10, 5); await clic(20, 8);
  await pg.focus("#dvPiu").catch(() => {});
  const fuoco = await pg.evaluate(() => document.activeElement && document.activeElement.id);
  const s0 = await st();
  if (fuoco !== "dvPiu" || !s0.ultimo || !s0.ultimo.aperto) nonMisurati.push(`Invio sul bottone: il fuoco non è sul bottone dello zoom o il tratto non è a metà (fuoco ${fuoco})`);
  else {
    await tasto("Enter");
    const s1 = await st();
    dice(s1.ultimo && s1.ultimo.aperto, "Invio col fuoco su un bottone è del bottone: il tratto a metà resta aperto", JSON.stringify(s1.ultimo));
  }
  await fuocoAlCorpo(); await tasto("Escape");
}
/* 7 · i bottoni dicono il loro tasto (nel suggerimento e in `aria-keyshortcuts`): se no la scorciatoia non la scopre
   nessuno. Il bottone di un foro solo si disegna con la scheda, quindi si sceglie un foro prima di leggerlo. Sta prima
   dei casi che possono togliere fori (in controprova il Canc con la finestra sopra toglie proprio il primo). */
{
  await pg.click("#dtFori", { timeout: 3000 }).catch(() => {});
  await pg.waitForTimeout(200);
  await clic(0, 3);
  const k = await pg.evaluate(() => Object.fromEntries(["diDel", "dtEliminaSel", "dtTrattoFine"].map((id) => {
    const b = document.getElementById(id); return [id, b ? [b.getAttribute("aria-keyshortcuts") || "", b.title || ""] : null]; })));
  const dice2 = (id, tasti, parola) => k[id] && tasti.every((t) => k[id][0].split(" ").includes(t)) && k[id][1].includes(parola);
  dice(dice2("diDel", ["Delete", "Backspace"], "(Canc)") && dice2("dtEliminaSel", ["Delete", "Backspace"], "(Canc)") && dice2("dtTrattoFine", ["Enter", "Escape"], "(Invio o Esc)"),
    "i tre bottoni dicono il tasto che li preme (suggerimento e aria-keyshortcuts)", JSON.stringify(k));
}
/* 8 · Canc in un campo, e con una finestra aperta */
await pg.click("#dtFori", { timeout: 3000 }).catch(() => {});
await pg.waitForTimeout(200);
{
  await clic(0, 3);
  const s0 = await st();
  await pg.focus("#diX").catch(() => {});
  const inCampo = await pg.evaluate(() => document.activeElement && document.activeElement.id === "diX");
  if (s0.sel < 0 || !inCampo) nonMisurati.push(`Canc nel campo: nessun foro scelto o il fuoco non è nel campo x (sel ${s0.sel})`);
  else {
    await pg.evaluate(() => { const i = document.getElementById("diX"); i.setSelectionRange(i.value.length, i.value.length); });
    await tasto("Backspace");
    const s1 = await st();
    dice(s1.fori === s0.fori, `Backspace col fuoco nel campo x cancella una cifra, non il foro (${s0.fori} → ${s1.fori})`, JSON.stringify(s1));
    await tasto("Escape");
  }
}
{
  await clic(0, 3); await fuocoAlCorpo();
  const s0 = await st();
  await pg.click("#cmpShow", { timeout: 3000 }).catch(() => {});
  await pg.waitForTimeout(400);
  const aperta = await pg.evaluate(() => getComputedStyle(document.getElementById("cmpModal")).display !== "none");
  if (s0.sel < 0 || !aperta) nonMisurati.push(`Canc con la finestra sopra: nessun foro scelto o la finestra non si è aperta (sel ${s0.sel})`);
  else {
    await pg.click("#cmpModal .gmodal-title", { timeout: 3000 }).catch(() => {});
    await tasto("Delete");
    const s1 = await st();
    dice(s1.fori === s0.fori, `⛔ Canc con il confronto A/B aperto sopra non toglie il foro scelto dietro (${s0.fori} → ${s1.fori})`, JSON.stringify(s1));
    await pg.click("#cmpClose", { timeout: 3000 }).catch(() => {});
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 11;
console.log(`\nRisultato tasti della pianta di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* gruppo di tutti (1-2): cadono Canc sul foro scelto, Canc su più fori, Canc coi fori bloccati (non dice
     «bloccati»: il bottone non viene premuto), Esc e Invio sul tratto. Col 3-4: Invio sul bottone e la finestra sopra. */
  const attesi = SOLO.length ? 2 : 5;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: coi difetti rimessi cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
