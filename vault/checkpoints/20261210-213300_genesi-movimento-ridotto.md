# Checkpoint — 2026-12-10T21:33:00Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 925ab9f3)

## Completato
- Genesi rispetta il movimento ridotto come il core (transizioni spente, entrate di finestre/schede e respiro del
  bagliore fermi; resta la barra del caricamento) e monta l'alone della Home solo col mouse vero.
- Banco `genesi-movimento-ridotto.mjs` (porta 9923): 5/5, controprova 3. 626 esecuzioni, 289 file.
- Cercati i testi solo-mouse/tastiera: niente di visibile sul telefono da correggere.
- Vicini 18/13/6/12/36 a zero KO. Giro `node` 47/0, 4746.

## Prossimo passo atomico
Quando finisce il pid 24855: leggere `registro6.log` con `leggi-giro.mjs`; poi lanciare a mano sul committato, con le
controprove, i banchi nati o cambiati dopo eac0884f (genesi-dati-rovinati, genesi-visore-telefono,
genesi-movimento-ridotto, genesi-finestre-esc). Alla prossima attivazione della routine: canarino prima.
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
