# Checkpoint — 2026-12-06T02:23:19Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
84b1da53

## Completato
- Secondo passaggio sui file che escono da Genesi, aprendoli: censiti i nove export — tutti già premuti da almeno un
  banco del browser; mancavano all'appello senza browser solo XML d'innesco e DXF, ora in `documenti-dimostrazione`
  (207 documenti).
- `xmlPianoInnesco`: «1 valori del progetto NON sono leggibili» / «1 fori NON hanno» → singolare giusto, e i valori
  mancanti nominati col loro tag. Una prova di run-kpi pretendeva «1 valori» (blindava il difetto): corretta.
  Campioni XML rigenerati (expat). Controprova a mano: rimesso il plurale, cadono documenti-dimostrazione e run-kpi.
- Ritirato il cambio dell'etichetta DXF (numero invece di nome): il nome è una scelta provata da
  `dxf-nostro-da-cad`. Scritta la **decisione 87** (consigliata: numero col nome accanto).

## Prossimo passo atomico
Controllare se il fondatore ha risposto. Se no, continuare il secondo passaggio sui file che escono: aprire il
foglio stampabile (`foglioReportVolata`) e il CSV della scheda volata sulla veste «un foro solo» e «dove niente si
conta» con `node apps/deepwork-id/tests/documenti-dimostrazione.mjs --dimmi`, leggere le celle «tranquille» di
Genesi una per una (quale zero è misurato, quale no) e correggere quelle che spacciano per zero un dato assente.

## Blocchi
Decisioni del fondatore in attesa: 33, 65, 66, 80–87, LAZ (34).
