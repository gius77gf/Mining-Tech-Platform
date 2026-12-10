/* GENESI — NEL CONFRONTO A/B UNA PPV OLTRE IL LIMITE LO DICE, E NON VA IN VERDE (10/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-confronto-ppv.mjs [--porta=9873]
     node genesi-confronto-ppv.mjs --controprova   (rimette la forma vecchia: DEVE cadere)

   PERCHÉ ESISTE. Confrontando due scatti, 5 kg e 200 kg per foro, la riga «PPV al recettore» scriveva
   «16,7 / lim 15,0 mm/s» in bianco come un valore qualunque e dipingeva di verde l'altra colonna come «migliore»; il
   CSV dava i due numeri senza verdetto. Adesso la colonna che supera dice «SUPERA» con la regola di casa
   (`esitoPpv`, la stessa della scheda), e il verde — «il progetto migliore» — non va mai a una PPV oltre il limite.

   LE DOMANDE, a 390 px, salvando gli scatti dalla casella vera della carica:
     · 5 kg contro 200 kg: la colonna B dice «SUPERA», la A no ed è in verde (la migliore, sotto il limite);
     · 180 kg contro 200 kg: tutt'e due SUPERANO, e nessuna delle due va in verde (prima: verde la più bassa);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9873;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — nessun «SUPERA», e il verde dato anche oltre il limite */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "const _cmpSupera=(k)=>esitoPpv(k.ppv,k.lim).stato==='supera' ?", "const _cmpSupera=(k)=>false ?"],
  [PAGINA, "const _cmpVerdeSotto=(v)=>(v && esitoPpv(", "const _cmpVerdeSotto=(v)=>(false && esitoPpv("],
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
const SEGNO = join(R, "__genesi-confronto-ppv-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-confronto-ppv-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: nel confronto A/B una PPV oltre il limite lo dice${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 5, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const errori = [], nonMisurati = [];
async function confronto(kgA, kgB) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForFunction(() => !!document.getElementById("dKg") && window.__genesi && window.__genesi.D2.holes.length === 24, null, { timeout: 15000 }).catch(() => {});
  const carica = async (kg, id) => { await pg.evaluate((v) => { const k = document.getElementById("dKg"); k.value = String(v); k.dispatchEvent(new Event("change", { bubbles: true })); }, kg);
    await pg.waitForTimeout(400); await pg.evaluate((i) => document.getElementById(i).click(), id); await pg.waitForTimeout(400); };
  await carica(kgA, "cmpSaveA"); await carica(kgB, "cmpSaveB");
  await pg.evaluate(() => document.getElementById("cmpShow").click());
  await pg.waitForFunction(() => /PPV al recettore/.test((document.getElementById("cmpBody") || {}).innerText || ""), null, { timeout: 5000 }).catch(() => {});
  const r = await pg.evaluate(() => { const celle = [...document.querySelectorAll("#cmpBody > div > div")];
    const i = celle.findIndex((c) => c.textContent.trim() === "PPV al recettore"); if (i < 0) return null;
    const verde = (c) => /102, 187, 106|#66bb6a/i.test(c.getAttribute("style") || "") || getComputedStyle(c).color === "rgb(102, 187, 106)";
    return { a: celle[i + 1].textContent.replace(/\s+/g, " "), b: celle[i + 2].textContent.replace(/\s+/g, " "), verdeA: verde(celle[i + 1]), verdeB: verde(celle[i + 2]) }; });
  await ctx.close();
  return r;
}
const c1 = await confronto(5, 200);
if (!c1) nonMisurati.push("5 contro 200 kg: la riga della PPV non è comparsa");
else {
  dice(/SUPERA/.test(c1.b) && !/SUPERA/.test(c1.a), "⛔ 5 kg contro 200 kg: la colonna oltre il limite dice «SUPERA», l'altra no", JSON.stringify(c1));
  dice(c1.verdeA && !c1.verdeB, "e il verde (la migliore) va alla colonna sotto il limite", JSON.stringify(c1));
}
const c2 = await confronto(180, 200);
if (!c2) nonMisurati.push("180 contro 200 kg: la riga della PPV non è comparsa");
else {
  dice(/SUPERA/.test(c2.a) && /SUPERA/.test(c2.b), "180 kg contro 200 kg: tutt'e due SUPERANO, e tutt'e due lo dicono", JSON.stringify(c2));
  dice(!c2.verdeA && !c2.verdeB, "⛔ e nessuna delle due va in verde: la più bassa delle due oltre il limite non è «la migliore»", JSON.stringify(c2));
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 5;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato PPV nel confronto A/B di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: con la forma vecchia il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
