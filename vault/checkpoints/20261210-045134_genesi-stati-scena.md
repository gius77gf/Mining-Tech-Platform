# Checkpoint — 2026-12-10T04:51:34Z

## Tipo
unit-complete (verifica)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
5c533022

## Completato
- Censimento dei testi senza fondo sopra la scena con raggi-X, quote e popup del foro accesi, a 1366 e 390: nessuno
  (tutti i riquadri hanno un fondo). Scatti guardati.
- Osservazione minore (non corretta): a 390 px il popup del foro, se aperto insieme alla legenda delle quote, ne copre
  l'angolo in basso a sinistra (quadratini e inizio della nota). Il centro della legenda resta suo (lo controlla
  genesi-hud-legende). Candidato: sul telefono il popup potrebbe salire sopra la legenda o restringerla.

## Prossimo passo atomico
Misurare la sovrapposizione popup/legenda delle quote a 320, 390, 430 px (rettangoli con getBoundingClientRect, area
coperta della legenda) e, se è più di un angolo, spostare il popup sopra la legenda sul telefono; prova nuova in
genesi-hud-legende (l'area della legenda coperta dal popup è zero) con controprova.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91.
