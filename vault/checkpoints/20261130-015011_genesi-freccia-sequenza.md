# Checkpoint — 2026-11-30T01:50:11Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
a14546f6

## Completato
- **La freccia della sequenza nella pianta 2D**, sulla tela e sul foglio stampabile. `versoDellaSequenza(sequenza, dir)`
  nel modulo stabilisce due cose:
  - riga e diagonale vanno da un lato all'altro, verso destra se `dir` è diverso da 'dx';
  - V-cut e box vanno dal centro ai lati: freccia doppia col punto di partenza in mezzo e la scritta «sequenza di sparo:
    dal centro ai lati».
  La prova in `run-kpi` porta il totale a 3311 (3.813 in tutto). Controprova: con V-cut e box trattati come riga, la prova
  cade. Scatti in `<scratch>/est/pianta2/g.png`.
- **Decisione 43 allargata** con le frasi della scheda su V-cut e riga e con una ricerca di un agente (fonti citate,
  marcate letto / seconda mano), raccomandazione aggiornata.
- `genesi-estraibili.mjs`: la riga delle tre funzioni pure dice che sono salite nel modulo, invece di «0 … nessuna».

## Verifiche
- run-kpi 3311/0; giro-node 47/0 letto prima del commit; numeri-nei-documenti verde.
- Il giro completo di Genesi sta girando sul commit precedente (a14546f6, la camera del telefono), log in
  `<scratch>/est/giro-genesi2.log`.

## Prossimo passo atomico
1. Quando il giro su a14546f6 finisce, leggerlo con `leggi-giro.mjs`.
2. Banchi mirati sul commit di questa unità, che tocca la pianta 2D e il foglio stampabile: `genesi-foglio-pianta`,
   `genesi-foglio-in-cava`, `genesi-documenti-che-escono`, `genesi-burden-per-foro`, `genesi-struttura`.
3. Riepilogo al fondatore: decisioni 42 e 43; il compromesso della camera sul telefono; la freccia del V-cut e del box.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
