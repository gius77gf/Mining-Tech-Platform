# Checkpoint — 2026-12-17T14:55:54Z

## Tipo
unit-complete (prodotto: frase del salvataggio non riuscito)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
6e5ffe45 (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `genesi-data.js`: `fraseSalvataggioFallito(cosa, errore, online)` (importa `motivoDatiNonSalvati` da dw-shell);
  `genesi.html`: `_salvataggioFallito` la usa. `run-kpi` 3486/0 (+1), controprova in worktree.
- Prove 4.003, asserzioni 4910, condiviso 557/557, estraibili 107 su 188 (con la ragione scritta).

## Ancora in sospeso
`genesi-visore-lettore.mjs` dopo il giro 37 (versione pronta in `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/banchi/genesi-visore-lettore.nuovo.mjs`).

## Prossimo passo atomico
Registro del giro 37 per `genesi-visore-lettore`. Poi: gli altri `catch` della pagina che scrivono un `e.message`
(grep `\.message` vicino a `toast(`), uno per uno: chi lancia quella frase, è nostra?

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109, 110 in attesa del fondatore.
