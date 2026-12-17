# Checkpoint — Genesi: gli elenchi della Home non tagliano più una voce a metà sul telefono

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- genesi.html: `@media(max-width:560px){ #hgVolate,#hgNuvole{max-height:250px} }`, aggiunta dopo la regola esistente
  (intatta). Misurato a sette larghezze; scatto a 390 px guardato.
- Banco nuovo `genesi-home-elenchi.mjs` (porta 9625) registrato in tutti.mjs con controprova: 6/6, controprova 4 cadute.
- Contatori: esecuzioni 712, file di banco 327, asserzioni giro node 4900. giro-node 47/47.
- giro-genesi-32 (pid 481, su 58689dc3) ancora in corsa: non contiene questa unità.

## Prossimo passo atomico
Leggere giro-genesi-32 con leggi-giro quando il pid 481 muore. Poi lanciare giro-genesi-33 `--solo=genesi-` su HEAD
(contiene la pastiglia «Grafica», la guida e gli elenchi della Home). Nel frattempo: il visore delle nuvole
(`nuvola-poc.html`) a 390 px col ritaglio aperto, scatto guardato.
