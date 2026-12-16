# Checkpoint — Genesi: l'OBJ grande letto una riga alla volta

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- `puntiOBJ` (vettori compatti, niente lista per vertice) e `preShiftOBJ` (si riscrivono solo i vertici): OBJ da
  78 MB, 3,7 → 2,2 s, tetto 500 → 450 MB. Identici al vecchio su 125 casi (`$S/nuvola-grande/confobj2.mjs`).
- Prova nuova in `run-pointcloud.mjs` (48), guardia che il vecchio sorgente fa cadere. Banchi OBJ verdi
  (fronte-importato, visore-gltf, visore-las, visore-ritaglio). Contatori 3.975.

## Prossimo passo atomico
Leggere `giro-genesi-24` (`$S/forzati/giro-genesi-24.log`, pid `$S/forzati/giro.pid`) con `leggi-giro.mjs` — KO
previsto su `genesi-colori-forzati` «pallini» (banco esteso dopo la partenza). Poi lettura del DXF grande nella pagina
(`dxfLeggi`): stessa domanda di memoria e tempo.

## Blocchi
Nessuno.
