# Checkpoint — 2026-12-05T23:05:34Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
601ff8c6 — Genesi 3D: le legende stanno sotto i comandi (telefono in orizzontale)

## Completato
- Telefono in orizzontale misurato: la legenda delle quote alzata (cura di 531b41b9) usciva dall'alto e copriva
  otto bottoni — regressione mia, presa dalla misura dopo. Adesso le legende stanno un piano sotto i comandi
  (z 9) e la legenda delle quote non si alza se toccherebbe la barra in alto o le camere.
- Banco `genesi-hud-legende.mjs` 20/20 (con il telefono in orizzontale); controprova principale 5 KO (la
  domanda «la legenda non finisce sotto la colonna delle camere» al posto di «Modella si preme»), controprova
  `--controprova=tetto` 1 KO, registrata. Runner sul commit: 16 a posto. Conti: 574 esecuzioni.

## Aperto, misurato e non fatto (cantiere a sé)
Telefono in ORIZZONTALE nel suo insieme (iPhone 12 750×340, Pixel 5 802×~360): la barra del tempo e la barra
in basso prendono ~235 px, la vista 3D resta ~155 px; sul Pixel 5 (largo > 760) la colonna delle camere sta
sopra la barra del tempo (60–312 contro 108–213); il popup del foro sale fino a coprire il marchio. Serve un
modo «schermo basso» (`@media (max-height:500px)`): barra del tempo su una riga, camere in riga, barra in
basso più bassa. Da progettare con scatti e misure, non a pezzi.

## Prossimo passo atomico
Controllare se il fondatore ha risposto. Se no: progettare il modo «schermo basso» del 3D in scratchpad
(prototipo con addStyleTag su iPhone 12 e Pixel 5 in orizzontale: barra del tempo su una riga, camere in
riga sotto la barra in alto, bottomnav compatta), misurare la vista 3D libera prima/dopo, poi scriverlo.

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
