# Checkpoint — tendine del Progetto 2D intere a 320 px

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente e3f0c4ce)

## Completato
- `apps/genesi/genesi.html`: `@media(max-width:340px)` dà la riga intera alle caselle di `dDecks`, `dBagnato`,
  `dPresplit` (con `:has`). Prima a 320 px la voce scelta si leggeva tagliata.
- Banco nuovo `genesi-tendine-intere.mjs` (porta 9653): tutte le voci di tutte le tendine visibili a 320/360/390.
  7 prove; controprova 1 KO con le tre voci nominate. Registrato in `tutti.mjs`.
- Contatori: esecuzioni 718, file di banco 330, asserzioni del giro node 4903.

## Prossimo passo atomico
Leggere giro-genesi-34 quando il pid 15998 muore; il 34 NON contiene il banco delle tendine né la regola dei 340 px
(sono dopo 09fab27e): entrano nel giro 35.

## Blocchi
Decisioni 88 e 109 aspettano il fondatore.
