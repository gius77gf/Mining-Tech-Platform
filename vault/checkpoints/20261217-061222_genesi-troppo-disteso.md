# Checkpoint — «troppo disteso» al posto di «sovra-throw»

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente 9749eb5f)

## Completato
- `apps/genesi/genesi-data.js`: `formaTxt` oltre i 16 ms/m «troppo disteso».
- `genesi-ritardo-illeggibile.mjs`: regex aggiornate (36/36; controprova 22 KO come prima). Il banco era già passato nel
  giro 34.

## Prossimo passo atomico
Leggere giro-genesi-34 quando il pid 15998 muore; poi lanciare il giro 35 su HEAD.

## Blocchi
Decisioni 88 e 109 aspettano il fondatore.
