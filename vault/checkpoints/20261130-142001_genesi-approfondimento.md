# Checkpoint — 2026-11-30T14:20:01Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
42f44411 — Genesi: la finestra «Approfondimento» sta sopra la barra in basso, e un banco la apre

## Completato
- `#esplInfo` da z-index 60 a 220 (come `.gmodal`): misurato a 360×640 col tocco, la barra in basso (70) restava
  sopra il velo e «3D» cambiava schermata dietro la finestra aperta.
- Banco `genesi-approfondimento.mjs` (23/0; controprova 9 cadute, uscita 0), registrato in `tutti.mjs` dopo
  l'ispettore del foro: 537 esecuzioni, 247 file. Documenti aggiornati.
- Giro node: 46 a posto + `numeri-nei-documenti` caduto per 535→537, corretto e rilanciato 43/0.

## Prossimo passo atomico
1. Accenti nei testi mostrati: lo script `$S/est/accenti.py` (S = scratchpad della sessione) corregge
   `apps/genesi/esplosivi.json` (piu→più ×10, densita→densità ×14 senza toccare la chiave `densita_gcc`,
   sensibilita→sensibilità) e cinque frasi di `genesi.html` (consiglio sull'impedenza, «faccia gia libera»).
   Se lo scratchpad è sparito: `grep -nE '\b(piu|densita|sensibilita)\b' apps/genesi/esplosivi.json` e le righe con
   «X50 piu fine», «VOD/densita (emulsione)», «molto piu &laquo;», «ed e piu economico», «faccia gia libera».
   Poi una prova in run-kpi che legge esplosivi.json (lettura FUORI dal test, prova sincrona) e pretende nessuna
   di quelle parole senza accento nei valori di testo.
2. Giro completo Genesi in corso su 71d5fff8 (`$S/est/giro-genesi4.log`): leggerlo con leggi-giro quando finisce.
3. Decisioni 42, 43, 44 aspettano il fondatore.

## Blocchi
Decisioni 28, 33–40, 42, 43, 44 del fondatore. Nessuno tecnico.
