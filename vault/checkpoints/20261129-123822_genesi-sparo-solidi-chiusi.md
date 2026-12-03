# Checkpoint — 2026-11-29T12:38:22Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
3e08b13a

## Completato
**Estetica dello sparo, ottava parte: sassi e banco sono solidi chiusi.** `jitterGeo` estraeva lo spostamento per ogni
coordinata di ogni vertice; Box e Icosahedron hanno un vertice per faccia sugli spigoli → spigoli aperti. Bordi aperti
(un solo triangolo): sassi 60/60 ×3, banco 400/2750 → ora 0. Spostamento deciso una volta per posizione d'origine
(`Map` sulla posizione arrotondata a 0,1 mm); per i piani l'ordine delle estrazioni è identico (impronta delle
posizioni di suolo e parete nuova uguale prima e dopo). Getter `scena3d.solidi{sassi[], banco}`.
Misurato e lasciato: sassi sospesi sul pendio 1,5 % (≤ 12–16 cm).

Banco `genesi-sparo-cumulo-polvere`: **18** prove, controprova **15** iniezioni / 14 righe (OK, l'iniezione
`let d = null;` ridà la sequenza vecchia esatta: 60/60 e 400).

La conferma `tutti.mjs --solo=genesi-` (174 passate, ≈2 min l'una: oltre 3 ore) è stata fermata: tutti i KO letti
fino lì (13 passate) erano dentro controprove. Scelta: banchi MIRATI sul 3D dopo ogni unità, giro completo di Genesi
una volta a fine blocco (regola «il costo della verifica va a scaglioni»).

## Verifiche
- giro-node 47/0; sintassi 34/0; banco provato su copia contro il vero: sano 18/0, controprova OK 15/15;
- scatti: `<scratch>/est/p22/` e `<scratch>/est/sassi-schegge.png` (zoom prima/dopo a 1,8 s laterale).

## Prossimo passo atomico
1. Banchi mirati del 3D sul committato: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-camere-3d,genesi-mediana-nel-3d,genesi-modella-fronte-3d,genesi-muckshape-decking-null,genesi-pannello-3d,genesi-qualita-non-ferma,genesi-qualita-solo-nel-3d,genesi-ritardo-illeggibile,genesi-selezione-foro-3d,genesi-sparo-cumulo-polvere,genesi-struttura,genesi-timeline-play-scrub,genesi-xray-stem-null`
   e leggere le USCITE delle controprove.
2. Mandare al fondatore `<scratch>/est/sassi-schegge.png`.
3. Giro completo `--solo=genesi-` a fine blocco, da lasciar finire.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
