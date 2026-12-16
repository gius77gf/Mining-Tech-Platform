# Checkpoint — 2026-12-16T00:56:28Z

## Tipo
unit-complete (misura + decisione per il fondatore)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
4e816675 (il commit di questa unità contiene anche questo file)

## Completato
- Profilo dell'avvio di Genesi (Pixel 5 simulato, CPU 4×): lettori GLTF/OBJ < 4 ms → niente caricamento al bisogno.
- 1,8 s di attesa a vuoto per la schermata d'avvio fissa a 1,25 s → DECISIONI_WEEKEND riga 102 (consigliato: come il core).
- Sonda in `unforo/avvio2.mjs` (profilatore CDP acceso PRIMA del caricamento: i contatori accesi dopo davano zero).

## Prossimo passo atomico
Stessa misura del profilo sul visore della nuvola (`nuvola-poc.html`), che si apre dalla Home: tempo fino al primo
fotogramma e chi lo consuma. Poi seconde passate su altre famiglie.

## Blocchi
Nessuno.
