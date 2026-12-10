# Checkpoint — 2026-12-10T21:22:34Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente bacb3481)

## Completato
- Visore del rilievo (`nuvola-poc.html`) sul telefono: il riquadro «…oppure trascina qui il file» non si mostra più
  (hover:none, pointer:coarse, sotto 600 px); sul tablet resta. La riga dei gesti era già giusta.
- Banco `genesi-visore-telefono.mjs` (porta 9917): 3/3, controprova 1. 624 esecuzioni, 288 file.
- Home coi 30 rilievi guardata: niente da toccare.
- Vicini del visore 12/15/37/19 a zero KO. Giro `node` 47/0, 4745.

## Prossimo passo atomico
Quando finisce il pid 24855 (giro del browser su eac0884f): leggere `registro6.log` con `leggi-giro.mjs`. Poi lanciare
a mano sul committato, con le loro controprove, i tre banchi nati dopo eac0884f (genesi-dati-rovinati,
genesi-visore-telefono) e `genesi-finestre-esc` (cambiato). Alla prossima attivazione della routine: canarino prima.
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
