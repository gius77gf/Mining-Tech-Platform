/* MISURA — IL «TOCCO» DI GENESI SU FOTO VERE CON I GRANI CONTORNATI A MANO (19/12). NON VA IN npm test:
   stampa e basta, non fallisce mai.
   Uso: node apps/deepwork-id/tests/misura-tocco-foto-vere.mjs [--tol=18,26] [--liscia=1] [--minpx=150]
   Vuole ImageMagick (`convert`, `identify`) per decodificare i JPEG: Node da solo non li legge.
   PERCHÉ ESISTE. `misura-tocco-cumulo.mjs` misurava il Tocco su un cumulo SINTETICO e chiudeva con «va rifatto su
   foto vere». Questa lo rifà su tre foto di `campioni/foto-ghiaia-imagegrains/` (ImageGrains 2.0, CC BY 4.0: le
   fonti e il modo in cui sono state estratte sono in `prepara.mjs` lì dentro). Per ogni grano contornato a mano si
   tocca il suo punto PIÙ INTERNO (il più lontano dal bordo: dove tocca una persona) con le opzioni della pagina, e si
   conta come la misura sintetica: IoU ≥ 0,8 al primo tocco; «spezzato» (la proposta è pura ma prende poco, e quanti
   ne riprende «Più largo» = tolleranza ×1,4); «fuso» (prende del vicino); «rifiutato».
   ⚠️ NON SONO CUMULI DI VOLATA: ghiaia di fiume e di deposito. Il cumulo di cava vero con i contorni a mano non si
   scarica da qui (vedi `prepara.mjs`). Quindi il numero vale come «su roccia vera con la sua grana», non come «in cava».
   Misurato il 19/12, su 21 foto del pacchetto (2 per cartella di prova, 2.834 grani ≥150 px — queste tre sono un
   estratto) e poi su queste tre:
     21 foto, tol 18 liscia 1 (la pagina):  IoU≥0,8 al primo tocco   2% · spezzati 75% · fusi 21% · IoU mediano 0,35
     21 foto, solo grani ≥ 2000 px:                                    4% · spezzati 83% · fusi 13% · IoU mediano 0,38
     nessuna combinazione di tol 14–34 e liscia 1–4 supera il 3% sui 2.834 (si sposta solo l'errore fra spezzato e fuso)
      queste tre foto (495 grani): 6% · spezzati 70% · fusi 21%; sui grani ≥ 2000 px 19% (quasi tutti da PYRA_4_T0,
     la foto più facile; sulle due di fiume 0 su 35, e 0 su 128 contando i grani da 150 px)
  contro il 98% (57 su 58) del cumulo sintetico. La differenza ha un nome: sul sintetico la grana è rumore gaussiano
   per pixel, che una media 3×3 spegne; sulla pietra vera la grana è una TESSITURA — macchie e venature larghe più
   pixel — e la regione per luminosità si ferma sulla prima macchia. Il difetto che ne esce va nella direzione che
   nessuno vede: un blocco spezzato e accettato è un blocco misurato PIÙ PICCOLO, cioè un x50 più fine del vero. */
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { gunzipSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as v from "../../genesi/genesi-data.js";
const CAMP = join(dirname(fileURLToPath(import.meta.url)), "campioni", "foto-ghiaia-imagegrains");
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.split("=")[1] : d; };
const TOLS = arg("tol", "18,26").split(",").map(Number), LISCIA = Number(arg("liscia", "1")), MINPX = Number(arg("minpx", "150"));
try { execFileSync("convert", ["-version"]); } catch { console.log("⛔ manca ImageMagick (`convert`): senza, i JPEG non si leggono e questa misura non si fa."); process.exit(0); }
function foto(f) {
  const [w, h] = execFileSync("identify", ["-format", "%w %h", f]).toString().trim().split(" ").map(Number);
  const raw = execFileSync("convert", [f, "-depth", "8", "rgba:-"], { maxBuffer: 1 << 28 });
  return { data: new Uint8ClampedArray(raw.buffer, raw.byteOffset, raw.length), width: w, height: h };
}
function maschera(f) {
  const b = gunzipSync(readFileSync(f)), W = b.readUInt32LE(0), H = b.readUInt32LE(4);
  return { W, H, lab: new Int32Array(b.buffer.slice(b.byteOffset + 8, b.byteOffset + 8 + 4 * W * H)) };
}
function puntoInterno(lab, W, H, id, pix) {            // il più lontano dal bordo del grano (distanza a 4 vicini)
  const dist = new Int32Array(W * H).fill(-1), coda = []; let best = -1, bk = pix[0];
  for (const k of pix) { const x = k % W, y = (k - x) / W;
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1 || lab[k - 1] !== id || lab[k + 1] !== id || lab[k - W] !== id || lab[k + W] !== id) { dist[k] = 0; coda.push(k); } }
  for (let q = 0; q < coda.length; q++) { const k = coda[q], x = k % W;
    for (const n of [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W]) if (n >= 0 && n < W * H && lab[n] === id && dist[n] < 0) { dist[n] = dist[k] + 1; coda.push(n); if (dist[n] > best) { best = dist[n]; bk = n; } } }
  return [bk % W, Math.floor(bk / W)];
}
const files = readdirSync(CAMP).filter((f) => f.endsWith(".jpg")).sort();
const tot = Object.fromEntries(TOLS.map((t) => [t, { n: 0, buono: 0, spezzato: 0, fuso: 0, rifiuto: 0, conLargo: 0, iou: [] }]));
for (const f of files) {
  const img = foto(join(CAMP, f)), { W, H, lab } = maschera(join(CAMP, f.replace(/\.jpg$/, "_mask.lab.gz")));
  if (W !== img.width || H !== img.height) { console.log(`${f}: la maschera è ${W}×${H} e la foto ${img.width}×${img.height} — saltata`); continue; }
  const grani = new Map(); for (let k = 0; k < W * H; k++) if (lab[k] > 0) { let g = grani.get(lab[k]); if (!g) grani.set(lab[k], (g = [])); g.push(k); }
  const riga = Object.fromEntries(TOLS.map((t) => [t, { n: 0, buono: 0 }]));
  for (const [id, pix] of grani) {
    if (pix.length < MINPX) continue;
    const [cx, cy] = puntoInterno(lab, W, H, id, pix);
    for (const t of TOLS) {
      const T = tot[t], vera = pix.length;
      const valuta = (tol) => { const r = v.regioneDaTocco(img, cx, cy, { tolleranza: tol, liscia: LISCIA }); if (!r.ok) return null;
        let inter = 0; for (const k of pix) if (r.maschera[k]) inter++; return { iou: inter / (r.area + vera - inter), puro: inter / r.area }; };
      T.n++; riga[t].n++;
      const e = valuta(t);
      if (!e) { T.rifiuto++; continue; }
      T.iou.push(e.iou);
      if (e.iou >= 0.8) { T.buono++; riga[t].buono++; } else if (e.puro < 0.8) T.fuso++;
      else { T.spezzato++; const e2 = valuta(t * 1.4); if (e2 && e2.iou >= 0.8) T.conLargo++; }
    }
  }
  console.log(`${f} (${W}×${H}): grani ≥${MINPX} px ${riga[TOLS[0]].n} · buoni al primo tocco ` + TOLS.map((t) => `tol ${t}: ${riga[t].buono}`).join(" · "));
}
const pc = (a, b) => b ? `${Math.round(100 * a / b)}%` : "—";
for (const t of TOLS) { const T = tot[t], m = T.iou.slice().sort((a, b) => a - b);
  console.log(`TOTALE tol ${t} liscia ${LISCIA}: grani ${T.n} · IoU≥0,8 al primo tocco ${T.buono} (${pc(T.buono, T.n)}) · spezzati ${T.spezzato} (${pc(T.spezzato, T.n)}; ripresi con «Più largo» ${T.conLargo}) · fusi ${T.fuso} (${pc(T.fuso, T.n)}) · rifiutati ${T.rifiuto} · IoU mediano ${m.length ? m[m.length >> 1].toFixed(2) : "—"}`); }
