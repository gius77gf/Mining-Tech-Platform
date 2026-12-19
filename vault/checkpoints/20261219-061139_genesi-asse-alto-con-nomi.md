# Checkpoint — Genesi: con i nomi degli assi, una Z da milioni è l'alto sbagliato

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 7b40fb9b — insieme all'unità della soglia a 10 cm
(checkpoint `20261219-060325_genesi-soglia-passo-10cm.md`, scritto prima e committato qui)

## Completato
- Il giro 52 è stato fermato (283 passate, 1 KO vero: quello del ritaglio, chiuso dall'unità della soglia).
- `genesi-visore-precisione` esteso (sezione 3: la superficie `mesh_testo.ply` di CloudCompare) e, provandolo, trovato
  un difetto vero: la parete Y-in-alto faceva dire «Colonne … Punto, Nord, Est, Quota» e zittiva la «Precisione».
- `pointcloud.js`: parseXYZ (`conNomi: !!mappa`, due ritorni), parsePLY e parseLAS (`conNomi: true`);
  `ordineDaControllare(pos, { conNomi })` con la frase sull'asse in alto.
- `nuvola-poc.html` `placeCloud`: `_colonneIgnote = !!_ordine && !p.conNomi` decide se zittire precisione e `passoFile`.
- Prove: run-pointcloud 74/0, run-kpi 3490/0; banco `genesi-visore-precisione` 9/0, controprova 9/9 iniezioni,
  7/7 righe mirate (uscita 0).

## Prossimo passo atomico
Lanciare il giro 53 (`tutti.mjs --solo=genesi-`) su questo commit e leggerlo con `leggi-giro.mjs`; nel frattempo
riprendere le righe aperte di `docs/RICERCA_CONTINUA_GENESI.md` (seconde passate: premere i bottoni che producono file).

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
