# Checkpoint — 2026-12-15T06:03:57Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base b38d3e00)

## Completato
La lunghezza del riferimento della foto scritta male non riceve più «Scrivi prima…»: usa `messaggioNumero`.
Banco `genesi-misura-foto` 28/0 (+2), controprova cade di 20. giro-node 47/0 (le nove suite non cambiano).

⚠️ La cartella viva NON è stata portata avanti a questo commit: `giro-genesi-14` (su eae54fcc) legge i banchi
dalla cartella viva, e il banco nuovo accuserebbe la copia vecchia di un difetto già curato. Si porta avanti a giro
finito.

## Prossimo passo atomico
1. A giro-genesi-14 finito: leggerlo (leggi-giro), poi `git fetch && git merge --ff-only FETCH_HEAD` nella cartella viva.
2. Continuare le seconde passate sulla finestra della foto: le altre frasi di quella finestra che usano un testo
   fisso dove il campo potrebbe essere scritto male (cercare `gLeggi(` nella pagina e guardare ogni toast accanto).

## Blocchi
Decisioni del fondatore aperte: 99, 98, 81, 65/49/50/46/87/43, 34.
