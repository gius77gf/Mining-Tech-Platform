# Checkpoint — Genesi: seconda passata sul pannello del 3D

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d408cedf (il commit di questa unità è quello che contiene questo file)

## Che cosa è stato completato
Seconda passata sulla schermata 3D: scatti del pannello «Parametri» di una
volata a due file GUARDATI a 430 e 320 px, poi misurati. Tre difetti, tutti
sui dati sani, tutti nella pagina (`apps/genesi/genesi.html`):
1. sotto i 480 px l'ultima opzione del pannello non si toccava: la barra del
   tempo è su due righe (141 px) e il pannello, a 154 px dal fondo, le finiva
   sotto per 66 px. 20 casi su 20 (5 larghezze × 4 altezze). Cura CSS: sotto i
   480 px `bottom:228px` e altezza massima che non sale sui bottoni in alto;
2. il riquadro diceva «sequenza 560 ms» dove il 2D dice 567: era l'ultimo
   tempo dopo lo scatter (il campione). Adesso il nominale (`tNom`);
3. «n=1.68» e «<2.5 cm» col punto: passano dal formattatore (virgola).

## Verifiche
- misura prima/dopo a 6 larghezze × 4 altezze (`<scratchpad>/k17/misura.mjs`):
  prima 20 NO su 20 sotto i 480 px, dopo 24 sì su 24;
- banco NUOVO `genesi-pannello-3d.mjs`: 44 asserzioni; DUE controprove
  (`--controprova`: 4 iniezioni su 4, 3 righe mirate su 3;
  `--controprova=cima`: 1 su 1 e 1 su 1) perché i due difetti si escludono;
  registrato in `tutti.mjs` con tutt'e due;
- `run-kpi.mjs` 3294 passati, 0 falliti (+1, guardia sul sorgente);
  controprova 5 su 5;
- dieci altri banchi del 3D sull'albero di lavoro: tutti a uscita 0;
  `iniezioni-fresche` 925 su 925;
- scatto finale a 320 px guardato: il pannello finisce sopra la barra;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4568 asserzioni;
- numeri: 3.796 prove senza rete, 486 esecuzioni nel browser da 223 file.

## Passata di conferma in corso
Su una copia di `d408cedf` (worktree `wt66`, 62 banchi): al momento di questo
checkpoint 37 fatti, 0 non a zero. Va LETTA: `<scratchpad>/wt66-esito.txt`.

## Stato roadmap
Chiusa la voce della seconda passata. Aperta (e nell'indice) «nel pannello del
3D «Numero fori» mostra i fori PER FILA di una volata a più file»: è una
piccola scelta di prodotto, non toccata.

## Prossimo passo atomico
1. Leggere l'esito di `wt66`; poi passata su una copia del commit di questa
   unità (`wt67`, 63 banchi attesi a uscita 0).
2. Seconda passata, stessa forma, sugli altri due riquadri del pannello 3D:
   «Maglia da pezzatura-obiettivo (inverso)» e «Confronto con misure reali» —
   scrivere un valore, guardare lo scatto a 430 e 320 px, misurare testo
   tagliato e numeri contro il 2D.
3. B3, fetta successiva: `node apps/deepwork-id/tests/genesi-estraibili.mjs
   --dimmi` per scegliere fra le 49 che leggono una o due variabili.

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
