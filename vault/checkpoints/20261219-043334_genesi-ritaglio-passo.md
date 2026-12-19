# Checkpoint — Genesi: il ritaglio esportato da un rilievo a passi grossi lo dice

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 7e8afd69

## Completato
- `testoRitaglio(pos, col, { …, passo })`: se `passo > 0,01 m` la nota aggiunge «Il rilievo d’origine distingue solo passi
  di X: i tre decimali delle coordinate nel file non sono misurati.» Il testo del file non cambia.
- `nuvola-poc.html`: `testoRitaglio(pos, col, { passo:passoFile, … })` — messo IN TESTA all'oggetto, così il pezzo che
  l'iniezione di `genesi-visore-ritaglio` cita resta identico (il giro 51, che gira su una copia vecchia, la usa ancora).
- Sonda (1366 px, «Esporta ritaglio»): CloudCompare `testo.ply` → nota con 10 m, file `500071.000 4500050.000 …`;
  `binario.ply` → nessuna nota, file `500070.748 4500050.634 …`.
- run-pointcloud 68 → 69 (4.020, asserzioni 4.938).
- Giro 51 ancora in corso: nessun banco del browser toccato.

## Prossimo passo atomico
A giro 51 finito: leggerlo con `leggi-giro.mjs`; poi in `genesi-visore-las` tre asserzioni con le loro iniezioni — la riga
del volume col passo (PLY in testo di CloudCompare o Open3D), `passoFile` nel record `genesiNuvole`, e la nota del
ritaglio esportato — più la controprova.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
