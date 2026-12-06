# Checkpoint — 2026-12-06T01:57:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
38afaea5

## Completato
- Letto il giro completo dei banchi di Genesi (`tutti.mjs --solo=genesi-`, 220 passate, 1h40, copia di 05946fa7):
  0 righe «non ho guardato», **1 KO vero** — `genesi-colonna-progetto`, scena 3D a 430 e 320 px: le quattro camere
  del telefono (aggiunte il 05/12) alte 40 px e l'ultima a 8 px dal bordo.
- Corretto: camere alte 44 e a 12 px dai bordi (telefono e schermo basso). Effetto a catena su iPhone SE: la
  legenda delle quote non entrava più nel varco col respiro pieno (mezzo pixel) → ora si stringe il respiro.
- Controprove: camera alta 40 in `genesi-colonna-progetto`; nuova `--controprova=varco` in
  `genesi-hud-legende` (registrata in tutti.mjs: 577 esecuzioni); iniezioni aggiornate in hud-legende e
  camere-telefono. Tutti i banchi toccati verdi sul disco, controprove OK; giro node 47/47.

## Prossimo passo atomico
Controllare se il fondatore ha risposto (`git log --format='%an %s' -5 -- docs/DECISIONI_WEEKEND.md`). Se no:
rilanciare sulla copia del commit le sole passate toccate —
`node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-colonna,genesi-hud-legende,genesi-camere-telefono`
(verificare i nomi con l'uscita 2 se non combaciano) — e poi passare al punto 4 della roadmap di Genesi (secondi
passaggi): aprire i file esportati da Genesi (DXF, CSV, JSON della volata) e rileggerli con occhio di chi li usa.

## Blocchi
Decisioni del fondatore in attesa: 33, 65, 66, 80–86, LAZ (34).
