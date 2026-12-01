# Colore e mappe di colore in una scena 3D ingegneristica — come si legge «dato professionale» e non «videogioco»

Solo la metà sul mondo: nessun codice di Genesi è stato aperto o giudicato.
Marcatura: **[letto]** = letto sulla fonte primaria (o su una sua copia integrale) in questa sessione; **[seconda mano]** = da risultati di ricerca o da fonte secondaria; **[dedotto]** = inferenza mia.
Avvertenza sullo strumento: `WebFetch` passa la pagina a un modello piccolo che la riassume; le tabelle di numeri sono state chieste **riga per riga** (non riassunte) e le conversioni in esadecimale di cividis e batlow sono state **ricalcolate in locale** con `Math.round(x*255)` sugli stessi float letti: coincidono. Per viridis/inferno l'estrazione degli indici da una stringa di 1.536 caratteri l'ha fatta il modello dello strumento: i valori coincidono con quelli noti di matplotlib, ma prima di metterli in codice vanno confrontati con il pacchetto `d3-scale-chromatic` installato (una riga di verifica).

## 1. Perché rainbow/jet sono considerate dannose, e quali sono i difetti misurati

### Takeaway
I difetti misurati sono tre e sono indipendenti: (a) la luminosità non cresce in modo monotono né uniforme, quindi la mappa crea **confini falsi** e **zone piatte** che nascondono variazioni vere; (b) l'occhio va sul giallo, la tinta più chiara; (c) circa l'8% degli uomini e lo 0,5% delle donne hanno un deficit della visione dei colori, e in scala di grigi la mappa diventa illeggibile. Crameri et al. quantificano l'errore visivo di mappe come jet in **oltre il 7%** della variazione mostrata.

### Cited Findings
- Crameri, Shephard & Heron, «The misuse of colour in science communication», *Nature Communications* 11, 5444 (2020). Testo integrale letto sulla copia PMC. Frasi chiave: nel rainbow «the yellow is the brightest colour and attracts the eye the most»; «it adds artificial boundaries to some parts of the data range, hiding small-scale variations elsewhere»; il rainbow «fails to reproduce a meaningful smooth gradient» (didascalia Fig. 2) [letto] — [PMC7595127](https://pmc.ncbi.nlm.nih.gov/articles/PMC7595127/)
- Nella stessa fonte: con mappe non scientifiche come jet l'errore visivo «can be >7% of the displayed data variation» (didascalia Fig. 3) [letto] — [PMC7595127](https://pmc.ncbi.nlm.nih.gov/articles/PMC7595127/)
- Deficit della visione dei colori: «worldwide 0.5% of women and 8% of men are subject to a colour-vision deficiency»; la forma più comune è la dicromazia rosso–verde; regola pratica: «The colour map should not contain red and green at a similar luminosity» [letto] — [PMC7595127](https://pmc.ncbi.nlm.nih.gov/articles/PMC7595127/)
- Scala di grigi: con un gradiente di luminosità «even, monotonic» la palette «remains readable» anche «after a conversion to grey scale» [letto] — [PMC7595127](https://pmc.ncbi.nlm.nih.gov/articles/PMC7595127/)
- Crameri (blog EGU Geodynamics, 23/08/2017): su una mappa dell'età dei fondali il rainbow «adds randomly (at least) two strong artificial boundaries to the data», a circa 0,4 e 0,7 della barra; spostando di poco il limite inferiore la struttura apparente cambia (la zona di transizione del mantello sembra sparire), mentre con una mappa uniforme (davos) l'immagine resta la stessa: «Significant visual manipulation of the data results when using the rainbow colour map». Il rainbow è «unreadable for people with most forms of colour blindness» e illeggibile stampato in bianco e nero. MATLAB ha cambiato la mappa predefinita da jet a parula nella versione 2014b [letto] — [EGU blog](https://blogs.egu.eu/divisions/gd/2017/08/23/the-rainbow-colour-map/)
- Kovesi, «Good Colour Maps: How to Design Them», arXiv:1509.03700 (2015), dall'abstract: molte mappe dei produttori hanno «highly uneven perceptual contrast», con «perceptual flat spots that can hide a feature as large as one tenth of the total data range», e discontinuità percettive che «induce the appearance of false features». La priorità di progetto è che «the magnitude of the incremental change in perceptual lightness of the colours is uniform». Avverte che CIELAB è uniforme solo «at very low spatial frequencies» [letto, solo abstract] — [arXiv 1509.03700](https://arxiv.org/abs/1509.03700)
- Borland & Taylor II, «Rainbow Color Map (Still) Considered Harmful», *IEEE CG&A* 27(2):14–17 (2007): il rainbow confonde perché non ha un ordine percettivo, è quasi isoluminante su ampie zone (quindi cambi veri nei dati restano invisibili), e fra il 40 e il 59% degli articoli che usano il pseudocolore, ogni anno, usava un rainbow; la sua presenza come predefinita negli strumenti ne alimenta l'uso. Propongono alternative come la scala di grigi [seconda mano: il testo integrale non è stato aperto, la copia trovata era vuota] — [pagina Utah](https://sci.utah.edu/~kpotter/Library/Papers/borland:2007:RCCH/index.html)
- Moreland: «We know the rainbow color map is terrible, and it is emphatically reviled by the visualization community» (abstract di «Why We Use Bad Color Maps») [letto] — [Moreland, Color Advice](https://www.kennethmoreland.com/color-advice/)
- Voce contraria, da conoscere: Ware, Stone & Szafir (2023) «Rainbow Colormaps Are Not All Bad» sostengono che il rainbow ha proprietà sottovalutate e può servire in applicazioni selezionate [seconda mano] — [NOAA repository](https://repository.library.noaa.gov/view/noaa/58953)

### Inferences
- [dedotto] Per una scena 3D il difetto (a) è doppio: la luminosità di una superficie in 3D porta **anche l'ombreggiatura**. Una mappa con luminosità non monotona mescola «valore alto» e «faccia in ombra», e l'occhio non può separarli. È la ragione per cui Moreland raccomanda per le superfici 3D mappe che **evitano i colori molto scuri** (vedi sezione 2).
- [dedotto] Il fatto che il giallo «attiri l'occhio» è il meccanismo che fa sembrare un rainbow «videogioco»: l'attenzione cade sulla fascia centrale del dato, che non ha niente di speciale.

### Gaps
- Testo integrale di Borland & Taylor non letto (copia su is.muni.cz restituita vuota): le frasi esatte e il metodo del censimento 40–59% restano di seconda mano.
- Testo integrale di Kovesi non letto (solo l'abstract): il test con l'immagine a onda sinusoidale e le regole per tipo di mappa non sono qui verificati.

## 2. Mappe sequenziali e divergenti raccomandate, con le fermate esadecimali

### Takeaway
Per una grandezza **sequenziale** (velocità dei frammenti, distanza, energia, tempo d'innesco) le scelte difendibili con fonte sono viridis, cividis e batlow; per una grandezza con un **centro naturale** (scarto da un valore di progetto, anticipo/ritardo) il cool-warm di Moreland. Turbo è un rainbow migliorato, **non** uniforme in luminosità, e Google stessa lo dichiara inadatto alla scala di grigi. Sotto, nove fermate equidistanti (t = 0, 0,125 … 1) per ciascuna, pronte per un'interpolazione lineare.

### Cited Findings
- Crameri et al. 2020 classificano le mappe in **sequenziali, divergenti, multi-sequenziali e cicliche**, e i tipi in continuo, discreto e categorico (didascalia Fig. 5); per dati «divergent about a central value» si sceglie «a divergent or a multi-sequential colour map»; batlow è citata come esempio di «scientific colour map»; le mappe di Crameri sono descritte come «perceptually ordered, colour-vision deficiency and colour-blind friendly, readable in black and white prints» (Box 2); cividis come «The colour-vision deficiency friendly, sequential and continuous colour map» [letto] — [PMC7595127](https://pmc.ncbi.nlm.nih.gov/articles/PMC7595127/)
- **viridis**, fermate agli indici 0, 32, 64, 96, 128, 160, 192, 224, 255 della tabella a 256 colori di `d3-scale-chromatic` (`src/sequential-multi/viridis.js`): `#440154 #472d7b #3b528b #2c728e #21918c #28ae80 #5ec962 #addc30 #fde725` [letto sul sorgente, estrazione degli indici fatta dallo strumento] — [d3-scale-chromatic viridis.js](https://raw.githubusercontent.com/d3/d3-scale-chromatic/main/src/sequential-multi/viridis.js)
- **inferno**, stessi indici, stesso file: `#000004 #210c4a #57106e #8a226a #bc3754 #e45a31 #f98e09 #f9cb35 #fcffa4`; estremi di magma `#000004`→`#fbfcbf`, plasma `#0d0887`→`#f0f921` [letto, come sopra] — [d3-scale-chromatic viridis.js](https://raw.githubusercontent.com/d3/d3-scale-chromatic/main/src/sequential-multi/viridis.js)
- **cividis**, righe 0, 32 … 255 di `_cividis_data` in `matplotlib/lib/matplotlib/_cm_listed.py` (float letti, hex ricalcolati in locale): `#00224e #1a386f #434e6c #61656f #7d7c78 #9b9476 #bcae6c #dec958 #fee838`. Float esatti, per chi interpola in float: riga 0 `[0.000000, 0.135112, 0.304751]`, riga 128 `[0.488697, 0.485318, 0.471008]`, riga 255 `[0.995737, 0.909344, 0.217772]` [letto] — [matplotlib _cm_listed.py](https://raw.githubusercontent.com/matplotlib/matplotlib/main/lib/matplotlib/_cm_listed.py)
- **batlow** (Crameri), righe 0, 32 … 255 di `batlow.txt` nel pacchetto `cmcrameri`, che spedisce i file di testo originali (float letti, hex ricalcolati in locale): `#011959 #114360 #226061 #4d734d #828231 #c09036 #f29d6d #fdb4b6 #faccfa`. Float: riga 0 `0.005193 0.098238 0.349842`, riga 128 `0.511253 0.510898 0.193296`, riga 255 `0.981354 0.800406 0.981267` [letto] — [cmcrameri batlow.txt](https://raw.githubusercontent.com/callumrollo/cmcrameri/master/cmcrameri/cmaps/batlow.txt)
- **cool-warm di Moreland** (divergente), dalla sua tabella ufficiale a 33 valori in byte `CoolWarmUChar33.csv`, righe 0, 0,125 … 1: `#3b4cc0 (59,76,192) #6282ea (98,130,234) #8db0fe (141,176,254) #b8d0f9 (184,208,249) #dddddd (221,221,221) #f5c4ad (245,196,173) #f49a7b (244,154,123) #de604d (222,96,77) #b40426 (180,4,38)`. La stessa pagina dà, in float, minimo 0.230/0.299/0.754, massimo 0.706/0.016/0.150, centro 0.865/0.865/0.865, e linka anche le versioni a 257 valori (`CoolWarmFloat257.csv`) [letto] — [CoolWarmUChar33.csv](https://www.kennethmoreland.com/color-maps/CoolWarmUChar33.csv); [Moreland, Diverging Color Maps](https://www.kennethmoreland.com/color-maps/)
- Moreland per le **superfici 3D**: Smooth Cool Warm ha «a smooth transition in the middle to prevent artifacts at the midpoint» e, pur non essendo isoluminante, «avoids dark colors to allow shading cues throughout»; viridis è uniforme ma «does not have as much discrimination as other color maps» e, come plasma, ha il fondo scuro e «might need to be shortened for some 3D applications». Per le **immagini 2D** consiglia Black Body, Inferno e Kindlmann, che possono usare tutta la gamma di luminosità perché non c'è ombreggiatura [letto] — [Moreland, Color Advice](https://www.kennethmoreland.com/color-advice/)
- ParaView ha cambiato la mappa predefinita da «Cool to Warm» a **«Fast»** (versione 5.13.0): Cool to Warm funziona bene con l'ombreggiatura 3D, ma togliere le tinte scure ne riduceva la capacità di discriminare; Fast dà «more discriminability» e «more color hues», bilanciando percezione della forma 3D e risoluzione dei dettagli [letto] — [Kitware](https://kitware.com/new-default-colormap-and-background-in-next-paraview-release)
- Fast è una modifica di una mappa blu–arancio «that was a top performer for discrimination in a user study», disegnata da Francesca Samsel, con 7 punti di controllo e centro giallo chiaro `1.0, 1.0, 0.83`; primo punto da `Fast.xml`: r=0.088, g=0.1881, b=0.55 [letto, solo due punti su sette] — [ParaView Discourse](https://discourse.paraview.org/t/replacement-default-color-map-and-background-palette/12712)
- **Turbo** (Google, Mikhailov 2019): costruito per tenere le proprietà utili di jet correggendone banding, falsi dettagli e ambiguità per i daltonici; non ha «false layers» da banding; quantizzato resta distinguibile fino a 33 colori; pendenza di luminosità circa doppia di viridis. Limiti dichiarati dagli autori: non è «perceptually linear», ha «lightness ambiguity», «Turbo is inappropriate for grayscale printing», e nell'acromatopsia «the low and high ends are ambiguous». La raccomandazione generale resta: «Viridis is a linear color map that is generally recommended when false color is needed». Esiste un'approssimazione polinomiale per evitare la tabella [letto] — [Google Research blog](https://research.google/blog/turbo-an-improved-rainbow-colormap-for-visualization/)

### Inferences
- [dedotto] Per una scena 3D ombreggiata con un solo strato colorato, le due famiglie hanno un compromesso preciso: viridis/inferno/batlow scendono a tinte molto scure all'estremo basso (viridis `#440154`, batlow `#011959`, inferno `#000004`), che si confondono con le facce in ombra; Moreland suggerisce di **accorciare** la mappa togliendo il fondo. Una scelta difendibile è usare l'intervallo t ∈ [≈0,15; 1] per le superfici, e tutta la mappa per i punti/particelle piccoli non ombreggiati. Il valore 0,15 è mio, non di una fonte.
- [dedotto] Cividis è l'unica delle quattro progettata apposta per essere quasi identica per chi ha un deficit rosso–verde, e il suo centro è grigio neutro (`#7d7c78`): in una scena con un contesto grigio, la metà centrale di cividis rischia di **fondersi con il contesto**. Batlow e viridis non hanno questo problema.
- [dedotto] Per il **tempo d'innesco** una mappa sequenziale è quella giusta (il tempo ha un ordine e non un centro). Per uno **scarto** (es. ritardo reale contro nominale) serve una divergente centrata sullo zero, e il centro va messo sullo zero, non sulla metà del campo dei valori.
- [dedotto] Le nove fermate sopra, interpolate linearmente in sRGB, danno un errore piccolo ma non nullo rispetto alla tabella a 256: chi vuole fedeltà piena usa la tabella intera (d3 la espone) o interpola in float con 17–33 fermate.

### Gaps
- Nuñez, Anderton & Renslow (2018, PLOS ONE) sul progetto di cividis non è stato aperto: la descrizione viene da Crameri (Box 2), non dall'articolo originale.
- Le mappe CET di Kovesi (colorcet) non sono state lette: nessuna fermata esadecimale riportata.
- Fast di ParaView: mancano cinque dei sette punti di controllo.
- Turbo: le righe 64–255 della tabella non sono state lette (troncamento del file); è deliberatamente fuori dalle raccomandazioni.

## 3. Quanto colore: inchiostro, gerarchia, contesto neutro con un solo strato colorato

### Takeaway
La regola che ha fonte è di **contrasto di valore** (chiaro/scuro) più che di tinta: lo sfondo e il contesto devono essere grigi **poco saturi**, perché un fondo saturo interferisce con la lettura dei dettagli; la saturazione alta va riservata alle regioni piccole e al dato. ParaView ha cambiato il suo sfondo proprio per questa ragione.

### Cited Findings
- Kitware (ParaView): «value, the range from light to dark, is the most potent type of contrast»; il vecchio blu-grigio era un problema perché «the level of blue saturation in the background interfered with one's ability to read detailed features»; i grigi caldi interferivano meno con dati a tinta calda, fredda o mista; «We recommend the lighter gray for visualizations rendering primarily in dark and saturated hues», mentre il grigio scuro va con dati in tinte chiare; nessuno sfondo è ottimo per tutto (pubblicazioni su bianco, cosmologia su nero), ma su tutta la gamma di dati i grigi caldi «generally performed best» [letto] — [Kitware](https://kitware.com/new-default-colormap-and-background-in-next-paraview-release)
- W. Scott (ParaView): «the human eye is very attuned to contrast as opposed to color»; il vecchio fondo «doesn't have enough contrast with the Cool to Warm color map»; scoraggia sempre i fondi a gradiente («always discourage[s] gradient backgrounds»), mentre un altro sviluppatore preferisce «slight gradient» per estetica [letto] — [ParaView Discourse](https://discourse.paraview.org/t/replacement-default-color-map-and-background-palette/12712)
- Munzner (lezioni su *Visualization Analysis & Design*, citando Brewer 1994): le regioni piccole vogliono saturazione alta, quelle grandi saturazione bassa; la tinta regge circa 6–12 classi per regioni piccole non contigue, luminosità e saturazione solo 3–4; luminosità e saturazione per i dati ordinati, la tinta per i categorici; la L di HSL non è la luminanza L* [seconda mano, dai risultati di ricerca sulle slide] — [Munzner, VAD color](https://cs.ubc.ca/~tmm/talks/vad/VAD-color.pdf)
- Un corso basato su Munzner (Koop) avverte: «remember your background has a color, too» [seconda mano] — [Koop, lecture 13](https://faculty.cs.niu.edu/~dakoop/cs627-2020fa/lectures/lecture13.pdf)

### Inferences
- [dedotto] Applicato a una scena di cava: roccia, terreno, gradoni e strutture di contesto in grigi poco saturi (meglio leggermente caldi, sulla scorta di ParaView); un solo strato porta la mappa di colore (velocità, tempo, energia); gli strati categorici (es. tipo di elemento) usano poche tinte, a saturazione moderata, e **mai** tinte della mappa scalare attiva, altrimenti un oggetto categorico si legge come un valore.
- [dedotto] La regola di Brewer «piccolo = saturo, grande = poco saturo» spiega perché una scena «videogioco» stanca: grandi superfici sature. Le particelle piccole possono stare all'estremo saturo della mappa; le superfici grandi dovrebbero restare nel tratto medio.
- [dedotto] Poiché il contrasto di **valore** domina, la scelta dello sfondo dipende dall'estremo della mappa che conta di più: con viridis/batlow l'estremo alto è chiaro, e su un fondo chiaro i valori **alti** (quelli che interessano: le velocità maggiori) perdono contrasto. È l'argomento a favore di un grigio medio-scuro con mappe chiare in alto.

### Gaps
- Tufte (data-ink ratio, «smallest effective difference») e Ware, *Information Visualization: Perception for Design*: nessun testo primario letto in questa sessione; non riporto citazioni.
- Nessun valore numerico di saturazione/luminanza «massima» per un fondo trovato in fonte: le indicazioni sono qualitative.

## 4. Legenda e unità: come si progetta una barra di colore in uno strumento tecnico

### Takeaway
Le convenzioni che ho trovato con fonte sono quelle di matplotlib: estensioni per i valori **fuori campo** (colore «over» e «under» distinti dalla mappa), passi **discreti** dichiarati con i loro confini, e l'etichetta della barra. Crameri aggiunge che anche la versione discreta deve conservare un gradiente monotono di luminosità.

### Cited Findings
- matplotlib: si passa `extend` per mostrare i colori «over» e «under», «which are used for data outside of the norm range»; i passi discreti si dichiarano con `BoundaryNorm(bounds, cmap.N)`, con confini crescenti e un colore per intervallo («there must be as many intervals than there are colors»); `spacing='proportional'` rende ogni segmento lungo quanto il suo intervallo; `extendfrac='auto'` fa le estensioni lunghe quanto un colore interno; i colori fuori campo si danno alla mappa (`ListedColormap([...], under='yellow', over='magenta')`); l'etichetta si passa con `label=` [letto] — [matplotlib, colorbar_only](https://matplotlib.org/stable/users/explain/colors/colorbar_only.html)
- Crameri et al. 2020: i tipi continuo, discreto e categorico sono distinti; «Only sequential colour maps can be faithfully applied to categorical types of data» [letto] — [PMC7595127](https://pmc.ncbi.nlm.nih.gov/articles/PMC7595127/)
- Turbo quantizzato resta distinguibile fino a 33 colori; jet no, molti colori vicini sembrano identici [letto] — [Google Research blog](https://research.google/blog/turbo-an-improved-rainbow-colormap-for-visualization/)

### Inferences
- [dedotto] Una barra da strumento tecnico, sintetizzando le fonti sopra: titolo con grandezza **e unità** (es. «Velocità · m/s»); valori minimo e massimo scritti alle estremità con le stesse cifre significative delle tacche; 3–6 tacche su numeri tondi; estensioni a punta solo se esistono valori fuori campo, con un colore «over»/«under» che **non** appartiene alla mappa; una casella a parte per «nessun dato» in un grigio neutro diverso dal contesto (o a tratteggio), perché l'assenza di un dato non deve sembrare il valore minimo.
- [dedotto] Per il tempo d'innesco, dove i ritardi sono a gradini, una barra **discreta** (un colore per gradino di ritardo) è più onesta di una continua: mostra che fra due gradini non c'è niente.
- [dedotto] Il colore «nessun dato» è il punto in cui una scena tecnica si distingue da un'illustrazione: rappresentarlo con l'estremo basso della mappa è un errore di contenuto, non di stile.

### Gaps
- `set_bad` (colore «nessun dato») di matplotlib e i parametri «NaN Color», «Above/Below Range Color» di ParaView non sono stati letti su fonte in questa sessione: li conosco ma non li cito.
- Nessuna fonte primaria letta sul numero raccomandato di tacche o sulla posizione della barra.

## 5. Sfondi negli strumenti scientifici 3D

### Takeaway
ParaView è passato da un blu-grigio scuro (circa RGB 84, 89, 109) a un **grigio caldo** chiaro come predefinito (5.13.0, ancora predefinito in 6.0.0), proposto come RGB **98, 93, 90**, con una variante scura; la ragione dichiarata è che la saturazione blu del fondo disturbava la lettura dei dettagli.

### Cited Findings
- Cambio dello sfondo predefinito da «Blue Gray Background» a «Warm Gray Background»; disponibile da ParaView 5.13.0, confermato predefinito in 6.0.0; il vecchio fondo era un «dark blue gray» [seconda mano per le versioni, letto per la motivazione] — [Kitware](https://kitware.com/new-default-colormap-and-background-in-next-paraview-release); [ParaView 6.0.0 release notes](https://www.kitware.com/paraview-6-0-0-release-notes/)
- Proposta numerica: «The proposed default background is: 98, 93, 90» (la scala non è dichiarata nella pagina; letta come 0–255 è `#625d5a`) [letto; conversione in esadecimale dedotta] — [ParaView Discourse](https://discourse.paraview.org/t/replacement-default-color-map-and-background-palette/12712)
- Vecchio grigio di ParaView 2 citato in un'issue: (84, 89, 109), circa 0,33/0,35/0,43 normalizzato [seconda mano] — [ParaView GitLab #3861](https://gitlab.kitware.com/paraview/paraview/-/issues/3861)
- Sui gradienti: Scott li scoraggia, Westphal preferisce «slight gradient» [letto] — [ParaView Discourse](https://discourse.paraview.org/t/replacement-default-color-map-and-background-palette/12712)

### Inferences
- [dedotto] 98, 93, 90 è un grigio medio-scuro (non «chiaro»): la pagina Kitware parla di un grigio caldo «chiaro» e di uno scuro, quindi il valore finale spedito può differire dalla proposta. Va controllato sul sorgente delle palette di ParaView prima di citarlo come «il» valore.
- [dedotto] La tendenza degli strumenti scientifici è opposta a quella dei motori da gioco: fondo **piatto o quasi**, poco saturo, scelto per massimizzare il contrasto di valore con la mappa, non per creare atmosfera.

### Gaps
- Potree, Cesium e Leapfrog: nessuna fonte letta in questa sessione sui loro sfondi predefiniti; nessun valore riportato.
- Valore RGB finale del «Warm Gray» chiaro e di quello scuro spediti in ParaView 5.13/6.0: non verificato sul sorgente.

## 6. Librerie JavaScript che portano queste mappe, e licenze

### Takeaway
`d3-scale-chromatic` contiene viridis, inferno, magma, plasma, cividis e turbo, con le tabelle complete nel sorgente; le licenze dei wrapper sono permissive (MIT/ISC), ma i dati di alcune mappe hanno licenza propria (turbo: Apache).

### Cited Findings
- `d3-scale-chromatic` (versione 3.1.0 su npm) espone `interpolateViridis`, `interpolateTurbo`, `interpolateCividis`; il file `viridis.js` contiene le quattro mappe come stringhe esadecimali da 256 colori e una funzione `ramp(range)` che indicizza con `floor(t * n)` [letto per il sorgente; seconda mano per la versione] — [d3-scale-chromatic su npm](https://www.npmjs.com/package/d3-scale-chromatic); [sorgente viridis.js](https://raw.githubusercontent.com/d3/d3-scale-chromatic/main/src/sequential-multi/viridis.js)
- Licenza di `d3-scale-chromatic`: ISC secondo lo strumento che ha letto il sorgente, ma non verificata sul file LICENSE [seconda mano] — [d3-scale-chromatic su npm](https://www.npmjs.com/package/d3-scale-chromatic)
- `js-colormaps-es` (porta di js-colormaps): MIT [seconda mano] — [npm js-colormaps-es](https://npmjs.com/package/js-colormaps-es); repository [js-colormaps](https://github.com/Paper-Folding/js-colormaps)
- `scale-color-perceptual`: viridis, inferno, magma, plasma; codice ISC [seconda mano] — [npm scale-color-perceptual](https://npmjs.com/package/scale-color-perceptual)
- Turbo (Mikhailov) distribuito con licenza Apache secondo il catalogo `cmap` [seconda mano] — [cmap](https://github.com/briochemc/cmap)
- `cmcrameri` (Python) spedisce i file di testo originali delle Scientific Colour Maps ed è MIT [seconda mano] — [cmcrameri](https://github.com/callumrollo/cmcrameri); le mappe sono anche su [Zenodo](https://zenodo.org/record/4153113)
- Le mappe di Moreland nelle copie cpt-city sono indicate come «Public domain» [seconda mano] — [cpt-city km](https://phillips.shef.ac.uk/pub/cpt-city/km)

### Inferences
- [dedotto] Per un'app senza dipendenze, nove (o diciassette) fermate copiate dalle tabelle sopra in un array e interpolate in modo lineare bastano; la citazione della fonte va accanto all'array. Per fedeltà piena si incolla la stringa a 256 colori di d3 (ISC) o la tabella di batlow (le Scientific Colour Maps sono distribuite liberamente via Zenodo; licenza esatta da verificare).
- [dedotto] Il comportamento di d3 (`floor(t*n)`, cioè un gradino ogni 1/256) è già una mappa «discreta fine»: per una barra discreta a pochi gradini conviene campionare la mappa al centro di ogni gradino, non agli estremi.

### Gaps
- File LICENSE di `d3-scale-chromatic`, del pacchetto npm `colormap` e licenza esatta delle Scientific Colour Maps (Zenodo) non letti.
- Nessuna libreria JS dedicata alle mappe di Crameri verificata.
