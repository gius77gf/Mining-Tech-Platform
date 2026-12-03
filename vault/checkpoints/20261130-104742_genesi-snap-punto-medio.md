# Checkpoint — 2026-11-30T10:47:42Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit dell'unità
2dec8e6b (prima: 5958e362)

## Completato
**Lo snap della pianta aggancia anche il PUNTO MEDIO di un segmento** (voce «in parte» G48 di
docs/RICERCA_GENESI_CAD.md, riga aggiornata).
- Modulo: `puntiMediDisegno` (segmenti fra vertici consecutivi LEGGIBILI; vertice illeggibile in mezzo = nessun
  segmento finto; lunghezza zero = nessun medio), `puntoSnapDisegno` (estremo prima, poi medio, `tipo` dichiarato).
  `estremiDisegno` non prende più una coordinata null/vuota per l'origine (`_verticeLeggibile`).
- Pagina: click e anteprima chiedono a `puntoSnapDisegno`; sul medio un triangolo vuoto invece del cerchio
  (scatto guardato: `<scratch>/medi/g.png`).
- run-kpi 3314 (+3), prova del collegamento più severa (nessuna chiamata diretta ai pezzi); controprova: tre difetti,
  tre prove cadute. Banco `genesi-snap-estremo` 10/0 (+2), iniezioni per file, controprova OK; `--scatto=`.
- Documenti: 3.816 prove, 4611 asserzioni, 436/436 condivisi.
- Tolti due file `.whl` (laspy, numpy) lasciati nella radice da un mio `pip download` di prova: non tracciati.

## Verifiche
- giro-node 47/0 letto prima del commit; numeri-nei-documenti 43/0.
- Giro mirato sulla copia di 2dec8e6b, 12 banchi della pianta (snap, tratti, ruota/scala, guida, selezione, rifletti,
  annulla, foglio, CSV, DXF): 25 banchi a posto, 0 da guardare, nessuna riga «non ho guardato».

## Prossimo passo atomico
1. Decisioni 42, 43, 44 aspettano il fondatore.
2. Seconda passata CAD, voce «rotate e scale: fatto per i tratti, non per i fori» (G57/G58): verificare per
   MECCANISMO se ruotare/scalare i fori selezionati è una scelta di prodotto (cambia la maglia progettata, e B/S
   derivati) — se sì, va in DECISIONI; se è solo uno strumento, prototipo in scratchpad di `foriRuotati` sul modello
   di `foriRiflessi`.

## Blocchi
Decisioni 28, 33–40, 42, 43, 44 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
