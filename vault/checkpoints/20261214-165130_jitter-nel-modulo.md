# Checkpoint — anche jitterGeo e worldJitter nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `jitterGeo` e `worldJitter` da `genesi.html` a `genesi-data.js` (blocco G7b). Prove con una geometria finta (cubo con
  gli angoli ripetuti su tre facce): spigoli che non si aprono, entro metà ampiezza, seme predefinito 7, semi diversi
  danno sassi diversi; `worldJitter` = esattamente `spostamentoNelMondo` × ampiezza. Controprove 5/5 su worktree.
- Scena 3D identica pixel per pixel (0 su 786.432 a 0 e 1800 ms).
- `genesi-sparo-cumulo-polvere`: un'iniezione cercava la riga nella pagina → riancorata su `genesi-data.js`
  (iniezioni-fresche 1199/1199; sana 31/0, controprova che applica tutti i difetti e cade).
- Numeri: 3.904 prove, 4779 asserzioni, condivisi 502/502 (genesi-data 320/320), cantiere 106 su 184.
- giro-node 47/0, numeri 45/0.

## Prossimo passo atomico
Delle dieci «come sono» restano `_legendaRighe` (vuole un contesto di tela per misurare il testo: si può provare con un
contesto finto che misura `testo.length*6`, valutare se vale), `ppvSite`/`sitoLegge`/`lithoTint` (leggono lo
spazio salvato o le tendine: restano), `_salvataggioFallito` e `_sentOggi` (restano, dichiarati nello strumento).
Poi le 100 «una o due variabili»: `node apps/deepwork-id/tests/genesi-estraibili.mjs --elenco`, prendere dal fondo
della lista (le più piccole) quelle che leggono solo `D2` e che non scrivono nel DOM, e portarle nel modulo passando D2.

## Blocchi
- Rosa di decisioni al fondatore (65, 49, 50, 46, 87, 43): nessuna risposta.
- 34 (gltfpack).
