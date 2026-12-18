/* CTRL+Z CON UNA FINESTRA APERTA NON TOCCA IL PROGETTO DIETRO (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-tasti-sotto-finestra.mjs [--porta=9512]
     node genesi-tasti-sotto-finestra.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Le cinque finestre del Progetto 2D (confronto A/B, consuntivo, Signature-hole, legge di sito,
   volata per Sentinella) si aprono sopra la tela, e la «Misura dalla foto» sopra la scena 3D. I tasti di Ctrl+Z e
   Ctrl+Y dell'editor 2D e della modellazione del fronte ascoltavano sulla pagina intera e guardavano solo se il
   fuoco stava in un campo: con una finestra aperta, Ctrl+Z annullava l'ultima modifica della pianta (o del fronte)
   che la finestra COPRE. Misurato il 18/12 su tutte e sei: un foro aggiunto spariva, e nessuno lo vedeva. Nella
   misura dalla foto peggio, perché lì Ctrl+Z toglie l'ultimo blocco tracciato: un tasto faceva due cose.
   I tasti della scena 3D tacevano già con una finestra sopra (09/12): erano gli altri due ascolti a non saperlo.

   CHE COSA PROVA (430 px per la tela del 2D, 1200 per la scena 3D: i tasti ascoltano uguale a ogni larghezza):
     · per ognuna delle cinque finestre del Progetto 2D e per la finestra di domanda del core: aggiunto un foro e
       aperta la finestra, Ctrl+Z dentro la finestra lascia il foro; chiusa la finestra, Ctrl+Z lo toglie
       (cioè la guardia non ha spento l'annulla: tace solo finché la finestra c'è);
     · nella scena 3D, in modellazione: trascinata la cresta e aperta la «Misura dalla foto», Ctrl+Z lascia la
       cresta com'era; chiusa la finestra, Ctrl+Z la rimette;
     · nessun errore di pagina.
   Che Ctrl+Z DENTRO la misura dalla foto tolga il blocco tracciato lo prova già `genesi-foto-tocco.mjs`.

   Ogni caso dichiara la sua precondizione (il foro aggiunto, la finestra aperta, la cresta spostata): se non
   arriva, il caso è NON MISURATO e il banco esce 2 — un soggetto non misurato non è un soggetto a posto. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9512;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: le due guardie tolte. Ognuna cerca anche la fine del commento che la precede, perché la
   riga della guardia da sola compare identica anche nei tasti della scena 3D. */
const DIFETTI = [
  ["toglie l'ultimo blocco tracciato: un tasto faceva due cose. Come i tasti della scena 3D, che tacciono già. */\n  if(_finestraSopraLaScena()) return;",
   "toglie l'ultimo blocco tracciato: un tasto faceva due cose. Come i tasti della scena 3D, che tacciono già. */"],
  ["(vedi l'editor 2D qui sotto) */\n  if(_finestraSopraLaScena()) return;",
   "(vedi l'editor 2D qui sotto) */"],
];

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
const SEGNO = join(R, "__genesi-tasti-sotto-finestra-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tasti-sotto-finestra-${process.pid}`)).text();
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

/* 430 px per il Progetto 2D (la tela è quella di `genesi-d2-undo.mjs`, dove il clic sul vuoto aggiunge un foro), poi
   1200 px per la scena 3D (quella di `genesi-modella-fronte-3d.mjs`): i tasti sono gli stessi a ogni larghezza */
const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
await pg.waitForTimeout(300);

console.log(`\n════════ Genesi: Ctrl+Z con una finestra aperta non tocca il progetto dietro${CONTROPROVA ? " · controprova" : ""} ════════`);

const nFori = () => pg.evaluate(() => window.__genesi.D2.holes.length);
/* un foro nuovo, cliccando sul vuoto della tela (lontano dalla fila della dimostrazione, tutta a my=3) */
async function aggiungiForo() {
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate(() => { const D2 = window.__genesi.D2, m = D2._m, c = document.getElementById("d2-canvas");
    return { x: (m.startX + 10 * m.scale) / c.width, y: (m.faceY + 8 * m.scale) / c.height }; });
  await pg.locator("#d2-canvas").click({ position: { x: rel.x * box.width, y: rel.y * box.height }, timeout: 3000 }).catch(() => {});
  await pg.waitForTimeout(200);
}
const aperta = (id) => pg.evaluate((x) => { const m = document.getElementById(x); return !!m && getComputedStyle(m).display !== "none"; }, id);
/* il tocco dentro la finestra si dà sul suo titolo: un punto che non è un comando, come chi ci clicca per leggere */
const tasto = async (k) => { await pg.keyboard.press(k); await pg.waitForTimeout(250); };

await pg.click('#bottomnav button[data-scr="design"]');
await pg.waitForTimeout(800);

for (const [apri, modale, chiudi, nome] of [
  ["cmpShow", "cmpModal", "cmpClose", "confronto A/B"],
  ["riconOpen", "riconModal", "riconClose", "consuntivo"],
  ["sigOpen", "sigModal", "sigClose", "Signature-hole"],
  ["sitoOpen", "sitoModal", "sitoClose", "legge di sito"],
  ["sentOpen", "sentModal", "sentClose", "volata per Sentinella"],
]) {
  const n0 = await nFori();
  await aggiungiForo();
  const n1 = await nFori();
  if (n1 !== n0 + 1) { nonMisurati.push(`${nome}: il foro da annullare non si è aggiunto (${n0} → ${n1})`); continue; }
  await pg.click(`#${apri}`, { timeout: 3000 }).catch(() => {});
  await pg.waitForTimeout(400);
  if (!(await aperta(modale))) { nonMisurati.push(`${nome}: la finestra non si è aperta premendo #${apri}`); continue; }
  await pg.click(`#${modale} .gmodal-title`, { timeout: 3000 }).catch(() => {});
  await tasto("Control+z");
  const n2 = await nFori();
  dice(n2 === n1, `⛔ ${nome}: Ctrl+Z dentro la finestra non toglie il foro aggiunto sulla tela dietro (${n1} → ${n2})`, n2);
  await pg.click(`#${chiudi}`, { timeout: 3000 }).catch(() => {});
  await pg.waitForTimeout(300);
  if (await aperta(modale)) { nonMisurati.push(`${nome}: la finestra non si è chiusa premendo #${chiudi}`); continue; }
  await tasto("Control+z");
  const n3 = await nFori();
  dice(n3 === n0, `${nome}: chiusa la finestra, Ctrl+Z torna ad annullare il progetto (${n1} → ${n3})`, n3);
}

/* la finestra di domanda del core, sopra la tela (la stessa che chiede «Caricare un'altra foto?») */
{
  const n0 = await nFori();
  await aggiungiForo();
  const n1 = await nFori();
  if (n1 !== n0 + 1) nonMisurati.push(`domanda del core: il foro da annullare non si è aggiunto (${n0} → ${n1})`);
  else {
    await pg.evaluate(() => { window.chiedi("Prova", "<p>Una domanda qualunque sopra la tela.</p>"); });
    await pg.waitForTimeout(300);
    const su = await pg.evaluate(() => document.getElementById("modal").classList.contains("show"));
    if (!su) nonMisurati.push("domanda del core: la finestra non si è aperta");
    else {
      await pg.click("#modal-title", { timeout: 3000 }).catch(() => {});
      await tasto("Control+z");
      const n2 = await nFori();
      dice(n2 === n1, `⛔ domanda del core: Ctrl+Z con la finestra aperta non toglie il foro dietro (${n1} → ${n2})`, n2);
      await pg.evaluate(() => window.chiudiModale());
      await pg.waitForTimeout(300);
      await tasto("Control+z");
      const n3 = await nFori();
      dice(n3 === n0, `domanda del core: chiusa la finestra, Ctrl+Z toglie il foro (${n1} → ${n3})`, n3);
    }
  }
}

/* la modellazione del fronte nella scena 3D, con la «Misura dalla foto» aperta sopra */
{
  await pg.setViewportSize({ width: 1200, height: 800 });
  await pg.click('#bottomnav button[data-scr="sim"]');
  await pg.waitForTimeout(1500);
  await pg.click("#btnModella", { timeout: 3000 }).catch(() => {});
  await pg.waitForTimeout(300);
  const st = () => pg.evaluate(() => ({ n: window.__genesi.mdlUndoLen, prof: JSON.stringify(window.__genesi.P.profilo) }));
  const p0 = await pg.evaluate(() => window.__genesi.modella && window.__genesi.mdlHandleScreenPos(4, "cresta"));
  if (p0) { await pg.mouse.move(p0.x, p0.y); await pg.mouse.down(); await pg.mouse.move(p0.x, p0.y + 15, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(200); }
  const s1 = await st();
  if (!p0 || s1.n !== 1) nonMisurati.push(`modellazione: la cresta non si è spostata (voci da annullare: ${s1.n})`);
  else {
    await pg.evaluate(() => { const o = document.getElementById("fotoOpen"); if (o) { o.scrollIntoView(); o.click(); } });
    await pg.waitForTimeout(400);
    if (!(await aperta("fotoModal"))) nonMisurati.push("modellazione: la «Misura dalla foto» non si è aperta");
    else {
      await pg.click("#fotoModal .gmodal-title", { timeout: 3000 }).catch(() => {});
      await tasto("Control+z");
      const s2 = await st();
      dice(s2.n === 1 && s2.prof === s1.prof, `⛔ modellazione: Ctrl+Z dentro la «Misura dalla foto» non rimette la cresta dietro (voci ${s1.n} → ${s2.n})`, s2.n);
      await pg.click("#fotoClose", { timeout: 3000 }).catch(() => {});
      await pg.waitForTimeout(300);
      await tasto("Control+z");
      const s3 = await st();
      dice(s3.n === 0 && s3.prof !== s1.prof, `modellazione: chiusa la finestra, Ctrl+Z rimette la cresta (voci ${s1.n} → ${s3.n})`, s3.n);
    }
  }
}

dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 15;
console.log(`\nRisultato tasti sotto le finestre di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* tolte le guardie cadono le sette righe «dentro la finestra» (cinque finestre del 2D, la domanda del core, la
     modellazione); restano verdi — ed è giusto — le sette «chiusa la finestra» e gli errori di pagina */
  const attesi = 7;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: coi difetti rimessi cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
