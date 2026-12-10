# Etichette delle isocrone (timing contours) in pianta: la metà sul mondo

Data della ricerca: 2026-12-10. Solo fonti esterne (WebSearch + WebFetch). Nessun file del repository è stato letto o modificato.

Legenda marcature:
- [letto] = testo primario aperto con WebFetch
- [seconda mano] = viene solo dai risultati di ricerca (snippet), non aperto
- [dedotto] = mia deduzione

Nota generale: sui software di brillamento la documentazione pubblica è scarsa su un punto preciso (dove stanno i valori in ms sulla linea, e il passo di default). Dove un punto non compare nella fonte letta lo dico esplicitamente invece di riempirlo.

---

## 1. Dove stanno le etichette dei tempi, e qual è il passo di default

**Maptek BlastLogic** (Analysis > Timing)
- "visualise the timing between nearby holes to identify patterns and infer the direction of rock movement" [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm
- Il passo si imposta in "Major Interval" o con lo slider di intervallo [letto] stessa fonte.
- Il punto di riferimento della detonazione è selezionabile: Collar, Earliest primer, Toe [letto] stessa fonte.
- Il salvataggio crea un oggetto CAD che "will contain the lines and labels that make up the timing contour" [letto] stessa fonte. Quindi le etichette esistono come oggetti di testo separati dalle linee, ma la pagina non dice dove vengono messe.
- Il passo di default in ms: NON dichiarato nella pagina [letto].
- Le frecce di direzione NON fanno parte delle isocrone: appartengono allo strumento separato "First Movement Diagram", che "displays the direction that the rock is expected to move after detonation at each point" [letto] stessa fonte.

**Datamine DataBlast** (Initiation module)
- Il passo è "Contour Interval", modificabile; "The smaller the interval, the more contour lines display" [letto] https://docs.dataminesoftware.com/DataBlast/Pro/Latest/H-Initiation-Module/View-Blast-Timing-Contours.htm
- Default: "The Initiation Contour Interval specified in Local settings". Nessun valore numerico né unità nella pagina [letto] stessa fonte.
- Le pagine lette non dicono se le isocrone portano un valore scritto sulla linea, né se c'è una legenda di tempi [letto, lacuna dichiarata] https://docs.dataminesoftware.com/DataBlast/Pro/Latest/M-DataBlastScreens/SCREEN-TimingContours.htm (la pagina elenca solo come si apre la schermata: "Right-click an initiation pattern ... View Timing Contours"; campi e default non ci sono).
- Pagina "Initiation Analysis" (2.14): "Contour lines join holes that have the same firing time across the blast." [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm . Anche qui: nessuna indicazione su etichette o legenda.
- Colore: per l'elettronico il colore delle linee è dato dalle "Z timing zone colours"; per il non elettrico si usa il colore di primo piano [letto] stessa fonte.

**Orica SHOTPlus / O-Pitblast**
- Nessuna pagina ufficiale di manuale sulle isocrone in pianta è stata trovata o aperta. Un testo di storia industriale dice che il precedente SHOTPlan "displayed timing contours based off a calculated surface", per verificare se i contorni erano "evenly spaced and smooth" [seconda mano] https://www.globalminingreview.com/mining/22052024/blast-from-the-past/
- Non è detto dove stiano le etichette, né il passo di default. [lacuna]

**2DBench / JKSimBlast**
- Nel tutorial 2DBench risulta un modo "detonation" che "simulate[s] detonation sequence and analyse[s] timing" [seconda mano] (snippet da Scribd https://www.scribd.com/document/135646129/2DBench-Tutorial). Nessun dettaglio su isocrone o etichette. [lacuna]

**Dyno Nobel / Nobel Insight, MAXAM, BME/BlastMap, AEL, Hexagon/MineSight**
- Ricerche fatte: Dyno Nobel (non trovata alcuna pagina "Nobel Insight" sulle isocrone; trovato solo che "ViewShot" è il software di progettazione [seconda mano] https://www.dynonobel.com/~/media/Files/Dyno/ResourceHub/Brochures/North%20America/DynoNobelCorp_Brochure_EN_final.pdf). MineSight e MAXAM/BME/AEL non hanno dato fonti utili in questa tornata. [lacuna dichiarata: non cercate in dettaglio per tutti]

**Passo di default in ms: risposta netta**
- In nessuna delle fonti aperte è scritto un valore numerico di default in ms per l'intervallo delle isocrone. DataBlast lo prende dalle impostazioni locali; Maptek non lo dichiara. [letto] Quindi: NON è verificabile dal mondo pubblico con questa ricerca.

---

## 2. Isocrone insieme ai fori e alle frecce; come si evita che le etichette coprano i fori

- DataBlast: le frecce di direzione sono opzionali, si attivano con "Show/Hide Contour Arrows" nella barra dei layer, e "Contour arrows show the blast direction from the highest timing to the lowest timing. The arrows point towards the lower timing zone." [letto] https://docs.dataminesoftware.com/DataBlast/Pro/Latest/H-Initiation-Module/View-Blast-Timing-Contours.htm
- DataBlast: dimensione e spaziatura delle frecce si impostano nelle Local settings, il colore nella colour map [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm
- DataBlast, "Relief" (ms per metro di burden apparente), triangolato fra i fori: "Relief is the delay time (in milliseconds) per metre of apparent burden" [letto] stessa fonte Initiation Analysis. È un'altra grandezza, non l'isocrona.
- Maptek: le isocrone e la First Movement Diagram sono strumenti separati, e l'isocrona non porta frecce [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm
- Gestione delle collisioni etichetta-foro: NESSUNA delle pagine lette dice come le etichette evitano i fori o i numeri dei fori. DataBlast non ne parla [letto]; Maptek non ne parla [letto]. È una lacuna da dichiarare, non un "non esiste".
- Nel repertorio del mondo non ho trovato una regola dichiarata dal produttore per le isocrone su questo punto. [lacuna]

---

## 3. Convenzioni cartografiche per le etichette delle curve di livello

**USGS, specifica 25K Recreational OnDemand Topo** [letto] https://www.usgs.gov/ngp-standards-and-specifications/25k-recreational-ondemand-topo-cartographic-specifications-0
- Solo le curve "index" (quelle più marcate) portano l'etichetta con la quota. Le altre tipologie (depression index, depression intermediate, intermediate) hanno "Not applicable" per la labeling.
- Posizionamento: "Contour placement; Page label alignment; Maximum label angle 90; Centered straight".
- Font e alone: testo di 6 pt con alone di 0,75 pt al 40% di trasparenza, per leggibilità sulla linea sottostante.
- La pagina NON dice nulla su spaziatura fra etichette, linee di rottura, né su evitare simboli puntuali o altre etichette [letto, lacuna dichiarata].

**Esri ArcGIS Pro, "Label using the Contour placement style"** [letto] https://doc.esri.com/en/arcgis-pro/latest/help/mapping/text/label-using-the-contour-placement-style.html
- Tre posizioni: "Centered horizontal, Centered straight, and Centered curved" [letto].
- Le etichette possono ripetersi lungo la linea: "You can also set the contour labels to repeat along the length of their feature." [letto]
- Allineamento alla pagina, di default: il testo non sta mai capovolto [letto].
- Alone per mascherare la linea sotto l'etichetta: "The labels have had halos added to mask the underlying contour feature." [letto]
- Sulle collisioni con altre etichette o con simboli puntuali la pagina non dice nulla [letto, lacuna].

**Esri ArcGIS Pro, "Offset line labels"** (per linee in generale, versione 3.3) [letto] https://pro.arcgis.com/en/pro-app/3.3/help/mapping/text/offset-line-labels.htm
- Posizione predefinita "Best position": "Finds the closest available location to the midpoint of the line."
- Il Maplex label engine "finds an available location somewhere along the line". Dunque la regola di evitare conflitti è nel motore, con la posizione "il più vicino al centro disponibile".
- "Larger values allow the label to be moved along the line in case of conflicts." (parametro di tolleranza) [letto].

**QGIS (contour labeling)** [seconda mano] risultati di ricerca: solo bug report e proposte. Un miglioramento dichiara che il posizionamento curvo considera la sola parte visibile della linea e che non c'è ricaduta su etichette parallele se la curva fallisce ("a feature request asks for curved placement to fall back to parallel labels... I found no evidence this was implemented") https://issues.qgis.org/issues/10740 . Non aperta la documentazione ufficiale. [lacuna]

---

## Che cosa ne segue per un programma di pianta
- [dedotto] Le isocrone professionali non sono un oggetto unico: separano linee, etichette di tempo e frecce di direzione in strati distinti (Maptek li salva come oggetti CAD diversi; DataBlast li attiva con toggle separati). Chi disegna deve trattarli come strati indipendenti.
- [dedotto] Il passo è un parametro esplicito dell'utente (DataBlast: "Contour Interval"; Maptek: "Major Interval"), non un valore fisso. Un default ms va scelto e dichiarato dal nostro lato, perché il mondo pubblico non lo fissa.
- [dedotto] Come fonte cartografica la regola più usata è quella ArcGIS "Best position": cerca la posizione più vicina al centro della linea che sia libera, e se c'è conflitto la sposta lungo la linea. Il "libero" qui implica una lista di ingombri (fori, numeri foro) da cui l'etichetta si tiene lontana.
- [dedotto] Le etichette sulla linea vanno mascherate con un alone (USGS 0,75 pt al 40%; Esri "halos to mask"), e vanno allineate alla pagina e non capovolte (Esri "Page label alignment"; USGS "Maximum label angle 90").
- [dedotto] Il dato che NON è nel mondo pubblico è il passo di default in ms e la regola di collisione etichetta-foro. Vanno trattati come decisioni nostre da verificare su schermo, non come convenzioni prese da un software.
