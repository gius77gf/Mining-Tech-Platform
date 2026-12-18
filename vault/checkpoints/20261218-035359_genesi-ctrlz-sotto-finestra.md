# Checkpoint — 2026-12-18T03:53:59Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 8bfcf98b)

## Completato
- `apps/genesi/genesi.html`: l'annulla del Progetto 2D (`d2Undo`/`d2Redo` da tastiera) e quello della modellazione
  del fronte (`mdlUndo`/`mdlRedo`) tacciono quando c'è una finestra sopra (`_finestraSopraLaScena()`, la stessa
  domanda che i tasti della scena 3D fanno dal 09/12). Prima, Ctrl+Z dentro una delle cinque finestre del 2D, nella
  domanda del core o nella «Misura dalla foto» annullava la modifica del progetto dietro, senza farlo vedere.
- Banco nuovo `apps/deepwork-id/tests/browser/genesi-tasti-sotto-finestra.mjs` (15 prove, precondizioni dichiarate,
  «non misurato» esce 2), registrato in `tutti.mjs` con la controprova (7 KO attesi): 725 esecuzioni, 333 file.
- Sano 15/0 due volte; controprova 7 KO attesi, 2/2 difetti rimessi. Numeri propagati in DEVELOPMENT, STATO_PRODOTTO,
  DECISIONI_WEEKEND (solo il numero) e roadmap.

## Stato roadmap
Riga nuova in vault/ROADMAP_SETTIMANA.md, sopra quella della controprova del visore.

## Prossimo passo atomico
Il giro 42 (PID 2472, `$S/forzati/giro-genesi-42.log`, su d9ad443b) è ancora vivo: quando finisce, leggerlo con
`node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>` e scriverne la riga in roadmap (il solo KO atteso è
la controprova `--difetto=8`, già corretta in 8bfcf98b). Poi altre seconde passate sulla tastiera di Genesi: i tasti
della «Misura dalla foto» (+, −, Invio) e Ctrl+Y/Ctrl+Maiusc+Z/Cmd+Z sul 2D, mai premuti da un banco; poi righe aperte
di docs/RICERCA_CONTINUA_GENESI.md.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
