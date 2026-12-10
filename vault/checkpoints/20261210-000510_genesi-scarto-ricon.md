# Checkpoint — 2026-12-10T00:05:10Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
cea5f312 — genesi: lo scarto della Riconciliazione resta intero nella sua colonna

## Completato
- Scarti della Riconciliazione legati (legaUnita al punto di scrittura) e colonna minmax(min-content,1.1fr).
- genesi-unita-schermo 33 prove (Riconciliazione compilata + scarti nella colonna); single-defect su worktree.
- Giro mirato genesi-colonna su a4c71b56: 4/0.
- Incidente: riavvio del worker durante un'iniezione sul file vivo → pagina ripristinata da copia, verificata con
  diff. Lezione: le verifiche a difetto singolo si fanno su una worktree con DW_RADICE, non sul file vivo.

## Prossimo passo atomico
1. `tutti.mjs --solo=genesi-unita` sulla copia di cea5f312 (atteso 4/0) e leggerlo.
2. Secondo passaggio: Legge di sito con tre referti scritti a mano a 320 (tabella dei referti, curva), guardare lo
   scatto e passarla dalla sonda delle unità.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90.
