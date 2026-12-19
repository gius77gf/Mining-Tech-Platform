/* GENESI — LE NUVOLE LAS SCRITTE DA LASPY APERTE NEL VISORE, E IL RITAGLIO CHE ESCE (05/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-las.mjs [--porta=9774]
     node genesi-visore-las.mjs --controprova   (rimette il difetto: DEVE cadere)

   PERCHÉ ESISTE. Il lettore LAS è provato in `run-pointcloud.mjs` sui campioni di laspy (`../campioni/las-da-laspy`,
   metodo del 26/11), ma nessun banco apriva un file LAS nel VISORE (`nuvola-poc.html`): i banchi del visore usano
   nuvole di testo. Aperti il 05/12, i nove LAS si leggono tutti col numero di punti giusto — e col ritaglio aperto
   su tutta la nuvola il visore contava 116 punti su 120: i punti sul bordo, arrotondati a 32 bit, cadevano un
   soffio fuori dai limiti calcolati in doppia precisione, e «Esporta ritaglio» li perdeva anche dal file.
   Dal 05/12 anche i 21 PLY di plyfile (`../campioni/ply-da-plyfile`): «Elementi» era già giusto, ma il ritaglio
   perdeva i punti sul bordo anche lì — col difetto rimesso cadono 26 prove su 33, PLY compresi.
   LE DOMANDE, per ogni LAS e PLY: «Elementi» e il conto del ritaglio dicono il numero del generatore; e per uno (formato
   7, con colori) il file esportato ha tutte le righe e contiene i tre punti che il generatore ha scritto in
   `verita.json`, alle loro coordinate (entro 2 mm).
   E un GLB (Y in alto per specifica glTF) deve stare in piedi nel visore, che ha Z in alto: prima usciva sdraiato.
   ⚠️ La precondizione: se il visore non scrive l'«Elementi», il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync, readdirSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9774;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il ritaglio senza tolleranza, come prima del 05/12 */
const PAGINA = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [PAGINA, `window._crop={x0,x1,y0,y1,z0,z1, eps:1e-6*Math.hypot(lx,ly,lz)};`, `window._crop={x0,x1,y0,y1,z0,z1};`],
  /* 05/12 — il GLB non girato da Y a Z: la parete esce sdraiata */
  /* 16/12: ancorata DOPO l'apertura del richiamo, che ora controlla la lettura superata — stesso effetto (il GLB non si gira) */
  [PAGINA, `gltf.scene.rotation.x = Math.PI/2; gltf.scene.updateMatrixWorld(true); placeMesh(gltf.scene, f.name); }`, `placeMesh(gltf.scene, f.name); }`],
  /* 05/12 — la mesh contata in vertici del buffer (10.080 in OBJ, 1.785 in GLB) invece che in triangoli */
  [PAGINA, `nv+=(o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count)/3;`, `nv+=o.geometry.attributes.position.count;`],
  /* 19/12 — la riga del passo del file tolta: il GLB coi vertici in UTM e il PLY di Open3D tornano a «metri reali» e basta */
  [PAGINA, `+(precisione?'<div class="row"><span>Precisione</span>`, `+(false?'<div class="row"><span>Precisione</span>`],
  /* 10/12 — il volume che sotto i 30 punti spariva senza dirlo */
  [PAGINA, `    else volTxt=' · <span style="color:var(--mut)">volume non calcolato: servono almeno 30 punti nel ritaglio</span>';`, ``],
];
/* 05/12 — anche i PLY scritti da plyfile (`../campioni/ply-da-plyfile`): stesse domande, un elenco solo */
const CARTELLE = [["las-da-laspy", /\.las$/], ["ply-da-plyfile", /\.ply$/]];
const FILE = [];
for (const [cart, est] of CARTELLE) {
  const dir = join(R, "apps/deepwork-id/tests/campioni", cart), V = JSON.parse(readFileSync(join(dir, "verita.json"), "utf8"));
  for (const f of readdirSync(dir).filter((x) => est.test(x)).sort()) FILE.push({ dir, f, ver: V[f.replace(est, "")] });
}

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
const SEGNO = join(R, "__genesi-visore-las-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-las-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

console.log(`\n════════ Genesi: le nuvole LAS di laspy e PLY di plyfile nel visore, e il ritaglio che esce${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
async function apri(dir, f) {
  const pg = await b.newPage({ viewport: { width: 1366, height: 860 }, acceptDownloads: true }); pg.on("pageerror", (e) => errori.push(f + ": " + e.message));
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`);
  await pg.waitForSelector("#file", { state: "attached", timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(800);
  await pg.setInputFiles("#file", join(dir, f));
  await pg.waitForFunction(() => /Elementi/.test((document.getElementById("info") || {}).innerText || ""), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(600);
  return pg;
}
const num = (s) => +String(s).replace(/\./g, "");
for (const { dir, f, ver } of FILE) {
  const atteso = ver && ver.n;
  const pg = await apri(dir, f);
  const r = await pg.evaluate(() => ({ info: (document.getElementById("info") || {}).innerText || "", riga: (document.getElementById("cropdim") || {}).textContent || "" }));
  const el = (r.info.match(/Elementi\s+([\d.]+)/) || [])[1], rit = (r.riga.match(/([\d.]+) punt[oi]/) || [])[1];
  if (el === undefined || atteso === undefined) { nonMisurati.push(`${f}: il visore non ha scritto «Elementi» (o manca la verità)`); await pg.close(); continue; }
  dice(num(el) === atteso && num(rit) === atteso, `⛔ ${f}: «Elementi» ${el} e ritaglio aperto su tutto ${rit} — il generatore ne ha scritti ${atteso}`, JSON.stringify([el, rit]));
  if (f === "v14_pf7.las") {
    /* 10/12 — IL VOLUME CHE NON SI CALCOLA SI DICHIARA. Sotto i 30 punti nel ritaglio il volume spariva dalla riga senza
       una parola. Due versi: aperto su tutto (120 punti) il volume c'è; stretto sotto i 30, la riga dice perché manca. */
    const aperta = await pg.evaluate(() => (document.getElementById("cropdim") || {}).textContent || "");
    await pg.evaluate(() => { for (const [id, v] of [["xmin", 20], ["xmax", 60], ["ymin", 10], ["ymax", 70]]) { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); } });
    await pg.waitForTimeout(500);
    const stretta = (await pg.evaluate(() => (document.getElementById("cropdim") || {}).textContent || "")).replace(/\s+/g, " ");
    const pochi = num((stretta.match(/([\d.]+) punt[oi]/) || [])[1]);
    dice(/volume ≈/.test(aperta), `⛔ ${f}: col ritaglio aperto su tutti i punti la riga porta il volume`, aperta.slice(0, 200));
    dice(pochi > 0 && pochi < 30 && /volume non calcolato: servono almeno 30 punti/.test(stretta) && !/volume ≈/.test(stretta),
      `⛔ ${f}: col ritaglio stretto a ${pochi} punti la riga dice che il volume non è calcolato e perché (prima spariva in silenzio)`, stretta.slice(0, 240));
    await pg.evaluate(() => { for (const [id, v] of [["xmin", 0], ["xmax", 100], ["ymin", 0], ["ymax", 100]]) { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); } });
    await pg.waitForTimeout(500);
    const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 10000 }).catch(() => null), pg.click("#export").catch(() => {})]);
    if (!dl) { nonMisurati.push(`${f}: «Esporta ritaglio» non ha prodotto un file`); }
    else {
      /* 18/12 — la prima riga nomina le colonne (X Y Z…): il lettore di testo di PDAL la pretende; i punti stanno sotto */
      const [testa, ...corpo] = readFileSync(await dl.path(), "utf8").trim().split("\n"), righe = corpo.map((l) => l.trim().split(/\s+/).map(Number));
      dice(/^X Y Z( Red Green Blue)?$/.test(testa) && righe.length === atteso, `⛔ ${f}: il file esportato ha la riga dei nomi e ${righe.length} righe — una per punto, ${atteso}`, `${testa} · ${righe.length}`);
      const lontani = ver.xyz.map((p) => Math.min(...righe.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]))));
      dice(lontani.every((d) => d <= 0.002), `${f}: i tre punti del generatore sono nel file alle loro coordinate (scarti ${lontani.map((d) => (d * 1000).toFixed(2)).join(", ")} mm, tollerati 2)`, JSON.stringify(lontani));
    }
  }
  await pg.close();
}
/* 05/12 — un GLB (Y in alto per specifica) nel visore, che ha Z in alto: la parete di trimesh alta 11,5 m deve stare
   in piedi, cioè 11,5 nella colonna H del ritaglio, non nella P. */
{ const dir = join(R, "apps/deepwork-id/tests/campioni/mesh-da-trimesh");
  const pg = await apri(dir, "fronte.glb");
  const riga = await pg.evaluate(() => ((document.getElementById("cropdim") || {}).textContent || "").replace(/\s+/g, " "));
  if (!/Ritaglio:/.test(riga)) nonMisurati.push("fronte.glb: il visore non ha scritto il ritaglio");
  else dice(/42,0 L × 11,5 H × 2,0 P/.test(riga), `⛔ fronte.glb (Y in alto per specifica): nel visore la parete sta in piedi — «42,0 L × 11,5 H × 2,0 P» (letto «${riga.slice(0, 60)}»; prima: «42,0 L × 2,0 H × 11,5 P», sdraiata)`, riga);
  const triGlb = await pg.evaluate(() => (((document.getElementById("info") || {}).innerText || "").match(/Triangoli\s+([\d.]+)/) || [])[1] || null);
  await pg.close();
  const po = await apri(dir, "fronte.obj");
  const triObj = await po.evaluate(() => (((document.getElementById("info") || {}).innerText || "").match(/Triangoli\s+([\d.]+)/) || [])[1] || null);
  await po.close();
  dice(triGlb === "3.360" && triObj === "3.360", `⛔ la stessa parete in GLB e in OBJ conta gli stessi triangoli, 3.360 (letti ${triGlb} e ${triObj}; prima «Elementi» 1.785 e 10.080, i vertici del buffer)`, JSON.stringify([triGlb, triObj])); }
/* ⛔ 19/12 — IL PASSO DEL FILE. Due GLB di trimesh in coordinate UTM: uno con lo spostamento nel nodo (in doppia
   precisione: fine), uno coi vertici già in UTM (32 bit: a cinque milioni di metri il passo è mezzo metro, e nel file la
   parete ha 5 valori di nord su 1.785 vertici). E il PLY in testo di Open3D, sei cifre significative: 10 m sul nord.
   Prima il visore diceva «metri reali» a tutti e tre. */
{ const leggi = async (dir, f) => { const pg = await apri(dir, f);
    const t = await pg.evaluate(() => ((document.getElementById("info") || {}).innerText || "").replace(/\s+/g, " "));
    await pg.close(); return t; };
  const mesh = join(R, "apps/deepwork-id/tests/campioni/mesh-da-trimesh"), o3d = join(R, "apps/deepwork-id/tests/campioni/xyz-da-open3d");
  const nodo = await leggi(mesh, "utm-nel-nodo.glb"), vert = await leggi(mesh, "utm-nei-vertici.glb"), ply = await leggi(o3d, "ply_testo_utm.ply");
  if (!/Coordinate/.test(nodo + vert + ply)) nonMisurati.push("i tre file in UTM: il visore non ha scritto il riepilogo");
  else {
    dice(/georeferenziate/.test(nodo) && !/Precisione/.test(nodo), "⛔ GLB in UTM con lo spostamento nel nodo: metri reali, nessuna riga sul passo", nodo.slice(0, 200));
    dice(/georeferenziate/.test(vert) && /Precisione il file distingue solo passi di 0,5 m \(asse Z del file\): le coordinate sono in precisione singola/.test(vert),
      "⛔ GLB coi vertici già in UTM: il riepilogo dice che il file distingue solo passi di 0,5 m (prima: «metri reali» e basta)", vert.slice(0, 300));
    dice(/Precisione il file distingue solo passi di 10 m \(asse Y del file\): le coordinate sono scritte con poche cifre/.test(ply),
      "⛔ il PLY in testo di Open3D in UTM: il riepilogo dice passi di 10 m sul nord", ply.slice(0, 300));
  }
  /* e la SUPERFICIE scritta da Open3D (`campioni/mesh-da-open3d`): l'OBJ a sei cifre — dove la parete profonda 2 m
     appare profonda 10, perché il nord salta fra due multipli di 10 — e il GLB coi vertici in UTM a 32 bit */
  const o3m = join(R, "apps/deepwork-id/tests/campioni/mesh-da-open3d");
  const obj = await leggi(o3m, "utm.obj"), glb = await leggi(o3m, "utm.glb");
  if (!/Coordinate/.test(obj + glb)) nonMisurati.push("la superficie di Open3D: il visore non ha scritto il riepilogo");
  else {
    dice(/Precisione il file distingue solo passi di 10 m \(asse Y del file\): le coordinate sono scritte con poche cifre/.test(obj),
      "⛔ l'OBJ di Open3D in UTM: il riepilogo dice passi di 10 m (lo spostamento in doppia precisione non ridà le cifre)", obj.slice(0, 300));
    dice(/Precisione il file distingue solo passi di 0,5 m \(asse Y del file\): le coordinate sono in precisione singola/.test(glb),
      "⛔ il GLB di Open3D in UTM: il riepilogo dice passi di 0,5 m", glb.slice(0, 300));
  }
}
dice(errori.length === 0, "nessun errore di pagina", errori[0]);

const ATTESE = FILE.length + 12;
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`); console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero."); }
console.log(`\nRisultato nuvole LAS nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (1 per file × ${FILE.length} fra LAS e PLY, 2 sul file esportato, 2 sul volume (aperto e sotto i 30 punti), 1 sul GLB in piedi, 1 sui triangoli di OBJ e GLB, 5 sul passo del file in UTM, più gli errori)`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const buona = colpiti.size === DIFETTI.length && ko > 0 && !nonMisurati.length;
  console.log(buona ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : (nonMisurati.length ? "non ha misurato tutto" : "il banco non distingue")}`);
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
