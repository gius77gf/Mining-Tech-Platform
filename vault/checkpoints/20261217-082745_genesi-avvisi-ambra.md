# Checkpoint — i messaggi con avvisi prendono l'ambra

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente 3d64a9af)

## Completato
- `apps/genesi/genesi.html`: `warn` sui tre toast con avvisi (import volata via `classList.add` dopo la chiamata, per
  non toccare l'ancora di `genesi-import-fuori-limite`; volata riaperta e «Fronte 3D» come secondo argomento).
- `run-kpi.mjs`: prova nuova (3485), prova sulla frase del «Fronte 3D» aggiornata. Contatori: prove 3.999.

## Prossimo passo atomico
Quando il giro 35 ha passato `genesi-tabella-incolla` (passata e controprova), copiare
`scratchpad/banchi/genesi-tabella-incolla.nuovo.mjs` sopra il banco e committarlo. Leggere giro-genesi-35 quando il
pid 25640 muore.

## Blocchi
Decisioni 44, 88, 105, 107, 108, 109 aspettano il fondatore.
