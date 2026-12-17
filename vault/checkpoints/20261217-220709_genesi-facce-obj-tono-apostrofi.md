# Checkpoint — 2026-12-17T22:07:09Z

## Tipo
unit-complete (cinque unità di seconda passata su Genesi, più il giro 40 spento di proposito)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
il commit che contiene questo file (base `4e565eb5`)

## Fatto
- **«1 diluiti / 1 concentrati»**: setaccio delle frasi da uno su tutto il sorgente di Genesi (25 righe candidate, una
  vera), corretta la riga «Energia per foro» della scheda; `genesi-griglie-limite` ha la quarta griglia (16/0,
  controprova 8/8).
- **Finestra del report bloccata**: frase e tono d'errore come Campo, Terra e Sentinella; «ha bloccato la finestra»
  nel vocabolario dei rifiuti di `run-kpi`.
- **OBJ con facce che chiamano un vertice che il file non ha** (oltre l'ultimo, zero, negativo troppo indietro, faccia
  prima dei suoi vertici, sole facce): il visore apriva una mesh NaN, il «Fronte 3D» rifiutava un fronte vero dando
  la colpa alle unità. `preShiftOBJ` le toglie e le conta (`facceSenzaVertice`), la frase è di
  `facceSenzaVerticeAParole` per le due pagine. Costo 1,0 → 1,09 s su 45 MB. `run-pointcloud` 56; banchi
  `genesi-visore-scartati` 11/0 (controprova 7 mirate) e `genesi-fronte-obj-utm` 8/0 (controprova 4 KO).
- **La prova del tono non vedeva le frasi con un apostrofo sfuggito**: cattura intera, «Non riesco a leggere» nel
  vocabolario, tono d'errore a «L'angolo di rotazione…» e «Non riesco a leggere il file…»; 18 rifiuti guardati.
- Ricerca (solo la metà sul mondo, commit `4e565eb5`): negli altri programmi uno strato bloccato si dice in modo
  neutro → i «I fori sono bloccati» restano neutri.
- Guardati e puliti: DXF (`dxfLeggi`), legge di sito (`sitoFit`), toast con `aria-live` come il core, numeri col punto.
- `giro-genesi-40` spento a 28 minuti (0 KO, 0 «non ho guardato») per non attestare un commit superato.

## Prossimo passo atomico
Lanciare `giro-genesi-41` da `apps/deepwork-id/tests/browser`:
`nohup setsid node tutti.mjs --solo=genesi- > $S/forzati/giro-genesi-41.log 2>&1 &`; il PID vero è quello di
`tutti.mjs` (lo stampa il contrassegno), non quello di `setsid`. Guardare che il registro cresca. Mentre gira non
toccare pagina, modulo né banchi di Genesi; prossime domande da fare su copia: il tono dei quattro messaggi lasciati
(«Non so su quanti fori dividere…», «Non si può: …», «File letto, ma la carica reale…», «… non può restare vuoto»), e
le entità DXF degeneri non contate.

## Blocchi
Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
