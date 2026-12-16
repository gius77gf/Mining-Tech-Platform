/* GENESI — UN PIANO XML CON UN RITARDO MANCANTE NON CAPOVOLGE IL VERSO DI SPARO (16/12).
     node genesi-xml-ritardi-mancanti.mjs [--porta=9497]
     node genesi-xml-ritardi-mancanti.mjs --controprova   (il ritardo mancante torna a valere 0 ms: DEVE cadere)

   PERCHÉ ESISTE. L'import del piano d'innesco XML leggeva il tempo di un foro con `parseFloat(Delay||'0')`: un foro
   SENZA `<Delay>` valeva 0 ms, e il verso di sparo si decide dai tempi dei due estremi della fila. Misurato il 16/12 su
   una volata che parte da DESTRA: tolto il `<Delay>` al foro più a sinistra (462 ms), il verso diventava SINISTRA e 11
   fori restavano «ritardi a mano», col messaggio «piano importato». Ora un ritardo mancante «non si sa» (`versoDaPiano`).
   LE DOMANDE, su un piano ESPORTATO DALLA PAGINA (non scritto a mano):
     · il piano sano rientra col suo verso, senza avvisi sui ritardi;
     · tolto il ritardo al foro che spara per ultimo, il verso resta quello del file e nessun foro diventa «a mano»;
     · e il messaggio dice che a un foro manca il ritardo;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9497;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il tempo mancante torna a valere 0 */
const DIFETTI = [["apps/genesi/genesi.html", "t:Number.isFinite(_t)?_t:null }; }).filter(o=>o.x!==null && o.y!==null);", "t:Number.isFinite(_t)?_t:0 }; }).filter(o=>o.x!==null && o.y!==null);"]];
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
const SEGNO = join(R, "__genesi-xml-ritardi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-xml-ritardi-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: un piano XML con un ritardo mancante non capovolge il verso di sparo${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} window.__msg = [];
  document.addEventListener("DOMContentLoaded", () => { const t = document.getElementById("toast"); if (t) new MutationObserver(() => { if (t.textContent) window.__msg.push(t.textContent); }).observe(t, { childList: true, characterData: true, subtree: true }); }); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
/* una volata che parte da DESTRA, esportata dalla pagina */
await pg.evaluate(() => { window.__genesi.D2.dir = "dx"; document.getElementById("dB").dispatchEvent(new Event("change", { bubbles: true })); });
await pg.waitForTimeout(500);
const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 15000 }).catch(() => null), pg.evaluate(() => document.getElementById("btn-innesco-xml").click())]);
const xml = dl ? readFileSync(await dl.path(), "utf8") : "";
const fori = [...xml.matchAll(/<Hole\b[\s\S]*?<\/Hole>/g)].map((m) => m[0]);
const conPos = fori.map((h) => { const x = h.match(/<Position x="([\d.-]+)"/), d = h.match(/<Delay[^>]*>([^<]*)<\/Delay>/); return { h, x: x ? +x[1] : NaN, t: d ? +d[1] : NaN }; });
const minx = Math.min(...conPos.map((o) => o.x)), ultimo = conPos.find((o) => o.x <= minx + 0.01);
if (fori.length < 6 || !ultimo || !(ultimo.t > 0)) nonMisurati.push(`il piano esportato non è una volata da destra con il foro più a sinistra in ritardo (${fori.length} fori, foro di sinistra a ${ultimo ? ultimo.t : "?"} ms)`);
else {
  const DIR = mkdtempSync(join(tmpdir(), "genesi-xml-ritardi-"));
  const importa = async (nome, testo) => {
    const F = join(DIR, nome + ".xml"); writeFileSync(F, testo);
    await pg.evaluate(() => { window.__msg.length = 0; window.__genesi.D2.dir = "sx"; });
    await pg.setInputFiles("#fileXmlIn", F);
    await pg.waitForFunction(() => window.__msg.some((m) => /Piano XML importato|Import XML fallito/.test(m)), null, { timeout: 20000 }).catch(() => {});
    try { unlinkSync(F); } catch (e) {}
    return pg.evaluate(() => ({ dir: window.__genesi.D2.dir, msg: window.__msg.filter((m) => /Piano XML|Import XML/.test(m)).slice(-1)[0] || "", aMano: window.__genesi.D2.holes.filter((h) => h.tMano != null).length }));
  };
  const sano = await importa("sano", xml);
  dice(sano.dir === "dx" && !/senza un ritardo/.test(sano.msg), `il piano sano rientra col suo verso (${sano.dir}), senza avvisi sui ritardi`, JSON.stringify(sano));
  const rotto = await importa("senza-ritardo", xml.replace(ultimo.h, ultimo.h.replace(/<Delay[^>]*>[^<]*<\/Delay>/, "")));
  dice(rotto.dir === "dx" && rotto.aMano === 0, `⛔ tolto il ritardo al foro che spara per ultimo, il verso resta «dx» e nessun foro diventa «a mano» (verso ${rotto.dir}, a mano ${rotto.aMano})`, JSON.stringify(rotto));
  dice(/1 foro senza un ritardo che si legga: il verso di sparo viene dagli altri/.test(rotto.msg), `⛔ e il messaggio dice che a un foro manca il ritardo`, rotto.msg);
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato ritardi mancanti nel piano XML di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono il verso (diventa sx, con 11 ritardi a mano) e il messaggio (lo zero non manca: c'è) */
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: col ritardo mancante a 0 ms cadono il verso e il messaggio ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
