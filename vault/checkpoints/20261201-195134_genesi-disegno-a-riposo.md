# Checkpoint — 2026-12-01T19:51:34Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
3b51a016

## Completato
Delta aspetto 4 della ricerca dell'01/12 («disegno solo quando qualcosa cambia»), nell'APP (non nel prototipo):
- genesi.html, ciclo principale: a sparo fermo, senza tocchi/rotellina/tasti/resize né cambi di tempo (`setSimT`) da
  2 s, si disegna ogni 150 ms; altrimenti a ogni giro. Il regolatore della qualità continua a contare i GIRI (prima
  stesura con i disegni: cadevano `genesi-qualita-non-ferma` e `genesi-qualita-solo-nel-3d`, che pretendono il
  regolatore anche a sparo fermo; corretta la scelta, non i banchi). `__genesi.disegno` = {aRiposo, disegni, giri}.
- Misura (finestra 360×300, qualità Base, Chromium senza GPU): fermo 59 giri/s → 6,5 disegni/s (prima 1 per giro);
  toccato a ritmo pieno; 2 s dopo di nuovo a riposo; in riproduzione 1 disegno per giro.
- Nuovo banco `genesi-disegno-a-riposo.mjs` (5 prove, 4 stati, precondizione ≥30 giri/s altrimenti NON MISURATO) +
  controprova (riposo tolto → cadono le 2 righe mirate), registrato in tutti.mjs. Banchi vicini verdi con controprova:
  qualita-non-ferma, qualita-solo-nel-3d, timeline-play-scrub.
- Conti: banchi 539 → 541 (249 file), asserzioni 4638 → 4639.

## Prossimo passo atomico
Lanciare `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` in background dopo questo commit (il ciclo
principale tocca tutte le schermate 3D) e leggerne uscita e controprove. Intanto: delta aspetto 5 «formati» del
rapporto (righe 140–156), dal meccanismo.

## Blocchi
Decisioni 42–57 al fondatore; PR #345 non si unisce senza il suo OK.
