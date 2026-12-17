/* GENESI — I NOVE «APRI FILE» RISPONDONO A UN FILE SBAGLIATO CON UNA FRASE (11/12).
     node genesi-file-sbagliati.mjs [--porta=9925]
     node genesi-file-sbagliati.mjs --controprova   (i nove gestori resi muti: DEVONO cadere tutti e 27 i casi)

   Nato da una seconda passata sulle interazioni: Genesi ha nove campi «scegli file» (rilievo della perforazione,
   DXF, XML, onda del sismografo, referti per la legge di sito, consuntivo di Campo, foto del cumulo, volata
   .volata.json, modello 3D del fronte). Ogni banco ne prova uno coi SUOI file; nessuno li guardava tutti insieme
   davanti ai tre file sbagliati che arrivano davvero da un telefono — un file VUOTO (0 byte, il download
   interrotto), un file BINARIO (l'allegato scelto per sbaglio) e una riga di TESTO qualunque. La domanda è una:
   **l'utente riceve una parola?** Un gestore che muore o tace lascia il bottone premuto e niente sullo schermo —
   il caso peggiore, perché sembra che il file sia stato preso.
   Misurato il giorno che è nato: 27 su 27 rispondono, nessun errore di pagina, nessun dialogo del browser. Il
   rilievo della perforazione non usa il toast: scrive nel riquadro della sezione 2D (`d2-rilievo-esito`), e il
   banco legge lì — la prima sonda guardava solo il toast e lo dava muto.
   ⚠️ LA PRECONDIZIONE: se la pagina non apre la volata, il banco lo dichiara fra i NON MISURATI e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9925;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I CAMPI, CON DOVE RISPONDONO: il toast condiviso, o un riquadro della pagina. */
const CAMPI = [
  ["rilievoDevFile", "rilievo.csv", "d2-rilievo-esito"],
  ["dxfImportFile", "fronte.dxf", "toast"],
  ["fileXmlIn", "piano.xml", "toast"],
  ["sigFile", "onda.csv", "toast"],
  ["sitoFile", "referti.csv", "toast"],
  ["riconCampoFile", "consuntivo.csv", "toast"],
  ["fotoFile", "cumulo.jpg", "toast"],
  ["fileIn", "volata.volata.json", "toast"],
  ["meshIn", "fronte.glb", "toast"],
];
const CASI = [
  ["vuoto", Buffer.alloc(0)],
  ["binario", Buffer.from(Array.from({ length: 600 }, (_, i) => (i * 37 + 11) % 256))],
  ["testo", Buffer.from("ciao\n")],
];

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — ogni gestore reso MUTO (esce subito, senza una parola) */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "$('rilievoDevFile').onchange=async(e)=>{", "$('rilievoDevFile').onchange=async(e)=>{ return;"],
  [PAGINA, "$('dxfImportFile').onchange=async(e)=>{", "$('dxfImportFile').onchange=async(e)=>{ return;"],
  [PAGINA, "$('fileXmlIn').onchange=async e=>{", "$('fileXmlIn').onchange=async e=>{ return;"],
  [PAGINA, "$('sigFile').onchange=async(e)=>{", "$('sigFile').onchange=async(e)=>{ return;"],
  [PAGINA, "$('sitoFile').onchange=async(e)=>{", "$('sitoFile').onchange=async(e)=>{ return;"],
  [PAGINA, "$('riconCampoFile').onchange=async(e)=>{", "$('riconCampoFile').onchange=async(e)=>{ return;"],
  [PAGINA, "$('fotoFile').onchange=e=>{", "$('fotoFile').onchange=e=>{ return;"],
  [PAGINA, "$('fileIn').onchange = async e=>{", "$('fileIn').onchange = async e=>{ return;"],
  [PAGINA, "$('meshIn').onchange = e=>{", "$('meshIn').onchange = e=>{ return;"],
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
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-filesbagliati-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-filesbagliati-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0, muti = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: i nove «apri file» rispondono a un file sbagliato${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
pg.on("dialog", (d) => { errori.push("dialogo del browser: " + d.message()); d.dismiss().catch(() => {}); });
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(900);
await pg.evaluate(() => {
  const l = document.getElementById("loginBtn"); if (l) l.click();
  const c = document.getElementById("consensoOk");
  if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
});
await pg.waitForTimeout(600);
const pronta = await pg.evaluate(() => !!document.getElementById("toast") && !!document.getElementById("fileIn"));
if (!pronta) nonMisurati.push("la pagina non ha montato il toast e i campi file");
else for (const [id, nome, dove] of CAMPI) for (const [caso, buf] of CASI) {
  const c0 = errori.length;
  await pg.evaluate(([dove]) => {
    const t = document.getElementById("toast"); t.textContent = ""; t.classList.remove("show");
    if (dove !== "toast") { const x = document.getElementById(dove); if (x) x.innerHTML = ""; }
  }, [dove]);
  const messo = await pg.setInputFiles("#" + id, { name: nome, mimeType: "application/octet-stream", buffer: buf }).then(() => true, (e) => e.message);
  if (messo !== true) { nonMisurati.push(`${id} · ${caso}: il file non si è potuto mettere nel campo (${messo})`); continue; }
  await pg.waitForTimeout(1500);
  const detto = await pg.evaluate(([dove]) => {
    const el = document.getElementById(dove); return el ? el.textContent.trim() : null;
  }, [dove]);
  if (detto === null) { nonMisurati.push(`${id}: il riquadro «${dove}» non c'è nella pagina`); continue; }
  const parla = detto.length >= 12;
  if (!parla) muti++;
  dice(parla, `«${id}» con un file ${caso.toUpperCase()}: dice ${dove === "toast" ? "nel toast" : "nel riquadro"} perché non lo prende`, detto);
  /* 17/12 — e col tono d'errore: un rifiuto vestito da informazione si legge come «fatto» */
  if (dove === "toast") { const tono = await pg.evaluate(() => document.getElementById("toast").className);
    dice(/\berr\b/.test(tono), `«${id}» con un file ${caso}: il messaggio ha il tono d'errore`, tono); }
  const nuovi = errori.slice(c0);
  dice(nuovi.length === 0, `«${id}» con un file ${caso}: nessun errore di pagina e nessun dialogo del browser`, nuovi.join(" · "));
}
await b.close(); srv.close();

console.log(`\n${ok} ok, ${ko} KO · ${CAMPI.length} campi × ${CASI.length} file sbagliati${muti ? ` · ${muti} casi muti` : ""}`);
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`);
  for (const n of nonMisurati) console.log("   · " + n);
  process.exitCode = 2;
} else if (CONTROPROVA) {
  const iniettati = colpiti.size;
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${iniettati}/${DIFETTI.length}`);
  const giusto = iniettati === DIFETTI.length && muti === CAMPI.length * CASI.length;
  console.log(giusto ? "CONTROPROVA: i gestori resi muti fanno cadere tutti i casi ✔" : `CONTROPROVA: ✗ NON DISTINGUE — attesi ${CAMPI.length * CASI.length} casi muti, trovati ${muti}`);
  process.exitCode = giusto ? 0 : 1;
} else process.exitCode = ko > 0 ? 1 : 0;
