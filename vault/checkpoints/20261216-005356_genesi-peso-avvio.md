# Checkpoint — 2026-12-16T00:53:56Z

## Tipo
unit-complete (misura, nessuna modifica al prodotto)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
1b175bc9 (il commit di questa unità contiene anche questo file)

## Completato
- Peso del primo avvio misurato (3,3 MB grezzi, ~1 MB gzip); scartato con ragione il caricamento al bisogno dei lettori
  GLTF/OBJ (romperebbe l'import di un fronte senza rete). Nessun timer ricorrente nelle pagine di Genesi.

## Prossimo passo atomico
Verificare che il service worker di Genesi metta davvero in copia i lettori GLTF/OBJ e three.js: aprire la pagina, poi
`context.setOffline(true)`, ricaricare e importare un .obj piccolo nel 3D («Fronte 3D»). Se l'import fallisce senza
rete, è un difetto vero (la ragione scritta sopra sarebbe falsa).

## Blocchi
Nessuno.
