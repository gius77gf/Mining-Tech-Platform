# Checkpoint — Genesi: «Fronte 3D» da un modello in UTM con Z in alto lo dice coricato

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 3871e058

## Completato
- Misurato con una sonda (`scratchpad/assi/sonda-fronte.mjs`): `campioni/mesh-da-open3d/utm.obj` in «Fronte 3D» dava
  quote 10,75 · 11,75 · 10,25 · 10 · … · 5 · 5 e la frase «2 quote su 12 portate al limite». `utm.glb` (Open3D, Z in alto)
  già «tutte le 12»; `mesh.obj` di CloudCompare (Y in alto) e `utm-nel-nodo.glb` dritti.
- `genesi.html`: `fronteDaOBJ` porta `off`; `loadFrontMeshObject` calcola `_yVera` (centro del box + `off.y`) prima di
  normalizzare, e con `|_yVera| > 10000` dice «importato coricato… Nessuna delle N quote d'altezza è misurata»
  (tono `warn`, stesso `return` del ramo delle quote forzate).
- Banco `genesi-fronte-importato`: 11 asserzioni (sana 11/0), iniezione `_coricato = false`; controprova OK, uscita 0.
- run-pointcloud 74/0 (una prova sorgente nuova dentro una esistente), run-kpi 3490/0, sintassi pagine 34/0.
- Decisione 86: l'aggiunta del 19/12 nomina anche «Fronte 3D».

## Prossimo passo atomico
Lanciare il giro 54 (`tutti.mjs --solo=genesi-`) su questo commit e leggerlo con `leggi-giro.mjs`. Nel frattempo:
le quote del ramo «coricato» restano quelle lette sull'asse sbagliato dentro `P.foriH` (come già nel ramo delle quote
forzate) — guardare se la scheda dei fori / il report le mostrano come misurate dopo un import così.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
