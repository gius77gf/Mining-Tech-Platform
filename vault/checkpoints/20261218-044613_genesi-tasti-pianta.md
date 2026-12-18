# Checkpoint — 2026-12-18T04:46:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 385c35c0)

## Completato
- `apps/genesi/genesi.html`: sulla pianta Canc/Backspace premono «✕ Elimina» o «✕ Elimina selezionati», Esc/Invio
  premono «✓ Fine tratto». Tacciono in un campo, con una finestra sopra, con Ctrl/Cmd/Alt, e Invio col fuoco su un
  bottone. Le frecce restano senza effetto per scelta. «✕ Elimina» dice «Foro N eliminato».
- Ricerca (agente in sottofondo, solo mondo) sulle scorciatoie da tastiera, in coda a docs/RICERCA_CONTINUA_GENESI.md,
  col delta fatto da me sotto.
- Banco nuovo `genesi-tasti-pianta.mjs` (10 prove), due controprove (5 e 2 KO attesi): 730 esecuzioni, 335 file.

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con `leggi-giro.mjs`
e scriverne la riga in roadmap. Poi un giro 44 sui commit nuovi (tasti, trascinamento). Poi altre seconde passate.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
