# Checkpoint — Genesi: il ritardo che non si legge

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
fa376ba7 (il commit di questa unità è quello che contiene questo file)

## Che cosa è stato completato
Misurato PRIMA sullo schermo, dal percorso vero (volata salvata → Home → «Apri»):
una volata di 24 fori su due file, carica scritta a mano, con `ritardo: null`
si apriva con l'avviso «finché manca… restano non calcolabile» e subito sotto
mostrava tutti i fori della prima fila a 0 ms, «MIC 696 kg», «PPV 44,0 mm/s —
SUPERA», ed esportava un piano d'innesco XML con `<HoleDelay>0`, ogni
`<Delay>0.0`, `<MaxInstantCharge>696.0` e nessuna riga ATTENZIONE. Cioè la
pagina prometteva «non calcolabile» e poi calcolava su un ritardo inventato.

Cura, tutta nel modulo `apps/genesi/genesi-data.js` (la pagina non è toccata):
- `ritardiDellaSequenza(tHole, tRowRaw, nFile, sequenza)` → `{ tForo, tFila,
  calcolabile, manca }`: un posto solo che decide se i ritardi si leggono
  (assente o 0 sul ritardo di fila = 2× il ritardo tra fori, come prima;
  scritto-e-illeggibile = manca, solo se le file sono più di una);
- `sequenzaSuMaglia` non inventa più i tempi: senza ritardo leggibile ogni foro
  resta senza tempo calcolato (resta quello scritto a mano, se c'è);
- `micDaMostrareDi` risponde «non calcolabile» con la ragione giusta, invece di
  applicare la regola prudente «foro senza tempo = 0 ms» a TUTTI i fori (che
  avrebbe stampato «MIC 1.392 kg — PPV 75 mm/s SUPERA» sotto una promessa di
  «non calcolabile»). La regola di `micFinestra` NON è cambiata;
- `xmlPianoInnesco`: i tag dichiarano lo stato invece di scrivere 0, più la
  riga ATTENZIONE sui fori senza ritardo.

## Verifiche
- identità col codice di prima: 0 differenze su 30.000 casi coi ritardi leggibili;
- `run-kpi.mjs` 3288 passati, 0 falliti (+1 prova); controprova 10 su 10;
- banco nuovo `genesi-ritardo-illeggibile.mjs`: 18 su 18, `--controprova`
  uscita 0 (5 iniezioni su 5 agganciate, 7 righe mirate su 7 cadute);
  registrato in `tutti.mjs` con la sua controprova;
- 16 banchi che toccano sequenza, XML e scheda rilanciati sull'albero di
  lavoro: 16 a uscita 0;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4560 asserzioni;
- numeri nei documenti: 3.790 prove senza rete, 481 esecuzioni nel browser da
  221 file, `genesi-data.js` 241 funzioni su 241 provate.

## Stato roadmap
Chiusa la voce sul ritardo illeggibile. Aperta (e messa nell'indice) la voce
«tre righe della scheda usano ancora un ritardo di ripiego»: `D2.ritardoFila||rit`
nel Timing inter-fila, `D2.ritardoFila||tHole*2` in `muckShape`, `D2.ritardo||42`
in `scatterMs`, più `(D2.ritardo||25)` e `(D2.ritardoFila||50)` nel 3D.

## Prossimo passo atomico
1. Passata di conferma: `git worktree add --detach <scratchpad>/wt63 HEAD` e
   tutti i `genesi-*.mjs` da soli con `DW_RADICE` (61 attesi a uscita 0; copre
   anche `fa376ba7`, che non era ancora stato spazzato).
2. Voce aperta «tre righe della scheda usano ancora un ritardo di ripiego»:
   misurare PRIMA nel browser che cosa mostrano con `ritardo: null` (Timing
   inter-fila, forma del cumulo, scatter, 3D, «Simula questa volata»), poi far
   passare ognuna da `ritardiDellaSequenza` come sola fonte.
3. Poi: la ragione sbagliata della carica automatica («reimposta la carica»
   quando manca diametro o borraggio); poi B3 (`chi-cita.mjs` prima).

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
