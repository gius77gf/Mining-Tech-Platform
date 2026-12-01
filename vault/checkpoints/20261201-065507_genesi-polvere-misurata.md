# Checkpoint — 2026-12-01T06:55:07Z

## Tipo
unit-complete (misura, solo documenti)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 48382d3f, canarino del ciclo 06:48)

## Completato
- Il prossimo passo del checkpoint precedente era «prototipo in scratchpad della polvere che sfuma
  (soft particles)». Prima di scriverlo ho **misurato se il difetto c'è**: 18 scatti in qualità Piena con
  `apps/deepwork-id/tests/browser/genesi-scatti-sparo.mjs` (da terra, drone, laterale × 0,5 · 0,9 · 1,3 ·
  2,2 · 3,5 · 8 s). **Nessun taglio netto della polvere contro suolo o roccia**: le due correzioni del 29/11
  (`sbuffoComePalla`: sbuffi spinti verso chi guarda e svaniti sotto i 9 m) fanno già l'effetto che la
  ricerca chiedeva. La dissolvenza vera costerebbe un secondo disegno della scena per fotogramma senza un
  difetto da togliere → **non è un lavoro da fare**.
- Corretta la riga in `docs/PIANO_FISICA_SPARO.md` (parte 2) e l'ordine della «lettura onesta», così la
  proposta non rinasce. Ciò che negli scatti NON sembra vero è altro: (a) getti dai colletti come fila di
  sbuffi tondi uguali (decisione 42); (b) dove la roccia atterra non nasce polvere (punto 7 della parte 1);
  (c) a 8 s una coltre crema uniforme copre il cumulo (`polvereNuvola`, taratura «osservato»). Tutte e tre
  aspettano il fondatore.
- ⚠️ Lezione pagata di nuovo: avevo riscritto in scratchpad uno strumento di scatti; quello di casa
  (`genesi-scatti-sparo.mjs`) c'era già e sapeva di più (contrassegno pid, regolatore della qualità
  spento con guardia). Rifatti gli scatti con quello.

## Stato roadmap
Fase 26/11 (solo Genesi): F1–F6, LAZ e DXF chiusi; si è al punto 4 (seconde passate). Decisioni aperte
per il fondatore: 42–47 (47 è quella che conta: come si muove la roccia).

## Prossimo passo atomico
Snap all'INCROCIO di due linee nella pianta 2D (voce «in parte» di G48 in docs/RICERCA_GENESI_CAD.md,
tabella del 30/11): `intersezioniDisegno(profilo, piede, tratti, vicino)` nel modulo — segmenti fra
vertici consecutivi leggibili, coppie solo fra segmenti vicini al cursore (il calcolo gira a ogni
movimento del mouse: filtro per riquadro allargato della tolleranza), paralleli scartati, un incrocio
che cade su un vertice resta un estremo. In `puntoSnapDisegno`: estremo → incrocio → medio, `tipo:
'incrocio'`; nella pagina (riga del disegno di `d2HoverSnap`) una X. Prototipo già provato in
scratchpad/inters/prova.mjs (7 casi). Poi prove in run-kpi, controprova, scatto.

## Blocchi
Nessuno. La scena 3D e la taratura restano ferme fino alla decisione 47.
