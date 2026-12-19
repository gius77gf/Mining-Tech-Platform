/* PREPARA — tre foto VERE di ghiaia con i grani contornati A MANO, per misurare il «Tocco» di Genesi (19/12).
   NON VA IN npm test: si lancia una volta sola, e i file che produce sono già qui.

   DA DOVE VENGONO. «ImageGrains 2.0 dataset», Mair e altri, Zenodo, DOI 10.5281/zenodo.17866827, licenza CC BY 4.0
   (letta sulla pagina del record il 19/12). Il pacchetto è un solo zip da 956 MB: `zipremoto.py`, qui accanto, legge
   il suo indice con richieste a intervalli e scarica SOLO i file chiesti (circa 3 MB invece di 956):
     python3 -I zipremoto.py "https://zenodo.org/api/records/17866827/files/IG2_data.zip/content" <cartella> estrai \
       APF_2/test/DS8-S2_3.jpg APF_2/test/DS8-S2_3_mask.tif \
       APF_2/test/deer_creek_004_0.jpg APF_2/test/deer_creek_004_0_mask.tif \
       PP/test/PYRA_4_T0.jpg PP/test/PYRA_4_T0_mask.tif
   Poi: node prepara.mjs <cartella>  → copia le tre foto così come sono e riscrive ogni maschera TIFF come
   `<nome>_mask.lab.gz`: 8 byte (larghezza, altezza, little-endian) e poi un intero a 32 bit per pixel, compresso.
   La maschera del pacchetto dà a ogni grano un numero suo (0 = nessun grano); qui non si cambia nessun numero.

   CHE COSA NON SONO. Ghiaia di fiume e di deposito, NON un cumulo di volata: grani arrotondati, colorati, spesso
   separati da ombre nette. Sono le foto vere più vicine a un cumulo che si possano scaricare con i contorni fatti a
   mano e una licenza che permette l'uso commerciale (la raccolta di cava degli Urali, `openpits asbestos`, sta su
   Mendeley dietro una verifica anti-automi: non si scarica da qui, e non la si aggira).

   PERCHÉ SERVE IL TIFF LETTO A MANO. Le maschere arrivano in tre forme (32 bit non compresse, 32 bit Zip con
   predittore, 16 bit LZW): le prime due le legge zlib di Node; la LZW la decodifica ImageMagick (`convert`), che a 16
   bit la riporta identica. Il Pillow del contenitore non si importa (`_imaging` mancante). */
import { readFileSync, writeFileSync, readdirSync, copyFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { inflateSync, gzipSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const QUI = dirname(fileURLToPath(import.meta.url)), SRC = process.argv[2];
if (!SRC) { console.error("uso: node prepara.mjs <cartella con i file estratti>"); process.exit(2); }
function leggiMaschera(f) {
  const b = readFileSync(f), le = b[0] === 0x49, u16 = (o) => le ? b.readUInt16LE(o) : b.readUInt16BE(o), u32 = (o) => le ? b.readUInt32LE(o) : b.readUInt32BE(o);
  const off = u32(4), n = u16(off), tag = {}, arr = {};
  for (let i = 0; i < n; i++) { const p = off + 2 + 12 * i, t = u16(p), ty = u16(p + 2), c = u32(p + 4);
    const sz = ty === 3 ? 2 : 4, dove = c * sz > 4 ? u32(p + 8) : p + 8;
    arr[t] = Array.from({ length: c }, (_, q) => sz === 2 ? u16(dove + 2 * q) : u32(dove + 4 * q)); tag[t] = arr[t][0]; }
  const W = tag[256], H = tag[257], bps = tag[258], comp = tag[259], pred = tag[317] || 1, lab = new Int32Array(W * H);
  if (comp === 5 && bps === 16) {
    const px = execFileSync("convert", [f, "-depth", "16", "-endian", "LSB", "gray:-"], { maxBuffer: 1 << 28 });
    for (let k = 0; k < W * H; k++) lab[k] = px.readUInt16LE(2 * k);
    return { W, H, lab };
  }
  if (comp !== 1 && comp !== 8) throw new Error(`${f}: compressione ${comp} non prevista`);
  const px = Buffer.concat(arr[273].map((o, q) => { const s = b.subarray(o, o + arr[279][q]); return comp === 8 ? inflateSync(s) : s; }));
  const by = bps / 8;
  for (let k = 0; k < W * H; k++) lab[k] = bps === 16 ? (le ? px.readUInt16LE(k * by) : px.readUInt16BE(k * by)) : (le ? px.readInt32LE(k * by) : px.readInt32BE(k * by));
  if (pred === 2) for (let y = 0; y < H; y++) for (let x = 1; x < W; x++) lab[y * W + x] = bps === 16 ? (lab[y * W + x] + lab[y * W + x - 1]) & 0xffff : (lab[y * W + x] + lab[y * W + x - 1]) | 0;
  return { W, H, lab };
}
for (const f of readdirSync(SRC).filter((x) => x.endsWith("_mask.tif"))) {
  const { W, H, lab } = leggiMaschera(join(SRC, f)), testa = Buffer.alloc(8);
  testa.writeUInt32LE(W, 0); testa.writeUInt32LE(H, 4);
  writeFileSync(join(QUI, f.replace(/\.tif$/, ".lab.gz")), gzipSync(Buffer.concat([testa, Buffer.from(lab.buffer)]), { level: 9 }));
  copyFileSync(join(SRC, f.replace(/_mask\.tif$/, ".jpg")), join(QUI, f.replace(/_mask\.tif$/, ".jpg")));
  console.log(`${f}: ${W}×${H}, grani ${new Set(lab).size - (lab.includes(0) ? 1 : 0)}`);
}
