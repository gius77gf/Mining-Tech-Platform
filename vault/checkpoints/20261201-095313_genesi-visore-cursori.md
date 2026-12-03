# Checkpoint — 2026-12-01T09:53:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 8860ac23)

## Completato
- Visore della nuvola con una nuvola CARICATA (cono sintetico in XYZ), a 390 e 320 px come telefono:
  - i sei cursori del ritaglio erano alti 16 px e la tendina «Lato cella» 29 → sul telefono
    (`pointer:coarse`) alti 44 (si alza il bersaglio, la traccia resta quella del browser); il computer resta com'è;
  - il suggerimento dei gesti (fisso in basso) copriva l'ultima riga del pannello a 320 × 640, anche prima della
    correzione → il pannello finisce 72 px sopra il fondo: misurato, fine pannello 582 / suggerimento 602 a 320,
    786 / 806 a 390, nessuna sovrapposizione.
- Rimisurato: 0 comandi sotto i 44 px, niente fuori schermo, nessun errore. Scatti guardati.
- Prova run-kpi (dentro la prova del visore: il conto resta 3332) con controprova. Banchi del visore verdi.

## Prossimo passo atomico
Seconde passate rimaste: la Home di Genesi col visore dei rilievi salvati e la sezione «Ponti» toccate col dito
(bersagli ≥ 44, `genesi-home-rilievi` copre il contenuto); poi rileggere le righe ancora aperte di
docs/RICERCA_CONTINUA_GENESI.md che non dipendono da decisioni.

## Blocchi
Nessuno. Decisioni aperte 42–50.
