# Checkpoint — l'Approfondimento conta come finestra

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 98a960e3)

## Completato
- `apps/genesi/genesi.html`: `_finestraSopraLaScena` guarda `'.gmodal, #esplInfo'`, le stesse finestre che Esc chiude.
  Prima, con l'«Approfondimento» aperto, Ctrl+Z annullava la pianta dietro e Spazio faceva partire la volata dietro.
- `genesi-tasti-sotto-finestra.mjs`: 22 prove, controprova 12 KO attesi (4/4). Banchi vicini rilanciati, tutti 0.

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con `leggi-giro.mjs`,
scriverne la riga, poi lanciare il giro 44 sul commit di testa. Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
