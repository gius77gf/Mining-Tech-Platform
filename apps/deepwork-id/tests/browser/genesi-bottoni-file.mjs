/* GENESI — I SEI BOTTONI CHE APRONO UN FILE (O LO FANNO USCIRE), PREMUTI DAVVERO (16/12).
     node genesi-bottoni-file.mjs [--porta=9589]
     node genesi-bottoni-file.mjs --controprova   (tre bottoni resi muti: DEVONO cadere)

   PERCHÉ ESISTE. Contati il 16/12 i 111 bottoni con un id della pagina: 105 li nomina almeno un banco, 6 nessuno —
   «Importa» e «Fronte 3D» della schermata 3D, «Importa DXF» del 2D, «Importa volata» e «Scarica la volata» della Home,
   «Importa onda» della Signature-hole. Non perché non si provasse quello che fanno: i banchi danno il file direttamente
   al campo nascosto, saltando il bottone. Quindi un bottone staccato dal suo campo non lo vedrebbe nessuno.
   LA DOMANDA, per ognuno: premuto, si apre la scelta del file (o, per «Scarica la volata», esce il file)? */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9589;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — tre bottoni che non fanno più niente */
const DIFETTI = [
  ["apps/genesi/genesi.html", "$('btnImport').onclick = ()=> $('fileIn').click();", "$('btnImport').onclick = ()=>{};"],
  ["apps/genesi/genesi.html", "if($('btn-dxf-import')) $('btn-dxf-import').onclick=()=>$('dxfImportFile').click();", "if($('btn-dxf-import')) $('btn-dxf-import').onclick=()=>{};"],
  ["apps/genesi/genesi.html", "if($('hgEsporta')) $('hgEsporta').onclick=()=>$('btnExport').click();", "if($('hgEsporta')) $('hgEsporta').onclick=()=>{};"],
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
const SEGNO = join(R, "__genesi-bottoni-file-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-bottoni-file-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: i sei bottoni che aprono un file, premuti davvero${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
const schermo = async (scr) => { await pg.click(`#bottomnav button[data-scr="${scr}"]`); await pg.waitForTimeout(900); };
/* ⚠️ NEL CONTENITORE LA SCENA 3D SI DISEGNA SENZA GPU: un fotogramma può tenere ferma la pagina per secondi, e il
   permesso del gesto (che il browser chiede per aprire la scelta del file) scade prima che il click venga elaborato.
   Misurato: lo stesso bottone apriva la scelta una volta sì e una no. Quindi prima di premere si aspetta che la pagina
   giri a più di quattro fotogrammi al secondo; se non succede, il bottone NON È MISURATO (non è accusato). */
const pagina_ferma = () => pg.evaluate(() => new Promise((ok) => { const t = []; const f = (x) => { t.push(x); if (t.length < 6) requestAnimationFrame(f); else ok(Math.max(...t.slice(1).map((v, i) => v - t[i]))); }; requestAnimationFrame(f); }));
const aspettaFerma = async () => { const fine = Date.now() + 25000; let m = Infinity; while (Date.now() < fine) { m = await pagina_ferma(); if (m < 250) return m; await pg.waitForTimeout(500); } return m; };
/* premere col mouse vero: il bottone deve essere visibile e toccabile, non solo avere un gestore */
const apreScelta = async (id) => {
  const loc = pg.locator("#" + id);
  if (!(await loc.count()) || !(await loc.isVisible())) return "non visibile";
  const lento = await aspettaFerma();
  if (lento >= 250) return "pagina lenta " + Math.round(lento) + " ms";
  const [fc] = await Promise.all([pg.waitForEvent("filechooser", { timeout: 10000 }).catch(() => null), loc.click()]);
  if (fc) await fc.setFiles([]).catch(() => {});
  return fc ? "scelta del file" : "niente";
};
const casi = [["home", "hgImporta"], ["sim", "btnImport"], ["sim", "btnFronte3D"], ["design", "btn-dxf-import"]];
for (const [scr, id] of casi) {
  await schermo(scr);
  const r = await apreScelta(id);
  if (r === "non visibile") nonMisurati.push(`#${id} non è visibile nella schermata «${scr}»: non l'ho potuto premere`);
  else if (/^pagina lenta/.test(r)) nonMisurati.push(`#${id} (schermata ${scr}): la pagina non è scesa sotto i 250 ms per fotogramma (${r}), non l'ho premuto`);
  else dice(r === "scelta del file", `#${id} (schermata ${scr}): premuto, si apre la scelta del file`, r);
}
await schermo("design");
await pg.evaluate(() => { const b = document.getElementById("sigOpen"); if (b) b.click(); }); await pg.waitForTimeout(400);
{ const r = await apreScelta("sigImport");
  if (r === "non visibile") nonMisurati.push("#sigImport non è visibile nella finestra della Signature-hole");
  else if (/^pagina lenta/.test(r)) nonMisurati.push(`#sigImport: la pagina non è scesa sotto i 250 ms per fotogramma (${r}), non l'ho premuto`);
  else dice(r === "scelta del file", "#sigImport (finestra Signature-hole): premuto, si apre la scelta del file", r); }
await pg.evaluate(() => { const b = document.getElementById("sigClose"); if (b) b.click(); }); await pg.waitForTimeout(300);
await schermo("home");
{ const loc = pg.locator("#hgEsporta");
  if (!(await loc.isVisible())) nonMisurati.push("#hgEsporta non è visibile nella Home");
  else { const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 8000 }).catch(() => null), loc.click()]);
    dice(!!dl && /\.volata\.json$/.test(dl.suggestedFilename()), "#hgEsporta (Home): premuto, esce il file della volata", dl ? dl.suggestedFilename() : "nessun file"); } }
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 7;
console.log(`\nRisultato bottoni che aprono un file in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 3 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: coi tre bottoni resi muti cadono le loro tre righe ✔" : `✗ CONTROPROVA FALLITA: attesi 3 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
