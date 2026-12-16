# Checkpoint — 2026-12-16T17:11:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
18e40a88

## Completato
Genesi: il «Fronte 3D» (meshIn, loadFrontMeshFile) e il gancio loadFrontUrl passano da `fronteDaOBJ` →
`preShiftOBJ` (import da ./pointcloud.js). UTM: profilo identico al locale (prima fino a 0,11 m). Vertice rovinato:
il fronte si importa e la frase lo dice (`_notaScarti` in loadFrontMeshObject, anche sull'avviso delle quote al
limite e sul rifiuto). Banco nuovo genesi-fronte-obj-utm (porta 9557), registrato in tutti.mjs con controprova.
Guardie run-kpi (3474) con controprova 3/3. Tabella funzioni pagina Genesi: 187, 108 estraibili, 33 «nessuna»
(e corretto il «78» che era già 79). GLB con NaN misurato: nessun danno visibile, lasciato.
Contatori: prove 3.987, asserzioni 4.881, esecuzioni 696, file di banco 319.

## Stato
giro-genesi-29 in corso su 055e86e5 (pid 17990): leggerlo SOLO con leggi-giro.mjs quando finisce. Il banco nuovo non
è in quel giro (è su un commit precedente): entra nel prossimo.

## Prossimo passo atomico
Stessa domanda «chi altro legge questo formato con una copia più debole?» sugli altri formati: il CSV dei fori
(riconCampoFile, riconciliazione da Campo) — righe rovinate contate e dette? Aprire il lettore, leggere la sua
destrutturazione delle colonne PRIMA di scrivere il CSV di prova. Poi leggere giro-genesi-29.
