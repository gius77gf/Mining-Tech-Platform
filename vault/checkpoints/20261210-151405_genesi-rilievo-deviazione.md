# Checkpoint — 2026-12-10T15:14:05Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
ea0b87c1 — Genesi: il riepilogo del rilievo di deviazione è della volata, non del file

## Completato
Il rilievo di deviazione importato (nessun banco lo premeva): media e massima includevano le righe senza foro nel
progetto («massima 0,71 m» da un foro 99 che non c'è). `burdenVeroDaRilievo` → `usate`; la pagina usa quelle; la
riga di testa dice «1 riga scartata» e «lasciato fuori dalla media». La vecchia prova di run-kpi pretendeva la forma
sbagliata (`csv.righe`): resa più giusta. Banco nuovo `genesi-rilievo-deviazione.mjs` (porta 9867, 5 prove,
controprova a due difetti), registrato in tutti.mjs (608 passate, 281 file).

## Verifiche
giro-node 47/47, asserzioni 4733; run-kpi 3379; numeri-nei-documenti 45/0.

## Prossimo passo atomico
Gli import rimasti con la stessa domanda: l'onda (`sigFile`, banco `genesi-signature-hole-file`), la legge di sito
(`sitoFile`, banco `genesi-frasi-limite`), il consuntivo di Campo (`riconCampoFile`, quattro banchi). Per ognuno:
leggere che cosa chiede il banco, poi premere l'import con un file che ha una riga di un foro/volata che non c'è e
una riga illeggibile, e guardare se il riepilogo li conta dentro (come era successo qui) e se i plurali tornano.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
