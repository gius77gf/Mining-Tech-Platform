# Checkpoint — 2026-11-28T18:50:39Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — «a tappeto»: un campo illeggibile alla volta, e tre zeri inventati sul foglio che va in cava.**
Prova nuova in `run-kpi.mjs` (3284 → 3285): per ognuno dei 21 campi di `CAMPI_VOLATA` (elenco derivato), in tre forme
dell'illeggibile, compone KPI (`kpiVolata`), scheda CSV e foglio sulla volata sana e su quella rovinata, e pretende
che nessun numero cambi restando un numero (oltre 6.000 confronti). Ha trovato tre righe di `foglioReportVolata`:
sottoperforazione illeggibile → «10 / 0 m»; inclinazione illeggibile → «0°» («fora verticale»); carica illeggibile
con le cariche spezzate → «~0 kg/deck». Corrette in `apps/genesi/genesi-data.js` (`_seAssenteZero`, `_kgPerDeck`):
ora «—», come ogni altro dato di progetto; lo zero vero e la chiave assente restano zero.
Controprova: otto difetti rimessi uno alla volta, visti tutti e otto dal tappeto.
`genesi-indice-uniformita.mjs` esteso alle due righe del foglio: 29/29, controprova 6/6 iniezioni e 8/8 righe mirate.
Decisione 38 annotata (la riga del foglio ora scrive «—»); voce «un prezzo non scritto costa zero» arricchita coi
numeri del foglio (il margine SALE da €149.901 a €151.296).

## Verifiche
- ✅ I 59 banchi di Genesi sulla copia di `082f58e9`: 59 a uscita zero (confermano `6363e85a`, `c9ee59c8`,
  `0aefcff4`, `082f58e9`).
- giro `node`: 47 comandi a posto, 0 caduti (4555).
- browser, albero di lavoro: `genesi-indice-uniformita` 29/0 (+controprova), `genesi-foglio-in-cava` 55/0,
  `genesi-foglio-pianta` 87/0, `genesi-documenti-che-escono` 101/0, `genesi-foro-per-foro` 214/0,
  `genesi-decking-stem-null` 5/0, `genesi-muckshape-decking-null` 12/0, `genesi-numeri-tranquilli` 40/0.

## Hash
Il commit di questa unità è quello che contiene questo file. Precedente: `a14d2d88`.

## Prossimo passo atomico
1. **Il prezzo non scritto** (voce aperta): nel browser, svuotare il campo «prezzo perforazione» (`dCPerf`) nella
   scheda dei costi e leggere che cosa mostra il campo dopo (resta vuoto o diventa 0?), la scheda dei costi, il CSV
   e il foglio; poi scriverla come decisione 39 in `docs/DECISIONI_WEEKEND.md` (sezione + riga d'indice; il conto in
   testa «le decisioni aperte sono N» conta le caselle `- [ ]`, non le sezioni: non va toccato) — NON implementarla.
2. **Allargare il tappeto ai FORI**: oggi rovina un campo del PROGETTO; i fori hanno valori loro (`kg`, `prof`,
   `stem`, `diam`, `incl` per foro, `tDet`). Stessa domanda con un valore di UN foro reso illeggibile: tabella dei
   fori del foglio, piano di carico (`righePianoDiCarico`), MIC, carica totale, XML d'innesco.
3. La ragione sbagliata della carica automatica (con diametro/borraggio illeggibili dice «reimposta la carica»).
4. B3: i corpi rimasti nella pagina che leggono una o due variabili (`node apps/deepwork-id/tests/genesi-estraibili.mjs
   --elenco`): `computeSeq2D`, `_legendaRighe`, `badge`, `capienzaFrase` — `chi-cita.mjs` prima di spostare.

## Blocchi
Nessuno nuovo. Ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37, 38.
