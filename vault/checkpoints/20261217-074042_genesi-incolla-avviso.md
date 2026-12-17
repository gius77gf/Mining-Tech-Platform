# Checkpoint — «già così» con righe fuori: colore d'avviso

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente 629b3717)

## Completato
- `apps/genesi/genesi.html`: il messaggio «Foro N: … già così — N righe restano fuori» usa `toast(…,'err')` quando
  restano righe fuori, come la conferma dell'incolla.
- La prova è pronta in `scratchpad/banchi/genesi-tabella-incolla.nuovo.mjs` (asserzione `avviso4`), NON nel repository:
  il giro 35 (pid 25640) non ha ancora eseguito quel banco e serve il prodotto di 914918c8, senza questa modifica.

## Prossimo passo atomico
Quando il log del giro 35 contiene «colonna incollata … · controprova» con «CONTROPROVA OK», copiare
`scratchpad/banchi/genesi-tabella-incolla.nuovo.mjs` sopra il banco, rilanciarlo (8/8, controprova OK), committarlo.
Poi leggere giro-genesi-35 quando il pid 25640 muore.

## Blocchi
Decisioni 88, 108, 109 aspettano il fondatore.
