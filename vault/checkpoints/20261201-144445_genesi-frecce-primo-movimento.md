# Checkpoint — 2026-12-01T14:44:45Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
4849c466

## Completato
- Aspetto 2·2 della ricerca dell'01/12 (BlastLogic/DataBlast: frecce di primo movimento perpendicolari alle isocrone).
  `tempoInPunto` restituisce anche la pendenza del piano (gx, gy, Cramer; il tempo t invariato) e nuova
  `frecceDiPrimoMovimento(H, h2, soglia=0.5)` in genesi-data.js: una freccia per foro = −∇t normalizzato; ux null
  con ragione per senzaPosizione / senzaTempo / senzaVicini / tempiUguali.
- genesi.html: nel livello «Isocrone» del 2D una freccia per foro (stop 4 px prima della faccia libera), e la riga
  «isocrone ogni X ms · ultimo foro a Y ms · frecce: primo movimento» che cede prima «ultimo foro» se non ci sta.
  Scatti guardati a 390 e 1366, diagonale e V-cut.
- run-kpi +1 prova (3335); controprove: verso invertito, guardia senzaTempo tolta, soglia tolta → cadono tutte e tre.
- Conti: 3.837 prove, 444/444 condivisi (genesi-data 270/270), 4638 asserzioni.

## Prossimo passo atomico
Il fondatore ha giudicato il prototipo «tecnico» troppo simile a un videogame: ricerca «Estetica professionale
scena 3D» consegnata (reports/). Il passo dopo è il PROTOTIPO 2 nella worktree `scratchpad/prova-estetica`
(?stile=tecnico): mappa percettiva (viridis/batlow) al posto dell'arcobaleno, legenda con unità ed estremi fissi,
materiali opachi senza tone mapping ACES, curve di livello e spigoli sul fronte, linee sottili LineMaterial 1,5 px
per ciglio/piede, quote/scala/tempo scritto, sassi più piccoli; scatti affiancati prima/tecnico1/tecnico2 al fondatore.
`tutti.mjs --solo=genesi-` (pid 22585) da leggere a fine corsa.

## Blocchi
Decisioni 42–56 al fondatore; PR #345 non si unisce senza il suo OK.
