# Checkpoint — Genesi: la Home dice il passo del file accanto al volume; ricerca sulle cifre degli export

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 15024b2a

## Completato
- `genesi-data.js`: importa `passoInMisura` da `pointcloud.js`; `rigaRilievoSalvato` aggiunge «(il file distingue solo
  passi di X)» al volume quando `calcolo.passoFile > 0,01` e supera `calcolo.cella`. Prova in run-kpi (3490/0); sonda
  nella Home a 390 px.
- Ricerca di sottofondo (agente, solo il mondo) in `research_notes/Precisione degli export dei rilievi/`; riassunto
  nella ricerca continua di Genesi. Verificato alla fonte (sorgente di ODM, `opendm/gltf.py`): GLB a 32 bit locali, nessuna
  traslazione nel nodo, `CESIUM_RTC.center = [est, nord, 0]`, Draco `-qt 16 -qp 16` di serie.
- Contatori 4.025, asserzioni 4.944. Giro 52 in corso (pid 19238).

## Prossimo passo atomico
A giro 52 finito: leggerlo; poi in `genesi-visore-precisione` `!/Precisione/` sul PNEZD senza nomi con la sua iniezione,
ed eventualmente `mesh_testo.ply` di CloudCompare.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
