/* GENESI — NEL 3D, UNA CARICA O UN BANCO ASSENTI NON DIVENTANO 10 kg O 6 m AL PRIMO TOCCO DI UN ALTRO CAMPO (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-3d-valori-assenti.mjs [--porta=9853]
     node genesi-3d-valori-assenti.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. Una volata salvata senza la carica per foro (o senza l'altezza del banco) si apre nel 3D, e la
   scheda in alto lo dice bene: «PF non calcolabile». Il ramo «progetto» di `liveApply` leggeva però quei campi con
   `Math.max(10, Math.min(120, gvv('pKg')||P.kg))`: con `P.kg` assente `Math.min(120, null)` fa 0 e il clamp lo tira
   su a 10. Bastava toccare il VENTO perché la scheda dicesse «PF 0,09 kg/m³» (con la carica assente) o «PF 0,86»
   (col banco assente) — un numero calcolato da 10 kg o 6 m che nessuno ha scritto, coi campi che restavano vuoti.
   Misurato nel browser il 10/12. La sorella `readParams` usava già `valoreCampo`: è il «contratto allargato a
   metà» di CLAUDE.md, e il commento di G20 chiamava `liveApply` la sorella buona.

   LE DOMANDE, per ognuno dei due casi (carica assente; banco assente), sulla stessa volata a 1366×860:
     · subito dopo l'apertura nel 3D la scheda dice «PF non calcolabile» (la precondizione: se no la domanda non ha
       senso, e il caso si dichiara NON MISURATO);
     · ⛔ dopo un tocco sul vento la scheda dice ANCORA «PF non calcolabile» — la forma vecchia ci scriveva un numero;
     · il campo assente resta vuoto (non si riempie con il ripiego);
     · nessun errore di pagina.
   ⏱️ E una carica VERA oltre il vecchio massimo del 3D: 150 kg/foro dal 2D, il PF non cambia al tocco del vento.
   E un caso di controllo, perché la correzione non tolga il calcolo vero: con carica e banco presenti, il tocco sul
   vento lascia un PF che è un numero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9853;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — la forma che c'era prima del 10/12. */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "    P.kg=valoreCampo(gvv('pKg'), P.kg, 5, 200);", "    P.kg=Math.max(10,Math.min(120,gvv('pKg')||P.kg));"],
  [PAGINA, "    P.prof=valoreCampo(gvv('pProf'), P.prof, 6, 18);", "    P.prof=Math.max(6,Math.min(18,gvv('pProf')||P.prof));"],
  /* il massimo della carica del 3D torna a 120 (la forma vecchia, sopra, porta già il 120 per `liveApply`; qui la casella) */
  [PAGINA, 'id="pKg" min="5" max="200"', 'id="pKg" min="10" max="120"'],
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

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-3d-assenti-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-3d-assenti-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: nel 3D una carica o un banco assenti restano assenti${CONTROPROVA ? " · controprova" : ""} ════════`);

const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

const CASI = [
  { nome: "carica per foro assente", campo: "pKg", design: { ...BASE, kg: null } },
  { nome: "altezza del banco assente", campo: "pProf", design: { ...BASE, prof: null } },
];

async function apri(design) {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, design);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(2000);
  return { ctx, pg, errori };
}
const chip = (pg) => pg.evaluate(() => (document.getElementById("infochip") || {}).textContent || "");
const tocca = async (pg) => {
  await pg.evaluate(() => { const e = document.getElementById("pVento"); if (e) { e.value = "2"; e.dispatchEvent(new Event("change", { bubbles: true })); } });
  await pg.waitForTimeout(1500);
};

for (const c of CASI) {
  console.log(`\n  ── ${c.nome} ──`);
  const { ctx, pg, errori } = await apri(c.design);
  const prima = await chip(pg);
  if (!/PF non calcolabile/.test(prima)) {
    nonMisurati.push(`${c.nome}: dopo l'apertura nel 3D la scheda non dice «PF non calcolabile» (${prima.slice(0, 120) || "scheda assente"})`);
    await ctx.close(); continue;
  }
  await tocca(pg);
  const dopo = await chip(pg);
  dice(/PF non calcolabile/.test(dopo) && !/PF \d/.test(dopo),
    `⛔ ${c.nome}: dopo un tocco sul vento la scheda dice ancora «PF non calcolabile» (la forma vecchia scriveva un numero)`, dopo);
  const v = await pg.evaluate((id) => document.getElementById(id).value, c.campo);
  dice(String(v).trim() === "", `${c.nome}: il campo ${c.campo} resta vuoto, non si riempie col ripiego`, v);
  dice(errori.length === 0, `${c.nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

/* ⏱️ 10/12 — E UNA CARICA VERA OLTRE IL VECCHIO MASSIMO DEL 3D (120 kg): la volata dal 2D con 150 kg/foro mostrava
   «PF 1,34» e al tocco del vento «PF 1,07», cioè contava 120 con la casella che diceva 150. Il PF non deve cambiare. */
console.log(`\n  ── carica da 150 kg/foro, oltre il vecchio massimo del 3D ──`);
{
  const { ctx, pg, errori } = await apri({ ...BASE, kg: 150, diam: 160 });
  const prima = await chip(pg);
  await tocca(pg);
  const dopo = await chip(pg);
  const pf = (t) => (t.match(/PF (\d+,\d+) kg/) || [])[1];
  if (!pf(prima)) nonMisurati.push(`150 kg: prima del tocco la scheda non dice un PF (${prima.slice(0, 120) || "scheda assente"})`);
  else dice(pf(dopo) === pf(prima), `⛔ 150 kg/foro: il PF resta ${pf(prima)} dopo il tocco sul vento (la forma vecchia contava 120 kg)`, `${prima} → ${dopo}`);
  dice(errori.length === 0, `150 kg: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

/* il caso di controllo: con i due valori presenti il calcolo resta un numero */
console.log(`\n  ── controllo: carica e banco presenti ──`);
{
  const { ctx, pg, errori } = await apri(BASE);
  await tocca(pg);
  const dopo = await chip(pg);
  if (!dopo) nonMisurati.push("controllo: la scheda del 3D non c'è");
  else dice(/PF \d+,\d+ kg\/m³/.test(dopo), `con carica e banco presenti il PF resta un numero dopo il tocco sul vento`, dopo);
  dice(errori.length === 0, `controllo: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

await b.close(); srv.close();
const ATTESE = 10;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato valori assenti nel 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 per ognuno dei 2 casi assenti, 2 sui 150 kg, 2 sul controllo)`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia rimessa il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
