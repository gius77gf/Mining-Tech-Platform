# Checkpoint — la finestra del relief una volta sola

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `finestraRelief(relLo, relHi)` nel modulo: la usano `classeRelief` (mappa), la legenda e la riga «Relief per foro»
  della scheda (anche l'ordinamento dei fori peggiori). Prima tre copie della finestra e della soglia «molto sotto».
- +2 prove (3442), controprove 3/3. Banchi: errColl/dev 6, finestra del relief 8, frasi limite 42, parole del codice
  60, relief su Apri 6, scheda al foro 13. giro-node 47/0, 4825. Numeri: 3.950, condivisi 520/520, genesi-data 338/338.

## Prossimo passo atomico
Stessa caccia sulle soglie della scheda scritte due volte nella pagina: le finestre «buono» delle righe Timing
(`8`/`14` ms/m, `msmRow<5`) e i limiti di S/B e H/B — `grep -nE "<=14|<8|>16|< ?5\)" apps/genesi/genesi.html` filtrando
il codice vivo; dove la stessa soglia decide due righe diverse, una costante sola nel modulo. Le soglie di SICUREZZA
(USBM/DIN) NON si toccano.

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
