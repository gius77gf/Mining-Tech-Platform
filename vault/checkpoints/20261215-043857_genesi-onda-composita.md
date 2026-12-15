# Checkpoint — 2026-12-15T04:38:57Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base f2bc30fc)

## Completato
`csvOndaComposita(c)` salita da `genesi.html` a `genesi-data.js`: nessun file di Genesi si compone più nella
pagina. +1 prova in run-kpi, +1 documento in documenti-dimostrazione (328, Genesi 186). Banchi sulla copia:
signature-hole-file 7/0, documenti-che-escono 109/0, campione-scappato 0, frase-sopra-le-finestre 6/0.
Un avanzo `c.steps` (c non dichiarata) nel toast l'ho tolto prima del commit; misurato che i banchi del browser lo
prendono e `nomi-liberi` no (c è parametro altrove nella pagina).

Contatori: **3.955** (3447 + 330 + 83 + 46 + 9 + 8 + 7 + 3 + 22); giro-node **4832**, 47/0; condivisi **526/526**,
`genesi-data.js` **344/344**.

Nota: il giro mirato `--solo=sentinella` lanciato alle 04:16 è stato ucciso dal riavvio del contenitore; va rilanciato.

## Prossimo passo atomico
1. Rilanciare `node apps/deepwork-id/tests/browser/tutti.mjs --solo=sentinella` sulla copia del commit nuovo, e
   leggerlo con leggi-giro.
2. `nomi-liberi.mjs`: misurare su una copia quanti allarmi nuovi dà dare uno scope ai PARAMETRI (oggi `nomiLegati`
   li conta legati in tutto il file, e così un avanzo `c` è invisibile se `c` è parametro altrove). Se il conto è
   piccolo e dichiarabile, stringere; controprova col `c.steps` del 15/12 (copia in scratchpad
   `simperf/pag-c-difetto.html`).

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
