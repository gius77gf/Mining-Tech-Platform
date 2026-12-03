# Checkpoint — Genesi: gli strumenti del pannello 3D

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
249cdb9f (il commit di questa unità è quello che contiene questo file)

## Passata di conferma sul commit di due unità fa
I 62 banchi `genesi-*.mjs`, da soli, su una copia di `d408cedf` (worktree
`wt66`): **62 a uscita 0**. Il commit `249cdb9f` (pannello sopra la barra,
durata nominale, virgole) è stato guardato da tredici banchi sull'albero di
lavoro, non ancora dalla passata intera.

## Che cosa è stato completato
Seconda passata sui due strumenti del pannello 3D («Maglia da
pezzatura-obiettivo» e «Confronto con misure reali»): cinque ingressi a 430 e
320 px, lo scatto guardato, quattro misure. Quattro difetti, tutti sui dati
sani e tutti nella pagina:
1. la pezzatura obiettivo «35,5» veniva letta 35 (`parseFloat`): ora `gLeggi`;
2. «abc» e «boh» restavano senza risposta: ora dicono come scriverlo;
3. il campione «Kuz-Ram» della legenda del grafico non si disegnava (linea
   orizzontale col tratto a gradiente: riquadro alto zero) — 0 pixel colorati
   su 644, contro i 205 del campione «Misurato». Ora è un rettangolo: 60;
4. il vento nasceva «0.8»: ora «0,8».

## Verifiche
- misura prima/dopo sullo schermo (`<scratchpad>/k18/misura.mjs`);
- banco `genesi-pannello-3d.mjs` 44 → 48 asserzioni (il conto dei pixel della
  legenda sta nel banco); controprova 8 iniezioni su 8, 7 righe mirate su 7;
  `--controprova=cima` 1 su 1;
- `run-kpi.mjs` 3295 passati, 0 falliti (+1, guardia sul sorgente);
  controprova 5 su 5;
- cinque altri banchi vicini e la controprova di `genesi-mediana-nel-3d`
  (che scrive negli stessi due campi): tutti a uscita 0;
  `iniezioni-fresche` 929 su 929;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4569 asserzioni;
- numeri: 3.797 prove senza rete (esecuzioni nel browser invariate: 486).

## Prossimo passo atomico
1. Passata di conferma su una copia del commit di questa unità (`wt67`, 63
   banchi attesi a uscita 0: copre anche `249cdb9f`).
2. Seconda passata, stessa forma, sulla HOME di Genesi (elenco delle volate
   salvate, i ponti verso le altre app) e sull'ispettore del foro nel 2D:
   scatti a 430 e 320 px guardati, ogni campo decimale provato con la virgola
   (`grep -n "parseFloat(" apps/genesi/genesi.html` per trovare gli altri
   lettori deboli: la famiglia di oggi), ogni ingresso illeggibile che non
   resti muto.
3. B3, fetta successiva: `genesi-estraibili.mjs --dimmi` fra le 49.

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`; e la voce aperta su «Numero fori» nel pannello 3D.
