# Checkpoint — 2026-12-05T13:06:45Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
96f8cd4b — Genesi 2D: le caselle di una riga sulla stessa linea anche a 320 px

## Completato
- Scatti 320×640 guardati (Home, 2D, 3D, Parametri). Unico difetto: casella storta di 12 px nel modulo 2D a 320 px
  → `.dc-f{justify-content:flex-end}`; banco `genesi-campi-allineati.mjs` (4 prove, controprova OK). 563/260; 4675.

## Prossimo passo atomico
La stessa domanda (caselle di una riga sulla stessa linea) nelle altre griglie di campi di Genesi che non sono
`.dc-grid`: il pannello «Parametri» del 3D (`.row` con label e input), la finestra della legge di sito («Aggiungi un
referto», 2×2), la riconciliazione. Misurare a 320 px prima di toccare.

## Blocchi
Decisioni del fondatore: 33, 65, 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
