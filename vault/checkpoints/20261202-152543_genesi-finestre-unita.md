# Checkpoint — 20261202-152543 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
dd227b44

## Completato
Le cinque finestre di Genesi (Riconciliazione, Manda a Sentinella, foro singolo, Legge di sito, Confronto A/B) a 320
e 390 px, misurate col righello delle unità a capo (cima dell'unità contro fondo del numero): 3 casi veri.
- Riconciliazione, 320 px: «6,4 / mm/s» nella colonna «Prev.» (42,8 px). La colonna ora è `max-content`: 52,4 px, 0 a
  capo, nessuna cella sovrapposta, la griglia non trabocca; il campo «Reale» sporge 3,5 px nello spazio fra colonne
  (8 px), prima 0,5.
- Manda a Sentinella, 320 px: «@ 25 / Hz». Usa ora la stessa regola del foglio, esportata dal modulo
  (`normaSenzaACapo`, prima `_normaUnita` interna): una regola, due posti.
- Legge di sito, 390 px: «8 / ms.» in una frase fissa → `8&nbsp;ms`.
Dopo: 0 su 10 aperture, 0 errori di pagina. run-kpi 3342/0 (+1 prova sulla funzione esportata); documenti
ricontati (3.844 prove, 4654 asserzioni, genesi-data 276/276, condivisi 450/450); giro node 47/0.

## Prossimo passo atomico
Promuovere il righello delle finestre in un banco (come genesi-unita-a-capo, che oggi guarda solo il foglio):
estendere quel banco a una seconda sezione «le finestre», con le cinque aperture a 320/390 px e il denominatore
(parole e coppie), più un difetto in controprova (la colonna «Prev.» rimessa a minmax(0,.8fr)).

## Blocchi
Decisioni del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
