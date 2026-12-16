/* GENESI — IL SUONO SPENTO RESTA SPENTO (16/12).
     node genesi-suono-ricordato.mjs [--porta=9483]
     node genesi-suono-ricordato.mjs --controprova   (la scelta non salvata: DEVE cadere)

   PERCHÉ ESISTE. Nello schermo 3D la casella «Boato + scossa camera» accende il suono degli scoppi. Tornava accesa a
   ogni apertura di Genesi: chi la spegne in ufficio doveva rispegnerla ogni volta. Dal 16/12 la scelta si ricorda.
   LE DOMANDE: di serie il suono è acceso (chi non ha mai scelto niente non vede cambiare nulla); spento e ricaricata
   la pagina, resta spento — casella e livello; riacceso e ricaricata, resta acceso; nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9483;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la scelta che non si salva */
const DIFETTI = [["apps/genesi/genesi.html", "try{ localStorage.setItem('genesiSuono', layers.lAudio?'1':'0'); }catch(e){}", ""]];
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
const SEGNO = join(R, "__genesi-suono-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-suono-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: il suono spento resta spento${CONTROPROVA ? " · controprova" : ""} ════════`);
const ctx = await b.newContext({ viewport: { width: 1100, height: 750 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
const apri = async () => {
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  const fine = Date.now() + 30000;
  while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
  await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(1200);
};
const stato = () => pg.evaluate(() => ({ casella: document.getElementById("lAudio").checked }));
await apri();
const s0 = await stato();
if (!(await pg.evaluate(() => !!document.getElementById("lAudio")))) nonMisurati.push("la casella del suono non c'è");
else {
  dice(s0.casella === true, `di serie il suono è acceso (chi non ha mai scelto niente non vede cambiare nulla)`, JSON.stringify(s0));
  await pg.evaluate(() => { const c = document.getElementById("lAudio"); c.checked = false; c.dispatchEvent(new Event("change", { bubbles: true })); });
  await apri();
  const s1 = await stato();
  dice(s1.casella === false, `⛔ spento e ricaricata la pagina, resta spento`, JSON.stringify(s1));
  await pg.evaluate(() => { const c = document.getElementById("lAudio"); c.checked = true; c.dispatchEvent(new Event("change", { bubbles: true })); });
  await apri();
  const s2 = await stato();
  dice(s2.casella === true, `riacceso e ricaricata, resta acceso`, JSON.stringify(s2));
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato suono ricordato in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cade: «resta spento». «Riacceso, resta acceso» passa anche senza salvare (acceso è il valore di serie) — giusto */
  const buona = colpiti.size === DIFETTI.length && ko === 1 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: con la scelta non salvata cade la riga «resta spento» ✔" : `✗ CONTROPROVA FALLITA: atteso 1 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
