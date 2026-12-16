# Checkpoint — 2026-12-16T15:54:30Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
c72dd0bc

## Completato
Genesi — il lettore DXF (`dxfLeggi`) non fa più sparire in silenzio:
- la LINE con un estremo illeggibile o mancante → `nonLette['LINE (estremi illeggibili)']`;
- la LWPOLYLINE / POLYLINE senza due vertici leggibili → `nonLette['… (vertici illeggibili)']` (stessa frase);
- i vertici illeggibili di una polilinea che entra lo stesso → `verticiPersi`, e una riga nel bilancio dell'import.
Silenziose di proposito: lunghezza zero, polilinea con un solo vertice sano, polilinea tutta nello stesso punto.
Prova in run-kpi (+1, 3473) con controprova su worktree: 5 iniezioni, 5 cadute. dxf-da-cad 54/0, genesi-dxf-import 37/0.
Pagina vera con due file rovinati: messaggi giusti, scatto letto.
Contatori: prove 3.984, asserzioni 4.877.

## Stato
giro-genesi-29 in corso su 055e86e5 (pid 17990, log scratchpad/forzati/giro-genesi-29.log): leggerlo SOLO con
leggi-giro.mjs quando finisce. Non toccare banchi esistenti finché gira.

## Nota
Tre file di prova sono finiti per sbaglio nella radice del contenitore (/dxf-data-prima.js, /dxfprova.mjs,
/giro-node-out.txt) per una variabile $S non impostata: innocui, il contenitore è temporaneo; la rimozione l'ha
fermata il controllo di sicurezza. Da qui in poi S va impostata in ogni comando.

## Prossimo passo atomico
Stessa prova sugli altri lettori rimasti di Genesi: il visore nuvola (PLY/OBJ/XYZ in nuvola-lettore.js) con righe
o vertici rovinati — contare che cosa scarta e se lo dice. Poi leggere giro-genesi-29 con leggi-giro.mjs.
