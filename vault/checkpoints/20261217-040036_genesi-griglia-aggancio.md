# Checkpoint — griglia del Progetto 2D: banco nuovo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente 0b1befba)

## Completato
- Censimento: 17 comandi su 207 con `id` nella pagina di Genesi non sono nominati da nessun banco. Quasi tutti sono
  campi del pannello letti in blocco; quello scoperto davvero era `#dlSnapPasso` (passo della griglia 2D).
- Banco nuovo `apps/deepwork-id/tests/browser/genesi-griglia-aggancio.mjs` (porta 8764): 7 prove col mouse vero;
  controprova (tendina staccata) 3 KO esatti. Registrato in `tutti.mjs` dopo `genesi-snap-estremo`.
- Contatori: esecuzioni 714, file di banco 328 (DEVELOPMENT, STATO_PRODOTTO, DECISIONI_WEEKEND, ROADMAP).

## Prossimo passo atomico
Leggere giro-genesi-33 con leggi-giro quando il pid 22569 muore (log in scratchpad/forzati/giro-genesi-33.log); il
giro 33 NON contiene i due banchi di oggi (griglia, incolla ultimo foro): entrano nel giro 34, da lanciare dopo aver
letto il 33. Rimasti dal censimento, da guardare uno per uno: `sito-c-rif` e `sito-c-org` (import della legge di
sito: tendine del riferimento e dell'origine del file), `dlIsoStep` (passo delle isocrone).

## Blocchi
Nessuno.
