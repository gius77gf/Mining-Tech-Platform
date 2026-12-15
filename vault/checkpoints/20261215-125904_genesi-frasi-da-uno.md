# Checkpoint — 2026-12-15T12:59:04Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
764b35a4

## Completato
- `eAltri` e `tuttiI` nel modulo di Genesi: niente più «e altri 1» (tre posti) né «per tutti i 1 foro» / «Entra in
  tutti i 1 foro verificato» (riga «Carica nel foro» della scheda). Prova node con controprova.
- `genesi-foro-per-foro`: l'attesa dopo il ricaricamento di un file aspetta il messaggio dell'import invece di 1,8 s
  fissi (due KO intermittenti sotto carico). 6 copie in parallelo a posto.

## Stato roadmap
Seconde passate su Genesi: frasi da uno cercate per «tutti i / gli altri / e altri».

## Prossimo passo atomico
Cercare negli altri banchi di Genesi le attese a tempo fisso dopo `setInputFiles` (stessa famiglia del KO intermittente
di oggi): `grep -n 'setInputFiles' apps/deepwork-id/tests/browser/genesi-*.mjs` e guardare che cosa segue. Dove la
pagina dà un segnale (un messaggio, un elemento che compare) si aspetta quello; si prova lanciando il banco in 5-6
copie insieme.

## Blocchi
Decisioni aperte del fondatore: 99, 98, 92, 81, 65/49/50/46/87/43, 34.
