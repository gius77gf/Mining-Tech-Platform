# Checkpoint — 2026-12-15T05:47:16Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base ccd1fed4)

## Completato
Misura dalla foto, due riferimenti quasi alla stessa altezza: `misuraFotoFrammenti` dichiara `scalaNonPositiva`
(misura non calcolabile, ragione sui riferimenti), `stessaQuota` (media, nessun blocco «fuori») e `rapportoScala`;
la finestra lo scrive in giallo quando c'è un prolungamento. +1 prova run-kpi, controprove nei due punti, banchi foto
a posto, scatti 1366 e 320 guardati. **Decisione 99** scritta in `docs/DECISIONI_WEEKEND.md` (quanto prolungare).

Contatori: **3.956** (3448 + 330 + 83 + 46 + 9 + 8 + 7 + 3 + 22); giro-node **4834**, 47/0.

## Prossimo passo atomico
Secondo passaggio sulla misura dalla foto, stessa famiglia: un riferimento lunghissimo o cortissimo rispetto ai
blocchi (2 px per 100 cm) — la scala c'è ma la precisione del tocco (±1 px) pesa il 50%: misurare in scratchpad
quanto sposta l'x50 un errore di un pixel su un riferimento corto, e se è grande dichiararlo nella finestra.

## Blocchi
Decisioni del fondatore aperte: 99 (nuova), 98, 81, 65/49/50/46/87/43, 34.
