/* GENESI — LA PROVENIENZA E IL RIFERIMENTO SCELTI ALL'IMPORT DEI REFERTI ARRIVANO NELL'ELENCO (17/12).
     node genesi-sito-provenienza.mjs [--porta=9581]
     node genesi-sito-provenienza.mjs --controprova   (le due tendine non vengono lette: DEVE cadere)

   PERCHÉ ESISTE. Importando un CSV di referti nella finestra della legge di sito, Genesi chiede quale colonna è quale e
   — se il file non lo dichiara — DA DOVE vengono i referti (strumento, registro di Sentinella, trascritti a mano), più
   una colonna facoltativa col riferimento (la stazione, la volata). La provenienza è scritta accanto a ogni referto
   perché la legge decide le distanze di sicurezza, e chi la guarda deve sapere quali numeri l'hanno prodotta. Le due
   tendine (`#sito-c-org`, `#sito-c-rif`) il 17/12 non le nominava nessun banco del browser: se una si stacca, ogni
   referto risulta «sismografo» e senza nome, che è un'etichetta tranquilla e falsa.
   LE DOMANDE:
     · un file senza colonna «origine» chiede la provenienza; scelti «Trascritti a mano» e la colonna «stazione», i
       referti si chiamano come la stazione e portano «a mano»; il riassunto li conta come inseriti a mano;
     · un secondo file con «Registro volate di Sentinella» e nessun riferimento → «Sentinella», nome «referto N»;
     · un file CON la colonna «origine» non chiede niente e dice che il file dichiara la provenienza;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9581;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le due tendine staccate dall'import */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "const fonteFile=$('sito-c-org')?$('sito-c-org').value:'csv';", "const fonteFile='csv';"],
  [PAGINA, "cp=ci('sito-c-p'), cr=ci('sito-c-rif');", "cp=ci('sito-c-p'), cr=-1;"],
];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  const perQui = CONTROPROVA ? DIFETTI.filter(([f]) => p.endsWith(f)) : [];
  if (perQui.length) {
    let t = corpo.toString("utf8");
    for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-sito-provenienza-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sito-provenienza-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: provenienza e riferimento scelti all'import dei referti${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash") || !window.__genesi).catch(() => true) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(900);
await pg.evaluate(() => { const b = document.getElementById("sitoOpen"); if (b) b.click(); }); await pg.waitForTimeout(400);

/* carica il file e lascia la finestra sulla conferma (le tendine si scelgono prima di premere «Importa») */
const carica = async (testo) => {
  await pg.setInputFiles("#sitoFile", { name: "referti.csv", mimeType: "text/csv", buffer: Buffer.from(testo) }); await pg.waitForTimeout(500);
  return pg.evaluate(() => !!document.getElementById("sito-imp-ok"));
};
const conferma = async () => { await pg.click("#sito-imp-ok"); await pg.waitForTimeout(500); };
/* le righe dell'elenco dei referti: nome in giallo e pastiglia della provenienza, lette come le vede chi guarda */
const elenco = () => pg.evaluate(() => [...document.querySelectorAll("#sitoBody .sito-fonte")].map((f) => ({
  nome: (f.parentElement.querySelector("b") || {}).textContent || "", fonte: f.textContent })));
const riassunto = () => pg.evaluate(() => { const d = [...document.querySelectorAll("#sitoBody div")].find((x) => /^Provenienza:/.test(x.textContent)); return d ? d.textContent : ""; });

if (!(await carica("data;distanza_m;carica_kg;ppv_mms;stazione\n2026-11-01;110;45;2,8;Casa Rossi\n2026-11-02;160;45;1,9;Cascina Bassa\n")))
  nonMisurati.push("la finestra della legge di sito non ha chiesto la conferma dell'import (#sito-imp-ok)");
else {
  const chiede = await pg.evaluate(() => !!document.getElementById("sito-c-org") && !!document.getElementById("sito-c-rif"));
  dice(chiede, "un file senza colonna «origine» chiede da dove vengono i referti, e offre la colonna del riferimento");
  if (chiede) {
    await pg.selectOption("#sito-c-org", "mano");
    const col = await pg.evaluate(() => { const o = [...document.getElementById("sito-c-rif").options].find((x) => /stazione/.test(x.textContent)); return o ? o.value : null; });
    if (col !== null) await pg.selectOption("#sito-c-rif", col);
    await conferma();
    const e1 = await elenco();
    const mie = e1.filter((r) => r.nome === "Casa Rossi" || r.nome === "Cascina Bassa");
    dice(mie.length === 2, "⛔ i referti si chiamano come la colonna scelta per il riferimento («Casa Rossi», «Cascina Bassa»)", JSON.stringify(e1));
    dice(mie.length === 2 && mie.every((r) => r.fonte === "a mano"), "⛔ e portano la provenienza scelta: «a mano», non «sismografo»", JSON.stringify(e1));
    const r1 = await riassunto();
    dice(/\b2 inseriti a mano in questa finestra/.test(r1), "il riassunto della provenienza li conta come inseriti a mano", r1);
  }
  if (!(await carica("data;distanza_m;carica_kg;ppv_mms;stazione\n2026-11-05;210;50;1,2;Pozzo\n"))) nonMisurati.push("il secondo file non ha chiesto la conferma");
  else {
    await pg.selectOption("#sito-c-org", "sentinella");
    await pg.selectOption("#sito-c-rif", "-1");
    await conferma();
    const e2 = await elenco();
    const nuovo = e2.find((r) => /^referto \d+$/.test(r.nome));
    dice(nuovo && nuovo.fonte === "Sentinella" && !e2.some((r) => r.nome === "Pozzo"),
      "⛔ «Registro volate di Sentinella» e nessun riferimento: il referto porta «Sentinella» e si chiama «referto N»", JSON.stringify(e2));
  }
  if (!(await carica("data;distanza_m;carica_kg;ppv_mms;origine\n2026-11-06;230;50;1,0;sentinella\n"))) nonMisurati.push("il terzo file non ha chiesto la conferma");
  else {
    const t = await pg.evaluate(() => ({ sel: !!document.getElementById("sito-c-org"), txt: document.getElementById("sitoBody").textContent }));
    dice(!t.sel && /Il file dichiara la provenienza/.test(t.txt), "un file con la colonna «origine» non chiede la provenienza: dice che il file la dichiara", t.txt.slice(0, 200));
    await pg.click("#sito-imp-no").catch(() => {}); await pg.waitForTimeout(200);
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();
const ATTESE = 7;
for (const n of nonMisurati) console.log(`  NON MISURATO  ${n}`);
console.log(`\nRisultato provenienza dei referti importati in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko === 4 && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: con le due tendine staccate cadono nome, provenienza, riassunto e Sentinella" : `✗ CONTROPROVA FALLITA: attesi 4 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (buona ? 0 : 3));
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
