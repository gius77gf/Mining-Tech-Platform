# Checkpoint — Genesi: il riquadro del visore dice di più (PLY con facce, valori a capo)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
92b0994b (pubblicato dalla worktree `$S/wt-intest`; la cartella viva è ancora a c17890cd: il giro 47 gira)

## Completato
- ad6a9da1 — nel riquadro del visore un valore che va a capo resta allineato a destra (scatto a 320/390 guardato).
- 92b0994b — `parsePLY` conta le facce dichiarate (`facce`), e il riquadro scrive «vertici di una superficie: il file ha
  N facce, che qui non si disegnano»; run-pointcloud 59; aggiunta alla decisione 115.
- Verificato nella pagina vera a 320 px: il CSV della legge di sito salvato in Windows-1252 entra coi nomi giusti
  nell'anteprima e nell'elenco, zero errori di pagina. «Distanza(m)» nello scatto era uno spazio stretto del
  carattere, non uno spazio mancante (misurato sul nodo di testo).
- I 16 banchi del visore a 0 dopo ogni modifica.

## Prossimo passo atomico
Quando il giro 47 (PID 14669, su b7005ba0; attesa in sottofondo) finisce: leggerlo; nella cartella viva
`git fetch origin && git merge --ff-only origin/claude/scheduled-tasks-remote-control-bk4ap6`; riga del giro;
`git worktree remove --force $S/wt-intest`; giro 48 sul nuovo HEAD.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
