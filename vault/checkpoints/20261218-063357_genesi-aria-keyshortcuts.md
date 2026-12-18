# Checkpoint — aria-keyshortcuts su tutti i bottoni con una scorciatoia

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 2f775392)

## Completato
- `apps/genesi/genesi.html`: `aria-keyshortcuts` su d2Undo/d2Redo, mdlUndo/mdlRedo, play, le quattro camere.
- `run-kpi.mjs`: prova nuova (ogni `<button>` che nomina un tasto lo dichiara; almeno 11 trovati). 3488 prove; senza
  quello di play cade nominandolo. Prove senza rete 4.006, asserzioni del giro 4916, propagate.
- `genesi-nomi-comandi.mjs`: iniezione riancorata; sana 13/0, controprova OK.

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con `leggi-giro.mjs`,
scriverne la riga, poi lanciare il giro 44 sul commit di testa. Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
