# Checkpoint — 2026-12-15T13:26:21Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
7f927e51

## Completato
- Scheda di una volata di un foro: «Timing inter-foro» non si applica (azzurro, fuori dal conto); «Carica nel foro» non
  dice più «il più pieno è il foro 1». Prove sul sorgente; un'iniezione riancorata.
- Sonda di lettura della scheda (scratch `unforo/sonda.mjs`): apre una volata salvata, apre tutte le righe, legge il
  testo e scatta. Usata una volta, non promossa a banco.

## Stato roadmap
Seconde passate su Genesi: frasi da uno e righe che giudicano ciò che non c'è, sulla veste «un foro solo».

## Prossimo passo atomico
Stessa lettura della scheda sulla veste opposta: una volata dove NESSUN foro è verificabile per la capienza e la
griglia è a 2 file × 1 foro (una colonna sola): ci sono righe che dicono «in fila» o «tra i fori» con un foro per fila?
Usare la sonda con `perRow:1, file:2` e leggere tutte le righe.

## Blocchi
Decisioni aperte del fondatore: 99, 98, 92, 81, 65/49/50/46/87/43, 34.
