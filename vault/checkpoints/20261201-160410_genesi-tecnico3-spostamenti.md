# Checkpoint — 2026-12-01T16:04:10Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
83ef6d2a

## Completato
Prototipo «tecnico 3»: spostamenti partenza→arrivo a fine sparo (t ≥ T_FINE = max td+tl), un sasso ogni 10 con
spostamento > 1 m, vettore ORIZZONTALE a 0,3 m (in pianta, come i rilievi di movimento), punta a V, colore che va dal
grigio alla tinta della distanza, LineSegments2 1,3 px senza depthTest (sopra il cumulo). Interruttore «spostamenti a
fine sparo» nella legenda (44 px su tocco), `__genesi.spostamenti(on)`. Prima stesura in 3D dalla quota di partenza
scartata guardando lo scatto (dal drone sembrava pioggia). Patch aggiornata.

## Prossimo passo atomico
Vista in pianta ortografica nel prototipo: un quinto bottone camera «Pianta» che passa a una OrthographicCamera
dall'alto inquadrando il cumulo (altezza inquadrata = estensione del cumulo + margine), con OrbitControls bloccati
alla rotazione; N8AO e il diradamento delle quote devono usare la camera attiva.

## Blocchi
Decisioni 42–56 al fondatore; PR #345 non si unisce senza il suo OK.
