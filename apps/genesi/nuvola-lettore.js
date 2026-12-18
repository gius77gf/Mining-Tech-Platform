/* Deepwork Genesi — il lettore delle nuvole di punti, in un lavoratore a parte (16/12).
   ⛔ PERCHÉ. Una nuvola da drone di qualche milione di punti si legge in alcuni secondi sul computer e in decine sul
   telefono, e finché si leggeva nella pagina la pagina era FERMA: niente si muoveva, i tocchi non rispondevano, e
   Android propone di chiudere una pagina che non risponde. Qui dentro si fa la stessa identica lettura (le funzioni
   sono quelle di `pointcloud.js`, non una copia), e la pagina resta viva.
   Il protocollo: appena caricato il lavoratore dice «pronto» — la pagina gli manda il file SOLO dopo, così se il
   lavoratore non parte il file è ancora intero nella pagina e lo si legge lì, come prima. Poi per ogni file arriva
   { id, nome, buf } e torna { id, ok, p } oppure { id, ok:false, messaggio } con la stessa frase che il lettore
   avrebbe detto nella pagina. */
import { parseXYZ, parsePLY, parseLAS } from './pointcloud.js';

/* la stessa scelta del lettore che la pagina faceva in `loadFile`, una volta sola */
export function leggiNuvola(nome, buf) {
  const n = String(nome || '').toLowerCase();
  return (n.endsWith('.las') || n.endsWith('.laz')) ? parseLAS(buf)
    : n.endsWith('.ply') ? parsePLY(buf)
    : parseXYZ(new TextDecoder().decode(buf), undefined, { pts: n.endsWith('.pts'), xyzrgb: n.endsWith('.xyzrgb'), xyzn: n.endsWith('.xyzn') });
}

/* solo dentro un lavoratore (nella pagina e in `node` questo modulo esporta `leggiNuvola` e basta) */
const _qui = globalThis;
if (typeof _qui.WorkerGlobalScope === 'function' && _qui instanceof _qui.WorkerGlobalScope) {
  _qui.onmessage = (ev) => {
    const { id, nome, buf } = ev.data || {};
    try {
      /* (16/12, revisione) le liste tornano come vettori CEDUTI, non copiati: una lista di 2 milioni di numeri copiata
         alla pagina era di nuovo un blocco, e per un momento la memoria doppia */
      const p = leggiNuvola(nome, buf), cedi = [];
      if (p && p.pos && !ArrayBuffer.isView(p.pos)) { p.pos = Float64Array.from(p.pos); cedi.push(p.pos.buffer); }
      if (p && p.col && !ArrayBuffer.isView(p.col)) { p.col = Float64Array.from(p.col); cedi.push(p.col.buffer); }
      _qui.postMessage({ id, ok: true, p }, cedi);
    }
    catch (e) { _qui.postMessage({ id, ok: false, messaggio: String((e && e.message) || e) }); }
  };
  _qui.postMessage({ pronto: true });
}
