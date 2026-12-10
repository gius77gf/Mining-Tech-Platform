/* IL GIRO DI ANDATA E RITORNO DEL PIANO DI INNESCO XML: L'INNESCO NON SI PERDE
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-innesco-xml-roundtrip.mjs [--porta=8768]
     node genesi-innesco-xml-roundtrip.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Il commento accanto a `fileXmlIn.onchange` (genesi.html)
   racconta un difetto già trovato e corretto il 07/08: esportando un piano
   con innesco ELETTRONICO e riaprendolo in una pagina nuova, l'innesco
   rientrava sempre **Nonel** (il default) — il campo per cui questo XML
   in stile IREDES esiste, perché sposta lo scatter dell'innesco da 0,1 ms
   a 8,0 ms, OTTANTA VOLTE, senza che nulla lo dica a schermo. La cura era
   una riga: leggere `<Initiation id="…">` e applicarla a `D2.innesco` se
   nel vocabolario di casa.
   Cercato un banco che rifaccia questo giro dal vivo: `grep -rl
   "btn-innesco-xml-in\|fileXmlIn" apps/deepwork-id/tests/browser/*.mjs`
   → zero file. Il fix del 07/08 era stato verificato a mano, non con una
   prova che resta. Questo banco lo ripete come banco vero: esporta con
   ELETTRONICO, cambia innesco a mano (per non leggere per caso lo stato
   giusto), reimporta lo stesso file, e pretende ELETTRONICO di nuovo.
   ⏱️ 10/12 — E I TEMPI DEI FORI. Il lettore usava i `<Delay>` del file solo per la direzione e rigenerava la
   sequenza: un foro a 500 ms nel file rientrava al tempo della sequenza, in silenzio. Qui si porta a 500 ms il
   ritardo di un foro dentro il file appena esportato, lo si reimporta, e si pretende che quel foro (alla stessa
   posizione) sia a mano a 500 ms, l'unico, e che il messaggio lo dica. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8768;
const CONTROPROVA = process.argv.includes("--controprova");
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE, parola per parola come stava prima del 07/08:
   il lettore non guardava affatto <Initiation>, quindi D2.innesco restava
   quello che era già in pagina (Nonel, il default) invece di quello del file. */
const DIFETTI = [
  [`const innEl=first(plan,'Initiation'), innId=innEl?String(innEl.getAttribute('id')||'').trim():'';
    if(innId && INNESCHI.some(x=>x.id===innId)) D2.innesco=innId;`, ``],
  /* ⏱️ 30/11 — il foro senza posizione tornava (0, 0) */
  [`x:p?_num1(p.getAttribute('x')):null, y:p?_num1(p.getAttribute('y')):null`, `x:p?parseFloat(p.getAttribute('x')||'0'):0, y:p?parseFloat(p.getAttribute('y')||'0'):0`],
  [`.filter(o=>o.x!==null && o.y!==null);`, `;`],
  /* ⏱️ 10/12 — i tempi del file calcolati e non messi sui fori */
  [`    if(_rm.aMano){ D2.holes=_rm.fori; computeSeq2D(); }\n`, ``],
];
const colpite = new Set();   /* la pagina si serve più volte: si contano le iniezioni DIVERSE, non i passaggi */

const srv = createServer((q, s) => {
  const rotta = decodeURIComponent(q.url.split("?")[0]);
  if (rotta === "/__contrassegno") { s.writeHead(200, { "content-type": "text/plain" }); return s.end(String(process.pid)); }
  let p = join(R, rotta);
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/genesi.html")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) {
      const n = t.split(a).length - 1;
      if (n === 1) { t = t.replace(a, b); colpite.add(a); }
      else console.log(`⛔ INIEZIONE MANCATA: "${a.slice(0, 60)}…" trovata ${n} volte invece di 1`);
    }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});

let porta = 0;
for (let i = 0; i < 12 && !porta; i++) {
  const tentativo = PORTA + i;
  const preso = await new Promise((r) => { srv.once("error", () => r(false)); srv.listen(tentativo, "127.0.0.1", () => r(true)); });
  if (preso) porta = tentativo; else srv.removeAllListeners("error");
}
if (!porta) { console.error(`✗ nessuna porta libera fra ${PORTA} e ${PORTA + 11}: mi fermo invece di misurare la copia di qualcun altro.`); process.exit(2); }
{ const r = await fetch(`http://127.0.0.1:${porta}/__contrassegno`).then((x) => x.text()).catch(() => "");
  if (r !== String(process.pid)) { console.error(`✗ il contrassegno riletto dal server dice «${r}», il mio pid è ${process.pid}: mi fermo.`); process.exit(2); }
  console.log(`porta ${porta} · contrassegno riletto = pid ${process.pid} ✔`); }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const pg = await b.newPage({ viewport: { width: 1200, height: 900 }, acceptDownloads: true });
const errori = [];
pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${porta}/apps/genesi/genesi.html`);
await pg.waitForTimeout(1500);

let ok = 0, ko = 0;
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? ` -> ${JSON.stringify(x).slice(0, 300)}` : ""}`); } };
dice(errori.length === 0, "la pagina non solleva errori", errori.slice(0, 2));


await pg.click('.card[data-go="design"]');
await pg.waitForTimeout(800);

const prima = await pg.evaluate(() => window.__genesi.D2.innesco);
dice(!!prima, "l'innesco di partenza è leggibile", prima);

// forza l'innesco a ELETTRONICO — quello per cui questo XML esiste
await pg.evaluate(() => { window.__genesi.D2.innesco = "elettronico"; });
const impostato = await pg.evaluate(() => window.__genesi.D2.innesco);
dice(impostato === "elettronico", "l'innesco è impostato a elettronico prima di esportare", impostato);

const [download] = await Promise.all([
  pg.waitForEvent("download"),
  pg.evaluate(() => document.getElementById("btn-innesco-xml")?.click()),
]);
const path = await download.path();
const xml = readFileSync(path, "utf8");
dice(xml.includes('<Initiation id="elettronico">'), "il file esportato porta l'innesco elettronico", xml.slice(0, 400));

// cambia l'innesco a mano PRIMA di reimportare: se il lettore non
// guardasse <Initiation>, D2.innesco resterebbe quello che imposto qui
// (nonel) invece di tornare elettronico — è esattamente il difetto del 07/08
await pg.evaluate(() => { window.__genesi.D2.innesco = "nonel"; });
const primaReimport = await pg.evaluate(() => window.__genesi.D2.innesco);
dice(primaReimport === "nonel", "prima di reimportare, l'innesco è stato cambiato a nonel di proposito", primaReimport);

await pg.setInputFiles("#fileXmlIn", path);
await pg.waitForTimeout(400);
const dopoReimport = await pg.evaluate(() => window.__genesi.D2.innesco);
dice(dopoReimport === "elettronico",
  `⛔ dopo il reimport l'innesco torna ELETTRONICO, non resta nonel (letto: ${dopoReimport})`, dopoReimport);

/* ⏱️ 10/12 — un foro del file con un tempo suo (500 ms): torna a mano, alla sua posizione, e il messaggio lo dice */
{
  const blocchi = [...xml.matchAll(/<Hole\b[\s\S]*?<\/Hole>/g)].map((m) => m[0]);
  const scelto = blocchi[3] || "";
  const pos = /<Position x="([^"]+)" y="([^"]+)"/.exec(scelto);
  const mod = scelto ? xml.replace(scelto, scelto.replace(/<Delay unit="ms">[^<]*<\/Delay>/, '<Delay unit="ms">500.0</Delay>')) : "";
  const conTempo = join("/tmp", "genesi-xml-tempo-" + process.pid + ".xml");
  writeFileSync(conTempo, mod);
  await pg.evaluate(() => { document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }); window.__mx = []; if (!window.__mxAvvolto) { const o = window.toast; window.__mxAvvolto = true; window.toast = function (m) { window.__mx.push(String(m)); return o.apply(this, arguments); }; } });
  await pg.setInputFiles("#fileXmlIn", conTempo); await pg.waitForTimeout(600);
  const r = await pg.evaluate(() => ({ msg: (window.__mx || []).join(" | "), aMano: window.__genesi.D2.holes.filter((h) => h.tMano != null).map((h) => [+(+h.mx).toFixed(2), +(+h.my).toFixed(2), h.tMano, h.tDet]) }));
  const atteso = pos ? [+(+pos[1]).toFixed(2), +(+pos[2]).toFixed(2), 500, 500] : null;
  dice(!!pos && mod !== xml && r.aMano.length === 1 && JSON.stringify(r.aMano[0]) === JSON.stringify(atteso),
    "⛔ un foro a 500 ms nel file torna A MANO a 500 ms, alla sua posizione, e solo lui (prima: il tempo della sequenza)", { atteso, letto: r.aMano });
  dice(/1 foro col suo tempo del file, diverso dalla sequenza: tenuto come ritardo a mano/.test(r.msg) && !/senza il (suo|loro) foro/.test(r.msg),
    "e il messaggio lo dice, senza tempi persi", r.msg);
  try { unlinkSync(conTempo); } catch (e) {}
}

/* ⏱️ 30/11 — un piano coi fori SENZA posizione: prima diventavano tutti (0, 0) e il messaggio diceva «importato» */
const toast = async () => pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
const senza = join("/tmp", "genesi-xml-senzapos-" + process.pid + ".xml");
writeFileSync(senza, '<?xml version="1.0"?><BlastPlan><Holes><Hole/><Hole id="x"><Position x="abc" y="3"/></Hole></Holes></BlastPlan>');
await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
await pg.setInputFiles("#fileXmlIn", senza); await pg.waitForTimeout(400);
const f1 = await toast();
dice(/^Import XML fallito: nessuno dei 2 fori del file ha una posizione leggibile/.test(f1), `⛔ due fori senza posizione leggibile: l'import si ferma e lo dice (letto «${f1.slice(0, 100)}») — prima «✓ importato», coi fori in (0, 0)`, f1);
const uno = join("/tmp", "genesi-xml-unosenza-" + process.pid + ".xml");
writeFileSync(uno, '<?xml version="1.0"?><BlastPlan><Holes>' + Array.from({ length: 24 }, (_, i) => i === 5 ? '<Hole id="h5"><Delay unit="ms">210</Delay></Hole>' : `<Hole id="h${i}"><Position x="${(i % 12) * 3.5}" y="${3 + 3 * Math.floor(i / 12)}"/><Delay unit="ms">${i * 42}</Delay></Hole>`).join("") + '</Holes></BlastPlan>');
await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
await pg.setInputFiles("#fileXmlIn", uno); await pg.waitForTimeout(400);
const f2 = await toast();
dice(/importato: 23 fori/.test(f2) && /1 foro senza una posizione leggibile, lasciato fuori/.test(f2), `⛔ un foro su 24 senza posizione: si dicono i 23 letti e quello lasciato fuori (letto «${f2.slice(0, 160)}»)`, f2);
try { unlinkSync(senza); unlinkSync(uno); } catch (e) {}

if (CONTROPROVA) console.log(`(iniezioni rimesse nella pagina servita: ${colpite.size}/${DIFETTI.length})`);
console.log(`\n${ok} ok, ${ko} KO`);
if (CONTROPROVA) console.log(ko > 0 && colpite.size === DIFETTI.length ? "CONTROPROVA: il difetto rimesso fa cadere il banco ✔" : "⛔ CONTROPROVA: il difetto è dentro e il banco NON se ne accorge");
await b.close(); srv.close();
process.exit(CONTROPROVA ? (ko > 0 && colpite.size === DIFETTI.length ? 0 : 1) : (ko > 0 ? 1 : 0));
