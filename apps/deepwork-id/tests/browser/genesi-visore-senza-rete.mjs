/* GENESI — IL VISORE DEL RILIEVO SI APRE SENZA RETE ANCHE LA PRIMA VOLTA (12/12).
     node genesi-visore-senza-rete.mjs [--porta=9945]
     node genesi-visore-senza-rete.mjs --controprova   (il visore tolto dai file tenuti per la cava: DEVE cadere)

   PERCHÉ ESISTE. Genesi tiene una copia dei suoi file per lavorare senza rete (`genesi-sw.js`, l'elenco `CORE`). Il
   visore del rilievo è una pagina a parte (`nuvola-poc.html`, col lettore `pointcloud.js`) e non era nell'elenco: chi
   l'aveva installata e non aveva mai aperto il visore con la rete, in cava lo toccava e riceveva la pagina principale di
   Genesi — il ripiego della navigazione — senza una parola. Misurato il 12/12: titolo «Deepwork Genesi — Simulatore di
   volate» sull'indirizzo del visore, nessun bottone «Carica 3D».
   LE DOMANDE, aperta Genesi una volta con la rete e mai il visore:
     · il worker è attivo e la pagina è sua (se no la scena non è quella da misurare: NON MISURATO);
     · senza rete l'indirizzo del visore apre il VISORE (c'è «Carica 3D»), non la pagina principale;
     · e senza rete il visore legge davvero un file (lettore e moduli che importa ci sono tutti);
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9945;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il visore fuori dall'elenco */
const DIFETTI = [["apps/genesi/genesi-sw.js", "  './nuvola-poc.html',\n  './pointcloud.js',\n", ""]];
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
const SEGNO = join(R, "__genesi-senza-rete-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-senza-rete-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--no-proxy-server"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: il visore del rilievo si apre senza rete anche la prima volta${CONTROPROVA ? " · controprova" : ""} ════════`);
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const errori = [];
const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push("genesi: " + e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await ctx.route("https://**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "load" });
/* il worker si aspetta chiedendolo, non con un'attesa fissa (e non con un waitForFunction asincrono, che passa sempre) */
let attivo = false;
for (let i = 0; i < 60 && !attivo; i++) {
  attivo = await pg.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return !!(r && r.active && r.active.state === "activated"); }).catch(() => false);
  if (!attivo) await pg.waitForTimeout(500);
}
const inCache = attivo ? await pg.evaluate(async () => { const out = []; for (const n of await caches.keys()) { const c = await caches.open(n); for (const q of await c.keys()) out.push(new URL(q.url).pathname); } return out; }) : [];
if (!attivo) nonMisurati.push("il worker di Genesi non si è attivato in 30 s: senza di lui non c'è una copia da misurare");
else {
  dice(attivo && inCache.some((x) => x.endsWith("/genesi.html")), `aperta Genesi con la rete, il worker è attivo e ha la sua copia`, inCache.length + " file");
  await ctx.setOffline(true);
  const v = await ctx.newPage(); v.on("pageerror", (e) => errori.push("visore: " + e.message));
  await v.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" }).catch(() => {});
  const visore = await v.waitForFunction(() => document.getElementById("file") && document.getElementById("info"), null, { timeout: 8000 }).then(() => true, () => false);
  dice(visore, `⛔ senza rete l'indirizzo del visore apre il VISORE (c'è «Carica 3D»), non la pagina principale di Genesi`, await v.title().catch(() => "?"));
  if (visore) {
    const nuvola = Array.from({ length: 120 }, (_, i) => `${(i % 12) * 0.5} ${Math.floor(i / 12) * 0.5} ${(i % 5) * 0.2}`).join("\n");
    await v.setInputFiles("#file", { name: "rilievo.xyz", mimeType: "text/plain", buffer: Buffer.from(nuvola) });
    const letto = await v.waitForFunction(() => /Elementi\s*120\b/.test(document.getElementById("info").innerText), null, { timeout: 8000 }).then(() => true, () => false);
    dice(letto, `⛔ e senza rete il visore legge davvero un file (120 punti): lettore e moduli ci sono tutti`, await v.evaluate(() => (document.getElementById("err").innerText + " | " + document.getElementById("info").innerText).replace(/\n/g, " ")).catch(() => "?"));
  } else dice(false, `⛔ e senza rete il visore legge davvero un file (120 punti): lettore e moduli ci sono tutti`, "il visore non si è aperto");
}
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato visore senza rete di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 2 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: col visore fuori dalla copia cadono le due righe senza rete ✔" : `✗ CONTROPROVA FALLITA: attesi 2 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
