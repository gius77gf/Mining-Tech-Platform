/* GENESI — «LEGGI IL CONSUNTIVO DA CAMPO (ORGANIZZAZIONE)»: L'UNICO BOTTONE DI GENESI CHE NESSUN BANCO PREMEVA.
     node genesi-consuntivo-da-organizzazione.mjs [--porta=8975]
     node genesi-consuntivo-da-organizzazione.mjs --controprova   (rimette i difetti: DEVE cadere)

   Nato il 14/12 da un censimento: dei 108 bottoni con un `id` nella pagina di Genesi, otto non erano nominati da
   nessun banco; sette aprono un campo file, e quei campi i banchi li usano già (`fileIn`, `dxfImportFile`,
   `sigFile`, `sitoFile`, `meshIn`, e `btnExport`). Restava questo, che c'è solo collegati all'organizzazione e legge
   da Campo il piano di carico con le cariche reali. Il banco finge il collegamento (`GDB.pianoCampo` sostituito) e
   prova le quattro strade: Campo non risponde, Campo non ha un piano, il piano c'è ma nessuno ha registrato le
   cariche, e il piano con le cariche. La domanda è sempre la stessa: il messaggio dice la cosa VERA? Un errore di
   lettura non è «nessun piano», e un piano senza cariche non è «consuntivo letto». */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8975;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  /* una lettura fallita finisce nel ramo «nessun piano»: il fochino crede che in Campo non ci sia niente */
  [PAGINA, `  if(righe===null){ toast('Campo non si è potuto leggere`, `  if(false){ toast('Campo non si è potuto leggere`],
  /* un piano senza nessuna carica registrata viene annunciato come consuntivo letto */
  [PAGINA, `  toast(_ricCampo.foriReg\n    ? 'Consuntivo letto da Campo: '`, `  toast(true\n    ? 'Consuntivo letto da Campo: '`],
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

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID. */
const SEGNO = join(R, "__genesi-consuntivo-org-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-consuntivo-org-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(500);
await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]');
await pg.waitForTimeout(600);
await pg.click("#riconOpen");
await pg.waitForTimeout(200);

/* il bottone c'è solo collegati: lo si mostra come fa la pagina in modalità «live», e lo si preme davvero */
const premi = async (risposta) => {
  await pg.evaluate((r) => {
    const G = window.__genesi.GDB;
    G.pianoCampo = async () => { if (r === "errore") throw new Error("rete"); return r; };
    document.getElementById("riconCampoOrg").style.display = "";
    const t = document.getElementById("toast"); if (t) t.textContent = "";
  }, risposta);
  await pg.click("#riconCampoOrg");
  await pg.waitForTimeout(300);
  return pg.evaluate(() => ({ toast: (document.getElementById("toast") || {}).textContent || "",
    corpo: (document.getElementById("riconBody") || {}).innerText || "" }));
};

console.log(`\n════════ Genesi: il consuntivo letto da Campo (organizzazione)${CONTROPROVA ? " · controprova" : ""} ════════`);
const visibile = await pg.evaluate(() => !!document.getElementById("riconCampoOrg"));
dice(visibile, "il bottone «Leggi il consuntivo da Campo (organizzazione)» c'è nella riconciliazione");

const e = await premi("errore");
dice(/Campo non si è potuto leggere/.test(e.toast) && !/nessun piano/.test(e.toast),
  "⛔ se Campo non risponde lo dice — non «in Campo non c'è nessun piano»", e.toast);
dice(!/Consuntivo di carico — da Campo/.test(e.corpo) || !/Campo \(organizzazione\)/.test(e.corpo), "e il riquadro non mostra un consuntivo che non c'è", e.corpo.slice(0, 200));

const v = await premi([]);
dice(/nessun piano di carico/.test(v.toast), "Campo risponde ma il piano non c'è: dice dove caricarlo", v.toast);

const senza = await premi([{ foro: 1, prog: 58, idForo: "f1-1" }, { foro: 2, prog: 58, idForo: "f1-2" }]);
dice(/Piano letto da Campo \(2 fori\), ma nessuna carica reale è ancora registrata/.test(senza.toast),
  "⛔ il piano c'è ma nessuno ha registrato le cariche: non lo annuncia come consuntivo letto", senza.toast);
dice(/Campo \(organizzazione\)/.test(senza.corpo) && /0 \/ 2/.test(senza.corpo), "e il riquadro dice 0 fori registrati su 2", senza.corpo.slice(0, 300));

const pieno = await premi([{ foro: 1, prog: 58, reale: 60, idForo: "f1-1" }, { foro: 2, prog: 58, reale: 55, idForo: "f1-2" }]);
dice(/Consuntivo letto da Campo: 2 fori, 115 kg reali/.test(pieno.toast), "con le cariche: «2 fori, 115 kg reali»", pieno.toast);
dice(/2 \/ 2/.test(pieno.corpo) && /115 kg/.test(pieno.corpo), "e il riquadro mostra i fori registrati e la carica reale", pieno.corpo.slice(0, 300));
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = 9;
console.log(`\nRisultato consuntivo da Campo (organizzazione): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0;
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo)`);
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade" : "✗ CONTROPROVA FALLITA: il banco non distingue");
  process.exit(buona ? 0 : 3);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
