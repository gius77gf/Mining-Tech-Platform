/* GENESI — IL CONTORNO ASSISTITO DEI BLOCCHI NELLA FOTO DEL CUMULO («🪄 Tocco»), USATO COME LO USA UNA PERSONA (09/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-foto-tocco.mjs [--porta=9788]
     node genesi-foto-tocco.mjs --controprova   (rimette i difetti: DEVE cadere)

   PERCHÉ ESISTE. Nella finestra «📷 Misura dalla foto» il modo «🪄 Tocco» propone il contorno di un blocco da un tocco
   solo; il conto è nel modulo (`regioneDaTocco`, `contornoDaMaschera`, `semplificaPoligono`, provati in run-kpi), ma la
   pagina riduce la foto per l'analisi, riporta il contorno ai pixel della foto e lascia correggere la proposta.

   LE DOMANDE, su una foto costruita qui (2000×1500, ridotta a metà per l'analisi; fondo grigio 100; riferimento di
   400 px dichiarato 100 cm, cioè 0,25 cm per pixel), a 1366×860 col mouse e a 320×640 col dito:
     · un tocco nel blocco A (400×400 px) propone un blocco da 112,8 cm, segnato in verde con «Più largo / Più
       stretto / Scarta»;
     · il blocco C ha due facce di luce diversa (160 e 185): il tocco ne prende una (50,5 cm), «Più largo» lo rifà
       intero (71,4 cm) SENZA aggiungere un blocco;
     · un tocco su un blocco già tracciato non lo conta due volte, e lo dice;
     · «Più stretto» torna alla faccia, «Scarta» toglie la proposta, «Annulla l'ultimo punto» toglie i punti del
       contorno a mano uno per volta, «Togli i riferimenti» lascia la finestra senza misure (e lo dice);
     · il blocco D tagliato dal bordo della foto si prende e la finestra avvisa che la sua misura è per difetto;
     · un tocco sul fondo non propone niente e dice perché (trabocca);
     · «Carica foto» con dei blocchi tracciati chiede prima (e la domanda sta sopra la finestra), «Annulla» non tocca niente;
     · «Usa queste misure» manda «112,8 71,4 45,1» al confronto, e il report stampato porta la pezzatura misurata;
     · ⏱️ una SECONDA foto chiede se aggiungersi, e «Aggiungi» porta il confronto a «112,8 71,4 45,1 56,4 28,2»; la
       riconciliazione dice «5 blocchi tracciati su 2 foto»; misure scritte a mano non si sostituiscono senza chiedere.
   ⚠️ Se la finestra non si apre o la foto non si carica, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9788;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — «Più largo» aggiunge un blocco invece di rifare la proposta; il
   contorno non torna ai pixel della foto (la foto è ridotta a metà per l'analisi, quindi le misure si dimezzano); un
   tocco sul fondo propone il fondo intero invece di dire che trabocca; l'avviso sul blocco tagliato dal bordo sparisce. */
const PAGINA = "apps/genesi/genesi.html", MODULO = "apps/genesi/genesi-data.js";
const DIFETTI = [
  [PAGINA, "if(sostituisci && _fotoPropostaViva()) _foto.blocchi[_foto.blocchi.length-1]=blocco; else _foto.blocchi.push(blocco);", "_foto.blocchi.push(blocco);"],
  [PAGINA, "escludi:mascheraDaPoligoni(_altri, a.width, a.height, a.fx, a.fy) }", "escludi:null }"],
  [PAGINA, "const _altri=(sostituisci && _fotoPropostaViva()) ? _foto.blocchi.slice(0,-1) : _foto.blocchi;", "const _altri=_foto.blocchi;"],
  [PAGINA, "{ x:q.x*a.fx, y:q.y*a.fy }", "{ x:q.x, y:q.y }"],
  [MODULO, "if (++area > maxArea)", "if (++area > maxArea * 9)"],
  [PAGINA, "(_foto.proposta.toccaBordo?", "(false?"],
  [PAGINA, "if(_foto.blocchi.some(b=>puntoNelPoligono(p,b)))", "if(false)"],
  [PAGINA, "if(_foto.img && (n || _foto.scale.length)){", "if(false){"],
  [PAGINA, "nuova = ris==='extra' ? new Map([..._fotoSerie, [_foto.id, testo]]) :", "nuova = false ? 0 :"],
  [PAGINA, "const si=await chiedi('Sostituire le misure scritte?',", "const si=true||await chiedi('Sostituire le misure scritte?',"],
  [PAGINA, "(dentro?' (questa foto compresa", "(!dentro?' (questa foto compresa"],
  [PAGINA, "'Sostituiscile', true, 'Aggiungi');", "'Sostituiscile', false, 'Aggiungi');"],
  [PAGINA, "if(_foto.corrente.length) _foto.corrente.pop(); else", "if(_foto.corrente.length) _foto.corrente=[]; else"],
  [PAGINA, "$('fotoTogliScale').onclick=()=>{ _foto.scale=[];", "$('fotoTogliScale').onclick=()=>{ "],
  [PAGINA, "verso>0 ? q.tol*_FOTO_TOL.passo : q.tol/_FOTO_TOL.passo", "verso>0 ? q.tol*_FOTO_TOL.passo : q.tol*_FOTO_TOL.passo"],
  [PAGINA, "misurata:_measDist ? {", "misurata:false ? {"],
  [PAGINA, "if(_nBordo) righe.push(", "if(false) righe.push("],
  [PAGINA, "if(_finestraSopraLaScena()) return;\n  if(e.code==='Space')", "if(e.code==='Space')"],
  [PAGINA, "else if(e.key==='Enter' && _foto.modo==='blocco'", "else if(false && e.key==='Enter' && _foto.modo==='blocco'"],
  [PAGINA, "    _fotoSerie.delete(_foto.id);\n", "    _fotoSerie.clear();\n"],
  [PAGINA, "for(let k=_foto.blocchi.length-1;k>=0;k--) if(puntoNelPoligono(p,_foto.blocchi[k])){ i=k; break; }", "if(_foto.blocchi.length && puntoNelPoligono(p,_foto.blocchi[_foto.blocchi.length-1])) i=_foto.blocchi.length-1;"],
];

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
const SEGNO = join(R, "__genesi-foto-tocco-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-foto-tocco-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il contorno assistito dei blocchi («🪄 Tocco»)${CONTROPROVA ? " · controprova" : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

for (const [nome, W, H, dito] of [["computer 1366×860", 1366, 860, false], ["telefono 320×640", 320, 640, true]]) {
  console.log(`\n  ── ${nome} ──`);
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: dito, hasTouch: dito });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  if (W < 760) { await pg.evaluate(() => { const x = document.getElementById("btnParams"); if (x) x.click(); }); await pg.waitForTimeout(500); }
  await pg.evaluate(() => { const o = document.getElementById("fotoOpen"); if (o) { o.scrollIntoView(); o.click(); } });
  await pg.waitForTimeout(300);
  const aperta = await pg.evaluate(() => { const m = document.getElementById("fotoModal"); return !!m && getComputedStyle(m).display !== "none"; });
  if (!aperta) { nonMisurati.push(`${nome}: la finestra «Misura dalla foto» non si è aperta`); await ctx.close(); continue; }
  const png = await pg.evaluate(() => { const c = document.createElement("canvas"); c.width = 2000; c.height = 1500; const x = c.getContext("2d");
    x.fillStyle = "rgb(100,100,100)"; x.fillRect(0, 0, 2000, 1500);
    x.fillStyle = "rgb(200,200,200)"; x.fillRect(800, 500, 400, 400);                         // A
    x.fillStyle = "rgb(160,160,160)"; x.fillRect(1400, 100, 160, 200);                        // C, faccia in ombra
    x.fillStyle = "rgb(185,185,185)"; x.fillRect(1560, 100, 160, 200);                        // C, faccia in luce
    x.fillStyle = "rgb(210,210,210)"; x.fillRect(0, 1000, 160, 160);                          // D, tagliato dal bordo
    x.fillStyle = "rgb(220,220,220)"; x.fillRect(1700, 1200, 100, 100);                       // E, da scartare
    x.fillStyle = "rgb(255,171,0)"; x.fillRect(200, 1300, 400, 10);                           // il riferimento
    return c.toDataURL("image/png").split(",")[1]; });
  await pg.setInputFiles("#fotoFile", { name: "cumulo.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") });
  await pg.waitForFunction(() => document.getElementById("fotoCan").width === 2000, null, { timeout: 8000 }).catch(() => {});
  if (await pg.evaluate(() => document.getElementById("fotoCan").width) !== 2000) { nonMisurati.push(`${nome}: la foto non si è caricata nella finestra`); await ctx.close(); continue; }
  const tocca = async (x, y) => {
    const r = await pg.evaluate(() => { const c = document.getElementById("fotoCan"); c.scrollIntoView({ block: "center" }); const q = c.getBoundingClientRect(); return { l: q.left, t: q.top, w: q.width, cw: c.width, ch: c.height, h: q.height }; });
    const px = r.l + x / r.cw * r.w, py = r.t + y / r.ch * r.h;
    if (dito) await pg.touchscreen.tap(px, py); else await pg.mouse.click(px, py);
    await pg.waitForTimeout(120);
  };
  const stato = () => pg.evaluate(() => ({ st: document.getElementById("fotoStato").textContent, res: document.getElementById("fotoRes").innerText.replace(/\s+/g, " "),
    prop: getComputedStyle(document.getElementById("fotoProposta")).display !== "none" }));
  /* i bottoni della proposta si premono senza aspettare che siano visibili: con un difetto rimesso possono restare
     nascosti, e `pg.click` aspetterebbe trenta secondi e farebbe crollare il banco invece di far cadere la riga */
  const premi = (id) => pg.evaluate((x) => { const e = document.getElementById(x); if (e) e.click(); }, id);
  const nBl = (t) => (t.res.match(/blocchi tracciati: (\d+)/) || [])[1];
  /* il riferimento */
  await premi("fotoModoScala"); await pg.fill("#fotoCm", "100", { timeout: 2000 }).catch(() => {}); await tocca(200, 1305); await tocca(600, 1305);
  /* A */
  await premi("fotoModoTocco"); await tocca(1000, 700);
  const a = await stato();
  dice(nBl(a) === "1" && a.prop && /x50 dalla foto/.test(a.res) === false && /Proposta in verde/.test(a.st),
    `⛔ un tocco nel blocco A propone un blocco, segnato come proposta con i suoi tre bottoni`, JSON.stringify(a));
  /* C: una faccia, poi «Più largo» */
  await tocca(1450, 200);
  const c1 = await stato();
  dice(nBl(c1) === "2" && /il più piccolo tracciato 50,5 cm/.test(c1.res), `il tocco sulla faccia in ombra di C prende solo quella: 50,5 cm (il tocco ha tenuto A)`, c1.res);
  await premi("fotoPiuLargo");
  const c2 = await stato();
  dice(nBl(c2) === "2" && /il più piccolo tracciato 71,4 cm/.test(c2.res), `⛔ «Più largo» rifà la proposta intera — 71,4 cm — e NON aggiunge un blocco`, c2.res);
  await premi("fotoPiuStretto"); const c3 = await stato(); await premi("fotoPiuLargo"); const c4 = await stato();
  dice(nBl(c3) === "2" && /il più piccolo tracciato 50,5 cm/.test(c3.res) && /il più piccolo tracciato 71,4 cm/.test(c4.res),
    `«Più stretto» torna alla sola faccia (50,5 cm) e «Più largo» di nuovo al blocco intero (71,4 cm), sempre due blocchi`, JSON.stringify([c3.res.slice(0, 120), c4.res.slice(0, 120)]));
  /* ⛔ 19/12 — UNA PROPOSTA NON RIPRENDE I PIXEL DI UN BLOCCO GIÀ TRACCIATO. Con la faccia in ombra di C già tenuta, un
     tocco sulla faccia in luce e «Più largo» (tolleranza 25,2: le due facce distano 25) prendevano tutto C — il blocco
     tenuto prima contato una seconda volta dentro questo. Sulle foto vere era un quinto dell'area. */
  await premi("fotoPiuStretto"); await tocca(1640, 200);
  const e1 = await stato(); await premi("fotoPiuLargo"); const e2 = await stato();
  const x50 = (st) => (st.res.match(/x50 dalla foto ([\d,]+) cm su (\d+) blocchi/) || []).slice(1).join(" su ");
  dice(nBl(e1) === "3" && nBl(e2) === "3" && x50(e1) === "76,1 su 3" && x50(e2) === "76,1 su 3",
    `⛔ con la faccia in ombra di C già tracciata, «Più largo» sulla faccia in luce resta sulla faccia in luce (x50 76,1 cm prima e dopo): i pixel di un blocco tenuto non si contano due volte`, JSON.stringify([x50(e1), x50(e2)]));
  /* e si torna a C intero come blocco 2, perché le righe che seguono contano su quello */
  await premi("fotoScarta"); await premi("fotoModoTogli"); await tocca(1450, 200);
  await premi("fotoModoTocco"); await tocca(1450, 200); await premi("fotoPiuLargo");
  const e3 = await stato();
  dice(nBl(e3) === "2" && /il più piccolo tracciato 71,4 cm/.test(e3.res), `(si torna ad A e C intero: due blocchi, il più piccolo 71,4 cm)`, e3.res);
  /* il fondo */
  /* la frase si aspetta nel toast (fino a 3 s) invece di leggerla a un istante fisso, e il KO stampa conto E toast:
     un'accusa intermittente deve dire da sola se è mancato il tocco o la frase */
  /* ⛔ il toast si legge da TUTTI i messaggi che ha mostrato, non dall'ultimo: il 09/12 la causa dell'accusa
     intermittente (1 volta su 7) era «Qualità ridotta a Base per fluidità» — la scena 3D che gira dietro la finestra
     regola la qualità e manda il suo toast, che sovrascrive quello della foto un attimo dopo. L'app la frase l'ha
     detta; era il banco che arrivava tardi. */
  await pg.evaluate(() => { const t = document.getElementById("toast"); window.__toast = []; if (!t) return;
    new MutationObserver(() => window.__toast.push(t.textContent || "")).observe(t, { childList: true, characterData: true, subtree: true }); });
  const toastDice = (re) => pg.waitForFunction((src) => (window.__toast || []).some((x) => new RegExp(src).test(x)), re.source, { timeout: 3000 }).then(() => true, () => false);
  const leggi = () => pg.evaluate(() => ({ toast: (window.__toast || []).slice(-3).join(" | "), res: document.getElementById("fotoRes").innerText.replace(/\s+/g, " ").slice(0, 60) }));
  await tocca(300, 300);
  const fT = await toastDice(/Nessuna proposta: la regione trabocca oltre il blocco/), f = await leggi();
  dice((f.res.match(/blocchi tracciati: (\d+)/) || [])[1] === "2" && fT,
    `⛔ un tocco sul fondo non propone niente e dice perché («la regione trabocca oltre il blocco»)`, JSON.stringify(f));
  /* D, tagliato dal bordo */
  await tocca(60, 1080);
  const d = await stato();
  dice(nBl(d) === "3" && /tocca il bordo della foto/.test(d.st), `⛔ il blocco tagliato dal bordo si prende, e la finestra avvisa che la sua misura è per difetto`, d.st);
  const bordo = await pg.evaluate(() => { const e = document.getElementById("fotoBordoTx"); return e ? e.innerText.replace(/\s+/g, " ") : ""; });
  dice(/^1 blocco è tagliato dal bordo della foto: se ne vede solo una parte, quindi la sua misura è per difetto\.$/.test(bordo),
    `⛔ e i risultati lo contano anche dopo, fra i blocchi tenuti: «1 blocco è tagliato dal bordo della foto…»`, bordo);
  /* un tocco su un blocco già tracciato */
  await tocca(1000, 700);
  const gT = await toastDice(/Questo blocco è già tracciato/), g = await leggi();
  dice((g.res.match(/blocchi tracciati: (\d+)/) || [])[1] === "3" && gT,
    `⛔ un tocco sul blocco A, già tracciato, non lo conta due volte e lo dice`, JSON.stringify(g));
  /* «Scarta» */
  await tocca(1750, 1250);
  const s1 = await stato(); await premi("fotoScarta"); const s2 = await stato();
  dice(nBl(s1) === "4" && s1.prop && nBl(s2) === "3" && !s2.prop, `«Scarta» toglie la proposta del blocco E (4 → 3 blocchi) e i suoi bottoni spariscono`, JSON.stringify([nBl(s1), nBl(s2), s2.prop]));
  /* «Annulla l'ultimo punto» mentre si contorna a mano: toglie i punti uno per volta, e i blocchi restano */
  await premi("fotoModoBlocco"); await tocca(1300, 1100); await tocca(1400, 1100);
  const u0 = await stato(); await premi("fotoAnnulla"); const u1 = await stato(); await premi("fotoAnnulla"); const u2 = await stato();
  dice(/Blocco in corso: 2 punti/.test(u0.st) && /Blocco in corso: 1 punto\b/.test(u1.st) && !/Blocco in corso/.test(u2.st) && nBl(u2) === "3",
    `«Annulla l'ultimo punto» toglie i punti del contorno in corso uno alla volta (2 → 1 → nessuno) e i 3 blocchi restano`, JSON.stringify([u0.st, u1.st, u2.st, nBl(u2)]));
  /* ⌨️ i tasti della finestra, solo al computer: Ctrl+Z, Invio, «+», e lo spazio che NON deve far partire lo sparo dietro */
  if (!dito) {
    await pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
    await tocca(1300, 1100); await tocca(1400, 1100); await tocca(1400, 1180);
    const k0 = await stato(); await pg.keyboard.press("Control+z"); const k1 = await stato();
    await tocca(1400, 1180); await pg.keyboard.press("Enter"); const k2 = await stato();
    await pg.keyboard.press("Control+z"); const k3 = await stato();
    await pg.keyboard.press("+"); const z = await pg.evaluate(() => document.getElementById("fotoZoomTx").textContent); await pg.keyboard.press("-");
    await pg.keyboard.press("Space"); await pg.waitForTimeout(300); const play = await pg.evaluate(() => document.getElementById("play").textContent.trim());
    dice(/3 punti/.test(k0.st) && /2 punti/.test(k1.st) && nBl(k2) === "4" && nBl(k3) === "3" && z === "×1,5" && play === "▶",
      `⌨️ Ctrl+Z toglie un punto, Invio chiude il blocco, Ctrl+Z lo toglie di nuovo, «+» ingrandisce — e lo spazio NON fa partire lo sparo dietro la finestra`,
      JSON.stringify({ k0: k0.st.slice(0, 40), k1: k1.st.slice(0, 40), k2: nBl(k2), k3: nBl(k3), z, play }));
  }
  await premi("fotoModoTocco");
  /* una foto nuova con dei blocchi tracciati: si chiede, la finestra sta SOPRA quella della foto, «Annulla» non tocca niente */
  await premi("fotoCarica");
  await pg.waitForFunction(() => document.getElementById("modal").classList.contains("show"), null, { timeout: 3000 }).catch(() => {});
  const dom = await pg.evaluate(() => { const m = document.getElementById("modal"); const ok = [...document.querySelectorAll("#modal-foot button")].pop();
    let sopra = false; if (ok) { const r = ok.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); sopra = !!e && (e === ok || ok.contains(e)); }
    return { aperta: m.classList.contains("show"), testo: (document.getElementById("modal-body").textContent || "").replace(/\s+/g, " "), sopra }; });
  dice(dom.aperta && dom.sopra && /I 3 blocchi tracciati su questa foto si perdono; non sono ancora stati mandati al confronto/.test(dom.testo),
    `⛔ «Carica foto» con 3 blocchi tracciati chiede prima, e la domanda sta sopra la finestra della foto (il suo bottone si tocca)`, JSON.stringify(dom));
  await pg.evaluate(() => { const b = [...document.querySelectorAll("#modal-foot button")].find((x) => /Annulla/.test(x.textContent)); if (b) b.click(); });
  await pg.waitForTimeout(200);
  const dopoNo = await stato();
  dice(nBl(dopoNo) === "3" && await pg.evaluate(() => !document.getElementById("modal").classList.contains("show")), `«Annulla» chiude la domanda e i 3 blocchi restano`, JSON.stringify(dopoNo.res));
  await premi("fotoUsa"); await pg.waitForTimeout(300);
  const campo = await pg.evaluate(() => document.getElementById("meas-in").value);
  dice(campo === "112,8 71,4 45,1", `⛔ «Usa queste misure» manda «112,8 71,4 45,1» al confronto`, campo);
  /* il report stampato (window.open finto: il foglio si raccoglie com'è scritto) porta la pezzatura misurata */
  const rep = await pg.evaluate(() => { let doc = ""; const vero = window.open;
    window.open = () => ({ document: { write: (h) => { doc += h; }, close() {} }, focus() {}, print() {} });
    const r = document.getElementById("btn-report"); if (r) r.click(); window.open = vero;
    const t = doc.replace(/<style>[\s\S]*?<\/style>/, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const i = t.indexOf("Pezzatura misurata sul cumulo"); return i < 0 ? "" : t.slice(i, i + 260); });
  dice(/Pezzatura misurata sul cumulo \(dopo lo sparo\) x50 misurato 85,5 cm — da 3 blocchi tracciati sulla foto/.test(rep) && /non vagliatura/.test(rep),
    `⛔ il report stampato porta la pezzatura misurata: «x50 misurato 85,5 cm — da 3 blocchi tracciati sulla foto», e che non è una vagliatura`, rep);
  /* ⏱️ 09/12 — una SECONDA foto della stessa volata si AGGIUNGE (la prima non si perde) */
  const png2 = await pg.evaluate(() => { const c = document.createElement("canvas"); c.width = 2000; c.height = 1500; const x = c.getContext("2d");
    x.fillStyle = "rgb(100,100,100)"; x.fillRect(0, 0, 2000, 1500); x.fillStyle = "rgb(200,200,200)"; x.fillRect(600, 400, 200, 200); x.fillRect(1200, 800, 100, 100);
    x.fillStyle = "rgb(255,171,0)"; x.fillRect(200, 1300, 400, 10); return c.toDataURL("image/png").split(",")[1]; });
  const chiediRisposta = async (re, bottone) => {
    await pg.waitForFunction(() => document.getElementById("modal").classList.contains("show"), null, { timeout: 3000 }).catch(() => {});
    return pg.evaluate(([src, bt]) => { const testo = (document.getElementById("modal-body").textContent || "").replace(/\s+/g, " ");
      const aperta = document.getElementById("modal").classList.contains("show");
      const tutti = [...document.querySelectorAll("#modal-foot button")].map((x) => ({ t: x.textContent.trim(), c: x.className }));
      const b = [...document.querySelectorAll("#modal-foot button")].find((x) => x.textContent.trim() === bt); if (b) b.click();
      return { aperta, testo, giusto: new RegExp(src).test(testo), premuto: !!b, bottoni: tutti }; }, [re.source, bottone]); };
  await pg.evaluate(() => document.getElementById("fotoOpen").click());
  await pg.setInputFiles("#fotoFile", { name: "cumulo-2.png", mimeType: "image/png", buffer: Buffer.from(png2, "base64") });
  await pg.waitForFunction(() => /blocchi tracciati: 0/.test(document.getElementById("fotoRes").innerText), null, { timeout: 5000 }).catch(() => {});
  await premi("fotoModoScala"); await pg.fill("#fotoCm", "100", { timeout: 2000 }).catch(() => {}); await tocca(200, 1305); await tocca(600, 1305);
  await premi("fotoModoTocco"); await tocca(700, 500); await tocca(1250, 850);
  const serieTx = await pg.evaluate(() => { const e = document.getElementById("fotoSerieTx"); return e ? e.innerText.replace(/\s+/g, " ") : ""; });
  dice(/Nel confronto: 1 foto, 3 blocchi \(questa foto non ancora/.test(serieTx), `mentre si lavora sulla seconda foto, la finestra dice che nel confronto c'è 1 foto da 3 blocchi, e questa non ancora`, serieTx);
  const primaUsa = await pg.evaluate(() => document.getElementById("fotoRes").innerText.replace(/\s+/g, " ").slice(0, 90));
  await premi("fotoUsa");
  const agg = await chiediRisposta(/già le misure di 1 altra foto \(3 blocchi\)/, "Aggiungi");
  await pg.waitForTimeout(300);
  const campo2 = await pg.evaluate(() => document.getElementById("meas-in").value);
  const sost = (agg.bottoni || []).find((x) => x.t === "Sostituiscile"), aggB = (agg.bottoni || []).find((x) => x.t === "Aggiungi");
  dice(!!sost && /danger/.test(sost.c) && !!aggB && !/danger/.test(aggB.c), `«Sostituiscile», che butta via le altre foto, ha il colore di un'azione che cancella; «Aggiungi» no`, JSON.stringify(agg.bottoni));
  /* le tre misure della prima foto si confrontano alla cifra (sono già nel campo); le due nuove con l'1,5 %: a 320 px
     un pixel dello schermo copre ~7 pixel della foto, e i due tocchi del riferimento sbagliano di qualche pixel su 400
     (misurato: 56,5–56,7 al posto di 56,4 su tre giri). È la risoluzione del dito, non un difetto del conto. */
  const nuove = campo2.startsWith("112,8 71,4 45,1 ") ? campo2.slice(16).split(" ").map((x) => +x.replace(",", ".")) : [];
  const vicine = nuove.length === 2 && Math.abs(nuove[0] / 56.4 - 1) <= 0.015 && Math.abs(nuove[1] / 28.2 - 1) <= 0.015;
  dice(agg.aperta && agg.giusto && agg.premuto && vicine,
    `⛔ una seconda foto chiede «aggiungere?» (1 altra foto, 3 blocchi) e «Aggiungi» porta il confronto a «112,8 71,4 45,1» più ~56,4 e ~28,2 (±1,5 %)`, JSON.stringify({ campo2, aperta: agg.aperta, giusto: agg.giusto, premuto: agg.premuto, prima: primaUsa }));
  await pg.evaluate(() => document.getElementById("riconOpen").click());
  await pg.waitForFunction(() => document.getElementById("ric-x50-misure"), null, { timeout: 5000 }).catch(() => {});
  const prov = await pg.evaluate(() => { const r = document.getElementById("ric-x50-misure"); return r ? r.innerText.replace(/\s+/g, " ") : ""; });
  dice(/\(5 blocchi tracciati su 2 foto\)/.test(prov), `⛔ la riconciliazione dice da dove viene: «5 blocchi tracciati su 2 foto»`, prov);
  /* ⏱️ una foto sbagliata si toglie da sola dal confronto, e le altre restano */
  await pg.evaluate(() => { document.getElementById("riconClose").click(); document.getElementById("fotoOpen").click(); });
  await pg.waitForTimeout(200);
  const prima2 = await pg.evaluate(() => { const e = document.getElementById("fotoSerieTx"); return e ? e.innerText.replace(/\s+/g, " ") : ""; });
  await premi("fotoTogliSerie"); await pg.waitForTimeout(200);
  const dopo2 = await pg.evaluate(() => ({ campo: document.getElementById("meas-in").value, serie: (document.getElementById("fotoSerieTx") || {}).innerText || "" }));
  dice(/Nel confronto: 2 foto, 5 blocchi \(questa foto compresa/.test(prima2) && dopo2.campo === "112,8 71,4 45,1" && /Nel confronto: 1 foto, 3 blocchi \(questa foto non ancora/.test(dopo2.serie.replace(/\s+/g, " ")),
    `⛔ «Togli questa foto dal confronto» toglie solo le sue misure: restano «112,8 71,4 45,1» della prima foto`, JSON.stringify({ prima2, ...dopo2 }));
  await pg.evaluate(() => { document.getElementById("fotoClose").click(); const i = document.getElementById("meas-in"); i.value = "30 40"; i.dispatchEvent(new Event("input")); document.getElementById("fotoOpen").click(); });
  await premi("fotoUsa");
  const man = await chiediRisposta(/misure che non vengono da una foto/, "Annulla");
  await pg.waitForTimeout(200);
  const campo3 = await pg.evaluate(() => document.getElementById("meas-in").value);
  await premi("fotoTogliScale"); const ts = await stato();
  dice(/Riferimenti: 0/.test(ts.res) && /Nessuna misura ancora: manca la misura di riferimento/.test(ts.res),
    `«Togli i riferimenti» li toglie, e senza riferimento la finestra non dà misure (lo dice)`, ts.res.slice(0, 160));
  /* 🗑 togliere un blocco qualunque, non solo l'ultimo: sulla seconda foto ce ne sono due */
  const leggiToast = () => pg.evaluate(() => (window.__toast || []).slice(-1)[0] || "");
  await premi("fotoModoTogli"); const t0 = await stato();
  await tocca(700, 500); const t1 = await stato(); const m1 = await leggiToast();
  await tocca(700, 500); const m2 = await leggiToast();
  await tocca(1250, 850); const t3 = await stato();
  dice(nBl(t0) === "2" && nBl(t1) === "1" && /Blocco tolto: ne resta 1/.test(m1) && /Qui non c’è un blocco da togliere/.test(m2) && nBl(t3) === "0",
    `⛔ «🗑 Togli»: un tocco dentro il PRIMO dei due blocchi lo toglie (2 → 1), un tocco dove non c'è niente lo dice, l'altro tocco svuota la foto`, JSON.stringify([nBl(t0), nBl(t1), m1, m2, nBl(t3)]));
  dice(man.aperta && man.giusto && man.premuto && campo3 === "30 40", `⛔ misure scritte a mano nel confronto: la foto chiede prima di sostituirle, e «Annulla» le lascia («30 40»)`, JSON.stringify({ ...man, campo3 }));
  dice(errori.length === 0, `nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 51;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato contorno assistito di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (25 per schermo × 2, più 1 sui tasti al computer)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
