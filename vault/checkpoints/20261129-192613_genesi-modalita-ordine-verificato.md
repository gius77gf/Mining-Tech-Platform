# Checkpoint — 2026-11-29T19:26:13Z

## Tipo
unit-complete (verifica)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
564ab6a2

## Completato
**Modalità di sparo: l'ordine di scoppio del 3D è quello del piano 2D, in tutte le modalità.** Misurato con uno strumento
che apre ogni modalità (`<scratch>/est/ordine.mjs`): riga, diagonale dx e sx, V-cut, box — i 24 tempi nominali del 3D
(`f.tNom`) coincidono UNO PER UNO con quelli dei fori della pianta (`D2.holes[].tDet`).
Banchi mirati del 3D sulla diagonale corretta (5443e487): **28/28**.
`genesi-estraibili`: il quarto punto cieco (dichiarazioni multiple) dichiarato nel file (564ab6a2), non curato: la
lettura completa provata produce nomi falsi.

Osservato e NON toccato, perché viene dal modello della sequenza (`sequenzaSuMaglia`), non dal disegno — da chiedere al
fondatore:
- «Riga per riga»: lungo la fila i fori scoppiano a 1,5 ms l'uno dall'altro (dichiarato nel codice: «passo fisso di
  1,5 ms»), quindi il «ritardo foro» non vale in questa modalità; la seconda fila parte al ritardo di fila (84 ms).
- Diagonale con direzione «dx» e file sfalsate: nessun foro scoppia a 0 ms, il primo a 21 ms — la distanza si misura dal
  foro più esterno di TUTTE le file, che con lo sfalsamento sta nella seconda fila. Con «sx» il primo è a 0.
- In «riga per riga» a 0,55 s resta un pilastro isolato in piedi: è un foro della fila che lo scatter del detonatore ha
  fatto partire più tardi; il pannello sparisce secco al distacco. Coerente coi tempi.

## Prossimo passo atomico
Riferire al fondatore e chiedere le due domande del modello della sequenza. Poi, sulle modalità: guardare le stesse
quattro modalità sul TELEFONO in qualità Base (`--viste=tel:390x844 --qualita=Base --sequenza=…`) a 0,55 / 0,85 / 1,8 s.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
