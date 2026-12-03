# Sequenza di sparo in pianta 2D: come la mostrano i software di progetto volate

Data ricerca: 2026-12-03. Solo metà "mondo", nessun confronto con codice nostro.
Marcatura: [letto] = pagina aperta con WebFetch; [seconda mano] = snippet di WebSearch o fonte terza; [dedotto] = inferenza mia.
Nota di metodo: WebFetch restituisce una sintesi della pagina fatta da un modello piccolo, non il testo grezzo; i [letto] vanno intesi così.

## Copertura onesta per software

| Software | Esito |
|---|---|
| Maptek BlastLogic | [letto] help online: timing contour, first movement diagram, timing envelope, animate tie-up |
| Datamine DataBlast | [letto] help online: contour, frecce, firing window, simulazione |
| Kirra (open source) | [letto] docs: timing, costrutti elettronici; [seconda mano] time window |
| Orica SHOTPlus | NON trovato nessun testo primario. Solo [seconda mano] su SHOTPlan (predecessore DOS) |
| O-Pitblast | NON trovato nulla |
| Hexagon i-Blast | NON trovato testo; solo indice di un manuale su Scribd (terza parte) |
| Deswik | NON trovato nulla |
| JKSimBlast / 2DBench | Solo frammenti Scribd (terza parte) |
| Dyno Nobel, MAXAM, AEL/BME (software) | NON cercati/trovati a livello software; BME solo per tabella colori connettori (prodotto, non software) |
| Strayos (non in elenco) | [letto] help online, utile come confronto |

Quindi le sezioni sotto poggiano soprattutto su BlastLogic, DataBlast, Kirra. Non estendere a "tutti i software" senza dichiararlo.

## 1. Come si mostra la sequenza in pianta

### Numeri accanto ai fori
- Kirra: tre interruttori in basso: "Ties" (linee di collegamento), "Delay Value" (ritardo del foro), "Hole Time" (tempo assoluto di sparo). I tempi appaiono come numeri rossi accanto a ogni foro, in ms. Un foro senza catena di collegamento fino a un punto d'innesco non ha tempo e non mostra numero. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html
- Quindi in Kirra sono distinti ritardo (del foro) e tempo assoluto (somma a monte). [letto] stessa pagina.
- Manuale universitario generico (PSU): in pianta, numeri sopra i fori = ritardo in ms, numeri sotto = ordine di sparo; nei tagli (V-cut, burn cut) numeri accanto = ritardo o ordine. [letto, fonte didattica non software] https://courses.ems.psu.edu/mng230/book/export/html/868
- JKSimBlast TimeHEx: la vista di progetto può mostrare griglia, stringhe, etichette di testo e "surface delays"; dimensione e colore degli oggetti dalle opzioni di visualizzazione. [seconda mano, Scribd] https://www.scribd.com/doc/140628807/5-TimeHEx
- Per BlastLogic e DataBlast non ho trovato nelle pagine lette una descrizione dei numeri per foro. Non so cosa mostrino. [non trovato]

### Colori per tempo
- Kirra (costrutti elettronici): "Time Gradient" è la rampa di colore che mappa il tempo sulla superficie temporale, in 2D e 3D; si modificano fermate, trasparenza, ingrandimento Z; non cambia nessun tempo di sparo. Quindi rampa (scala continua con fermate editabili). [letto] https://brentbuffham.github.io/kirra-docs/blast-design/electronic-timing-constructs.html
- BlastLogic: la "Burden Relief Surface" ha una legenda personalizzabile (intervalli e colori), caricabile da schemi colore con dimensione "Inverse velocity". [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm
  [dedotto] colore per fasce di intervalli, e la grandezza colorata è il rilievo (relief), non il tempo.
- DataBlast: per timing elettronico i colori delle linee di contorno vengono dalle "Z timing zone colours"; per non elettrico, colore di primo piano (nero su bianco, bianco su scuro). [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm
- Strayos: nella vista "Instantaneous Holes" ogni gruppo di fori che sparano insieme ha un colore proprio (fasce discrete, non scala), si ricalcolano cambiando la finestra. [letto] https://help.strayos.com/portal/en/kb/articles/holes-per-delay-feature

### Isocrone (linee di uguale tempo)
- BlastLogic "Timing Contour": scopo dichiarato "identificare pattern e dedurre la direzione di movimento della roccia". Passo = campo "Major Interval" (numero o cursore); per tie-up elettronici con più orizzonti si sceglie l'orizzonte; per i pirotecnici mostra le curve di tempo di superficie; il risultato salva linee ed etichette (labels) come oggetto CAD. Posizione di detonazione scelta fra collare, primer più basso (earliest primer), punta. [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm
- DataBlast: le linee uniscono fori con lo stesso tempo di sparo; intervallo impostabile (intervallo piccolo = più linee); default dalle impostazioni locali "Initiation Contour Interval". Etichette: la pagina non ne parla. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/View-Blast-Timing-Contours.htm
- DataBlast, anche contorni come strumento di progetto: si disegna una "contour line" (bianca), linee blu di divisione fra segmenti; ritardo del foro = distanza perpendicolare dalla linea × relief, normalizzato perché i primi fori sparino a 0 ms. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Add-Contour-Line-Timing-to-an-Electronic-Initiation-Pattern.htm
- Kirra: i contorni sono linee disegnate dall'utente; in modalità relief ogni vertice ha lo stesso tempo; "Check" evidenzia fori vicini che sembrano sparare insieme. Relief in ms/m (velocità dell'onda di tempo), > 0. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/electronic-timing-constructs.html
- Uso di controllo: un "kink" anomalo in un contorno suggerisce fuori sequenza. [seconda mano] https://www.quarrymagazine.com/2012/01/02/a-few-timing-concepts/
- SHOTPlan (non SHOTPlus): contorni calcolati da una superficie per verificare che siano equispaziati e lisci; fino a 1.000 fori e 12 ritardi di superficie. [letto, parla del predecessore] https://www.globalminingreview.com/technology-digitalisation/22052024/blast-from-the-past
- Passo numerico tipico (ms) e stile (tratteggio, spessore): NON trovato in nessuna fonte.

### Frecce di direzione
- DataBlast: frecce sui contorni, dal tempo più alto al più basso, puntano verso la zona a tempo minore; materiale tende a muoversi perpendicolare ai contorni verso i fori sparati prima; dimensione e spaziamento in impostazioni locali; colore "Contour - Arrow Colour"; interruttore "Show/Hide Contour Arrows". [letto] pagine Initiation Analysis e View Blast Timing Contours (URL sopra)
- BlastLogic "First Movement Diagram": frecce che mostrano la direzione attesa di spostamento della roccia in ogni punto; colore e dimensione regolabili; esportabile in PDF. [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm
  [dedotto] BlastLogic non dice "perpendicolari ai contorni"; è un campo di frecce calcolato.
- Kirra: nei costrutti elettronici le frecce mostrano la direzione in cui il tempo AUMENTA (convenzione opposta alle frecce di DataBlast, che puntano verso il tempo minore); bussola in gradi (0° = Nord); Flip; Auto Angles; dimensione 0,5x-4x. Per i collegamenti (tie), le frecce vanno dal foro che spara a quello sparato. [letto] electronic-timing-constructs e timing-sequences (URL sopra)

### Animazione 2D
- BlastLogic "Animate Tie-up": play/pausa, cursore frame per frame, velocità, orizzonti visibili, anelli di propagazione opzionali (velocità in m/s, fine animazione dopo tempo o distanza). [letto] help.maptek.com sopra
- DataBlast "Firing Simulation": cursore velocità da 1/100 a tempo reale, stili "Hole Toe Circle" o "Hole Track Expanded"; richiede tempo assegnato a ogni foro. [seconda mano] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Run-a-Firing-Simulation.htm
- Kirra "Blast Animation" (barra Analyse): riproduce in ordine di sparo, scrubber; pagina con segnaposto [VERIFY]. [seconda mano/letto parziale] https://brentbuffham.github.io/kirra-docs/analysis/analyse-toolbar.html
- Vulcan (Maptek) ha "Create Timing Animation". [seconda mano] https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Create/DrillandBlast_TimingAnimation.htm
- SHOTPlus: "simulazione delle sequenze di timing in tempo reale" citato per una vecchia versione 5. [seconda mano, riassunto di ricerca; nessun URL primario aperto]

### Punto d'innesco
- Kirra: i fori sono collegati a un punto d'innesco; senza catena fino a lì niente tempo. [letto] timing-sequences. Strayos: si aggiunge un "initiation point" e si impostano ritardi foro-a-foro e fila-a-fila (es. 25 e 42 ms). [letto] URL Strayos sopra.
- Aspetto grafico del simbolo d'innesco: NON trovato.

## 2. Controllo della vicinanza temporale fra fori

- BlastLogic "Timing Envelope": calcolato su una "Firing window" scelta dall'utente, tipica 8 ms per non elettronico, 1-2 ms per elettronico. Grafico a colonne nel tempo (ms); asse Y a scelta: numero fori, numero detonazioni, massa detonata (kg), energia (MJ), PPV (mm/s), pressione max (dB). Per la MIC: Y = massa, si legge la colonna più alta. "Highlight greater than or equal to": evidenzia in pianta i fori sopra soglia; doppio click su un picco evidenzia i fori dietro quel picco. Valutabile anche in un punto (sito o coordinate con velocità di propagazione). [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm
- DataBlast: analisi "Decks Per Delay" e "Instantaneous charge per delay" su finestra configurabile attorno a un ritardo scelto; confronto con la MIC del sito. [letto] Initiation Analysis (URL sopra). Dettaglio da altra versione (Ignite): finestra default 8 ms; barre orizzontali, selezionandone una si vedono i fori che sparano entro la finestra; con "Process Firing Radius" barre rosse = fori entro il raggio (default 10 m), blu = insieme ma più lontani; icone dei fori cambiano nel viewport. [seconda mano] https://docs.dataminesoftware.com/DataBlast/Ignite/Latest/H-Initiation-Module/View-Decks-per-Delay.htm
- Kirra "Time Window": istogramma degli eventi di detonazione; click su uno stelo evidenzia in 2D/3D la coppia di fori (foro e predecessore) che produce quell'intervallo. [seconda mano] https://brentbuffham.github.io/kirra-docs/analysis/time-window.html. Inoltre "Check" nei costrutti elettronici evidenzia fori vicini sparanti insieme. [letto] electronic-timing-constructs.
- Strayos: finestra default 8 ms, fori entro la finestra evidenziati con colore per gruppo; grafico "holes per delay", passando sul grafico si evidenziano i fori dell'intervallo; pannello con ordine di sparo. [letto] URL Strayos sopra.
- SHOTPlan: "time envelope" con quanti fori sparano in una finestra, tipicamente 8 ms. [letto, predecessore] globalminingreview sopra.
- SHOTPlus, O-Pitblast, i-Blast, Deswik, JKSimBlast: non confermato.

## 3. Linee di collegamento (tie-in)

- Kirra: linee che collegano ogni foro a quello che lo innesca, con frecce dal foro che spara al foro sparato; linee incrociate possono indicare ordine sbagliato; "Connector Curve (°)" curva la linea; "Delay Colour" è per foro (scheda Additional di Edit Hole); la documentazione NON descrive colori automatici per valore del ritardo. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html
  Un altro risultato di ricerca affermava una vista "colore per ritardo" in Kirra, ma la pagina aperta lo smentisce: considerare non confermato. [seconda mano contraddetta]
- Codice colori fisici dei connettori (prodotto, non software). BME Viperdet QS: rosa 0, verde 9, giallo 17, rosso 25, lime 33, bianco 42, nero 67, blu 100. Altre schede BME danno per 17/25/42/67 giallo/rosso/bianco/nero; una scheda in conflitto (verde 9, giallo 9, rosso 25, arancio 42, verde 50). Austin Powder ShockStar: colori per ritardo, 0-200 ms, tabella non vista. [seconda mano] https://bme.co.za/tds/viperdet-qs/ , https://austinpowder.com/wp-content/uploads/2019/05/PIB_SHOCKSTAR_SURFACE_EN.pdf
  Il colore dipende dal fabbricante: non esiste un codice unico. [dedotto da conflitto fra fonti]
- Etichette sulle linee di collegamento e colori usati dai software per i connettori: NON trovato per DataBlast, BlastLogic, SHOTPlus ecc.

## 4. Che cosa si stampa

- DataBlast: comando "Print Contour Drawing", area e opzioni di stampa regolabili ("Print viewport objects"); i contorni elettronici stampati usano il colore di fondo bianco della zona Z; i non elettrici sono neri. [letto] View Blast Timing Contours (URL sopra)
- BlastLogic: First Movement Diagram esportabile in PDF "pronto da salvare e stampare"; contorni salvati come oggetto CAD (con etichette). [letto] help.maptek.com sopra
- Kirra: Print nel menu File; i dati di timing escono nei CSV e in XML Epiroc; nessun dettaglio su cosa compaia stampato. [seconda mano] https://brentbuffham.github.io/kirra-docs/getting-started/interface-tour.html
- Contenuto effettivo del piano di tiro stampato di SHOTPlus, O-Pitblast, i-Blast ecc.: NON trovato.

## Ricorrenze (le più solide)

1. Le isocrone sono definite da tutti i software letti come linee che uniscono fori con lo stesso tempo di sparo, con passo impostabile (intervallo piccolo = più linee). [letto: DataBlast, BlastLogic, Kirra]
2. Uso dichiarato dei contorni: dedurre la direzione di movimento della roccia e scovare irregolarità (un kink = possibile fuori sequenza). [letto/seconda mano]
3. Le frecce esistono ma la convenzione non è unica: DataBlast verso il tempo minore; Kirra verso il tempo crescente; BlastLogic campo di movimento atteso. Va dichiarata in legenda. [letto]
4. Il materiale si muove perpendicolare alle isocrone verso i fori sparati prima. [letto: DataBlast]
5. Finestra di coincidenza: 8 ms è il default/tipico per il non elettronico (BlastLogic, Strayos, DataBlast Ignite, SHOTPlan); 1-2 ms per l'elettronico (BlastLogic). Sempre configurabile. [letto/seconda mano]
6. Il controllo è un istogramma per finestra (fori, detonazioni, kg, MJ, PPV) con "click sul picco = evidenzia i fori in pianta" (BlastLogic, Kirra, Strayos). Il kg per finestra serve alla carica massima istantanea (MIC). [letto]
7. Esiste sempre l'animazione con play/pausa e cursore del tempo (BlastLogic, Kirra, DataBlast), spesso con anelli/cerchi di propagazione. [letto/seconda mano]
8. Tempo assoluto e ritardo del foro sono distinti e selezionabili separatamente (Kirra: "Hole Time" vs "Delay Value"); i numeri sono accanto al foro. [letto: solo Kirra]
9. Colore per tempo: o rampa continua modificabile (Kirra) o fasce/gruppi discreti (Strayos, legenda per intervalli BlastLogic); il colore delle linee di collegamento in Kirra è per foro, non automatico. [letto]
10. Lacune: SHOTPlus, O-Pitblast, i-Blast, Deswik, JKSimBlast, Dyno, MAXAM, AEL non hanno dato testo primario; passo numerico delle isocrone, stile grafico e contenuto della stampa del piano non sono documentati nelle fonti trovate.
