/* GENESI — UN NOME CON DENTRO DEL CODICE RESTA TESTO, DOVUNQUE LO SI MOSTRI (10/12).
   ─────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-nomi-ostili.mjs [--porta=9935]
     node genesi-nomi-ostili.mjs --controprova   (toglie l'escape in tre elenchi: DEVE cadere)

   PERCHÉ ESISTE. I nomi che Genesi mostra arrivano da fuori: una volata importata da un file, un CSV di referti, un
   nome scritto a mano. Se uno contiene `<img onerror=…>`, la pagina deve mostrarlo come TESTO. Provato il 10/12 su
   tutti i posti dove i nomi salvati compaiono — Home (volate e rilievi), riconciliazione (nome, nota, valore scritto),
   legge di sito (nome e provenienza di un referto), confronto (il nome dell'esplosivo, che può arrivare com'è da un file
   importato, entrava SENZA escape — corretto il 10/12), e il messaggio all'apertura di una volata: nessuno
   eseguiva niente. Non c'era nessun banco a dirlo, e una regressione qui sarebbe un difetto di sicurezza.

   LE DOMANDE, a 1366×860, con un nome ostile in ogni elenco salvato:
     · in ognuno dei quattro posti (Home, riconciliazione, legge di sito, volata aperta) non si esegue niente e non
       nasce nessun elemento dal testo; il nome si legge com'è stato scritto;
     · ⏱️ 19/12: il fronte salvato per Sentinella, che torna dentro un ATTRIBUTO (`value="…"`): lì il nome si rompe
       con la virgoletta, non con il `<` — e la finestra si apre solo a volata aperta, quindi la si guarda per ultima;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9935;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — l'escape tolto nei tre elenchi */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `">'+_rEsc(_rv.nome)+'</b><small>'`, `">'+_rv.nome+'</b><small>'`],
  [PAGINA, `'+_rEsc(nomeRiconciliazione(r))+'</b>`, `'+nomeRiconciliazione(r)+'</b>`],
  [PAGINA, `'+_rEsc(p.nome||('referto '+(i+1)))+'</b> '`, `'+(p.nome||('referto '+(i+1)))+'</b> '`],
  [PAGINA, "const _cmpTesto=(t)=> (t===null||t===undefined||String(t).trim()==='') ? '—' : _rEsc(String(t));", "const _cmpTesto=(t)=> t;"],
  [PAGINA, `<input id="sent-fronte" type="text" value="'+_rEsc(fronte)+'"`, `<input id="sent-fronte" type="text" value="'+fronte+'"`],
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
const SEGNO = join(R, "__genesi-nomi-ostili-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-nomi-ostili-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: i nomi ostili restano testo${CONTROPROVA ? " · controprova" : ""} ════════`);
const V = (k) => `<img src=x onerror="window.__xss=(window.__xss||[]).concat('${k}')"><b class="xssB">${k}</b>`;
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media",
  bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const LS = {
  genesiVolate: JSON.stringify([{ id: "v1", nome: V("volata"), data: "2026-07-12", sintesi: V("sintesi"), design: D }]),
  genesiRicon: JSON.stringify([{ ts: "2026-08-20 10:19", nome: V("ricon"), prev: { x50: 30 }, real: { x50: 28, fly: V("fly"), note: V("nota") } }]),
  genesiSito: JSON.stringify({ usa: true, punti: [{ d: 120, w: 50, ppv: 9, fonte: "mano", ts: "2026-06-02", nome: V("referto") }, { d: 260, w: 55, ppv: 3, fonte: V("fonte"), ts: "2026-06-14", nome: "B" }, { d: 430, w: 48, ppv: 1.4, fonte: "csv", ts: "2026-06-30", nome: "C" }] }),
  genesiCmpA: JSON.stringify({ ts: "2026-08-01", kpi: { setup: V("esplosivo"), maglia: "Rettangolare", ppv: 3 } }),
  genesiCmpB: JSON.stringify({ ts: "2026-08-02", kpi: { setup: "ANFO", maglia: "Rettangolare", ppv: 4 } }),
  /* ⏱️ 19/12: il fronte scritto per Sentinella torna dentro un ATTRIBUTO (`value="…"`): lì a rompere è la virgoletta */
  genesiSent: JSON.stringify({ fronte: V("fronte") }),
  genesiNuvole: JSON.stringify([{ id: "n1", nome: V("nuvola"), data: "2026-05-01", punti: 1000, volume: V("volume") }]),
};
const errori = [];
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((x) => { localStorage.setItem("genesiDisclaimerV1", "1"); for (const [k, v] of Object.entries(x)) localStorage.setItem(k, v); }, LS);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash") && document.querySelector("#hgVolate .hg-item"), null, { timeout: 20000 }).catch(() => {});
await pg.waitForTimeout(500);
const leggi = (sel) => pg.evaluate((s) => { const el = document.querySelector(s); return { eseguiti: (window.__xss || []).slice(), elementi: document.querySelectorAll(".xssB").length, testo: el ? el.innerText : "" }; }, sel);
const giudica = (dove, r, parola) => dice(r.eseguiti.length === 0 && r.elementi === 0 && r.testo.includes(`<b class="xssB">${parola}</b>`),
  `⛔ ${dove}: niente eseguito, nessun elemento nato dal testo, il nome si legge com'è scritto`, JSON.stringify({ eseguiti: r.eseguiti, elementi: r.elementi, testo: r.testo.slice(0, 120) }));
giudica("Home", await leggi("#hgVolate"), "volata");
for (const [ap, md, dove, parola] of [["riconOpen", "#riconModal", "riconciliazione", "ricon"], ["sitoOpen", "#sitoModal", "legge di sito", "referto"], ["cmpShow", "#cmpModal", "confronto A/B (il nome dell'esplosivo)", "esplosivo"]]) {
  await pg.evaluate((i) => { const x = document.getElementById(i); if (x) x.click(); }, ap); await pg.waitForTimeout(500);
  giudica(dove, await leggi(md), parola);
  await pg.evaluate(() => { for (const m of document.querySelectorAll(".gmodal")) m.style.display = "none"; });
}
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); }); await pg.waitForTimeout(700);
giudica("la volata aperta (il suo messaggio)", await leggi("#toast"), "volata");
/* la finestra per Sentinella (serve la pianta, quindi a volata aperta): il fronte salvato torna nel campo com'era */
await pg.evaluate(() => { const x = document.getElementById("sentOpen"); if (x) x.click(); }); await pg.waitForTimeout(500);
const rs = await pg.evaluate(() => { const m = document.getElementById("sentModal"), i = document.getElementById("sent-fronte");
  return { aperta: !!m && getComputedStyle(m).display !== "none", eseguiti: (window.__xss || []).slice(), elementi: document.querySelectorAll(".xssB").length, valore: i ? i.value : null }; });
if (!rs.aperta) nonMisurati.push("la finestra per Sentinella non si è aperta");
else dice(rs.eseguiti.length === 0 && rs.elementi === 0 && rs.valore === V("fronte"),
  "⛔ Manda a Sentinella (il fronte salvato, dentro un attributo): niente eseguito, nessun elemento nato dal testo, il campo lo riporta com'è scritto", JSON.stringify(rs));
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 7;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato nomi ostili in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= 3 && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: senza l'escape il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
