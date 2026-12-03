/* LA FINESTRA «APPROFONDIMENTO» (esplosivo, innesco) CHE NESSUN BANCO APRIVA (30/11).
   ─────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-approfondimento.mjs [--porta=8773]
     node genesi-approfondimento.mjs --controprova   (rimette i difetti: DEVE fallire)

   PERCHÉ ESISTE. Quattro bottoni la aprono — «⛏ materiali» e le due ⓘ nei Parametri volata del 2D, la ⓘ accanto
   all'esplosivo nel pannello del 3D — e nessun banco `genesi-*.mjs` ne premeva uno. Aprendola sul telefono il 30/11 si
   è misurato un difetto vero: la finestra stava a `z-index:60` e la barra in basso a 70, quindi la barra restava
   accesa SOPRA il velo e toccabile; «3D» cambiava schermata dietro la finestra, che restava aperta sopra lo sparo.
   La domanda non è «la finestra c'è nel DOM» (c'era): è CHI STA SOPRA nel punto della barra (`elementFromPoint`),
   e che cosa succede toccandolo — col tocco vero, a 360×640. Poi: la finestra dice la cosa scelta nella tendina
   (esplosivo o innesco, non l'altro), si chiude con ✕ e toccando il velo. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8773;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
/* [file, cerca, sostituisci]: la finestra torna SOTTO la barra (il difetto del 30/11), e la ⓘ dell'innesco apre quella
   dell'esplosivo (un bottone che risponde con la finestra sbagliata: la pagina si apre, la finestra pure) */
const DIFETTI = [
  [PAGINA, `#esplInfo{position:fixed;inset:0;z-index:220;`, `#esplInfo{position:fixed;inset:0;z-index:60;`],
  [PAGINA, `$('dInnInfo').onclick=e=>{ e.preventDefault(); showEsplInfo('innesco'); };`, `$('dInnInfo').onclick=e=>{ e.preventDefault(); showEsplInfo('esplosivo'); };`],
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
const SEGNO = join(R, "__genesi-approfondimento-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-approfondimento-${process.pid}`)).text();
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

const cx = await b.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, locale: "it-IT" });
const pg = await cx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
await pg.waitForTimeout(300);

const schermata = () => pg.evaluate(() => ["home", "design", "sim"].filter((s) => document.body.classList.contains("scr-" + s)).join(","));
const stato = () => pg.evaluate(() => {
  const box = document.getElementById("esplInfo"), cs = getComputedStyle(box);
  const nav = document.getElementById("bottomnav").getBoundingClientRect();
  const sopra = document.elementFromPoint(nav.left + nav.width / 2, nav.top + nav.height / 2);
  return { aperta: cs.display !== "none", titolo: document.getElementById("ei-title").textContent,
    testo: document.getElementById("ei-body").innerText, sopraBarra: sopra ? (box.contains(sopra) ? "finestra" : sopra.closest("#bottomnav") ? "BARRA" : (sopra.id || sopra.tagName)) : "null" };
});
const tocca = async (sel) => { const r = await pg.locator(sel).boundingBox(); await pg.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await pg.waitForTimeout(500); };
const nomeScelto = (id) => pg.evaluate((id) => { const s = document.getElementById(id); return s && s.selectedIndex >= 0 ? s.options[s.selectedIndex].text : ""; }, id);

console.log(`\n════════ Genesi: la finestra «Approfondimento» (esplosivo, innesco)${CONTROPROVA ? " · controprova" : ""} ════════`);
await tocca('#bottomnav button[data-scr="design"]');
dice(await schermata() === "design", `si arriva alla schermata del disegno (letto «${await schermata()}»)`);

const CASI = [["d2-mat", "esplosivo", "dEspl"], ["dEsplInfo", "esplosivo", "dEspl"], ["dInnInfo", "innesco", "dInnSel"]];
for (const [id, tipo, tendina] of CASI) {
  await pg.locator("#" + id).scrollIntoViewIfNeeded(); await tocca("#" + id);
  const s = await stato(), nome = (await nomeScelto(tendina)).split(" (")[0];
  dice(s.aperta && s.titolo.endsWith(tipo), `«${id}» apre l'approfondimento sull'${tipo} (letto «${s.titolo}», ${s.aperta ? "aperta" : "CHIUSA"})`, s.titolo);
  /* ⚠️ la PRIMA riga, non «contiene»: la scheda dell'ANFO cita «Nonel» nel suo testo, e la prima stesura di questa prova
     passava anche con la ⓘ dell'innesco che apriva l'esplosivo — l'ha detto la controprova. */
  const primaRiga = s.testo.trim().split("\n")[0];
  dice(nome.length > 2 && primaRiga.startsWith(nome), `e racconta quello scelto nella tendina, «${nome}» (prima riga «${primaRiga}»)`, s.testo.slice(0, 120));
  dice(s.sopraBarra === "finestra", `⛔ con la finestra aperta, sopra la barra in basso c'è il velo della finestra (letto: ${s.sopraBarra})`, s.sopraBarra);
  /* toccare dove sta la barra: il tocco deve andare al VELO, che chiude la finestra, e la schermata dietro resta quella */
  const nav = await pg.locator('#bottomnav button[data-scr="sim"]').boundingBox();
  await pg.touchscreen.tap(nav.x + nav.width / 2, nav.y + nav.height / 2); await pg.waitForTimeout(500);
  const dopo = await stato(), scr = await schermata();
  dice(scr === "design" && !dopo.aperta, `⛔ e toccare «3D» lì prende il velo (la finestra si chiude) e non cambia schermata dietro di lei (schermata «${scr}», finestra ${dopo.aperta ? "ANCORA APERTA" : "chiusa"})`, scr);
  if (scr !== "design") { await pg.evaluate(() => { document.getElementById("esplInfo").style.display = "none"; }); await tocca('#bottomnav button[data-scr="design"]'); }
  await pg.evaluate(() => { document.getElementById("esplInfo").style.display = "none"; });
  /* riaperta, si chiude col ✕ */
  await pg.locator("#" + id).scrollIntoViewIfNeeded(); await tocca("#" + id);
  dice((await stato()).aperta, `«${id}» la riapre`);
  await tocca("#ei-close");
  dice(!(await stato()).aperta, "✕ chiude la finestra");
}

/* la quarta porta: la ⓘ accanto all'esplosivo nel pannello Parametri del 3D */
await tocca('#bottomnav button[data-scr="sim"]');
await pg.waitForTimeout(1500);
await pg.evaluate(() => document.body.classList.add("show-params"));
await pg.waitForTimeout(300);
const vis = await pg.evaluate(() => { const e = document.getElementById("pEsplInfo"); return !!e && e.getBoundingClientRect().width > 0; });
dice(vis, "nel 3D, col pannello Parametri aperto, la ⓘ dell'esplosivo si vede");
if (vis) {
  await pg.locator("#pEsplInfo").scrollIntoViewIfNeeded(); await tocca("#pEsplInfo");
  const s = await stato(), nome = (await nomeScelto("pEspl")).split(" (")[0];
  dice(s.aperta && s.titolo.endsWith("esplosivo") && s.testo.trim().startsWith(nome), `la ⓘ del 3D apre l'esplosivo scelto, «${nome}»`, s.titolo);
  dice(s.sopraBarra === "finestra", `⛔ anche nel 3D la barra sta sotto il velo (letto: ${s.sopraBarra})`, s.sopraBarra);
  await tocca("#ei-close");
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 2));

if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `le iniezioni hanno trovato il loro pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);
console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close(); srv.close();
/* in controprova il verdetto si gira: riuscita = iniezioni trovate E qualcosa è caduto (uscita 0) */
if (CONTROPROVA) { const buona = colpiti.size === DIFETTI.length && ko > 0;
  console.log(buona ? `✔ CONTROPROVA OK: con la finestra sotto la barra il banco cade (${ko} prove)` : "✗ CONTROPROVA FALLITA: il banco non distingue");
  process.exitCode = buona ? 0 : 3; }
else process.exitCode = ko > 0 ? 1 : 0;
