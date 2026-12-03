# Checkpoint — 20261129-010717 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d73917ed (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — nella Home un rilievo salvato dice il suo volume con la SUA unità.**
- Seconda passata sul riquadro «Drone & rilievi 3D», coi record nella forma
  che il visore scrive davvero (letta dal sorgente di `nuvola-poc.html`: le
  fixture dei banchi avevano `volume: 1234` e la data all'italiana, che il
  visore non ha mai scritto).
- Difetti misurati sullo schermo (430 e 320 px) e curati:
  · nuvola senza coordinate reali: «1234 u³» diventava «volume ≈ — m³» →
    adesso «volume ≈ 1.234 u³ (unità della nuvola, non m³)»;
  · volume misurato a zero: spariva → adesso «volume ≈ 0 m³»;
  · volume scritto e non leggibile → «volume non leggibile»;
  · data «2026-08-01 14:32» → «01/08/2026 alle 14:32»; rilievo senza nome
    → «Rilievo senza nome».
- Nel modulo: `volumeRilievo`, `rigaRilievoSalvato` (genesi-data.js 251/251).
- La regola 30 di `run-stile` ha fermato la mia prima stesura (decidevo la
  data dalla FORMA): corretta, la pagina chiede solo `dataISOEsiste`.
- Prove: `run-kpi` 3299 → 3301 (7 difetti rimessi uno alla volta, 7 presi);
  banco nuovo `genesi-home-rilievi` (12 asserzioni; controprova 5/5 iniezioni,
  5/5 righe mirate), registrato in `tutti.mjs`; `punti-nuvola` riancorato
  sul modulo (controprova ancora presa). Giro `node`: 47 comandi a posto,
  4579 asserzioni. Vicini: 12 su 12.
- Numeri: 3.803 prove senza rete; 495 esecuzioni del browser da 227 file.
- Spazzata di conferma sul commit precedente (d73917ed): vedi
  `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt70-esito.txt`.

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–39;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo (fuori mandato).

## Prossimo passo atomico
1. Spazzata dei banchi `genesi-*` sul commit di questa unità (`wt71`).
2. Stessa domanda, posto successivo: il riquadro «Ponti con le altre app»
   della Home (`riepilogoPontiGenesi`) coi record nella forma che i ponti
   scrivono davvero (leggere chi scrive `previste` e `piani` prima di
   seminare) — scatti a 430 e 320 px, guardati.
3. E il VISORE stesso (`nuvola-poc.html`): il volume «u³» sullo schermo e
   nel verbale — che cosa dice all'utente che non sono metri cubi?
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico. Il ciclo delle 00:45Z non ha ancora consegnato la sua
notifica (controllato tre volte): il canarino si fa appena arriva.
