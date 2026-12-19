# Checkpoint — Genesi: i file in Unicode (UTF-16) si leggono

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 732458ee

## Completato
- `pointcloud.js`: `testoDaByte(buf)` — marca FF FE / FE FF → UTF-16 LE/BE; poi UTF-8 rigoroso; poi Windows-1252.
- `genesi-data.js`: `export const testoDelFile = testoDaByte` (alias, non copia); `nuvola-lettore.js` usa `testoDaByte`.
- Campioni LibreOffice: `punti_unicode.txt`, `sito_unicode.txt` (codifica 65535, tabulazione); `genera.sh` esteso, i
  file vecchi rigenerati identici.
- run-pointcloud 75/0 (prova nuova, sincrona: `genesi-data` importato in cima al file); run-kpi 3490/0; controprova in
  worktree (senza il ramo FF FE la prova cade). Contatori 4.026 → 4.027 in DEVELOPMENT, STATO, DECISIONI, ROADMAP.
- Giro 55 spento dopo dieci minuti: `genesi-visore-gltf` inietta proprio nella riga del lettore cambiata qui, e il giro
  l'avrebbe lanciato con l'iniezione nuova su una copia vecchia. Iniezione aggiornata (`testoDaByte`); controprova del
  banco 6/6, sana 17/0. Copertura dei condivisi 566 → 567 (`pointcloud.js` 27/27) in DEVELOPMENT.

## Prossimo passo atomico
Lanciare il giro 56 su questo commit e leggerlo con `leggi-giro.mjs`; poi un banco del browser che carichi `punti_unicode.txt` nel visore e
`sito_unicode.txt` nella legge di sito (DOPO che il giro 55 ha passato i banchi di quelle superfici, o in un file nuovo).

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
