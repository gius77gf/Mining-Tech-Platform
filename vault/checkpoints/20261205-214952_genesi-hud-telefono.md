# Checkpoint — 2026-12-05T21:49:52Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
db1dcd60 — Genesi 3D: bussola e scala si vedono anche sul telefono

## Completato
- Visore con nuvola LAS al telefono: ritaglio coerente coi cursori, «Esporta» raggiungibile (44 px, centro
  suo) — nessun difetto.
- Simulazione 3D in emulazione telefono: bussola e scala stavano SOTTO la barra in basso su iPhone SE e
  Pixel 5 (misurato con `elementFromPoint`). `hudUpdate` adesso le porta sopra chi occupa l'angolo; sul
  computer restano a 14/44 px. Id `hudNord`/`hudScala`.
- Banco `genesi-hud-telefono.mjs` (13 + controprova 4 KO), registrato; runner sul commit con i banchi 3D
  vicini (tasti, guida rapida, sparo-cumulo): 8 a posto.
- Roadmap Genesi blocco 7 aggiornata (753a6eec). Conti: 569 / 263, giro node 4678.

## Osservato, non toccato
Il toast («Qualità ridotta a Media per fluidità») sul telefono copre per qualche secondo la riga
«pronto · fps · ms» della barra del tempo: è passeggero, e la posizione del toast è quella del core.

## Prossimo passo atomico
Controllare se il fondatore ha risposto a una decisione. Se no: in emulazione telefono, aprire i pannelli del
3D che restano («⚙ Parametri», «Fronte 3D», «Importa», «Esporta») e misurare per ognuno se il suo «chiudi» e i
suoi comandi sono raggiungibili sopra la barra in basso (`elementFromPoint` al centro, dopo scrollIntoView).

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
