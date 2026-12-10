# Checkpoint — 2026-12-10T20:41:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 0972deec)

## Completato
- Le sei finestre `.gmodal` di Genesi tengono la tastiera dentro: all'apertura il fuoco entra sulla finestra (non in
  un campo), Tab e Maiuscolo+Tab girano dentro, alla chiusura il fuoco torna sul bottone che l'aveva aperta. Prima
  40 Tab su 40 finivano sulla pagina sotto (riconciliazione), 32 su 40 (legge di sito). Niente `inert` (la conferma
  condivisa lo toglie a tutti chiudendosi).
- `genesi-finestre-esc.mjs`: 13/13; `--controprova` 9, `--controprova=guardie` 3, `--controprova=tastiera` 2.
  Quattro esecuzioni in `tutti.mjs` (620). Due falsi rossi del banco corretti prima del commit (due finestre aperte
  insieme; apertura con `click()` che non dà il fuoco).
- Vicini: struttura 18, foto-tocco 47, finestre-piede 36, frase-sopra-le-finestre 6. Giro `node` 47/0.

## Prossimo passo atomico
Giro completo dei banchi di Genesi sul commit di oggi (`node apps/deepwork-id/tests/browser/tutti.mjs
--solo=genesi- --porta=<libera>`), dopo il commit, in background con la sua condizione di fine; intanto seconda
passata sulla finestra «Volata per Sentinella» (sentModal) a 390 px con una volata senza data/fronte: scatti guardati.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
