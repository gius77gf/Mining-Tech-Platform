# Checkpoint — Genesi: il primo 3D aspetta i programmi grafici pronti (non blocca dove si compila in parallelo)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
661b4cad (pubblicato dalla worktree `$S/wt-3`; la cartella viva è a c2c4f5e9 perché il giro 48 gira)

## Completato
- c2c4f5e9 — ricerca «compilare gli shader senza bloccare la pagina» (verificata sul three r160 di casa) e i due CSV
  mancanti (onda composita, piano di carico) misurati per la decisione 36.
- 661b4cad — il primo disegno del 3D aspetta `_programmiPronti()` (renderer.compile + isReady, limite 8 s). NON
  compileAsync: senza guardia su currentProgram, e il banco genesi-disegno-a-riposo l'ha fatta cadere con un errore vero.
  genesi-primo-3d 7/7 con l'estensione simulata; controprova completa (4 KO) e --difetto=1 (2 KO, riga nuova in tutti).
  Tabella del cantiere di Genesi in DEVELOPMENT aggiornata (189 funzioni, 108 estraibili).
- Lezione di processo: lanciata una seconda serie di banchi mentre la prima finiva una controprova — due corse
  intrecciate sulla stessa copia. Le riprove singole hanno chiuso il dubbio; la regola è aspettare il PID, non il file.

## Giro in corso
Giro 48 su 4c90a086, PID 9390, registro `$S/forzati/giro-genesi-48.log` (attesa in sottofondo).

## Prossimo passo atomico
Quando il giro 48 finisce: leggerlo; nella cartella viva `git fetch origin && git merge --ff-only FETCH_HEAD`;
`git worktree remove --force $S/wt-3`; riga del giro; giro 49 sul nuovo HEAD (contiene il primo 3D che aspetta i
programmi, mai provato da un giro completo).

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
