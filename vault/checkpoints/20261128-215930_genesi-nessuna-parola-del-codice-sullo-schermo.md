# Checkpoint — Genesi: nessuna parola del codice sullo schermo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
5892023c (canarino del ciclo delle 21:45; il commit di questa unità è quello
che contiene questo file)

## Passata di conferma sul commit precedente
I 61 banchi `genesi-*.mjs`, da soli, su una copia di `282b906e` (worktree
`wt64`): **61 a uscita 0**. Il commit `e9160e53` (la guardia sulla
simulazione) NON ha ancora la sua passata intera: l'hanno guardato nove
banchi sull'albero di lavoro.

## Che cosa è stato completato
Misura a tappeto dal percorso vero (volata salvata → «Apri»): 27 campi del
progetto, ognuno rovinato in due modi (vuoto, e con una parola), e tutto il 2D
più il foglio letti cercando «null», «NaN», «undefined», «Infinity». Due casi
su 54, più un terzo trovato leggendo il codice:
- diametro vuoto → «Ø null mm» nella riga «Spalla / Ø»;
- una parola nella resistenza della roccia → «roccia dura/massiccia», «HF NaN»
  e «Carica consigliata ~71 kg/foro» (il vero: ~50) — quattro copie dello
  stesso ternario, e su un NaN vince l'ultimo ramo;
- una parola nel modulo elastico → fattore roccia pieno (8,1) dal ramo
  sbagliato della durezza (`'abc'<50` è falso).

Cura: nel modulo `classeBrillabilita(A)`, `fattoreRocciaSenzaConto`, e
`fattoreRoccia` che non tiene per buona una parola; nella pagina spariscono le
quattro copie del ternario e «Spalla / Ø» nomina il diametro.
⛔ Nessuna soglia e nessuna formula toccata: soglie 6 e 10 e le tre fasce di
consumo specifico sono quelle di prima.

La «ragione sbagliata della carica automatica» è stata MISURATA e NON toccata:
la frase è vera, l'azione funziona, e la causa prima la nominano l'avviso
all'apertura e la riga del campo guasto. È scritto in roadmap.

## Verifiche
- `fattoreRoccia` identica su 30.000 casi coi dati leggibili (49 combinazioni
  di ingressi × 6 litologie);
- `run-kpi.mjs` 3291 passati, 0 falliti (+1); controprova 10 su 10;
- banco NUOVO `genesi-parole-del-codice.mjs` (la sonda a tappeto diventata
  banco): 60 asserzioni; controprova 5 iniezioni su 5, 6 righe mirate su 6;
  registrato in `tutti.mjs` con la sua controprova;
- `genesi-spalla-diametro-null.mjs`: iniezione scaduta per questa modifica
  (presa da `iniezioni-fresche`) riancorata; 7 su 7 e controprova a posto;
- altri undici banchi vicini sull'albero di lavoro: tutti a uscita 0;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4564 asserzioni;
- numeri: 3.793 prove senza rete, 483 esecuzioni nel browser da 222 file,
  `genesi-data.js` 246 su 246, condivisi 420 su 420.

## Ricerca
Un agente di ricerca in background (come i programmi presentano e verificano
i tempi di sparo) è stato FERMATO dai filtri di sicurezza del modello: nessun
risultato, niente da tradurre. Detto al fondatore; non rifatto.

## Prossimo passo atomico
1. Passata di conferma su una copia del commit di questa unità (`wt65`, 62
   banchi attesi a uscita 0: copre anche `e9160e53`).
2. Voce aperta «nel 3D la correzione dell'uniformità divide per un ritardo
   che può mancare» — GIÀ MISURATA sullo schermo: sequenza «riga per riga»,
   ritardo tra fori illeggibile → n 1,17 invece di 1,74, x80 58 cm invece di
   45. Cura da provare prima in copia: in `buildSim` chiedere la quota a
   `scatterDellaVolata({ innesco, ritardo: rit, lastDet })`; se `quota` è
   `null` l'indice resta `null` (curva non calcolabile, la mediana resta —
   come K9/K10) e `frag.che/come` prendono `cheQuota/comeQuota`.
3. Poi B3 (`chi-cita.mjs` prima).

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
