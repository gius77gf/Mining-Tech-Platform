# Checkpoint — 2026-12-16T18:54:22Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
ce991ef3

## Completato
Genesi: il resoconto dell'import XML con avvisi resta in `#d2-xml-import-esito` (sotto il bottone, un avviso per riga,
svuotato da un import fallito). La riga del toast NON è toccata (aggancio di genesi-frasi-limite): il testo si legge
da `#toast` dopo averlo scritto. Banco nuovo genesi-xml-resoconto (porta 9573) registrato con controprova (2/2);
guardia run-kpi 3479 con controprova. Contatori: prove 3.992, asserzioni 4.888, esecuzioni 700, file di banco 321.

## Errore evitato
Ho modificato per sbaglio genesi-xml-campi-illeggibili.mjs mentre il giro 30 doveva ancora eseguirlo (una riga di
stampa, innocua): rimesso dal commit prima che il giro ci arrivasse (verificato: 0 occorrenze nel registro).

## Stato
giro-genesi-30 in corso su 470f3d90 (pid 29267).

## Prossimo passo atomico
Stesso problema del toast lungo sull'import della volata JSON (#fileIn): misurare la lunghezza del messaggio con un
file rovinato (spalla, profilo, posizione) e, se supera ~150 caratteri con avvisi, stesso riquadro persistente
vicino al bottone «Importa» della schermata 3D. Poi leggere giro-genesi-30.
