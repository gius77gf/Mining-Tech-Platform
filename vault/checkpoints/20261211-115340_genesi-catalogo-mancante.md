# Checkpoint — 2026-12-11T11:53:40Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
04e04fc4

## Completato
**Il catalogo degli esplosivi che non arriva non cambia più l'esplosivo della volata.** In `apps/genesi/genesi.html`:
`_catalogoMancante` (secondo tentativo del fetch), `_AVVISO_CATALOGO` detto all'avvio in `maybeConsent`,
`esplosivo:_catalogoMancante ? null : …` in `_cataloghi` (così `designSconosciuti` non lo giudica), e l'avviso con la
causa vera nel messaggio d'apertura. Misurato prima: emulsione aperta come ANFO e persa al salvataggio. Banco
`genesi-catalogo-mancante.mjs` (porta 9939, 7 prove), controprova 3 KO. Una guardia sulla tendina scritta, provata
inutile e tolta. Vicini 7/7 + controprova di dati-rovinati. Contatori: 652 esecuzioni, 299 file, giro node 4761,
pagina 187 funzioni / 109 estraibili. giro-node 47/0.

## Prossimo passo atomico
Lo stesso caso per gli altri due file che la pagina carica a parte: `calibrazione.json` (CAL: se non arriva si usa il
ripiego scritto nella pagina — sono gli stessi numeri? confrontare voce per voce col file) e il catalogo degli inneschi
e delle rocce (stanno nella pagina o in un file?). Misurare bloccando il file con `route` come nel banco del
catalogo, e solo se cambia un numero o una scelta in silenzio, correggere. In attesa del fondatore: permesso per
`numeroScritto` in shared/, decisioni 96 e 97, il file `/ca-contro.log`.

## Blocchi
Nessuno nuovo.
