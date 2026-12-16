# Checkpoint — 2026-12-16T21:48:55Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
3bfd6b89

## Completato
preShiftOBJ: la passata che toglie le facce dei vertici rovinati ora va a scorrimento (indexOf), senza split delle
righe. Misurato (scratchpad/objmem): OBJ 74 MB, 1 vertice rovinato → 341→201 MB, 4,1→2,5 s, uscita identica.
Guardia in run-pointcloud (nessun «shifted.split(»). Il colonna-CSV della riconciliazione: provata e lasciata (shared/).

## Stato
giro-genesi-31 in corso su 3117fcae.

## Prossimo passo atomico
Leggere giro-genesi-31 con leggi-giro a fine giro (~23:35Z); poi lo spazio che non va a capo in
fraseCampiXmlIlleggibili (vedi il checkpoint precedente: prova run-kpi + regex del banco insieme).
