# Checkpoint — Genesi: CloudCompare anche come scrittore di superfici

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su c1508644

## Completato
- `campioni/ply-da-cloudcompare/genera.sh`: costruisce `parete.obj` in UTM dal campione di trimesh (awk, sei decimali),
  la fa risalvare da CloudCompare in OBJ (`mesh.obj`, dodici decimali) e in PLY testo (`mesh_testo.ply`, sei cifre,
  3.360 facce); toglie le righe con la data (anche il «# Created» dell'OBJ); verità estesa. Rigenerato due volte: md5
  identici.
- run-pointcloud 72 → 73: l'OBJ non dice niente; il PLY in testo ha le facce della verità e `[1, 0.001, 10]` (asse Z).
  Contatori 4.024, asserzioni 4.943.
- Misure a margine, senza codice: parseXYZ su 1.000.000 di righe (spazi+colore, virgole, punto e virgola) ieri 2795 /
  1275 / 1674 ms, oggi 2541 / 1079 / 1677 — nessun rallentamento; il BOM del «CSV UTF-8» si legge già.
- Giro 52 in corso (pid 19238).

## Prossimo passo atomico
A giro 52 finito: leggerlo; aggiungere a `genesi-visore-precisione` `!/Precisione/` sul PNEZD senza nomi (con la sua
iniezione) e, se utile, `mesh_testo.ply` di CloudCompare (riga «Precisione … 10 m (asse Z)»).

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
