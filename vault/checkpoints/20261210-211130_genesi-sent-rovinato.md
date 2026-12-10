# Checkpoint — 2026-12-10T21:11:30Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 2dd87ea8)

## Completato
- `_sentStore` di Genesi accetta solo un oggetto: con `genesiSent` = `5` ogni tasto nel campo «Fronte» della finestra
  per Sentinella fermava il gestore (`o.data=…` su un numero, modo rigoroso).
- `genesi-dati-rovinati.mjs`: terza scena, 5/5; controprova 5 (4/4 iniezioni). Vicini otto banchi a zero KO.
- Giro `node` 47/0. Giro del browser `registro6` (pid 24855) ancora in corso.

## Prossimo passo atomico
Quando finisce il pid 24855: leggere `registro6.log` con `leggi-giro.mjs`. Poi lanciare a mano sul committato i banchi
nati o cambiati dopo eac0884f (genesi-dati-rovinati, e la sua controprova). Intanto: seconda passata sulla Home di
Genesi coi rilievi della nuvola (`genesiNuvole`) — 30 lavorazioni salvate, nomi lunghi, una senza data — a 390 px.
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
