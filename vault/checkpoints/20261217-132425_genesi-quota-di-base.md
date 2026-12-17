# Checkpoint — 2026-12-17T13:24:25Z

## Tipo
unit-complete (prodotto: una parola nel visore dei rilievi)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
854cb49f (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `apps/genesi/nuvola-poc.html`: «base N m» → «quota di base N m» nella riga del volume, come il verbale.
- `genesi-visore-rilievo.mjs`: domanda aggiornata (19/0; controprova 13 KO, OK).
- `quota-base-reale.mjs`: iniezione in linea riancorata (2/2 sostituzioni, controprova cade) — tabella fuori dal
  vocabolario di `iniezioni-fresche`, che quindi non l'avrebbe segnalata.
- Seconda passata sulla nota del ritaglio a 390/320: leggibile, nessuno sopra, niente scorrimento.

## Prossimo passo atomico
Lanciare `giro-genesi-37` (questa unità tocca il prodotto) da `apps/deepwork-id/tests/browser`:
`nohup setsid node tutti.mjs --solo=genesi- > $S/forzati/giro-genesi-37.log 2>&1 &`, poi guardare che il registro
esista e cresca. Mentre gira: la tabella in linea di `quota-base-reale.mjs` è una delle «tabelle di coppie fuori dal
vocabolario» di `iniezioni-fresche` (78): contare quante di quelle 78 citano file di Genesi e verificarle a mano.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109 in attesa del fondatore.
