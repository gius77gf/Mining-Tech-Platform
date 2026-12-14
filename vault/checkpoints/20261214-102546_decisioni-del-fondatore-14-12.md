# Checkpoint — 2026-12-14T10:25:46Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
2771aa61 — Genesi: i CSV per le persone si aprono in Excel con gli accenti giusti

## Completato (14/12, il fondatore: «approfondisci il quesito 1, per le altre procedi come meglio credi»)
- Quesito 1: il giro dei banchi del visore, fermato l'11/12, rifatto col suo permesso — 33 banchi a posto, 0 KO veri.
- `numeroScritto` (shared/): uno spazio dentro un numero vale solo fra gruppi di tre cifre (1cca729e).
- Decisione 96: una colonna incollata nella tabella dei fori riempie i fori sotto (1032d8e2, banco `genesi-tabella-incolla`).
- Decisione 94: la Home dice quando le volate salvate non si leggono e lascia scaricare il testo (dfee18e7, banco
  `genesi-home-illeggibili`).
- Decisione 36: marca UTF-8 sui quattro CSV per le persone; il punto nei decimali resta una domanda (2771aa61).
- Lasciate di proposito: 92 (tocca shared/ e le altre app), 93 e 95 (previsioni e verdetto della vibrazione: serve un sì
  esplicito, regola sulla sicurezza), 97 (lasciare com'è, la consigliata), la storia di git (irreversibile).
- `/ca-contro.log`: la cancellazione è fermata da un controllo di sicurezza (file nella radice del disco): resta al fondatore.

## Prossimo passo atomico
Decisione 34, meshopt: il decodificatore di three r160 è in scratchpad (`meshopt/x/package/examples/jsm/libs/
meshopt_decoder.module.js`, 24.850 byte, MIT). Per provarlo serve un GLB compresso scritto da un altro programma
(gltfpack): lanciarlo è stato bloccato — se il fondatore lo permette, creare il campione, copiare il decodificatore in
`apps/genesi/vendor/examples/jsm/libs/`, `setMeshoptDecoder` nel visore, toglierlo da `gltfNonLeggibile`, aggiungerlo a
`CORE` del worker, e il banco `genesi-visore-gltf` che lo apre davvero.

## Blocchi
Il campione meshopt (gltfpack) e `/ca-contro.log`.
