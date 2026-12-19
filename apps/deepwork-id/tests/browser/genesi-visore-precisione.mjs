/* GENESI — IL VISORE DICE QUANTO VALGONO LE COORDINATE DEL FILE, E LEGGE I PUNTI DEL TOPOGRAFO (19/12).
   ─────────────────────────────────────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-precisione.mjs [--porta=9528]
     node genesi-visore-precisione.mjs --controprova   (rimette i cinque difetti: DEVE cadere su tutte le righe mirate)

   PERCHÉ ESISTE. Il 19/12 il visore ha imparato a dire il PASSO del file (quanto finemente scrive le coordinate) nel
   riquadro, e le unità dello stesso giorno l'hanno portato in tre posti che il riquadro non copre — e in tre difetti del
   lettore dei punti in testo. Le prove in `node` (run-pointcloud) guardano le funzioni e il sorgente della pagina; qui
   si apre il file VERO nel visore e si legge quello che vede chi lo usa:
     · un PLY in TESTO di CloudCompare in UTM (sei cifre, passi di 10 m): la riga del volume dice che la griglia è più
       fine del file; il record del rilievo (da cui si compone il verbale) porta `passoFile: 10`; «Esporta ritaglio»
       scrive accanto al bottone che i tre decimali non sono misurati — e lo stesso rilievo in PLY BINARIO non dice
       niente di tutto questo (`../campioni/ply-da-cloudcompare`);
     · i punti del topografo (`../campioni/punti-topografo`): il PNEZD con la riga dei nomi, l'italiano col punto e
       virgola e la «virgola e spazio» danno il primo punto e le dimensioni della verità; il PNEZD SENZA nomi mostra
       la riga «Colonne» (la terza colonna da mezzo milione non è una quota).
   ⚠️ LA PRECONDIZIONE: se il visore non scrive il riepilogo, il file si dichiara non misurato e il banco non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9528;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — e quale riga mirata deve far cadere ognuno */
const PAGINA = "apps/genesi/nuvola-poc.html", MODULO = "apps/genesi/pointcloud.js";
const DIFETTI = [
  [PAGINA, `+(passoFile && passoFile > _cella ? ' · <b style="color:#ff9a70">il file distingue solo passi di '`, `+(false ? ' · <b style="color:#ff9a70">il file distingue solo passi di '`],
  [PAGINA, `            passoFile: passoFile,`, `            passoFile: null,`],
  [MODULO, `  if (n && passoMassimo([passo])) nota =`, `  if (false) nota =`],
  [MODULO, `    const virgolaSpazio = !(mappa && mappa.sep) && !s.includes(';') && /,\\s/.test(s);`, `    const virgolaSpazio = false;`],
  [MODULO, `          if (e >= 0 && nn >= 0 && q >= 0) { m.x = e; m.y = nn; m.z = q; }`, `          if (false) { m.x = e; m.y = nn; m.z = q; }`],
  /* (19/12 mattina) solo la frase SENZA nomi: zittire tutta la funzione spegnerebbe anche la domanda sui modelli coricati */
  [MODULO, `  return "la terza colonna vale circa "`, `  return null && "la terza colonna vale circa "`],
  /* 19/12, sera — con le colonne lette male la precisione di quelle colonne tace (la X del PNEZD è il numero del punto) */
  [PAGINA, `_colonneIgnote ? null : passoAParole(p.passo, p.passoCome), _ordine);`, `passoAParole(p.passo, p.passoCome), _ordine);`],
  /* e con gli assi NOMINATI (PLY) il dubbio non è sull'ordine ma sull'asse in alto: la frase lo dice, e la precisione resta */
  [MODULO, "facce, passo, passoCome, conNomi: true };", "facce, passo, passoCome, conNomi: false };"],
  /* e la riga «Precisione» del riquadro, che dice il passo della superficie di CloudCompare */
  [PAGINA, `+(precisione?'<div class="row"><span>Precisione</span>`, `+(false?'<div class="row"><span>Precisione</span>`],
  /* 19/12 — il modello in millimetri torna a passare per un rilievo in UTM */
  [PAGINA, "misuraFile=misuraDaControllare(Math.max(", "misuraFile=null&&misuraDaControllare(Math.max("],
  /* 19/12 — il lettore torna a decodificare tutto come UTF-8: il file Unicode dà 0 punti */
  ["apps/genesi/nuvola-lettore.js", "parseXYZ(testoDaByte(buf), undefined,", "parseXYZ(new TextDecoder().decode(buf), undefined,"],
  /* 19/12 mattina — il ritaglio esportato non riceve più gli assi in dubbio */
  [PAGINA, "{ passo:passoFile, assi:assiInDubbio, offset,", "{ passo:passoFile, assi:null, offset,"],
  /* 19/12 mattina — la riga del volume e il record non dicono più gli assi in dubbio */
  [PAGINA, "            assiInDubbio: !!assiInDubbio,", "            assiInDubbio: false,"],
  [PAGINA, "        +(assiInDubbio ? ' · <b style=", "        +(false ? ' · <b style="],
  /* 19/12 mattina — il modello coricato: con gli assi scambiati nella domanda, i coricati tacciono e i dritti parlano */
  [PAGINA, "const _alto=ordineDaControllare([offset.x, offset.y, offset.z],", "const _alto=ordineDaControllare([offset.x, offset.z, offset.y],"],
];
const VOLUTI = ["volume", "record", "ritaglio", "virgola", "nomi", "colonne", "superficie", "coricato", "dritti", "volassi", "exportassi", "unicode", "millimetri"];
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa la porta di un altro misura la sua copia. */
const SEGNO = join(R, "__genesi-visore-precisione-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-precisione-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, chiave) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; if (chiave) caduti.add(chiave); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: il visore dice quanto valgono le coordinate del file, e legge i punti del topografo${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const CAMP = join(R, "apps/deepwork-id/tests/campioni");
async function apri(dir, f) {
  const pg = await b.newPage({ viewport: { width: 1366, height: 860 }, acceptDownloads: true }); pg.on("pageerror", (e) => errori.push(f + ": " + e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`);
  await pg.waitForSelector("#file", { state: "attached", timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(800);
  await pg.setInputFiles("#file", join(dir, f));
  /* si aspetta il riepilogo OPPURE un errore: un file che il lettore non sa leggere (zero punti) è un esito da giudicare,
     non un soggetto non misurato — è esattamente il difetto che alcune di queste righe esistono per prendere */
  const su = await pg.waitForFunction(() => /Elementi|Triangoli/.test((document.getElementById("info") || {}).innerText || "")
    || ((document.getElementById("err") || {}).textContent || "").trim() !== "", null, { timeout: 15000 }).then(() => true).catch(() => false);
  await pg.waitForTimeout(600);
  if (!su) { nonMisurati.push(`${f}: il visore non ha scritto né il riepilogo né un errore`); await pg.close(); return null; }
  return pg;
}
const leggi = (pg) => pg.evaluate(() => ({
  info: ((document.getElementById("info") || {}).innerText || "").replace(/\s+/g, " ") + ((document.getElementById("err") || {}).textContent ? " ERRORE: " + document.getElementById("err").textContent : ""),
  vol: ((document.getElementById("cropdim") || {}).textContent || "").replace(/\s+/g, " "),
  rec: (JSON.parse(localStorage.getItem("genesiNuvole") || "[]").pop() || {}).calcolo || null }));
const esporta = async (pg) => { const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 8000 }).catch(() => null), pg.click("#export")]);
  return { nota: await pg.evaluate(() => document.getElementById("exportNota").textContent), testo: dl ? readFileSync(await dl.path(), "utf8") : null }; };

/* 1 · il PLY in testo di CloudCompare (passi di 10 m) contro lo stesso rilievo in binario */
{ const cc = join(CAMP, "ply-da-cloudcompare");
  const t = await apri(cc, "testo.ply"), bi = t && await apri(cc, "binario.ply");
  if (t && bi) {
    const rt = await leggi(t), rb = await leggi(bi);
    if (!/volume ≈/.test(rt.vol) || !/volume ≈/.test(rb.vol)) nonMisurati.push("il volume del ritaglio non si è calcolato: la riga non si può giudicare");
    else {
      dice(/· il file distingue solo passi di 10 m: la griglia da [\d,]+ m non aggiunge dettaglio/.test(rt.vol) && !/il file distingue/.test(rb.vol),
        "⛔ PLY in testo (10 m): la riga del volume dice che la griglia è più fine del file; il binario no", rt.vol.slice(0, 260), "volume");
      dice(rt.rec && rt.rec.passoFile === 10 && rb.rec && rb.rec.passoFile === null && rt.rec.assiInDubbio === false && rb.rec.assiInDubbio === false && !/assi del file/.test(rt.vol + rb.vol),
        "⛔ il record del rilievo porta passoFile: 10 per il testo, null per il binario (da lì si compone il verbale)", JSON.stringify({ t: rt.rec && rt.rec.passoFile, b: rb.rec && rb.rec.passoFile }), "record");
    }
    const et = await esporta(t), eb = await esporta(bi);
    if (!et.testo || !eb.testo) nonMisurati.push("«Esporta ritaglio» non ha prodotto il file");
    else dice(et.nota === "Il rilievo d’origine distingue solo passi di 10 m: i tre decimali delle coordinate nel file non sono misurati." && eb.nota === ""
        && /^X Y Z\n500071\.000 4500050\.000 /.test(et.testo) && /^X Y Z\n500070\.748 4500050\.634 /.test(eb.testo),
      "⛔ «Esporta ritaglio»: dal testo la nota dice che i decimali non sono misurati (il file: 4500050.000); dal binario niente (4500050.634)", JSON.stringify({ nt: et.nota, nb: eb.nota, t: et.testo.split("\n")[1], b: eb.testo.split("\n")[1] }), "ritaglio");
  }
  if (t) await t.close(); if (bi) await bi.close();
}

/* 2 · i punti del topografo */
{ const tp = join(CAMP, "punti-topografo"), V = JSON.parse(readFileSync(join(tp, "verita.json"), "utf8"));
  const dim = `${String(V.dimensioni_m.est).replace(".", ",")} × ${String(V.dimensioni_m.quota.toFixed(1)).replace(".", ",")} × ${String(V.dimensioni_m.nord.toFixed(1)).replace(".", ",")} m`;
  for (const [f, chiave, cosa] of [["virgola_spazio.xyz", "virgola", "«est, nord, quota» con la virgola e lo spazio (prima: l'est mille volte tanto)"],
    ["pnezd_con_nomi.csv", "nomi", "il PNEZD con la riga dei nomi (prima: il numero del punto in X, e un punto perso)"],
    ["punti_italiano.csv", "nomi", "«Punto;Est;Nord;Quota;Codice» coi decimali italiani (prima: il numero del punto in X)"]]) {
    const pg = await apri(tp, f); if (!pg) continue;
    const r = await leggi(pg); await pg.close();
    dice(new RegExp("Elementi " + V.punti + " ").test(r.info) && r.info.includes("Dimensioni " + dim) && !/Scartati|Colonne/.test(r.info),
      `⛔ ${f}: ${cosa} — ${V.punti} punti, «${dim}», nessuno scartato`, r.info.slice(0, 260), chiave);
  }
  const pg = await apri(tp, "pnezd_senza_nomi.csv");
  if (pg) { const r = await leggi(pg); await pg.close();
    dice(/Colonne la terza colonna vale circa 500\.\d{3} m: non è una quota\. Se il file è nell’ordine punto, nord, est, quota/.test(r.info) && !/Precisione/.test(r.info),
      "⛔ il PNEZD SENZA la riga dei nomi: il riepilogo dice che la terza colonna non è una quota, col rimedio — e NON la «precisione» di colonne lette male", r.info.slice(0, 300), "colonne"); }
/* 2b · (19/12) i punti del topografo salvati da LibreOffice in UNICODE (UTF-16, «Testo Unicode» anche in Excel): prima
   0 punti. Passa dal lavoratore del visore, cioè dalla stessa lettura di ogni altro file di punti. */
{ const pg = await apri(join(CAMP, "csv-da-libreoffice"), "punti_unicode.txt");
  if (pg) { const r = await leggi(pg); await pg.close();
    dice(/Elementi 3 /.test(r.info) && !/Scartati|Colonne|ERRORE/.test(r.info),
      "⛔ punti_unicode.txt (UTF-16 di LibreOffice): tre punti, nessuno scartato", r.info.slice(0, 300), "unicode"); } }
/* 3 · la SUPERFICIE in PLY testo di CloudCompare: i vertici si mostrano come punti, e il passo (10 m sul nord, asse Z) si dice.
   È una parete con l'ALTO su Y (Z ≈ −5 milioni): gli assi hanno un nome, quindi la riga «Colonne» parla dell'asse in alto
   — non dell'ordine del topografo — e la precisione resta, perché è di un asse vero del file. */
{ const pg = await apri(join(CAMP, "ply-da-cloudcompare"), "mesh_testo.ply");
  if (pg) { const r = await leggi(pg); const ex = await esporta(pg); await pg.close();
    /* (19/12 mattina) e il file del ritaglio, che porta le stesse colonne, lo dice nella sua nota */
    if (!ex.testo) nonMisurati.push("mesh_testo.ply: «Esporta ritaglio» non ha prodotto il file");
    else dice(/Gli assi del file d’origine non sono quelli di un rilievo \(riga «Assi» del visore\): nelle colonne X Y Z non ci sono est, nord e quota\.$/.test(ex.nota) && /^X Y Z\n512346\.000 312\.500 -5012350\.000/.test(ex.testo),
      "⛔ «Esporta ritaglio» della parete coricata: la nota dice che X Y Z non sono est, nord e quota", ex.nota, "exportassi");
    dice(/vertici di una superficie: il file ha 3\.360 facce/.test(r.info) && /Precisione il file distingue solo passi di 10 m \(asse Z del file\)/.test(r.info)
      && /Assi la coordinata Z vale circa [\d.]+ m: non è una quota\. Il file tiene l’alto su un altro asse \(Y in alto/.test(r.info) && !/Nord, Est/.test(r.info),
      "⛔ la superficie in PLY testo di CloudCompare: le facce contate, il passo di 10 m sul nord (asse Z) e l'asse in alto che non è Z", r.info.slice(0, 300), "superficie");
    /* (19/12 mattina) e il volume di quella parete coricata non è il volume di un cumulo: la riga e il record lo dicono */
    if (!/volume ≈/.test(r.vol)) nonMisurati.push("mesh_testo.ply: il volume del ritaglio non si è calcolato");
    else dice(/· gli assi del file non sono quelli di un rilievo \(riga «Assi»\): questo non è il volume del cumulo/.test(r.vol) && r.rec && r.rec.assiInDubbio === true,
      "⛔ la parete coricata: la riga del volume dice che non è il volume del cumulo, e il record porta assiInDubbio: true", r.vol.slice(0, 300) + " · rec " + JSON.stringify(r.rec && r.rec.assiInDubbio), "volassi"); } }
/* 4 · (19/12 mattina) i MODELLI con l'alto sull'asse sbagliato si vedevano coricati senza una parola. In UTM lo dicono i
   valori: l'OBJ di CloudCompare (alto su Y, il visore legge l'OBJ con Z in alto) e il glTF di Open3D (scritto con Z in alto
   contro la specifica, che vuole Y). E gli stessi rilievi DRITTI non devono dire niente. */
{ const casi = [[join(CAMP, "ply-da-cloudcompare"), "mesh.obj", /Assi la coordinata Z vale circa 5\.012\.\d{3} m: non è una quota\. Il file tiene l’alto su un altro asse \(Y in alto, come i modelli 3D\), e qui si vede coricato: riesportalo con Z in alto/],
    [join(CAMP, "mesh-da-open3d"), "utm.glb", /Assi la coordinata Y vale circa 5\.012\.\d{3} m: non è una quota\. Il glTF tiene l’alto su Y \(lo vuole la sua specifica\) e questo file è scritto con Z in alto, quindi qui si vede coricato: riesportalo con Y in alto/]];
  for (const [dir, f, re] of casi) { const pg = await apri(dir, f); if (!pg) continue; const r = await leggi(pg); await pg.close();
    dice(re.test(r.info) && r.info.includes("42,0 × 2,0 × 11,5 m"), `⛔ ${f}: il modello si apre coricato (42,0 × 2,0 × 11,5 m) e la riga «Assi» lo dice, col rimedio nel verso del formato`, r.info.slice(-330), "coricato"); }
  /* (19/12) la parete in millimetri: riga «Unità», e NON «metri reali» */
  { const pg = await apri(join(CAMP, "mesh-da-trimesh"), "fronte-mm.obj");
    if (pg) { const r = await leggi(pg); await pg.close();
      dice(/Unità il modello è lungo 42\.000 unità, e nessun rilievo di cava arriva a 10 km/.test(r.info) && /Coordinate relative/.test(r.info) && !/metri reali/.test(r.info),
        "⛔ fronte-mm.obj: la riga «Unità» dice millimetri o centimetri, e il riquadro non dice «metri reali»", r.info.slice(-360), "millimetri"); } }
  const dritti = [];
  for (const [dir, f] of [[join(CAMP, "mesh-da-open3d"), "utm.obj"], [join(CAMP, "mesh-da-trimesh"), "utm-nel-nodo.glb"]]) {
    const pg = await apri(dir, f); if (!pg) continue; const r = await leggi(pg); await pg.close(); dritti.push(f + ": " + (/Assi|Colonne/.test(r.info) ? "DICE" : "zitto") + " · " + (r.info.match(/Dimensioni [^A-Z]*/) || [""])[0]); }
  if (dritti.length === 2) dice(dritti.every((x) => /zitto · Dimensioni 42,0 × 11,5 × /.test(x)), "e gli stessi rilievi DRITTI (OBJ di Open3D, glTF di trimesh) non dicono niente", dritti.join(" | "), "dritti"); }
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

await b.close(); srv.close();
const ATTESE = 16;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato precisione del file nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 sul PLY di CloudCompare, 4 sui punti del topografo, 1 sul file Unicode, 3 sulla sua superficie, 3 sui modelli coricati e dritti, 1 sul modello in millimetri, più gli errori)`);
if (CONTROPROVA) {
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve (${ko} prove)` : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
