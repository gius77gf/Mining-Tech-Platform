/* GENESI — UN CAMPO DEL PIANO XML SCRITTO MA ILLEGGIBILE SI DICE (16/12).
     node genesi-xml-campi-illeggibili.mjs [--porta=9565]
     node genesi-xml-campi-illeggibili.mjs --controprova   (le frasi non entrano nel messaggio: DEVE cadere)

   PERCHÉ ESISTE. Un `<MeshBurden>abc</MeshBurden>` faceva tenere la spalla di prima, e il messaggio diceva «B 3,50» come
   se l'avesse letta dal file. Dal 16/12 il messaggio lo dice (`fraseCampiXmlIlleggibili`).
   LE DOMANDE, su un piano ESPORTATO DALLA PAGINA (non scritto a mano):
     · il piano sano rientra senza avvisi «non si legge»;
     · rovinati spalla e diametro, i valori di prima restano (non diventano zero né un limite);
     · e il messaggio dice la spalla, col testo del file e il valore che resta;
     · e il diametro;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9565;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — le frasi dei campi illeggibili non entrano nel messaggio */
const DIFETTI = [["apps/genesi/genesi.html", "      _strettiXml.push(...fraseCampiXmlIlleggibili([", "      [].push(...fraseCampiXmlIlleggibili(["]];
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
const SEGNO = join(R, "__genesi-xml-campi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-xml-campi-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: un campo del piano XML scritto ma illeggibile si dice${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} window.__msg = [];
  document.addEventListener("DOMContentLoaded", () => { const t = document.getElementById("toast"); if (t) new MutationObserver(() => { if (t.textContent) window.__msg.push(t.textContent); }).observe(t, { childList: true, characterData: true, subtree: true }); }); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 15000 }).catch(() => null), pg.evaluate(() => document.getElementById("btn-innesco-xml").click())]);
const xml = dl ? readFileSync(await dl.path(), "utf8") : "";
if (!/<MeshBurden\b[^>]*>[\d.]+<\/MeshBurden>/.test(xml) || !/<HoleDiameter\b[^>]*>[\d.]+<\/HoleDiameter>/.test(xml)) nonMisurati.push(`il piano esportato non porta spalla e diametro da rovinare (${xml.length} caratteri)`);
else {
  const DIR = mkdtempSync(join(tmpdir(), "genesi-xml-campi-"));
  const importa = async (nome, testo) => {
    const F = join(DIR, nome + ".xml"); writeFileSync(F, testo);
    await pg.evaluate(() => { window.__msg.length = 0; });
    await pg.setInputFiles("#fileXmlIn", F);
    await pg.waitForFunction(() => window.__msg.some((m) => /Piano XML importato|Import XML fallito/.test(m)), null, { timeout: 20000 }).catch(() => {});
    try { unlinkSync(F); } catch (e) {}
    return pg.evaluate(() => ({ B: window.__genesi.D2.B, diam: window.__genesi.D2.diam, msg: window.__msg.filter((m) => /Piano XML|Import XML/.test(m)).slice(-1)[0] || "" }));
  };
  const sano = await importa("sano", xml);
  dice(/Piano XML importato/.test(sano.msg) && !/non si legge/.test(sano.msg), "il piano sano rientra senza avvisi «non si legge»", sano.msg);
  /* valori diversi da quelli del file, perché «resta quello di prima» si veda */
  await pg.evaluate(() => { window.__genesi.D2.B = 3.25; window.__genesi.D2.diam = 102; });
  const rotto = await importa("rovinato", xml.replace(/(<MeshBurden\b[^>]*>)[^<]*(<\/MeshBurden>)/, "$1abc$2").replace(/(<HoleDiameter\b[^>]*>)[^<]*(<\/HoleDiameter>)/, "$1—$2"));
  dice(rotto.B === 3.25 && rotto.diam === 102, `rovinati spalla e diametro, restano i valori di prima (B ${rotto.B}, diametro ${rotto.diam})`, JSON.stringify(rotto));
  dice(/la spalla del file \(«abc»\) non si legge: resta 3,25\sm/.test(rotto.msg), "⛔ e il messaggio dice la spalla, col testo del file e il valore che resta", rotto.msg);
  dice(/il diametro del file \(«—»\) non si legge: resta 102\smm/.test(rotto.msg), "⛔ e il diametro", rotto.msg);
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 5;
console.log(`\nRisultato campi illeggibili del piano XML di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le due frasi; i valori che restano non dipendono dal messaggio, e il piano sano non ne ha */
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: senza le frasi cadono la spalla e il diametro ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
