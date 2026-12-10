# Checkpoint — Genesi: i messaggi con numero e unità, misurati e lasciati a `shared/`

## Tipo
unit-complete (decisione con la misura, scritta in roadmap)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 66537ff1)

## Che cosa è stato fatto
Il passo proposto dal checkpoint precedente («gli altri messaggi con numero e unità») misurato prima di farlo:
Genesi chiama il messaggio condiviso (`toast`, `shared/dw-app-ui.js`, che scrive `textContent`) in 150 punti, e
18 righe compongono un numero e la sua unità con uno spazio normale. Correggerle da Genesi vorrebbe dire 150 chiamate
riscritte (o un involucro attorno al `toast` condiviso, che `run-stile` vieta di ridefinire) per una regola che
serve a tutte e sei le app: è la copia. Il posto è il messaggio condiviso, una riga, ed è un cantiere di `shared/`
fuori dalla routine «solo Genesi». Scritto in roadmap accanto al cantiere «Indietro», col comando e la sua uscita.
I due messaggi più frequenti del foro (valore per foro e capienza) sono già legati dal commit 66537ff1.

## Stato roadmap
Riga «Da fare fuori da Genesi (cantiere di `shared/`)» aggiunta nella voce del 10/12. Decisioni intatte.

## Prossimo passo atomico
Seconde passate su Genesi: i FILE della tabella dei fori con 180 fori e valori per foro coi decimali (carica 70,5,
profondità 10,25 su qualche foro). Premere i bottoni veri che fanno uscire il piano di carico / la tabella (CSV e
foglio), APRIRE i file: i decimali sono quelli scritti (non arrotondati come era il messaggio), l'ordine è quello
dei numeri dei fori, i valori del progetto e quelli propri si distinguono, niente «undefined/NaN». Prima cercare
in `genesi-documenti-che-escono` e `genesi-foro-per-foro` che cosa di questo è già chiesto.

## Blocchi
Nessuno. Alla prossima accensione della routine (00:45 UTC): canarino prima di tutto.
