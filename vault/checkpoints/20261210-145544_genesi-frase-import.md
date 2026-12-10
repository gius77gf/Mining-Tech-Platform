# Checkpoint — 2026-12-10T14:55:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
d2fd1574 — Genesi: il messaggio dell'import a più file in una frase sola

## Completato
Guardato sul telefono il messaggio dell'import di una volata a 6 file: riscritto in una frase (146 → 104
caratteri), in `rigaDellaScena`. Il DXF importato nel 2D è stato controllato con la stessa domanda dei file che
entrano: legge solo i tratti, e lo dice già («i CIRCLE/TEXT dei fori non vengono importati») — niente da fare.

## Verifiche
giro-node 47/47; run-kpi 3379; `genesi-import-fuori-limite` 14/14, controprova 6/6.

## Prossimo passo atomico
Gli altri import di Genesi con la stessa domanda («che cosa del file non torna, e il messaggio lo dice?»): il CSV
del rilievo di deviazione (`rilievoDevFile`), l'onda (`sigFile`), la legge di sito (`sitoFile`), il consuntivo
di Campo (`riconCampoFile`). Per ognuno: cercare prima il banco che già lo preme (`grep -l <id> apps/deepwork-id/tests/browser/genesi-*.mjs`)
e guardare che cosa chiede, poi provare un file con righe illeggibili e uno con valori fuori scala.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
