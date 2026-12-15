# Checkpoint — 2026-12-15T21:12:42Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
6eeae5e6 (il commit di questa unità contiene anche questo file)

## Completato
- Nomi dei comandi di Genesi: etichette Esplosivo/Innesco legate alla tendina (il tocco sulla parola apriva
  l'approfondimento), 19 bottoni-simbolo con aria-label, occhio/lucchetto con aria-pressed, 8 campi del pannello 3D
  legati con for=, 3 campi reali della Riconciliazione con aria-label (commit fba4d385, 6eeae5e6).
- Nuovo banco `genesi-nomi-comandi.mjs` (12 prove su 343 comandi in 8 superfici; controprova 9 KO voluti), registrato
  in tutti.mjs. Contatori: 668 esecuzioni, 307 file, 4850 asserzioni. Giro node 47/47.
- In corso: giro-genesi-21 (copia di 547b838e, quindi SENZA il banco nuovo e senza le correzioni dei nomi).

## Prossimo passo atomico
Leggere giro-genesi-21 a fine corsa (`leggi-giro.mjs`, sezione 1 prima dei KO); i KO si riverificano sul commit attuale.
Poi: la stessa domanda dei nomi sul visore della nuvola (`nuvola-poc.html`) nel browser — la scansione statica è pulita,
ma i comandi composti a runtime no.

## Blocchi
Nessuno.
