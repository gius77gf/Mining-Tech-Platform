# Checkpoint — 2026-12-18T03:37:31Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è d9ad443b)

## Completato
- `apps/deepwork-id/tests/browser/genesi-scheda-grafica-tolta.mjs`: la controprova `--difetto=8` non pretende più
  un numero fisso di righe cadute. Il giro 42 (in corso su d9ad443b) l'ha presa con 2 righe invece di 1: senza la
  guardia anche il caso del telefono fa errori di pagina una volta su due. Ora: deve cadere la riga della finestra,
  e l'unica altra ammessa è «nessun errore di pagina» con errori del solo «visore al telefono».
- Prove: sano 15/0; `--difetto=8` tre volte OK; controprova intera 8 KO attesi; giudizio provato su 5 casi finti
  (2 giusti, 3 sbagliati). giro-node 47/0, iniezioni fresche 1316/1316. Nessun banco nuovo: conteggi invariati.

## Stato roadmap
Riga nuova in vault/ROADMAP_SETTIMANA.md sotto quella del giro 41.

## Prossimo passo atomico
Il giro 42 (PID 2472, registro `$S/forzati/giro-genesi-42.log`, partito 01:25:47Z su d9ad443b) è ancora vivo:
quando finisce, `node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>`; l'unica riga attesa fuori posto è
questa controprova (già corretta, il giro la lanciava dal disco prima del commit). Scrivere la riga del giro in
roadmap. Poi seconde passate su Genesi: righe aperte di docs/RICERCA_CONTINUA_GENESI.md e banchi del browser sulle
interazioni senza copertura.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
