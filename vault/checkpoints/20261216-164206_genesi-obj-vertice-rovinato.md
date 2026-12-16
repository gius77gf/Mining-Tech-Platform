# Checkpoint — 2026-12-16T16:42:06Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
77bf4845

## Completato
Genesi, visore: `preShiftOBJ` (pointcloud.js) — vertice rovinato tenuto come «v 0 0 0», facce/linee/punti che lo
usano tolti (indici positivi e negativi), conta `verticiIlleggibili` e `facceTolte`; origine = primo vertice
leggibile. `puntiOBJ` conta `illeggibili`. nuvola-poc.html: placeMesh riceve gli scarti, riga «Scartati» con le
facce tolte, errore specifico se non resta nessuna faccia (guardia AGGIUNTA prima di quella vecchia, che resta
identica perché è l'aggancio della controprova di genesi-visore-gltf). Prova run-pointcloud (51), controprova su
worktree 6/6. Prove 3.986, asserzioni 4.879.

## Stato
giro-genesi-29 in corso su 055e86e5 (pid 17990): leggerlo SOLO con leggi-giro.mjs quando finisce.

## Prossimo passo atomico
Lettori di Genesi passati tutti alla prova «riga rovinata» (CSV sito, deviazione, onda, XML, volata JSON, DXF,
nuvole testo/PLY/OBJ). Resta il GLB: misurare un GLB con una posizione NaN (si costruisce con un accessorio float a
mano) — se dà «Dimensioni — × —» come l'OBJ, stessa cura in placeMesh contando i vertici NaN della geometria.
Poi leggere giro-genesi-29.
