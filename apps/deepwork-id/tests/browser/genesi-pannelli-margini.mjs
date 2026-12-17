/* GENESI — I PANNELLI CHE GALLEGGIANO SUL 3D STANNO FRA DUE MARGINI UGUALI (17/12).
     node genesi-pannelli-margini.mjs [--porta=9691]
     node genesi-pannelli-margini.mjs --controprova   (la guida torna agganciata a destra: DEVE cadere)

   PERCHÉ ESISTE. La guida «?» del 3D è larga 300 px e agganciata a destra a 16 px: fino al 17/12, sotto i 340 px,
   restava a 4 px dal bordo sinistro e a 16 dal destro — quasi a toccare lo schermo, e storta. Nessun banco lo vedeva:
   la guida stava DENTRO lo schermo, che è l'unica cosa che `fuori-schermo` chiede.
   LE DOMANDE, a 320, 360 e 390 px, per la guida «?» e per il pannello ⚙ dei parametri:
     · nessuno dei due margini è sotto gli 8 px;
     · e quando il pannello è largo quasi quanto lo schermo (≥ 85 %), i due margini differiscono al più di 2 px. Più
       stretto, la guida è un riquadro agganciato al suo bottone «?» in alto a destra, e lì stare storta è il disegno;
   e a 320 px Esc chiude la guida e rimette il fuoco sul «?»;
   più: nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9691;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la regola dei 340 px tolta */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "@media(max-width:340px){ #helpcard{left:12px!important;right:12px!important;width:auto!important} }", ""],
  /* 17/12 — Esc che non chiude la guida */
  [PAGINA, "  if(e.key!=='Escape' || e.defaultPrevented) return;\n  const h=$('helpcard');", "  if(true) return;\n  const h=$('helpcard');"],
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
const SEGNO = join(R, "__genesi-pannelli-margini-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-pannelli-margini-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: i pannelli sul 3D stanno fra due margini uguali${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const margini = (pg, id) => pg.evaluate((id) => { const e = document.getElementById(id); if (!e || getComputedStyle(e).display === "none") return null;
  const r = e.getBoundingClientRect(); return { sx: Math.round(r.left), dx: Math.round(innerWidth - r.right) }; }, id);
for (const W of [320, 360, 390]) {
  const pg = await b.newPage({ viewport: { width: W, height: 720 } });
  pg.on("pageerror", (e) => errori.push(`${W}: ${e.message}`));
  await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const fine = Date.now() + 30000;
  while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
  await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(1200);
  for (const [nome, apri, id] of [["la guida «?»", () => pg.evaluate(() => { const x = [...document.querySelectorAll("button")].find((y) => y.textContent.trim() === "?"); if (x) x.click(); }), "helpcard"],
                                  ["il pannello ⚙", () => pg.click("#btnParams"), "params"]]) {
    await apri(); await pg.waitForTimeout(500);
    const m = await margini(pg, id);
    if (!m) { nonMisurati.push(`${W} px: ${nome} non si è aperto`); continue; }
    /* largo quasi quanto lo schermo → centrato; più stretto è un riquadro agganciato al suo bottone, e va bene storto */
    const largo = W - m.sx - m.dx >= W * 0.85;
    dice(Math.min(m.sx, m.dx) >= 8 && (!largo || Math.abs(m.sx - m.dx) <= 2),
      `⛔ ${W} px: ${nome} non sta a meno di 8 px da un bordo${largo ? ", e largo com'è sta fra due margini uguali" : " (agganciato al suo bottone)"} (sinistra ${m.sx}, destra ${m.dx})`, JSON.stringify(m));
    await apri(); await pg.waitForTimeout(300);
  }
  if (W === 320) {
    /* ⏱️ 17/12 — e Esc chiude la guida, rimettendo il fuoco sul «?» */
    await pg.evaluate(() => { const x = [...document.querySelectorAll("button")].find((y) => y.textContent.trim() === "?"); if (x) x.click(); });
    await pg.waitForTimeout(300);
    const aperta = !!(await margini(pg, "helpcard"));
    await pg.keyboard.press("Escape"); await pg.waitForTimeout(300);
    const dopo = await pg.evaluate(() => ({ chiusa: getComputedStyle(document.getElementById("helpcard")).display === "none", fuoco: (document.activeElement || {}).id || "" }));
    if (!aperta) nonMisurati.push("320 px: la guida «?» non si è aperta per provare Esc");
    else dice(dopo.chiusa && dopo.fuoco === "btnHelp", "⛔ 320 px: Esc chiude la guida «?» e il fuoco torna sul suo bottone", JSON.stringify(dopo));
  }
  await pg.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();
const ATTESE = 8;
for (const n of nonMisurati) console.log(`  NON MISURATO  ${n}`);
console.log(`\nRisultato margini dei pannelli del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: senza la regola dei 340 px e senza Esc il banco cade nei due punti" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (buona ? 0 : 3));
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
