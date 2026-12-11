/* GENESI — LO STRUMENTO «PIEDE» DELLA PIANTA, PREMUTO DAVVERO (11/12).
     node genesi-piede-strumento.mjs [--porta=9923]
     node genesi-piede-strumento.mjs --controprova   (il bottone accende lo strumento sbagliato: DEVE cadere)

   Nato da un censimento delle seconde passate: su 108 bottoni di Genesi, `dtPiede` era l'unico che nessuna prova
   nominava né raggiungeva per altra via (gli altri sei aprono un campo «scegli file» che le prove usano direttamente,
   o passano a un bottone già provato). La logica del piede (`activeProf`) è provata nel modulo e il percorso del
   tocco è quello del «Fronte»; qui si prova il COLLEGAMENTO: premuto il bottone, tre clic sulla pianta fanno tre
   punti del PIEDE — non del fronte, e nessun foro nasce per sbaglio — e Ctrl+Z toglie l'ultimo.
   ⚠️ LA PRECONDIZIONE: se la volata non si apre, il banco lo dichiara fra i NON MISURATI e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9923;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il bottone «Piede» che accende lo strumento sbagliato */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `if($('dtPiede')) $('dtPiede').onclick=()=>setTool('piede');`, `if($('dtPiede')) $('dtPiede').onclick=()=>setTool('fronte');`],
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
const SEGNO = join(R, "__genesi-piede-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-piede-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: lo strumento «Piede» della pianta${CONTROPROVA ? " · controprova" : ""} ════════`);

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
/* lo splash d'avvio (#splash) resta sopra la tela per qualche secondo: un clic sulla pianta prima che sparisca
   cade sul suo SVG, non sul foro (misurato: elementFromPoint → svg.sp-g) */
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 25000 }).catch(() => {});
let pronta = false;
if (!aperta) nonMisurati.push("la volata non si è aperta nel 2D coi suoi 24 fori");
else {
  await pg.evaluate(() => { const a = document.getElementById("ft-apri"); if (a.getAttribute("aria-expanded") !== "true") a.click(); });
  pronta = await pg.waitForFunction(() => document.querySelectorAll("#ft-corpo .ft-r").length === 24, null, { timeout: 6000 }).then(() => true).catch(() => false);
  if (!pronta) nonMisurati.push("la tabella dei fori non mostra le sue 24 righe");
}



if (pronta) {
  const st = () => pg.evaluate(() => { const D = window.__genesi.D2; return { tool: D.tool, piede: D.piede.length, fronte: JSON.stringify(D.profilo), fori: D.holes.length, annulla: window.__genesi.d2UndoLen }; });
  await pg.evaluate(() => { const cv = document.getElementById("d2-canvas"); cv.scrollIntoView({ block: "center" }); });
  await pg.waitForTimeout(200);
  const s0 = await st();
  await pg.click("#dtPiede"); await pg.waitForTimeout(300);
  const s1 = await st();
  /* il suggerimento «trascina per modellare il piede» è scritto DENTRO la tela, non è testo della pagina: si chiede
     al bottone se è acceso, che è quello che vede chi lo preme */
  const acceso = await pg.evaluate(() => { const b = document.getElementById("dtPiede"); return b.classList.contains("on") || b.getAttribute("aria-pressed") === "true"; });
  dice(s1.tool === "piede" && acceso, `premuto «Piede», lo strumento è il piede e il bottone è acceso (strumento ${s1.tool})`, JSON.stringify({ s1, acceso }), "piede");
  const c = await pg.evaluate(() => { const r = document.getElementById("d2-canvas").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  for (const [fx, fy] of [[0.2, 0.8], [0.5, 0.83], [0.8, 0.8]]) { await pg.mouse.click(c.x + c.w * fx, c.y + c.h * fy); await pg.waitForTimeout(250); }
  const s2 = await st();
  dice(s2.piede === s0.piede + 3 && s2.fronte === s0.fronte && s2.fori === s0.fori, `⛔ tre clic sulla pianta fanno tre punti del PIEDE: il fronte non cambia e nessun foro nasce (piede ${s0.piede}→${s2.piede}, fori ${s2.fori})`, JSON.stringify([s0, s2]), "piede");
  await pg.keyboard.press("Control+z"); await pg.waitForTimeout(300);
  const s3 = await st();
  dice(s3.piede === s2.piede - 1 && s3.annulla === s2.annulla - 1, `Ctrl+Z toglie l'ultimo punto del piede (${s2.piede}→${s3.piede})`, JSON.stringify([s2, s3]));
  dice(errori.length === 0, "nessun errore di pagina", errori[0]);
}

const ATTESE = 4;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato strumento «Piede» di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["piede"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE && ko >= 2;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
