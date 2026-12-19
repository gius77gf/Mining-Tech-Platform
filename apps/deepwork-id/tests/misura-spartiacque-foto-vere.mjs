/* MISURA — UN'ALTERNATIVA AL «TOCCO»: FESSURE SCURE + DISTANZA + SPARTIACQUE, SULLE STESSE FOTO VERE (19/12).
   NON VA IN npm test: stampa e basta, non fallisce mai. È un PROTOTIPO di metodo, non codice di Genesi: la pagina
   non lo usa, e se lo userà è una scelta del fondatore (decisioni 111 e 118).
   Uso: node apps/deepwork-id/tests/misura-spartiacque-foto-vere.mjs [--c=20] [--h=2] [--rw=10] [--gap=40] [--minpx=150]
   IL METODO, quello classico dei programmi di frammentazione (WipFrag dal 1988, `reports/Contorno assistito dei
   blocchi.md`): (1) una FESSURA è un pixel più scuro di `c` della media della sua finestra (2·rw+1)²; le macchie
   scure isolate più piccole di `gap` pixel tornano roccia, perché una fessura vera è una rete lunga; (2) per ogni
   pixel di roccia, la DISTANZA dalla fessura più vicina (chamfer 3-4); (3) un MARCATORE per ogni massimo della
   distanza alto almeno `h` px sopra il suo intorno (h-massimi, per ricostruzione morfologica); (4) SPARTIACQUE sulla
   distanza rovesciata dai marcatori, solo nella roccia. Il tocco sceglie il pezzo in cui cade.
   Misurato il 19/12, sulle 21 foto del pacchetto alla scala della pagina (2.603 grani ≥ 150 px):
     Tocco di oggi, tol 18 / 26:                         2% / 4% buoni al primo tocco · sui grani ≥ 2000 px 6%
     questo, c 20 h 2 rw 10:                             10% · sui grani ≥ 2000 px 20%
     questo, con le macchie < 40 px tolte:               12%
   Cioè cinque volte meglio, e comunque UN GRANO SU OTTO. Due cose provate e scartate, perché nessuno le rifaccia:
   la fusione dei pezzi per forza del bordo (spartiacque sul gradiente, poi si uniscono i vicini dal bordo più debole)
   dà 0–2 buoni su 495 per ogni σ 1,5–6 e soglia 2–20: a catena unisce mezza foto in un pezzo solo; e alzare la
   lisciatura o la soglia delle macchie peggiora (gap 400: 9%, fusi 71%). Su granito maculato le macchie scure
   della pietra sono fessure per qualunque soglia locale: lì un metodo per luminosità non basta, ed è il posto in cui
   un modello addestrato (strada (c) della decisione 111) dovrebbe dimostrare qualcosa — su queste stesse foto.
   Sulle tre foto qui dentro: 17% (il Tocco di oggi 6%). E il RIGHELLO si prova da sé: `--verita` dà al giudizio i
   contorni fatti a mano al posto della proposta, e deve rispondere 100% buoni (misurato: 495 su 495). */
import { haConvert, coppie, grani, giudica } from "./campioni/foto-ghiaia-imagegrains/leggi.mjs";
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.split("=")[1] : d; };
const C = Number(arg("c", "20")), HM = Number(arg("h", "2")), RW = Number(arg("rw", "10")), GAP = Number(arg("gap", "40")), MINPX = Number(arg("minpx", "150")), VERITA = process.argv.includes("--verita");
if (!haConvert()) { console.log("⛔ manca ImageMagick (`convert`): senza, i JPEG non si leggono e questa misura non si fa."); process.exit(0); }
const vicini = (k, W, H) => { const x = k % W, y = (k - x) / W; return [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, y > 0 ? k - W : -1, y < H - 1 ? k + W : -1]; };
function mediaBox(a, W, H, r) {
  const I = new Float64Array((W + 1) * (H + 1)), o = new Float32Array(W * H);
  for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) { s += a[y * W + x]; I[(y + 1) * (W + 1) + x + 1] = I[y * (W + 1) + x + 1] + s; } }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const x0 = Math.max(0, x - r), x1 = Math.min(W, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(H, y + r + 1);
    o[y * W + x] = (I[y1 * (W + 1) + x1] - I[y0 * (W + 1) + x1] - I[y1 * (W + 1) + x0] + I[y0 * (W + 1) + x0]) / ((x1 - x0) * (y1 - y0)); }
  return o;
}
function segmenta(img) {
  const W = img.width, H = img.height, d = img.data, lum = new Float32Array(W * H);
  for (let k = 0; k < W * H; k++) lum[k] = 0.299 * d[4 * k] + 0.587 * d[4 * k + 1] + 0.114 * d[4 * k + 2];
  const ls = mediaBox(lum, W, H, 1), loc = mediaBox(lum, W, H, RW), roccia = new Uint8Array(W * H);
  for (let k = 0; k < W * H; k++) roccia[k] = ls[k] >= loc[k] - C ? 1 : 0;
  const vis = new Uint8Array(W * H);                                     // le macchie scure isolate tornano roccia
  for (let k = 0; k < W * H; k++) if (!roccia[k] && !vis[k]) { const comp = [k]; vis[k] = 1;
    for (let q = 0; q < comp.length; q++) for (const r of vicini(comp[q], W, H)) if (r >= 0 && !roccia[r] && !vis[r]) { vis[r] = 1; comp.push(r); }
    if (comp.length < GAP) for (const p of comp) roccia[p] = 1; }
  const D = new Float32Array(W * H); for (let k = 0; k < W * H; k++) D[k] = roccia[k] ? 1e9 : 0;     // chamfer 3-4
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (!D[k]) continue; let m = D[k];
    if (x > 0) m = Math.min(m, D[k - 1] + 3); if (y > 0) { m = Math.min(m, D[k - W] + 3); if (x > 0) m = Math.min(m, D[k - W - 1] + 4); if (x < W - 1) m = Math.min(m, D[k - W + 1] + 4); } D[k] = m; }
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const k = y * W + x; if (!D[k]) continue; let m = D[k];
    if (x < W - 1) m = Math.min(m, D[k + 1] + 3); if (y < H - 1) { m = Math.min(m, D[k + W] + 3); if (x < W - 1) m = Math.min(m, D[k + W + 1] + 4); if (x > 0) m = Math.min(m, D[k + W - 1] + 4); } D[k] = m; }
  const Q = new Int32Array(W * H); let mq = 0; for (let k = 0; k < W * H; k++) { Q[k] = Math.round(Math.min(D[k], 3000) / 3 * 4); if (Q[k] > mq) mq = Q[k]; }
  const hq = Math.round(HM * 4), rec = new Int32Array(W * H), sec = Array.from({ length: mq + 1 }, () => []);
  for (let k = 0; k < W * H; k++) { rec[k] = Math.max(0, Q[k] - hq); sec[rec[k]].push(k); }
  for (let lv = mq; lv >= 0; lv--) { const b = sec[lv]; while (b.length) { const k = b.pop(); if (rec[k] !== lv) continue;   // ricostruzione di Q-h sotto Q
    for (const n of vicini(k, W, H)) if (n >= 0) { const v = Math.min(lv, Q[n]); if (v > rec[n]) { rec[n] = v; sec[v].push(n); } } } }
  const lab = new Int32Array(W * H); let n = 0;
  for (let k = 0; k < W * H; k++) if (roccia[k] && !lab[k] && Q[k] > 0 && Q[k] - rec[k] >= hq) { n++; const st = [k]; lab[k] = n;
    while (st.length) for (const q of vicini(st.pop(), W, H)) if (q >= 0 && !lab[q] && roccia[q] && Q[q] - rec[q] >= hq) { lab[q] = n; st.push(q); } }
  const s2 = Array.from({ length: mq + 1 }, () => []), inCoda = new Uint8Array(W * H);
  for (let k = 0; k < W * H; k++) if (lab[k]) for (const q of vicini(k, W, H)) if (q >= 0 && !lab[q] && roccia[q] && !inCoda[q]) { inCoda[q] = 1; s2[Q[q]].push(q); }
  for (let lv = mq; lv >= 0; lv--) { const b = s2[lv]; while (b.length) { const k = b.pop(); let l = 0;
    for (const q of vicini(k, W, H)) if (q >= 0 && lab[q] > 0) { l = lab[q]; break; }
    if (!l) continue; lab[k] = l;
    for (const q of vicini(k, W, H)) if (q >= 0 && !lab[q] && roccia[q] && !inCoda[q]) { inCoda[q] = 1; s2[Math.min(lv, Q[q])].push(q); } } }
  return lab;
}
const T = { n: 0, buono: 0, spezzato: 0, fuso: 0, fessura: 0, iou: [] };
for (const c of coppie()) {
  if (!c.ok) { console.log(`${c.nome}: maschera e foto di misure diverse — saltata`); continue; }
  const reg = VERITA ? c.lab : segmenta(c.img), aree = new Map(); for (const r of reg) aree.set(r, (aree.get(r) || 0) + 1);
  let n = 0, buoni = 0;
  for (const g of grani(c.lab, c.W, c.H)) { if (g.pix.length < MINPX) continue; n++; T.n++;
    const r = reg[g.y * c.W + g.x]; if (!r) { T.fessura++; continue; }
    const e = giudica(g, (k) => reg[k] === r, aree.get(r)); T.iou.push(e.iou); T[e.esito]++; if (e.esito === "buono") buoni++; }
  console.log(`${c.nome} (${c.W}×${c.H}): grani ≥${MINPX} px ${n} · buoni al primo tocco ${buoni}`);
}
const m = T.iou.sort((a, b) => a - b), pc = (a) => T.n ? `${Math.round(100 * a / T.n)}%` : "—";
console.log(`TOTALE c ${C} h ${HM} rw ${RW} gap ${GAP}: grani ${T.n} · IoU≥0,8 al primo tocco ${T.buono} (${pc(T.buono)}) · spezzati ${T.spezzato} (${pc(T.spezzato)}) · fusi ${T.fuso} (${pc(T.fuso)}) · tocco su una fessura ${T.fessura} · IoU mediano ${m.length ? m[m.length >> 1].toFixed(2) : "—"}`);
