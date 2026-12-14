# Checkpoint — l'increspatura e la tinta del fronte del 3D escono dalla pagina

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `spostamentoNelMondo` e `tintaFronte` da `genesi.html` a `genesi-data.js` (blocco G7b), parola per parola; la pagina le
  importa, e non importa più `vnoise3` (non lo usa più).
- Prove in `run-kpi` (+2, totale 3394): superficie ripetibile, entro ±0,675, continua, in tre direzioni; tinta in (0,1],
  piano in cima intatto (in cresta e al piede), piede −16%, cresta −34% di blu, colature presenti ma non ovunque.
- Controprove su una worktree: 6 difetti, 6 cadute (la prova sul piano in cima è stata corretta: prima non cadeva).
- La prova «le funzioni salite sono USCITE dalla pagina» ora pretende l'import solo dai nomi che la pagina USA (prima
  contraddiceva «nessun import inerte»).
- Scena 3D identica pixel per pixel prima/dopo (0 su 786.432, a 0 e 1800 ms). Banchi 3D verdi.
- Numeri propagati: 3.902 prove, 4777 asserzioni, condivisi 500/500 (genesi-data 318/318), cantiere 108 su 186.
- giro-node 47/0, numeri 45/0.

## Prossimo passo atomico
Le altre «estraibili come sono» rimaste: `jitterGeo` e `worldJitter` scrivono in una geometria THREE (duck-typing:
`attributes.position.array` + `computeVertexNormals`) — valutare se portarle nel modulo con una geometria finta nelle
prove, o lasciarle dichiarandolo nello strumento; `_legendaRighe` vuole un contesto di tela (misura del testo). Poi le
100 «una o due variabili»: scegliere le più piccole che leggono solo `D2` e passarglielo.

## Blocchi
- Rosa di decisioni proposta al fondatore (65, 49, 50, 46, 87, 43): nessuna risposta ancora.
- 34 (gltfpack).
