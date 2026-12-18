# Checkpoint — 2026-12-18T04:23:25Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è b3cf5052)

## Completato
- `apps/genesi/nuvola-poc.html`: la cornice «lascialo qui» conta ingressi e uscite del trascinamento (`_dentro`) e si
  spegne solo quando il file esce dalla finestra o è lasciato; un drop senza file (testo, collegamento) scrive
  `NESSUN_FILE` nella riga degli errori, che il file successivo pulisce.
- Banco nuovo `genesi-visore-trascina.mjs` (7 prove), registrato con la controprova (2 KO attesi): 727 esecuzioni,
  334 file. Numeri propagati.

## Stato roadmap
Riga nuova in vault/ROADMAP_SETTIMANA.md sopra quella dei tasti della foto.

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con
`node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>` e scriverne la riga. Poi altre interazioni senza banco
di Genesi: la rotellina sulla pianta (`wheel`, una sola prova in `genesi-pianta-schermo`), l'incolla nella tabella dei
fori fuori da una cella, `pointerleave` sulla tela; poi righe aperte di docs/RICERCA_CONTINUA_GENESI.md.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
