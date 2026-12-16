# Checkpoint — Genesi: la nuvola grande letta con la memoria di un telefono

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- `apps/genesi/pointcloud.js` `parseXYZ`: niente `txt.split` delle righe, vettori `Float64Array` che raddoppiano,
  liste normali restituite. 5 M punti: ~700 MB → 300 MB di tetto, 8,6 → 6,6 s. Identico al vecchio su 324
  combinazioni e oltre il raddoppio (copia del vecchio in `$S/nuvola-grande/pointcloud.prima.mjs`, sonde lì).
- Prova nuova in `run-pointcloud.mjs` (47); controprova su worktree: due difetti (raddoppio che perde colOk o pos)
  cadono; un'iniezione che non cambiava niente riconosciuta e sostituita (taglio dell'ultimo carattere: 11 cadute).
- Banchi del visore: batteria, gltf, las, rilievo, ritaglio, senza-rete verdi. Contatori: 3.974 prove.

## Prossimo passo atomico
Leggere `giro-genesi-24` (`$S/forzati/giro-genesi-24.log`, pid in `$S/forzati/giro.pid`) con `leggi-giro.mjs` — KO
previsto su `genesi-colori-forzati` «pallini». Poi: la stessa domanda della memoria per `parsePLY` e `parseLAS` con
nuvole da 5 milioni (i file binari: si legge con DataView, ma i punti vanno in liste generiche?).

## Blocchi
Nessuno. Decisioni aperte: 104, 103, 102, 101, 100, 99, 98, 92, 81, 78, 65…, 34.
