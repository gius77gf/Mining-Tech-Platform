# Checkpoint — genesi, l'import fuori dai limiti lo dice

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
1628e30b

## Completato
- Import `.volata.json` nel 3D: carica e profondità strette ai limiti ora dette nel messaggio («250 kg → uso 200 kg»).
  Banco nuovo `genesi-import-fuori-limite` (4/4, controprova), registrato (601 esecuzioni, 278 file). Giro node 47/47.
- Tabella dei fori a 390 e 1366 guardata: niente da correggere.
- Giro dei banchi di Genesi su 3a7b1ed8 in corso (pid 3703, registro `<scratch>/giro-genesi/registro2.log`); NON
  copre 1628e30b (l'import), che ha il suo banco provato a mano sano e controprova.

## Prossimo passo atomico
Quando il giro su 3a7b1ed8 finisce: leggerlo con `leggi-giro.mjs` (righe «non ho guardato» prima dei KO); se 0 KO
veri, scriverlo nella roadmap. Poi lanciare `tutti.mjs --solo=genesi-import,genesi-piano-dxf,genesi-3d` sulla copia di
HEAD per i banchi toccati dopo.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
