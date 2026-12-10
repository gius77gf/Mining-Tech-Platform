/* GENESI — IL POPUP DEL FORO E LE LEGENDE DEL 3D NON STANNO SOTTO A NIENTE (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-hud-legende.mjs [--porta=9781]
     node genesi-hud-legende.mjs --controprova   (rimette le posizioni fisse: DEVE cadere)

   PERCHÉ ESISTE. Seconda passata sulla simulazione 3D al telefono, misurata con `elementFromPoint`:
     · il popup del foro (scheda «Foro N · fila M») stava a 128 px dal fondo: sul telefono la barra del tempo parte a
       ~220, e i quattro punti misurati rispondevano `tl` — il popup c'era e non si vedeva; la sua ✕ era 13×17 px;
     · la legenda delle quote stava a 150 px dal fondo, stessa sorte;
     · la legenda dei raggi-X stava fissa a 264 px dall'alto e sul COMPUTER copriva «✋ Modella fronte», ultimo
       bottone della colonna delle camere (che arriva a 312): col raggi-X acceso non si premeva.
   Adesso `hudUpdate` porta popup e legenda delle quote sopra chi occupa il loro angolo, la legenda dei raggi-X
   sotto la colonna delle camere, e la bussola le schiva (o, se non c'è posto, quel momento non si mostra).

   LE DOMANDE, su iPhone SE, Pixel 5 e un computer 1366×860, con un foro selezionato:
     · solo raggi-X: quattro punti del popup sono del popup, e sul telefono la ✕ è 44×44;
     · solo raggi-X: la bussola, se si vede, ha il centro suo; sul computer «Modella fronte» ha il centro suo;
     · solo raggi-X: il popup non si sovrappone alla barra del tempo né a quella in basso (sta SOPRA di loro per
       z-index, quindi «i quattro punti sono suoi» da solo non basta: coprirebbe i comandi del tempo);
     · raggi-X e quote, popup chiuso: la legenda delle quote ha il centro suo e non tocca le barre in basso, e la
       legenda dei raggi-X ha il centro suo.
     · col telefono in ORIZZONTALE (390 px d'altezza) la legenda delle quote non copre nessun comando: lì non c'è
       posto per tutto, e un bottone conta più di una legenda (controprova a parte: `--controprova=tetto`).
   ⚠️ FUORI PERIMETRO, DICHIARATO: il telefono in orizzontale nel suo insieme (colonna delle camere sopra la barra
   del tempo, vista 3D di ~155 px) è un cantiere a sé, non fatto qui.
   ⚠️ E ANCHE: su iPhone SE con le DUE legende accese, le legende si sovrappongono per ~34 px
   (320 px non bastano per due affiancate); qui si misurano i loro CENTRI, che restano liberi. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTRO_TETTO = process.argv.includes("--controprova=tetto");
const CONTRO_VARCO = process.argv.includes("--controprova=varco");
const CONTROPROVA = process.argv.includes("--controprova") || CONTRO_TETTO || CONTRO_VARCO;
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9781;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, "    hi.style.bottom = altoS<vH ? Math.max(128, Math.round(vH-altoS+8))+'px' : ''; } }", "    } }"],
  [PAGINA, "      if(vH-b-rq.height >= tettoQ+4) ql.style.bottom=b+'px'; else if(bMax>=bMin) ql.style.bottom=bMax+'px'; } } }\n", "      } } }\n"],
  [PAGINA, "      xl.style.top=top+'px';\n", "\n"],
];
/* la seconda controprova, `--controprova=tetto`: le legende tornano allo stesso piano dei comandi e la legenda
   delle quote si alza SEMPRE, anche sopra i comandi —
   la forma della prima stesura di questa cura, che col telefono in orizzontale copriva «Fronte 3D», «Importa»,
   «Esporta». Sta a parte perché la prima controprova toglie del tutto il sollevamento, e allora il tetto non si
   metterebbe mai alla prova. */
const DIFETTI_TETTO = [
  [PAGINA, "#xrayLeg,#quotaLeg{z-index:9}\n", "\n"],
  /* 10/12 — il popup che non sale sopra le legende */
  [PAGINA, "if(altoL < altoS && altoL - 8 - hi.offsetHeight >= tettoS + 6) altoS=altoL;", ""],
  [PAGINA, "      if(vH-b-rq.height >= tettoQ+4) ql.style.bottom=b+'px'; else if(bMax>=bMin) ql.style.bottom=bMax+'px'; } } }\n", "      ql.style.bottom=b+'px'; } } }\n"],
];
/* la terza, `--controprova=varco` (06/12): la legenda delle quote si alza solo col respiro pieno di 8 px, come prima
   del 06/12. Su iPhone SE, con le camere alte 44, il varco fra la riga delle camere e la barra del tempo è 190 px e la
   legenda 178: col respiro pieno mancava mezzo pixel, e la legenda restava sotto la barra. */
const DIFETTI_VARCO = [
  [PAGINA, " else if(bMax>=bMin) ql.style.bottom=bMax+'px'; } } }\n", " } } }\n"],
];
const INIEZIONI = CONTRO_TETTO ? DIFETTI_TETTO : (CONTRO_VARCO ? DIFETTI_VARCO : DIFETTI);

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    let t = null;
    for (const [file, da, a] of INIEZIONI) {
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

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID */
const SEGNO = join(R, "__genesi-hud-legende-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-hud-legende-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium, devices } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il popup del foro e le legende del 3D non stanno sotto a niente${CONTROPROVA ? " · controprova" : ""} ════════`);
const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const SCHERMI = [["iPhone SE", devices["iPhone SE"], true], ["Pixel 5", devices["Pixel 5"], true], ["computer 1366×860", { viewport: { width: 1366, height: 860 } }, false],
  ["iPhone 12 in orizzontale", devices["iPhone 12 landscape"], "orizzontale"]];
/* chi si sovrappone alle due barre in basso (barra del tempo e barra di navigazione) */
const SOTTO = `(el) => { const a = el.getBoundingClientRect(); return ["tl", "bottomnav"].filter((id) => { const e = document.getElementById(id);
  if (!e || getComputedStyle(e).display === "none") return false; const b = e.getBoundingClientRect();
  return a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; }); }`;
/* chi c'è in un punto, con l'elemento reso toccabile per il solo hit-test (alcuni sono `pointer-events:none`) */
const CHI = `(el, x, y) => { const v = el.style.pointerEvents; el.style.pointerEvents = "auto"; const e = document.elementFromPoint(x, y); el.style.pointerEvents = v;
  return e ? (el.contains(e) ? "suo" : (e.closest("[id]") || e).id || e.tagName) : "fuori"; }`;

for (const [nome, opz, telefono] of SCHERMI) {
  const ctx = await b.newContext(opz); const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  const pronto = await pg.evaluate(() => document.body.className.includes("scr-sim") && !!document.getElementById("lXray") && !!document.getElementById("lQuote") && window.__genesi.xrayCyls.length > 5);
  if (!pronto) { nonMisurati.push(`${nome}: la pagina non è arrivata al 3D, o mancano i livelli raggi-X/quote o i fori`); await ctx.close(); continue; }
  if (telefono === "orizzontale") {
    /* col telefono in orizzontale (390 px d'altezza) non c'è posto per tutto: qui si chiede solo che la legenda delle
       quote, accesa, non copra nessun comando della barra in alto o della riga delle camere */
    await pg.evaluate(() => { document.getElementById("lQuote").click(); }); await pg.waitForTimeout(500);
    const o = await pg.evaluate(() => { const q = document.getElementById("quotaLeg"), a = q.getBoundingClientRect();
      const coperti = [...document.querySelectorAll("#topright .btn, #topright .chip, #cams .btn")].filter((e) => { const b = e.getBoundingClientRect();
        if (!b.width) return false; const h = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !(h && e.contains(h)); })
        .map((e) => e.textContent.trim().slice(0, 14));
      return { visibile: getComputedStyle(q).display !== "none", coperti, top: Math.round(a.top) }; });
    dice(o.visibile && o.coperti.length === 0 && o.top >= 0, `⛔ ${nome}: con la legenda delle quote accesa ogni comando in alto si preme (centro suo) e la legenda non esce dall'alto (${o.coperti.length ? "coperti " + o.coperti.join(", ") : "nessuno coperto"}, parte a ${o.top} px)`, JSON.stringify(o));
    dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
    await ctx.close(); continue;
  }
  /* solo raggi-X, un foro selezionato */
  await pg.evaluate(() => { document.getElementById("lXray").click(); });
  await pg.waitForTimeout(300);
  await pg.evaluate(() => { const g = window.__genesi; let o = g.xrayCyls[5]; while (o && !(o.userData && o.userData.f)) o = o.parent; g.holeInfoShow(o || g.xrayCyls[5]); });
  await pg.waitForTimeout(500);
  const a = await pg.evaluate(([chiS, sottoS]) => { const chi = eval(chiS), sotto = eval(sottoS);
    const hi = document.getElementById("holeInfo"), r = hi.getBoundingClientRect(), x = document.getElementById("holeInfoX"), rx = x.getBoundingClientRect();
    const n = document.getElementById("hudNord"), rn = n.getBoundingClientRect(), m = document.getElementById("btnModella"), rm = m.getBoundingClientRect();
    return { tocca: sotto(hi), popup: [[r.left + 10, r.top + 8], [r.left + r.width / 2, r.top + r.height / 2], [r.left + 10, r.bottom - 8], [rx.left + rx.width / 2, rx.top + rx.height / 2]].map(([p, q]) => chi(hi, p, q)),
      x: [Math.round(rx.width), Math.round(rx.height)], nordVisibile: getComputedStyle(n).visibility !== "hidden", nord: chi(n, rn.left + rn.width / 2, rn.top + rn.height / 2),
      modella: rm.width ? chi(m, rm.left + rm.width / 2, rm.top + rm.height / 2) : "nascosto",
      legSuCamere: (() => { const l = document.getElementById("xrayLeg").getBoundingClientRect(), c = document.getElementById("cams"); if (getComputedStyle(c).display === "none") return false;
        const k = c.getBoundingClientRect(); return l.left < k.right - 1 && k.left < l.right - 1 && l.top < k.bottom - 1 && k.top < l.bottom - 1; })() }; }, [CHI, SOTTO]);
  dice(a.popup.every((c) => c === "suo") && a.tocca.length === 0, `⛔ ${nome}: il popup del foro si vede tutto e non sta sopra le barre in basso (quattro punti: ${a.popup.join(", ")}${a.tocca.length ? " · tocca " + a.tocca.join(", ") : ""})`, JSON.stringify(a));
  if (telefono) dice(a.x[0] >= 44 && a.x[1] >= 44, `${nome}: la ✕ del popup è grande quanto un dito (${a.x.join("×")} px)`, JSON.stringify(a));
  dice(!a.nordVisibile || a.nord === "suo", `${nome}: col raggi-X acceso la bussola, se si vede, ha il centro suo (${a.nordVisibile ? a.nord : "non mostrata: non c'è posto"})`, JSON.stringify(a));
  if (!telefono) dice(a.modella === "suo" && !a.legSuCamere, `⛔ ${nome}: col raggi-X acceso «✋ Modella fronte» si preme (lì risponde ${a.modella}) e la legenda non finisce sotto la colonna delle camere${a.legSuCamere ? " — ci finisce" : ""}`, JSON.stringify(a));
  /* raggi-X e quote insieme */
  /* le legende si guardano col popup chiuso: aperto, il popup sta sopra di loro di proposito */
  await pg.evaluate(() => { const x = document.getElementById("holeInfoX"); if (x) x.click(); document.getElementById("lQuote").click(); });
  await pg.waitForTimeout(500);
  const q = await pg.evaluate(([chiS, sottoS]) => { const chi = eval(chiS), sotto = eval(sottoS); const out = { toccaQuote: sotto(document.getElementById("quotaLeg")) };
    for (const id of ["quotaLeg", "xrayLeg"]) { const e = document.getElementById(id), r = e.getBoundingClientRect(); out[id] = getComputedStyle(e).display === "none" ? "spenta" : chi(e, r.left + r.width / 2, r.top + r.height / 2); }
    return out; }, [CHI, SOTTO]);
  dice(q.quotaLeg === "suo" && q.toccaQuote.length === 0, `⛔ ${nome}: con le quote accese, la loro legenda ha il centro suo e non sta sotto le barre in basso (lì risponde ${q.quotaLeg}${q.toccaQuote.length ? " · tocca " + q.toccaQuote.join(", ") : ""})`, JSON.stringify(q));
  dice(q.xrayLeg === "suo", `${nome}: e quello della legenda dei raggi-X pure (lì risponde ${q.xrayLeg})`, JSON.stringify(q));
  /* 10/12 — IL POPUP APERTO CON LE QUOTE ACCESE. A 320 e 390 px copriva il 27% e il 9% della legenda delle quote (stessa
     base). Adesso sale sopra le legende che tocca in orizzontale, ma con un TETTO: non va mai sotto i bottoni in alto
     (su un telefono basso, salendo, finiva 23 px sotto la riga delle camere). Due domande: il tetto su ogni schermo; e
     sul Pixel 5, alto abbastanza, la legenda delle quote non coperta. Sul telefono basso non c'è posto per tutti e tre,
     e lì il popup resta dov'era — sopra le legende, come vuole la riga qui sopra. */
  await pg.evaluate(() => { const g = window.__genesi; let o = g.xrayCyls[5]; while (o && !(o.userData && o.userData.f)) o = o.parent; g.holeInfoShow(o || g.xrayCyls[5]); });
  await pg.waitForTimeout(500);
  const pq = await pg.evaluate(() => { const a = document.getElementById("holeInfo").getBoundingClientRect(), qg = document.getElementById("quotaLeg").getBoundingClientRect();
    const sov = (p, q) => Math.max(0, Math.min(p.right, q.right) - Math.max(p.left, q.left)) * Math.max(0, Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top));
    const barre = ["cams", "topright"].map((id) => document.getElementById(id)).filter((e) => e && getComputedStyle(e).display !== "none").map((e) => e.getBoundingClientRect()).filter((b) => b.height > 0 && b.left < a.right);
    return { aperto: getComputedStyle(document.getElementById("holeInfo")).display !== "none", sottoBarre: barre.every((b) => sov(a, b) === 0), coperta: Math.round(100 * sov(a, qg) / (qg.width * qg.height || 1)) }; });
  if (!pq.aperto) nonMisurati.push(`${nome}: il popup del foro non si è riaperto con le quote accese`);
  else {
    dice(pq.sottoBarre, `⛔ ${nome}: col popup aperto e le quote accese, il popup non copre i bottoni in alto`, JSON.stringify(pq));
    if (nome === "Pixel 5") dice(pq.coperta === 0, `⛔ ${nome}: e c'è posto, quindi la legenda delle quote non è coperta (${pq.coperta}% coperta; prima 9%)`, JSON.stringify(pq));
  }
  dice(errori.length === 0, `${nome}: nessun errore di pagina`, errori[0]);
  await ctx.close();
}

const ATTESE = 24;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log(CONTROPROVA ? "   (controprova: il verdetto lo decide il rosso qui sopra)" : "   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato popup e legende del 3D di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 per schermo × 3, più 2 col telefono in orizzontale, più il popup con le quote: 1 per schermo × 3 — il telefono in orizzontale fa solo le sue due — e 1 sul Pixel 5)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === INIEZIONI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== INIEZIONI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
