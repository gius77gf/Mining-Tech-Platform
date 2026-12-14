# Checkpoint — il righello del cantiere di Genesi legge solo il codice vivo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `genesi-estraibili.mjs` cercava le variabili della pagina nel corpo grezzo delle funzioni (commenti e stringhe
  compresi). Ora usa `codiceVivo` (tokenizzatore di casa, ciclo per indice) e si interroga su cinque domande in più
  all'avvio. 20 funzioni su 182 cambiano riga; estraibili 104 → 105; tabella di DEVELOPMENT aggiornata (0: 32 ·
  1-2: 100 · 3-5: 34 · 6-10: 13 · 11+: 3).
- Controprove 3/3: spread `[...t]` (cade la domanda sull'emoji — riscritta perché la prima non cadeva), maschera
  ignorata (cade la domanda sul commento), censimento sul grezzo (cade `numeri-nei-documenti`).
- giro-node sulla copia: 47/0, 4796 asserzioni.
- Il giro del browser su b79b1454 si è fermato al limite delle 2 ore alla passata 219 su 306: 0 KO veri, 0 righe
  «non ho guardato» (letto con `leggi-giro.mjs`).

## Prossimo passo atomico
Riprendere il giro del browser sulle passate restanti col commit nuovo:
`cd apps/deepwork-id/tests/browser && node tutti.mjs --solo=genesi- --da=219 > $SCRATCH/giro-genesi-7.log` in
sottofondo (le 218 già fatte erano su b79b1454; i cambi di oggi sono coperti dai banchi mirati della curva e del
pannello 3D). Poi leggerlo con `leggi-giro.mjs`.
Candidato seguente: `_riconForiHtml` (tabella foro per foro progetto→consuntivo; legge `_ricRighe` e `D2.holes`) →
`riconForiHtml(holes, righe)` nel modulo, perché è un pezzo che si compone e ESCE a schermo senza prove sul testo.

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
