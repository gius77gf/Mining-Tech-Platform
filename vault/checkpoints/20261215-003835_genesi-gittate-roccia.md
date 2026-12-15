# Checkpoint — 2026-12-15T00:38:35Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
39880f71 — genesi: le due gittate del flyrock chiedono la resistenza a `rocciaUsata`

## Completato
- `stimaGittata` e `flyrockInverso` leggono l'UCS da `rocciaUsata` (120 ingressi provati identici). Giro node 47/0.
- Sonde dei campi a zero sulla scheda: nessun numero costruito su uno zero che non sia uno zero misurato.

## Prossimo passo atomico
1. Leggere `giro-genesi-9` (registro `scratchpad/giro-genesi-9.log`) quando finisce; se 0 KO, portare avanti la
   cartella viva (`git fetch` + `git merge --ff-only FETCH_HEAD`) e lanciare il giro sulle passate 1–129 del commit
   nuovo solo se i banchi toccati da questi commit (`genesi-parole-del-codice`) non sono già nelle 130+.
2. Ancora la stessa famiglia: `parametriSwebrec(_x50, B, S, D2.frat)` riceve il campo grezzo e decide «media» con
   `|| 1.0`: passargli `rocciaUsata(...).frat` così la fratturazione è scelta in un posto solo (stessa prova a
   tappeto prima di cambiare).

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
