# Checkpoint — 20261129-014053 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
2a66109b (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — il visore dei rilievi scrive misure che si leggono, con le unità giuste.**
- Seguito un rilievo dal visore (`apps/genesi/nuvola-poc.html`) alla Home con
  una nuvola vera (cono .xyz), scatti guardati a 430 e 320 px. Curati:
  · tendina «Lato cella» fuori dal pannello di 24–32 px a ogni larghezza;
  · decimali col punto e volume senza punto delle migliaia;
  · «griglia 0,50 m, base 2,06 u» su una nuvola senza coordinate reali →
    una sola unità per griglia, base, volume e voci della tendina;
  · suggerimento «Mouse…» su un telefono → «Un dito: ruota · due dita: zoom
    e sposta» col tocco.
- Banco nuovo `genesi-visore-rilievo` (19 asserzioni, compreso il percorso
  intero visore → Home; controprova 5/5 iniezioni, 5/5 righe mirate),
  registrato in `tutti.mjs`. Giro `node`: 47 comandi, 4580 asserzioni.
  Vicini: 7 su 7 (con `quota-base-reale` nei due versi).
- Numeri: 497 esecuzioni del browser da 228 file; prove senza rete invariate
  (3.803).
- Spazzata di conferma sul commit precedente (2a66109b): 67 banchi su 67 a zero.
- ⏱️ Il «ciclo delle 00:45» atteso nel checkpoint precedente NON era un
  ritardo: la routine gira da lunedì a sabato (`45 */3 * * 1-6`) e oggi è
  domenica. Prossimo avvio: lunedì 30/11 alle 00:45Z. Si lavora lo stesso.

## Stato roadmap
Voce chiusa aggiunta, con due cose viste e dichiarate (non fatte): il
pannello del visore che copre la nuvola sul telefono; la riga «Terra» dei
ponti nella Home che conta anche le nuvole che Terra non accetta (la regola
sta in Terra: va in `shared/`, fuori mandato).

## Prossimo passo atomico
1. Spazzata dei banchi `genesi-*` sul commit di questa unità (`wt72`, 68 banchi).
2. Seconda passata, schermata successiva: nella Home il riquadro «Ponti con
   le altre app» coi record nella forma che i ponti scrivono davvero —
   aprire PRIMA chi scrive `previste` (bottone «per Sentinella» della
   scheda volata) e `piani` («Esporta piano di carico»), premere quei
   bottoni dal percorso vero e poi leggere la Home (scatti a 430 e 320 px).
3. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
