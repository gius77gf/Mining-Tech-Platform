# Checkpoint — Genesi: il lettore dei punti in testo (virgola e spazio, PNEZD, colonna che non è una quota)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 96e9289c

## Completato
- `parseXYZ` (pointcloud.js): (1) `virgolaSpazio` — una riga senza «;» con «, » si spezza su `/\s*,\s*/` e si legge con
  `Number`; il «;» vince sugli spazi (celle `trim`); (2) l'intestazione si spezza sul suo separatore («;», «,», se no gli
  spazi), i nomi si normalizzano (maiuscole, unità fra parentesi tolte) e, se non ci sono X/Y/Z, valgono
  E/EST/EAST/EASTING, N/NORD/NORTH/NORTHING, Z/QUOTA/H/ELEVATION/ELEV/ELEVAZIONE/ALTITUDINE/ALTITUDE; `mappa.sep` fissa
  il separatore per tutte le righe; (3) `ordineDaControllare(pos)` — mediana di |z| su un campione > 10.000 m → frase.
- `nuvola-poc.html`: `afterPlace(…, ordine)` con la riga «Colonne» in arancio, solo per le nuvole.
- Prima/dopo misurati (prototipo in scratchpad, poi il modulo): PNEZD con intestazione 2 punti → 3 e numero del punto in
  X → est; «Est (m)…» 0 → 3; «X, Y, Z / 1.5, 2.5» 15 → 1,5; «500070.748, …» ×1000 → giusto; «1,5; 2,5» 0 → 3.
  Nessuna prova esistente cambia esito (run-pointcloud, run-kpi 3489/0).
- Prove: run-pointcloud 69 → 72 (4.023, asserzioni 4.941; `pointcloud.js` 26/26, condivisi 566); controprova in una
  worktree, una difesa alla volta: ognuna fa cadere solo la sua prova. Sonda nel visore (400 punti, tre forme).
- Mondo: PNEZD = Point#, Northing, Easting, Elevation, Description (help Autodesk Civil 3D, «About Point File Formats»,
  [seconda mano]: letto nei risultati di ricerca).

## Prossimo passo atomico
A giro 51 finito: leggerlo; poi in `genesi-visore-las` (o un banco nuovo del lettore in testo) le asserzioni del browser
per le unità del 19/12 rimaste senza: la riga del volume col passo, `passoFile` nel record, la nota del ritaglio, e i tre
file di punti in testo (PNEZD con e senza intestazione, virgola-spazio), con le loro iniezioni.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
