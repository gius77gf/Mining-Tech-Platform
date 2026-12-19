# Checkpoint — 2026-12-19T16:20:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit) — sopra dde95d60

## Completato
Il contorno dei blocchi nella «📷 Misura dalla foto» si vede su qualunque foto: ogni linea (proposta, blocchi, contorno
in corso, riferimento) e ogni punto hanno un bordo scuro sotto (`_fotoAlone` in `_fotoDisegna` di genesi.html).
Misurato sulle 21 foto vere: senza bordo ~72% dei pixel sotto 3:1 (mediana), con bordo 0%. Banco nuovo
`apps/deepwork-id/tests/browser/genesi-foto-contorno-visibile.mjs` (12/0, controprova cade 8; verificato a parte che
un bordo sopra il colore fa cadere la prova del colore), registrato in `tutti.mjs` (753 esecuzioni, 343 file).
Giro 58 (su efccc54d) fermato a metà da me: 441 passate, 0 KO veri, i banchi della foto già passati (51/0). Il suo
server orfano sulla 8823 è stato tolto e la sua worktree rimossa.

## Prossimo passo atomico
Lanciare il giro 59 su questo commit:
`cd apps/deepwork-id/tests/browser && nohup setsid node tutti.mjs --solo=genesi- > $S/forzati/giro-genesi-59.log 2>&1 < /dev/null &`
(pid nel «Contrassegno riletto dal server»), guardare che il registro cresca, e leggerlo a fine corsa con
`leggi-giro.mjs`. Finché gira, niente modifiche a pagine, modulo o banchi di Genesi.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–118 attendono il fondatore.
