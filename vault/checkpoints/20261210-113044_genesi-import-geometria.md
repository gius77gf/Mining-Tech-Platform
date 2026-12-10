# Checkpoint — genesi, l'import dice la geometria fuori dai limiti

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
f5ba7f63

## Completato
- Import `.volata.json`: anche spalla, interasse, diametro, borraggio, inclinazione fuori dai limiti sono detti; il
  diametro arrotondato non è accusato. Banco `genesi-import-fuori-limite` 6/6, controprova a due difetti. Giro node 47/47.

## Prossimo passo atomico
Import del piano XML nel 2D (`btn-innesco-xml-in`, vicino a `_inclPiano` in genesi.html): controllare se i valori di
progetto letti dal file (inclinazione, e gli altri) vengono stretti ai limiti in silenzio come nel 3D; se sì, stesso
messaggio, e un caso nel banco dell'import XML (cercare il banco con `btn-innesco-xml-in` o `fileXmlIn`).

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
Giro dei banchi di Genesi su 3a7b1ed8 in corso (registro2.log).
