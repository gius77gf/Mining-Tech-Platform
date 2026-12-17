# Checkpoint — giro-genesi-32 rilanciato dopo il riavvio del contenitore

## Tipo
unit-complete (ripresa)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- Il riavvio del contenitore (~00:03Z del 17/12) ha ucciso giro-genesi-32 dopo una ventina di minuti; il suo registro
  parziale è in scratchpad/forzati/giro-genesi-32-interrotto.log. Tolta la worktree orfana `/home/user/giro-copia-11644`.
- Rilanciato alle 00:06Z su 58689dc3 (stesso prodotto di ac6491ec: i commit in mezzo sono solo vault): pid 481,
  registro scratchpad/forzati/giro-genesi-32.log, 354 passate, fine prevista verso le 02:50Z se il contenitore regge.

## Prossimo passo atomico
Leggere giro-genesi-32 con leggi-giro quando il pid 481 muore (se il contenitore si riavvia di nuovo, rilanciarlo
uguale dopo aver tolto la worktree `giro-copia-<pid>`). Nel frattempo, seconde passate su Genesi con banchi NUOVI.
