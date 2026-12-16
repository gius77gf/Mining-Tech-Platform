# Checkpoint — 2026-12-16T18:35:19Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
a6af7a63

## Completato
Prova di andata e ritorno della legge di sito in run-kpi (3478): csvLeggeDiSito → _sitoParseCsv → _sitoMappaColonne →
numIt, più asserzione sul testo. Controprova 3/3. Nessun difetto di prodotto.
Aggiunta la riga d'indice delle voci aperte per la voce della decisione 106.

## Errore mio, da non ripetere
Il commit a6af7a63 (decisione 106) è entrato con la voce `- [ ]` senza la riga nell'indice: numeri-nei-documenti lo
prende, ma avevo lanciato il giro node PRIMA di scrivere la roadmap. Il giro va lanciato DOPO l'ultima modifica,
roadmap compresa. Questo commit lo ripara; la CI di a6af7a63 sarà rossa su quella riga.

## Stato
giro-genesi-30 in corso su 470f3d90 (pid 29267).

## Prossimo passo atomico
Leggere giro-genesi-30 con leggi-giro.mjs quando finisce. Poi stessa prova di andata e ritorno su un'altra coppia
scrittore/lettore di Genesi che non ce l'ha: cercare in run-kpi «andata e ritorno» per ogni csv*/xml*/volataDaScena.
