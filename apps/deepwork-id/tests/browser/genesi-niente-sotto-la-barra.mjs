/* GENESI — NESSUN COMANDO RESTA SOTTO LA BARRA IN BASSO.
     node genesi-niente-sotto-la-barra.mjs [--porta=9008]
     node genesi-niente-sotto-la-barra.mjs --controprova   (toglie lo spazio sotto Home e 2D: DEVE cadere)

   Nato il 29/11, il giorno in cui «Ho capito» è stato trovato SOTTO la barra in basso: la domanda si è rifatta
   a tappeto. La barra (Home · 2D · 3D) è fissa in fondo allo schermo, sopra il contenuto: una schermata che
   scorre deve lasciarle lo spazio sotto, se no il suo ultimo comando ci finisce dietro e non si tocca più —
   senza un errore, e senza che un click da codice se ne accorga.
   Per ogni schermata si prende OGNI comando visibile, lo si porta al centro del suo scorrimento, e si chiede
   al browser chi c'è in quel punto (`elementFromPoint`): se non è lui, è coperto.
   Esito del 29/11: pulito a tre misure — Home 10 comandi, 2D 71, 3D 9, 3D coi parametri aperti 31. Questo
   banco esiste perché resti così il giorno in cui si aggiunge un bottone in fondo.

   ⚠️ IL RIGHELLO È STATO PROVATO PRIMA DI CREDERGLI: tolto apposta lo spazio sotto la Home, ne dichiara tre
   coperti («Importa volata», «Invia a Deepwork», «Apri Deepwork»). È la controprova.
   ⚠️ IL DENOMINATORE: ogni riga dice quanti comandi ha guardato, e pretende un minimo — uno «zero coperti» su
   zero comandi non è una schermata a posto.
   ⚠️ FUORI PERIMETRO, DICHIARATO: `elementFromPoint` non vede chi ha `pointer-events:none` (un velo decorativo
   sopra un bottone qui non risulta); i comandi dentro le finestre hanno il loro banco (`genesi-finestre-piede`);
   il pannello dei parametri del 3D contro la barra ha il suo (`genesi-pannello-3d`). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9008;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `#scr-home{align-items:center;justify-content:flex-start;gap:15px;text-align:center;padding:26px 22px 124px;`, `#scr-home{align-items:center;justify-content:flex-start;gap:15px;text-align:center;padding:26px 22px 0;`],
  [PAGINA, `#scr-design{padding-top:64px;padding-bottom:110px;`, `#scr-design{padding-top:64px;padding-bottom:0;`],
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
const SEGNO = join(R, "__genesi-barra-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-barra-${process.pid}`)).text();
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

console.log(`\n════════ Genesi: nessun comando sotto la barra in basso${CONTROPROVA ? " · controprova" : ""} ════════`);

const tuttiErrori = [];
for (const [w, h, nome] of [[320, 568, "telefono piccolo"], [360, 600, "telefono con le barre del browser"], [667, 375, "telefono in orizzontale"]]) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, locale: "it-IT", hasTouch: true });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => tuttiErrori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }]));
    localStorage.setItem("genesiNuvole", JSON.stringify([{ nome: "fronte.las", puntiMostrati: 10, puntiTotali: 10, data: "2026-08-01 10:00" }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const inHome = await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).then(() => true).catch(() => false);
  if (!inHome) { nonMisurati.push(`a ${w}×${h} la Home con la volata salvata non è comparsa`); await cx.close(); continue; }
  await pg.waitForTimeout(700);
  const guarda = () => pg.evaluate(() => {
    const vis = (e) => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return c.display !== "none" && c.visibility !== "hidden" && r.width > 1 && r.height > 1 && (e.offsetParent !== null || c.position === "fixed"); };
    const tutti = [...document.querySelectorAll("button, a[href], input:not([type=hidden]):not([type=file]), select, textarea, [onclick], summary")]
      .filter((e) => vis(e) && !e.closest("#bottomnav") && !e.disabled && getComputedStyle(e).pointerEvents !== "none");
    const coperti = [];
    for (const e of tutti) {
      e.scrollIntoView({ block: "center", inline: "nearest" });
      const q = e.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2;
      const chi = (e.id ? "#" + e.id : e.tagName.toLowerCase()) + "«" + (e.textContent || e.value || e.placeholder || "").trim().slice(0, 18) + "»";
      if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) { coperti.push(chi + " FUORI SCHERMO (" + Math.round(x) + "," + Math.round(y) + ")"); continue; }
      const t = document.elementFromPoint(x, y);
      if (t === e || e.contains(t) || (t && t.closest("label") && t.closest("label").contains(e))) continue;
      coperti.push(chi + " sotto " + (t ? "#" + ((t.closest("[id]") || {}).id || t.tagName.toLowerCase()) : "niente") + " (y " + Math.round(y) + ")");
    }
    return { n: tutti.length, coperti };
  });
  const riga = (m, schermata, minimo, segno) => dice(m.n >= minimo && m.coperti.length === 0,
    `${w}×${h} (${nome}), ${schermata}: ${m.n} comandi guardati (almeno ${minimo}), e ognuno, portato al centro, si può toccare`, m.n < minimo ? `solo ${m.n} comandi trovati` : m.coperti.slice(0, 6).join(" | "), segno);
  riga(await guarda(), "Home", 8, "home");
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  const in2d = await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).then(() => true).catch(() => false);
  if (!in2d) { nonMisurati.push(`a ${w}×${h} la volata salvata non si è aperta nel 2D`); await cx.close(); continue; }
  await pg.waitForTimeout(3000);
  riga(await guarda(), "2D", 50, "2d");
  await pg.evaluate(() => document.querySelector('#bottomnav button[data-scr="sim"]').click());
  const in3d = await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).then(() => true).catch(() => false);
  if (!in3d) { nonMisurati.push(`a ${w}×${h} la schermata 3D non si è aperta`); await cx.close(); continue; }
  await pg.waitForTimeout(2500);
  riga(await guarda(), "3D", 6);
  await pg.evaluate(() => { if (!document.body.classList.contains("show-params")) document.getElementById("btnParams").click(); }); await pg.waitForTimeout(600);
  riga(await guarda(), "3D coi parametri aperti", 20);
  await cx.close();
}
dice(tuttiErrori.length === 0, "nessun errore di pagina passando per le tre schermate alle tre misure", tuttiErrori[0]);

const ATTESE = 13;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato comandi sotto la barra di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 schermate × 3 misure, più gli errori di pagina)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["home", "2d"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
