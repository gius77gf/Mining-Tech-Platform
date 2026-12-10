# Checkpoint — 2026-12-10T22:15:22Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 295c3cbe)

## Completato
- Provati i nomi ostili (codice dentro un nome) in tutti i posti di Genesi dove compaiono: nessuno esegue niente.
  Banco nuovo di guardia `genesi-nomi-ostili.mjs` (porta 9935): 5/5; controprova 4 (3/3 iniezioni; la quarta cade
  perché il conto di ciò che è stato eseguito è della pagina intera). 632 esecuzioni, 292 file.
- Misurati e a posto: lingua `it`, nessun bottone senza nome, le ⓘ del 2D (bersaglio = etichetta da 44 px).
- Giro `node` 47/0, 4749. Giro del browser `registro6` (pid 24855) ancora in corso.

## Prossimo passo atomico
Quando finisce il pid 24855: leggere `registro6.log` con `leggi-giro.mjs` (prima «non ho guardato», poi i KO).
Poi lanciare sul committato (worktree, DW_RADICE) `genesi-approfondimento-esc` e `genesi-nomi-ostili` con le
controprove.
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
