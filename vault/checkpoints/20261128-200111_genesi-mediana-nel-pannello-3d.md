# Checkpoint — 2026-11-28T20:01:11Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — nel pannello del 3D tre lettori negavano la mediana.** Riquadro «Granulometria prevista», calcolo inverso
della maglia e confronto con la pezzatura misurata decidevano su `fr.calcolabile` (la curva intera) usando solo x50:
col borraggio o la sottoperforazione illeggibili il calcolo inverso diceva «proposta non calcolabile» (e il borraggio
nel suo conto non c'è). L'oggetto `frag` porta ora `medianaCalcolabile`/`cheMediana`/`comeMediana`; i due
strumenti chiedono quella; il riquadro ha tre stati; la curva prevista si disegna solo se c'è.
Banco nuovo `tests/browser/genesi-mediana-nel-3d.mjs` (registrato con controprova): PRIMA 10 KO su 19, dopo 19/19;
controprova 3/3 iniezioni, 6/6 righe mirate. `run-kpi` 3286 → 3287 (prova di sorgente, controprova 5 su 5).
Numeri: 3.789 prove senza rete, giro 4558, 479 esecuzioni nel browser da 220 file.
⚠️ Due commenti scritti DENTRO i corpi avevano spostato una funzione di scaglione nel censimento di Genesi: portati
sopra le funzioni (la regola c'era già).

## Verifiche
- ✅ i 59 banchi di Genesi sulla copia di `6734af6a`: 59 a uscita zero (confermano `352d6199`, `7fbd3e9d`, `6734af6a`).
- giro `node`: 47 comandi a posto, 0 caduti (4558).
- browser, albero di lavoro: `genesi-mediana-nel-3d` 19/0 (+controprova), `genesi-indice-uniformita` 35/0,
  `genesi-colonna-progetto` 71/0.

## Hash
Il commit di questa unità è quello che contiene questo file. Precedente: `6734af6a`.

## ⛔ MISURATO E NON ANCORA CORRETTO — la prossima unità (K11): IL RITARDO ILLEGGIBILE
Volata salvata con `ritardo: null` (ritardo tra fori), carica a mano, 12 fori × 2 file. Sonda nel browser
(`scratchpad/k11/sonda.mjs`) e da node (`scratchpad/assenze/ritardo.mjs`, che rifà la sequenza come la pagina):
- all'apertura la pagina dice «un valore non si legge: ritardo tra fori… restano "non calcolabile"»;
- `sequenzaSuMaglia(holes, null, …)` fa `cd*null` = 0: tutti i fori di una fila a **0 ms**;
- scheda e foglio: **MIC 696 kg**, «partono insieme a 0 ms», **PPV 44,0 mm/s — SUPERA** (i veri: 58 kg e 6,4 mm/s);
- il piano d'innesco XML esce con `<HoleDelay>0</HoleDelay>`, ogni foro `<Delay>0.0</Delay>`,
  `<MaxInstantCharge>696.0`, e ZERO righe «ATTENZIONE» (`_mancanti` in `xmlPianoInnesco` guarda sei campi,
  i due ritardi no: righe `e(+p.ritardo||0)`, `e(+p.ritardoFila||0)`, `(+p.lastDet||0)`, e per foro `(+h.tDet||0)`);
- col ritardo fra FILE `null`: `tRowRaw||tHole*2` ripiega su 2× il ritardo fra fori; l'XML scrive `<RowDelay>0`
  mentre i fori sono sequenziati con 84 (file in disaccordo con sé stesso), e «Timing inter-fila 14,0 ms/m — buono»
  dove la volata sana dà 28,0.
- ⚠️ Il tappeto di `run-kpi` NON lo vedeva: i fori li sequenziavo PRIMA di rovinare il campo; la pagina rifà la
  sequenza dal progetto (`computeSeq2D`). È la fixture che non arriva al ramo.

## Prossimo passo atomico
K11, su una copia (`git checkout-index -a -f --prefix=…`), una cosa alla volta:
1. nel tappeto di `run-kpi` rifare la sequenza dopo aver rovinato il campo (come la pagina) → deve diventare ROSSO
   su `ritardo` e `ritardoFila` (è la prova che vede il difetto);
2. `sequenzaSuMaglia`: ritardo fra fori illeggibile → nessun tempo inventato (`tCalc` e `tDet` `null`, salvo il
   ritardo messo a mano del foro), ritorno `null`; ritardo fra file: `undefined` resta 2× (volata di ieri), illeggibile
   con più di una fila → come sopra. Prima LEGGERE tutti i lettori di `tDet` nel modulo e nella pagina
   (`grep -n "tDet" apps/genesi/genesi-data.js apps/genesi/genesi.html`): relief, energia, rete d'innesco, MIC
   (i fori senza tempo contano a 0 ms, prudente e DICHIARATO: decisione già presa, non toccarla), diagramma dei
   tempi, tabella, piano di carico, XML, scena 3D (`simulaVolata2D`), timeline;
3. `xmlPianoInnesco`: `HoleDelay`, `RowDelay`, `LastDetonation` e il `Delay` di ogni foro con `_tag`
   (`status="non-calcolabile"`) e dentro `_mancanti`; oppure il bottone non fa uscire il file (guardia come
   `nonEsceSenzaPianta`) — scegliere guardando che cosa fa il lettore `btn-innesco-xml-in` con un Delay vuoto;
4. banco nel browser (prima/dopo) e controprova; identità sui progetti sani (stessi tempi alla cifra).
⚠️ La MIC e la PPV toccano numeri di sicurezza: NON cambiare soglie né la regola «senza tempo = tutti insieme».

## Blocchi
Nessuno nuovo. Ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37, 38.
