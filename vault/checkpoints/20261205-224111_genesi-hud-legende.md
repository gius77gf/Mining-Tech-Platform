# Checkpoint — 2026-12-05T22:41:11Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
531b41b9 — Genesi 3D: il popup del foro e le legende non stanno sotto a niente

## Completato
- «niente fuori schermo» sul commit delle camere: 1 a posto.
- Popup del foro e legenda delle quote: sul telefono sotto la barra del tempo → salgono (hudUpdate). ✕ del
  popup 44×44 al tocco. Legenda dei raggi-X: sul computer copriva «Modella fronte» → parte sotto la colonna
  delle camere; sul telefono passa a sinistra se si sovrappone a quella delle quote. Bussola: schiva le
  legende in più passate, si nasconde se non c'è posto.
- Banco `genesi-hud-legende.mjs` (18 + controprova 5 KO); runner sul commit con i banchi 3D vicini (hud,
  camere, selezione foro, timing, guida, tasti, modella): 17 a posto.
- Conti: 573 / 265, giro node 4680.

## Limite dichiarato
iPhone SE con raggi-X E quote accese: le due legende si sovrappongono ~34 px (centri liberi).

## Prossimo passo atomico
Controllare se il fondatore ha risposto. Se no: aggiungere al blocco 7 della roadmap Genesi le tre unità del
3D al telefono (bussola, camere, popup/legende) e poi passare ai pannelli «Fronte 3D» / «Importa» /
«Esporta» al telefono (i loro toast e le finestre che aprono), stesso metodo.

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
