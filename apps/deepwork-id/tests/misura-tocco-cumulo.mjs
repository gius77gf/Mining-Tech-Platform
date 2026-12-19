/* MISURA — QUANTO PRENDE BENE UN BLOCCO UN TOCCO SOLO, SU UN CUMULO SINTETICO (09/12). NON VA IN npm test:
   stampa e basta, non fallisce mai.
   Uso: node apps/deepwork-id/tests/misura-tocco-cumulo.mjs
   PERCHÉ ESISTE. La ricerca (`reports/Contorno assistito dei blocchi.md`) non ha trovato NESSUNA misura pubblicata di un
   metodo «un tocco, un blocco» su foto di cumulo. Questa misura non sostituisce una foto vera (che nel repository non
   c'è), ma ha una cosa che una foto vera non ha: la VERITÀ di ogni pixel. Il cumulo è un mosaico di celle di Voronoi
   (60 blocchi su 500×350 px), ognuna con una luce propria fra 110 e 200, un GRADIENTE di luce sulla faccia, una GRANA
   gaussiana per pixel e una FESSURA scura fra due blocchi. Si tocca il baricentro di ogni blocco con la tolleranza
   iniziale della pagina (18) e si conta: IoU ≥ 0,8 al primo tocco; «spezzato» (la proposta è pura ma prende poco: e
   quanti ne riprende «Più largo»); «fuso» (la proposta prende del vicino); «rifiutato».
   Misurato il 09/12 con `liscia` 0, 1, 2: senza lisciatura la grana σ=12 porta a ZERO blocchi buoni (IoU mediano
   0,28); con la media 3×3 e l'anello rimesso, 57 su 58; la media 5×5 comincia a FONDERE i blocchi. Da lì il
   predefinito `liscia: 1`. Il caso più difficile (grana 12, gradiente 20, fessura di un pixel) resta il limite
   dichiarato: circa due blocchi su tre al primo tocco, e una parte del resto con «Più largo».
   ⏱️ E LA TOLLERANZA INIZIALE, misurata il 09/12 con `--tol=` (buoni al primo tocco · spezzati · FUSI):
                             tol 14        tol 18        tol 22        tol 26        tol 30
     grana 12, grad 10       51 · 7 · 0    57 · 1 · 0    58 · 0 · 0    58 · 0 · 0    58 · 0 · 0
     grana 6,  grad 20       36 · 22 · 0   44 · 14 · 0   51 · 7 · 0    55 · 3 · 0    57 · 1 · 0
     grana 12, grad 20, f.1  31 · 28 · 1   39 · 19 · 2   40 · 8 · 6    29 · 6 · 14   24 · 1 · 10
   Resta 18, e la ragione va detta: alzandola si guadagna dove la luce cambia sulla faccia, ma i blocchi FUSI col vicino
   triplicano nel caso difficile — e un blocco fuso è il difetto peggiore dei due, perché sembra un blocco grande
   plausibile e gonfia la misura senza che nessuno se ne accorga, mentre uno spezzato si vede troppo piccolo. Su un
   cumulo sintetico non c'è abbastanza prova per spostarla: va rifatto su foto vere.
   ✅ 19/12: RIFATTO su foto vere (`misura-tocco-foto-vere.mjs`): ghiaia con i grani contornati a mano, 2% buoni al
   primo tocco contro il 98% di qui, e nessuna tolleranza fra 14 e 34 supera il 3%. Questo cumulo sintetico è quindi
   OTTIMISTA: la sua grana è rumore per pixel, quella vera è una tessitura. Decisione 118. */
import * as v from "../../genesi/genesi-data.js";
const _argL = process.argv.find((a) => a.startsWith("--liscia=")), LISCIA = _argL ? Number(_argL.split("=")[1]) : 1;   // --liscia=0|1|2
const _argT = process.argv.find((a) => a.startsWith("--tol=")), TOL = _argT ? Number(_argT.split("=")[1]) : 18;   // la tolleranza iniziale della pagina
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
function cumulo(W, H, n, rumore, gradiente, crepa) {
  const S = Array.from({ length: n }, () => ({ x: rnd() * W, y: rnd() * H, g: 110 + rnd() * 90, ax: gauss(), ay: gauss() }));
  const lab = new Int32Array(W * H), d = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let b1 = 1e18, b2 = 1e18, i1 = -1;
    for (let i = 0; i < n; i++) { const dd = (x - S[i].x) ** 2 + (y - S[i].y) ** 2; if (dd < b1) { b2 = b1; b1 = dd; i1 = i; } else if (dd < b2) b2 = dd; }
    const bordo = Math.sqrt(b2) - Math.sqrt(b1) < crepa;  // fessura scura fra due blocchi
    const k = y * W + x, s = S[i1];
    lab[k] = bordo ? -1 : i1;
    const g = bordo ? 35 + rnd() * 20 : s.g + gradiente * ((x - s.x) * s.ax + (y - s.y) * s.ay) / 40 + rumore * gauss();
    d[k * 4] = d[k * 4 + 1] = d[k * 4 + 2] = g; d[k * 4 + 3] = 255;
  }
  return { img: { data: d, width: W, height: H }, lab, S };
}
for (const [rumore, gradiente, crepa] of [[0, 0, 2], [6, 0, 2], [6, 10, 2], [12, 10, 2], [6, 20, 2], [12, 20, 1]]) {
  seed = 7;
  const W = 500, H = 350, n = 60, { img, lab, S } = cumulo(W, H, n, rumore, gradiente, crepa);
  const res = { buono: 0, spezzato: 0, fuso: 0, rifiuto: 0, iou: [] , conLargo: 0};
  for (let i = 0; i < n; i++) {
    let vera = 0, cx = 0, cy = 0; for (let k = 0; k < W * H; k++) if (lab[k] === i) { vera++; cx += k % W; cy += (k / W) | 0; }
    if (vera < 60) continue;
    cx = Math.round(cx / vera); cy = Math.round(cy / vera);
    if (lab[cy * W + cx] !== i) continue;
    const valuta = (tol) => { const r = v.regioneDaTocco(img, cx, cy, { tolleranza: tol, liscia: LISCIA }); if (!r.ok) return null;
      let inter = 0; for (let k = 0; k < W * H; k++) if (r.maschera[k] && lab[k] === i) inter++;
      return { iou: inter / (r.area + vera - inter), copre: inter / vera, puro: inter / r.area }; };
    let e = valuta(TOL);
    if (!e) { res.rifiuto++; continue; }
    res.iou.push(e.iou);
    if (e.iou >= 0.8) res.buono++; else if (e.puro < 0.8) res.fuso++; else { res.spezzato++; const e2 = valuta(TOL * 1.4); if (e2 && e2.iou >= 0.8) res.conLargo++; }
  }
  const m = res.iou.slice().sort((a, b) => a - b), med = m[m.length >> 1];
  console.log(`rumore ${rumore} grad ${gradiente} crepa ${crepa}: blocchi ${res.iou.length + res.rifiuto} · IoU≥0,8 al primo tocco ${res.buono} · spezzati ${res.spezzato} (di cui ripresi con «Più largo» ${res.conLargo}) · fusi ${res.fuso} · rifiutati ${res.rifiuto} · IoU mediano ${med.toFixed(2)}`);
}
