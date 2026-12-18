/* LA TINTA UNICA DEI MODELLI 3D SI DICHIARA, NEL VISORE DEI RILIEVI (18/12)
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-visore-tinta.mjs [--porta=9518]
     node genesi-visore-tinta.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Il visore (`apps/genesi/nuvola-poc.html`) mostra ogni modello 3D in una tinta sola: sostituisce il
   materiale del file. Così la fotografia che un GLB di ODM porta con sé (texture), o i colori sui vertici che Open3D,
   MeshLab e CloudCompare scrivono nell'OBJ («v x y z r g b»), sparivano senza una parola — mentre per una nuvola il
   riquadro dice da dove viene il colore («quello del file» / «per quota — il file non ne ha»). Trovato aprendo nel
   visore modelli scritti da Open3D. Se mostrarli è la decisione 115; intanto il riquadro dice che cosa c'era.

   CHE COSA PROVA, con tre modelli costruiti qui (nessun file di prodotto toccato):
     · un OBJ coi colori sui vertici → «Colore: tinta unica — i colori dei vertici del modello qui non si mostrano»;
     · un GLB con una fotografia PNG dentro (baseColorTexture) → «… la fotografia del modello (texture) qui non si mostra»;
     · un OBJ senza colori → «… il modello non ne ha»;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { deflateSync, crc32 } from "node:zlib";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9518;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

/* IL DIFETTO DA RIMETTERE: il riquadro che non riceve la riga sul colore (com'era fino al 18/12) */
const DIFETTI = [
  ["scarti&&scarti.facceTolte, _tinta,", "scarti&&scarti.facceTolte, undefined,"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA && p.endsWith("apps/genesi/nuvola-poc.html")) {
    let t = corpo.toString("utf8");
    for (const [a, b] of DIFETTI) { if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); } }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che riusa una porta occupata misura la copia di qualcun altro. */
const SEGNO = join(R, "__genesi-visore-tinta-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-visore-tinta-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

/* ── i tre modelli: un parallelepipedo 120 × 80 × 25 ── */
const V = [[0, 0, 0], [120, 0, 0], [120, 80, 0], [0, 80, 0], [0, 0, 25], [120, 0, 25], [120, 80, 25], [0, 80, 25]];
const F = [[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]];
const objColori = V.map((v, i) => `v ${v.join(" ")} ${(i % 3) / 2} ${((i + 1) % 3) / 2} ${((i + 2) % 3) / 2}`).join("\n") + "\n" + F.map((f) => "f " + f.map((k) => k + 1).join(" ")).join("\n") + "\n";
const objGrigio = V.map((v) => `v ${v.join(" ")}`).join("\n") + "\n" + F.map((f) => "f " + f.map((k) => k + 1).join(" ")).join("\n") + "\n";
function png(w, h) {
  const righe = []; for (let y = 0; y < h; y++) { righe.push(0); for (let x = 0; x < w; x++) righe.push((x * 37) % 256, (y * 53) % 256, ((x + y) * 17) % 256); }
  const pezzo = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc32(Buffer.concat([Buffer.from(t), d])) >>> 0); return Buffer.concat([l, Buffer.from(t), d, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), pezzo("IHDR", ih), pezzo("IDAT", deflateSync(Buffer.from(righe))), pezzo("IEND", Buffer.alloc(0))]);
}
function glbConFoto() {
  const al4 = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);
  const P = Buffer.from(new Float32Array(V.flat()).buffer), U = Buffer.from(new Float32Array(V.flatMap((v) => [v[0] / 120, v[1] / 80])).buffer);
  const I = Buffer.from(new Uint16Array(F.flat()).buffer), G = png(16, 16);
  const pezzi = [P, U, I, G].map(al4); const off = []; let o = 0; for (const p of pezzi) { off.push(o); o += p.length; }
  const j = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, TEXCOORD_0: 1 }, indices: 2, material: 0 }] }],
    materials: [{ pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0 } }],
    textures: [{ source: 0 }], images: [{ bufferView: 3, mimeType: "image/png" }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 8, type: "VEC3", min: [0, 0, 0], max: [120, 80, 25] },
      { bufferView: 1, componentType: 5126, count: 8, type: "VEC2" }, { bufferView: 2, componentType: 5123, count: 36, type: "SCALAR" }],
    bufferViews: [P, U, I, G].map((p, k) => ({ buffer: 0, byteOffset: off[k], byteLength: p.length })),
    buffers: [{ byteLength: o }] };
  const J = Buffer.from(JSON.stringify(j)); const J4 = Buffer.concat([J, Buffer.alloc((4 - (J.length % 4)) % 4, 0x20)]);
  const bin = Buffer.concat(pezzi);
  const h = Buffer.alloc(12); h.write("glTF", 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(12 + 8 + J4.length + 8 + bin.length, 8);
  const cj = Buffer.alloc(8); cj.writeUInt32LE(J4.length, 0); cj.write("JSON", 4);
  const cb = Buffer.alloc(8); cb.writeUInt32LE(bin.length, 0); cb.write("BIN\0", 4);
  return Buffer.concat([h, cj, J4, cb, bin]);
}

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0;
const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 320))}` : ""}`); }
};

console.log(`\n════════ Genesi: la tinta unica dei modelli 3D si dichiara nel visore${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 1200, height: 800 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => !!document.getElementById("file") && !!document.getElementById("info"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(800);

const info = () => pg.evaluate(() => document.getElementById("info").innerText.replace(/\s+/g, " "));
/* la precondizione di ogni caso: il riquadro parla di QUEL file, ed è un modello (conta i triangoli) */
const apri = async (nome, mime, buf) => {
  await pg.setInputFiles("#file", { name: nome, mimeType: mime, buffer: buf });
  return pg.waitForFunction((nome) => { const t = document.getElementById("info").innerText.replace(/\s+/g, " ");
    return t.includes(nome) && /Triangoli 12\b/.test(t); }, nome, { timeout: 15000 }).then(() => true, () => false);
};
const CASI = [
  ["colori.obj", "text/plain", Buffer.from(objColori), /Colore tinta unica — i colori dei vertici del modello qui non si mostrano/, "un OBJ coi colori sui vertici («v x y z r g b», come lo scrive Open3D): il riquadro dice che quei colori qui non si vedono"],
  ["foto.glb", "model/gltf-binary", glbConFoto(), /Colore tinta unica — la fotografia del modello \(texture\) qui non si mostra/, "un GLB con la sua fotografia dentro (come quello di ODM): il riquadro dice che la fotografia qui non si vede"],
  ["grigio.obj", "text/plain", Buffer.from(objGrigio), /Colore tinta unica — il modello non ne ha/, "un OBJ senza colori: il riquadro dice che il modello non ne ha"],
];
for (const [nome, mime, buf, re, frase] of CASI) {
  if (!(await apri(nome, mime, buf))) { nonMisurati.push(`${nome}: il visore non ha aperto il modello (12 triangoli) — ${await info()}`); continue; }
  const t = await info();
  dice(re.test(t), "⛔ " + frase, t);
}
dice(errori.length === 0, "nessun errore di pagina", errori.slice(0, 3).join(" · "));
await b.close(); srv.close();

const ATTESE = 4;
console.log(`\nRisultato tinta dei modelli nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono le tre righe sul colore; resta verde quella sugli errori di pagina */
  const attesi = 3;
  const buona = colpiti.size === DIFETTI.length && ko === attesi && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: col difetto rimesso cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
