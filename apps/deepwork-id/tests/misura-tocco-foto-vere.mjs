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
   Misurato il 19/12, su 21 foto del pacchetto (2 per cartella di prova; queste tre sono un estratto), RIDOTTE come le
   riduce la pagina (lato lungo ≤ 1000 px): 2.603 grani ≥ 150 px.
     21 foto, tol 18 liscia 1 (la pagina):  IoU≥0,8 al primo tocco   2% · spezzati 75% · fusi 21% · IoU mediano 0,36
     21 foto, tol 26:                                                  4%
     21 foto, solo grani ≥ 2000 px:                                    6% · spezzati 82%
     nessuna combinazione di tol 14–34 e liscia 1–4 supera il 3% (misurata a piena risoluzione, 2.834 grani: si
     sposta solo l'errore fra spezzato e fuso)
     queste tre foto (495 grani): 6% · spezzati 70% · fusi 21%; sui grani ≥ 2000 px 19% (quasi tutti da PYRA_4_T0,
     la foto più facile; sulle due di fiume 0 su 35, e 0 su 128 contando i grani da 150 px)
  contro il 98% (57 su 58) del cumulo sintetico. La differenza ha un nome: sul sintetico la grana è rumore gaussiano
   per pixel, che una media 3×3 spegne; sulla pietra vera la grana è una TESSITURA — macchie e venature larghe più
   pixel — e la regione per luminosità si ferma sulla prima macchia. Il difetto che ne esce va nella direzione che
   nessuno vede: un blocco spezzato e accettato è un blocco misurato PIÙ PICCOLO, cioè un x50 più fine del vero. */
import * as v from "../../genesi/genesi-data.js";
import { haConvert, coppie, grani, giudica } from "./campioni/foto-ghiaia-imagegrains/leggi.mjs";
import { readFileSync } from "node:fs";
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.split("=")[1] : d; };
const TOLS = arg("tol", "18,26").split(",").map(Number), LISCIA = Number(arg("liscia", "1")), MINPX = Number(arg("minpx", "150"));
if (!haConvert()) { console.log("⛔ manca ImageMagick (`convert`): senza, i JPEG non si leggono e questa misura non si fa."); process.exit(0); }
const tot = Object.fromEntries(TOLS.map((t) => [t, { n: 0, buono: 0, spezzato: 0, fuso: 0, rifiuto: 0, conLargo: 0, iou: [] }]));
for (const c of coppie()) {
  if (!c.ok) { console.log(`${c.nome}: la maschera è ${c.W}×${c.H} e la foto ${c.img.width}×${c.img.height} — saltata`); continue; }
  const riga = Object.fromEntries(TOLS.map((t) => [t, { n: 0, buono: 0 }]));
  for (const g of grani(c.lab, c.W, c.H)) {
    if (g.pix.length < MINPX) continue;
    for (const t of TOLS) {
      const T = tot[t];
      const valuta = (tol) => { const r = v.regioneDaTocco(c.img, g.x, g.y, { tolleranza: tol, liscia: LISCIA }); return r.ok ? giudica(g, (k) => r.maschera[k], r.area) : null; };
      T.n++; riga[t].n++;
      const e = valuta(t);
      if (!e) { T.rifiuto++; continue; }
      T.iou.push(e.iou); T[e.esito]++;
      if (e.esito === "buono") riga[t].buono++;
      else if (e.esito === "spezzato") { const e2 = valuta(t * 1.4); if (e2 && e2.esito === "buono") T.conLargo++; }
    }
  }
  console.log(`${c.nome} (${c.W}×${c.H}): grani ≥${MINPX} px ${riga[TOLS[0]].n} · buoni al primo tocco ` + TOLS.map((t) => `tol ${t}: ${riga[t].buono}`).join(" · "));
}
/* ⏱️ 19/12 — TOCCHI IN FILA, COME NELLA PAGINA: si tocca ogni grano dal più grande, si tiene la proposta (semplificata
   a 1 px come la pagina), e un tocco che cade dentro un blocco già tenuto si rifiuta. Il doppio conteggio è la somma
   delle aree dei poligoni meno l'area della loro unione. Misurato prima della correzione: 19,9% dell'area contata due
   volte (29,6% con «Più largo» su ognuna); con `escludi` 0,0%. E l'x50 che ne esce, tenendo ogni proposta: sulle 21 foto
   del pacchetto, in mediana 0,80 del vero (17 foto su 21 sotto; da 0,24 a 2,08). Sulle tre qui dentro: 0,24 · 1,14 · 0,81. */
{ let somma = 0, unione = 0, nb = 0;
  const dEq = (A) => Math.sqrt(4 * A / Math.PI), rapporti = [];
  for (const c of coppie()) { if (!c.ok) continue; const blocchi = [], veri = [];
    for (const g of grani(c.lab, c.W, c.H).filter((g) => g.pix.length >= MINPX).sort((a, b) => b.pix.length - a.pix.length)) {
      if (blocchi.some((b) => v.puntoNelPoligono({ x: g.x + 0.5, y: g.y + 0.5 }, b))) continue;
      const r = v.regioneDaTocco(c.img, g.x + 0.5, g.y + 0.5, { tolleranza: TOLS[0], liscia: LISCIA, escludi: v.mascheraDaPoligoni(blocchi, c.W, c.H) });
      if (r.ok) { blocchi.push(v.semplificaPoligono(v.contornoDaMaschera(r.maschera, c.W, c.H), 1)); veri.push(dEq(g.pix.length)); } }
    for (const b of blocchi) somma += v.areaPoligono(b); unione += v.mascheraDaPoligoni(blocchi, c.W, c.H).reduce((s, x) => s + x, 0); nb += blocchi.length;
    // l'x50 (pesato in volume, `x50DaMisure`, come la pagina) dei blocchi tenuti contro quello dei contorni a mano degli STESSI grani
    const xT = v.x50DaMisure(blocchi.map((b) => dEq(v.areaPoligono(b)))), xV = v.x50DaMisure(veri);
    if (xT && xV) rapporti.push(`${c.nome.replace(/\.jpg$/, "")} ${(xT.x50 / xV.x50).toFixed(2).replace(".", ",")}`); }
  console.log(`  x50 se si tiene ogni proposta, diviso l'x50 dei contorni a mano degli stessi grani: ${rapporti.join(" · ")}`);
  console.log(`TOCCHI IN FILA tol ${TOLS[0]}: blocchi tenuti ${nb} · area contata due volte ${somma ? (100 * (somma - unione) / somma).toFixed(1) : "—"}%`); }
const pc = (a, b) => b ? `${Math.round(100 * a / b)}%` : "—";
for (const t of TOLS) { const T = tot[t], m = T.iou.slice().sort((a, b) => a - b);
  console.log(`TOTALE tol ${t} liscia ${LISCIA}: grani ${T.n} · IoU≥0,8 al primo tocco ${T.buono} (${pc(T.buono, T.n)}) · spezzati ${T.spezzato} (${pc(T.spezzato, T.n)}; ripresi con «Più largo» ${T.conLargo}) · fusi ${T.fuso} (${pc(T.fuso, T.n)}) · rifiutati ${T.rifiuto} · IoU mediano ${m.length ? m[m.length >> 1].toFixed(2) : "—"}`); }
/* ⏱️ 19/12 — IL CASO MIGLIORE: QUANTO OTTIENE CHI AGGIUSTA OGNI BLOCCO. Per ogni grano si provano TUTTE le tolleranze
   che «Più largo»/«Più stretto» sanno dare (lette da `_FOTO_TOL` della pagina, non ricopiate: inizio · passo^k, fra
   min e max) e si tiene quella che combacia di più col contorno a mano. È un limite SUPERIORE: chi usa la pagina non
   ha il contorno a mano per scegliere. Misurato il 19/12 sulle 21 foto del pacchetto (2.603 grani ≥ 150 px):
     IoU≥0,8 con la tolleranza migliore per ciascuno   9% (contro il 2% al primo tocco) · IoU mediano del migliore 0,53
     grani ≥ 2000 px                                  22% (121 su 562)
     pressioni che servivano, fra i buoni              0: 18 · 1: 60 · 2: 57 · 3: 53 · 4: 28 · 5: 17
     x50 (pesato in volume) dei migliori, diviso il vero: mediana 0,97; 5 foto su 21 sotto 0,9
   Sulle tre qui dentro: 18%, grani grandi 61 su 134, mediana x50 1,03. Cioè: aggiustare a mano sposta il numero, non
   cambia la conclusione — sulla roccia vera la regione per luminosità non trova il bordo del blocco. */
{ const pagina = readFileSync(new URL("../../genesi/genesi.html", import.meta.url), "utf8");
  const m = pagina.match(/_FOTO_TOL=\{\s*inizio:([\d.]+),\s*min:([\d.]+),\s*max:([\d.]+),\s*passo:([\d.]+)\s*\}/);
  if (!m) { console.log("⛔ CASO MIGLIORE: non trovo `_FOTO_TOL` nella pagina — la scala delle tolleranze non si legge, misura saltata."); }
  else { const [ini, mn, mx, ps] = m.slice(1).map(Number), scala = [ini];
    for (let t = ini / ps; t >= mn; t /= ps) scala.unshift(t); for (let t = ini * ps; t < mx; t *= ps) scala.push(t); if (scala.at(-1) < mx) scala.push(mx);
    let n = 0, buoni = 0, gN = 0, gB = 0; const passi = {}, iouM = [], rapp = [], i0 = scala.indexOf(ini);
    const dEq = (A) => Math.sqrt(4 * A / Math.PI);
    for (const c of coppie()) { if (!c.ok) continue; const migl = [], veri = [];
      for (const g of grani(c.lab, c.W, c.H)) { if (g.pix.length < MINPX) continue;
        let best = null, kB = -1;
        scala.forEach((t, k) => { const r = v.regioneDaTocco(c.img, g.x + 0.5, g.y + 0.5, { tolleranza: t, liscia: LISCIA }); if (!r.ok) return;
          const e = giudica(g, (q) => r.maschera[q], r.area); if (!best || e.iou > best.iou) { best = { iou: e.iou, area: r.area }; kB = k; } });
        n++; iouM.push(best ? best.iou : 0); if (g.pix.length >= 2000) gN++;
        if (best) { migl.push(dEq(best.area)); veri.push(dEq(g.pix.length)); }
        if (best && best.iou >= 0.8) { buoni++; passi[Math.abs(kB - i0)] = (passi[Math.abs(kB - i0)] || 0) + 1; if (g.pix.length >= 2000) gB++; } }
      const xM = v.x50DaMisure(migl), xV = v.x50DaMisure(veri); if (xM && xV) rapp.push(xM.x50 / xV.x50); }
    iouM.sort((a, b) => a - b); rapp.sort((a, b) => a - b);
    console.log(`CASO MIGLIORE (tolleranze ${scala.map((t) => t.toFixed(1).replace(".", ",")).join(" · ")}): grani ${n} · IoU≥0,8 con la migliore per ciascuno ${buoni} (${pc(buoni, n)}) · grani ≥2000 px ${gB} su ${gN} · IoU mediano ${iouM.length ? iouM[iouM.length >> 1].toFixed(2).replace(".", ",") : "—"} · pressioni ${JSON.stringify(passi)} · x50 migliore/vero, mediana sulle foto ${rapp.length ? rapp[rapp.length >> 1].toFixed(2).replace(".", ",") : "—"}`); } }
