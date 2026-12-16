# Checkpoint — 2026-12-16T16:22:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
15bcaff3

## Completato
Genesi, visore nuvola: `parseXYZ` e `parsePLY` (apps/genesi/pointcloud.js) contano le righe / i vertici senza tre
coordinate leggibili (`illeggibili`, sempre presente); il vertice NaN del PLY non entra più nella scena; PLY tutto
vuoto → errore con frase. `nuvola-poc.html`: riga «Scartati» nel riepilogo (afterPlace ha il 9° argomento
`illeggibili`). Prova in run-pointcloud (50) con controprova su worktree 5/5. Banchi visore-lettore 9, rilievo 19,
ritaglio 9, las 37: verdi. Pagina vera guardata. Prove 3.985, asserzioni 4.878.

## Stato
giro-genesi-29 in corso su 055e86e5 (pid 17990, log scratchpad/forzati/giro-genesi-29.log): leggerlo SOLO con
leggi-giro.mjs quando finisce. Non toccare banchi esistenti finché gira.

## Prossimo passo atomico
Stessa prova sull'ultimo lettore di file di Genesi non ancora passato: il visore OBJ/GLB (mesh) — un OBJ con righe
«v» rovinate: che cosa fa three/OBJLoader e lo dice? Misurare prima con un file da 3 triangoli e un vertice «v 1 abc 3».
Poi leggere giro-genesi-29 con leggi-giro.mjs.
