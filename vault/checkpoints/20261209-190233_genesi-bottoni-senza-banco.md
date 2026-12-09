# Checkpoint — 2026-12-09T19:02:33Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
7fe05aa5 — banco genesi-foto-tocco: i tre bottoni della foto

## Cosa è stato completato
- 3b404aa8: «Sostituiscile» nella domanda «Aggiungere questa foto?» ha lo stile di un'azione che cancella (dallo scatto).
- 7fe05aa5: Annulla l'ultimo punto / Togli i riferimenti / Più stretto nel banco (38/38, controprova 34 KO), bottoni
  premuti con clic diretto (niente TimeoutError col difetto rimesso), tolleranza dichiarata 1,5 % sulle misure della
  seconda foto a 320 px (risoluzione del dito).
- Censimento bottoni senza banco: 12 → 9, e di quei 9 sette sono «apri un file» col campo già provato; aggiornata la
  riga in docs/GENESI_ROADMAP_COMPETITOR.md.

## Prossimo passo atomico
Leggere l'esito del giro Genesi (scratchpad/giro-genesi2.log, copia di b431a329; a metà alle 19:4x) con
`leggi-giro.mjs`; poi rilanciare `tutti.mjs --solo=genesi-foto,genesi-misura-foto,genesi-qualita-solo` sulla copia
dell'ultimo commit (le modifiche dopo b431a329 non sono nel giro lungo).

## Blocchi
Decisioni aperte: 33, 66, 89, 90, 34 (LAZ), 76, 77, sezione 6 item 7.
