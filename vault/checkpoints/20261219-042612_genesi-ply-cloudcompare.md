# Checkpoint — Genesi: anche CloudCompare scrive il PLY in testo a sei cifre

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 43b0aa87

## Completato
- `campioni/ply-da-cloudcompare/` (genera.sh, binario.ply, testo.ply, verita.json): la nuvola di
  `xyz-da-open3d/xyz_utm.xyz` aperta con `-GLOBAL_SHIFT AUTO` e risalvata da CloudCompare 2.11.3. Binario → `double`;
  testo → sei cifre significative («500071 4.50005e+06 309.153»). Il generatore toglie la riga con la data, così due
  giri danno file identici (misurato con md5).
- run-pointcloud 67 → 68: testo `[1, 10, 0.001]` e la riga; binario `tipo [0,0,0]` e niente; la verità del generatore
  uguale a quella letta. Contatori 4.018 → 4.019, asserzioni 4.936 → 4.937.
- `docs/RICERCA_CONTINUA_GENESI.md`, riga 5·4: aggiunto che la precisione DEL FILE non si recupera e ora si dichiara.
- Giro 51 ancora in corso (pid 12982): nessun banco del browser toccato.

## Prossimo passo atomico
A giro 51 finito: leggerlo; aggiungere a `genesi-visore-las` la riga del volume col passo (vedi checkpoint
`genesi-volume-passo-file`) e, se serve, il PLY in testo di CloudCompare nel visore.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
