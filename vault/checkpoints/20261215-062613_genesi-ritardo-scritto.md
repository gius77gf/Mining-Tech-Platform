# Checkpoint — 2026-12-15T06:26:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base c31b5577)

## Completato
Import della scena 3D da un file di volata coi ritardi come testo: `ritardoScritto` e `versoDellaScena` nel
modulo; un ritardo vuoto non è più «0 ms» (capovolgeva il verso sulla forma della dimostrazione del core), «17,5ms»
non è più 175, «-5» non è 5; il messaggio conta i fori senza ritardo leggibile. +1 prova run-kpi; banco
`genesi-import-fuori-limite` 16/0, controprova cade di 8 (8/8 iniezioni). Contatori: **3.957**; giro-node **4835**;
condivisi **528/528**, genesi-data **346/346**.

Nota: un primo lancio di `genesi-frasi-limite` è uscito 1 senza nessuna riga rossa: era la porta presa a caso già
occupata (lo stesso successo dopo, con l'errore EADDRINUSE visibile). Due rilanci 42/0.

⚠️ La cartella viva NON è ancora stata portata avanti (giro-genesi-14 su eae54fcc legge i banchi da lì).

## Prossimo passo atomico
1. A giro-genesi-14 finito: leggerlo, poi portare avanti la cartella viva.
2. Lo stesso lettore debole sta nel CORE (`index.html`, `rms`: `parseFloat(String(f.ritardo||'').replace(/[^\d.]/g,''))||0`),
   ma il core è fuori dal mandato «solo Genesi»: segnalarlo in roadmap come riga aperta per quando il mandato torna.

## Blocchi
Decisioni del fondatore aperte: 99, 98, 81, 65/49/50/46/87/43, 34.
