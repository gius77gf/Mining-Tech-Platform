# Checkpoint — 2026-12-15T00:20:27Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
d58e3b58 — genesi: con la norma assente il CSV della scheda non scrive più «' @ 25 Hz»

## Completato
- `normaConFrequenza`: «norma non indicata @ 25 Hz» invece di « @ 25 Hz». Prova allargata, controprova, giro node 47/0.
- Sonda dei campi svuotati su CSV e foglio stampabile (`scratchpad/simperf/csv-vuoti.mjs`, `foglio-vuoti.mjs`):
  nessun altro numero costruito sul campo assente. I prezzi vuoti = zero sono una scelta dichiarata (lasciati).

## Prossimo passo atomico
1. `PPV_SENZA_SOGLIA.norma` dice «la normativa scelta non è fra le cinque che Genesi conosce» anche quando la norma
   NON C'È: distinguere assente («nessuna normativa è scelta») da sconosciuta in `ppvSenzaSoglia`, con prova e
   controprova; guardare chi legge `.che` (scheda, foglio, CSV).
2. Leggere `giro-genesi-9` quando finisce; poi portare avanti la cartella viva.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
