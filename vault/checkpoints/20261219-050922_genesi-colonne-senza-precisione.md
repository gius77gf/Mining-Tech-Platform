# Checkpoint — Genesi: con le colonne lette male, niente «precisione» di colonne sbagliate

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su dfc4300a

## Completato
- `nuvola-poc.html` (`placeCloud`): `const _ordine=ordineDaControllare(p.pos); if(_ordine) passoFile=null;` e
  `afterPlace(…, _ordine ? null : passoAParole(…), _ordine)`. Trovato nello scatto a 320 px del PNEZD senza nomi
  (riga «Precisione … passi di 1 m (asse X)», dove X era il numero del punto).
- Misura a 320 px (sonda): `pnezd_senza_nomi.csv`, CloudCompare `testo.ply`, Open3D `utm.obj` — pagina 320/320, nessuna
  riga del riquadro che esce, nessun valore fuori schermo; scatto guardato.
- run-pointcloud: tre asserzioni sul sorgente aggiornate alla chiamata nuova; 72/0.
- Giro 52 (`--solo=genesi-`, su dfc4300a) in corso dalle 05:06 (UTC), pid 19238.

## Prossimo passo atomico
A giro 52 finito: leggerlo; in `genesi-visore-precisione` aggiungere `!/Precisione/` all'asserzione del PNEZD senza nomi
(con un'iniezione che rimetta la riga: `_ordine ? null : passoAParole` → `passoAParole`), e rilanciare quel banco e la
sua controprova.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
