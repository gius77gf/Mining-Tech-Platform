# Checkpoint — Genesi: il limite del controllo degli assi (ricerca), decisioni 86 e 107

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su e961266b

## Completato
- Ricerca (agente haiku) sull'asse in alto degli OBJ esportati dai programmi del drone: nessuno lo documenta. Verificato
  da me alla fonte: ODM tiene lo spostamento UTM a parte (`opendm/types.py`, `get_proj_offset`), e la pagina degli output
  chiama `odm_textured_model_geo.obj` «georeferenced». Aggiunta alla decisione 86 (limite della strada D) e sezione nuova
  in `RICERCA_CONTINUA_GENESI.md`.
- Decisione 107: quarto caso di messaggio lungo (430 caratteri, «Fronte 3D» coricato a poche cifre), misurato a 320 px.
- Misurato e scartato: i campi dei costi del Progetto 2D non trasformano un valore illeggibile in zero (guardia sul
  campo; sonda `scratchpad/assi/sonda-costi.mjs`).
- Il giro 54 (pid 21535, su b13b49f7) cammina: 80 passate, 0 KO veri.

## Prossimo passo atomico
Quando il giro 54 ha passato `genesi-visore-precisione` (o è finito): applicare `scratchpad/assi/banco-export.cjs` in
`apps/deepwork-id/tests/browser/`, lanciare sana e controprova, committare. Poi leggere il giro 54.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
