# Checkpoint — 2026-12-15T06:55:57Z

## Tipo
unit-complete (correzione)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base a52359b0)

## Completato
Correzione di due righe di roadmap e di un commento del modulo scritti oggi: dicevano che il core scrive i ritardi
(e la carica) come testo in file che Genesi importa. Verificato: il core oggi NON esporta un file di volata e Genesi
non legge le volate del core. Le correzioni al lettore restano giuste (un file di volata lo può scrivere chiunque), ma
il caso «sulla forma della dimostrazione del core» è costruito. Annotato anche che i nomi dei campi non combaciano
(core: `default.kg_per_foro`, `maglia`; Genesi: `default.carica_kg`, `geometria`) — non un difetto oggi.

## Prossimo passo atomico
1. A giro-genesi-14 finito: leggerlo, poi portare avanti la cartella viva.
2. Giro mirato sui banchi toccati dopo eae54fcc (import-fuori-limite, foro-per-foro, misura-foto) sulla copia nuova.

## Blocchi
Decisioni del fondatore aperte: 99, 98, 81, 65/49/50/46/87/43, 34.
