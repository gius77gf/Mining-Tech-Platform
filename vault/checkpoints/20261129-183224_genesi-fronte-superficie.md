# Checkpoint — 2026-11-29T18:32:24Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
1488e6f7

## Completato
**Modalità di sparo, prima unità: il fronte si gonfia come una superficie.** In `renderSim` i pannelli non traslano più
in blocco: `dForo[i]` (rigonfiamento di ogni foro, a `det` per chi è già staccato) e `dLungo(fila, x)` interpolato
lungo la fila; ogni vertice del pannello si sposta di `dLungo` alla sua x (`userData.orig/baseZ/fila`, `filePannelli`).
Getter `scena3d.gonfio{coppie, scalinoMax}`: 0,44–0,76 → ≤ 0,06 m. Strumento scatti: `--sequenza=`, `--incl=`.
Scatti: `<scratch>/est/griglia-drone.png`, `griglia-terra.png` (4 modalità × 4 istanti), `griglia-fine.png`
(diagonale e V-cut ogni 150 ms), `bulge-cfr.png` (prima/dopo).
NON toccato: il ritardo di 0,45 s fra scoppio e distacco (`calibrazione.json`, «osservato»).
Trovato: `genesi-estraibili` perde i nomi dopo `new Map()` nella stessa dichiarazione (aggirato, da curare).

## Verifiche
- giro-node 47/0 letto prima del commit; sintassi 34/0; banco 21/0, controprova 18/18; sola iniezione 20/1;
  `genesi-inclinazione-3d` 4/0.

## Prossimo passo atomico
Modalità di sparo, seconda unità: guardare `griglia-terra.png` e `griglia-drone.png` per le differenze FRA modalità
che il disegno dovrebbe mostrare e non mostra — es. a 0,9 s le quattro modalità sono quasi identiche da terra (il
fronte diventa ovunque un muro di sassi); misurare per ogni modalità la frazione di fronte staccata a 0,55 / 0,7 / 0,85 s
e la direzione media dei sassi (`vx`) prima di decidere se è fisica (non si tocca) o disegno.
Poi: banchi mirati del 3D sul committato.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
