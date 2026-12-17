# Checkpoint — rilievo di deviazione e spalla per foro: ogni foro sulla sua riga

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente 51627806)

## Completato
- `apps/genesi/genesi.html`: nei riquadri `d2-rilievo-esito` e `d2-burden-esito` il foro senza valore scrive due celle
  (prima una: la griglia a due colonne scivolava e un valore finiva accanto al foro sbagliato).
- Banco nuovo `genesi-rilievo-righe.mjs` (porta 9659): 11 prove a 390 e 1366 px; controprova 8 KO; ciascun difetto
  da solo in una worktree fa cadere le sue. Registrato in `tutti.mjs`.
- Contatori: esecuzioni 720, file di banco 331, asserzioni del giro node 4904.

## Prossimo passo atomico
Leggere giro-genesi-34 quando il pid 15998 muore; poi lanciare il giro 35 su HEAD (con le tendine intere, le righe
del rilievo e «tocca il vuoto»). Cercare altre griglie a N colonne composte da righe di lunghezza variabile.

## Blocchi
Decisioni 88 e 109 aspettano il fondatore.
