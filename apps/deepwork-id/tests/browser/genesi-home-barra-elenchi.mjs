/* GENESI — GLI ELENCHI DELLA HOME SCORRONO CON LA BARRA DEL CORE, NON CON QUELLA DI SISTEMA (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-home-barra-elenchi.mjs [--porta=9773]
     node genesi-home-barra-elenchi.mjs --controprova   (toglie lo stile: DEVE cadere)

   PERCHÉ ESISTE. «Le tue volate» e «Drone & rilievi 3D» si fermano a 172 px e scorrono dentro di sé. Su un
   computer la barra era quella di sistema, grigia e larga 15 px su una scheda scura; il core usa la sua («Scrollbar
   discreta», 9 px). Adesso gli elenchi usano quella del core.
   ⚠️ IL RIGHELLO: Playwright lancia Chromium con `--hide-scrollbars`, quindi OGNI banco del giro misura una pagina
   senza barre — `offsetWidth − clientWidth` risponde 0 qualunque cosa dica il foglio. Qui il browser parte SENZA
   quell'argomento, e la precondizione lo verifica: se la barra di sistema non si vede nemmeno senza stile, il banco
   dichiara di non aver misurato invece di uscire zero.
   LE DOMANDE, su un computer (320×900) e in emulazione telefono (Pixel 5), per tutt'e due gli elenchi pieni:
     · l'elenco scorre davvero (più contenuto che spazio);
     · la sua barra è larga 9 px, come quella del core.
   ⚠️ FUORI PERIMETRO, DICHIARATO: sul telefono VERO Chrome per Android tiene la barra sovrapposta che si vede solo
   mentre si scorre. L'emulazione del Chromium desktop non lo riproduce: qui si prova il FOGLIO, non il telefono. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9773;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `.hg-list::-webkit-scrollbar{width:9px;height:9px}`, ``],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    let t = null;
    for (const [file, da, a] of DIFETTI) {
      if (!p.endsWith(file)) continue;
      if (t === null) t = corpo.toString("utf8");
      if (t.includes(da)) { colpiti.add(da); t = t.split(da).join(a); }
    }
    if (t !== null) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID */
const SEGNO = join(R, "__genesi-home-barra-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-home-barra-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium, devices } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium", ignoreDefaultArgs: ["--hide-scrollbars"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: gli elenchi della Home scorrono con la barra del core${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", sequenza: "diagonale", ritardo: 42, ritardoFila: 84, perRow: 12, file: 2 };
const VOLATE = Array.from({ length: 6 }, (_, i) => ({ id: "v" + i, nome: "Volata " + (i + 1), data: "2026-07-1" + i, sintesi: "24 fori", design: D }));
const RILIEVI = Array.from({ length: 6 }, (_, i) => ({ nome: `rilievo-${i}.las`, puntiMostrati: 1000, puntiTotali: 1000, data: "2026-08-0" + (i + 1) + " 14:32", volume: 1234 }));

for (const [nome, opz] of [["computer 320", { viewport: { width: 320, height: 900 } }], ["telefono (Pixel 5)", devices["Pixel 5"]]]) {
  const ctx = await b.newContext(opz); const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript(([v, n]) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify(v)); localStorage.setItem("genesiNuvole", JSON.stringify(n)); }, [VOLATE, RILIEVI]);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForTimeout(2500);
  /* la precondizione: senza lo stile, su un computer la barra di sistema DEVE vedersi — se no il browser nasconde le barre */
  const sistema = await pg.evaluate(() => { const d = document.createElement("div"); d.style.cssText = "position:absolute;top:-999px;width:100px;height:50px;overflow-y:scroll";
    d.innerHTML = "<div style='height:200px'></div>"; document.body.appendChild(d); const w = d.offsetWidth - d.clientWidth; d.remove(); return w; });
  if (nome.startsWith("computer") && !(sistema > 0)) { nonMisurati.push(`${nome}: il browser nasconde le barre (sistema ${sistema} px) — la misura non vale`); await ctx.close(); continue; }
  for (const id of ["hgVolate", "hgNuvole"]) {
    const m = await pg.evaluate((i) => { const e = document.getElementById(i); return e ? { barra: e.offsetWidth - e.clientWidth, sh: e.scrollHeight, ch: e.clientHeight } : null; }, id);
    if (!m || !(m.sh > m.ch)) { nonMisurati.push(`${nome} · ${id}: l'elenco non scorre (${JSON.stringify(m)})`); continue; }
    dice(m.barra === 9, `⛔ ${nome} · ${id}: la barra dell'elenco è larga 9 px, come quella del core (sistema: ${sistema} px)`, JSON.stringify(m));
  }
  dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 6;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log(CONTROPROVA ? "   (controprova: il verdetto lo decide il rosso qui sopra)" : "   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato barra degli elenchi della Home di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (2 elenchi + gli errori, × 2 schermi)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
