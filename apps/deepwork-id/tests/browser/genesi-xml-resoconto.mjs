/* GENESI — IL RESOCONTO DELL'IMPORT XML CON GLI AVVISI RESTA SOTTO IL BOTTONE (16/12).
     node genesi-xml-resoconto.mjs [--porta=9573]
     node genesi-xml-resoconto.mjs --controprova   (il riquadro non si scrive: DEVE cadere)

   PERCHÉ ESISTE. Misurato a 360 px: con due campi illeggibili, un tempo senza foro e un foro senza posizione il
   messaggio dell'import è lungo 286 caratteri, e il toast lo tiene 4,2 secondi — a lettura normale ne servono circa 15.
   Le note «⚠» sono proprio la parte da leggere. Dal 16/12 restano in `#d2-xml-import-esito`, come per l'import DXF.
   LE DOMANDE, su un piano ESPORTATO DALLA PAGINA:
     · il piano sano non lascia nessun riquadro (niente da avvisare);
     · il piano rovinato lascia il riquadro, e CINQUE SECONDI DOPO — col toast già sparito — dice ancora la spalla;
     · e un avviso per riga;
     · un import fallito dopo toglie il resoconto di quello prima;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9573;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il resoconto non resta sotto il bottone */
const DIFETTI = [["apps/genesi/genesi.html", "      if(_b) _b.innerHTML = /⚠/.test(_m) ?", "      if(false) _b.innerHTML = /⚠/.test(_m) ?"]];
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-xml-resoconto-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-xml-resoconto-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-proxy-server"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: il resoconto dell'import XML con gli avvisi resta${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 360, height: 780 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 15000 }).catch(() => null), pg.evaluate(() => document.getElementById("btn-innesco-xml").click())]);
const xml = dl ? readFileSync(await dl.path(), "utf8") : "";
const riquadro = () => pg.evaluate(() => { const e = document.getElementById("d2-xml-import-esito"); return e ? { testo: e.innerText, righe: e.querySelectorAll("br").length } : null; });
if (!/<MeshBurden\b[^>]*>[\d.]+<\/MeshBurden>/.test(xml) || !(await riquadro())) nonMisurati.push(`il piano esportato non porta la spalla da rovinare, o il riquadro non c'è (${xml.length} caratteri)`);
else {
  const DIR = mkdtempSync(join(tmpdir(), "genesi-xml-resoconto-"));
  const importa = async (nome, testo) => { const F = join(DIR, nome + ".xml"); writeFileSync(F, testo); await pg.setInputFiles("#fileXmlIn", F); await pg.waitForTimeout(700); try { unlinkSync(F); } catch (e) {} };
  await importa("sano", xml);
  const r0 = await riquadro();
  dice(r0.testo.trim() === "", "il piano sano non lascia nessun riquadro", r0.testo);
  await importa("rovinato", xml.replace(/(<MeshBurden\b[^>]*>)[^<]*/, "$1abc").replace(/(<HoleDiameter\b[^>]*>)[^<]*/, "$1—"));
  await pg.waitForTimeout(5000);
  const visibile = await pg.evaluate(() => document.getElementById("toast").classList.contains("show"));
  const r1 = await riquadro();
  dice(!visibile && /la spalla del file \(«abc»\) non si legge/.test(r1.testo), `⛔ cinque secondi dopo, col toast sparito (${visibile ? "ancora visibile" : "sparito"}), il riquadro dice ancora la spalla`, r1.testo);
  dice(r1.righe >= 1 && /Piano XML importato/.test(r1.testo), `e un avviso per riga (${r1.righe} a capo)`, JSON.stringify(r1));
  await importa("non-xml", "<questo non è XML");
  const r2 = await riquadro();
  dice(r2.testo.trim() === "", "un import fallito dopo toglie il resoconto di quello prima", r2.testo);
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 5;
console.log(`\nRisultato resoconto dell'import XML di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le due righe sul riquadro scritto; il riquadro vuoto (sano, e dopo un fallimento) resta vuoto anche col difetto */
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: senza il riquadro cadono le due righe che lo leggono ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
