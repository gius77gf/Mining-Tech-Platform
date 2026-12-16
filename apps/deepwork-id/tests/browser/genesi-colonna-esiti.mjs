/* GENESI — I RIQUADRI DI RISULTATO DELLA PIANTA STANNO NELLA COLONNA (09/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-colonna-esiti.mjs [--porta=9817]
     node genesi-colonna-esiti.mjs --controprova   (toglie la colonna all'import DXF e rimette l'unità nelle celle del
                                                   confronto spalla: DEVE cadere)

   PERCHÉ ESISTE. Da uno scatto a 1366 px dopo un import DXF: tutta la schermata della pianta sta in una colonna da
   560 px centrata (pianta, strumenti, tabella, scheda), ma i cinque riquadri che compaiono sotto i bottoni
   (obiettivo di pezzatura, confronto spalla, spalla per foro, rilievo deviazioni, import DXF) non avevano nessuna
   regola: andavano da bordo a bordo dello schermo, righe di 1.300 px, e a 320 px toccavano i bordi senza margine.

   LA DOMANDA, a 320, 768 e 1366 px: ogni contenitore `d2-…-esito` della pagina (l'elenco si DERIVA dalla pagina, e
   il banco pretende di averne trovati cinque: un sesto che nasce entra da solo) ha gli stessi bordi della scheda
   della volata, al pixel. E poi il caso vero: si importa un DXF scritto da un CAD (campioni/dxf-da-cad), e il
   riquadro che ne esce — col suo testo — sta dentro la colonna.
   E la tabella del CONFRONTO SPALLA (09/12, stesso giro di scatti): a 320 px tutte e 54 le celle andavano a capo,
   «41,8» su una riga e «kg/foro» sotto. Adesso le unità stanno nell'intestazione: si chiede che la tabella stia nel
   margine e che nessuna cella di numero abbia il suo testo su due righe (lo dice il Range, non l'altezza della riga).
   ⚠️ Se la pianta non si apre o l'import non scrive niente, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9817;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const PAGINA = "apps/genesi/genesi.html";
/* ⏱️ 16/12: l'aggancio porta anche `#d2-xml-import-esito`, aggiunto alla regola la mattina stessa — fino a sera la
   controprova non mordeva più, e `iniezioni-fresche` non lo vedeva perché questa tabella si chiude sull'ultima riga. */
const DIFETTI = [[PAGINA, "#d2-obiettivo-esito,#d2-confronta-esito,#d2-burden-esito,#d2-rilievo-esito,#d2-dxf-import-esito,#d2-xml-import-esito{width:100%;max-width:560px;margin:0 auto;padding:0 14px}", "#d2-obiettivo-esito,#d2-confronta-esito,#d2-burden-esito,#d2-rilievo-esito{width:100%;max-width:560px;margin:0 auto;padding:0 14px}"],
  // l'unità di nuovo nella cella della carica, e le celle libere di andare a capo: la tabella di prima
  [PAGINA, "gfix(r.kg,1)+(r.superaCapacitaForo?' ⚠':'')", "gfix(r.kg,1)+' kg/foro'+(r.superaCapacitaForo?' ⚠':'')"],
  [PAGINA, ".cb-tab td{padding:2px 4px;white-space:nowrap}", ".cb-tab td{padding:2px 4px}"]];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) for (const [file, da, a] of DIFETTI) if (p.endsWith(file)) { const t = corpo.toString("utf8"); if (t.includes(da)) { colpiti.add(da); corpo = Buffer.from(t.split(da).join(a), "utf8"); } }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" }); s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
const SEGNO = join(R, "__genesi-colonna-esiti-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-colonna-esiti-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const CAMPIONE = join(R, "apps/deepwork-id/tests/campioni/dxf-da-cad/blocco_annidato.dxf");
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); } };
console.log(`\n════════ Genesi: i riquadri di risultato della pianta stanno nella colonna${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const errori = [];
for (const W of [320, 768, 1366]) {
  const ctx = await b.newContext({ viewport: { width: W, height: 860 } });
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  const pianta = await pg.waitForFunction(() => document.body.className.includes("scr-design") && document.getElementById("d2-scheda").getBoundingClientRect().width > 0, null, { timeout: 15000 }).then(() => true, () => false);
  if (!pianta) { nonMisurati.push(`${W} px: la pianta non si è aperta`); await ctx.close(); continue; }
  await pg.waitForTimeout(600);
  const r = await pg.evaluate(() => {
    const s = document.getElementById("d2-scheda").getBoundingClientRect();
    const fuori = [], ids = [];
    for (const e of document.querySelectorAll('[id^="d2-"][id$="-esito"]')) {
      ids.push(e.id); const q = e.getBoundingClientRect();
      if (Math.abs(q.left - s.left) > 1 || Math.abs(q.right - s.right) > 1) fuori.push(`${e.id} ${Math.round(q.left)}–${Math.round(q.right)}`);
    }
    return { ids, fuori, scheda: `${Math.round(s.left)}–${Math.round(s.right)}` };
  });
  /* «almeno 5», non «5»: l'elenco si deriva dalla pagina, e il 16/12 è nato il sesto (`#d2-xml-import-esito`) — col numero
     fisso il banco accusava sei riquadri tutti allineati */
  dice(r.ids.length >= 5 && r.fuori.length === 0, `⛔ ${W} px: i ${r.ids.length} riquadri di risultato hanno i bordi della scheda (${r.scheda})`, JSON.stringify(r));
  // ── il confronto spalla: la tabella sta nel margine, e ogni numero resta su una riga
  await pg.evaluate(() => document.getElementById("btn-confronta-burden").click());
  const campo = await pg.waitForSelector("#modal-campo", { state: "visible", timeout: 8000 }).catch(() => null);
  if (campo) { await campo.fill("18"); await pg.keyboard.press("Enter"); }
  const tabella = await pg.waitForFunction(() => document.querySelectorAll("#d2-confronta-esito table tr").length >= 5, null, { timeout: 10000 }).then(() => true, () => false);
  if (!tabella) nonMisurati.push(`${W} px: la tabella del confronto spalla non è comparsa`);
  else {
    const c = await pg.evaluate(() => {
      const box = document.getElementById("d2-confronta-esito"), tb = box.querySelector("table"), cs = getComputedStyle(box);
      const utile = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      // una cella di numero «a capo» ha il suo testo su più righe: lo dice il Range, non l'altezza (l'⚠ alza la riga)
      const aCapo = [...tb.querySelectorAll("td:not(.cb-a)")].filter((td) => {
        const r = document.createRange(); const n = td.firstChild && td.firstChild.nodeType === 3 ? td.firstChild : (td.querySelector("span") || td).firstChild;
        if (!n) return false; r.selectNodeContents(td.firstElementChild && td.firstElementChild.tagName === "SPAN" ? td.firstElementChild : td);
        const tops = new Set([...r.getClientRects()].filter((q) => q.width > 0.5 && !(q.height < 14)).map((q) => Math.round(q.top))); return tops.size > 1;
      }).map((td) => td.textContent);
      return { tab: Math.round(tb.getBoundingClientRect().width), utile: Math.round(utile), celle: tb.querySelectorAll("td:not(.cb-a)").length, aCapo };
    });
    dice(c.celle >= 30 && c.tab <= c.utile + 1 && c.aCapo.length === 0, `⛔ ${W} px: la tabella del confronto spalla sta nel margine (${c.tab} in ${c.utile} px) e nessuna delle ${c.celle} celle di numero va a capo`, JSON.stringify(c));
  }
  await pg.setInputFiles("#dxfImportFile", CAMPIONE);
  const scritto = await pg.waitForFunction(() => (document.getElementById("d2-dxf-import-esito").textContent || "").includes("orientamento"), null, { timeout: 10000 }).then(() => true, () => false);
  if (!scritto) { nonMisurati.push(`${W} px: l'import del DXF non ha scritto il riquadro`); await ctx.close(); continue; }
  const d = await pg.evaluate(() => {
    // il bordo del CONTENUTO della scheda, non della sua scatola: a 320 px la colonna è larga quanto lo schermo e il
    // margine laterale lo dà solo l'imbottitura — confrontando la scatola, un riquadro che tocca i bordi passerebbe.
    const S = document.getElementById("d2-scheda"), s = S.getBoundingClientRect(), cs = getComputedStyle(S), box = document.getElementById("d2-dxf-import-esito");
    const sx = s.left + parseFloat(cs.paddingLeft), dx = s.right - parseFloat(cs.paddingRight);
    const figli = [...box.children].map((c) => c.getBoundingClientRect());
    return { n: figli.length, sx, dx, fuori: figli.filter((q) => q.left < sx - 1 || q.right > dx + 1).length,
      largo: Math.round(Math.max(...figli.map((q) => q.width))), pagina: document.documentElement.scrollWidth <= innerWidth };
  });
  dice(d.n >= 2 && d.fuori === 0 && d.pagina, `⛔ ${W} px: dopo un import DXF vero i ${d.n} blocchi del riquadro stanno dentro il margine della colonna (il più largo ${d.largo} px) e la pagina non scorre di lato`, JSON.stringify(d));
  await ctx.close();
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);
const ATTESE = 10;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato riquadri nella colonna (Genesi): ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (tre larghezze × tre domande, gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)` : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
