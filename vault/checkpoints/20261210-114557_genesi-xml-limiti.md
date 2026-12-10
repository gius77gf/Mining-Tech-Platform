# Checkpoint — genesi, il piano XML dice i valori fuori dai limiti

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
41dce6b0

## Completato
- Import del piano XML nel 2D: otto valori di progetto stretti ai limiti ora detti (`_stringi` locale). Banco
  `genesi-import-fuori-limite` 9/9, controprova a tre difetti, stabile due volte di fila (attese sul messaggio invece
  di attese fisse). Giro node 47/47.
- Giro dei banchi di Genesi su 3a7b1ed8 in corso: 121/243, 0 KO veri.

## Prossimo passo atomico
Quando il giro su 3a7b1ed8 finisce: leggerlo con `leggi-giro.mjs`. Poi un giro mirato sulla copia di HEAD per i banchi
che toccano le parti cambiate dopo 3a7b1ed8: `tutti.mjs --solo=genesi-import,genesi-innesco-xml,genesi-piano-innesco,genesi-frasi-limite,genesi-foro-per-foro`.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
