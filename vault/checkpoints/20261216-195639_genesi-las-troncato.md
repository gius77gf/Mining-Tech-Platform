# Checkpoint — 2026-12-16T19:56:39Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
32f6843d

## Completato
`parseLAS` (apps/genesi/pointcloud.js): rifiuta il LAS troncato (punti dichiarati > punti nel file) e l'intestazione
con scala zero/non finita o spostamento non finito; scala negativa accettata. run-pointcloud 52 (controprova 3/3);
genesi-visore-las 37/0 sul disco. Prove 3.995, asserzioni 4.893.

## Stato
giro-genesi-30 in corso su 470f3d90 (pid 29267).

## Prossimo passo atomico
Leggere giro-genesi-30 con leggi-giro.mjs appena finisce, poi giro-genesi-31 --solo=genesi- su HEAD.
