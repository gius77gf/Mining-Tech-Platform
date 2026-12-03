/* GENESI — NEL PANNELLO DEL 3D LA MEDIANA NON SI NEGA QUANDO MANCA SOLO LA CURVA
   ──────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-mediana-nel-3d.mjs [--porta=8986]
     node genesi-mediana-nel-3d.mjs --controprova   (rimette le tre forme vecchie nella risposta HTTP:
                                                     le righe mirate DEVONO cadere, e allora esce 0)

   PERCHÉ ESISTE. La pezzatura prevista ha due metà: la MEDIANA (x50, da Kuznetsov: carica, maglia, roccia,
   esplosivo) e la CURVA (x20 e x80, dall'indice di uniformità, che vuole anche borraggio, diametro e
   sottoperforazione). Con uno di quei tre illeggibile la mediana resta un numero vero. Il 28/11, guardando
   uno scatto, la riconciliazione diceva «X50 28 cm» e subito sotto «La pezzatura prevista non c'è»: decideva
   sulla bandiera della curva intera. Corretta lì, la stessa domanda è stata fatta al pannello dei parametri
   del 3D, dove TRE lettori facevano lo stesso:
     · il riquadro «Granulometria prevista» scriveva solo «non calcolabile», nascondendo la mediana;
     · il CALCOLO INVERSO della maglia (da un x50 obiettivo propone spalla e interasse) rispondeva «proposta
       non calcolabile» — e nel suo conto il borraggio non compare nemmeno;
     · il confronto con la pezzatura MISURATA sul cumulo rispondeva «non c'è una pezzatura prevista con cui
       confrontarla», con la mediana lì accanto.
   Questo banco ci arriva dalla via vera: volata salvata → «Apri» → «Simula questa volata» → pannello dei
   parametri, e scrive davvero nei due campi (x50 obiettivo, misure del cumulo).

   ⚠️ LA PRECONDIZIONE: se la volata non arriva nel 3D o il pannello non si apre, il caso finisce fra i NON
   MISURATI e il banco non esce zero. La carica è scritta a mano (`kgAuto:false`): con quella automatica un
   borraggio illeggibile spegne la carica stessa, e la mediana non c'è davvero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8986;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le tre forme di prima, una per lettore */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `$('fragchip').innerHTML = fr.medianaCalcolabile\n`, `$('fragchip').innerHTML = false\n`],
  [PAGINA, `if(!fr.medianaCalcolabile) return { nonCalcolabile:true, che:fr.cheMediana, come:fr.comeMediana };`, `if(!fr.calcolabile) return { nonCalcolabile:true, che:fr.che, come:fr.come };`],
  [PAGINA, `if(!fr.medianaCalcolabile){\n    out.innerHTML`, `if(!fr.calcolabile){\n    out.innerHTML`],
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
const SEGNO = join(R, "__genesi-mediana-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-mediana-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const DESIGN = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9,
  esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false,
  ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300,
  perRow: 12, file: 1 };
const MISURE = "12 18 25 30 45 60", OBIETTIVO = "35";

/* volata salvata → «Apri» → «Simula questa volata» → pannello dei parametri; poi scrive nei due campi e legge */
async function pannello(nome, ritocca) {
  const pg = await b.newPage({ viewport: { width: 430, height: 950 } });
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  const d = { ...DESIGN }; ritocca(d);
  await pg.addInitScript((dd) => {
    localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "12 fori", design: dd }]));
  }, d);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => {
    const l = document.getElementById("loginBtn"); if (l) l.click();
    const c = document.getElementById("consensoOk");
    if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
  });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'), null, { timeout: 10000 }).catch(() => {});
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  const aperta = await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).then(() => true).catch(() => false);
  if (!aperta) { nonMisurati.push(`${nome} (la volata non si è aperta nel 2D)`); await pg.close(); return null; }
  await pg.waitForTimeout(500);
  /* il riquadro PRIMA di simulare: serve a sapere che dopo è stato riscritto per QUESTA volata */
  await pg.evaluate(() => { const f = document.getElementById("fragchip"); if (f) f.setAttribute("data-prima", "1"); const c = document.getElementById("d2-cta"); if (c) { c.scrollIntoView({ block: "center" }); c.click(); } });
  const nel3d = await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).then(() => true).catch(() => false);
  if (!nel3d) { const t = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((x) => x.textContent.trim()).join(" | ")); nonMisurati.push(`${nome} (la simulazione non è partita${t ? ": " + t.slice(0, 120) : ""})`); await pg.close(); return null; }
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { if (!document.body.classList.contains("show-params")) { const p = document.getElementById("btnParams"); if (p) p.click(); } });
  const visibile = await pg.waitForFunction(() => { const f = document.getElementById("fragchip"); return f && f.getBoundingClientRect().width > 0 && /Granulometria prevista/.test(f.textContent); }, null, { timeout: 8000 }).then(() => true).catch(() => false);
  if (!visibile) { nonMisurati.push(`${nome} (il riquadro della granulometria non è comparso nel pannello)`); await pg.close(); return null; }
  await pg.evaluate(([ob, mis]) => {
    const scrivi = (id, v) => { const e = document.getElementById(id); if (!e) return; e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); };
    scrivi("inv-x50", ob); scrivi("meas-in", mis);
  }, [OBIETTIVO, MISURE]);
  await pg.waitForTimeout(400);
  const r = await pg.evaluate(() => { const t = (id) => { const e = document.getElementById(id); return e ? e.textContent.replace(/\s+/g, " ").trim() : null; };
    return { chip: t("fragchip"), x50: t("fragchip-x50"), inverso: t("inv-res"), misura: t("meas-res"), senzaCurva: !!document.getElementById("meas-senza-curva"),
      curva: !!document.querySelector("#meas-res svg"), infochip: t("infochip") }; });
  await pg.close();
  return { ...r, errori };
}

console.log(`\n════════ Genesi: nel pannello del 3D la mediana non si nega${CONTROPROVA ? " · controprova" : ""} ════════`);

/* 0 — la volata sana: i tre lettori com'erano */
const sana = await pannello("la volata sana", () => {});
if (sana) {
  dice(sana.errori.length === 0, "volata sana: nessun errore di pagina", sana.errori[0]);
  dice(/Kuz-Ram \(n=\d/.test(sana.chip) && /x20\s*\d+ cm.*x50\s*\d+ cm.*x80\s*\d+ cm/.test(sana.chip), "volata sana: il riquadro mostra indice, x20, x50 e x80", sana.chip);
  dice(/^B \d+,\d+ × S \d+,\d+ m · PF \d+,\d+ kg\/m³/.test(sana.inverso), `volata sana: il calcolo inverso propone una maglia per x50 = ${OBIETTIVO} cm`, sana.inverso);
  dice(/vs previsto \d+,\d cm · scarto [+−-]?\d+%/.test(sana.misura) && sana.curva && !sana.senzaCurva, "volata sana: il confronto con le misure dà lo scarto e disegna la curva", sana.misura);
}

/* 1-2 — manca solo la curva: borraggio o sottoperforazione illeggibili */
for (const [nome, chiave, ragione, segno] of [["borraggio", "stem", /borraggio non è un numero leggibile/, "stem"], ["sottoperforazione", "sub", /sottoperforazione non è un numero leggibile/, "sub"]]) {
  console.log(`\n· ${nome} illeggibile, carica a mano: manca la curva, la mediana c'è`);
  const r = await pannello(`${nome} illeggibile`, (d) => { d[chiave] = null; });
  if (!r) continue;
  dice(r.errori.length === 0, `${nome}: nessun errore di pagina`, r.errori[0]);
  dice(/x50 \d+ cm/.test(r.chip) && /x20 e x80 non calcolabili/.test(r.chip) && ragione.test(r.chip) && !/n=/.test(r.chip),
    `⛔ ${nome}: il riquadro mostra la mediana, dice «x20 e x80 non calcolabili» e perché (prima: solo «non calcolabile»)`, r.chip, segno + "-riquadro");
  if (sana) dice(r.x50 !== null && new RegExp("x50\\s*" + r.x50.replace(" cm", "") + " cm").test(sana.chip), `${nome}: ed è la STESSA mediana della volata sana (${r.x50})`, JSON.stringify([r.x50, sana.chip.slice(0, 90)]));
  dice(sana ? r.inverso === sana.inverso : /^B \d+,\d+ × S/.test(r.inverso),
    `⛔ ${nome}: il calcolo inverso propone la STESSA maglia della volata sana — nel suo conto questo campo non entra (prima: «proposta non calcolabile»)`, JSON.stringify([r.inverso, sana && sana.inverso]), segno + "-inverso");
  dice(/vs previsto \d+,\d cm · scarto [+−-]?\d+%/.test(r.misura) && !/non c'è una pezzatura prevista/.test(r.misura),
    `⛔ ${nome}: il confronto con le misure dà lo scarto sulla mediana (prima: «non c'è una pezzatura prevista con cui confrontarla»)`, r.misura, segno + "-misura");
  dice(r.senzaCurva && !r.curva && ragione.test(r.misura), `${nome}: e al posto della curva dice che non si disegna, e perché`, r.misura);
}

/* 3 — manca la carica: lì la mediana non c'è davvero, e i tre lettori lo dicono */
console.log("\n· carica per foro illeggibile: la mediana NON c'è");
const senza = await pannello("carica illeggibile", (d) => { d.kg = null; });
if (senza) {
  dice(/Granulometria prevista · non calcolabile/.test(senza.chip) && /carica per foro/.test(senza.chip) && senza.x50 === null, "senza la carica: il riquadro dice «non calcolabile» e nomina la carica, nessuna mediana", senza.chip);
  dice(/proposta non calcolabile/.test(senza.inverso) && /carica per foro/.test(senza.inverso), "senza la carica: il calcolo inverso dice «proposta non calcolabile», con la ragione", senza.inverso);
  dice(/scarto non calcolabile/.test(senza.misura) && /non c'è una pezzatura prevista con cui confrontarla: la carica per foro/.test(senza.misura), "senza la carica: il confronto con le misure dice che manca la previsione, e perché", senza.misura);
}

const ATTESE = 4 + 6 * 2 + 3;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato mediana nel pannello del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["stem-riquadro", "stem-inverso", "stem-misura", "sub-riquadro", "sub-inverso", "sub-misura"];
  const mancati = VOLUTI.filter((v) => !caduti.has(v));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length ? 2 : (ko > 0 || ok + ko !== ATTESE ? 1 : 0));
