# Checkpoint — 2026-11-29T08:02:52Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
9ed0afaf

## Completato
**Genesi — le controprove dei banchi girano il verdetto (23 banchi). Lavoro sui banchi, non sul prodotto.**

Misura: giro di tutte le controprove di Genesi su una copia di `af112c8a` (`<scratch>/wt80-contro.txt`). 22 banchi con
`process.exitCode = ko > 0 ? 1 : 0` + `genesi-campi-assenti` uscivano 1 quando la controprova RIUSCIVA; il runner
(`codice === 0`) li contava «da guardare» (verificato: `tutti.mjs "--solo=input relativo/polare"` → «1 a posto, 1 da
guardare»), e li avrebbe contati «a posto» da ciechi.

Cura: in controprova uscita 0 ⇔ tutte le iniezioni hanno trovato il pezzo E almeno una prova è caduta; se no 3, con
la riga «✔ CONTROPROVA OK» / «✗ CONTROPROVA FALLITA: …». Rilanciati tutti e 23 nei due modi sul vero: controprova 0,
sana 0. Altro verso provato su due varianti di `genesi-input-relativo` (cieca → 3; pezzo non trovato → 3).

Scritte in CLAUDE.md due lezioni del giorno: «il testo c'è non è si vede» (il toast sotto le finestre) e
«una controprova ha un'uscita» (con la regola statica provata e scartata: 13 candidati su 237, due sani, un colpevole
non visto; e lo strumento di casa `tutti.mjs --solo=genesi-` al posto dello script di scratchpad).

## Verifiche
- i 23 banchi: controprova 0 e passata sana 0 (`<scratch>/k42/log/esito.txt`: 22 righe «0 0»; campi-assenti a parte);
- numeri-nei-documenti 43/0, iniezioni-fresche 985/985, giro node 47 comandi a posto. Nessun numero sorvegliato cambia
  (nessun banco nuovo, run-kpi fermo a 3305).

## Numeri
3.807 prove senza rete · giro 4599 · 528 esecuzioni nel browser da 243 file (invariati).

## Dichiarato, non fatto
- `campo-consegna-turno-chiuso.mjs` e `campo-quadro-non-idoneo.mjs` hanno la stessa riga: fuori dal mandato «solo Genesi».
- Il giro `wt80-contro` era a 47 controprove su 80 quando questa unità è stata chiusa: le altre 33 vanno lette.

## Prossimo passo atomico
1. Chiedere al RUNNER la conferma sul committato: `node apps/deepwork-id/tests/browser/tutti.mjs "--solo=input
   relativo/polare"` → deve dire «2 banchi a posto, 0 da guardare», uscita 0.
2. Leggere il resto di `<scratch>/wt80-contro.txt` (riga «FINE … 80 controprove»): ogni uscita ≠ 0 che NON è uno dei 23
   già curati è una controprova cieca vera (uscita 3) o un'altra scrittura dello stesso errore → curarla.
3. Poi lanciare in background la conferma vera: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi- >
   <scratch>/giro-genesi.log 2>&1` (≈160 passate, ore: guardare che il file cresca) e leggerla con
   `node apps/deepwork-id/tests/browser/leggi-giro.mjs <scratch>/giro-genesi.log`.
4. Poi B3: le 47 funzioni della pagina che leggono una o due variabili del modulo (`genesi-estraibili.mjs --dimmi`).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
