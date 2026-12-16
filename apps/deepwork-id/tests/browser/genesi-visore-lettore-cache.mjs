/* GENESI — IL LETTORE DELLE NUVOLE PRENDE I SUOI FILE DA DOVE È ARRIVATA LA PAGINA (16/12).
     node genesi-visore-lettore-cache.mjs [--porta=9408]
     node genesi-visore-lettore-cache.mjs --controprova   (il worker non passa l'origine al lavoratore: DEVE cadere)

   PERCHÉ ESISTE. Genesi apre la pagina dalla RETE se risponde entro 3 secondi, se no dalla CACHE, e i moduli di quella
   pagina vengono dallo stesso posto (`genesi-sw.js`, la mappa `origine`): così con un segnale debole, in cava, non si
   aspetta la rete per ogni file. Dal 16/12 il visore legge le nuvole in un LAVORATORE a parte (`nuvola-lettore.js`), e
   un lavoratore per il service worker è un cliente NUOVO, che nella mappa non c'era: i suoi file andavano in rete senza
   limite d'attesa anche con la pagina aperta dalla cache. Il visore aspettava 8 secondi il lavoratore e poi leggeva da
   solo. Trovato da una revisione indipendente del codice, corretto lo stesso giorno: il lavoratore eredita l'origine
   della pagina che lo crea.
   LA SCENA: Genesi aperta una volta con la rete (il worker è attivo e ha la sua copia), poi la rete diventa LENTA —
   ogni richiesta risponde dopo 20 secondi — e si riapre il visore, che quindi arriva dalla cache.
   LE DOMANDE:
     · il worker controlla la pagina, e con la rete lenta il visore si apre dalla cache in meno di 10 s (se no la scena
       non è quella da misurare: NON MISURATO);
     · ⛔ una nuvola piccola si legge in meno di 4 secondi — metà degli 8 che il visore concede al lavoratore prima di
       leggere da solo. Misurato: 134 ms con la correzione, 8.083 ms senza;
     · ⛔ e mentre la legge nessun file va chiesto alla rete (senza la correzione ci andava `pointcloud.js`, chiesto dal
       lavoratore);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9408;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const LENTEZZA = 20000;

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il lavoratore che non eredita da dove è arrivata la pagina */
const DIFETTI = [["apps/genesi/genesi-sw.js", "  if (e.request.destination === 'worker' && e.resultingClientId) origine.set(e.resultingClientId, origine.get(e.clientId) || 'rete');\n", ""]];
const colpiti = new Set();
let lenta = false; const inRete = [];
const srv = createServer(async (q, s) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  let p = join(R, u);
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  if (lenta) { inRete.push(u.split("/").pop()); await new Promise((r) => setTimeout(r, LENTEZZA)); }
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
const SEGNO = join(R, "__genesi-lettore-cache-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-lettore-cache-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--no-proxy-server"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: il lettore delle nuvole prende i suoi file da dove è arrivata la pagina${CONTROPROVA ? " · controprova" : ""} ════════`);
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const errori = [];
const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await ctx.route("https://**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "load" });
/* il worker si aspetta chiedendolo, non con un'attesa fissa */
let attivo = false;
for (let i = 0; i < 60 && !attivo; i++) {
  attivo = await pg.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return !!(r && r.active && r.active.state === "activated"); }).catch(() => false);
  if (!attivo) await pg.waitForTimeout(500);
}
if (attivo) {
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" });
  await pg.waitForTimeout(1000);
}
const controllata = attivo && await pg.evaluate(() => !!navigator.serviceWorker.controller).catch(() => false);
if (!controllata) nonMisurati.push(`il worker di Genesi non controlla il visore (attivo: ${attivo}): senza di lui non c'è la scena da misurare`);
else {
  lenta = true;
  const t0 = Date.now();
  const aperta = await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded", timeout: 15000 }).then(() => true, () => false);
  const msPagina = Date.now() - t0;
  const pronta = aperta && await pg.waitForFunction(() => document.getElementById("file") && document.getElementById("info"), null, { timeout: 5000 }).then(() => true, () => false);
  console.log(`  [misura] con la rete lenta (${LENTEZZA / 1000} s per risposta) il visore si apre in ${msPagina} ms`);
  if (!pronta || msPagina > 10000) nonMisurati.push(`con la rete lenta il visore non si è aperto dalla cache in 10 s (${msPagina} ms, pronto: ${pronta})`);
  else {
    /* il controllo d'aggiornamento del worker, chiesto all'apertura, finisce in rete: non è il lettore, e si toglie */
    await pg.waitForTimeout(1000); inRete.length = 0;
    const F = join(tmpdir(), `genesi-lettore-cache-${process.pid}.xyz`);
    writeFileSync(F, Array.from({ length: 120 }, (_, i) => `${(i % 12) * 0.5} ${Math.floor(i / 12) * 0.5} ${(i % 5) * 0.2}`).join("\n"));
    const t1 = Date.now();
    await pg.setInputFiles("#file", F);
    const letto = await pg.waitForFunction(() => /Elementi\s*120\b/.test(document.getElementById("info").innerText), null, { timeout: 15000 }).then(() => true, () => false);
    const msLettura = Date.now() - t1;
    const chiesti = inRete.slice();
    try { unlinkSync(F); } catch (e) {}
    console.log(`  [misura] la nuvola da 120 punti arriva in ${msLettura} ms; chiesti alla rete mentre la legge: ${chiesti.join(", ") || "niente"}`);
    dice(letto && msLettura < 4000, `⛔ con la pagina aperta dalla cache la nuvola si legge in meno di 4 s (${msLettura} ms): il lavoratore non aspetta la rete`, letto ? msLettura : "non letta");
    dice(chiesti.length === 0, `⛔ e mentre la legge nessun file va chiesto alla rete`, chiesti.join(", "));
  }
}
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close();

const ATTESE = 3;
console.log(`\nRisultato lettore delle nuvole dalla cache: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
let uscita;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); uscita = 2; }
else if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: col lavoratore che non eredita l'origine cadono le due righe della lettura ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  uscita = buona ? 0 : 1;
} else uscita = ok + ko !== ATTESE ? 2 : (ko ? 1 : 0);
/* le risposte lente ancora appese tengono vivo il server: si esce senza aspettarle */
process.exit(uscita);
