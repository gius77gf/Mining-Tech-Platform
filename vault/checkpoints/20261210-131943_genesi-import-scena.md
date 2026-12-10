# Checkpoint — 2026-12-10T13:19:43Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
dbd70d44 — Genesi: l'import di una volata dice quanti fori la scena 3D mostra davvero

## Completato
L'import `.volata.json` nel 3D diceva «180 fori» e la scena ne disegnava 24 su una fila, mescolando le sei file per
il profilo; un file da 3 fori diventava una scena da 6 in silenzio. `rigaDellaScena(fori, 6, 24)` nel modulo: la
prima fila (quella sul fronte) se il file ne dichiara più d'una, il numero stretto 6–24, una `nota` in italiano
(null se la scena è il file). La pagina la usa per `P.fori`, per il profilo dei fori e nel messaggio. run-kpi 3376
(+1, tre controprove su worktree), `genesi-import-fuori-limite` 12/12 (+3), controprova 4/4. Copertura
genesi-data 300/300, condivise 474/474.

## Il giro del browser su 3a7b1ed8 (registro2.log) — letto con leggi-giro
Arrivato in fondo: 503 passate, **240 banchi a posto, 3 da guardare, 0 righe «non ho guardato»**. Le 3 sono tutte
mie e spiegate, NON difetti: `genesi-scheda-foro-numeri · controprova` e `genesi-documenti-che-escono` (sana e
controprova) sono stati modificati mentre il giro girava, e il giro lancia i banchi dalla cartella viva contro la
copia vecchia del prodotto — le domande nuove (4quater, il messaggio dell'export) e le iniezioni riancorate non
trovano il codice nuovo. Lanciato subito dopo un giro mirato su HEAD (dbd70d44), `registro3.log`, pid 24661,
46 passate sulle superfici toccate oggi.

## Verifiche
giro-node 47/47, asserzioni 4729; numeri-nei-documenti 45/0.

## Prossimo passo atomico
1. Leggere `registro3.log` quando finisce (`leggi-giro.mjs`): atteso 0 KO veri.
2. Unità dopo: altri casi limite dell'import del 3D — un file con `fila` su alcuni fori e non su altri (oggi
   `rigaDellaScena` prende solo quelli della prima fila: quelli senza fila spariscono — misurare se un file vero
   può avere questa forma prima di cambiare niente); e il ritardo/direzione ricavati da TUTTI i fori mentre la
   scena mostra solo la prima fila.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
