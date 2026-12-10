# Checkpoint — genesi, passo della griglia e etichette delle isocrone

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
6bea9627 (prima: 72693725, il passo della griglia «0,25»)

## Completato
- 72693725: il messaggio della griglia scriveva «passo 0.25 m» → `gfix`, «0,25». Prova in run-kpi.
- 6bea9627: le etichette delle isocrone non coprono i fori. `rettangoloRuotato` e `poligonoSovrapposto` nel modulo (con
  prove); dentro la pianta un posto libero se c'è, se no dove la curva tocca il fronte, appena sopra, evitando le due
  scritte del fronte misurate col loro font; frecce sotto, etichette sopra. Banco nuovo `genesi-isocrone-etichette`
  (18/18, controprova 8 KO), registrato (599 esecuzioni, 277 file). Sei banchi vicini 0 KO. Giro node 47/47 (4713).
- Guardato sullo scatto e misurato, NON toccato: a 390 px pezzi di isocrona isolati sotto la seconda fila — il campo si
  campiona su una griglia fissa di 8 px e il confine della zona «vicino ai fori» diventa una scala.

## Prossimo passo atomico
I pezzi isolati delle isocrone su una pianta stretta (`drawIsocrone2D`, `const gs=8`): misurare quanti segmenti stanno
in componenti con meno di 3 segmenti a 390 e 1366 px (intercettando `stroke` come fa `genesi-isocrone-etichette`), poi
provare in scratchpad un passo di campionamento legato alla scala (es. `gs` 4 sotto una certa larghezza) o lo scarto
dei frammenti corti, guardando lo scatto. Se non si riduce senza rovinare le curve, scriverlo e passare oltre.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
