# Checkpoint — 20261129-022739 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
fe17711d (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — nelle finestre i bottoni restano in vista, anche su un telefono.**
- Misurato a 390×664 e 320×568: tre finestre `.gmodal` su quattro
  (Riconciliazione, Legge di sito, Manda a Sentinella) si aprivano con tutti
  i bottoni fuori dalla vista, «Chiudi» compreso. Cura: piede fisso come nel
  core (`.gmodal-foot{position:sticky;bottom:0}`), con l'imbottitura in basso
  spostata dalla scheda al piede (la prima stesura lo lasciava 18 px sopra il
  bordo: bocciata dallo scatto). Sul telefono i bottoni a due a due.
- Finestra per Sentinella: un numero non va più a capo lasciando sotto la sua
  unità (`riga(l,v,n,prosa)`).
- Banco nuovo `genesi-finestre-piede` (30 asserzioni; `--controprova` 3/3
  iniezioni e 3/3 righe mirate; `--controprova=bordo` 1/1), registrato in
  `tutti.mjs` con le tabelle nella forma che `iniezioni-fresche` sa leggere
  (954 su 954). Giro `node`: 47 comandi, 4583 asserzioni. Vicini (i 14 banchi
  che aprono quelle finestre): 14 su 14.
- Numeri: 502 esecuzioni del browser da 230 file; prove senza rete 3.804.
- Spazzata sul commit 9e5f1782: 68 banchi su 68 a zero.

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–39;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo e riga «Terra» dei
ponti (servono `shared/`, fuori mandato).

## Prossimo passo atomico
1. Spazzata dei banchi `genesi-*` sul commit di questa unità (`wt73`, 70 banchi).
2. Seconda passata, stessa domanda nel resto dell'app: le ALTRE finestre di
   Genesi (quelle con `.modal-foot`/`dwModale`, la finestra dei materiali
   `#d2-mat`, il confronto A/B `cmpModal`) a 390×664 e 320×568 — i bottoni
   sono in vista appena aperte? Sonda pronta da adattare:
   `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/k26/modali.mjs`.
3. Poi il CONTENUTO della Riconciliazione sul telefono (tabella Prev./Reale/
   Scarto: scatto `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/k26/riconModal-320.png`, da guardare scorrendo).
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
