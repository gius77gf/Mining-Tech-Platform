// ============================================================
// Test dei parser di nuvole/mesh del visualizzatore Genesi
// (apps/genesi/pointcloud.js): sono il pezzo che legge i file del
// drone/ODM per il flusso drone→fronte→volata. Funzioni pure, testabili
// in Node. Blindano i 3 fix della revisione serale 22/07:
// downsample XYZ, precisione (pre-shift OBJ) e robustezza PLY.
// ============================================================
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readFileSync, readdirSync } from "node:fs";
import { mostra } from "./mostra.mjs";
const HERE = dirname(fileURLToPath(import.meta.url));
const pc = await import(join(HERE, "../../genesi/pointcloud.js"));
const lettore = await import(join(HERE, "../../genesi/nuvola-lettore.js"));
/* importato QUI e non dentro una prova: una prova che aspetta una promessa non viene aspettata da `test` (19/12) */
const genesiData = await import(join(HERE, "../../genesi/genesi-data.js"));
import { fronteDiCava, scriviLAS } from "./nuvola-di-prova.mjs";

let passed = 0, failed = 0;
const test = (name, fn) => { try { fn(); passed++; console.log(`  ✓ ${name}`); } catch (e) { failed++; console.error(`  ✗ ${name}: ${e.message}`); } };
/* `mostra` e non `JSON.stringify`: quella scrive "null" per Infinity, NaN e
   null, e "0" per -0 — e qui si misura geometria, dove il meno zero e un
   NaN da divisione sono esattamente i difetti da prendere. Vedi mostra.mjs. */
const eq = (got, exp, why) => { const a = mostra(got), b = mostra(exp); if (a !== b) throw new Error(`${why}: atteso ${b}, ottenuto ${a}`); };
const ok = (cond, why) => { if (!cond) throw new Error(why); };

console.log("\n— pointcloud: parseXYZ —");
test("parseXYZ base: 2 punti, coordinate lette", () => {
  const r = pc.parseXYZ("1 2 3\n4 5 6\n");
  eq(r.count, 2, "conteggio"); eq(r.pos, [1, 2, 3, 4, 5, 6], "posizioni"); eq(r.col, null, "niente colore");
});
test("parseXYZ con colore RGB (0-255 → 0-1)", () => {
  const r = pc.parseXYZ("1 2 3 255 0 128");
  ok(r.col && Math.abs(r.col[0] - 1) < 1e-9 && r.col[1] === 0 && Math.abs(r.col[2] - 128 / 255) < 1e-9, "colore normalizzato");
});
test("parseXYZ ignora commenti, righe vuote, testo non numerico; virgola/; come separatori", () => {
  const r = pc.parseXYZ("# commento\n\n1,2,3\nabc def ghi\n4;5;6");
  eq(r.count, 2, "solo le 2 righe valide"); eq(r.pos, [1, 2, 3, 4, 5, 6], "posizioni");
});
test("parseXYZ downsample: 100 punti con cap 10 → ridotti, total conservato", () => {
  let t = ""; for (let i = 0; i < 100; i++) t += `${i} 0 0\n`;
  const r = pc.parseXYZ(t, 10);
  ok(r.count <= 10 && r.count > 0, "conteggio sotto il cap"); eq(r.total, 100, "totale originale"); ok(r.step >= 10, "step di downsample");
});
test("⛔ 18/09, dal deep-pass QA su Genesi: un file MISTO (righe con e senza RGB) non disallinea col da pos", () => {
  // punto 0 rosso, punto 1 senza colore (bordo/occlusione), punto 2 verde —
  // un rilievo riassemblato da più passate del drone li mescola così
  const r = pc.parseXYZ("1 0 0 255 0 0\n2 0 0\n3 0 0 0 255 0");
  eq(r.count, 3, "tre punti");
  eq(r.pos, [1, 0, 0, 2, 0, 0, 3, 0, 0], "posizioni");
  ok(r.col && r.col.length === 9, "⛔ ERA QUI IL DIFETTO: col deve avere una terna per OGNI punto, non solo per quelli colorati (era 6, non 9)");
  eq([r.col[0], r.col[1], r.col[2]], [1, 0, 0], "punto 0: rosso vero");
  eq([r.col[3], r.col[4], r.col[5]], [0.6, 0.6, 0.6], "punto 1: senza colore proprio → grigio neutro, non il colore del punto 2");
  eq([r.col[6], r.col[7], r.col[8]], [0, 1, 0], "punto 2: verde vero, non scalato sul buco del punto 1");
});
test("parseXYZ senza NESSUN punto colorato: col resta null (usa la scala per quota a valle)", () => {
  const r = pc.parseXYZ("1 0 0\n2 0 0\n3 0 0");
  eq(r.col, null, "nessuna riga aveva RGB: nessun grigio inventato, il fallback resta la scala per quota");
});
test("⛔ 19/09, dal quarto giro di deep-pass QA: campi separati da SPAZIO con decimale italiano — la virgola non è un separatore", () => {
  // se la riga ha già spazi che dividono i campi, "12,345" è UN valore
  // (12,345 m), non due (12 e 345): prima di questa correzione la virgola
  // veniva presa per separatore anche qui, e le tre coordinate finivano
  // spaccate e mescolate coi token del colore.
  const r = pc.parseXYZ("12,345 56,789 90,123\n");
  eq(r.count, 1, "un solo punto");
  eq(r.pos, [12.345, 56.789, 90.123], "coordinate lette come decimali italiani, non spaccate");
  eq(r.col, null, "nessun colore inventato dai pezzi spaccati");
});
test("...e senza spazi la virgola resta separatore di campo, com'era già provato sopra", () => {
  const r = pc.parseXYZ("12,34,56");
  eq(r.pos, [12, 34, 56], "tre valori separati dalla virgola, non uno solo");
});

console.log("\n— pointcloud: parsePLY —");
function plyAscii(n) {
  let s = `ply\nformat ascii 1.0\nelement vertex ${n}\nproperty float x\nproperty float y\nproperty float z\nend_header\n`;
  for (let i = 0; i < n; i++) s += `${i} ${i * 2} ${i * 3}\n`;
  return new TextEncoder().encode(s).buffer;
}
function plyBinary(verts) {
  const header = new TextEncoder().encode(`ply\nformat binary_little_endian 1.0\nelement vertex ${verts.length}\nproperty float x\nproperty float y\nproperty float z\nend_header\n`);
  const ab = new ArrayBuffer(header.length + verts.length * 12);
  new Uint8Array(ab).set(header, 0);
  const dv = new DataView(ab, header.length);
  verts.forEach((v, i) => { dv.setFloat32(i * 12, v[0], true); dv.setFloat32(i * 12 + 4, v[1], true); dv.setFloat32(i * 12 + 8, v[2], true); });
  return ab;
}
test("parsePLY ascii: conteggio e coordinate", () => {
  const r = pc.parsePLY(plyAscii(3));
  eq(r.count, 3, "conteggio"); eq(r.pos.slice(0, 6), [0, 0, 0, 1, 2, 3], "prime 2 posizioni");
});
test("parsePLY binario little-endian: legge i float", () => {
  const r = pc.parsePLY(plyBinary([[0, 0, 0], [1.5, 2.5, 3.5], [4, 5, 6]]));
  eq(r.count, 3, "conteggio"); ok(Math.abs(r.pos[3] - 1.5) < 1e-4 && Math.abs(r.pos[5] - 3.5) < 1e-4, "float letti");
});
test("parsePLY downsample: vertici oltre il cap → step > 1", () => {
  const r = pc.parsePLY(plyAscii(100), 10);
  ok(r.step > 1, "step"); eq(r.total, 100, "totale"); ok(r.count <= 10, "sotto il cap");
});
test("parsePLY errori: header assente e vertici assenti lanciano", () => {
  let e1 = false, e2 = false;
  try { pc.parsePLY(new TextEncoder().encode("non un ply").buffer); } catch (e) { e1 = true; }
  try { pc.parsePLY(new TextEncoder().encode("ply\nformat ascii 1.0\nend_header\n").buffer); } catch (e) { e2 = true; }
  ok(e1, "header mancante lancia"); ok(e2, "vertici mancanti lancia");
});

console.log("\n— pointcloud: parseLAS (formato nativo ODM) —");
// Costruisce un LAS 1.2/1.4 minimale in memoria: header pubblico + N record.
// Formati-punto supportati: 0 (solo XYZ, 20 byte), 2 (RGB a offset 20, 26 byte),
// 3 (GPS-time + RGB a offset 28, 34 byte — il tipico output di ODM).
const LAS_TEST_RECLEN = { 0: 20, 1: 28, 2: 26, 3: 34 };
const LAS_TEST_RGBOFF = { 2: 20, 3: 28 };
function lasBuf(pts, { fmt = 0, scale = [0.01, 0.01, 0.01], off = [500000, 5000000, 0], ver = [1, 2], legacyCount = null } = {}) {
  const recLen = LAS_TEST_RECLEN[fmt] || 20;
  // Header 227 byte per LAS 1.2, 375 per 1.4 (dove il conteggio a 64 bit sta a offset 247).
  const ptOffset = ver[1] >= 4 ? 375 : 227;
  const ab = new ArrayBuffer(ptOffset + pts.length * recLen);
  const dv = new DataView(ab);
  const enc = new TextEncoder().encode("LASF"); new Uint8Array(ab).set(enc, 0);
  dv.setUint8(24, ver[0]); dv.setUint8(25, ver[1]);
  dv.setUint16(94, ptOffset, true);      // header size
  dv.setUint32(96, ptOffset, true);      // offset to point data
  dv.setUint8(104, fmt);
  dv.setUint16(105, recLen, true);
  dv.setUint32(107, legacyCount == null ? pts.length : legacyCount, true);
  if (ver[1] >= 4) dv.setBigUint64(247, BigInt(pts.length), true);   // conteggio "vero" a 64 bit (LAS 1.4)
  dv.setFloat64(131, scale[0], true); dv.setFloat64(139, scale[1], true); dv.setFloat64(147, scale[2], true);
  dv.setFloat64(155, off[0], true); dv.setFloat64(163, off[1], true); dv.setFloat64(171, off[2], true);
  pts.forEach((p, i) => {
    const b = ptOffset + i * recLen;
    dv.setInt32(b, Math.round((p[0] - off[0]) / scale[0]), true);
    dv.setInt32(b + 4, Math.round((p[1] - off[1]) / scale[1]), true);
    dv.setInt32(b + 8, Math.round((p[2] - off[2]) / scale[2]), true);
    const rgbOff = LAS_TEST_RGBOFF[fmt];
    if (rgbOff != null && p.length >= 6) { dv.setUint16(b + rgbOff, p[3], true); dv.setUint16(b + rgbOff + 2, p[4], true); dv.setUint16(b + rgbOff + 4, p[5], true); }
  });
  return ab;
}
test("parseLAS: coordinate reali = intero*scala+offset (doppia precisione UTM)", () => {
  const r = pc.parseLAS(lasBuf([[500001.23, 5000002.5, 10.75], [500003.1, 5000004.2, 12.3]]));
  eq(r.count, 2, "conteggio");
  ok(Math.abs(r.pos[0] - 500001.23) < 1e-6 && Math.abs(r.pos[1] - 5000002.5) < 1e-6 && Math.abs(r.pos[2] - 10.75) < 1e-6, "primo punto ricostruito");
  ok(Math.abs(r.pos[3] - 500003.1) < 1e-6 && Math.abs(r.pos[5] - 12.3) < 1e-6, "secondo punto ricostruito");
});
test("parseLAS formato 2: legge il colore RGB", () => {
  const r = pc.parseLAS(lasBuf([[500000, 5000000, 0, 65535, 0, 32768]], { fmt: 2 }));
  ok(r.col && Math.abs(r.col[0] - 1) < 1e-4 && r.col[1] === 0 && Math.abs(r.col[2] - 0.5) < 0.01, "colore 16 bit normalizzato");
});
test("parseLAS colore a 8 bit (alcuni LAS ODM): normalizza su 255, non 65535 (niente colori quasi neri)", () => {
  const r = pc.parseLAS(lasBuf([[500000, 5000000, 0, 200, 100, 50]], { fmt: 2 }));
  // se normalizzasse su 65535 verrebbe ~0.003 (nero); su 255 dà ~0.78/0.39/0.20 (corretto).
  ok(r.col && Math.abs(r.col[0] - 200/255) < 1e-4 && Math.abs(r.col[1] - 100/255) < 1e-4 && Math.abs(r.col[2] - 50/255) < 1e-4, "colore 8 bit normalizzato su 255");
});
test("parseLAS formato 3 (GPS-time + RGB, tipico ODM): RGB letto all'offset giusto (28)", () => {
  const r = pc.parseLAS(lasBuf([[500001, 5000002, 3.5, 65535, 32768, 0]], { fmt: 3 }));
  eq(r.count, 1, "un punto");
  ok(Math.abs(r.pos[0] - 500001) < 1e-6 && Math.abs(r.pos[2] - 3.5) < 1e-6, "coordinate ok nonostante il GPS-time in mezzo");
  ok(r.col && Math.abs(r.col[0] - 1) < 1e-4 && Math.abs(r.col[1] - 0.5) < 0.01 && r.col[2] === 0, "RGB del formato 3 letto a offset 28");
});
test("parseLAS downsample: oltre il cap → step>1, total conservato", () => {
  const pts = []; for (let i = 0; i < 100; i++) pts.push([500000 + i, 5000000, 0]);
  const r = pc.parseLAS(lasBuf(pts), 10);
  ok(r.step > 1 && r.count <= 10, "sotto il cap"); eq(r.total, 100, "totale originale");
});
test("parseLAS 1.4: conteggio legacy=0 → usa il conteggio a 64 bit (offset 247)", () => {
  const r = pc.parseLAS(lasBuf([[500000, 5000000, 1], [500001, 5000001, 2], [500002, 5000002, 3]], { ver: [1, 4], legacyCount: 0 }));
  eq(r.count, 3, "legge i 3 punti dal conteggio a 64 bit");
  ok(Math.abs(r.pos[8] - 3) < 1e-6, "terzo punto (Z) ricostruito");
});
test("parseLAS: LAZ (bit 7 del formato) e firma errata lanciano", () => {
  let e1 = false, e2 = false;
  const laz = lasBuf([[500000, 5000000, 0]]); new DataView(laz).setUint8(104, 0 | 0x80);  // compresso
  try { pc.parseLAS(laz); } catch (e) { e1 = /LAZ/.test(e.message); }
  try { pc.parseLAS(new TextEncoder().encode("non un las........................................................................................................................................................................................................................................").buffer); } catch (e) { e2 = /LASF/.test(e.message); }
  ok(e1, "LAZ compresso lanciato con messaggio LAZ"); ok(e2, "firma errata lanciata");
});

console.log("\n— pointcloud: volumeCumulo (volume del ritaglio a griglia) —");
function boxCloud(w, d, h, step) {   // prisma pieno: superficie a quota h su base w×d + punti di base
  const pos = [];
  for (let x = 0; x <= w; x += step) for (let y = 0; y <= d; y += step) { pos.push(x, y, h); pos.push(x, y, 0); }
  return pos;
}
test("volumeCumulo: prisma 10×8×2 → ~160 m³ (entro il 12%, errore di bordo griglia)", () => {
  const r = pc.volumeCumulo(boxCloud(10, 8, 2, 0.25), 0.5);
  ok(Math.abs(r.volume - 160) / 160 < 0.12, `atteso ~160, ottenuto ${r.volume.toFixed(1)}`);
  ok(r.zBase === 0 && r.celle > 0, "base e celle");
});
/* ⛔ I FILE SCRITTI DA UN ALTRO PROGRAMMA (26/11). Fin qui `parseLAS` era
   provato con buffer costruiti qui dentro da `lasBuf`/`scriviLAS`: se chi
   scrive il file di prova e chi scrive il lettore sbagliano insieme, la prova
   resta verde. I campioni in `campioni/las-da-laspy/` li scrive `laspy` (la
   libreria di riferimento) e, i `.laz`, il compressore `lazrs`; `genera.py`
   lì accanto dice come rifarli, e la verità (`verita.json`) la scrive lui. */
const CAMPIONI_LAS = join(HERE, "campioni", "las-da-laspy");
const veritaLas = JSON.parse(readFileSync(join(CAMPIONI_LAS, "verita.json"), "utf8"));
const bufDi = (nome) => { const b = readFileSync(join(CAMPIONI_LAS, nome)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
test("parseLAS contro LAS scritti da laspy: tre versioni del formato, sette formati punto — punti e colori esatti", () => {
  const nomi = Object.keys(veritaLas);
  const sulDisco = readdirSync(CAMPIONI_LAS).filter((f) => f.endsWith(".las")).map((f) => f.slice(0, -4)).sort();
  eq(sulDisco, nomi.slice().sort(), "ogni campione ha la sua verità e viceversa: un file aggiunto senza verità non passa inosservato");
  ok(nomi.length >= 9, `i campioni ci sono tutti (${nomi.length}, almeno 9)`);
  eq([...new Set(nomi.map((n) => veritaLas[n].versione))].sort(), ["1.2", "1.3", "1.4"], "LAS 1.2, 1.3 e 1.4");
  eq([...new Set(nomi.map((n) => veritaLas[n].formato))].sort((a, b) => a - b), [0, 1, 2, 3, 6, 7, 8], "formati punto 0, 1, 2, 3 e — quelli del LAS 1.4 — 6, 7, 8");
  for (const n of nomi) {
    const v = veritaLas[n], r = pc.parseLAS(bufDi(n + ".las"), 1e9);
    eq(r.count, v.n, `${n}: tutti i ${v.n} punti`);
    v.idx.forEach((i, k) => {
      const q = [r.pos[3 * i], r.pos[3 * i + 1], r.pos[3 * i + 2]];
      ok(q.every((x, j) => Math.abs(x - v.xyz[k][j]) < 1e-6), `${n}: il punto ${i} è dove lo ha scritto laspy (${v.xyz[k].join(" ")}) — letto ${q.join(" ")}`);
      if (v.rgb) { ok(!!r.col, `${n}: ha il colore`);
        const c = [r.col[3 * i], r.col[3 * i + 1], r.col[3 * i + 2]];
        ok(c.every((x, j) => Math.abs(x - v.rgb[k][j] / 65535) < 1e-6), `${n}: il colore del punto ${i} è quello scritto (${v.rgb[k].join(" ")} su 65535)`); }
    });
    if (!v.rgb) ok(!r.col, `${n}: ⛔ un formato senza colore non ne guadagna uno inventato`);
  }
});
test("parseLAS contro LAZ veri (laspy + lazrs): riconosciuti come compressi, MAI letti come punti, e con un messaggio solo", () => {
  let visti = 0;
  for (const n of Object.keys(veritaLas)) {
    let esito = "letto"; try { pc.parseLAS(bufDi(n + ".laz"), 1e9); } catch (e) { esito = e.message; }
    eq(esito, pc.LAZ_NON_LETTO, `${n}.laz: ⛔ dichiarato compresso — non ${veritaLas[n].n} punti a caso`);
    visti++;
  }
  ok(visti >= 9, `guardati ${visti} LAZ veri: LAS 1.2, 1.3 e 1.4, formati 0-3 e 6-8`);
  ok(/LAS o PLY/.test(pc.LAZ_NON_LETTO) && /Salva con nome|Esporta/.test(pc.LAZ_NON_LETTO), "il messaggio dice che cosa fare: riesportare in LAS o PLY, e da dove");
  /* il gemello LAS di ogni LAZ si legge: lo stesso contenuto, non compresso, è la via che il messaggio indica */
  ok(Object.keys(veritaLas).every((n) => pc.parseLAS(bufDi(n + ".las"), 1e9).count === veritaLas[n].n), "e il gemello non compresso di ognuno si legge per intero");
});
/* ⛔ IL PLY SCRITTO DA UN ALTRO PROGRAMMA (27/11): stesso metodo del LAS qui
   sopra. I campioni in `campioni/ply-da-plyfile/` li scrive `plyfile`, la
   verità (`verita.json`) la scrive il generatore rileggendoli con plyfile.
   Sul lettore com'era: 7 file su 21 letti MALE, tutti in silenzio — punti
   presi dai byte di un altro elemento (coordinate come −1,7·10²⁹), colori a
   16 bit fino a 257 su una scala che va da 0 a 1, colori in virgola mobile
   quasi neri. */
const CAMPIONI_PLY = join(HERE, "campioni", "ply-da-plyfile");
const veritaPly = JSON.parse(readFileSync(join(CAMPIONI_PLY, "verita.json"), "utf8"));
const bufPly = (nome) => { const b = readFileSync(join(CAMPIONI_PLY, nome)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
test("parsePLY contro PLY scritti da plyfile: testo e binario nei due ordini, 32 e 64 bit, colori a 8 e 16 bit e in virgola mobile, altri elementi prima e dopo — punti e colori esatti", () => {
  const nomi = Object.keys(veritaPly);
  const sulDisco = readdirSync(CAMPIONI_PLY).filter((f) => f.endsWith(".ply")).map((f) => f.slice(0, -4)).sort();
  eq(sulDisco, nomi.slice().sort(), "ogni campione ha la sua verità e viceversa: un file aggiunto senza verità non passa inosservato");
  ok(nomi.length >= 21, `i campioni ci sono tutti (${nomi.length}, almeno 21)`);
  eq([...new Set(nomi.map((n) => veritaPly[n].formato))].sort(), ["ascii", "binary_big_endian", "binary_little_endian"], "testo, binario little endian e binario big endian");
  eq([...new Set(nomi.map((n) => String(veritaPly[n].colore)))].sort(), ["f4", "i4", "null", "u1", "u2"], "senza colore, e coi colori a 8 bit, a 16 bit, interi a 32 bit e in virgola mobile");
  let punti = 0;
  for (const n of nomi) {
    const v = veritaPly[n], r = pc.parsePLY(bufPly(n + ".ply"), 1e9);
    eq(r.count, v.n, `${n}: tutti i ${v.n} punti`);
    v.idx.forEach((i, k) => {
      const q = [r.pos[3 * i], r.pos[3 * i + 1], r.pos[3 * i + 2]];
      ok(q.every((x, j) => Math.abs(x - v.xyz[k][j]) <= 1e-9 * Math.max(1, Math.abs(v.xyz[k][j]))), `${n}: il punto ${i} è dove lo ha scritto plyfile (${v.xyz[k].join(" ")}) — letto ${q.join(" ")} (${v.nota})`);
      punti++;
      if (v.rgb) { ok(!!r.col, `${n}: ha il colore`);
        const c = [r.col[3 * i], r.col[3 * i + 1], r.col[3 * i + 2]];
        ok(c.every((x, j) => Math.abs(x - v.rgb[k][j] / v.tetto) < 1e-6), `${n}: il colore del punto ${i} è quello scritto (${v.rgb[k].join(" ")} su ${v.tetto}) — letto ${c.join(" ")} (${v.nota})`); }
    });
    if (v.rgb) ok(r.col.every((x) => x >= 0 && x <= 1), `${n}: ⛔ ogni colore sta fra 0 e 1 (${v.nota})`);
    else ok(!r.col, `${n}: ⛔ un file senza colore non ne guadagna uno inventato`);
  }
  ok(punti >= 3 * 20 + 1, `guardati ${punti} punti in ${nomi.length} file`);
  /* il caso peggiore di prima, detto per esteso: le coordinate non sono mai numeri impossibili */
  const prima = pc.parsePLY(bufPly("bin_le_altro_elemento_prima.ply"), 1e9);
  ok(prima.pos.every((x) => Number.isFinite(x) && Math.abs(x) < 1000), "bin_le_altro_elemento_prima: ⛔ nessuna coordinata fuori dalla nuvola (prima: −1,7·10²⁹, letta dai byte dell'elemento precedente)");
});
/* ⛔ L'XYZ, IL .pts E IL PLY SCRITTI DA OPEN3D (18/12): stesso metodo del LAS e del PLY qui sopra. I campioni in
   `campioni/xyz-da-open3d/` li scrive Open3D — la libreria aperta più usata per le nuvole — e la verità la scrive il
   generatore RILEGGENDOLI con Open3D. Si passa da `leggiNuvola`, cioè dalla stessa scelta del lettore per estensione
   che fa il visore. Sul lettore com'era: 2 file su 13 letti male, in silenzio — i due .xyzrgb, il cui colore (fra 0 e 1,
   senza intestazione) veniva scartato, e il visore scriveva «per quota — il file non ne ha». */
const CAMPIONI_O3D = join(HERE, "campioni", "xyz-da-open3d");
const veritaO3d = JSON.parse(readFileSync(join(CAMPIONI_O3D, "verita.json"), "utf8"));
const bufO3d = (nome) => { const b = readFileSync(join(CAMPIONI_O3D, nome)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
test("leggiNuvola contro file scritti da Open3D: .xyz, .xyzn, .xyzrgb, .pts e PLY in testo e binario — punti e colori esatti", () => {
  const nomi = Object.keys(veritaO3d);
  const sulDisco = readdirSync(CAMPIONI_O3D).filter((f) => !/\.(json|py)$/.test(f)).sort();
  eq(sulDisco, nomi.map((n) => veritaO3d[n].file).sort(), "ogni campione ha la sua verità e viceversa: un file aggiunto senza verità non passa inosservato");
  eq([...new Set(nomi.map((n) => veritaO3d[n].file.split(".").pop()))].sort(), ["ply", "pts", "xyz", "xyzn", "xyzrgb"], "i cinque formati che Open3D scrive e il visore apre");
  let punti = 0;
  for (const n of nomi) {
    const v = veritaO3d[n], r = lettore.leggiNuvola(v.file, bufO3d(v.file));
    eq(r.count, v.n, `${n}: tutti i ${v.n} punti`);
    eq(r.illeggibili || 0, 0, `${n}: nessuna riga scartata (il numero dei punti in cima al .pts non è una riga rovinata)`);
    v.idx.forEach((i, k) => {
      const q = [r.pos[3 * i], r.pos[3 * i + 1], r.pos[3 * i + 2]];
      ok(q.every((x, j) => Math.abs(x - v.xyz[k][j]) <= 1e-9 * Math.max(1, Math.abs(v.xyz[k][j]))), `${n}: il punto ${i} è dove lo ha scritto Open3D (${v.xyz[k].join(" ")}) — letto ${q.join(" ")} (${v.nota})`);
      punti++;
      if (v.rgb && r.col) { const c = [r.col[3 * i], r.col[3 * i + 1], r.col[3 * i + 2]];
        ok(c.every((x, j) => Math.abs(x - v.rgb[k][j]) < 1e-6), `${n}: il colore del punto ${i} è quello scritto (${v.rgb[k].join(" ")}) — letto ${c.join(" ")} (${v.nota})`); }
    });
    if (v.rgb) ok(!!r.col, `${n}: ⛔ il colore del file c'è (${v.nota})`);
    else ok(!r.col, `${n}: ⛔ un file senza colore non ne guadagna uno inventato — nemmeno dalle normali (${v.nota})`);
  }
  ok(punti >= 3 * 13, `guardati ${punti} punti in ${nomi.length} file`);
  /* e la regola resta stretta dove deve: un .xyzrgb scritto in 0…255 si legge come prima, un .xyz con tre colonne in
     0…1 resta per quota (potrebbero essere normali), un .xyzn non ha mai colore */
  const enc = (t) => new TextEncoder().encode(t).buffer;
  const c255 = lettore.leggiNuvola("a.xyzrgb", enc("1 2 3 255 0 128\n4 5 6 10 20 30\n"));
  ok(!!c255.col && Math.abs(c255.col[0] - 1) < 1e-9 && Math.abs(c255.col[2] - 128 / 255) < 1e-9, ".xyzrgb in 0…255: colore diviso per 255, come prima");
  eq(lettore.leggiNuvola("a.xyz", enc("1 2 3 0.5 0.2 0.1\n4 5 6 0.3 0.3 0.9\n")).col, null, "⛔ lo stesso testo in un .xyz resta senza colore: senza l'estensione tre numeri sotto l'uno possono essere normali");
  eq(lettore.leggiNuvola("a.xyzn", enc("1 2 3 0 0 1\n4 5 6 0 0.5 1\n")).col, null, "⛔ un .xyzn porta normali: mai colore, nemmeno con un valore pari a 1");
  eq(lettore.leggiNuvola("a.xyzn", enc("1 2 3 10 200 30\n")).col, null, "⛔ nemmeno se le tre colonne sembrano un colore 0…255");
});
test("parsePLY conta le facce che l'intestazione dichiara: un PLY con le facce è una superficie, e il visore lo dice (18/12)", () => {
  const conFacce = Object.keys(veritaPly).filter((n) => /facce/.test(n));
  ok(conFacce.length >= 3, `premessa: fra i campioni di plyfile ci sono PLY con le facce (${conFacce.join(", ")})`);
  for (const n of conFacce) {
    const testa = new TextDecoder("latin1").decode(new Uint8Array(bufPly(n + ".ply")).subarray(0, 2000));
    const dich = +((testa.match(/element face (\d+)/) || [])[1]);
    ok(dich > 0 && pc.parsePLY(bufPly(n + ".ply"), 1e9).facce === dich, `${n}: ${dich} facce dichiarate, ${dich} contate`);
  }
  eq(pc.parsePLY(bufPly("bin_le_xyz.ply"), 1e9).facce, 0, "⛔ un PLY senza facce ne conta zero: resta una nuvola");
  const pag = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/p\.facce>0 \? 'vertici di una superficie: il file ha '\+gnum\(p\.facce,0\)/.test(pag), "e il riquadro del visore scrive «vertici di una superficie: il file ha N facce, che qui non si disegnano»");
});
test("parsePLY: un file più corto di quanto dichiara e un tipo sconosciuto sono ERRORI col loro nome, non punti a caso né punti in meno", () => {
  const errore = (buf) => { try { const r = pc.parsePLY(buf, 1e9); return "letto: " + r.count + " punti"; } catch (e) { return e.message; } };
  /* tagliati QUI, da campioni scritti da plyfile: un terzo dei byte dei vertici in meno */
  const intero = bufPly("bin_le_xyz_rgb.ply");
  eq(errore(intero.slice(0, intero.byteLength - 15 * 30)), "PLY troncato: l'intestazione dichiara 90 punti, nel file ce ne sono 60 — il file si è interrotto (un download o una copia a metà): rifallo", "binario troncato: lo dice, e dice quanti punti interi ci sono davvero");
  const conPrima = bufPly("bin_le_facce_prima.ply");
  ok(/^PLY troncato: l'intestazione dichiara 90 punti, nel file ce ne sono \d+ — il file si è interrotto/.test(errore(conPrima.slice(0, conPrima.byteLength - 100))), "troncato anche quando i vertici vengono dopo un altro elemento: " + errore(conPrima.slice(0, conPrima.byteLength - 100)));
  const fineIntestazione = new TextDecoder("latin1").decode(new Uint8Array(conPrima).subarray(0, 400)).indexOf("end_header\n") + 11;
  ok(fineIntestazione > 11, "premessa: l'intestazione del campione finisce dove ce la si aspetta");
  eq(errore(conPrima.slice(0, fineIntestazione + 10)), "PLY troncato: l'intestazione dichiara 90 punti, nel file non ce n'è nessuno — il file si è interrotto (un download o una copia a metà): rifallo", "e quando il taglio cade DENTRO l'elemento che precede i vertici: zero punti, detto");
  const testo = new TextDecoder().decode(new Uint8Array(bufPly("testo_xyz_rgb.ply"))).split("\n");
  const meno = new TextEncoder().encode(testo.slice(0, testo.length - 21).join("\n") + "\n").buffer;
  eq(errore(meno), "PLY troncato: l'intestazione dichiara 90 punti, nel file ce ne sono 70 — il file si è interrotto (un download o una copia a metà): rifallo", "⛔ testo troncato: prima tornavano 70 punti senza dirlo — una nuvola a metà dà un volume a metà");
  /* 17/12 — e i singolari: un'intestazione da UN punto e un file con UN punto solo («1 punti» usciva da 1.600 file rovinati) */
  const H1 = "ply\nformat ascii 1.0\nelement vertex 1\nproperty float x\nproperty float y\nproperty float z\nend_header\n";
  eq(errore(new TextEncoder().encode(H1).buffer), "PLY troncato: l'intestazione dichiara 1 punto, nel file non ce n'è nessuno" + " — il file si è interrotto (un download o una copia a metà): rifallo", "un punto dichiarato, nessuno nel file: al singolare");
  eq(errore(new TextEncoder().encode(H1.replace("vertex 1", "vertex 1200") + "1 2 3\n").buffer), "PLY troncato: l'intestazione dichiara 1.200 punti, nel file ce n'è 1" + " — il file si è interrotto (un download o una copia a metà): rifallo", "milleduecento dichiarati e uno nel file: cifre raggruppate, «ce n'è 1»");
  /* un tipo che il lettore non conosce valeva ZERO byte: tutto ciò che seguiva si leggeva spostato */
  const ignoto = new TextEncoder().encode("ply\nformat binary_little_endian 1.0\nelement vertex 1\nproperty float x\nproperty float y\nproperty float z\nproperty float128 qualita\nend_header\n" + "\0".repeat(28)).buffer;
  eq(errore(ignoto), "nel file PLY c’è un tipo di dato che il visore non conosce («float128»): riesportalo dal programma del rilievo come PLY standard, oppure in LAS o XYZ.", "un tipo sconosciuto è un errore col suo nome, e col rimedio");
  /* e gli interi campioni si leggono: gli errori non scattano sui file sani */
  eq([errore(intero), errore(conPrima)], ["letto: 90 punti", "letto: 90 punti"], "⛔ i due campioni interi si leggono: la guardia non è un interruttore");
});
test("volumeCumulo: invariante per traslazione (coordinate centrate o UTM)", () => {
  const a = pc.volumeCumulo(boxCloud(10, 8, 2, 0.25), 0.5).volume;
  const posT = boxCloud(10, 8, 2, 0.25).map((v, i) => v + [512000, 5043000, 100][i % 3]);
  const b = pc.volumeCumulo(posT, 0.5).volume;
  ok(Math.abs(a - b) < 1e-6, `traslato deve dare lo stesso volume (${a.toFixed(2)} vs ${b.toFixed(2)})`);
});
test("volumeCumulo: superficie inclinata (cuneo) ≈ metà del prisma", () => {
  const pos = [];
  for (let x = 0; x <= 10; x += 0.25) for (let y = 0; y <= 8; y += 0.25) { pos.push(x, y, 2 * x / 10); pos.push(x, y, 0); }
  const r = pc.volumeCumulo(pos, 0.5);
  ok(Math.abs(r.volume - 80) / 80 < 0.15, `atteso ~80 (cuneo), ottenuto ${r.volume.toFixed(1)}`);
});
test("volumeCumulo: robusto a un punto spurio sotto il piano (rumore drone)", () => {
  // stessa scena del prisma + UN punto a z=-50: con base=minimo il volume
  // esploderebbe (+50·area); con base al 2° percentile resta ~160.
  const pos = boxCloud(10, 8, 2, 0.25); pos.push(5, 4, -50);
  const r = pc.volumeCumulo(pos, 0.5);
  ok(Math.abs(r.volume - 160) / 160 < 0.12, `outlier non assorbito: ${r.volume.toFixed(1)} (atteso ~160)`);
  ok(Math.abs(r.zBase - 0) < 0.5, `base deve restare ~0, è ${r.zBase}`);
});
test("volumeCumulo: pochi punti o cella non valida → errore chiaro", () => {
  let e1 = false, e2 = false;
  try { pc.volumeCumulo([1, 2, 3, 4, 5, 6]); } catch (e) { e1 = /almeno 30 punti/.test(e.message); }   // 17/12: la frase è quella per chi usa l'app
  try { pc.volumeCumulo(boxCloud(4, 4, 1, 0.5), 0); } catch (e) { e2 = /cella/.test(e.message); }
  ok(e1, "pochi punti lancia"); ok(e2, "cella 0 lancia");
});

console.log("\n— pointcloud: preShiftOBJ (precisione UTM) —");
test("preShiftOBJ: primo vertice come origine, coordinate piccole, offset restituito", () => {
  const r = pc.preShiftOBJ("v 512345 5043210 100\nv 512346 5043211 101\n");
  eq(r.off, { x: 512345, y: 5043210, z: 100 }, "offset = primo vertice");
  const lines = r.shifted.split("\n");
  eq(lines[0], "v 0 0 0", "primo vertice azzerato");
  eq(lines[1], "v 1 1 1", "secondo vertice relativo");
});
test("preShiftOBJ: righe non-vertice (vn/vt/f) intatte", () => {
  /* ⏱️ 17/12 — la prova aveva UN vertice e la faccia «f 1 2 3»: una faccia che chiama due vertici che il file non ha, che
     il lettore di three apriva come NaN. Ora quella faccia esce (`facceSenzaVertice`), quindi i vertici sono tre. */
  const r = pc.preShiftOBJ("v 1000 2000 3000\nv 1001 2000 3000\nv 1000 2001 3000\nvn 0 0 1\nvt 0.5 0.5\nf 1 2 3\n");
  const lines = r.shifted.split("\n");
  eq(lines[3], "vn 0 0 1", "normale intatta"); eq(lines[4], "vt 0.5 0.5", "texcoord intatta"); eq(lines[5], "f 1 2 3", "faccia intatta");
});
test("preShiftOBJ: senza vertici → offset zero, e la faccia che non ha vertici esce", () => {
  const r = pc.preShiftOBJ("# vuoto\nf 1 2 3\n");
  eq([r.off, r.shifted, r.facceSenzaVertice], [{ x: 0, y: 0, z: 0 }, "# vuoto\n", 1], "offset zero, il commento resta, la faccia no");
  eq(pc.preShiftOBJ("# solo un commento\n").shifted, "# solo un commento\n", "e un file senza vertici né facce esce com'era");
});

// ── IL LATO CELLA È UN PARAMETRO, NON UN DETTAGLIO ───────────────────
// Misurato il 03/08 (docs/RICERCA_TRACCIABILITA_VOLUME_202608.md): il volume
// dipende dal lato della cella, e nel visore quel lato **lo sceglie il
// software** — `(x1-x0)/60` limitato fra 0,25 e 2 — senza comparire da nessuna
// parte. Su un cono di volume noto, da 0,25 m a 2 m il numero sale del 22%.
//
// Il verso NON è casuale ed è la ragione per cui questa prova esiste: ogni
// cella prende la quota MASSIMA dei punti che le cadono dentro, quindi una
// cella più grossa tira la superficie verso l'alto. È una proprietà del
// codice, non dei dati, e se qualcuno la cambiasse (media invece di massimo,
// per dire) i volumi registrati fin qui smetterebbero di essere confrontabili
// con quelli nuovi — in silenzio. Qui si blinda il verso, non i decimali.
console.log("\n— pointcloud: il lato cella sposta il volume, e sempre nello stesso verso —");
function conoCloud(raggio, altezza, passo, quotaBase) {
  const pos = [];
  for (let x = -raggio; x <= raggio; x += passo)
    for (let y = -raggio; y <= raggio; y += passo) {
      const r = Math.hypot(x, y);
      if (r > raggio) continue;
      pos.push(x, y, quotaBase + altezza * (1 - r / raggio));
    }
  return pos;
}
test("volumeCumulo: celle più grosse → volume più alto, monotòno", () => {
  const pos = conoCloud(15, 6, 0.1, 100);
  const vol = [0.25, 0.5, 1, 2].map((c) => pc.volumeCumulo(pos, c).volume);
  for (let i = 1; i < vol.length; i++)
    ok(vol[i] > vol[i - 1],
      `cella più grossa deve dare volume maggiore (la cella prende la quota MASSIMA): ${vol[i - 1].toFixed(1)} → ${vol[i].toFixed(1)}`);
  // e lo scarto è grande abbastanza da meritare di essere registrato: se un
  // giorno diventasse trascurabile, la scheda che chiede di salvare la cella
  // andrebbe riscritta, non lasciata a dire una cosa non più vera
  ok(vol[3] / vol[0] > 1.15,
    `da 0,25 m a 2 m il volume deve cambiare di più del 15%, cambia del ${((vol[3] / vol[0] - 1) * 100).toFixed(1)}%`);
});
test("volumeCumulo: la cella fine si avvicina al volume vero del cono", () => {
  const teorico = Math.PI * 15 * 15 * 6 / 3;
  const v = pc.volumeCumulo(conoCloud(15, 6, 0.1, 100), 0.25).volume;
  ok(Math.abs(v / teorico - 1) < 0.05,
    `con cella 0,25 m lo scarto dal cono esatto deve stare sotto il 5%, è ${((v / teorico - 1) * 100).toFixed(1)}%`);
});
test("volumeCumulo: 1 m di quota di base = area coperta in m³ (è una moltiplicazione)", () => {
  // La quota di base non è una sfumatura: il volume è Σ (quota − zBase) × cella²,
  // quindi spostare la base di 1 m sposta il volume di ESATTAMENTE l'area
  // coperta. È il motivo per cui `zBase` va conservata insieme al volume.
  const base = conoCloud(15, 6, 0.1, 100);
  const alzato = base.slice();
  for (let i = 2; i < alzato.length; i += 3) alzato[i] += 1;   // tutto il cono 1 m più su
  const a = pc.volumeCumulo(base, 0.5), b = pc.volumeCumulo(alzato, 0.5);
  ok(Math.abs((b.zBase - a.zBase) - 1) < 1e-6, `la base deve salire di 1 m, sale di ${(b.zBase - a.zBase).toFixed(4)}`);
  ok(Math.abs(b.volume - a.volume) < 1e-6,
    `alzando TUTTO di 1 m il volume non cambia (base e superficie salgono insieme): ${a.volume.toFixed(2)} → ${b.volume.toFixed(2)}`);
  // e la sensibilità vera: la stessa nuvola con la base tenuta ferma
  const finto = a.volume + a.areaCelle * 1;
  ok(finto > a.volume, "1 m di base sbagliata vale areaCelle m³ — qui è il conto che il verbale deve poter rifare");
});

// ── IL FRONTE DI CAVA DI CUI SI CONOSCE IL VOLUME VERO (02/08) ──
// Fino a oggi le prove del volume giravano su prismi e coni costruiti a mano:
// dicevano che il conto non esplode, non che desse il numero giusto su
// qualcosa che somigli a un rilievo. Il soggetto sta in `nuvola-di-prova.mjs`
// con la ragione per esteso; qui si misura lo SCARTO dal vero.
console.log("\n— pointcloud: il volume contro una verità calcolata —");

test("il fronte pulito: lo scarto dal volume vero sta sotto il 4%", () => {
  const c = fronteDiCava({ n: 60000 });
  const r = pc.parseLAS(scriviLAS(c));
  eq(r.total, c.punti, "il lettore deve rileggere tutti i punti scritti");
  for (const [cella, limite] of [[0.5, 2], [1, 3], [2, 5]]) {
    const v = pc.volumeCumulo(r.pos, cella);
    const scarto = Math.abs((v.volume - c.vero) / c.vero) * 100;
    ok(scarto < limite, `cella ${cella} m: scarto ${scarto.toFixed(2)}% (limite ${limite}%), ${v.volume.toFixed(0)} contro ${c.vero.toFixed(0)} m³`);
  }
});

test("⛔ i punti volanti non gonfiano più il volume del 30%", () => {
  /* Il difetto, misurato il 02/08: 40 punti su 120.000 — lo 0,03% — valevano
     +29,85% del volume con cella 2 m, perché ognuno si prende una cella
     intera per tutta la sua altezza. Ogni volo con drone ne produce.
     Il limite qui NON è stretto per pignoleria: è il numero che consuma la
     concessione di una cava. */
  for (const [cella, limite] of [[0.5, 2], [1, 4], [2, 7]]) {
    const c = fronteDiCava({ n: 60000, isolati: 40 });
    const v = pc.volumeCumulo(c && pc.parseLAS(scriviLAS(c)).pos, cella);
    const scarto = ((v.volume - c.vero) / c.vero) * 100;
    ok(scarto < limite, `cella ${cella} m con 40 punti volanti: ${scarto.toFixed(2)}% (limite ${limite}%)`);
    ok(v.cimeScartate > 0, `cella ${cella} m: nessuna cima scartata, la difesa non ha lavorato`);
  }
});

test("⛔ ...e senza punti volanti il risultato è IDENTICO a prima, cifra per cifra", () => {
  /* La difesa che «migliora» anche dove non c'era niente da migliorare è una
     difesa che sta cambiando i numeri di tutti. Su una nuvola pulita non
     deve toccare nemmeno una cella. */
  const c = fronteDiCava({ n: 60000 });
  const r = pc.parseLAS(scriviLAS(c));
  for (const cella of [0.5, 1, 2]) {
    const v = pc.volumeCumulo(r.pos, cella);
    eq(v.cimeScartate, 0, `cella ${cella} m: celle abbassate su una nuvola pulita`);
  }
});

test("⛔ una guglia di roccia VERA non viene tagliata", () => {
  /* Il contrario del difetto: alta e stretta come un punto volante, ma è
     roccia — e infatti ha centinaia di punti attorno alla sua cima. È il caso
     che distingue «sostenuto» da «solo lassù». */
  const c = fronteDiCava({ n: 60000 });
  const senza = pc.volumeCumulo(pc.parseLAS(scriviLAS(c)).pos, 0.5).volume;
  let messi = 0;
  for (let i = 0; i < 3000; i++) {
    const a = ((i * 2654435761) % 100000) / 100000, b = ((i * 40503) % 100000) / 100000;
    const x = 50 + (a - 0.5) * 3, y = 20 + (b - 0.5) * 3;
    const d = Math.hypot(x - 50, y - 20);
    if (d > 1.5) continue;
    c.xs.push(x); c.ys.push(y); c.zs.push(c.H + 10 * (1 - d / 1.5)); messi++;
  }
  ok(messi > 500, `la guglia deve avere punti veri: ne ha ${messi}`);
  const con = pc.volumeCumulo(pc.parseLAS(scriviLAS(c)).pos, 0.5).volume;
  ok(con > senza, `la guglia deve AGGIUNGERE volume: ${senza.toFixed(1)} → ${con.toFixed(1)}`);
});

test("⛔ l'area che nessuno ha visto si dichiara", () => {
  /* Il principio del fondatore applicato al volume: un'occlusione toglie
     celle dal conto — giusto, non si inventa terreno che il drone non ha
     ripreso — ma il numero esce più basso e finora nessuno lo diceva. */
  const pieno = fronteDiCava({ n: 60000 });
  const bucato = fronteDiCava({ n: 60000, buchi: [[45, 20, 5]] });
  const a = pc.volumeCumulo(pc.parseLAS(scriviLAS(pieno)).pos, 1);
  const b = pc.volumeCumulo(pc.parseLAS(scriviLAS(bucato)).pos, 1);
  ok(b.celleVuote > a.celleVuote + 50, `il buco deve farsi contare: ${a.celleVuote} → ${b.celleVuote} celle vuote`);
  ok(b.volume < a.volume, `e il volume scende davvero: ${a.volume.toFixed(0)} → ${b.volume.toFixed(0)} m³`);
  ok(a.celleVuote + a.celle === a.celleTotali, "vuote + piene devono fare il totale");
});

test("⛔ perché il pre-shift esiste: 25 cm persi in float32 sulla nord UTM", () => {
  /* Il 3D del browser disegna in `float32`, e la coordinata nord di una cava
     italiana vale ~4.850.000 m: lassù due numeri consecutivi rappresentabili
     distano MEZZO METRO, quindi arrotondando si perdono fino a 25 cm.
     Misurato qui, e non era la cifra che mi aspettavo: la stima a occhio era
     «un paio di centimetri» — quella è la perdita sull'EST (~636.000), che è
     dieci volte più piccola. Su un fronte di cava 25 cm è la differenza fra
     una scarpata e un'altra.
     Il rimedio c'è già ed è quello che il visore fa (togliere il baricentro,
     come `preShiftOBJ` per le mesh): questa prova misura tutt'e due i versi,
     così se un giorno qualcuno disegnasse le coordinate crude si vedrebbe. */
  const c = fronteDiCava({ n: 5000 });
  const r = pc.parseLAS(scriviLAS(c));
  const perdita = (v) => Math.abs(v - Math.fround(v));
  let crudoEst = 0, crudoNord = 0;
  for (let i = 0; i < r.pos.length; i += 3) {
    crudoEst = Math.max(crudoEst, perdita(r.pos[i]));
    crudoNord = Math.max(crudoNord, perdita(r.pos[i + 1]));
  }
  ok(crudoNord > 0.1, `la nord cruda deve perdere più di 10 cm: perde ${crudoNord.toFixed(4)} m`);
  ok(crudoEst < 0.05, `l'est perde molto meno: ${crudoEst.toFixed(4)} m`);
  // e adesso il rimedio: si toglie il baricentro, com'è già scritto nel visore
  let sx = 0, sy = 0;
  const n = r.pos.length / 3;
  for (let i = 0; i < r.pos.length; i += 3) { sx += r.pos[i]; sy += r.pos[i + 1]; }
  sx /= n; sy /= n;
  let dopo = 0;
  for (let i = 0; i < r.pos.length; i += 3) {
    dopo = Math.max(dopo, perdita(r.pos[i] - sx), perdita(r.pos[i + 1] - sy));
  }
  ok(dopo < 0.001, `col baricentro tolto la perdita scende sotto il millimetro: ${(dopo * 1000).toFixed(3)} mm`);
});

test("gltfNonLeggibile: Draco, meshopt e .bin a parte riconosciuti dal CONTENUTO; i glTF sani passano (11/12)", () => {
  const BIN = new Uint8Array(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]).buffer);
  const glb = (json) => {
    let js = new TextEncoder().encode(JSON.stringify(json)); const pad = (4 - js.length % 4) % 4;
    const j = new Uint8Array(js.length + pad).fill(32); j.set(js);
    const t = new Uint8Array(12 + 8 + j.length + 8 + BIN.length); const dv = new DataView(t.buffer);
    dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, t.length, true);
    dv.setUint32(12, j.length, true); dv.setUint32(16, 0x4E4F534A, true); t.set(j, 20);
    dv.setUint32(20 + j.length, BIN.length, true); dv.setUint32(24 + j.length, 0x004E4942, true); t.set(BIN, 28 + j.length);
    return t.buffer;
  };
  const testo = (json) => new TextEncoder().encode(JSON.stringify(json)).buffer;
  const base = (x = {}) => ({ asset: { version: "2.0" }, meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    bufferViews: [{ buffer: 0, byteLength: 36 }], buffers: [{ byteLength: 36 }], ...x });
  eq(pc.gltfNonLeggibile(glb(base())), null, "GLB sano: nessun motivo");
  eq(pc.gltfNonLeggibile(testo({ ...base(), buffers: [{ byteLength: 36, uri: "data:application/octet-stream;base64,AAAA" }] })), null, ".gltf coi dati incorporati: nessun motivo");
  eq(pc.gltfNonLeggibile(glb(base({ extensionsRequired: ["KHR_texture_basisu"] }))), null, "un'estensione delle texture non ferma la geometria");
  eq(pc.gltfNonLeggibile(glb(base({ extensionsRequired: ["KHR_draco_mesh_compression"] }))), pc.GLTF_DRACO, "Draco fra le richieste");
  eq(pc.gltfNonLeggibile(glb(base({ extensionsUsed: ["KHR_draco_mesh_compression"] }))), pc.GLTF_DRACO, "Draco solo fra le usate: three.js lo pretende lo stesso");
  eq(pc.gltfNonLeggibile(glb(base({ extensionsRequired: ["EXT_meshopt_compression"] }))), pc.GLTF_MESHOPT, "meshopt");
  eq(pc.gltfNonLeggibile(testo({ ...base(), buffers: [{ byteLength: 36, uri: "scena.bin" }] })), pc.GLTF_FILE_A_PARTE, ".gltf con un .bin a parte");
  /* ⛔ il Draco si legge anche da un .gltf di testo, non solo dal GLB */
  eq(pc.gltfNonLeggibile(testo(base({ extensionsRequired: ["KHR_draco_mesh_compression"] }))), pc.GLTF_DRACO, "Draco in un .gltf di testo");
  /* ciò che non si capisce resta al lettore, che dirà la sua: niente motivi inventati */
  eq(pc.gltfNonLeggibile(new ArrayBuffer(0)), null, "file vuoto: nessun motivo inventato");
  eq(pc.gltfNonLeggibile(new TextEncoder().encode("non è json").buffer), null, "testo qualunque: nessun motivo inventato");
  const tronco = new Uint8Array(glb(base({ extensionsRequired: ["KHR_draco_mesh_compression"] }))).slice(0, 30).buffer;
  eq(pc.gltfNonLeggibile(tronco), null, "GLB troncato dentro il JSON: nessun motivo inventato");
  for (const m of [pc.GLTF_DRACO, pc.GLTF_MESHOPT, pc.GLTF_FILE_A_PARTE])
    ok(/GLB|OBJ|PLY/.test(m) && !/THREE|Loader|Error/.test(m), `il messaggio dice come riesportare, senza il gergo della libreria: ${m.slice(0, 40)}…`);
});

test("parseXYZ: il CSV di Excel in italiano («12,5;34,2;5,1») non si spacca sulle virgole (11/12)", () => {
  eq(pc.parseXYZ("12,5;34,2;5,1\n13,5;35,2;6,1").pos, [12.5, 34.2, 5.1, 13.5, 35.2, 6.1], "⛔ punto e virgola fra le colonne, virgola nei decimali");
  eq(pc.parseXYZ("X;Y;Z\n12,5;34,2;5,1").pos, [12.5, 34.2, 5.1], "con l'intestazione di Excel, che si salta");
  const c = pc.parseXYZ("4500000,125;650000,5;312,25;200;150;100");
  eq([c.pos, c.col.map((v) => +v.toFixed(3))], [[4500000.125, 650000.5, 312.25], [0.784, 0.588, 0.392]], "georeferenziato col colore");
  eq(pc.parseXYZ("12.5;34.2;5.1").pos, [12.5, 34.2, 5.1], "punto e virgola col punto decimale: come prima");
  eq([pc.parseXYZ("12;34;56").pos, pc.parseXYZ("12,34,56").pos], [[12, 34, 56], [12, 34, 56]], "interi: come prima, coi due separatori");
  eq(pc.parseXYZ("12,5;;5,1;7\n1;2;3").pos, [1, 2, 3], "⛔ una cella vuota (la y mancante) scarta la riga invece di far scorrere le colonne: non diventa x=12,5 y=5,1 z=7");
});

test("parseXYZ: le normali non sono un colore, e l'intestazione dice dove stanno le colonne (11/12)", () => {
  const c3 = (r) => (r.col ? r.col.slice(0, 3).map((v) => +v.toFixed(3)) : null);
  /* il file di CloudCompare con le impostazioni di partenza: spazio, nessuna intestazione, normali in coda */
  eq(pc.parseXYZ("1 2 3 0.1 -0.2 0.97\n2 3 4 0 0.1 0.99").col, null, "⛔ x y z nx ny nz senza intestazione: niente colore (vince la scala per quota)");
  eq(pc.parseXYZ("1 2 3 0.1 0.2 0.97\n2 3 4 0 0.1 0.99").col, null, "⛔ anche con le normali tutte positive: tre numeri sotto l'uno non sono un colore sicuro");
  eq(pc.parseXYZ("1 2 3 -1200 200 150\n2 3 4 300 10 20").col, null, "⛔ un'intensità negativa o oltre 255 nelle colonne del colore: niente colore");
  eq(c3(pc.parseXYZ("1 2 3 200 150 100\n2 3 4 10 20 30")), [0.784, 0.588, 0.392], "un colore 0…255 senza intestazione: come prima");
  /* con l'intestazione: si legge da lei */
  const h = pc.parseXYZ("//X Y Z R G B Nx Ny Nz\n1 2 3 200 100 50 0 0 1");
  eq([h.pos, c3(h)], [[1, 2, 3], [0.784, 0.392, 0.196]], "//X Y Z R G B Nx Ny Nz: colore dalle colonne R G B");
  eq(pc.parseXYZ("//X,Y,Z,Nx,Ny,Nz\n1,2,3,0.1,0.2,0.97").col, null, "intestazione senza colore: niente colore");
  eq(c3(pc.parseXYZ("//X,Y,Z,Rf,Gf,Bf\n1,2,3,0.5,0.25,1")), [0.5, 0.25, 1], "Rf Gf Bf: colore già in 0…1, non diviso per 255");
  eq(pc.parseXYZ("//Nx Ny Nz X Y Z\n0 0 1 5 6 7").pos, [5, 6, 7], "⛔ le coordinate si prendono per nome, non per posizione");
  eq(c3(pc.parseXYZ("x;y;z;red;green;blue\n1;2;3;255;0;0")), [1, 0, 0], "nomi in minuscolo e per esteso, col punto e virgola");
  eq(c3(pc.parseXYZ("//X Y Z Intensity R G B\n1 2 3 10 0 255 0")), [0, 1, 0], "⛔ il colore per nome anche quando un campo scalare gli sta davanti");
  eq(pc.parseXYZ("Est Nord Quota\n1 2 3").pos, [1, 2, 3], "un'intestazione senza X Y Z si salta come prima");
});

test("parseXYZ: il .pts di Leica ha l'intensità prima del colore (11/12)", () => {
  const c3 = (r) => (r.col ? r.col.slice(0, 3).map((v) => +v.toFixed(3)) : null);
  const PTS = "3\n1 2 3 -512 200 100 50\n2 3 4 1500 10 20 30\n3 4 5 0 255 255 255";
  const a = pc.parseXYZ(PTS, undefined, { pts: true });
  eq([a.count, a.pos.slice(0, 3), c3(a)], [3, [1, 2, 3], [0.784, 0.392, 0.196]], "⛔ x y z intensità r g b: il colore dalle colonne 5-7, la riga del conteggio saltata");
  const b = pc.parseXYZ("2\n1 2 3 100 200 100 50\n2 3 4 90 10 20 30", undefined, { pts: true });
  eq(c3(b), [0.784, 0.392, 0.196], "⛔ anche quando l'intensità sta fra 0 e 255 e sembrerebbe un rosso");
  eq(pc.parseXYZ("2\n1 2 3 -512\n2 3 4 100", undefined, { pts: true }).col, null, "x y z intensità: niente colore");
  eq(c3(pc.parseXYZ("1 2 3 200 100 50 7\n2 3 4 10 20 30 8")), [0.784, 0.392, 0.196], "fuori dal .pts sette campi sono x y z r g b e un campo scalare (CloudCompare)");
});

test("testoRitaglio: il file del ritaglio dice che cosa contiene (11/12)", () => {
  const pos = [0, 0, 0, 1, 1, 1, 5, 5, 5], col = [1, 0.5, 0, 0, 0, 1, 1, 1, 1];
  const a = pc.testoRitaglio(pos, col, { offset: { x: 100, y: 200, z: 300 }, dentro: (x) => x < 2, step: 4, total: 12 });
  eq(a.testo, "X Y Z Red Green Blue\n100.000 200.000 300.000 255 128 0\n101.000 201.000 301.000 0 0 255\n", "coordinate reali coi tre decimali, colore del file in 0…255, solo i punti dentro — sotto la riga dei nomi, che PDAL pretende");
  ok(/Nel file ci sono i 2 punti mostrati: 1 ogni 4 di quelli del rilievo \(12 in tutto\)/.test(a.nota), "⛔ la nota dice che è un campione, e quanto: " + a.nota);
  eq(pc.testoRitaglio(pos, null, { step: 1 }).nota, "", "il rilievo intero non ha bisogno di nota");
  eq(pc.testoRitaglio([1, 2, 3], null).testo, "X Y Z\n1.000 2.000 3.000\n", "senza colore del file: solo x y z (la scala per quota non è un dato)");
  const m = pc.testoRitaglio([0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1], null, { superficie: true });
  eq([m.n, m.testo], [2, "X Y Z\n0.000 0.000 0.000\n1.000 1.000 1.000\n"], "⛔ i vertici di una superficie una volta sola");
  ok(/i triangoli non ci sono/.test(m.nota), "e la nota dice che sono vertici");
  eq(pc.testoRitaglio([5, 5, 5], null, { dentro: () => false }), { testo: "", n: 0, nota: "" }, "ritaglio vuoto: niente testo, niente nota");
  ok(/^Nel file c’è il punto mostrato: 1 ogni 3/.test(pc.testoRitaglio([0, 0, 0], null, { step: 3, total: 3 }).nota), "un punto solo: al singolare");
  ok(/^Nel file c’è il vertice della superficie/.test(pc.testoRitaglio([0, 0, 0], null, { superficie: true }).nota), "un vertice solo: al singolare");
});

/* ⛔ IL RITAGLIO .xyz CHE IL VISORE SCRIVE, LETTO DA PROGRAMMI DI ALTRI (18/12). L'altra metà dei campioni di Open3D qui
   sopra: lo SCRITTORE provato facendo leggere i suoi file a Open3D e a CloudCompare (`campioni/xyz-nostro/`: `casi.mjs`
   gli ingressi, `scrivi.mjs` i file, `leggi.py` la lettura degli altri in `letto-da-altri.json`). Due cose pretese:
   che i file committati siano byte per byte quelli che Genesi scrive ADESSO (se no la lettura parla di un file che non
   esiste più: si rifà con i due script), e che ciò che gli altri hanno letto sia ciò che gli ingressi dicono — l'atteso
   ricavato qui, con un conto suo. La riga dei nomi in cima è nata da qui: il lettore di testo di PDAL la pretende. */
const { CASI: CASI_XYZ } = await import("./campioni/xyz-nostro/casi.mjs");
const DIR_XYZ = join(HERE, "campioni", "xyz-nostro");
const lettoXyz = JSON.parse(readFileSync(join(DIR_XYZ, "letto-da-altri.json"), "utf8"));
test("il ritaglio .xyz di Genesi letto da Open3D e da CloudCompare: tutti i punti, alle coordinate vere, col colore quando c'è", () => {
  eq(Object.keys(lettoXyz).sort(), Object.keys(CASI_XYZ).sort(), "ogni caso è stato letto dagli altri, e nient'altro");
  for (const [nome, c] of Object.entries(CASI_XYZ)) {
    const fatto = pc.testoRitaglio(c.pos, c.col, c.opz).testo;
    eq(readFileSync(join(DIR_XYZ, nome + ".xyz"), "utf8"), fatto, `${nome}: il file committato è quello che Genesi scrive adesso (se no: scrivi.mjs e leggi.py)`);
    /* l'atteso, dagli ingressi: coordinate + spostamento a tre decimali, colore ×255 arrotondato, un vertice una volta sola */
    const off = (c.opz && c.opz.offset) || { x: 0, y: 0, z: 0 }, visti = new Set(), xyz = [], rgb = [];
    for (let i = 0; i < c.pos.length; i += 3) {
      const p = [c.pos[i] + off.x, c.pos[i + 1] + off.y, c.pos[i + 2] + off.z].map((v) => Math.round(v * 1000) / 1000);
      const k = p.join(" "); if (c.opz && c.opz.superficie) { if (visti.has(k)) continue; visti.add(k); }
      xyz.push(p); if (c.col) rgb.push([0, 1, 2].map((j) => Math.round(c.col[i + j] * 255)));
    }
    const vicini = (A, B, tol) => A.length === B.length && A.every((a, i) => a.every((v, j) => Math.abs(v - B[i][j]) <= tol));
    const L = lettoXyz[nome];
    ok(vicini(L.open3d.xyz, xyz, 1e-6), `${nome}: Open3D legge i ${xyz.length} punti alle coordinate scritte — letti ${L.open3d.xyz.length}`);
    ok(vicini(L.cloudcompare.xyz, xyz, 1e-4), `${nome}: CloudCompare legge i ${xyz.length} punti alle coordinate scritte — letti ${L.cloudcompare.xyz.length}`);
    if (c.col) ok(L.cloudcompare.rgb && vicini(L.cloudcompare.rgb, rgb, 0), `${nome}: e CloudCompare ne legge il colore, uguale`);
    else eq(L.cloudcompare.colonne, ["X", "Y", "Z"], `${nome}: e senza colore CloudCompare vede tre colonne, non un colore inventato`);
    /* e il lettore di Genesi lo riapre come lo ha scritto */
    const r = pc.parseXYZ(fatto);
    ok(r.count === xyz.length && (r.illeggibili || 0) === 0 && !!r.col === !!c.col, `${nome}: e Genesi lo riapre — ${r.count} punti, nessuna riga scartata, colore ${r.col ? "sì" : "no"}`);
  }
  ok(/^X Y Z Red Green Blue\n/.test(pc.testoRitaglio([1, 2, 3], [1, 0, 0]).testo) && /^X Y Z\n/.test(pc.testoRitaglio([1, 2, 3], null).testo), "⛔ la prima riga nomina le colonne coi nomi delle dimensioni di PDAL (X Y Z, Red Green Blue)");
});
test("puntiOBJ: un OBJ senza facce è una nuvola (o niente), non una superficie da zero triangoli (11/12)", () => {
  const soli = pc.puntiOBJ("# nuvola\nv 1 2 3\nv 4.5 5 6\nv\t7 8 9\n");
  eq([soli.facce, soli.count, soli.total, soli.pos, soli.col], [0, 3, 3, [1, 2, 3, 4.5, 5, 6, 7, 8, 9], null], "tre vertici, nessuna faccia, nessun colore");
  const mesh = pc.puntiOBJ("v 0 0 0\nv 1 0 0\nv 0 1 0\nvt 0 0\nvn 0 0 1\nf 1 2 3\nf\t1 2 3\n");
  eq([mesh.facce, mesh.count], [2, 3], "le facce si contano (anche col tab), vt e vn non sono vertici");
  eq(pc.puntiOBJ("v 0 0 0 1 0.5 0\nv 1 1 1 0 0 1\n").col, [1, 0.5, 0, 0, 0, 1], "colore 0…1 per vertice letto com'è");
  eq(pc.puntiOBJ("v 0 0 0 255 128 0\nv 1 1 1 0 0 255\n").col, [1, 128 / 255, 0, 0, 0, 1], "colore 0…255 riportato a 0…1");
  eq(pc.puntiOBJ("v 0 0 0 1 0 0\nv 1 1 1\n").col, null, "⛔ colore solo su alcune righe: nessun colore, non metà nuvola nera");
  eq(pc.puntiOBJ("v 4500000.125 650000.5 312.25\n").pos, [4500000.125, 650000.5, 312.25], "coordinate georeferenziate in doppia precisione");
  eq(pc.puntiOBJ("v a b c\nv 1 2\nv 1 2 3\n").count, 1, "righe v illeggibili o corte: scartate, non zeri");
  eq([pc.puntiOBJ("").count, pc.puntiOBJ("").facce, pc.puntiOBJ(null).count], [0, 0, 0], "vuoto o assente: zero punti e zero facce");
  const tanti = pc.puntiOBJ(Array.from({ length: 50 }, (_, i) => `v ${i} 0 0`).join("\n"), 10);
  eq([tanti.total, tanti.step, tanti.count], [50, 5, 10], "sopra il tetto si campiona, e il totale resta quello vero");
  ok(/OBJ/.test(pc.OBJ_VUOTO) && /superficie/.test(pc.MESH_VUOTA), "i due messaggi del modello vuoto esistono e parlano del file");
});

test("⛔ parseXYZ legge una nuvola grande senza tenerla tutta in memoria due volte, e il risultato non cambia (16/12)", () => {
  /* misurato il 16/12: 5 milioni di punti chiedevano ~700 MB e con un tetto da telefono (600 MB) la lettura moriva.
     I vettori raddoppiano a 65.536 punti: qui si attraversa il raddoppio con valori che si sanno, uno per uno. */
  const N = 70000, righe = [];
  for (let i = 0; i < N; i++) righe.push(i % 2 ? `${i} ${2 * i} ${3 * i}` : `${i} ${2 * i} ${3 * i} ${i % 256} ${(i * 7) % 256} 255`);
  const p = pc.parseXYZ(righe.join("\r\n"), 1e6);
  eq([p.count, p.pos.length, p.col.length, p.step], [N, 3 * N, 3 * N, undefined], "settantamila punti, tutti, con un colore per punto");
  const punto = (k) => [p.pos[3 * k], p.pos[3 * k + 1], p.pos[3 * k + 2]], colore = (k) => [p.col[3 * k], p.col[3 * k + 1], p.col[3 * k + 2]];
  eq([punto(0), punto(65535), punto(65536), punto(N - 1)], [[0, 0, 0], [65535, 131070, 196605], [65536, 131072, 196608], [N - 1, 2 * (N - 1), 3 * (N - 1)]], "⛔ i punti a cavallo del raddoppio sono quelli scritti");
  eq([colore(65534), colore(65535), colore(65536)], [[254 / 255, ((65534 * 7) % 256) / 255, 1], [0.6, 0.6, 0.6], [0, 0, 1]], "e i colori pure: le righe senza colore prendono il grigio, le altre il loro");
  ok(Array.isArray(p.pos) && Array.isArray(p.col), "si restituiscono liste normali, come prima");
  const c = pc.parseXYZ(righe.join("\n"), 7000);
  eq([c.count, c.step, c.total, c.pos.slice(0, 3)], [7000, 10, N, [0, 0, 0]], "sopra il tetto si campiona un punto ogni dieci");
  eq([c.pos.slice(3, 6), c.col.slice(3, 6)], [[10, 20, 30], [10 / 255, 70 / 255, 1]], "e il secondo punto tenuto è il decimo, col suo colore");
  const corpo = readFileSync(join(HERE, "../../genesi/pointcloud.js"), "utf8").match(/export function parseXYZ\([\s\S]*?\n\}/)[0];
  ok(!/\.split\(\/\\r\?\\n\/\)/.test(corpo) && /new Float64Array\(cap \* 3\)/.test(corpo) && !/pos\.push\(/.test(corpo), "⛔ nel lettore non c'è più l'elenco delle righe né le liste che crescono un numero alla volta");
  /* e il PLY scritto in testo, stessa forma (5 milioni di vertici: moriva sotto i 500 MB, ora legge con 250) */
  const ply = readFileSync(join(HERE, "../../genesi/pointcloud.js"), "utf8").match(/export function parsePLY\([\s\S]*?\n\}/)[0];
  ok(!/decode\(bytes\.subarray\(hdrEnd\)\)\.split\(/.test(ply) && /body\.indexOf\('\\n', a\)/.test(ply), "⛔ il PLY in testo non fa l'elenco di tutte le righe del file");
  const enc = (s) => { const u = new TextEncoder().encode(s); return u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength); };
  const testa = "ply\r\nformat ascii 1.0\r\nelement vertex 2\r\nproperty float x\r\nproperty float y\r\nproperty float z\r\nelement face 1\r\nproperty list uchar int vertex_indices\r\nend_header\r\n";
  const q = pc.parsePLY(enc(testa + "1 2 3\r\n\r\n4.5 5 6\r\n3 0 1 0\r\n"));
  eq([q.count, q.pos], [2, [1, 2, 3, 4.5, 5, 6]], "a capo di Windows, una riga vuota in mezzo e le facce dopo: due vertici, letti giusti");
});

test("⛔ OBJ grande: puntiOBJ e preShiftOBJ una riga alla volta, stesso risultato (16/12)", () => {
  /* un OBJ da fotogrammetria ha milioni di righe: qui si attraversa il raddoppio dei vettori (65.536 vertici) */
  const N = 70000, righe = ["# superficie"];
  for (let i = 0; i < N; i++) righe.push(`v ${500000 + i} ${4500000 + 2 * i} ${i % 50} ${i % 256} ${(3 * i) % 256} 10`);
  righe.push("f 1 2 3", "f\t2 3 4");
  const txt = righe.join("\r\n");
  const p = pc.puntiOBJ(txt, 1e6);
  eq([p.facce, p.total, p.count, p.step], [2, N, N, 1], "settantamila vertici e due facce, contate");
  eq([p.pos.slice(3 * 65535, 3 * 65537), p.col.slice(3 * 65536, 3 * 65536 + 3)], [[565535, 4631070, 35, 565536, 4631072, 36], [0, 0, 10 / 255]], "⛔ a cavallo del raddoppio: i vertici e il colore sono quelli scritti");
  ok(Array.isArray(p.pos) && Array.isArray(p.col), "liste normali, come prima");
  const unoSenza = ["v 500000 4500000 0"].concat(righe.slice(2)).join("\r\n");   // il primo vertice senza colore
  eq(pc.puntiOBJ(unoSenza, 1e6).col, null, "basta un vertice senza colore e il colore non c'è (come prima)");
  const s = pc.preShiftOBJ("# testa\r\nv 500000 4500000 100 1 2 3\r\nvn 0 0 1\r\nv 500001.5 4500002 101\r\nf 1 2 2\r\n");
  eq([s.shifted, s.off], ["# testa\nv 0 0 0 1 2 3\nvn 0 0 1\nv 1.5 2 1\nf 1 2 2\n", { x: 500000, y: 4500000, z: 100 }], "⛔ i vertici spostati, il resto copiato, gli a capo di Windows diventano «\\n» come prima");
  const sorg = readFileSync(join(HERE, "../../genesi/pointcloud.js"), "utf8");
  const corpo = (n) => sorg.match(new RegExp("export function " + n + "\\([\\s\\S]*?\\n\\}"))[0];
  ok(!/split\(\/\\r\?\\n\/\)/.test(corpo("puntiOBJ")) && !/split\(\/\\r\?\\n\/\)/.test(corpo("preShiftOBJ")) && !/v\.push\(p\)/.test(corpo("puntiOBJ")),
    "⛔ né l'elenco delle righe né una lista per vertice");
});

test("leggiNuvola: il lavoratore del visore sceglie il lettore come lo sceglieva la pagina (16/12)", () => {
  const enc = (s) => { const u = new TextEncoder().encode(s); return u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength); };
  const xyz = lettore.leggiNuvola("Rilievo.XYZ", enc("1 2 3\n4 5 6"));
  eq([xyz.count, xyz.pos], [2, [1, 2, 3, 4, 5, 6]], "un .xyz (anche col nome in maiuscolo) va al lettore di testo");
  const pts = lettore.leggiNuvola("scan.pts", enc("1\n1 2 3 -100 10 20 30"));
  eq(pts.col, [10 / 255, 20 / 255, 30 / 255], "un .pts di Leica salta l'intensità, come nella pagina");
  const ply = lettore.leggiNuvola("a.ply", enc("ply\nformat ascii 1.0\nelement vertex 1\nproperty float x\nproperty float y\nproperty float z\nend_header\n7 8 9\n"));
  eq(ply.pos, [7, 8, 9], "un .ply va al lettore PLY");
  let msg = ""; try { const z = new Uint8Array(400); z.set([76, 65, 83, 70]); z[104] = 0x83; lettore.leggiNuvola("rilievo.las", z.buffer); } catch (e) { msg = e.message; }
  ok(msg === pc.LAZ_NON_LETTO, "un LAZ chiamato .las si riconosce dal contenuto e dice la sua frase");
  const pag = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/const p = await leggiFuoriPagina\(f\.name, buf\);/.test(pag) && /return leggiNuvola\(nome, buf\);/.test(pag), "⛔ il visore legge fuori dalla pagina, e se il lavoratore non parte legge con la STESSA funzione");
  ok(/'\.\/nuvola-lettore\.js',/.test(readFileSync(join(HERE, "../../genesi/genesi-sw.js"), "utf8")), "e il lavoratore è fra i file tenuti per lavorare senza rete");
});

test("⛔ 16/12 — le righe e i vertici senza coordinate si CONTANO invece di sparire (XYZ e PLY)", () => {
  /* Prima: un XYZ con due righe su tre rovinate si apriva come «1 punto» senza una parola; un PLY con un vertice NaN
     (le nuvole «ordinate» degli scanner e di PCL scrivono NaN dove il raggio non è tornato) lo portava nella scena. */
  const x1 = pc.parseXYZ("1 2 3\n4 abc 6\n7 8 9\n");
  eq([x1.count, x1.illeggibili, x1.pos], [2, 1, [1, 2, 3, 7, 8, 9]], "XYZ: la riga rovinata resta fuori e si conta");
  eq(pc.parseXYZ("1 2\n3 4\n5 6 7\n").illeggibili, 2, "le righe con due sole coordinate si contano");
  eq(pc.parseXYZ("1 2 3\n4 5 6\n").illeggibili, 0, "un file sano: zero, non assente");
  eq(pc.parseXYZ("# commento\n\nX Y Z\n1 2 3\n").illeggibili, 0, "commenti, righe vuote e intestazione non sono righe rovinate");
  eq(pc.parseXYZ("3\n1 2 3 0 9 9 9\n4 5 6 0 9 9 9\n7 8 9 0 9 9 9\n", undefined, { pts: true }).illeggibili, 0, "il numero dei punti in cima a un .pts non è una riga rovinata");
  const tanti = []; for (let i = 0; i < 30; i++) tanti.push(i % 3 ? `${i} ${i} ${i}` : `${i} x ${i}`);
  const xs = pc.parseXYZ(tanti.join("\n"), 5);
  eq([xs.total, xs.illeggibili], [20, 10], "con la nuvola sfoltita il testo conta lo stesso TUTTE le righe rovinate");
  const enc = (t) => new TextEncoder().encode(t).buffer;
  const H = "ply\nformat ascii 1.0\nelement vertex 3\nproperty float x\nproperty float y\nproperty float z\nend_header\n";
  const pa = pc.parsePLY(enc(H + "1 2 3\n4 nan 6\n7 8 9\n"));
  eq([pa.count, pa.total, pa.illeggibili, pa.pos], [2, 3, 1, [1, 2, 3, 7, 8, 9]], "PLY di testo: il vertice NaN resta fuori dalla scena e si conta");
  const hb = new TextEncoder().encode("ply\nformat binary_little_endian 1.0\nelement vertex 3\nproperty float x\nproperty float y\nproperty float z\nproperty uchar red\nproperty uchar green\nproperty uchar blue\nend_header\n");
  const bb = new ArrayBuffer(hb.length + 3 * 15); new Uint8Array(bb).set(hb); const dv = new DataView(bb, hb.length);
  [[1, 2, 3, 255, 0, 0], [NaN, NaN, NaN, 0, 255, 0], [7, 8, 9, 0, 0, 255]].forEach((v, i) => { for (let k = 0; k < 3; k++) dv.setFloat32(i * 15 + k * 4, v[k], true); for (let k = 0; k < 3; k++) dv.setUint8(i * 15 + 12 + k, v[3 + k]); });
  const pb = pc.parsePLY(bb);
  eq([pb.count, pb.illeggibili, pb.pos, pb.col], [2, 1, [1, 2, 3, 7, 8, 9], [1, 0, 0, 0, 0, 1]], "PLY binario: il vertice NaN esce col SUO colore, e i colori degli altri restano ai loro punti");
  let msg = ""; try { pc.parsePLY(enc(H.replace("vertex 3", "vertex 2") + "nan 1 1\n1 nan 1\n")); } catch (e) { msg = e.message; }
  ok(/nessuno dei 2 punti ha coordinate che si leggano/.test(msg), "un PLY tutto vuoto non si apre come nuvola da zero punti: lo dice — " + msg);
  const pag = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/afterPlace\(bb, diag, fname, p\.count, p\.step, p\.total, p\.facce>0 \? [^\n]*?: 'nuvola di punti', undefined, p\.illeggibili, undefined, p\.col\?'quello del file':'per quota — il file non ne ha', undefined, _colonneIgnote \? null : passoAParole\(p\.passo, p\.passoCome\), _ordine\);/.test(pag)   /* 17/12: e la riga «Colore» */ && /<span>Scartati<\/span>/.test(pag) && /senza tre coordinate che si leggano/.test(pag),
    "e il visore lo scrive nel riepilogo del file (riga «Scartati»)");
});

test("⛔ 16/12 — un vertice OBJ rovinato non rovina tutta la superficie: lui e le facce che lo usano escono, e si contano", () => {
  /* Prima: un OBJ da due triangoli con un solo «v 10 abc 2» si apriva «Triangoli 2 · Dimensioni — × — × —» (il NaN
     passava nel lettore di three e la scatola del modello diventava NaN), senza una parola. */
  const r = pc.preShiftOBJ("v 0 0 0\nv 10 0 0\nv 0 10 1\nv 10 abc 2\nf 1 2 3\nf 2 4 3\n");
  eq([r.verticiIlleggibili, r.facceTolte], [1, 1], "un vertice rovinato, una faccia che lo usa");
  ok(!/NaN/.test(r.shifted) && /^f 1 2 3$/m.test(r.shifted) && !/^f 2 4 3$/m.test(r.shifted), "nel testo per three non c'è NaN, la faccia sana resta e quella rotta no");
  eq(r.shifted.split("\n").filter((l) => l.startsWith("v ")).length, 4, "il vertice resta al suo POSTO (come «v 0 0 0»): le facce lo chiamano per numero");
  eq(pc.preShiftOBJ("v 0 0 0\nv 10 0 0\nv 0 10 1\nv 10 abc 2\nf -4 -3 -2\nf -3 -1 -2\n").facceTolte, 1, "anche coi numeri NEGATIVI (relativi all'ultimo vertice letto)");
  eq(pc.preShiftOBJ("v 0 0 0\nv 1 x 0\nv 0 1 0\nf 1/1/1 2/2/2 3//3\nl 1 2\np 3\n").facceTolte, 2, "con v/vt/vn, e anche le linee (il punto sano resta)");
  const primo = pc.preShiftOBJ("v x 0 0\nv 512345 5043210 100\nv 512346 5043211 101\nf 2 3 1\n");
  eq([primo.off, primo.facceTolte], [{ x: 512345, y: 5043210, z: 100 }, 1], "se il PRIMO vertice è rovinato l'origine è il primo che si legge (prima: niente spostamento, coordinate UTM in Float32)");
  const sano = "v 1000 2000 3000\nv 1001 2000 3000\nv 1000 2001 3000\nf 1 2 3\n";
  const rs = pc.preShiftOBJ(sano);
  eq([rs.shifted, rs.verticiIlleggibili, rs.facceTolte], ["v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n", 0, 0], "un file sano esce come prima, con zero e zero");
  eq(pc.puntiOBJ("v 1 2 3\nv a b c\nv 4 5 6\n").illeggibili, 1, "un OBJ senza facce (una nuvola) conta anche lui le righe rovinate");
  /* e la seconda passata va a scorrimento, come la prima: misurato su un OBJ da 74 MB con un vertice rovinato, l'elenco
     di tutte le righe teneva 341 MB, lo scorrimento 201 (e 2,5 s invece di 4,1) */
  ok(!/shifted\.split\(/.test(readFileSync(join(HERE, "../../genesi/pointcloud.js"), "utf8")), "la passata che toglie le facce non spezza il file in un elenco di righe");
  const pag = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/placeMesh\(g, f\.name, s\.off, s\);/.test(pag) && /'Triangoli', scarti&&scarti\.verticiIlleggibili, scarti&&scarti\.facceTolte, _tinta, scarti&&scarti\.facceSenzaVertice, _precisione, _alto\);/.test(pag)
    && /lasciata fuori/.test(pag) && /tutte le facce del modello usano vertici senza tre coordinate/.test(pag),
    "e il visore lo dice nel riepilogo, o nell'errore se non resta nessuna faccia");
});

test("⛔ 17/12 — una faccia che chiama un vertice che il file non ha esce, e si conta a parte", () => {
  /* Prima: «f 7 8 9» in un file di tre vertici, o «f 0 1 2», o una faccia scritta prima dei suoi vertici, passavano al
     lettore di three, che li legge come «indefinito»: la scatola del modello diventava NaN («Dimensioni — × — × —» nel
     visore) e nella pagina di Genesi un fronte di 20 m veniva rifiutato come «largo meno di 1 metro: controlla le unità». */
  const T = "v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n";
  const conta = (t) => { const r = pc.preShiftOBJ(t); return [r.shifted, r.verticiIlleggibili, r.facceTolte, r.facceSenzaVertice]; };
  eq(conta(T), [T, 0, 0, 0], "un file sano: niente tolto");
  eq(conta(T + "f 7 8 9\n"), [T, 0, 0, 1], "un numero oltre i vertici scritti");
  eq(conta(T + "f 0 1 2\n"), [T, 0, 0, 1], "lo zero (i vertici si contano da 1)");
  eq(conta(T + "f -5 -6 -7\n"), [T, 0, 0, 1], "un negativo che va più indietro del primo vertice");
  eq(conta(T + "f -1 -2 -3\n"), [T + "f -1 -2 -3\n", 0, 0, 0], "un negativo dentro i vertici resta");
  eq(conta("f 1 2 3\n" + T).slice(1), [0, 0, 1], "una faccia scritta PRIMA dei suoi vertici: per three chiama il niente");
  eq(conta(T + "f 1/1/1 2//2 3/3\nf 1/1 9/2 3\nl 1 9\np 4\n"), [T + "f 1/1/1 2//2 3/3\n", 0, 0, 3], "con v/vt/vn conta il primo numero, e vale per linee e punti");
  eq(conta(T + "f x 1 2\n")[3], 1, "un numero che non si legge non chiama nessun vertice");
  eq(conta("v 0 0 0\nv x 0 0\nv 0 1 0\nf 1 2 3\nf 4 5 6\n").slice(1), [1, 1, 1], "con un vertice rovinato i due conti restano separati");
  eq(conta("v 1 2\nv a b c\nf 1 2 2\n").slice(1), [2, 1, 0], "nessun vertice che si legga: prima il file passava intatto, ora le facce che li usano escono");
  eq(pc.facceSenzaVerticeAParole(1), "1 faccia chiama un vertice che il file non ha, o che scrive dopo di lei: resta fuori", "al singolare");
  eq(pc.facceSenzaVerticeAParole(12345), "12.345 facce chiamano vertici che il file non ha, o che scrive dopo di loro: restano fuori", "al plurale, con le migliaia");
  eq([pc.facceSenzaVerticeAParole(2, false), pc.facceSenzaVerticeAParole(0), pc.facceSenzaVerticeAParole(null)],
    ["2 facce chiamano vertici che il file non ha, o che scrive dopo di loro", "", ""], "senza la coda dentro un errore; niente da dire se non ce ne sono");
});

test("⛔ 16/12 — un LAS troncato o con l'intestazione rovinata si rifiuta con la sua frase, come il PLY", () => {
  /* Prima: tagliato di un terzo si apriva con 39.998 punti su 60.000 senza una parola; con la scala X a zero tutti i
     punti avevano la stessa X; con la scala Y non numerica tutte le Y erano NaN. */
  const b = scriviLAS(fronteDiCava()), ab = b.buffer ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : b;
  eq(pc.parseLAS(ab, 1e9).count, 60000, "il file sano si legge per intero");
  const err = (x) => { try { pc.parseLAS(x, 1e9); return ""; } catch (e) { return e.message; } };
  ok(/^LAS troncato: l'intestazione dichiara 60\.000 punti, nel file ce ne sono 39\.997/.test(err(ab.slice(0, ab.byteLength - Math.floor(ab.byteLength / 3)))), "troncato: si rifiuta e dice quanti punti mancano");
  ok(err(ab.slice(0, ab.byteLength - 1)).startsWith("LAS troncato"), "anche se manca UN byte all'ultimo punto");
  const conScala = (off, v) => { const z = ab.slice(0); new DataView(z).setFloat64(off, v, true); return z; };
  ok(/coordinate X non è un numero valido/.test(err(conScala(131, 0))), "scala X a zero: rifiutata");
  ok(/coordinate Y non è un numero valido/.test(err(conScala(139, NaN))), "scala Y non numerica: rifiutata");
  ok(/coordinate Z non è un numero valido/.test(err(conScala(171, Infinity))), "spostamento Z infinito: rifiutato");
  eq(err(conScala(131, -0.01)), "", "una scala negativa è strana ma lecita (specchia l'asse): non si rifiuta");
});

test("⛔ 17/12 — un file da cui non esce nessun punto dice PERCHÉ e che cosa fare, in ogni formato", () => {
  /* Prima: «Errore: nessun punto letto» per un file vuoto e per un CSV a due colonne allo stesso modo, e dal lettore
     PLY/LAS frasi da programmatore («PLY senza vertici», «LAS senza firma LASF», «LAS: record punto troppo corto»). */
  const vuoto = pc.parseXYZ(""), soloTesta = pc.parseXYZ("X Y Z\n"), due = pc.parseXYZ("1,2\n3,4\n"), una = pc.parseXYZ("ciao\n");
  ok(/è vuoto, o ha solo l’intestazione/.test(pc.nuvolaSenzaPunti(vuoto)) && pc.nuvolaSenzaPunti(soloTesta) === pc.nuvolaSenzaPunti(vuoto),
    "vuoto e sola intestazione: «è vuoto, o ha solo l’intestazione» — " + pc.nuvolaSenzaPunti(vuoto));
  ok(/nessuna delle 2 righe scritte ha tre numeri X Y Z/.test(pc.nuvolaSenzaPunti(due)) && /spazi, virgole o punto e virgola/.test(pc.nuvolaSenzaPunti(due)),
    "due righe da due colonne: le conta e dice com'è fatta una riga — " + pc.nuvolaSenzaPunti(due));
  ok(/l’unica riga scritta non ha tre numeri/.test(pc.nuvolaSenzaPunti(una)) && !/1 righe/.test(pc.nuvolaSenzaPunti(una)), "una riga sola: al singolare");
  ok(/è vuoto/.test(pc.nuvolaSenzaPunti(null)), "senza risultato del lettore: la forma prudente, non un errore");
  const enc = (s) => new TextEncoder().encode(s).buffer, err = (f) => { try { f(); return ""; } catch (e) { return e.message; } };
  const H = "ply\nformat ascii 1.0\n";
  const frasi = [
    err(() => pc.parsePLY(enc(H + "element vertex 1\nproperty float x\n"))),
    err(() => pc.parsePLY(enc(H + "element vertex 0\nend_header\n"))),
    err(() => pc.parsePLY(enc(H + "element vertex 1\nproperty float x\nproperty float y\nend_header\n1 2\n"))),
    err(() => pc.parsePLY(enc(H + "element vertex 1\nproperty float x\nproperty float y\nproperty float z\nend_header\nnan 1 1\n"))),
    err(() => pc.parseLAS(new ArrayBuffer(300))),
  ];
  ok(frasi.every((f) => f && /^(il file|nel file)/.test(f) && /riesport|rovinato|cambiata/.test(f) && !/PLY senza|LAS senza|LAS:/.test(f)),
    "PLY senza intestazione, senza vertici, senza «z», con l'unico punto vuoto, e un non-LAS: frasi dette a chi usa l'app, col rimedio — " + frasi.join(" | "));
  ok(/coordinata «z»/.test(frasi[2]) && /l’unico punto non ha coordinate/.test(frasi[3]), "e dicono QUALE coordinata manca, e il singolare");
  /* e la frase della proprietà a elenco: scatta SOLO se sono i vertici a portarla — un PLY con le facce si legge */
  const bin = (testa, corpo) => { const h = new TextEncoder().encode(testa), u = new Uint8Array(h.length + corpo.length); u.set(h); u.set(corpo, h.length); return u.buffer; };
  const V = new Uint8Array(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]).buffer), F = new Uint8Array([3, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0]);
  const HB = "ply\nformat binary_little_endian 1.0\nelement vertex 3\nproperty float x\nproperty float y\nproperty float z\n";
  const conFacce = new Uint8Array(V.length + F.length); conFacce.set(V); conFacce.set(F, V.length);
  eq(pc.parsePLY(bin(HB + "element face 1\nproperty list uchar int vertex_indices\nend_header\n", conFacce)).count, 3, "un PLY binario con le facce dopo i vertici si legge (3 punti)");
  const lista = err(() => pc.parsePLY(bin(HB + "property list uchar float extra\nend_header\n", V)));
  ok(/ogni punto porta un elenco di valori \(«list uchar float»\)/.test(lista) && /Un PLY con le facce, invece, si legge/.test(lista) && !/caricalo come OBJ/.test(lista),
    "una proprietà a elenco NEI VERTICI: la frase dice quella, non «PLY con facce» — " + lista);
  const pag = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/throw new Error\(nuvolaSenzaPunti\(p\)\)/.test(pag) && !/'nessun punto letto'/.test(pag), "e il visore usa la frase del modulo");
});

test("⛔ 17/12 — quando il volume del ritaglio non si calcola, lo schermo dice perché (e la cella troppo fine si nomina)", () => {
  /* Prima: un ritaglio di 600 × 600 m con la cella da 0,25 m (la prima voce della tendina) si fermava con «aumenta il
     lato», e il visore scriveva «il calcolo si è fermato su un errore». */
  const pos = []; for (let i = 0; i < 40; i++) pos.push((i % 8) * 85, Math.floor(i / 8) * 150, i % 5);   // 595 × 600 m
  const err = (c) => { try { pc.volumeCumulo(pos, c); return null; } catch (e) { return e; } };
  const e = err(0.25);
  ok(e && e.daDire === true && /troppo esteso per celle da 0,25 m: servirebbero 5,7 milioni di celle, il massimo è 4 milioni\. Scegli un lato cella più grande/.test(e.message),
    "a 0,25 m: la frase dice quante celle servirebbero, il massimo, e il rimedio — " + (e && e.message));
  ok(err(0.5) === null, "a 0,50 m lo stesso ritaglio si calcola (1,4 milioni di celle)");
  ok(err(0) && err(0).daDire && err(0).message.startsWith("il lato della cella"), "una cella a zero: frase per chi usa l'app");
  ok(err.call(null, 1) === null && (() => { try { pc.volumeCumulo([1, 2, 3], 1); } catch (x) { return x.daDire && /almeno 30 punti/.test(x.message); } })(), "pochi punti: frase per chi usa l'app");
  eq(pc.CELLE_MASSIME, 4e6, "il tetto delle celle è uno solo, nel modulo");
  const pag = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/volume non calcolato: '\+\(e && e\.daDire \? escq\(e\.message\) : 'il calcolo si è fermato su un errore'\)/.test(pag),
    "e il visore mostra la frase del modulo, tenendo la generica per un errore che non viene da lì");
  /* e la riga dell'impronta non vista: 400 punti su 1,4 milioni di celle arrotondavano a «il 100% non ha nessun punto» */
  ok(/v\.celleVuote\/v\.celleTotali > 0\.99 && v\.celleVuote < v\.celleTotali\) \? 'più del 99'/.test(pag),
    "sopra il 99% di celle vuote, se qualche cella ha punti, il visore dice «più del 99%» e non «il 100%»");
});

test("⛔ 17/12 — il modello 3D che non si legge: la stessa frase, in italiano, nel visore e nel «Fronte 3D»", () => {
  /* Prima: il visore scriveva il messaggio del caricatore di three.js («Unexpected token…», «Invalid typed array length»),
     mentre la pagina principale lo diceva in italiano con una frase sua. */
  ok(pc.MODELLO_ROVINATO.startsWith(pc.MODELLO_NON_LETTO + ":") && /Riesportalo/.test(pc.MODELLO_ROVINATO) && /OBJ, GLB o glTF/.test(pc.MODELLO_NON_LETTO),
    "la frase lunga comincia con quella corta e dice il rimedio");
  const vis = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8"), gen = readFileSync(join(HERE, "../../genesi/genesi.html"), "utf8");
  ok(/try\{ new GLTFLoader\(\)\.parse\(/.test(vis) && /\}catch\(e\)\{ console\.warn\('modello 3D:', e\); throw new Error\(MODELLO_ROVINATO\); \}/.test(vis)
    && /\$\('err'\)\.textContent='Errore: '\+MODELLO_ROVINATO;/.test(vis) && !/Modello 3D non letto: '\+\(\(err&&err\.message\)\|\|err\)/.test(vis),
    "il visore usa la frase del modulo sia quando il caricatore si ferma subito sia nella sua callback d'errore");
  /* il «Fronte 3D» la scrive per esteso (un banco del browser ne cita la riga alla lettera): qui si pretende che sia la STESSA */
  ok(gen.includes("toast('Lettura mesh fallita: " + pc.MODELLO_NON_LETTO + "', 'err');"),   /* 17/12: col tono d'errore */
    "e il «Fronte 3D» della pagina principale dice la stessa identica frase del modulo");
});

test("⛔ 19/12 — il passo di un numero scritto e di un float a 32 bit", () => {
  eq(pc.passoDelNumero("4.50005e+06"), 10, "sei cifre significative a 4,5 milioni: passi di 10 m");
  eq(pc.passoDelNumero("500060"), 1, "un intero: passi di 1");
  eq(pc.passoDelNumero("312.537"), 0.001, "tre decimali");
  eq(pc.passoDelNumero("312,5"), 0.1, "la virgola decimale vale come il punto");
  eq(pc.passoDelNumero("-0.25E-1"), 0.001, "segno ed esponente negativo");
  eq(pc.passoDelNumero("abc"), null, "un token che non è un numero");
  eq(pc.passoDelNumero(""), null, "una cella vuota");
  eq(pc.passoFloat32(5012345.678), 0.5, "float32 a cinque milioni: mezzo metro");
  eq(pc.passoFloat32(512345.678), 0.03125, "a mezzo milione: tre centimetri");
  eq(pc.passoFloat32(0), 0, "lo zero non ha passo");
  eq(pc.passoFloat32(NaN), 0, "un NaN non ha passo");
});

test("⛔ 19/12 — il passo a parole: niente sotto il centimetro, e il perché giusto", () => {
  eq(pc.passoAParole([0.001, 0.001, 0.001], "testo"), null, "un millimetro: nessuna riga");
  eq(pc.passoAParole([0.01, 0.01, 0.01], "scala"), null, "un centimetro esatto (la scala comune dei LAS): nessuna riga");
  eq([pc.passoAParole([0.1, 0.1, 0.1], "testo"), pc.passoAParole([0.03125, 0, 0], "float32")], [null, null], "fino a 10 cm compresi: nessuna riga (19/12 sera: una griglia di valori tondi non è un file troncato)");
  eq(pc.passoAParole(null, "testo"), null, "senza passo, nessuna riga");
  const t = pc.passoAParole([1, 10, 0.001], "testo");
  ok(/^il file distingue solo passi di 10 m \(asse Y del file\): le coordinate sono scritte con poche cifre\./.test(t) && /riesporta/.test(t), "testo: il passo più grosso, l'asse, il perché, il rimedio — " + t);
  ok(/passi di 0,5 m \(asse Z del file\): le coordinate sono in precisione singola/.test(pc.passoAParole([0.03125, 0.0000305, 0.5], "float32")), "float32");
  ok(/arrotonda le coordinate alla sua scala/.test(pc.passoAParole([0.5, 0.5, 0.5], "scala")), "LAS con scala 0,5");
});

test("⛔ 19/12 — il passo dei file scritti da Open3D: il PLY in testo con coordinate UTM ha passi di 10 m", () => {
  /* Open3D scrive il PLY in testo a sei cifre significative: a 4,5 milioni di metri «4.50005e+06». Il visore diceva
     «metri reali» lo stesso. Gli altri file della cartella scrivono dieci decimali, o sono binari in doppia precisione. */
  const ply = (f) => { const b = readFileSync(join(CAMPIONI_O3D, f)); return pc.parsePLY(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
  const u = ply("ply_testo_utm.ply");
  eq(u.passoCome, "testo", "PLY in testo");
  eq(u.passo, [1, 10, 0.001], "est a passi di 1 m, nord di 10 m, quota di 1 mm");
  ok(/passi di 10 m \(asse Y/.test(pc.passoAParole(u.passo, u.passoCome)), "e lo dice");
  const t = ply("ply_testo.ply");
  eq(pc.passoAParole(t.passo, t.passoCome), null, "coordinate piccole a sei cifre: millimetri, nessuna riga");
  const d = ply("ply_binario_utm.ply");
  eq([d.passoCome, d.passo], ["tipo", [0, 0, 0]], "binario in doppia precisione: niente da dire");
  const x = pc.parseXYZ(readFileSync(join(CAMPIONI_O3D, "xyz_utm.xyz"), "utf8"));
  eq(pc.passoAParole(x.passo, x.passoCome), null, "l'XYZ di Open3D scrive dieci decimali: nessuna riga");
});

test("⛔ 19/12 — il passo di un PLY binario in float e di un LAS è quello del tipo e della scala", () => {
  const n = 4, testa = "ply\nformat binary_little_endian 1.0\nelement vertex " + n + "\nproperty float x\nproperty float y\nproperty float z\nend_header\n";
  const h = Buffer.from(testa, "latin1"), b = Buffer.alloc(h.length + n * 12); h.copy(b);
  [[512345.6, 5012345.6, 312.5], [512346.6, 5012346.6, 313], [512347.6, 5012347.6, 314], [512348.6, 5012348.6, 315]]
    .forEach((p, i) => p.forEach((v, k) => b.writeFloatLE(v, h.length + i * 12 + k * 4)));
  const r = pc.parsePLY(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  eq([r.passoCome, r.passo], ["float32", [0.03125, 0.5, 0.000030517578125]], "float32 in UTM: 3 cm in est, mezzo metro in nord");
  ok(/passi di 0,5 m \(asse Y del file\)/.test(pc.passoAParole(r.passo, r.passoCome)), "e lo dice");
  const l = pc.parseLAS(scriviLAS(fronteDiCava({ n: 500 })));
  eq(l.passoCome, "scala", "il LAS: la sua scala");
  ok(l.passo.every((v) => v > 0 && v <= 0.01), "e la scala del file di prova è al centimetro o sotto: nessuna riga — " + JSON.stringify(l.passo));
});

test("⛔ 19/12 — il visore mostra il passo del file, per le nuvole e per i modelli", () => {
  const vis = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(/afterPlace\([^\n]*, undefined, _colonneIgnote \? null : passoAParole\(p\.passo, p\.passoCome\), _ordine\);/.test(vis), "la nuvola passa il passo del lettore al riquadro");
  ok(vis.includes("const _pv=passoDeiVertici(group)") && vis.includes("|| passoAParole(_pv, 'float32');") && vis.includes("scarti&&scarti.facceSenzaVertice, _precisione, _alto);"),
    "il modello misura i suoi vertici in precisione singola e passa la frase al riquadro");
  ok(vis.includes(`+(precisione?'<div class="row"><span>Precisione</span><b style="color:#ff9a70">'+escq(precisione)+'</b></div>':'')`), "la riga c'è solo se c'è qualcosa da dire");
});

test("⛔ 19/12 — il passo dell'OBJ: Open3D lo scrive a sei cifre, e in UTM sono passi di 10 m", () => {
  /* `campioni/mesh-da-open3d/utm.obj`: la parete di trimesh in coordinate UTM, scritta da Open3D 0.20 («5.01235e+06»).
     Lo spostamento in doppia precisione di `preShiftOBJ` non ridà cifre che il file non ha. */
  const s = pc.preShiftOBJ(readFileSync(join(HERE, "campioni", "mesh-da-open3d", "utm.obj"), "utf8"));
  eq([s.passoCome, s.passo], ["testo", [1, 10, 0.001]], "est a passi di 1 m, nord di 10 m, quota di un millimetro (le quote stanno sulle centinaia)");
  ok(/passi di 10 m \(asse Y del file\)/.test(pc.passoAParole(s.passo, s.passoCome)), "e lo dice");
  const t = pc.preShiftOBJ(readFileSync(join(HERE, "campioni", "mesh-da-trimesh", "fronte.obj"), "utf8"));
  eq(pc.passoAParole(t.passo, t.passoCome), null, "trimesh scrive otto decimali: nessuna riga");
  const vis = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(vis.includes("const _precisione=(scarti && scarti.passo ? passoAParole(scarti.passo, scarti.passoCome) : null) || passoAParole(_pv, 'float32');"),
    "il visore, per l'OBJ, prende il passo delle cifre scritte prima di quello a 32 bit");
});

test("⛔ 19/12 — il passo dei vertici di un modello caricato, e il «Fronte 3D» che lo dice come il visore", () => {
  /* un finto gruppo di three.js: `traverse`, `isMesh`, e l'attributo delle posizioni con getX/getY/getZ */
  const attr = (arr) => ({ array: arr, count: arr.length / 3, getX: (i) => arr[i * 3], getY: (i) => arr[i * 3 + 1], getZ: (i) => arr[i * 3 + 2] });
  const gruppo = (...arrs) => ({ traverse: (f) => { f({ isMesh: false }); for (const a of arrs) f({ isMesh: true, geometry: { attributes: { position: attr(a) } } }); } });
  eq(pc.passoDeiVertici(gruppo(new Float32Array([512345.6, 312.5, -5012345.6, 512346.6, 313, -5012346.6]))), [0.03125, 0.000030517578125, 0.5],
    "vertici già in UTM: 3 cm in est, mezzo metro sul nord (l'asse Z di un glTF)");
  eq(pc.passoDeiVertici(gruppo(new Float32Array([0, 0, 0]), new Float32Array([42, 11.5, -1.2]))), [0.000003814697265625, 9.5367431640625e-7, 1.1920928955078125e-7],
    "due pezzi: si prende il valore più lontano dall'origine di ogni asse, su tutti i pezzi");
  eq(pc.passoDeiVertici(gruppo(new Float64Array([5012345.678, 0, 0]))), null, "posizioni non a 32 bit: niente da dire");
  eq(pc.passoDeiVertici(null), null, "senza un gruppo, niente");
  const gen = readFileSync(join(HERE, "../../genesi/genesi.html"), "utf8");
  ok(gen.includes("const _passoTxt = (scarti && scarti.passo ? passoAParole(scarti.passo, scarti.passoCome) : null) || passoAParole(passoDeiVertici(obj), 'float32');")
    && gen.includes("+ (_passoTxt ? ' — ⚠️ '+_passoTxt : '');") && gen.includes("+ _notaScarti, _passoTxt ? 'warn' : undefined);")
    && gen.includes("passo:s.passo, passoCome:s.passoCome, off:s.off }; }"),
    "il «Fronte 3D» calcola il passo come il visore, lo appende alla frase dell'importazione e la dice col tono d'avviso");
  // ⏱️ 19/12 mattina — e una Y da milioni di metri (un modello in UTM con Z in alto) la dice coricata: nessuna quota misurata
  ok(gen.includes("const _yVera = box.getCenter(new THREE.Vector3()).y + ((scarti && scarti.off && Number.isFinite(scarti.off.y)) ? scarti.off.y : 0);")
    && gen.includes("const _coricato = Math.abs(_yVera) > 10000;") && /if\(_coricato\)\{ toast\('⚠ Fronte 3D importato coricato: [\s\S]{0,400}?'warn'\); return; \}\n    if\(_forzate>0\)/.test(gen),
    "il «Fronte 3D» guarda la Y vera del baricentro (con lo spostamento dell'OBJ) e, oltre 10.000 m, lo dice coricato prima di contare le quote");
});

test("⛔ 19/12 — una griglia più fine del file non aggiunge dettaglio: il volume lo dice, e il record lo porta", () => {
  eq(pc.passoMassimo([1, 10, 0.001]), { passo: 10, asse: 1 }, "il passo più grosso e il suo asse");
  eq([pc.passoMassimo([0.01, 0.005, 0]), pc.passoMassimo([0.1, 0.1, 0.1]), pc.passoMassimo([0.11, 0, 0])], [null, null, { passo: 0.11, asse: 0 }], "fino a 10 cm compresi: niente; sopra, sì");
  eq(pc.passoMassimo(null), null, "senza passo: niente");
  eq([pc.passoInMisura(10), pc.passoInMisura(0.5), pc.passoInMisura(0.03125), pc.passoInMisura(1500), pc.passoInMisura(0), pc.passoInMisura(NaN)],
    ["10 m", "0,5 m", "3,1 cm", "1.500 m", null, null], "in metri sopra il decimetro, in centimetri sotto; zero e NaN non si scrivono");
  const vis = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(vis.includes("{ const pm=passoMassimo(p.passo); passoFile=pm?pm.passo:null; }") && vis.includes("passoFile=_pmT ? _pmT.passo : _pmV ? _pmV.passo : null;"),
    "il visore tiene il passo del file aperto, per la nuvola e per il modello (prima le cifre dell'OBJ, poi i 32 bit)");
  ok(vis.includes("+(passoFile && passoFile > _cella ? ' · <b style=\"color:#ff9a70\">il file distingue solo passi di '+passoInMisura(passoFile)+': la griglia da '"),
    "la riga del volume dice quando la griglia è più fine del file");
  ok(/georeferenziato: _georef,\n\s*passoFile: passoFile,/.test(vis), "e il record del rilievo porta il passo accanto a cella e quota di base");
});

test("⛔ 19/12 — CloudCompare 2.11.3: il PLY in testo scrive sei cifre (10 m in UTM), quello binario è in doppia", () => {
  /* `campioni/ply-da-cloudcompare`: la stessa nuvola in UTM risalvata da CloudCompare. Lo spostamento globale che lui
     applica per lavorare lo toglie quando salva: il difetto è nel formato con cui scrive il testo, non nello spostamento. */
  const leggi = (f) => { const b = readFileSync(join(HERE, "campioni", "ply-da-cloudcompare", f)); return pc.parsePLY(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
  const t = leggi("testo.ply"), b = leggi("binario.ply");
  eq([t.count, t.passoCome, t.passo], [60, "testo", [1, 10, 0.001]], "testo: 60 punti, est a passi di 1 m, nord di 10 m");
  ok(/passi di 10 m \(asse Y del file\)/.test(pc.passoAParole(t.passo, t.passoCome)), "e il visore lo dice");
  eq([b.count, b.passoCome, b.passo, pc.passoAParole(b.passo, b.passoCome)], [60, "tipo", [0, 0, 0], null], "binario in doppia: niente da dire");
  const ver = JSON.parse(readFileSync(join(HERE, "campioni", "ply-da-cloudcompare", "verita.json"), "utf8"));
  eq(ver["testo.ply"].passo_m, t.passo, "e la verità scritta dal generatore è quella letta");
});

test("⛔ 19/12 — il ritaglio esportato da un rilievo a passi grossi lo dice nella nota (i tre decimali non sono misurati)", () => {
  const pos = [0, 0, 0, 1, 1, 1], off = { x: 500000, y: 4500000, z: 300 };
  const fine = pc.testoRitaglio(pos, null, { offset: off, passo: null });
  eq(fine.nota, "", "un rilievo fine: nessuna nota");
  const grosso = pc.testoRitaglio(pos, null, { offset: off, passo: 10 });
  eq(grosso.nota, "Il rilievo d’origine distingue solo passi di 10 m: i tre decimali delle coordinate nel file non sono misurati.", "passi di 10 m: la nota");
  eq(grosso.testo, fine.testo, "e il FILE è lo stesso: nessuna riga di commento che i lettori non sanno saltare");
  eq([pc.testoRitaglio(pos, null, { offset: off, passo: 0.01 }).nota, pc.testoRitaglio(pos, null, { offset: off, passo: 0.1 }).nota], ["", ""], "fino a 10 cm compresi: niente (la stessa soglia di passoMassimo)");
  const due = pc.testoRitaglio(pos, null, { offset: off, step: 4, total: 8, passo: 0.5 });
  ok(/^Nel file ci sono i 2 punti mostrati: 1 ogni 4[^]*Il rilievo d’origine distingue solo passi di 0,5 m/.test(due.nota), "con il campionamento: le due note, una dopo l'altra — " + due.nota);
  ok(readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8").includes("testoRitaglio(pos, col, { passo:passoFile, assi:assiInDubbio, offset,"), "e il visore passa il passo del file aperto");
  // ⏱️ 19/12 mattina — e gli assi in dubbio: la nota lo dice, nel nome della riga che l'ha detto
  const pA = [1, 2, 3, 4, 5, 6];
  eq([pc.testoRitaglio(pA, null, { assi: "la coordinata Z vale circa 5.012.350 m: non è una quota" }).nota, pc.testoRitaglio(pA, null, { assi: "la terza colonna vale circa 500.075 m" }).nota, pc.testoRitaglio(pA, null, {}).nota, pc.testoRitaglio([], null, { assi: "la coordinata Z" }).nota],
    ["Gli assi del file d’origine non sono quelli di un rilievo (riga «Assi» del visore): nelle colonne X Y Z non ci sono est, nord e quota.", "Gli assi del file d’origine non sono quelli di un rilievo (riga «Colonne» del visore): nelle colonne X Y Z non ci sono est, nord e quota.", "", ""],
    "il ritaglio di un file con gli assi in dubbio lo dice nella nota (modello coricato, colonne senza nomi); senza, o senza punti, niente");
  ok(/Il rilievo d’origine distingue solo passi di 10 m[^]*Gli assi del file d’origine/.test(pc.testoRitaglio(pA, null, { passo: 10, assi: "la coordinata Z" }).nota), "e con il passo grosso le due note stanno insieme, il passo prima");
});

test("⛔ 19/12 — una virgola seguita da uno spazio separa: «500070.748, 4500050.634» non è più mille volte tanto", () => {
  /* Prima: con gli spazi la virgola era un decimale, quindi «500070.748, 4500050.634, 309.153» dava X = 500.070.748,
     «1.5, 2.5» dava 15 e 25, e «1,5; 2,5; 3,5» zero punti. Un decimale italiano non ha mai lo spazio dopo la virgola. */
  const primo = (t) => { const r = pc.parseXYZ(t); return [r.count, r.illeggibili, r.pos.slice(0, 3)]; };
  eq(primo("500070.748, 4500050.634, 309.153\n500075.2, 4500030.1, 308.273\n500080, 4500040, 310"), [3, 0, [500070.748, 4500050.634, 309.153]], "virgola e spazio in UTM");
  eq(primo("1.5, 2.5, 3.5\n4.25, 5.5, 6.75\n7, 8, 9"), [3, 0, [1.5, 2.5, 3.5]], "virgola e spazio con decimali");
  eq(primo("1,5; 2,5; 3,5\n4; 5; 6\n7; 8; 9"), [3, 0, [1.5, 2.5, 3.5]], "punto e virgola con gli spazi, decimali italiani");
  eq(primo("12,5 3,25 100,75\n13,5 4,25 101,75\n14 5 102"), [3, 0, [12.5, 3.25, 100.75]], "e il decimale italiano separato da spazi resta com'era");
  eq(primo("1.5,2.5,3.5\n4,5,6\n7,8,9"), [3, 0, [1.5, 2.5, 3.5]], "virgola senza spazi: com'era");
  const c = pc.parseXYZ("1.5, 2.5, 3.5, 200, 100, 50\n4, 5, 6, 1, 2, 3\n7, 8, 9, 4, 5, 6");
  eq(c.col.slice(0, 3).map((v) => Math.round(v * 255)), [200, 100, 50], "e il colore della riga a virgola e spazio arriva");
});

test("⛔ 19/12 — l'intestazione del topografo: Punto, Nord, Est, Quota (il PNEZD) si legge per nome, non per posizione", () => {
  /* Il PNEZD di Civil 3D: numero del punto, nord, est, quota, descrizione (documentazione Autodesk, letta nei risultati
     di ricerca). Prima: 2 punti su 3 (la descrizione con lo spazio spezzava la riga) e il NUMERO del punto in X;
     «Est (m), Nord (m)…» dava ZERO punti. */
  const primo = (t) => { const r = pc.parseXYZ(t); return [r.count, r.illeggibili, r.pos.slice(0, 3)]; };
  const V = [500070.748, 4500050.634, 309.153];
  eq(primo("Point,Northing,Easting,Elevation,Description\n1,4500050.634,500070.748,309.153,Ciglio fronte\n2,4500030.100,500075.200,308.273,Piede\n3,4500040,500080,310,CF"), [3, 0, V], "PNEZD inglese, descrizione con gli spazi");
  eq(primo("Punto;Est;Nord;Quota;Codice\n1;500070,748;4500050,634;309,153;CF\n2;500075,2;4500030,1;308,273;P\n3;500080;4500040;310;CF"), [3, 0, V], "italiano, punto e virgola, decimali con la virgola");
  eq(primo("Nome, Est (m), Nord (m), Quota (m)\nA, 500070.748, 4500050.634, 309.153\nB, 500075.2, 4500030.1, 308.273\nC, 500080, 4500040, 310"), [3, 0, V], "i nomi con l'unità fra parentesi");
  eq(primo("X, Y, Z\n1.5, 2.5, 3.5\n4, 5, 6\n7, 8, 9"), [3, 0, [1.5, 2.5, 3.5]], "«X, Y, Z» con lo spazio dopo la virgola (prima: 15 e 25, e una riga scartata)");
  eq(primo("N;X;Y;Z\n1;10;20;30\n2;11;21;31\n3;12;22;32"), [3, 0, [10, 20, 30]], "con X, Y e Z presenti vincono loro: la N qui è il numero del punto");
});

test("⛔ 19/12 — un file di punti SENZA intestazione nell'ordine del topografo: la terza colonna che non è una quota si dice", () => {
  const p = pc.parseXYZ("1,4500050.634,500070.748,309.153,CF\n2,4500030.1,500075.2,308.273,P\n3,4500040,500080,310,CF");
  eq(p.pos.slice(0, 3), [1, 4500050.634, 500070.748], "senza nomi l'ordine non si indovina: si legge per posizione");
  ok(/^la terza colonna vale circa 500\.075 m: non è una quota\. Se il file è nell’ordine punto, nord, est, quota/.test(pc.ordineDaControllare(p.pos)) && /Punto, Nord, Est, Quota/.test(pc.ordineDaControllare(p.pos)),
    "ma la terza colonna da mezzo milione si dice, col rimedio");
  eq(pc.ordineDaControllare(pc.parseXYZ("500070.748 4500050.634 309.153\n500075 4500030 308\n500080 4500040 310").pos), null, "una nuvola in UTM con la quota giusta: niente");
  eq(pc.ordineDaControllare(pc.parseXYZ("1 2 8848\n3 4 8000").pos), null, "fino a 10.000 m è una quota possibile");
  eq([pc.ordineDaControllare(null), pc.ordineDaControllare([])], [null, null], "senza punti, niente");
  const vis = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8");
  ok(vis.includes("const _ordine=ordineDaControllare(p.pos, { conNomi: !!p.conNomi }), _colonneIgnote=!!_ordine && !p.conNomi; if(_colonneIgnote) passoFile=null;") && vis.includes("_colonneIgnote ? null : passoAParole(p.passo, p.passoCome), _ordine);") && vis.includes(`+(ordine?'<div class="row"><span>'+(/^la terza colonna/.test(ordine)?'Colonne':'Assi')+'</span><b style="color:#ff9a70">'+escq(ordine)+'</b></div>':'')`),
    "il visore la mostra nel riepilogo di una nuvola, con la riga «Colonne» — e allora NON la precisione di colonne lette male");
  // ⏱️ 19/12 sera — con gli assi NOMINATI l'ordine non è in dubbio: una Z da milioni è un file con l'alto su un altro asse
  const yUp = "ply\nformat ascii 1.0\nelement vertex 2\nproperty float x\nproperty float y\nproperty float z\nend_header\n500070 309 -4500050\n500075 308 -4500030\n";
  const pY = pc.parsePLY(new TextEncoder().encode(yUp).buffer);
  eq([pY.conNomi, pc.parseXYZ("X Y Z\n1 2 3").conNomi, pc.parseXYZ("1 2 3").conNomi, pc.parseLAS(lasBuf([[500001.23, 5000002.5, 10.75]])).conNomi], [true, true, false, true], "i lettori dicono se le colonne hanno un nome: PLY sì, testo con X/Y/Z sì, testo nudo no, LAS sì (19/12 mattina: mancava)");
  const fY = pc.ordineDaControllare(pY.pos, { conNomi: true });
  ok(/^la coordinata Z vale circa 4\.500\.0[0-9]0 m: non è una quota\. Il file tiene l’alto su un altro asse \(Y in alto/.test(fY) && /riesportalo con Z in alto/.test(fY) && !/Nord|PNEZD|Punto/.test(fY),
    "con gli assi nominati la frase parla dell'asse in alto, non dell'ordine del topografo — " + fY);
  eq(pc.ordineDaControllare(pY.pos), pc.ordineDaControllare(pY.pos, { conNomi: false }), "senza l'opzione resta la frase di prima");
  ok(/^la terza colonna/.test(pc.ordineDaControllare(pY.pos)), "e senza nomi la frase resta quella sulle colonne");
  ok(/e qui si vede coricato: riesportalo con Z in alto$/.test(fY), "e dice che cosa si vede: il modello coricato");
  // ⏱️ 19/12 mattina — un glTF ha la regola opposta (Y in alto per specifica): la frase lo dice nel suo verso
  const fG = pc.ordineDaControllare([512345.678, 312.5, 5012345.678], { conNomi: true, gltf: true });
  ok(/^la coordinata Y vale circa 5\.012\.346 m: non è una quota\. Il glTF tiene l’alto su Y \(lo vuole la sua specifica\) e questo file è scritto con Z in alto, quindi qui si vede coricato: riesportalo con Y in alto$/.test(fG),
    "un glTF scritto con Z in alto: la frase nomina la Y e il rimedio nel verso del glTF — " + fG);
  eq(pc.ordineDaControllare([512345.678, 5012345.678, 312.5], { conNomi: true, gltf: true }), null, "un glTF in UTM con la quota giusta: niente");
  ok(/const _alto=ordineDaControllare\(\[offset\.x, offset\.y, offset\.z\], \{ conNomi:true, gltf:\/\\\.\(glb\|gltf\)\$\/i\.test\(fname\) \}\); assiInDubbio=_alto\|\|null;\n  afterPlace\([^\n]*_precisione, _alto\);/.test(vis),
    "il visore lo chiede anche ai MODELLI (OBJ e glTF), sul baricentro vero, e lo scrive nella riga «Assi»");
});

test("⛔ 19/12 — CloudCompare e le superfici: l'OBJ a dodici decimali non dice niente, il PLY in testo sì (10 m)", () => {
  const dir = join(HERE, "campioni", "ply-da-cloudcompare"), ver = JSON.parse(readFileSync(join(dir, "verita.json"), "utf8"));
  const o = pc.preShiftOBJ(readFileSync(join(dir, "mesh.obj"), "utf8"));
  eq(pc.passoAParole(o.passo, o.passoCome), null, "l'OBJ: dodici decimali, nessuna riga");
  const b = readFileSync(join(dir, "mesh_testo.ply")), p = pc.parsePLY(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  eq([p.facce, p.passoCome, p.passo], [ver["mesh_testo.ply"].facce, "testo", ver["mesh_testo.ply"].passo_m], "il PLY in testo: le facce della verità, e il nord (asse Z) a passi di 10 m");
  ok(/passi di 10 m \(asse Z del file\)/.test(pc.passoAParole(p.passo, p.passoCome)), "e il visore lo dice");
});

test("⛔ 19/12 — i punti del topografo salvati DA LIBREOFFICE (italiano): virgola o punto e virgola, descrizione con lo spazio", () => {
  /* `campioni/csv-da-libreoffice`: un foglio «Punto, Est, Nord, Quota, Descrizione» salvato da LibreOffice in italiano.
     Scrive il punto decimale col punto e virgola E con la virgola; con la virgola, «Ciglio fronte» porta uno spazio nella
     riga — che fino a stamattina faceva spezzare la riga sugli spazi e perdere il punto. */
  for (const f of ["punti_virgola.csv", "punti_puntoevirgola.csv"]) {
    const r = pc.parseXYZ(readFileSync(join(HERE, "campioni", "csv-da-libreoffice", f), "utf8"));
    eq([r.count, r.illeggibili, r.pos.slice(0, 3), r.pos.slice(6, 9)], [3, 0, [500000.123, 4500000.456, 305.789], [500001, 4500002, 306.5]],
      f + ": tre punti, nessuno scartato, est/nord/quota dai NOMI (il numero del punto non entra)");
  }
});

test("⛔ 19/12 — un file in UNICODE (UTF-16, «Testo Unicode» di Excel e LibreOffice) si legge come gli altri", () => {
  /* `testoDaByte`: la marca in testa dice UTF-16 (FF FE o FE FF); senza marca, UTF-8 rigoroso e poi Windows-1252. Prima un
     file UTF-16 dava 0 punti nel visore e colonne coi caratteri nulli nella legge di sito. */
  const u16 = (txt, be) => { const out = [be ? 0xfe : 0xff, be ? 0xff : 0xfe]; for (const ch of txt) { const c = ch.charCodeAt(0); out.push(...(be ? [c >> 8, c & 255] : [c & 255, c >> 8])); } return new Uint8Array(out); };
  eq([pc.testoDaByte(u16("X;è\n")), pc.testoDaByte(u16("X;è\n", true)), pc.testoDaByte(new TextEncoder().encode("\uFEFFX;è\n")),
      pc.testoDaByte(new Uint8Array([0x43, 0x69, 0x74, 0x74, 0xe0])), pc.testoDaByte(new ArrayBuffer(0)), pc.testoDaByte(null)],
    ["X;è\n", "X;è\n", "X;è\n", "Città", "", ""], "UTF-16 nei due versi, UTF-8 con la marca, Windows-1252, vuoto: tutti al loro testo");
  const D = join(HERE, "campioni", "csv-da-libreoffice"), buf = (f) => { const b = readFileSync(join(D, f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
  ok(new Uint8Array(buf("punti_unicode.txt"))[0] === 0xff && new Uint8Array(buf("punti_unicode.txt"))[1] === 0xfe, "il campione di LibreOffice è davvero UTF-16 con la marca FF FE");
  const r = lettore.leggiNuvola("punti_unicode.txt", buf("punti_unicode.txt"));
  eq([r.count, r.illeggibili, r.pos.slice(0, 3), r.pos.slice(6, 9), r.conNomi], [3, 0, [500000.123, 4500000.456, 305.789], [500001, 4500002, 306.5], true],
    "i punti del topografo in Unicode (tabulazione, testo fra virgolette): tre punti dai nomi, come la versione in UTF-8");
  const g = genesiData;
  {
    ok(g.testoDelFile === pc.testoDaByte, "Genesi legge i suoi CSV con la STESSA funzione del visore (un alias, non una copia)");
    const a = g._sitoParseCsv(g.testoDelFile(buf("sito_unicode.txt"))), w = g._sitoParseCsv(g.testoDelFile(buf("sito_windows1252.csv")));
    eq([a.intest, a.righe], [w.intest.map((h) => h.replace(/^\uFEFF/, "")), w.righe], "la legge di sito in Unicode dà le stesse colonne e le stesse righe della versione Windows-1252");
  }
});

test("⛔ 19/12 — un modello lungo più di 10 km è un modello in millimetri (o centimetri): si dice, nel visore e nel «Fronte 3D»", () => {
  const V = JSON.parse(readFileSync(join(HERE, "campioni", "mesh-da-trimesh", "verita.json"), "utf8"));
  const o = pc.preShiftOBJ(readFileSync(join(HERE, "campioni", "mesh-da-trimesh", V.mm.file), "utf8"));
  let mx = -Infinity, mn = Infinity; for (const l of o.shifted.split("\n")) if (/^v /.test(l)) { const x = +l.split(/\s+/)[1] + o.off.x; if (x > mx) mx = x; if (x < mn) mn = x; }
  eq(mx - mn, V.mm.larghezza_unita, "la parete di trimesh in millimetri è larga 42.000 unità (letta dal file, non dal generatore)");
  eq(pc.misuraDaControllare(mx - mn), "il modello è lungo 42.000 unità, e nessun rilievo di cava arriva a 10 km: se il file è in millimetri sono 42 m, se in centimetri 420 m — riesportalo in metri",
    "la frase, con le due letture");
  eq([pc.misuraDaControllare(10000), pc.misuraDaControllare(42), pc.misuraDaControllare(NaN), pc.misuraDaControllare(null)], [null, null, null, null],
    "fino a 10 km, o senza una lunghezza, niente");
  const vis = readFileSync(join(HERE, "../../genesi/nuvola-poc.html"), "utf8"), gen = readFileSync(join(HERE, "../../genesi/genesi.html"), "utf8");
  ok(vis.includes("misuraFile=misuraDaControllare(Math.max(bb.max.x-bb.min.x, bb.max.y-bb.min.y, bb.max.z-bb.min.z));")
    && vis.includes("const georef = (Math.abs(offset.x) > 10000 || Math.abs(offset.y) > 10000) && !misuraFile;")
    && vis.includes("const _georef = (Math.abs(offset.x) > 10000 || Math.abs(offset.y) > 10000) && !misuraFile;")
    && vis.includes("+(misuraFile?'<div class=\"row\"><span>Unità</span>"),
    "il visore scrive la riga «Unità» e non dice «metri reali» (riquadro e volume, una regola sola)");
  ok(gen.includes("{ const _mis=misuraDaControllare(W); if(_mis){ toast('Lettura mesh fallita: '+_mis+_notaScarti, 'err'); return; } }"),
    "e il «Fronte 3D» rifiuta il modello dicendo l'unità, come già sotto il metro");
});

console.log(`\nRisultato pointcloud: ${passed} passati, ${failed} falliti`);
if (failed) process.exit(1);
