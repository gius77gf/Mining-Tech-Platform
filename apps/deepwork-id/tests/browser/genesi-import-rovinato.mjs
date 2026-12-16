/* GENESI — UN FILE DI VOLATA ROVINATO SI DICE, NON SI SUBISCE (16/12).
     node genesi-import-rovinato.mjs [--porta=9487]
     node genesi-import-rovinato.mjs --controprova   (le due frasi tolte: DEVE cadere)

   PERCHÉ ESISTE. Una prova di robustezza dell'«Importa» (un file VERO esportato da Genesi, rovinato un pezzo alla
   volta) ha trovato due silenzi:
     · una posizione `x` illeggibile mandava la profondità di quel foro a un altro foro della skyline (l'import ordinava
       con `+x.x||i`), e il messaggio diceva solo «12 fori importati»;
     · un valore SCRITTO MA ILLEGGIBILE (spalla «tre») faceva tenere quello di prima senza una parola, mentre uno fuori
       dai limiti si diceva già.
   LE DOMANDE, partendo da un file esportato davvero dalla pagina (i nomi dei campi non si indovinano):
     · il file sano entra senza avvisi;
     · con la x di un foro scritta a parole, il messaggio lo dice e le profondità restano nell'ordine del file;
     · con la spalla «tre», il messaggio dice che non si legge e che resta quella di prima;
     · con la spalla VUOTA non dice niente: un campo assente non è illeggibile;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, mkdtempSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9487;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le due frasi tolte dal messaggio */
const DIFETTI = [
  ["apps/genesi/genesi.html", "+((_ordine.senzaPosizione&&P.foriH)?", "+((false)?"],
  ["apps/genesi/genesi.html", "+(_illeggibili.length?' — ⚠️ '+_illeggibili.join('; '):'')", ""],
  ["apps/genesi/genesi.html", "+(_profilo.scartati?", "+(false?"],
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
const SEGNO = join(R, "__genesi-import-rovinato-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-import-rovinato-${process.pid}`)).text();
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
console.log(`\n════════ Genesi: un file di volata rovinato si dice, non si subisce${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
/* ogni messaggio a comparsa si registra: leggerne uno a un istante preciso prende quello di prima */
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} window.__msg = [];
  document.addEventListener("DOMContentLoaded", () => { const t = document.getElementById("toast"); if (t) new MutationObserver(() => { if (t.textContent) window.__msg.push(t.textContent); }).observe(t, { childList: true, characterData: true, subtree: true }); }); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(1500);
/* il file VERO: lo esporta la pagina stessa */
const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 15000 }).catch(() => null), pg.click("#btnExport")]);
const vero = dl ? JSON.parse(readFileSync(await dl.path(), "utf8")) : null;
if (!vero || !vero.volata || !Array.isArray(vero.volata.fori) || vero.volata.fori.length < 3 || !vero.volata.geometria) nonMisurati.push("la pagina non ha esportato una volata con almeno tre fori e la geometria: non c'è un file vero da rovinare");
else {
  const DIR = mkdtempSync(join(tmpdir(), "genesi-import-rovinato-"));
  /* le profondità diverse per foro, così l'ordine della skyline si vede */
  const base = JSON.parse(JSON.stringify(vero)); base.volata.fori.forEach((f, i) => { f.prof = 8 + i; });
  const muta = (fn) => { const v = JSON.parse(JSON.stringify(base)); fn(v.volata); return v; };
  const importa = async (nome, obj) => {
    const F = join(DIR, nome + ".volata.json"); writeFileSync(F, JSON.stringify(obj));
    await pg.evaluate(() => { window.__msg.length = 0; });
    await pg.setInputFiles("#fileIn", F);
    await pg.waitForFunction(() => window.__msg.some((m) => /Volata importata|Import fallito/.test(m)), null, { timeout: 20000 }).catch(() => {});
    const r = await pg.evaluate(() => ({ msg: window.__msg.filter((m) => /Volata importata|Import fallito/.test(m)).slice(-1)[0] || "", h: (window.__genesi.P.foriH || []).slice(0, 3) }));
    try { unlinkSync(F); } catch (e) {}
    return r;
  };
  const sano = await importa("sano", base);
  dice(/Volata importata/.test(sano.msg) && !/non si legge|posizione \(x\)/.test(sano.msg), `il file sano entra senza avvisi di lettura («${sano.msg.slice(0, 60)}»)`, sano.msg);
  const xRotta = await importa("x-a-parole", muta((v) => { v.fori[1].x = "abc"; }));
  dice(/1 foro della fila non ha una posizione \(x\) che si legga/.test(xRotta.msg), `⛔ con la posizione di un foro scritta a parole, il messaggio lo dice`, xRotta.msg);
  dice(JSON.stringify(xRotta.h) === JSON.stringify([8, 9, 10]), `e le profondità restano nell'ordine del file (${JSON.stringify(xRotta.h)}; il codice di prima dava [9, 8, 10])`, JSON.stringify(xRotta.h));
  const spalla = await importa("spalla-a-parole", muta((v) => { v.geometria.spalla_m = "tre"; }));
  dice(/la spalla del file \(«tre»\) non si legge: resta [\d,]+\s?m/.test(spalla.msg), `⛔ con la spalla «tre», il messaggio dice che non si legge e che resta quella di prima`, spalla.msg);
  /* 16/12, seconda passata: anche i due valori del PROGETTO (`default`) — illeggibili, si ripiegava in silenzio sulla media dei fori */
  const kgProg = await importa("carica-di-progetto-a-parole", muta((v) => { v.default = { ...(v.default || {}), carica_kg: "tanta" }; }));
  dice(/la carica di progetto del file \(«tanta»\) non si legge: resta [\d,]+\s?kg/.test(kgProg.msg), `⛔ con la carica di progetto «tanta», il messaggio lo dice e dice quella che resta`, kgProg.msg);
  const vuota = await importa("spalla-vuota", muta((v) => { v.geometria.spalla_m = ""; }));
  dice(/Volata importata/.test(vuota.msg) && !/non si legge/.test(vuota.msg), `con la spalla vuota non dice niente: un campo assente non è illeggibile`, vuota.msg);
  const prof = await importa("profilo-rotto", muta((v) => { v.fronte.profilo = [{ x: 0, y: 0 }, { x: 10, y: "su" }, { x: 20, y: 2 }, { x: "qui", y: 1 }, { x: 42, y: 0 }]; }));
  dice(/2 punti del profilo del fronte non si leggono: lasciati fuori/.test(prof.msg), `⛔ con due punti della cresta illeggibili, il messaggio dice che sono stati lasciati fuori`, prof.msg);
  const profTutto = await importa("profilo-tutto-rotto", muta((v) => { v.fronte.profilo = [{ x: "a", y: "b" }, { y: 3 }]; }));
  dice(/il profilo del fronte del file non si legge \(2 punti\): il fronte resta dritto/.test(profTutto.msg), `⛔ e con tutti illeggibili dice che il fronte resta dritto`, profTutto.msg);
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 9;
console.log(`\nRisultato import di file rovinati in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le frasi (posizione, spalla, profilo in parte e tutto); l'ordine delle profondità resta giusto (lo decide il modulo, non la frase) */
  const buona = colpiti.size === DIFETTI.length && ko === 5 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: con le frasi tolte cadono le cinque righe che le pretendono ✔" : `✗ CONTROPROVA FALLITA: attesi 5 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
