# Checkpoint — 2026-12-17T21:37:58Z

## Tipo
unit-complete (tre unità: giro 39 letto, tono dei rifiuti composti, avvertenza del report)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
il commit che contiene questo file (base `96a6977e`)

## Fatto
- `giro-genesi-39` letto con `leggi-giro`: attesta `9025a844`, 2h39, arrivato in fondo, 366 banchi a posto, 0 da
  guardare, 0 righe «non ho guardato», 330 passate sane.
- Tono dei rifiuti: l'import della volata e del piano XML ora rifiutano col tono d'errore, il «Tocco» a vuoto in ambra.
  `run-kpi` conta gli argomenti delle chiamate `toast` la cui frase comincia come un rifiuto (prima guardava solo le
  frasi d'un pezzo); `genesi-file-sbagliati` chiede anche il tono. Ancora di `genesi-import-esplosivo-innesco`
  riallineata.
- Report stampato: `.foot` con `break-before:avoid` resta attaccato alle firme. `genesi-foglio-pagine` stampa con
  margini 10 mm **e** 0 mm (con soli 10 mm il caso non si vedeva mai) e ha la quinta asserzione «l'avvertenza mai sola».
- Verifica su worktree della copia da committare, ognuno sano e controprova:
  file-sbagliati 78/0 (controprova 9/9); import-esplosivo-innesco 13/0 (5/5); foto-tocco 47/0 (cade 43);
  foglio-pagine 5/0 (cade 2, 7 stampe su 54 con l'avvertenza sola). `iniezioni-fresche` 1312/1312.
  `giro-node`: 47 comandi a posto, 0 caduti (run-kpi 3487).

## Prossimo passo atomico
Lanciare `giro-genesi-40` da `apps/deepwork-id/tests/browser`:
`nohup setsid node tutti.mjs --solo=genesi- > $S/forzati/giro-genesi-40.log 2>&1 &`, guardare che il registro
cresca. Mentre gira non toccare pagina, modulo né banchi di Genesi: proseguire con la seconda passata (righe aperte di
`docs/RICERCA_CONTINUA_GENESI.md` e `docs/RICERCA_GENESI_CAD.md`, scatti, documenti aperti) preparando le correzioni
in worktree.

## Blocchi
Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
