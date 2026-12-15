# Checkpoint — 2026-12-15T06:48:34Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 53d2e3af)

## Completato
`numeroDiFile(v, unita)` nel modulo: la carica e la profondità dei fori di un file di volata si leggono con la
virgola italiana e l'unità in fondo («12,5» non è più 12). `ritardoScritto` ne è un caso. Riancorate la prova
statica di G20 e un'iniezione di `genesi-foro-per-foro` (73/73, controprova cade di 120); la seconda iniezione di
`genesi-import-fuori-limite` rimette la lettura di prima intera (8/8 KO). Contatori: **3.958**; giro-node **4836**;
condivisi **529/529**, genesi-data **347/347**. Riga in roadmap; il lettore debole del CORE è segnalato lì, fuori mandato.

⚠️ La cartella viva NON è ancora stata portata avanti (giro-genesi-14 su eae54fcc legge i banchi da lì).

## Prossimo passo atomico
1. A giro-genesi-14 finito: leggerlo, poi portare avanti la cartella viva.
2. Poi un giro mirato sui banchi toccati oggi dopo eae54fcc, sulla copia del commit nuovo:
   `tutti.mjs --solo=import-fuori-limite`, `--solo=foro-per-foro`, `--solo=misura-foto` (con le controprove).

## Blocchi
Decisioni del fondatore aperte: 99, 98, 81, 65/49/50/46/87/43, 34.
