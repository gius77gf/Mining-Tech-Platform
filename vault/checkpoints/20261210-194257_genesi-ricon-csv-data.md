# Checkpoint — 2026-12-10T19:42:57Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 1ca2f45a)

## Completato
- CSV della Riconciliazione di Genesi: la colonna «data» ha una forma sola (aaaa-mm-gg hh:mm nell'ora locale); i
  timbri vecchi con la Z non escono più in ora di Greenwich accanto ai nuovi. `timbroRiconciliazione` nel modulo
  (usata anche da `nomeRiconciliazione`); qualunque timbro che non sia un istante ISO col fuso esce identico.
- run-kpi 3382 (UTC e Europe/Rome); controprova su worktree: cade.
- Banco `genesi-riconciliazione-storico`: preme «Esporta» e legge il file (6/6, controprova 4, 3 iniezioni).
- Vicini: documenti-che-escono 109, riconciliazione-oversize 10. Giro `node` 47/0, 4740 asserzioni.

## Prossimo passo atomico
Seconda passata su Genesi, superficie nuova: la finestra «Composito» (signature hole / onda caricata) — caricare
un'onda lunga (es. 4000 campioni) e una corta, a 390 e 1366 px; scatti guardati; poi premere l'export
(`genesi_composito_*.csv`) e aprire il file. Prima leggere `genesi-signature-hole-file.mjs` e
`campione-scappato.mjs` per sapere che cosa è già chiesto.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
