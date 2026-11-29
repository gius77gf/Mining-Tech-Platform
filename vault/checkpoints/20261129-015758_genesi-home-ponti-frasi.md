# Checkpoint — 20261129-015758 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
9e5f1782 (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — nella Home le frasi dei ponti hanno il genere giusto e dicono di che data parlano.**
- Misurato premendo i bottoni veri («Esporta piano di carico», «Esporta per
  Sentinella») due volte su una volata salvata e riaperta: la Home scriveva
  «2 volate previste … · l'ultimo del 10/12/2026». Genere sbagliato, e per
  Sentinella la data è il giorno PREVISTO, non quello di scrittura.
  Adesso: «per il …» / «l'ultima per il …»; piani «l'ultimo del», lavorazioni
  «l'ultima del» (`riepilogoPontiGenesi`, coda per ponte).
- Prove: `run-kpi` 3301 → 3302 (3 difetti rimessi, 3 presi); banco nuovo
  `genesi-home-ponti-frasi` (6 asserzioni dal percorso vero; controprova 2/2
  iniezioni, 3/3 righe mirate), registrato in `tutti.mjs`. Giro `node`: 47
  comandi, 4582 asserzioni. Vicini: 7 su 7.
- Numeri: 3.804 prove senza rete; 499 esecuzioni del browser da 229 file.
- ⚠️ Il contenitore si è riavviato alle 01:42Z a metà di questa unità: ramo,
  commit e scratchpad erano intatti (controllato con `git rev-parse`), la
  spazzata `wt72` è stata rilanciata.
- Il fondatore ha chiesto il riepilogo del lavoro: dato in conversazione.

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–39;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo (fuori mandato); la
riga «Terra» dei ponti che conta anche le nuvole che Terra non accetta
(serve `shared/`, fuori mandato).

## Prossimo passo atomico
1. Leggere `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt72-esito.txt` (68 banchi su 9e5f1782) e lanciare la
   spazzata sul commit di questa unità (`wt73`, 69 banchi).
2. Seconda passata, schermata successiva: la finestra «Manda a Sentinella»
   (`#sentModal`) e quella del piano di carico, a 430 e 320 px — scatti
   guardati (`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/k25/sent-430.png` c'è già), bersagli di tocco dei
   bottoni, testo che esce dal riquadro, la riga di conferma dopo l'export.
3. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
