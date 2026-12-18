# Checkpoint — tasti della pianta: i banchi vicini rilanciati

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 5d2d4488)

## Completato
- Dopo i tasti nuovi della pianta (5d2d4488), rilanciati da soli i 13 banchi di Genesi che premono Esc, Invio, Canc o
  Backspace: approfondimento-esc 4/0, colonna-esiti 10/0, finestre-esc 13/0, foro-per-foro 0, foto-tocco 47/0,
  misure-cumulo 8/0, nomi-comandi 0, pannelli-margini 8/0, scheda-foro-numeri 12/0, tabella-tasti 11/0, tasti-3d 9/0,
  tastiera-comandi 22/0, unita-schermo 41/0. Tutti con uscita 0.
- docs/RICERCA_GENESI_CAD.md: riga nuova nella tabella del delta («scorciatoie da tastiera sulla pianta»).

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con `leggi-giro.mjs`,
scriverne la riga in roadmap, e lanciare il giro 44 sul commit di testa (tasti, trascinamento, con le controprove dei
banchi vicini). Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
