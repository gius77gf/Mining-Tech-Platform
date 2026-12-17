# Checkpoint — 2026-12-17T15:23:55Z

## Tipo
unit-complete (correzione)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
953eac67 (entrato rosso: `run-pointcloud` 54/1 e `numeri-nei-documenti` per conseguenza)

## Completato
- `run-pointcloud`: l'asserzione sulla chiamata ad `afterPlace` del visore pretende la forma nuova, con la riga «Colore».
  Giro `node` 47/0.
- Causa: commit legato al giro nello stesso comando, senza leggerne l'esito. D'ora in poi il commit è un comando a parte,
  dopo aver letto «0 caduti».

## Prossimo passo atomico
Quando il giro 37 finisce: `leggi-giro.mjs`, riga di roadmap, giro 38 su HEAD.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109, 110 in attesa del fondatore.
