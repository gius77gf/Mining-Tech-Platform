/* GENESI — LA RICONCILIAZIONE: L'OVERSIZE È UNA PERCENTUALE VERA, E LE UNITÀ STANNO AL LORO POSTO.
     node genesi-riconciliazione-oversize.mjs [--porta=9009]
     node genesi-riconciliazione-oversize.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 usando la Riconciliazione su un telefono come la userebbe chi torna dalla cava: valori digitati
   coi tasti, «Salva» premuto, storico e file aperti. Scarti, salvataggio e file erano a posto. Non lo era:
     · «Oversize reale %»: era un campo `type="number"`, e digitando «12,5» diventava «125» (la virgola
       scartata, le cifre tenute). Si salvava **125 %**, con «Riconciliazione salvata»; e si salvavano «150» e
       «−3» — `min` e `max` sul campo non fermano niente;
     · le unità accanto ai tre campi «Reale» erano testo nudo: sul telefono «cm» e «mm/s» cadevano sotto il
       campo e «m» no, e sembravano pezzi di testo rimasti orfani;
     · il campo «Nome/data» era largo 160 px anche con tutta la riga libera: un nome normale ci stava tagliato.

   ⚠️ LA PRECONDIZIONE: se la finestra non si apre il caso va fra i NON MISURATI e il banco non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: si digita con la tastiera del banco (i tasti arrivano uno alla volta, come da
   un telefono, ma senza la sua tastiera numerica); lo storico si legge dalla chiave del browser, cioè lavorando
   da soli sul computer, non dentro un'organizzazione. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9009;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `<input id="ric-ovs" type="text" inputmode="decimal" style="width:58px"> %</label>`, `<input id="ric-ovs" type="number" min="0" max="100" style="width:58px"> %</label>`],
  [PAGINA, `if(!_ro.ok){ toast(messaggioNumero(_ro, LIMITE_OVERSIZE.nome, LIMITE_OVERSIZE), 'err'); _ovsEl.focus(); return; } }`, `}`],
  [PAGINA, `inputmode="decimal" min="0"><span class="ric-u">cm</span></div>`, `inputmode="decimal" min="0"> cm</div>`],
  [PAGINA, `<input id="ric-nome" type="text" style="flex:1 1 auto;min-width:0;width:100%"`, `<input id="ric-nome" type="text" style="width:160px"`],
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
const SEGNO = join(R, "__genesi-ovs-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-ovs-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 360))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const tuttiErrori = [];
const apri = async (w, h) => {
  const cx = await b.newContext({ viewport: { width: w, height: h }, locale: "it-IT", acceptDownloads: true });
  const pg = await cx.newPage(); pg.on("pageerror", (e) => tuttiErrori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(500);
  await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
  await pg.waitForTimeout(2800);
  await pg.evaluate(() => { const e = document.getElementById("riconOpen"); if (e) e.click(); });
  const su = await pg.waitForFunction(() => document.getElementById("ric-ovs") && getComputedStyle(document.getElementById("riconModal")).display !== "none", null, { timeout: 8000 }).then(() => true).catch(() => false);
  await pg.waitForTimeout(500);
  return { cx, pg, su };
};
const salvati = (pg) => pg.evaluate(() => { for (const k of Object.keys(localStorage)) { if (!/ricon/i.test(k)) continue; try { const a = JSON.parse(localStorage.getItem(k)); if (Array.isArray(a)) return a.map((r) => r && r.real); } catch (e) {} } return []; });
const toast = (pg) => pg.evaluate(() => (document.getElementById("toast") || {}).textContent || "");

console.log(`\n════════ Genesi: l'oversize e le unità della Riconciliazione${CONTROPROVA ? " · controprova" : ""} ════════`);

/* ── 1. SI DIGITA, SI SALVA, SI GUARDA CHE COSA È RIMASTO ── */
for (const [scritto, attesa, come, segno] of [
  ["12,5", 12.5, "con la virgola: si salva 12,5 (prima: «125», e si salvava 125 %)", "virgola"],
  ["150", "rifiuto", "più di cento: il salvataggio si ferma e dice che il massimo è 100 %", "limite"],
  ["-3", "rifiuto", "negativo: il salvataggio si ferma e dice che non ha senso", "limite"],
  ["", null, "lasciato vuoto: si salva, e l'oversize resta non scritto (non zero)", undefined],
]) {
  const { cx, pg, su } = await apri(390, 664);
  if (!su) { nonMisurati.push(`con «${scritto}» la finestra della Riconciliazione non si è aperta`); await cx.close(); continue; }
  await pg.locator("#ric-x50").scrollIntoViewIfNeeded(); await pg.locator("#ric-x50").click(); await pg.keyboard.type("26", { delay: 30 });
  await pg.locator("#ric-ovs").scrollIntoViewIfNeeded(); await pg.locator("#ric-ovs").click(); if (scritto) await pg.keyboard.type(scritto, { delay: 40 });
  await pg.locator("#ric-note").click(); await pg.waitForTimeout(200);
  const nelCampo = await pg.evaluate(() => document.getElementById("ric-ovs").value);
  await pg.evaluate(() => document.getElementById("riconSave").click()); await pg.waitForTimeout(800);
  const t = await toast(pg), st = await salvati(pg), fuoco = await pg.evaluate(() => (document.activeElement || {}).id || "");
  if (attesa === "rifiuto")
    dice(st.length === 0 && /oversize reale/.test(t) && !/salvata/i.test(t) && fuoco === "ric-ovs",
      `⛔ oversize «${scritto}» — ${come}; niente entra nello storico e il cursore torna sul campo`, JSON.stringify({ toast: t, salvati: st.length, fuoco, nelCampo }), segno);
  else
    dice(st.length === 1 && st[0].ovs === attesa && st[0].x50 === 26 && /salvata/i.test(t) && nelCampo === scritto,
      `${attesa === null ? "" : "⛔ "}oversize «${scritto}» — ${come}`, JSON.stringify({ toast: t, salvato: st[0], nelCampo }), segno);
  if (scritto === "12,5") {
    const d = pg.waitForEvent("download", { timeout: 8000 }).catch(() => null);
    await pg.evaluate(() => document.getElementById("riconExport").click()); const f = await d, csv = f ? readFileSync(await f.path(), "utf8").split(/\r?\n/) : null;
    if (!csv) nonMisurati.push("il file dello storico non è uscito");
    else { const i = csv[0].split(";").indexOf("oversize_reale_pct");
      dice(i > 0 && csv[1].split(";")[i] === "12.5", "e nel file dello storico la cella dell'oversize è «12.5» (un numero col punto, come le altre colonne del file)", JSON.stringify([i, (csv[1] || "").split(";")[i]]), "virgola"); }
  }
  await cx.close();
}

/* ── 2. LE UNITÀ E IL NOME, GUARDATI ── */
for (const [w, h] of [[390, 664], [320, 568], [1100, 800]]) {
  const { cx, pg, su } = await apri(w, h);
  if (!su) { nonMisurati.push(`a ${w}×${h} la finestra della Riconciliazione non si è aperta`); await cx.close(); continue; }
  const m = await pg.evaluate(() => { const o = {};
    o.unita = ["x50", "ppv", "fly"].map((k) => { const i = document.getElementById("ric-" + k), u = i.parentElement.querySelector(".ric-u"); if (!u) return { k, manca: true }; const a = i.getBoundingClientRect(), c = u.getBoundingClientRect();
      return { k, testo: u.textContent, sotto: c.top >= a.bottom - 1, accanto: c.left >= a.right - 1 && c.top < a.bottom - 1, dentro: c.right <= i.parentElement.getBoundingClientRect().right + 1 }; });
    const n = document.getElementById("ric-nome"), nr = n.getBoundingClientRect(), riga = n.closest("div").getBoundingClientRect(); o.nome = { largo: Math.round(nr.width), riga: Math.round(riga.width), fuori: nr.right > riga.right + 1 };
    o.corpo = document.documentElement.scrollWidth + "/" + innerWidth; return o; });
  const telefono = w <= 480;
  dice(m.unita.every((u) => !u.manca && u.dentro && (telefono ? u.sotto : u.accanto)) && m.unita.map((u) => u.testo).join(" ") === "cm mm/s m" && m.corpo === w + "/" + w,
    `⛔ a ${w}×${h} le tre unità («cm», «mm/s», «m») stanno ${telefono ? "TUTTE sotto il loro campo (prima: due sotto e una accanto)" : "accanto al loro campo"}, dentro la cella`, JSON.stringify(m.unita), "unita");
  if (w === 390) dice(m.nome.largo >= 200 && !m.nome.fuori, `a ${w}×${h} il campo «Nome/data» usa la riga che ha (${m.nome.largo} px su ${m.nome.riga}; prima: 160 fissi)`, JSON.stringify(m.nome), "nome");
  await cx.close();
}
dice(tuttiErrori.length === 0, "nessun errore di pagina in nessun caso", tuttiErrori[0]);

const ATTESE = 10;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato oversize e unità della Riconciliazione di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (4 valori digitati, il file, 3 misure di schermo, il nome, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["virgola", "limite", "unita", "nome"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
