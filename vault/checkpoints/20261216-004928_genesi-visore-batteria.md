# Checkpoint — 2026-12-16T00:49:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
801466f9 (il commit di questa unità contiene anche questo file)

## Completato
- Visore della nuvola: ridisegno a richiesta (camera, scena, interazioni, ridimensionamento, rete di sicurezza 1/s).
  Da ferma 9 disegni in 3 s invece di 540; in movimento 180 al secondo come prima. Otto banchi del visore verdi.
- Nuovo banco genesi-visore-batteria (porta 9401), registrato: 670 esecuzioni, 308 file, 4852 asserzioni. Giro node 47/47.
- Due riavvii del worker durante il ciclo: il giro node ora si lancia con nohup e si aspetta il PID.

## Prossimo passo atomico
La stessa domanda sulla scena 3D della pagina principale di Genesi: `renderSim` ridisegna anche quando la simulazione è
ferma e nessuno tocca la camera? Contare i disegni con la stessa sonda (`unforo/disegni.mjs` adattata a genesi.html, 3D
aperto e fermo). Se sì, misurare prima quanti punti la cambiano — la scena 3D è molto più ricca del visore.

## Blocchi
Nessuno.
