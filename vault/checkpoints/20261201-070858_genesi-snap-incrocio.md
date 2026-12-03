# Checkpoint — 2026-12-01T07:08:58Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 535ef0c2)

## Completato
- **Aggancio all'INCROCIO di due linee nella pianta 2D** (voce «in parte» di G48, tabella del 30/11 in
  docs/RICERCA_GENESI_CAD.md, ora aggiornata).
  - Modulo: `intersezioniDisegno(profilo, piede, tratti, vicino)` — segmenti fra vertici consecutivi leggibili;
    un incrocio che cade esattamente su un vertice non si conta (è un estremo); paralleli e sovrapposti
    nessuno; `vicino` tiene solo i segmenti il cui riquadro allargato contiene il cursore (la pagina lo chiede
    a ogni movimento del mouse: mille segmenti restano sotto il millisecondo invece di ~500.000 coppie).
    `puntoSnapDisegno`: estremo → **incrocio** → medio, `tipo:'incrocio'`.
  - Pagina: nell'anteprima una **X** verde (cerchio = estremo, triangolo = medio).
  - Prove: run-kpi +3 (3323); controprova a quattro iniezioni (tolto l'incrocio, tolto il filtro, tolta
    l'esclusione del vertice, paralleli che producono un punto): ognuna fa cadere almeno una prova.
  - Banco `genesi-snap-estremo.mjs`: +3 prove (disegna un tratto che taglia il bersaglio, anteprima
    «incrocio», click che aggancia al centimetro) e un'iniezione nuova; sano 13/13, controprova 5 KO
    voluti → uscita 0; scatto guardato (la X sta sull'incrocio).
  - Numeri: 3.825 prove, condivisi 440/440, `genesi-data.js` 266/266.

## Stato roadmap
Fase 26/11 solo Genesi, punto 4 (seconde passate). Decisioni aperte: 42–47 (47 = come si muove la roccia).

## Prossimo passo atomico
Snap alla **PERPENDICOLARE** (ultima voce CAD «in parte» che si fa senza scelte di prodotto; «centro» non ha
un soggetto, nella pianta non ci sono cerchi: gli archi DXF arrivano come polilinee). Con un tratto APERTO,
il piede della perpendicolare dall'ultimo punto del tratto a un segmento vicino al cursore:
`piedePerpendicolare(da, profilo, piede, tratti, vicino)` nel modulo, ordine estremo → incrocio →
perpendicolare → medio, segno nell'anteprima un angolo retto. Prima un prototipo in scratchpad; poi prove
in run-kpi, banco `genesi-snap-estremo.mjs` (stessa forma dell'incrocio), controprova, scatto.

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47.
