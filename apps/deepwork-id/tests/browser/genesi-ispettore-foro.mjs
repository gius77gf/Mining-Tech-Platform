/* I DUE BOTTONI DELL'ISPETTORE DEL FORO CHE NESSUN BANCO PREMEVA (30/11).
   ─────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-ispettore-foro.mjs [--porta=8771]
     node genesi-ispettore-foro.mjs --controprova   (rimette i difetti: DEVE fallire)

   PERCHÉ ESISTE. Censiti il 30/11 i bottoni con un id nella pagina di Genesi (89) contro i banchi `genesi-*.mjs`:
   sedici non vi comparivano. Due di quelli CAMBIANO il progetto, e quindi possono romperlo in silenzio:
     · «↺ calcolato» (`diRitAuto`): un foro col ritardo messo a mano torna a quello dello schema;
     · «allinea» (`diAllinea`): la spalla di un foro diventa quella del foro scelto PRIMA (`D2.selPrev`), e la sua
       posizione lungo la fila non cambia.
   Si preme come una persona: clic sui fori veri della tela, numeri scritti nei campi della scheda (evento `change`,
   quello a cui la pagina risponde), Ctrl+Z per l'annulla.
   ⚠️ Nella pianta d'esempio i dodici fori stanno alla STESSA spalla: allineare non cambierebbe niente, e la prova
   passerebbe per la ragione sbagliata. Quindi prima si sposta un foro, e si controlla che lo spostamento ci sia. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8771;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
/* [file, cerca, sostituisci]: i due bottoni che non fanno più il loro lavoro (la pagina si apre, il toast arriva) */
const DIFETTI = [
  [PAGINA, `if(ra) ra.onclick=()=>{ if(foriBloccati()) return; d2PushUndo(); h.tMano=null;`, `if(ra) ra.onclick=()=>{ if(foriBloccati()) return; d2PushUndo();`],
  [PAGINA, `    d2PushUndo(); h.my=rif.my; computeSeq2D();`, `    d2PushUndo(); computeSeq2D();`],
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
    for (const [, a, b] of perQui) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID. */
const SEGNO = join(R, "__genesi-ispettore-foro-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ispettore-foro-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => {
  prove++;
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

async function apriDesign() {
  const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
  pg.__err = []; pg.on("pageerror", (e) => pg.__err.push(e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const scadenza = Date.now() + 25000;
  while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
  await pg.waitForTimeout(300);
  await pg.click('#bottomnav button[data-scr="design"]');
  await pg.waitForTimeout(600);
  /* ⛔ IL CANVAS NASCE FUORI DAL VIEWPORT (misurato: y≈1381 su una pagina
     alta 900px). `.click()` su un locator scorre da solo l'elemento in
     vista prima di agire — è per questo che G48 non se n'era accorto,
     avendo appena cliccato "#dtTratto" proprio accanto al canvas. Qui
     nessun click precedente porta lì vicino (lo strumento Fori è già
     attivo di default), quindi lo scorrimento va chiesto esplicitamente
     prima di usare il mouse "vero" — che, a differenza del locator, non
     scorre niente da solo. */
  await pg.locator("#d2-canvas").scrollIntoViewIfNeeded();
  await pg.waitForTimeout(150);
  return pg; // tool "fori" è quello di default
}
/* Stessa difesa già scritta per G48: il mouse vero, coordinate di viewport
   assolute, mai una posizione relativa al locator (che rifiuta di agire
   se `#d2-scheda` intercetta il punto). */
async function puntoVero(pg, mx, my) {
  const box = await pg.locator("#d2-canvas").boundingBox();
  const rel = await pg.evaluate(([mx, my]) => {
    const D2 = window.__genesi.D2, m = D2._m, c = document.getElementById("d2-canvas");
    return { x: (m.startX + mx * m.scale) / c.width, y: (m.faceY + my * m.scale) / c.height };
  }, [mx, my]);
  return { x: box.x + rel.x * box.width, y: box.y + rel.y * box.height };
}
async function clicSu(pg, mx, my, { shift = false } = {}) {
  const p = await puntoVero(pg, mx, my);
  if (shift) await pg.keyboard.down("Shift");
  await pg.mouse.move(p.x, p.y);
  await pg.mouse.down(); await pg.mouse.up();
  if (shift) await pg.keyboard.up("Shift");
  await pg.waitForTimeout(150);
}
async function foro(pg, i) {
  // il foro VERO, letto da D2.holes[i] — mai un punto assunto: la scheda
  // nasce con una maglia già disegnata, cliccare "a vuoto" vicino a un
  // foro esistente lo selezionerebbe invece di crearne uno nuovo.
  return pg.evaluate((i) => { const h = window.__genesi.D2.holes[i]; return { id: h.id, mx: h.mx, my: h.my }; }, i);
}

const scrivi = (pg, id, v) => pg.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event("change", { bubbles: true })); }, [id, v]);
const toastUltimo = (pg) => pg.evaluate(() => { const t = [...document.querySelectorAll(".toast")].pop(); return t ? t.textContent : ""; });
const fori = (pg) => pg.evaluate(() => window.__genesi.D2.holes.map((h) => ({ id: h.id, mx: h.mx, my: h.my, tMano: h.tMano ?? null, tDet: h.tDet, tCalc: h.tCalc })));

console.log(`\n════════ Genesi: i bottoni dell'ispettore del foro («↺ calcolato», «allinea»)${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await apriDesign();
const f0 = await fori(pg);
dice(f0.length >= 6, `la pianta d'esempio ha i suoi fori (${f0.length})`, f0.length);

/* --- ALLINEA: il foro A si sposta a 4,2 m di spalla; poi si sceglie B, e B prende la spalla di A --- */
await clicSu(pg, f0[0].mx, f0[0].my);
await scrivi(pg, "diY", "4,2");
const f1 = await fori(pg);
dice(f1[0].my === 4.2 && f1[3].my === f0[3].my, `il foro A è stato spostato davvero a 4,2 m e B no (letto A ${f1[0].my}, B ${f1[3].my}): se no «allinea» non avrebbe niente da fare`, JSON.stringify([f1[0], f1[3]]));
await clicSu(pg, f1[3].mx, f1[3].my);
const visibile = await pg.evaluate(() => { const b = document.getElementById("diAllinea"); return !!b && b.offsetParent !== null; });
dice(visibile, "scelto B dopo A, l'ispettore mostra il bottone «allinea»");
if (visibile) { await pg.locator("#diAllinea").scrollIntoViewIfNeeded(); await pg.click("#diAllinea"); await pg.waitForTimeout(200); }
const f2 = await fori(pg);
dice(f2[3].my === 4.2 && f2[3].mx === f1[3].mx,
  `⛔ «allinea» porta la spalla di B a quella di A e non tocca la sua posizione lungo la fila (letto B ${f2[3].my} m a ${f2[3].mx} m, prima ${f1[3].my} m a ${f1[3].mx} m)`, JSON.stringify(f2[3]));
dice(/Spalla allineata al foro/.test(await toastUltimo(pg)), `e lo dice (letto «${await toastUltimo(pg)}»)`);
await pg.keyboard.press("Control+z"); await pg.waitForTimeout(200);
const f3 = await fori(pg);
dice(f3[3].my === f1[3].my, `Ctrl+Z rimette B dov'era (letto ${f3[3].my}, atteso ${f1[3].my})`, JSON.stringify(f3[3]));

/* --- ↺ CALCOLATO: il foro C prende un ritardo a mano, poi torna a quello dello schema --- */
await clicSu(pg, f3[5].mx, f3[5].my);
await scrivi(pg, "diRit", "500");
const f4 = await fori(pg);
dice(f4[5].tMano === 500 && f4[5].tDet === 500, `il foro C ha davvero il ritardo a mano: ${f4[5].tMano} ms (se no «↺ calcolato» non avrebbe niente da fare)`, JSON.stringify(f4[5]));
const vis2 = await pg.evaluate(() => { const b = document.getElementById("diRitAuto"); return !!b && b.offsetParent !== null; });
dice(vis2, "col ritardo a mano l'ispettore mostra «↺ calcolato»");
if (vis2) { await pg.locator("#diRitAuto").scrollIntoViewIfNeeded(); await pg.click("#diRitAuto"); await pg.waitForTimeout(200); }
const f5 = await fori(pg);
dice(f5[5].tMano === null && f5[5].tDet === f3[5].tDet,
  `⛔ «↺ calcolato» toglie il ritardo a mano e il foro torna al tempo dello schema (letto a mano ${f5[5].tMano}, tempo ${f5[5].tDet} ms, prima ${f3[5].tDet} ms)`, JSON.stringify(f5[5]));
dice(/ritardo calcolato dallo schema/.test(await toastUltimo(pg)), `e lo dice (letto «${await toastUltimo(pg)}»)`);
dice(pg.__err.length === 0, "nessun errore di pagina", pg.__err.slice(0, 2));

if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `le iniezioni hanno trovato il loro pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);
console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close(); srv.close();
/* in controprova il verdetto si gira: riuscita = iniezioni trovate E qualcosa è caduto (uscita 0) */
if (CONTROPROVA) { const buona = colpiti.size === DIFETTI.length && ko > 0;
  console.log(buona ? `✔ CONTROPROVA OK: coi bottoni rotti il banco cade (${ko} prove)` : "✗ CONTROPROVA FALLITA: il banco non distingue");
  process.exitCode = buona ? 0 : 3; }
else process.exitCode = ko > 0 ? 1 : 0;
