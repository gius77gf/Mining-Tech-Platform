# Checkpoint — 20261203-131749 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit
6d9a4ed1 — Genesi: dalla scheda di verifica al foro

## Completato
Ricerca «Verifica del progetto prima del tiro» + delta dal meccanismo. Bottoni «foro N» nelle righe «Carica nel foro» e
«Fori che si toccano» della scheda; banco genesi-scheda-al-foro.mjs 8/8, controprova OK; giro node 47/47 pulito.
Corretto anche il conto delle asserzioni del giro (4654 → 4656) che il commit della tabella aveva lasciato indietro.
⚠️ Lezione: il riepilogo del giro va letto per intero («numeri NON tornano» può venire dal giro stesso, non solo da
numeri-nei-documenti).

## Prossimo passo atomico
Altre righe della scheda che nominano fori a testo: «Relief per foro» (fori fuori fascia) e la MIC (fori della
finestra). Verificare dal codice quali indici hanno in mano e, se ce li hanno, passarli a `_bottoniFori`; estendere il
banco genesi-scheda-al-foro.mjs con un caso per riga (e la sua iniezione).

## Blocchi
Decisioni del fondatore (29–40, 42–76); LAZ (34); merge PR #345 senza OK.
