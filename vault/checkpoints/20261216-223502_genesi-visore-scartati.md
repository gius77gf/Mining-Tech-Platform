# Checkpoint — Genesi: un banco apre nel visore i file con righe rovinate

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- Banco nuovo `apps/deepwork-id/tests/browser/genesi-visore-scartati.mjs` (porta 9601), registrato in `tutti.mjs`
  con controprova. Apre nel visore (`nuvola-poc.html`) cinque file scritti dentro il banco: XYZ con 2 righe rotte,
  PLY con 1 vertice rotto, OBJ con 1 vertice rotto usato da 1 faccia, OBJ con tutte le facce sul vertice rotto,
  XYZ sano. 8/8; controprova (riga «Scartati» spenta + errore specifico tolto): 4 KO mirati, esce 0.
- Scatto a 360 px guardato: la riga va a capo dentro il riquadro, plurale giusto.
- Contatori: esecuzioni 710, file di banco 326, asserzioni del giro node 4897.
- Nessun file di prodotto toccato.

## Note
- La porta 9603 è occupata da un processo non mio: non toccato.
- giro-genesi-31 ancora in corsa (pid in scratchpad/forzati/giro31.pid), fine prevista ~23:35Z.

## Prossimo passo atomico
Leggere giro-genesi-31 con `node apps/deepwork-id/tests/browser/leggi-giro.mjs <scratchpad>/forzati/giro-genesi-31.log`
quando il suo pid muore. Poi lanciare giro-genesi-32 `--solo=genesi-` su HEAD (prima misura del 2D largo e dei banchi
nuovi, compreso genesi-visore-scartati), guardando che il registro cresca. Poi lo spazio che non va a capo in
`fraseCampiXmlIlleggibili` (prova run-kpi e regex del banco insieme).
