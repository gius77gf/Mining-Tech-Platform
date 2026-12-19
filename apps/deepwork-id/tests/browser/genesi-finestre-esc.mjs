/* GENESI — LE SEI FINESTRE SI CHIUDONO CON ESC E COL TOCCO FUORI, COME QUELLA DEL CORE (10/12).
   ─────────────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-finestre-esc.mjs [--porta=9905]
     node genesi-finestre-esc.mjs --controprova            (toglie il meccanismo: DEVE cadere)
     node genesi-finestre-esc.mjs --controprova=guardie    (toglie le tre guardie: DEVE cadere)
     node genesi-finestre-esc.mjs --controprova=tastiera   (toglie il giro del Tab e il ritorno del fuoco: DEVE cadere)

   PERCHÉ ESISTE. Il condiviso chiude `#modal` con Esc e col tocco fuori, come il core; ma le finestre di Genesi sono
   `.gmodal` — confronto A/B, riconciliazione, Signature-hole, misura dalla foto, legge di sito, volata per Sentinella —
   e misurate tutte e sei non si chiudevano né con Esc né col tocco fuori: solo col loro «Chiudi».

   LE DOMANDE, a 1366×860, su una volata da 24 fori:
     · per ognuna delle sei: Esc la chiude; riaperta, un tocco sullo sfondo la chiude;
     · un trascinamento cominciato DENTRO la finestra e finito sullo sfondo NON la chiude;
     · con la conferma condivisa aperta SOPRA una finestra di Genesi, Esc chiude solo la conferma;
     · nessun errore di pagina.
     · aperta ognuna delle cinque che si aprono dalla pianta (dal 19/12; prima la sola riconciliazione), 30 Tab e 30 Maiuscolo+Tab restano DENTRO la finestra (prima: 40 su 40 finivano
       sulla pagina sotto lo sfondo sfocato), e chiusa con Esc il fuoco torna sul bottone che l'aveva aperta;
     · nella misura dalla foto, con un blocco tracciato a metà (tre tocchi in modo «blocco»), Esc NON chiude la
       finestra, e dal 18/12 dice perché; chiuso il blocco con Invio, Esc la chiude. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const MODO = (process.argv.find((a) => a.startsWith("--controprova")) || "").split("=")[1] || (process.argv.includes("--controprova") ? "tutto" : null);
const CONTROPROVA = !!MODO;
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9905;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci], due controprove — senza il meccanismo, e senza le due guardie */
const PAGINA = "apps/genesi/genesi.html";
const TUTTI = {
  /* ⏱️ 15/12 — riancorata: dal 10/12 (l'«Approfondimento» entrato fra le finestre) la riga legge `FINESTRE` e non più
     '.gmodal', e il pezzo cercato non c'era più — per cinque giorni la controprova «tutto» ha detto «0/1, non distingue»
     senza che nessun controllo lo vedesse: la tabella si chiama `TUTTI`, un nome fuori dal vocabolario di
     `iniezioni-fresche` (che adesso lo conosce). */
  tutto: [[PAGINA, "  const FINESTRE='.gmodal, #esplInfo';\n  const aperta=()=>{", "  const FINESTRE='.gmodal, #esplInfo';\n  return;\n  const aperta=()=>{"]],
  guardie: [[PAGINA, "const md=document.getElementById('modal'); if(md&&md.classList.contains('show')) return;\n    const m=aperta();", "const m=aperta();"],
            [PAGINA, "if(e.target===m && partito===m) chiudi(m);", "if(e.target===m) chiudi(m);"],
            [PAGINA, "    if(m.id==='fotoModal' && _foto.corrente && _foto.corrente.length){ toast('Un blocco è a metà: chiudilo (Invio) o togli i suoi punti (Ctrl+Z), poi Esc chiude la finestra'); return; }\n", ""]],
  tastiera: [[PAGINA, "    if(e.key!=='Tab') return;\n    const md=", "    return;\n    const md="],
             [PAGINA, "else { if(prima && prima.isConnected && prima.focus)", "else { if(false && prima)"]],
};
const DIFETTI = MODO ? (TUTTI[MODO] || []) : [];
if (MODO && !TUTTI[MODO]) { console.error(`✗ controprova sconosciuta: ${MODO}`); process.exit(2); }
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    let t = null;
    for (const [file, da, a] of DIFETTI) {
      if (!p.endsWith(file)) continue;
      if (t === null) t = corpo.toString("utf8");
      if (t.includes(da)) { colpiti.add(da); t = t.split(da).join(a); }
    }
    if (t !== null) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-finestre-esc-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-finestre-esc-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: le finestre si chiudono con Esc e col tocco fuori${CONTROPROVA ? " · controprova " + MODO : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard",
  innesco: "nonel", roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, incl: 0,
  sequenza: "diagonale", ritardo: 42, ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const errori = [];
const ctx = await b.newContext({ viewport: { width: 1366, height: 860 } });
const pg = await ctx.newPage();
pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
  localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
await pg.waitForFunction(() => window.__genesi && window.__genesi.D2 && window.__genesi.D2.holes.length === 24, null, { timeout: 15000 }).catch(() => {});
const visibile = (m) => pg.evaluate((id) => { const x = document.getElementById(id); return !!x && getComputedStyle(x).display !== "none"; }, m);
const apri = async (ap, m) => { await pg.evaluate((a) => { const x = document.getElementById(a); if (x) x.click(); }, ap); await pg.waitForTimeout(250); return visibile(m); };
const FINESTRE = [["cmpShow", "cmpModal", "confronto A/B"], ["riconOpen", "riconModal", "riconciliazione"], ["sigOpen", "sigModal", "Signature-hole"],
  ["fotoOpen", "fotoModal", "misura dalla foto"], ["sitoOpen", "sitoModal", "legge di sito"], ["sentOpen", "sentModal", "volata per Sentinella"]];
for (const [ap, m, nome] of FINESTRE) {
  if (!(await apri(ap, m))) { nonMisurati.push(`«${nome}» non si è aperta`); continue; }
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
  const dopoEsc = await visibile(m);
  if (dopoEsc) await pg.evaluate((id) => { document.getElementById(id).style.display = "none"; }, m);
  if (!(await apri(ap, m))) { nonMisurati.push(`«${nome}» non si è riaperta`); continue; }
  await pg.mouse.click(6, 6); await pg.waitForTimeout(200);
  const dopoFuori = await visibile(m);
  if (dopoFuori) await pg.evaluate((id) => { document.getElementById(id).style.display = "none"; }, m);
  dice(!dopoEsc && !dopoFuori, `⛔ «${nome}»: si chiude con Esc e col tocco sullo sfondo`, JSON.stringify({ dopoEsc, dopoFuori }));
}
/* il trascinamento: comincia sul titolo della finestra e finisce sullo sfondo */
if (await apri("sitoOpen", "sitoModal")) {
  const r = await pg.evaluate(() => { const c = document.querySelector("#sitoModal h3, #sitoModal .gmodal-card") || document.querySelector("#sitoModal").firstElementChild; const q = c.getBoundingClientRect(); return { x: q.x + 30, y: q.y + 20 }; });
  await pg.mouse.move(r.x, r.y); await pg.mouse.down(); await pg.mouse.move(6, 6, { steps: 5 }); await pg.mouse.up(); await pg.waitForTimeout(200);
  dice(await visibile("sitoModal"), "⛔ un trascinamento cominciato dentro e finito sullo sfondo NON chiude la finestra");
  /* la conferma condivisa sopra: Esc chiude solo lei */
  await pg.evaluate(() => { if (typeof window.chiedi === "function") window.chiedi("Prova del banco?", () => {}); });
  await pg.waitForTimeout(300);
  const conferma = await pg.evaluate(() => { const x = document.getElementById("modal"); return !!x && x.classList.contains("show"); });
  if (!conferma) nonMisurati.push("la conferma condivisa non si è aperta sopra la finestra");
  else {
    await pg.keyboard.press("Escape"); await pg.waitForTimeout(250);
    const r2 = await pg.evaluate(() => ({ conferma: document.getElementById("modal").classList.contains("show"), finestra: getComputedStyle(document.getElementById("sitoModal")).display !== "none" }));
    dice(!r2.conferma && r2.finestra, "⛔ con la conferma condivisa aperta sopra, Esc chiude solo la conferma e la finestra resta", JSON.stringify(r2));
  }
} else nonMisurati.push("la legge di sito non si è aperta per le prove sulle guardie");
/* la tastiera dentro la finestra — prima si chiude la legge di sito rimasta aperta dalla prova sopra: con due finestre
   aperte la trappola lavora su quella in cima, e nel prodotto due insieme non capitano (una copre i bottoni dell'altra) */
await pg.evaluate(() => { const c = document.getElementById("sitoClose"); if (c) c.click(); });
if (await visibile("sitoModal")) nonMisurati.push("la legge di sito non si è chiusa prima della prova della tastiera");
/* si apre come la apre chi usa la tastiera: fuoco sul bottone e Invio (un `click()` da codice non dà il fuoco al bottone).
   ⏱️ 19/12: fino a oggi solo la riconciliazione. Il meccanismo è uno per tutte, ma la domanda è per finestra: una che
   al disegno si prende il fuoco, o che si apre da un bottone che il fuoco non lo trattiene, cadrebbe da sola — e un
   campione solo non lo distingue. Qui le cinque che si aprono dalla pianta; la sesta, la misura dalla foto, ha il
   bottone nel pannello del 3D (misurata a mano il 19/12: Tab dentro 30 su 30, il fuoco torna su «📷 Misura dalla foto»). */
for (const [ap, m, nome] of FINESTRE.filter(([, mm]) => mm !== "fotoModal")) {
  await pg.evaluate((a) => { const b = document.getElementById(a); if (b) { b.scrollIntoView({ block: "center" }); b.focus(); } }, ap);
  await pg.keyboard.press("Enter"); await pg.waitForTimeout(300);
  if (!(await visibile(m))) { nonMisurati.push(`«${nome}» non si è aperta per la prova della tastiera`); continue; }
  const giro = async (tasto) => { let fuori = 0; for (let k = 0; k < 30; k++) { await pg.keyboard.press(tasto);
    if (!(await pg.evaluate((id) => document.getElementById(id).contains(document.activeElement), m))) fuori++; } return fuori; };
  const fTab = await giro("Tab"), fSu = await giro("Shift+Tab");
  dice(fTab === 0 && fSu === 0, `⛔ 30 Tab e 30 Maiuscolo+Tab restano dentro «${nome}»`, JSON.stringify({ fuoriTab: fTab, fuoriMaiuscoloTab: fSu }));
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
  /* ⚠️ il ritorno si misura su un'apertura SUA, non in coda al giro del Tab: 30 avanti e 30 indietro riportano il fuoco
     al punto di partenza anche SENZA la gabbia — e il punto di partenza è proprio il bottone. Misurato nella controprova
     del 19/12: sulla legge di sito il ritorno «passava» col meccanismo tolto. Qui il fuoco si mette su un comando DENTRO
     la finestra, come chi ci sta lavorando, e poi Esc. */
  if (await visibile(m)) await pg.evaluate((id) => { document.getElementById(id).style.display = "none"; }, m);
  await pg.evaluate((a) => { const b = document.getElementById(a); if (b) b.focus(); }, ap);
  await pg.keyboard.press("Enter"); await pg.waitForTimeout(300);
  const dentro = await pg.evaluate((id) => { const c = document.querySelector("#" + id + " .gmodal-foot button"); if (c) c.focus(); return !!c && document.activeElement === c; }, m);
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
  const chi = await pg.evaluate(() => (document.activeElement || {}).id || null);
  if (!dentro) nonMisurati.push(`«${nome}»: riaperta, il fuoco non è entrato nella finestra`);
  else dice(chi === ap, `⛔ «${nome}» chiusa con Esc dall'interno, il fuoco torna sul bottone che l'aveva aperta`, chi);
  if (await visibile(m)) await pg.evaluate((id) => { document.getElementById(id).style.display = "none"; }, m);
}
/* la misura dalla foto con un blocco a metà */
if (await apri("fotoOpen", "fotoModal")) {
  const png = await pg.evaluate(() => { const c = document.createElement("canvas"); c.width = 800; c.height = 600; const x = c.getContext("2d");
    x.fillStyle = "rgb(100,100,100)"; x.fillRect(0, 0, 800, 600); x.fillStyle = "rgb(200,200,200)"; x.fillRect(300, 200, 200, 200);
    return c.toDataURL("image/png").split(",")[1]; });
  await pg.setInputFiles("#fotoFile", { name: "cumulo.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") });
  await pg.waitForFunction(() => document.getElementById("fotoCan").width === 800, null, { timeout: 8000 }).catch(() => {});
  if (await pg.evaluate(() => document.getElementById("fotoCan").width) !== 800) nonMisurati.push("la foto non si è caricata nella finestra");
  else {
    await pg.evaluate(() => document.getElementById("fotoModoBlocco").click());
    const tocca = async (x, y) => { const r = await pg.evaluate(() => { const c = document.getElementById("fotoCan"); c.scrollIntoView({ block: "center" }); const q = c.getBoundingClientRect(); return { l: q.left, t: q.top, w: q.width, h: q.height, cw: c.width, ch: c.height }; });
      await pg.mouse.click(r.l + x / r.cw * r.w, r.t + y / r.ch * r.h); await pg.waitForTimeout(120); };
    await tocca(300, 200); await tocca(500, 200); await tocca(500, 400);
    await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
    const detto = await pg.evaluate(() => (document.getElementById("toast") || {}).textContent || "");
    dice(await visibile("fotoModal") && /Un blocco è a metà/.test(detto),
      `⛔ con un blocco tracciato a metà nella misura dalla foto, Esc NON chiude la finestra, e dice perché («${detto.slice(0, 60)}»)`, detto);
    await pg.keyboard.press("Enter"); await pg.waitForTimeout(200);
    await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
    dice(!(await visibile("fotoModal")), "chiuso il blocco con Invio, Esc chiude la finestra");
  }
} else nonMisurati.push("la misura dalla foto non si è aperta per la prova del blocco a metà");
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 21;
if (nonMisurati.length) console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
console.log(`\nRisultato finestre di Genesi con Esc e tocco fuori: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (CONTROPROVA) {
  const mancati = DIFETTI.filter(([, da]) => !colpiti.has(da)).map(([, da]) => da.trim().slice(0, 60));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo${mancati.length ? " — MANCANO: " + mancati.join(" | ") : ""})`);
  const minimo = MODO === "tutto" ? 6 : MODO === "tastiera" ? 10 : 3;
  const buona = colpiti.size === DIFETTI.length && !nonMisurati.length && ko >= minimo && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: senza ${MODO === "tutto" ? "il meccanismo" : MODO === "tastiera" ? "la tastiera" : "le guardie"} il banco cade (${ko} prove)` : `✗ CONTROPROVA NON RIUSCITA: il banco non distingue`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
