# Checkpoint — 2026-12-16T09:11:31Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 5b2f59f1)

## Completato
id sui bottoni della tabella dei fori (ft-num-<i>, ft-ord-<campo>): il fuoco sopravvive al ridisegno. Banco
genesi-tastiera-comandi a 19 prove, controprova 7/7 iniezioni e 14 KO.

## Prossimo passo atomico
Leggere giro-genesi-26 quando finisce (pid scratchpad/forzati/giro26.pid) con leggi-giro.mjs; poi lanciare
giro-genesi-27 su HEAD (`node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi- > scratchpad/forzati/giro-genesi-27.log`
in background, con l'attesa sul PID). Seconda passata possibile nel frattempo: la scheda del foro singolo (#d2-insp)
— dopo un cambio da tastiera in un suo campo, il fuoco resta? (renderInspectorDopo lo ridà per id: verificare che
tutti i suoi bottoni abbiano un id).

## Blocchi
Nessuno.
