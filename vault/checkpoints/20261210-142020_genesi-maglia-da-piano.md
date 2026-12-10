# Checkpoint — 2026-12-10T14:20:20Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
75f7bfc8 — Genesi: l'import XML dice quale regola ha cambiato il numero dei fori

## Completato
Import del piano XML nel 2D provato con quattro piani scritti apposta (sonda `foto/s34.mjs` nello scratchpad):
il messaggio diceva già quando la pianta ha un altro numero di fori, ma la ragione era sempre «(almeno 3 per
fila)», anche quando il taglio veniva dai massimi (6 file, 30 per fila). `ragioneMagliaDaPiano(nFile, nFori)` nel
modulo la dice giusta; `null` quando la maglia è il file. run-kpi 3378, due controprove su worktree.

## Verifiche
giro-node 47/47, asserzioni 4731; numeri-nei-documenti 45/0; copertura genesi-data 302/302.

## Prossimo passo atomico
L'altra metà della stessa domanda sull'import XML: i tempi per foro (`<Delay>`) servono solo alla direzione, poi
la sequenza si ricalcola da HoleDelay/RowDelay/Sequence. Misurare con un piano scritto apposta in cui un foro ha
un ritardo «a mano» diverso dalla sequenza (o esportato da Genesi dopo aver dato un ritardo a mano a un foro, poi
reimportato): il foro lo perde? il messaggio lo dice? Prima la misura, poi semmai la correzione.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
