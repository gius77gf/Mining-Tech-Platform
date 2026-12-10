# Checkpoint — 2026-12-10T22:04:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 7e7b864f, il canarino)

## Completato
- L'«Approfondimento» (`#esplInfo`) entra nell'aggancio delle finestre di Genesi: Esc, tocco fuori con la guardia sul
  trascinamento, Tab dentro, fuoco che torna. Tolto il suo vecchio ascoltatore del tocco fuori (senza guardia).
- Banco nuovo `genesi-approfondimento-esc.mjs` (porta 9931): 4/4, controprova 3. 630 esecuzioni, 291 file.
- Verificati sul committato (worktree, `DW_RADICE`) i cinque banchi nati o cambiati dopo eac0884f, con tutte le
  controprove: 12 esecuzioni, tutte all'uscita attesa.
- Scorrimento delle schermate misurato e lasciato (ogni schermata ha il suo contenitore).
- Giro `node` 47/0, 4748. Giro del browser `registro6` (pid 24855) ancora in corso, a metà.

## Prossimo passo atomico
Quando finisce il pid 24855: leggere `registro6.log` con `leggi-giro.mjs` (prima «non ho guardato», poi i KO). Poi,
a giro finito, portare in `genesi-finestre-esc.mjs` la domanda sull'Approfondimento? No: resta nel suo banco. Al posto
di quello: lanciare `genesi-approfondimento-esc` sul committato con la controprova.
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
