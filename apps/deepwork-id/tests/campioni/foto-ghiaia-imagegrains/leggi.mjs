/* LETTORE delle tre foto di ghiaia con i grani contornati a mano (19/12). NON VA IN npm test: è un aiuto delle due
   misure che le usano (`misura-tocco-foto-vere.mjs`, `misura-spartiacque-foto-vere.mjs`), scritto una volta sola.
   Le foto sono già al lato lungo ≤ 1000 px, cioè alla scala a cui la pagina di Genesi le analizza (`_fotoAnalisi`).
   I JPEG li decodifica ImageMagick (`convert`): Node da solo non li legge. */
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { gunzipSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
export const CARTELLA = dirname(fileURLToPath(import.meta.url));
export function haConvert() { try { execFileSync("convert", ["-version"]); return true; } catch { return false; } }
export function foto(f) {
  const [w, h] = execFileSync("identify", ["-format", "%w %h", f]).toString().trim().split(" ").map(Number);
  const raw = execFileSync("convert", [f, "-depth", "8", "rgba:-"], { maxBuffer: 1 << 28 });
  return { data: new Uint8ClampedArray(raw.buffer, raw.byteOffset, raw.length), width: w, height: h };
}
export function maschera(f) {
  const b = gunzipSync(readFileSync(f)), W = b.readUInt32LE(0), H = b.readUInt32LE(4);
  return { W, H, lab: new Int32Array(b.buffer.slice(b.byteOffset + 8, b.byteOffset + 8 + 4 * W * H)) };
}
/* ogni grano (id > 0) con i suoi pixel e il suo punto PIÙ INTERNO — il più lontano dal bordo, dove tocca una persona —
   calcolati in una passata sola (distanza a 4 vicini dal confine del proprio grano) */
export function grani(lab, W, H) {
  const pix = new Map(); for (let k = 0; k < W * H; k++) if (lab[k] > 0) { let g = pix.get(lab[k]); if (!g) pix.set(lab[k], (g = [])); g.push(k); }
  const dist = new Int32Array(W * H).fill(-1), coda = new Int32Array(W * H); let t = 0;
  for (let k = 0; k < W * H; k++) { if (lab[k] <= 0) continue; const x = k % W, y = (k - x) / W, id = lab[k];
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1 || lab[k - 1] !== id || lab[k + 1] !== id || lab[k - W] !== id || lab[k + W] !== id) { dist[k] = 0; coda[t++] = k; } }
  const meglio = new Map();
  for (let q = 0; q < t; q++) { const k = coda[q], x = k % W, id = lab[k], b = meglio.get(id); if (!b || dist[k] > b[1]) meglio.set(id, [k, dist[k]]);
    for (const n of [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W]) if (n >= 0 && n < W * H && lab[n] === id && dist[n] < 0) { dist[n] = dist[k] + 1; coda[t++] = n; } }
  return [...pix].map(([id, p]) => { const k = meglio.get(id)[0]; return { id, pix: p, x: k % W, y: Math.floor(k / W) }; });
}
export function coppie() {
  return readdirSync(CARTELLA).filter((f) => f.endsWith(".jpg")).sort().map((f) => {
    const img = foto(join(CARTELLA, f)), m = maschera(join(CARTELLA, f.replace(/\.jpg$/, "_mask.lab.gz")));
    return { nome: f, img, ...m, ok: m.W === img.width && m.H === img.height };
  });
}
/* il giudizio di una proposta (insieme di pixel `dentro(k)` di area `area`) contro il grano vero, come nel cumulo
   sintetico: buono IoU ≥ 0,8; fuso se più di un quinto della proposta è fuori dal grano; altrimenti spezzato */
export function giudica(g, dentro, area) {
  let inter = 0; for (const k of g.pix) if (dentro(k)) inter++;
  const iou = inter / (area + g.pix.length - inter);
  return { iou, esito: iou >= 0.8 ? "buono" : inter / area < 0.8 ? "fuso" : "spezzato" };
}
