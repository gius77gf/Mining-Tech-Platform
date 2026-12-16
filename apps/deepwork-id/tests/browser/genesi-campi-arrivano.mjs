/* GENESI — OGNI CAMPO DEL PANNELLO DEL PROGETTO 2D ARRIVA NELLO STATO DEL PROGETTO (16/12).
     node genesi-campi-arrivano.mjs [--porta=9595]
     node genesi-campi-arrivano.mjs --controprova   (due campi staccati: DEVONO cadere)

   PERCHÉ ESISTE. Contati il 16/12: dei 97 campi della pagina, 17 non li nominava nessun banco. Cambiati uno per uno
   aggiornavano tutti lo stato — ma un campo staccato dallo stato (si scrive, e il progetto non lo sa) non l'avrebbe
   visto nessuno, esattamente come un bottone staccato dal suo campo. Qui l'elenco NON è scritto a mano: sono tutti i
   campi dentro le etichette `.dc-f` del pannello, letti dalla pagina, così un campo nuovo entra da solo.
   LA DOMANDA, per ognuno: cambiato a un valore diverso e ammesso, lo stato del progetto (`D2`) cambia? */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9595;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — due campi staccati dallo stato del progetto */
const DIFETTI = [
  ["apps/genesi/genesi.html", "  if($('dRecNorma')) D2.recNorma = $('dRecNorma').value||D2.recNorma;", ""],
  ["apps/genesi/genesi.html", "  if($('dDeckStem')) D2.deckStem = valoreCampo(gvv('dDeckStem'), D2.deckStem, 0.3, 4);", ""],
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-campi-arrivano-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-campi-arrivano-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: ogni campo del pannello arriva nello stato del progetto${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
const ids = await pg.evaluate(() => [...document.querySelectorAll("label.dc-f input[id], label.dc-f select[id]")].map((e) => e.id));
if (ids.length < 30) nonMisurati.push(`trovati solo ${ids.length} campi nelle etichette .dc-f: il righello non guarda dove crede`);
else {
  const muti = [];
  for (const id of ids) {
    const r = await pg.evaluate((id) => {
      const snap = () => JSON.stringify(Object.fromEntries(Object.entries(window.__genesi.D2).filter(([, v]) => typeof v !== "object")));
      const prima = snap(), e = document.getElementById(id);
      if (e.tagName === "SELECT") { const o = [...e.options].map((x) => x.value).find((x) => x !== e.value); if (o == null) return "una sola voce"; e.value = o; }
      else if (e.type === "checkbox") e.checked = !e.checked;
      else { const v = parseFloat(String(e.value).replace(",", ".")) || 0, st = +e.step || 1, mn = e.min !== "" ? +e.min : -Infinity, mx = e.max !== "" ? +e.max : Infinity;
        let n = v + st * 2; if (n > mx) n = v - st * 2; if (n < mn) n = (mn + mx) / 2; e.value = String(Math.round(n * 100) / 100).replace(".", ","); }
      e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true }));
      return prima === snap() ? "lo stato non è cambiato" : "ok";
    }, id);
    if (r !== "ok") muti.push(id + ": " + r);
  }
  console.log(`  (${ids.length} campi guardati, letti dalla pagina)`);
  dice(muti.length === 0, `⛔ ogni campo del pannello, cambiato, arriva nello stato del progetto (${ids.length - muti.length} su ${ids.length})`, muti.join(" · "));
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 2;
console.log(`\nRisultato campi che arrivano nello stato in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 1 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: coi due campi staccati la riga cade ✔" : `✗ CONTROPROVA FALLITA: atteso 1 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
