# Checkpoint — 2026-12-16T00:54:24Z

## Tipo
unit-complete (correzione di un documento)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
af853188 (il commit di questa unità contiene anche questo file)

## Completato
- La ragione scritta per non caricare al bisogno i lettori GLTF/OBJ («senza rete non ci sarebbero») era falsa: il service
  worker li precarica per nome (`CORE` in genesi-sw.js). Corretta in roadmap con la ragione vera (guadagno piccolo).
- Lezione: verificare una ragione PRIMA di scriverla in un documento, non dopo — l'avevo messa nel prossimo passo invece
  che prima del commit.

## Prossimo passo atomico
Misurare l'avvio di Genesi sul telefono emulato (Playwright con `devices['Pixel 5']` e CPU rallentata 4× via CDP
`Emulation.setCPUThrottlingRate`): tempo fino alla Home utilizzabile e quanto ne prende la lettura del codice (Performance
trace, voce «Compile/Evaluate Script»). Solo se la lettura dei lettori 3D pesa più di ~50 ms vale caricarli al bisogno.

## Blocchi
Nessuno.
