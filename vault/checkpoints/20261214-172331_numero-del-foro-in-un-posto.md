# Checkpoint — il numero di un foro si decide in un posto solo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- Quattordici copie della regola «ordine di sparo + 1, se no posizione + 1» (11 nella pagina, 3 nel modulo, tutte con
  `seq != null`) sostituite da `numeroForo` (che usa `Number.isInteger`). Sul piano XML un ordine rovinato dava
  `seq="31"` / `seq="NaN"`; latente a schermo perché l'ordine viene sempre ricalcolato intero.
- Prove (+2, 3400 in run-kpi): nessuna copia nel sorgente; il piano XML numera come lo schermo (fori 6-7-8, perché con
  0-1-2 le due regole coincidono). Controprove 3/3 su worktree.
- Residuo dichiarato: con UN ordine rovinato la posizione di ripiego può coincidere col numero di un altro foro.
- Banchi verdi: ispettore 11, scheda al foro 13, colonna incollata 7, documenti 109, fori che si toccano 6,
  allineamento 16, caselle allineate 4. iniezioni-fresche 1199/1199. giro-node 47/0, numeri 45/0.
- Numeri: 3.908 prove, 4783 asserzioni.

## Prossimo passo atomico
Cercare altre regole di Genesi ricopiate a mano nella pagina mentre il modulo le ha già (la stessa domanda di oggi):
per ogni `export function` di `genesi-data.js` usata dalla pagina, cercare nella pagina un'espressione che ne rifà il
corpo. Candidati da guardare per primi: i formati dei numeri (`gfix`/`gnum` contro `toFixed` scritti a mano nelle
frasi), il plurale (`plurale`/`conta` contro `n===1?…:…`), la distanza fra due fori (`Math.hypot(...mx...my)`).

## Blocchi
- Rosa di decisioni al fondatore (65, 49, 50, 46, 87, 43): nessuna risposta.
- 34 (gltfpack).
