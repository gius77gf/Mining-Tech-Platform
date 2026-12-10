# Checkpoint — 2026-12-10T12:43:05Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
44a41931 — Genesi: con molti fori la riga dei titoli della tabella resta in vista

## Completato
Con 180 fori (il massimo della maglia) la tabella dei fori è alta 9.500 px: sul telefono, scorrendo, la riga
dei titoli spariva e «671,5» non diceva se fosse x o ritardo. Ora `.ft-h` è `sticky` (top −8 px sul telefono,
−56 sopra i 560: la schermata `#scr-design` ha `padding-top:64px`, da cui si misura). Il `sticky` richiedeva
di togliere `overflow-x:auto` da `.ft-scorri` (faceva da contenitore e lo spegneva senza segno): misurato a
sedici larghezze 320-1366 che la tabella non scorre mai di lato. `scroll-margin-top` sulle celle: Maiusc+Tab
tornando su non lascia la cella dietro la testata.
Banco nuovo `genesi-tabella-testata.mjs` (porta 9863, 10 prove) con due controprove (`--controprova` = la
testata, 4 KO e le due domande sul fuoco dichiarate senza scena; `--controprova=fuoco`, 2 KO); la scatola che
scorre provata da sola su una worktree (4 KO). Registrato in tutti.mjs: 606 passate, 280 file.

## Verifiche
giro-node 47/47, asserzioni 4728; numeri-nei-documenti 45/0; iniezioni-fresche 0 ✗.
Vicini: tabella-celle 12/12 (+controprova), tabella-selezione 8/8 (+controprova), colonna-progetto 74/74,
foro-per-foro 214/214. Scatti guardati: 390 e 1366 px con la testata ferma sopra le righe.

## Prossimo passo atomico
1. Il giro del browser su 3a7b1ed8 (pid 3703, `registro2.log` nello scratchpad `giro-genesi/`): quando finisce,
   `node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>`; attesa una controprova caduta per ragione
   nota (`genesi-scheda-foro-numeri`, riancorata mentre il giro girava — vedi checkpoint precedente).
2. Poi giro mirato su HEAD: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-import,genesi-innesco-xml,genesi-piano-innesco,genesi-frasi-limite,genesi-foro-per-foro,genesi-tempo-foro,genesi-scheda-foro,genesi-tabella`.
3. Unità dopo: seconda passata Genesi. Candidati: il ridisegno della tabella con 180 fori (oggi ~50-200 ms per
   cella, dominato da layout e fuoco: aggiornare solo le righe toccate è un cantiere con rischio, da misurare
   prima in scratchpad); premere i bottoni dei file con valori assenti e aprire i file.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
