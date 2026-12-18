# Checkpoint — i tasti della pianta detti nei suggerimenti dei bottoni

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 9e70d7a5)

## Completato
- `apps/genesi/genesi.html`: «✕ Elimina» (foro), «✕ Elimina selezionati» e «✓ Fine tratto» dicono il loro tasto nel
  suggerimento e in `aria-keyshortcuts`.
- `genesi-tasti-pianta.mjs` 11 prove (era 10); sana 11/0, controprove 5 e 2 KO attese; sul codice di prima la prova nuova
  cade. `genesi-nomi-comandi` e `genesi-tastiera-comandi` uscita 0. giro-node anche in ora italiana: 94/0.

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con `leggi-giro.mjs`,
scriverne la riga, poi lanciare il giro 44 sul commit di testa. Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
