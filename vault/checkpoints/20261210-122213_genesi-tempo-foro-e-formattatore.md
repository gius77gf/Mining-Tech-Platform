# Checkpoint — 2026-12-10T12:22:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
6a8d1c55 — Genesi: la scheda del foro non scrive «0 ms» per un tempo che non si sa; tabella dei fori più leggera

## Completato
1. **Scheda del foro, tempo che non si sa**: con il ritardo del progetto illeggibile la casella del ritardo
   scriveva «0 ms» e «dallo schema «diagonale»». Ora è vuota con «non calcolabile» (`_tempoCampo`), anche nel ramo
   «a mano» e nei due punti che rimettevano il valore. Su una volata a V scriveva la chiave «vcut»: i nomi delle
   sequenze stanno in `nomeSequenza` (modulo, forma breve/lunga), usata da computeKPI, dalla scheda e dal
   messaggio dell'import XML. Banco nuovo `genesi-tempo-foro-assente` (5 prove, controprova 3/3), registrato in
   tutti.mjs (603 passate). Due iniezioni di `genesi-scheda-foro-numeri` riancorate (12/12, controprova 7/7).
2. **Tabella dei fori con 180 fori** (il massimo), misurata col profilo CDP: ogni cella scritta formattava 900
   numeri con un Intl.NumberFormat nuovo per numero. `gfix`/`gnum` (genesi-formato.js) e `perCampo` (dw-shell.js;
   `formattatore` prende ora il raggruppamento come terzo argomento) tengono il formattatore da parte. Profilo:
   cella 76→4 ms, gfix 63→3 ms su cinque celle. Uscita identica provata in run-kpi contro la forma vecchia;
   due controprove (raggruppamento, chiave di cache) cadono. Resta il costo del ridisegno (1.835 nodi + focus):
   non toccato, e i tempi a parete sono rumorosi perché la macchina era carica (giro del browser in corso).

## Verifiche
- giro-node 47/47, asserzioni 4727; numeri-nei-documenti 45/0; run-kpi 3375/0.
- Banchi: tempo-foro-assente 5/5 + controprova; scheda-foro-numeri 12/12 + controprova; tabella-celle 12/12;
  tabella-selezione 8/8.

## ⚠️ Da sapere leggendo il giro del browser su 3a7b1ed8 (pid 3703, registro2.log)
Ho riancorato le iniezioni di `genesi-scheda-foro-numeri.mjs` MENTRE quel giro girava (il banco si lancia dalla
cartella viva, il prodotto dalla copia di 3a7b1ed8): la sua **controprova** in quel registro dirà «non distingue»
/ iniezioni 2/4 — è il banco nuovo contro il prodotto vecchio, NON un difetto. La passata sana resta valida.

## Prossimo passo atomico
1. Quando pid 3703 finisce: `node apps/deepwork-id/tests/browser/leggi-giro.mjs <scratchpad>/giro-genesi/registro2.log`,
   prima le righe «non ho guardato», poi i KO (attesa la controprova di scheda-foro-numeri, vedi sopra).
2. Poi un giro mirato su HEAD: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-import,genesi-innesco-xml,genesi-piano-innesco,genesi-frasi-limite,genesi-foro-per-foro,genesi-tempo-foro,genesi-scheda-foro,genesi-tabella`.
3. Unità successiva: seconda passata Genesi — premere i bottoni dei file e aprire i file (registro volate, piano
   di carico CSV) con valori assenti, oppure il ridisegno della tabella con molti fori (aggiornare solo le righe).

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
