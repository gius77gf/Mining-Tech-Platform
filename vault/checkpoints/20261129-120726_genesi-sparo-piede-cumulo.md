# Checkpoint — 2026-11-29T12:07:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
fd4c9cef

## Completato
**Estetica dello sparo, sesta parte: il piede del cumulo segue il materiale, non la griglia.** In `renderSim` ogni
cella vuota si disegnava a −0,45 (contro la lastra della prima parte): il fianco cadeva a picco sul confine di cella,
e dal drone il bordo era a gradini da 0,5 m, i mucchietti isolati quadratini. Ora `piede(ix, iz)`: una cella vuota
con un vicino pieno (4-vicini) sta a `max(−0,45, min(−0,03, hVicino − cella·tan 37°))`, le altre a −0,45. Misura a
3,5 s: 423 celle accanto, 423 sul fianco, 0 a picco. Getter `scena3d`: «piano» ora è (−0,025, 0,02] (il piano del
piazzale, dove stava la lastra), più `cumulo.piede{accanto, aPicco, sulFianco}`.

Banco `genesi-sparo-cumulo-polvere`: **16** prove, controprova **13** iniezioni, 12 righe mirate. Nella controprova
tutte insieme la prova del piede cade anche per l'iniezione della lastra: verificata a parte la SOLA iniezione del
piede su una copia (`DW_RADICE`): 15 passati, 1 fallito, ed è quella del piede.

La conferma `tutti.mjs --solo=genesi-` lanciata dopo fd4c9cef è stata FERMATA a 14 passate su 174 (kill del gruppo +
server orfano 8823 e banco orfano uccisi per PID): stavo per modificare un banco che doveva ancora girare, e il runner
lancia i banchi dalla cartella viva. Va rilanciata dopo questo commit: copre tutt'e due le parti.

## Verifiche
- giro-node 47/0; banco sano 16/0; controprova OK (13/13 iniezioni, 12/12 righe); sola iniezione del piede 15/1;
- scatti guardati: drone e da terra a 3,5 s (`<scratch>/est/p18/`): dall'alto bordi tondi, da terra invariato.

## Prossimo passo atomico
1. `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` in background (copia del committato, 174 passate,
   oltre un'ora): NON toccare banchi `genesi-*` finché gira; leggere le USCITE delle controprove.
2. Mostrare al fondatore il drone prima/dopo: `<scratch>/est/p17/d3-pc-c1-t03500.png` contro
   `<scratch>/est/p18/e16-pc-c1-t03500.png`.
3. Estetica, settima parte da scegliere sugli scatti (le ombre sono già state provate e scartate: patchE10, non
   rifarle): candidati — la nuvola a 16 s copre ancora tutto dal drone (tempi e vite della polvere: NON toccare,
   al massimo dichiararlo); i sassi a terra sul cumulo galleggiano? (misurare `c.rest` contro l'altezza finale della
   cella: il sasso si posa sull'altezza PRIMA del suo versamento).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
