# Checkpoint — Genesi: anche il «Fronte 3D» dice il passo del file

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 2f258008

## Completato
- `pointcloud.js`: `passoDeiVertici(gruppo)` — le posizioni a 32 bit di un modello three.js caricato, PRIMA dei nodi
  (getX/getY/getZ); null se nessuna è a 32 bit. Il visore (`placeMesh`) la usa al posto del calcolo scritto nella pagina.
- `genesi.html` (`loadFrontMeshObject`): `_passoTxt` (prima il passo delle cifre dell'OBJ che porta `fronteDaOBJ`, poi
  quello a 32 bit); appeso a `_notaScarti` («— ⚠️ il file distingue solo passi di …»), la frase d'importazione comincia
  con «⚠» e ha il tono `warn`. Con lo spostamento nel nodo: «✓» come prima.
- Prove: run-pointcloud 65 → 66 (4.016 → 4.017; asserzioni 4.934 → 4.935; `pointcloud.js` 22/22 → 23/23, condivisi
  562 → 563). `genesi-fronte-importato` 8 → 10 (i due GLB di trimesh in UTM), controprova 5 KO. Rilanciati i vicini:
  `genesi-fronte-obj-utm` (8/0) e `genesi-visore-las` (42/0). In `run-kpi` la regex sulla frase d'esito del «Fronte 3D»
  allargata al tono (`_notaScarti, _passoTxt ? 'warn' : undefined`): 3489/0.
- Misurato, senza farne una prova: i due file di Open3D (`mesh-da-open3d`, Z in alto) nel «Fronte 3D» dicono già l'asse
  («Genesi lo legge coricato: esportalo con Y in alto») e adesso anche il passo (10 m l'OBJ, 0,5 m il GLB). Sull'OBJ
  solo 2 quote su 12 escono da 5–20 m: le altre dieci valgono **10 m**, cioè il nord quantizzato letto come altezza —
  ed è la ragione per cui la nota sul passo serve proprio lì.

## Prossimo passo atomico
Altre seconde passate su Genesi (lo spunto del GLB di Open3D sdraiato è chiuso dalla misura qui sopra). Candidato: la
sezione «Rilievo» di genesi.html legge CSV di punti (`rilievoDevFile`, deviazioni dei fori): guardare se anche lì un
file con coordinate UTM a poche cifre passa senza dirlo.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
