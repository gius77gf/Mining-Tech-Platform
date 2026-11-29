/* GENESI — LE MISURE DEL CUMULO: LE STESSE MISURE DANNO LO STESSO x50 COMUNQUE LE SI SEPARI.
     node genesi-misure-cumulo.mjs [--porta=9015]
     node genesi-misure-cumulo.mjs --controprova   (rimette il difetto: DEVE cadere dove dichiara)

   Nato il 29/11 digitando nel pannello del 3D («Misurato sul cumulo») le stesse sei misure in due modi:
     · «12 18 25 30 45 60»  → x50 47,6 cm su 6 campioni, scarto +76% dal previsto;
     · «12,18,25,30,45,60»  → x50 33,5 cm su 3 campioni (12,18 · 25,30 · 45,60), scarto +24%.
   Cioè il confronto previsto-contro-misurato cambiava verdetto a seconda di come si separano i numeri — e sul
   telefono la virgola senza spazio è il modo più naturale di scriverli. In più «120 mm 180 mm» era letto in cm,
   e «12,18» rispondeva «servono almeno 2 misure» a chi ne aveva scritte due.
   Adesso le legge `misureScritte` (genesi-data.js), e ciò che non si può sapere si dichiara.

   ⚠️ Il banco NON porta dentro l'x50 atteso: confronta ogni scrittura con quella a spazi, letta sulla stessa
   pagina — così se cambia la volata d'esempio non cade niente.
   ⚠️ LA PRECONDIZIONE: se il pannello non si apre o la scrittura a spazi non dà un x50, lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9015;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `  const letto=misureScritte(inp.value), nums=letto.misure, nota=letto.nota ? ' · '+_rEsc(letto.nota) : '';`,
    `  const letto={ unaSola:null }, nums=(inp.value.match(/[\\d]+(?:[.,][\\d]+)?/g)||[]).map(s=>parseFloat(s.replace(',','.'))).filter(x=>x>0), nota='';`],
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
const SEGNO = join(R, "__genesi-cumulo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-cumulo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

console.log(`\n════════ Genesi: le misure del cumulo scritte a mano${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 1100, height: 800 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript(() => localStorage.setItem("genesiDisclaimerV1", "1"));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !document.getElementById("splash") && window.__genesi && window.__genesi.P, null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(600);
await pg.evaluate(() => { const n = document.querySelector('#bottomnav button[data-scr="sim"]'); if (n) n.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2500);
await pg.evaluate(() => { if (!document.body.classList.contains("show-params")) document.getElementById("btnParams").click(); });
const su = await pg.waitForFunction(() => { const e = document.getElementById("meas-in"); return e && e.getBoundingClientRect().width > 1; }, null, { timeout: 6000 }).then(() => true).catch(() => false);
/* si scrive come si scrive: tasti veri nel campo, e si legge la riga del risultato */
const scrive = async (v) => {
  await pg.locator("#meas-in").scrollIntoViewIfNeeded(); await pg.locator("#meas-in").click({ clickCount: 3 }); await pg.keyboard.press("Control+A"); await pg.keyboard.press("Delete");
  await pg.keyboard.type(v, { delay: 12 }); await pg.waitForTimeout(350);
  const t = await pg.evaluate(() => (document.getElementById("meas-res").innerText || "").replace(/\s+/g, " ").trim());
  const x = t.match(/x50 misurato ([\d.,]+) cm/), n = t.match(/\((\d+) campioni/);
  return { testo: t, x50: x ? x[1] : null, n: n ? +n[1] : null };
};
const base = su ? await scrive("12 18 25 30 45 60") : null;
if (!su) nonMisurati.push("il pannello del 3D con le misure del cumulo non si è aperto");
else if (!base.x50 || base.n !== 6) nonMisurati.push("scritte con gli spazi le sei misure non danno un x50 su 6 campioni: " + base.testo.slice(0, 120));
else {
  let r = await scrive("12,18,25,30,45,60");
  dice(r.x50 === base.x50 && r.n === 6, `⛔ «12,18,25,30,45,60» (virgole senza spazio): stesso x50 delle stesse misure scritte con gli spazi — ${base.x50} cm su 6 campioni (prima: tre campioni, 12,18 · 25,30 · 45,60, e un altro verdetto)`, JSON.stringify(r), "virgole");
  const altre = []; for (const v of ["12, 18, 25, 30, 45, 60", "12;18;25;30;45;60", "12-18-25-30-45-60"]) { r = await scrive(v); altre.push([v, r.x50, r.n]); }
  dice(altre.every((a) => a[1] === base.x50 && a[2] === 6), "virgola e spazio, punto e virgola, trattino: sempre le stesse sei misure", JSON.stringify(altre));
  const dec = await scrive("12.5 18.5 25 30 45 60"); r = await scrive("12,5 18,5 25 30 45 60"); const r2 = await scrive("12.5,18.5,25,30,45,60");
  dice(r.n === 6 && r.x50 === dec.x50 && r2.n === 6 && r2.x50 === dec.x50, "i decimali restano decimali: «12,5 18,5 …» e «12.5,18.5,…» valgono «12.5 18.5 …»", JSON.stringify([dec, r, r2].map((q) => [q.x50, q.n])), "virgole");
  const cm = await scrive("12 18 25"); r = await scrive("120 mm 180 mm 250 mm");
  dice(r.x50 === cm.x50 && r.n === 3 && /scritte in mm, portate in cm/.test(r.testo), `⛔ «120 mm 180 mm 250 mm»: sono 12, 18 e 25 cm (x50 ${cm.x50} cm), e la riga dice che le ha portate in cm (prima: lette come centimetri, dieci volte tanto)`, JSON.stringify(r), "unita");
  r = await scrive("12,18");
  dice(/servono almeno 2 misure/.test(r.testo) && /«12,18» lo leggo come una misura sola \(12,18 cm\)/.test(r.testo) && /separale con uno spazio/.test(r.testo),
    "⛔ «12,18» da solo: non indovina — dice che lo legge come UNA misura e come scriverne due (prima: solo «servono almeno 2 misure», a chi ne aveva scritte due)", r.testo, "unasola");
  r = await scrive("1.2.3 10 20");
  dice(r.n === 2 && /non ho letto «1\.2\.3»/.test(r.testo), "un pezzo che non è un numero («1.2.3») non sparisce in silenzio: la riga dice che non l'ha letto", r.testo, "nonlette");
  r = await scrive("boh");
  dice(/non leggo nessuna misura/.test(r.testo), "e dove non c'è nessun numero la frase resta quella di sempre", r.testo);
}
dice(errori.length === 0, "nessun errore di pagina digitando", errori[0]);

const ATTESE = 8;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato misure del cumulo di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (7 scritture a confronto, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["virgole", "unita", "unasola", "nonlette"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
