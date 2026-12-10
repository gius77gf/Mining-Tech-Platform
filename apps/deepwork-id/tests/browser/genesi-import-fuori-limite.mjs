/* GENESI — UNA VOLATA IMPORTATA CON VALORI FUORI DAI LIMITI LO DICE (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-import-fuori-limite.mjs [--porta=9859]
     node genesi-import-fuori-limite.mjs --controprova   (toglie la frase: DEVE cadere)

   PERCHÉ ESISTE. L'import di un `.volata.json` nel 3D stringe carica e profondità ai limiti del progetto (5–200 kg,
   6–18 m) — giusto — ma lo faceva in silenzio: un file con 250 kg per foro e 22 m di banco rientrava come 200 e 18,
   e il messaggio diceva solo «✓ Volata importata: 12 fori». È la famiglia del 10/12 (un valore che cambia senza che
   nessuno lo dica). Il limite resta; il messaggio adesso dice quale valore del file non è entrato e che cosa si usa.

   LE DOMANDE, a 1366×860 nel 3D:
     · un file con 250 kg e 22 m: il messaggio nomina tutt'e due («250 kg» → «200 kg», «22 m» → «18 m») e i campi
       del pannello dicono 200 e 18;
     · un file con 58 kg e 10 m: nessun avviso di limiti (un avviso che scatta sempre non avvisa);
     · un file con spalla 12 m, borraggio 0,2 m e inclinazione 45°: detti tutti e tre; e un diametro di 102,4 mm, che
       diventa 102 perché è un intero, non viene accusato;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9859;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la frase dei valori stretti tolta dal messaggio */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "+(_stretti.length?' — ⚠️ '+_stretti.join('; '):''));", ");"],
  /* il diametro arrotondato accusato di essere fuori dai limiti */
  [PAGINA, "Math.abs((intero?Math.round(v):v)-u)>1e-9", "Math.abs(v-u)>1e-9"],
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
const SEGNO = join(R, "__genesi-import-limite-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-import-limite-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: l'import di una volata fuori dai limiti lo dice${CONTROPROVA ? " · controprova" : ""} ════════`);

const { writeFileSync: scrivi, mkdtempSync } = await import("node:fs");
const { tmpdir } = await import("node:os");
const TMP = mkdtempSync(join(tmpdir(), "genesi-import-limite-"));
const fileVolata = (kg, prof, geo, diam) => { const fori = []; for (let i = 0; i < 12; i++) fori.push({ id: "f1-" + (i + 1), x: i * 3.5, y: 3, kg, prof, ritardo: i * 42 });
  const f = join(TMP, `v-${kg}-${prof}-${geo ? "geo" : "base"}.volata.json`);
  scrivi(f, JSON.stringify({ schemaV: 2, volata: { fori, default: { carica_kg: kg, profondita_m: prof, diametro_mm: diam || 102, ritardo_ms: 42 },
    geometria: { spalla_m: 3, interasse_m: 3.5, file: 1, ...(geo || {}) } } }));
  return f; };
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { localStorage.setItem("genesiDisclaimerV1", "1"); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const x = [...document.querySelectorAll("#bottomnav button")].find((y) => y.dataset.scr === "sim"); if (x) x.click(); });
await pg.waitForTimeout(1500);
const importa = async (f) => {
  await pg.evaluate(() => document.querySelectorAll(".toast,#toast").forEach((t) => { t.textContent = ""; }));
  await pg.setInputFiles("#fileIn", f); await pg.waitForTimeout(1800);
  return pg.evaluate(() => ({ msg: [...document.querySelectorAll(".toast,#toast")].map((t) => t.textContent).join(" "),
    kg: (document.getElementById("pKg") || {}).value, prof: (document.getElementById("pProf") || {}).value }));
};
const a1 = await importa(fileVolata(250, 22));
if (!/Volata importata/.test(a1.msg)) nonMisurati.push(`il file da 250 kg non è stato importato («${a1.msg.slice(0, 120)}»)`);
else {
  dice(/carica del file \(250 kg\) è fuori dai limiti: uso 200 kg/.test(a1.msg) && /profondità del file \(22 m\) è fuori dai limiti: uso 18 m/.test(a1.msg),
    "⛔ 250 kg e 22 m: il messaggio dice che non sono entrati e che cosa si usa (200 kg, 18 m)", a1.msg);
  dice(a1.kg === "200" && a1.prof === "18", "e i campi del pannello dicono 200 e 18", `${a1.kg} / ${a1.prof}`);
}
const a2 = await importa(fileVolata(58, 10));
if (!/Volata importata/.test(a2.msg)) nonMisurati.push(`il file da 58 kg non è stato importato («${a2.msg.slice(0, 120)}»)`);
else dice(!/fuori dai limiti/.test(a2.msg), "58 kg e 10 m: nessun avviso di limiti", a2.msg);
/* e la geometria: spalla, borraggio e inclinazione fuori dai limiti si dicono; un diametro di 102,4 mm, che diventa 102
   perché il diametro è un intero, NON è «fuori dai limiti» */
const a3 = await importa(fileVolata(58, 10, { spalla_m: 12, borraggio_m: 0.2, inclinazione_gradi: 45 }, 102.4));
if (!/Volata importata/.test(a3.msg)) nonMisurati.push(`il file con la geometria fuori dai limiti non è stato importato («${a3.msg.slice(0, 120)}»)`);
else {
  dice(/spalla del file \(12 m\) è fuori dai limiti: uso 8 m/.test(a3.msg) && /borraggio del file \(0,2 m\) è fuori dai limiti: uso 0,5 m/.test(a3.msg)
    && /inclinazione del file \(45°\) è fuori dai limiti: uso 30°/.test(a3.msg), "⛔ spalla 12 m, borraggio 0,2 m e inclinazione 45°: detti, coi valori usati", a3.msg);
  dice(!/diametro del file/.test(a3.msg), "un diametro di 102,4 mm arrotondato a 102 non è «fuori dai limiti»", a3.msg);
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
await ctx.close();

await b.close(); srv.close();
const ATTESE = 6;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato import fuori dai limiti di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 1 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: senza la frase il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
