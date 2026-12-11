/* GENESI — IL CATALOGO DEGLI ESPLOSIVI CHE NON ARRIVA NON CAMBIA L'ESPLOSIVO DELLA VOLATA (11/12).
     node genesi-catalogo-mancante.mjs [--porta=9939]
     node genesi-catalogo-mancante.mjs --controprova   (il catalogo parziale torna a giudicare: DEVE cadere)
   ⚠️ Una seconda guardia sulla tendina è stata scritta e TOLTA (11/12): la sua controprova non cadeva nemmeno toccando
   un parametro, perché una tendina senza l'opzione resta vuota e la lettura dei campi la ignora già.

   PERCHÉ ESISTE. Il catalogo degli esplosivi è un file a parte (`esplosivi.json`, 14 voci); se non arrivava, l'errore
   si perdeva e restava la sola voce scritta nella pagina, l'ANFO. Misurato: una volata salvata con l'EMULSIONE si apriva
   come ANFO — il controllo delle scelte sconosciute (`designSconosciuti`, pensato per un catalogo di un'altra versione)
   la sostituiva col default, dicendo una ragione falsa, e salvando l'esplosivo vero era perso. Adesso: un secondo
   tentativo; col catalogo ancora mancante l'esplosivo non si giudica, resta quello salvato, e il messaggio dice la
   causa vera (la rete). I conti, intanto, usano l'ANFO: lo dice il messaggio.
   LE DOMANDE, col catalogo bloccato:
     · all'avvio un messaggio dice che il catalogo non è arrivato;
     · aperta la volata con l'emulsione, il messaggio d'apertura dice la causa, e l'esplosivo della volata resta
       l'emulsione;
     · salvata col nome nuovo, la volata salvata porta l'emulsione, non l'ANFO;
     · e col catalogo che arriva: l'emulsione si apre come emulsione, senza avvisi sul catalogo.
   ⚠️ Se la Home non si apre, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9939;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — col catalogo mancante l'esplosivo si giudica lo stesso */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "esplosivo:_catalogoMancante ? null : ESPL.map(e=>e.id), innesco:", "esplosivo:ESPL.map(e=>e.id), innesco:"],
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
const SEGNO = join(R, "__genesi-catalogo-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-catalogo-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "emulsione-bulk-gassed", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: il catalogo degli esplosivi che non arriva non cambia l'esplosivo della volata${CONTROPROVA ? " · controprova" : ""} ════════`);

for (const blocca of [true, false]) {
  console.log(`\n  ── ${blocca ? "catalogo BLOCCATO" : "catalogo che arriva"} ──`);
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { if (sessionStorage.getItem("s")) return; sessionStorage.setItem("s", "1"); localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Emulsione", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  if (blocca) await pg.route("**/esplosivi.json", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(800);
  await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  const avvio = await pg.evaluate(() => document.getElementById("toast").textContent);
  if (!(await pg.evaluate(() => !!document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]')))) { nonMisurati.push(`${blocca ? "bloccato" : "normale"}: la Home con la volata non si è aperta`); await ctx.close(); continue; }
  await pg.evaluate(() => { const t = document.getElementById("toast"); t.textContent = ""; });
  await pg.evaluate(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]').click());
  await pg.waitForTimeout(2500);
  const ap = await pg.evaluate(() => ({ toast: document.getElementById("toast").textContent, espl: window.__genesi.D2.esplosivo }));
  const CAUSA = /l’esplosivo di questa volata non è nel catalogo, che non è arrivato dalla rete/;
  if (blocca) {
    dice(/^Il catalogo degli esplosivi non è arrivato dalla rete/.test(avvio), `all'avvio un messaggio dice che il catalogo degli esplosivi non è arrivato`, avvio);
    dice(CAUSA.test(ap.toast) && ap.espl === "emulsione-bulk-gassed",
      `⛔ aperta la volata con l'emulsione: il messaggio dice la causa (la rete) e l'esplosivo della volata resta l'emulsione`, `${ap.espl} · ${ap.toast}`);
    /* come fa una persona: tocca un parametro (il burden) prima di salvare — è la lettura dei campi che rileggeva la
       tendina, e la tendina senza catalogo ha solo l'ANFO */
    await pg.evaluate(() => { const x = document.getElementById("dB"); if (x) { x.focus(); x.value = "3,1"; x.dispatchEvent(new Event("input", { bubbles: true })); x.dispatchEvent(new Event("change", { bubbles: true })); x.blur(); } });
    await pg.waitForTimeout(500);
    const dopoB = await pg.evaluate(() => ({ espl: window.__genesi.D2.esplosivo, B: window.__genesi.D2.B }));
    dice(dopoB.espl === "emulsione-bulk-gassed" && Math.abs(dopoB.B - 3.1) < 1e-9, `⛔ toccato un parametro (il burden a 3,1), l'esplosivo resta l'emulsione: la tendina, che ha solo l'ANFO, non lo riscrive`, JSON.stringify(dopoB));
    /* salvata col nome nuovo, da Home */
    await pg.evaluate(() => { const h = document.getElementById("nav-home") || document.querySelector('[data-scr="home"]'); if (h) h.click(); });
    await pg.waitForTimeout(600);
    await pg.evaluate(() => document.getElementById("hgSalva").click()); await pg.waitForTimeout(300);
    await pg.fill("#modal-campo", "Emulsione risalvata", { timeout: 3000 }).catch(() => {});
    await pg.evaluate(() => { const m = document.querySelector("#modal-foot .mbtn.primary"); if (m) m.click(); }); await pg.waitForTimeout(800);
    const salvata = await pg.evaluate(async () => { const v = (await window.__genesi.GDB.volate()).find((x) => x.nome === "Emulsione risalvata"); return v ? v.design.esplosivo : null; });
    dice(salvata === "emulsione-bulk-gassed", `⛔ e salvata col nome nuovo porta l'emulsione, non l'ANFO`, salvata);
  } else {
    dice(ap.espl === "emulsione-bulk-gassed" && !CAUSA.test(ap.toast) && !/catalogo/.test(avvio),
      `col catalogo che arriva l'emulsione si apre come emulsione, senza avvisi sul catalogo`, `${ap.espl} · ${ap.toast} · ${avvio}`);
  }
  dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
  await ctx.close();
}
await b.close(); srv.close();

const ATTESE = 7;
console.log(`\nRisultato catalogo mancante di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 3;
  console.log(buona ? "CONTROPROVA: col catalogo parziale che giudica cadono le tre righe dell'esplosivo ✔" : `✗ CONTROPROVA FALLITA: attesi 3 KO, trovati ${ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
