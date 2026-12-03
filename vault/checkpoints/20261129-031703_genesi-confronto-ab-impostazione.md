# Checkpoint — 20261129-031703 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d8b6ecba (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — il confronto A/B: la riga «Impostazione» si legge, e la finestra è come le altre.**
- Dal percorso vero: la riga usciva «2.75×3.25 m» (punto), «Ønull»,
  «abc m», sullo schermo e nel file. Adesso la compone
  `impostazioneVolata` nel modulo (`kpiVolata.maglia`): numeri all'italiana,
  o «… non leggibile». La data dello scatto in testa alle colonne è
  all'italiana (`gdata`); nel file resta tecnica, di proposito.
- `#cmpModal` è diventata una `.gmodal` (prima: stili in linea, e a 320×568
  i bottoni fuori vista): eredita il piede fisso.
- Prove: `run-kpi` 3302 (7 asserzioni nuove dentro una prova esistente);
  `genesi-data.js` 252/252; banco nuovo `genesi-confronto-impostazione`
  (8 asserzioni, controprova 2/2 e 3/3); `genesi-finestre-piede` 30 → 36.
  Giro `node`: 47 comandi, 4585 asserzioni. Vicini: 11 su 11.
- Numeri: 506 esecuzioni del browser da 232 file; prove senza rete 3.804.
- Spazzata sul commit 847e13b7: 70 banchi su 70 a zero. ⏱️ La spazzata sul
  commit d8b6ecba (primo avvio) NON è stata lanciata a parte: la copre
  quella di questa unità, che lo contiene.

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–39;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo e riga «Terra» dei
ponti (servono `shared/`, fuori mandato).

## Prossimo passo atomico
1. Spazzata dei banchi `genesi-*` sul commit di questa unità (`wt75`, 72 banchi).
2. LA STESSA DOMANDA DEL PRIMO AVVIO sulle altre schermate a tutto schermo:
   `#screen-login` (bottone `#loginBtn`) e `#splash` — si premono col tocco
   vero a 320×568, 360×600 e in orizzontale? Sonda da adattare:
   `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/k27/tocco.mjs`.
3. E per i COMANDI della pagina 2D sotto la barra in basso: c'è qualche
   bottone che a 320×568 finisce sotto `#bottomnav` senza poter scorrere?
   (toccare davvero l'ultimo comando di ogni schermata.)
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
