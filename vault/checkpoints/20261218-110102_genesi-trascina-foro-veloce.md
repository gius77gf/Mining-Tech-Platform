# Checkpoint — trascinare un foro con 180 fori costa la metà

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit
57dafdc5 — Genesi: trascinare un foro sulla pianta con 180 fori costa la metà

## Completato
- `apps/genesi/genesi-data.js` · `innescoSuMaglia`: arrotondamento pigro, risultato identico (prova in `run-kpi`
  contro la vecchia forma, ora con dodici maglie a caso sul confine; controprova a mano: soglia 0,06 e guardia del
  «fuori fascia» tolta → la prova cade in tutti e due i casi). Misura: 15,4 → 8,7 ms a passo, 51,6 → 35,7 con CPU ×4.
- Controlli fatti senza trovare difetti (nessuna modifica): i sei campi che nessuna prova nomina (costi ed errori di
  foratura) sono difesi dalla guardia comune su «abc» e sul campo vuoto; il segno di fuoco col tasto Tab c'è su
  tutti gli elementi raggiunti in Home (12), Progetto 2D (37) e 3D (39) — i due «senza segno» della prima misura erano
  la transizione CSS a metà; i 113 bottoni con un nome sono tutti citati da almeno un banco.
- Lezione: lanciata per sbaglio una ricerca già fatta (letture sotto soglia: `reports/Letture sotto soglia nella legge
  di sito.md`, decisione 72), fermata subito e senza file scritti. Prima di lanciare una ricerca si guarda `reports/`.

## Stato
Giro 45 (PID 20018, su 9182a96c) in corso.

## Prossimo passo atomico
Quando il giro 45 finisce, leggerlo con `node apps/deepwork-id/tests/browser/leggi-giro.mjs` sul registro
`$S/forzati/giro-genesi-45.log`, scriverne la riga e lanciare il giro 46 sull'ultimo commit (entra il banco della voce
dei cursori). Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–114 attendono il fondatore.
