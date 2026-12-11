/* GENESI — IL VISORE DICE IN ITALIANO PERCHÉ UN MODELLO glTF NON SI APRE, E COME RIESPORTARLO (11/12).
     node genesi-visore-gltf.mjs [--porta=9941]
     node genesi-visore-gltf.mjs --controprova   (il controllo sul contenuto tolto: DEVE cadere)

   PERCHÉ ESISTE. Il visore legge GLB e glTF con il lettore di three.js. Tre forme comuni non le sa aprire, e per
   tutt'e tre rispondeva la libreria, in inglese e senza dire che cosa fare — misurato con file costruiti a mano:
     · GLB compresso con Draco      → «Errore: THREE.GLTFLoader: No DRACOLoader instance provided.»
     · GLB compresso con meshopt    → «GLB non letto: Error: THREE.GLTFLoader: setMeshoptDecoder must be called…»
     · .gltf coi dati in un .bin    → «GLB non letto: Error: THREE.GLTFLoader: Failed to load buffer "scena.bin".»
   Adesso la ragione si legge dal file (`gltfNonLeggibile` in pointcloud.js, provata in run-pointcloud) e il messaggio
   dice come riesportare. Questo banco prova il COLLEGAMENTO nella pagina vera: una funzione giusta che nessuno chiama
   non protegge niente.
   LE DOMANDE: tre file sani (GLB, .gltf coi dati incorporati, GLB con un'estensione delle texture che il visore
   ignora) si aprono come prima; i tre non leggibili dicono la loro ragione in italiano e nessuno nomina three.js. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9941;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — il visore torna a passare tutto a three.js */
const PAGINA = "apps/genesi/nuvola-poc.html";
const DIFETTI = [
  [PAGINA, "const no=gltfNonLeggibile(buf); if(no) throw new Error(no);", ""],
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
const SEGNO = join(R, "__genesi-gltf-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-gltf-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

/* ---- i file, costruiti qui: un triangolo, e le estensioni dichiarate come le scrivono gli esportatori ---- */
const BIN = Buffer.from(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]).buffer);
const glb = (json) => {
  let js = Buffer.from(JSON.stringify(json)); while (js.length % 4) js = Buffer.concat([js, Buffer.from(" ")]);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4);
  const cj = Buffer.alloc(8); cj.writeUInt32LE(js.length, 0); cj.writeUInt32LE(0x4E4F534A, 4);
  const cb = Buffer.alloc(8); cb.writeUInt32LE(BIN.length, 0); cb.writeUInt32LE(0x004E4942, 4);
  const t = Buffer.concat([h, cj, js, cb, BIN]); t.writeUInt32LE(t.length, 8); return t;
};
const base = (extra = {}) => ({ asset: { version: "2.0" }, scenes: [{ nodes: [0] }], scene: 0, nodes: [{ mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
  accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: "VEC3", min: [0, 0, 0], max: [1, 1, 0] }],
  bufferViews: [{ buffer: 0, byteLength: 36 }], buffers: [{ byteLength: 36 }], ...extra });
const draco = base({ extensionsUsed: ["KHR_draco_mesh_compression"], extensionsRequired: ["KHR_draco_mesh_compression"] });
draco.meshes[0].primitives[0].extensions = { KHR_draco_mesh_compression: { bufferView: 0, attributes: { POSITION: 0 } } };
const meshopt = base({ extensionsUsed: ["EXT_meshopt_compression"], extensionsRequired: ["EXT_meshopt_compression"] });
meshopt.bufferViews[0].extensions = { EXT_meshopt_compression: { buffer: 0, byteLength: 36, byteStride: 12, count: 3, mode: "ATTRIBUTES" } };
const esterno = base(); esterno.buffers = [{ byteLength: 36, uri: "scena.bin" }];
const incorporato = base(); incorporato.buffers = [{ byteLength: 36, uri: "data:application/octet-stream;base64," + BIN.toString("base64") }];
const FILE = [
  { name: "sano.glb", buffer: glb(base()), sano: true },
  { name: "incorporato.gltf", buffer: Buffer.from(JSON.stringify(incorporato)), sano: true },
  { name: "texture-ktx2.glb", buffer: glb(base({ extensionsUsed: ["KHR_texture_basisu"], extensionsRequired: ["KHR_texture_basisu"] })), sano: true },
  { name: "draco.glb", buffer: glb(draco), atteso: /compresso con Draco.*Riesportalo/ },
  { name: "meshopt.glb", buffer: glb(meshopt), atteso: /compresso con meshopt.*Riesportalo/ },
  { name: "esterno.gltf", buffer: Buffer.from(JSON.stringify(esterno)), atteso: /tiene i dati in altri file.*GLB, che è un file solo/ },
];

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

console.log(`\n════════ Genesi: il visore dice in italiano perché un modello glTF non si apre${CONTROPROVA ? " · controprova" : ""} ════════`);
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.route("https://fonts.googleapis.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" });
const pronto = await pg.waitForFunction(() => document.getElementById("file") && document.getElementById("err") && document.getElementById("info"), null, { timeout: 15000 }).then(() => true, () => false);
if (!pronto) nonMisurati.push("il visore non si è aperto: nessun file caricato");
else for (const f of FILE) {
  await pg.evaluate(() => { document.getElementById("err").textContent = ""; document.getElementById("info").textContent = ""; document.getElementById("file").value = ""; });
  await pg.setInputFiles("#file", { name: f.name, mimeType: "application/octet-stream", buffer: f.buffer });
  /* l'esito si aspetta, non si indovina: o le righe del modello, o il messaggio d'errore */
  await pg.waitForFunction(() => document.getElementById("err").innerText.trim() || /Triangoli/.test(document.getElementById("info").innerText), null, { timeout: 8000 }).catch(() => {});
  const o = await pg.evaluate(() => ({ err: document.getElementById("err").innerText.trim(), info: document.getElementById("info").innerText }));
  if (!o.err && !/Triangoli/.test(o.info)) { nonMisurati.push(`${f.name}: né aperto né rifiutato entro 8 s`); continue; }
  if (f.sano) dice(!o.err && /Triangoli\s*1\b/.test(o.info), `${f.name}: si apre come prima (1 triangolo), nessun errore`, o.err || o.info.slice(0, 120));
  else dice(f.atteso.test(o.err) && !/THREE|GLTFLoader|Error:/.test(o.err), `⛔ ${f.name}: il messaggio dice la ragione e come riesportare, in italiano, senza il testo di three.js`, o.err);
}
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 7;
console.log(`\nRisultato glTF nel visore di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 3 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: senza il controllo sul contenuto cadono le tre righe dei file non leggibili ✔" : `✗ CONTROPROVA FALLITA: attesi 3 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
