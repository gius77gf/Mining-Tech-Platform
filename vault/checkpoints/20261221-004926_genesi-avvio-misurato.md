# Checkpoint — quanto ci mette Genesi ad aprirsi, misurato

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; prima 74bf18c5, il canarino delle 00:47 del 21/12)

## Completato
- Nessuna risposta del fondatore alle decisioni: nessun messaggio in conversazione, e `origin/main` è fermo al 03/12
  (PR #345). ⚠️ Cioè il sito pubblicato NON ha il lavoro su Genesi dal 03/12 in poi: la PR verso `main` si apre solo
  se il fondatore lo chiede (regola della sessione), e glielo si chiede nel riepilogo.
- Contenitore riavviato fra i due cicli: rialzato il server statico sulla 11291.
- Avvio di `genesi.html` a 390 px, tre giri per misura (scratchpad `avvio/misura.mjs`, senza rete esterna):
  processore normale → Home piena in 749–1476 ms (il primo giro a freddo), processore 4× più lento (CDP
  `Emulation.setCPUThrottlingRate`) → 1557–1662 ms; 0 errori di pagina. I file più grossi: `three.module.js`
  1,2 MB e `genesi-data.js` 0,7 MB (in casa, senza compressione). Nessun difetto da correggere.

## Prossimo passo atomico
Al prossimo ciclo: guardare se il fondatore ha risposto (conversazione, poi il riquadro delle quattordici in
`docs/DECISIONI_WEEKEND.md`) e se ha chiesto la PR verso `main`. Se ha risposto a una decisione, attuarla con le sue
prove; se no, rilanciare il giro del browser solo-Genesi (`tutti.mjs --solo=genesi-`) sul commit di allora per tenere
il verde fresco, e nel frattempo nessuna modifica al prodotto.

## Blocchi
Decisioni 36, 44, 67, 88, 105–118 attendono il fondatore. La PR verso `main` attende la sua richiesta.
