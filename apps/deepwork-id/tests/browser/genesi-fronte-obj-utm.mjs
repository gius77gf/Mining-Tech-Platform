/* GENESI — IL FRONTE 3D IN COORDINATE UTM E CON UN VERTICE ROVINATO (16/12).
     node genesi-fronte-obj-utm.mjs [--porta=9557]
     node genesi-fronte-obj-utm.mjs --controprova   (l'OBJ dato grezzo al lettore: DEVE cadere)

   PERCHÉ ESISTE. Il bottone «Fronte 3D» dava l'OBJ dritto al lettore di three, che mette le coordinate in Float32.
   Misurato nella pagina: lo STESSO fronte, scritto in coordinate locali e in coordinate UTM (est 512.345, nord
   5.043.210), dava due profili della cresta diversi fino a 11 cm — a cinque milioni di metri Float32 ha un passo di
   mezzo metro. E un solo vertice rovinato su 533 faceva rifiutare tutto il fronte con «Mesh non valida o vuota».
   Dal 16/12 passa da `preShiftOBJ`, la stessa lettura del visore.
   LE DOMANDE: il fronte locale si importa; in UTM il profilo della cresta e le altezze sono quelli del locale (5 mm);
   con un vertice rovinato il fronte si importa lo stesso e la frase lo dice; nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9557;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — l'OBJ dato GREZZO al lettore di three, com'era prima */
const DIFETTI = [["apps/genesi/genesi.html", "return { gruppo:new OBJLoader().parse(s.shifted),", "return { gruppo:new OBJLoader().parse(String(txt||'')),"]];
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
const SEGNO = join(R, "__genesi-fronte-utm-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-fronte-utm-${process.pid}`)).text();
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
/* un fronte di 40 × 12 m con la cresta che ondeggia: scritto in locale o spostato di (ox, 0, oz) */
function fronte(ox, oz, rotto) {
  const v = [], f = [], NX = 41, NY = 13;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) v.push(`v ${(i + ox).toFixed(3)} ${j.toFixed(3)} ${(0.7 * Math.sin(i / 6) + 0.05 * j + oz).toFixed(3)}`);
  if (rotto) v[100] = "v 12 abc 3";
  for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i + 1; f.push(`f ${a} ${a + 1} ${a + NX}`, `f ${a + 1} ${a + NX + 1} ${a + NX}`); }
  return v.join("\n") + "\n" + f.join("\n") + "\n";
}
console.log(`\n════════ Genesi: il fronte 3D in coordinate UTM e con un vertice rovinato${CONTROPROVA ? " · controprova" : ""} ════════`);
const ctx = await b.newContext({ viewport: { width: 1100, height: 750 } });
const pg = await ctx.newPage();
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {}
  window.__msg = []; new MutationObserver(() => { const t = document.getElementById("toast"); if (t && t.textContent) window.__msg.push(t.textContent); })
    .observe(document, { subtree: true, childList: true, characterData: true }); });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
const importa = async (nome, testo) => {
  await pg.evaluate(() => { window.__msg = []; });
  await pg.setInputFiles("#meshIn", { name: nome, mimeType: "text/plain", buffer: Buffer.from(testo) });
  const lim = Date.now() + 10000;
  while (!(await pg.evaluate(() => window.__msg.length)) && Date.now() < lim) await pg.waitForTimeout(200);
  await pg.waitForTimeout(300);
  return pg.evaluate(() => ({ prof: (window.__genesi.P.profilo || []).map((p) => p.z), h: (window.__genesi.P.foriH || []).slice(), msg: window.__msg.slice(-1)[0] || "" }));
};
if (!(await pg.evaluate(() => !!document.getElementById("meshIn") && !!window.__genesi))) nonMisurati.push("il campo del fronte 3D (#meshIn) o il gancio di prova non ci sono");
else {
  const loc = await importa("locale.obj", fronte(0, 0));
  if (!loc.prof.length) nonMisurati.push("il fronte locale non ha dato un profilo: le domande dopo non avrebbero un termine di paragone");
  else {
    dice(/^✓ Fronte 3D reale importato/.test(loc.msg), "il fronte in coordinate locali si importa", loc.msg);
    const utm = await importa("utm.obj", fronte(512345, 5043210));
    const scarto = Math.max(...loc.prof.map((z, i) => Math.abs(z - (utm.prof[i] ?? Infinity))));
    dice(utm.prof.length === loc.prof.length && scarto < 0.005, `⛔ in coordinate UTM la cresta è quella del fronte locale (scarto massimo ${scarto.toFixed(3)} m, prima fino a 0,11)`, JSON.stringify(utm.prof.map((z) => +z.toFixed(3))));
    dice(JSON.stringify(utm.h) === JSON.stringify(loc.h), "e anche le altezze dei fori", JSON.stringify(utm.h));
    const rot = await importa("rotto.obj", fronte(0, 0, true));
    dice(/^✓ Fronte 3D reale importato/.test(rot.msg), "⛔ con un vertice rovinato su 533 il fronte si importa lo stesso (prima: «Mesh non valida o vuota»)", rot.msg);
    dice(/1 vertice del file senza tre coordinate che si leggano: \d+ facce che lo usano lasciate fuori/.test(rot.msg), "e la frase dice il vertice e le facce lasciate fuori", rot.msg);
    /* ⏱️ 17/12 — una faccia che chiama un vertice che il file non ha: il fronte di 40 m veniva RIFIUTATO come «largo meno
       di 1 metro: controlla le unità» (la scatola diventava NaN), cioè la colpa a chi ha esportato. */
    const oltre = await importa("oltre.obj", fronte(0, 0) + "f 1 2 9999\n");
    dice(/^✓ Fronte 3D reale importato/.test(oltre.msg) && /1 faccia chiama un vertice che il file non ha, o che scrive dopo di lei: resta fuori/.test(oltre.msg),
      "⛔ con una faccia che chiama un vertice che il file non ha il fronte si importa, e la frase lo dice (prima: «largo meno di 1 metro»)", oltre.msg);
    const senza = await importa("senza.obj", "f 1 2 3\nf 2 3 4\n");
    dice(/^Mesh non valida: nessuna faccia da disegnare — ⚠️ 2 facce chiamano vertici che il file non ha/.test(senza.msg),
      "⛔ un OBJ di sole facce si rifiuta dicendo perché, non «controlla le unità»", senza.msg);
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 8;
console.log(`\nRisultato fronte 3D UTM e rovinato in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono: la cresta UTM e l'import col vertice rovinato. Le altezze stanno su Y, che nel file non è spostata: restano
     uguali anche col lettore grezzo — giusto, ed è per questo che la prova sulla cresta (Z, a 5 milioni) esiste */
  const buona = colpiti.size === DIFETTI.length && ko === 4 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: con l'OBJ grezzo cadono la cresta UTM, il fronte col vertice rovinato e i due con le facce senza vertice ✔" : `✗ CONTROPROVA FALLITA: attesi 4 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
