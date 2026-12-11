# Checkpoint — 2026-12-11T07:54:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
b88204c1

## Completato
**Lo spazio del browser bloccato.** Misurato: con `localStorage` che solleva già in lettura, Genesi restava sullo
schermo d'avvio (la porta leggeva `globalThis.localStorage` nudo); con lo spazio pieno al primo avvio «Ho capito»
sollevava. Corretto:
- `genesi-data.js`: `storageDelBrowser(g)` (c'è e risponde? se no null) e `memoria: !_stVero` nella porta locale;
- `genesi.html`: `maybeConsent` e `consensoOk` protetti, l'avviso all'avvio quando `GDB.memoria`, e
  `_soloInMemoria()` aggiunto ai quattro «✓» (volata, copia, scatto, riconciliazione).
Prove: run-kpi 3389 (+1, controprova su worktree: cade), `genesi-spazio-pieno` 11 prove (controprova 8 KO). Vicini: 21
sani a 0, 5 controprove OK. giro-node 47/0. Contatori: nove suite 3.891, giro node 4759, condivisi 485/485
(genesi-data 311), pagina 187 funzioni / 110 estraibili.

## Prossimo passo atomico
Seconde passate su Genesi. Candidato: il primo caricamento SENZA rete e il service worker (`apps/genesi/genesi-sw.js`):
che cosa vede chi apre Genesi in cava senza segnale dopo averla aperta una volta in ufficio? (misurare con Playwright
`context.setOffline(true)` dopo una prima visita; guardare se il SW è registrato e che cosa mette in cache). Restano
in attesa del fondatore: permesso per `numeroScritto` in shared/, decisione 96, il file `/ca-contro.log` alla radice.

## Blocchi
Nessuno nuovo.
