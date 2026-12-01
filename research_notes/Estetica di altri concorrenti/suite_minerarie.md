# Estetica 3D delle suite di pianificazione mineraria con modulo di volata (Deswik, Surpac/Whittle, Micromine, Carlson, Trimble, Leica, Vulcan, BME e altri)

> Solo la metà sul mondo. Il nostro codice non è stato aperto né giudicato.
> Marcatura: **[letto]** = visto io (immagine aperta con lo strumento di lettura, o testo della pagina primaria letto con WebFetch);
> **[seconda mano]** = da snippet di ricerca, aggregatori o articoli di terzi, non verificato sulla fonte primaria;
> **[dedotto]** = deduzione mia da quanto visto.
> Le immagini sono in `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/suite/`
> (16 file: lo scratchpad **non è durevole**. Se servono dopo, vanno copiate altrove). Solo per riferimento interno.
> Strumenti: WebSearch + WebFetch, entrambi funzionanti il 01/12/2026. Le copertine YouTube si scaricano da `i.ytimg.com`. Le pagine
> dei venditori (Deswik, Leica, coalage) hanno restituito le immagini in binario, e le ho aperte.

---

## 1. Come sono disegnati il gradone/fronte, i fori e le cariche (superficie, colori, etichette, sfondo, luce)

### Takeaway
Nelle suite generaliste il fronte è quasi sempre una **superficie triangolata (DTM) in colore piatto o con rampa per quota** (classica la rampa
blu→verde→rosso di Vulcan), su **sfondo nero o grigio-blu scuro** in stile CAD. La luce è semplice: una direzionale con ombreggiatura per faccia.
I fori sono **segmenti/linee** (non cilindri) con collare a pallino o croce e un'etichetta di testo per foro (ID, profondità, ritardo).
Le cariche si vedono come **tratti colorati lungo la linea del foro**: blu = esplosivo e bianco/grigio tratteggiato = borraggio in Deswik,
più un pallino arancione per l'innesco. Nessuna delle suite viste usa texture fotografica sul fronte nella vista di progetto. Le foto aeree
compaiono solo **in pianta**, come fondo delle tavole di sgombero.

### Cited Findings

**Deswik (Deswik.CAD / UGDB / OPDB): immagini aperte**
- [letto] *UGDB, «UGDB CAD Model»* (`deswik_ugdb_cad_model.jpg`): **sfondo nero pieno**, vista prospettica 3D. Le gallerie sono solidi estrusi
  **marrone/ocra** con la sezione a ferro di cavallo in **giallo chiaro**. Lo stope è un volume **rosso semitrasparente** e il corpo
  mineralizzato un solido **grigio sfaccettato**, con un secondo solido **ciano** dietro. Il raise è un prisma **rosa/salmone**, e ci sono
  solidi **verdi** ai livelli. Gli anelli di fori sono linee sottili **bianche/rosse** a ventaglio. Le etichette dei fori sono in **arancione**,
  piccole, sparse lungo i fori. L'ombreggiatura è piatta per faccia, senza ombre portate e senza riflessi. Look da CAD anni 2000: colori saturi
  e primari, trasparenza alfa uniforme. — [Deswik UGDB](https://www.deswik.com/products/ugdb) (immagine: `…/PublicMedia/a60da1ff-…/download/Large/2a96a394-…`)
- [letto] *UGDB, «Charge Plan Annotated»* (`deswik_ugdb_charge_plan.jpg`): **sfondo nero**, vista in sezione di un anello a ventaglio dalla
  galleria (ferro di cavallo verde scuro). Ogni foro è una linea con la parte **carica in blu pieno** e il **borraggio in bianco/grigio a
  doppia linea**. L'innesco è un **pallino arancione/giallo** con un piccolo gancio, etichettato «Booster». Gli ID dei fori sono **H1…H21** in
  **cerchi bianchi** con testo bianco. I limiti dello stope sono linee **rosse**, e i profili geologici linee **ciano** continue e
  tratteggiate. Ci sono un cubo di orientamento grigio in alto a destra e un triedro XYZ rosso/verde/blu in basso a sinistra. Le barre degli
  strumenti sono chiare ai lati. — [Deswik UGDB](https://www.deswik.com/products/ugdb)
- [letto] *OPDB, «Deswik OPDB Software Screenshot» (a)* (`deswik_opdb_screenshot_a.jpg`): **sfondo bianco-azzurrino** (#f5f8fc circa), vista
  dall'alto obliqua. I fori sono croci nere sottili e numerati (1…150), con la lunghezza scritta accanto («14.9m», «14.7m»). I collegamenti di
  innesco sono **frecce blu/viola** con l'etichetta del ritardo («42ms», «67ms»). Il punto d'innesco e le file sono numerati in **verde**
  (1…10). Il perimetro della volata è una polilinea nera. Lo stile è da tavola tecnica, monocromo con un solo accento. — [Deswik OPDB](https://deswik.com/products/opdb)
- [letto] *OPDB, screenshot (b)* (`deswik_opdb_screenshot_b.jpg`): **sfondo bianco-azzurrino**, vista isometrica 3D. I fori sono **linee
  verticali grigie** con collare a **pallino nero pieno** se innescato, mentre i fori non ancora collegati sono **cerchi vuoti**. Su ogni
  collare c'è il **tempo d'innesco in ms** (0, 25, 50… 728). La linea maestra di superficie è in **rosso con frecce**, i collegamenti fra le
  file in **azzurro chiaro con frecce**. Non c'è superficie del gradone: solo il «bosco» di fori. — [Deswik OPDB](https://deswik.com/products/opdb)
- [letto] *OPDB, «Blast Clearance»* (`deswik_opdb_blast_clearance.jpg`): tavola stampabile. Il fondo è un'**ortofoto satellitare** e la cava
  è una macchia **verde semitrasparente** con le curve delle pedate. La volata è un piccolo spicchio tratteggiato rosso. Due **anelli verdi**
  concentrici sono le zone di sgombero, e due raggi **rossi** indicano le posizioni delle sentinelle. Una colonna a sinistra elenca «Sentry
  Positions / 1st Blast Clearance / Final Blast Clearance / All Clear» in verde, e il cartiglio in basso ha vento e firme. — [Deswik OPDB](https://deswik.com/products/opdb)
- [letto] Testo della pagina UGDB: «Set blast timing for holes in various patterns and sequences and **animate the resultant blast**»;
  «Define charge holes and primer locations including customizable decking layouts with multiple explosive products». — [Deswik UGDB](https://www.deswik.com/products/ugdb)
- [letto] Testo della pagina OPDB: «design tools that place holes and move holes based on pit design»; «explosives catalog, charge
  standards, tie up tools». Nessun testo su colori o animazione. — [Deswik OPDB](https://deswik.com/products/opdb)

**Maptek Vulcan (solo ciò che non è già coperto per BlastLogic)**
- [letto] *Copertina «Vulcan Enhanced drill and blast»* (`vulcan_enhanced_db_yt_d3AKFIH9wlA.jpg`): **sfondo nero**. Il gradone è una
  superficie triangolata colorata con una **rampa continua blu → verde → rosso** (il rosso sulla cresta e sulle parti alte, il blu al piede e
  sulla platea). Le sfumature sono interpolate per vertice, quindi ci sono bande morbide verticali lungo la parete. La linea di cresta/progetto
  è una polilinea **gialla**. I fori sono **linee verticali verde chiaro** sottili e numerose, con micro-etichette bianche sui collari.
  L'ombreggiatura è leggera e non ci sono ombre. — [YouTube d3AKFIH9wlA](https://www.youtube.com/watch?v=d3AKFIH9wlA), copertina `https://i.ytimg.com/vi/d3AKFIH9wlA/maxresdefault.jpg`
- [letto] *Copertina «Webinar – New open cut drill & blast tools in Vulcan 10.1»* (`vulcan_101_webinar_yt_XBIP1cTl1I8.jpg`): nella finestra
  Envisage la vista 3D ha lo **sfondo nero**. La superficie del gradone è colorata per **«Burden colours»**: il fronte è **rosso pieno**,
  con sfaccettature **verdi** e **blu** dove il burden cambia. I fori sono linee bianche con etichette. Il pannello «Minimum Burden
  Adjustment» offre un **profilo 2D** del foro sul fronte (sezione con quote) e le opzioni di visualizzazione del modello di faccia:
  «Translucent surface / Contour lines / Wireframe / Invisible / Burden colours», più «Show blast row surfaces». Sotto c'è una tabella dei
  fori (ID, collare XYZ, dip, bearing, lunghezza). — [YouTube XBIP1cTl1I8](https://www.youtube.com/watch?v=XBIP1cTl1I8)

**GEOVIA Surpac / Drill & Blast Designer / Whittle**
- [letto] *Copertina «GEOVIA Drill & Blast Designer»* (`geovia_drill_blast_designer_yt_ylmjHv_TN8Y.jpg`): nella parte di schermata visibile
  la vista 3D ha **sfondo grigio scuro**. La fossa/le pedate sono una superficie **verde salvia/acqua** ombreggiata, con le creste in **verde
  più scuro**. I blocchi di volata sono poligoni a linee **giallo-oliva**. L'interfaccia è chiara (barra multifunzione bianca stile
  3DEXPERIENCE). — [YouTube ylmjHv_TN8Y](https://www.youtube.com/watch?v=ylmjHv_TN8Y)
- [letto] *Copertina «EDS Technologies – Advanced Firing Sequence in Surpac 6.7.1»* (`surpac_firing_sequence_yt_27OaZ1hdvyA.jpg`, bassa
  risoluzione 480×360): **sfondo nero**. La volata è una griglia densa di fori con **etichette rosse/rosa**, i collegamenti sono linee
  bianche e il perimetro è una polilinea bianca. A destra c'è un pannello con il grafico «**Detonation vs. Holes blasted**», un istogramma dei
  fori innescati per intervallo di tempo. — [YouTube 27OaZ1hdvyA](https://www.youtube.com/watch?v=27OaZ1hdvyA)
- [letto] *Copertina «How to do drilling and blasting patterns in surpac»* (`surpac_patterns_yt_3QCNznxPID4.jpg`): **sfondo nero**, cresta del
  gradone come polilinea bianca, fori come **trattini rossi** in pianta lungo la cresta. — [YouTube 3QCNznxPID4](https://www.youtube.com/watch?v=3QCNznxPID4)
- [letto, con riserva] *Copertina «Drill & Blast Production Pattern Design Using Surpac Part 2»* (`surpac_production_pattern_yt_HKxbS-j0TgM.jpg`):
  è una copertina «acchiappa-clic» di un canale di terzi, con foto composite e un minatore probabilmente generato. Il riquadro di schermata
  dentro mostra una fossa a gradoni **verde/marrone su sfondo chiaro** con i fori come **cilindretti rossi e gialli** in 3D, cioè cariche
  colorate per tipo. Non è affidabile come riferimento dell'aspetto vero di Surpac. — [YouTube HKxbS-j0TgM](https://www.youtube.com/watch?v=HKxbS-j0TgM)
- [letto] Pagina Surpac: «bench blast patterns considering blast hole layout, load and charging, detonation sequence and **blast solids**»;
  «visual outputs for production crews». Nessun testo su colori, 3D o animazione. — [GEOVIA Surpac](https://www.3ds.com/products/geovia/surpac.md)
- [letto] Whittle (nessun modulo di volata): la versione 2027 ha un **visore 3D ricostruito su WebGPU** «that renders large models smoothly»,
  con filtro per pit e periodo, sezioni e piante, **legenda colori** per gradi e attributi, superfici importate per confrontare i pit shell.
  Il vecchio visore Java 3D resta disponibile. — [What's New in GEOVIA 2027](https://www.3ds.com/products/geovia/latest-release.md)
- [seconda mano] Un tutorial Surpac/Whittle mostra i pit shell 16 e 28 «displayed in different colours». — [risultato di ricerca, scribd](https://www.scribd.com/doc/215067909/Pit-Design)

**Micromine (Origin/Beyond)**
- [letto] *Copertina «Micromine 2020.5 New Features – Surface Drill and Blast»* (`micromine_surface_db_yt_6iPkOovVlz0.jpg`): la vista
  «Vizex» ha **sfondo bianco**. I blocchi di scavo sono poligoni a linea **blu scuro/navy** con etichette («170_07», «170_11»…). Il pattern di
  volata è una fitta griglia di **puntini blu scuro**, «Create Pattern by Polygon». È una vista in pianta, monocroma. — [YouTube 6iPkOovVlz0](https://www.youtube.com/watch?v=6iPkOovVlz0)
- [letto] *Copertina «Micromine 2020 New Features Ring Design»* (`micromine_ring_design_yt_Mf0QQXIe62s.jpg`): vista 3D a **sfondo bianco**
  (qui velata di verde dalla copertina). Le gallerie sono solidi **marrone mattone** a blocchi, la galleria di accesso un solido **verde**. I
  contorni degli anelli sono poligoni **ocra/arancio**, e i ventagli di fori dentro gli anelli sono linee **rosse e blu**. Etichette in
  corsivo nero («0RL D7»), barra di scala nera in basso. — [YouTube Mf0QQXIe62s](https://www.youtube.com/watch?v=Mf0QQXIe62s)
- [seconda mano] Micromine 2021 ha aggiunto strumenti di ring design sotterraneo. Non ho trovato documentazione primaria su cariche o
  animazione in Beyond. — [IM Mining](https://im-mining.com/tag/blast-holes), [G2](https://g2.com/products/micromine-micromine/discuss)

**Carlson (Precision 3D Drill and Blast / BlastOPS)**
- [letto] *Immagine dell'articolo Coal Age* (`carlson_precision3d_coalage.png`, piccola): vista 3D prospettica. La superficie del terreno
  è **beige/sabbia**, con una massa d'acqua **azzurra** a sinistra. Il volume della volata è un parallelepipedo **viola/blu semitrasparente**
  con la griglia dei collari in superficie. Dentro, i fori sono **linee blu** verticali, con **segmenti rossi** sulla parte bassa (cariche),
  e c'è un contorno **verde**. La trasparenza è marcata, si vede attraverso. La didascalia: «interactive three-dimensional engine with enhanced
  **transparency, texturing, lighting and rotation**». L'articolo nota però che l'immagine sta nella sezione di Carlson eXtract, quindi non è
  certo che mostri il modulo di volata. — [Coal Age](https://www.coalage.com/operating-ideas/new-software-releases-help-bring-crucial-elements-into-better-focus-for-mines/)
- [letto] Stesso articolo: avvisi **a colori** se il foro è troppo vicino o lontano dal fronte (controllo lungo tutta la lunghezza),
  «blasthole **color and hatching** based on highwall proximity or loading decks», PDF con «transparent 3-D textures», e una simulazione che
  «shows blast hole loading using different materials and densities». — [Coal Age](https://www.coalage.com/operating-ideas/new-software-releases-help-bring-crucial-elements-into-better-focus-for-mines/)
- [letto] *Copertina «Intro to Carlson BlastOps Session 1»* (`carlson_blastops_yt_b7f5zjLF3KE.jpg`): dietro il titolo c'è una schermata
  reale in pianta. Fori come **cerchietti con etichetta per foro** (A2…D15, con il tempo d'innesco in ms sotto: 500, 542, 584…). Linee di
  collegamento **verdi** con quadratini (connettori di superficie) e curve di livello sottili. Pulsanti in alto a destra: «In-hole Detonator
  (500)», «Surface Connector», e «Surface: DroneData1.html» in basso, cioè superficie da **rilievo con drone**. Tinta generale blu (filtro della
  copertina). — [YouTube b7f5zjLF3KE](https://www.youtube.com/watch?v=b7f5zjLF3KE)
- [seconda mano] BlastOPS 2.5 (gennaio 2026) «combines high-resolution terrain processing with … blast planning tools». — [CIMdata](https://www.cimdata.com/de/industry-summary-articles/item/29246-carlson-software-releases-blastops-2-5-end-to-end-blast-design-platform)

**Leica (iCON iRD3 / Jigsaw / DrillNav)**
- [letto] *Immagine «Create drill pattern» della pagina iRD3* (`leica_ird3_drill_pattern.jpg`): un tablet rugged Panasonic in cantiere. Lo
  schermo ha **fondo bianco**, i fori del pattern sono **pallini grigio scuro e arancio** (fatti e da fare) e il ciglio/fronte è una **fascia
  grigia diagonale**. In basso un riquadro dati, sopra una barra scura con i comandi. È la grafica operativa di macchina: piatta, ad alto
  contrasto, nessun 3D realistico. — [Leica iRD3](https://leica-geosystems.com/en-gb/products/machine-control-systems/leica-icon-ird3-driller)
- [letto] Testo iRD3: «3D colour-coded drill pattern can be shared in the project for project monitoring»; «Dual Bull's eye run screen assists
  the operator in hitting the bottom target». — [Leica iRD3](https://leica-geosystems.com/en-gb/products/machine-control-systems/leica-icon-ird3-driller)
- [seconda mano] Brochure Jigsaw J2drill: navigazione GPS al foro, obiettivi di profondità/quota, **zone di avviso ed esclusione**, più
  trivelle visibili sullo stesso pattern con il loro avanzamento. — [Scribd, brochure Leica J2drill](https://www.scribd.com/document/443637613/Leica-J2drill-AU-v1-01-s)

**Trimble (Business Center, Groundworks, DPS900, Mine Insights)**
- [seconda mano] Groundworks guida posizione, profondità, orientamento e inclinazione del foro, e si ferma alla quota obiettivo. Il piano si
  progetta in Trimble Business Center e si invia alle trivelle. — [Equipment World](https://www.equipmentworld.com/trimble-intros-groundworks-machine-control-for-optimizing-drilling-piling-jobs), [Trimble case study](https://www.trimble.com/en/resources/construction/customer-story/specialist-raises-operation-safety-and-efficiency-with-trimble-groundworks)
- [seconda mano] DPS900: tipi di piano «grid» e «boundary», con fori a griglia regolare dentro un perimetro, riferiti a una superficie
  obiettivo. — [Trimble help DPS900](https://help.fieldsystems.trimble.com/tbc/12229.htm)
- [letto] La copertina del tutorial «Trimble Mine Insights – Drill design, loading and blasting» mostra **solo il logo**: nessun dato visivo
  ricavabile. Il file è stato scartato. — [YouTube Llm3BjAeCLQ](https://www.youtube.com/watch?v=Llm3BjAeCLQ)

**BME BlastMap (Sudafrica, gruppo Omnia)**
- [letto] Testo della pagina: «360 degree view of the blast design in 3D»; «Powerful **contouring** capabilities for blast timing, surface and
  floor elevations, vibration maps and energy distribution»; «initiation timing contours, burden relief time, and **hole firing sequence
  simulation**»; per il sotterraneo, «Simulation and displaying of blast timing and connecting sequence prior to blast». Le immagini della
  pagina sono a caricamento pigro (segnaposto grigi) e **non le ho viste**. — [BME USA BlastMap](https://bme.co.za/usa-blastmap)

**K-MINE (Ucraina): strumento dedicato trovato in aggiunta**
- [letto] La pagina del video «Blast block design, wiring up and blast simulation» dice: linea maestra **nera**, tubi d'urto fra i fori
  **rossi**, **frecce** per la direzione d'innesco. Gruppo «Graph» con «Wiring Up Line, Fly Rock, Breaking Line, Blast Hole Detonation,
  Detonation Graph, Hillside». Riproduzione «in real time» rallentabile a **0,5×** e fermabile. Un **grafico dei ritardi** in basso, dal
  minimo al massimo. «Damage zones and **Breaking Lines** that indicate expected rock movement». Il testo **non** parla di 3D. — [K-MINE](http://k-mine.com/videos/k-mine-blast-block-design-wiring-up-and-blast-simulation/)

**Prodotti richiesti e non trovati**
- [letto: assenza] «Sable Blast» e «Blast-Tech»: due ricerche mirate non hanno restituito nessun prodotto di volata con questi nomi
  ([ricerca Sable](https://hexagon.com/solutions/mine-blast-design), [ricerca Blast-Tech](https://www.engineeringnews.co.za/article/blast-design-system-aids-risk-management-2015-11-20)).
  Le query erano `"Sable" blast design software mining Sable Blast` e `Blast-Tech software blast design South Africa`. Può essere un nome sbagliato o un prodotto di nicchia.
- [seconda mano] **BlastCAD**: nato da Noranda (1990–93) come sistema 3D per volate sotterranee. Le schede moderne vengono solo da
  aggregatori di bassa qualità (voti discordanti 9,2 contro 6,7) e non ho trovato nessuna pagina ufficiale né immagini. — [OneMine](https://onemine.org/documents/blastcad-three-dimensional-underground-blast-design-software), [wifitalents](https://wifitalents.com/best/blast-design-software/)
- [seconda mano] Cina: **e-blast**, progettazione 3D su base GIS (disposizione dei fori sul modello 3D, cariche, rete di detonatori,
  valutazione dell'effetto) collegata a trivelle intelligenti. Ho letto solo un abstract, senza immagini. — [napstic, 露天采矿技术 2024](https://search.napstic.cn/literature/periodical/010ltcmjs202403016)

### Inferences
- [dedotto] **La convenzione dominante è CAD, non fotorealismo.** In 14 immagini utili, nessuna suite mostra il fronte con una texture di
  roccia o una luce realistica: ci sono superfici piatte o con rampa per quota/attributo, fori come linee, sfondo nero (Deswik UGDB, Vulcan,
  Surpac) o bianco/azzurrino (Deswik OPDB, Micromine, Leica). Il realismo fotografico sta nei prodotti già coperti (BlastLogic/PointStudio con
  nuvole di punti colorate), non qui.
- [dedotto] **Due sfondi, due scopi.** Il nero si usa per la modellazione 3D con molti solidi colorati, perché fa risaltare i colori saturi.
  Il bianco si usa per le viste «da tavola» (timing, numerazioni) che finiscono stampate.
- [dedotto] **Le cariche sono un attributo della linea del foro, non un volume.** Il colore distingue i tratti di esplosivo, borraggio e
  innesco (Deswik: blu / bianco tratteggiato / pallino arancio; Carlson: segmenti rossi dentro fori blu). Solo copertine di terzi mostrano
  cilindri pieni colorati.
- [dedotto] **L'etichetta per foro è onnipresente**: ID, lunghezza o tempo d'innesco in ms stampati accanto al collare, spesso tutti insieme,
  anche a costo dell'affollamento visivo (Deswik OPDB a, Carlson BlastOPS).

### Gaps
- Nessuna schermata vista per **Deswik.Blast** con questo nome: il sito usa OPDB/UGDB.
- Nessuna immagine utile per **Trimble** (la copertina era solo il logo) e per **BME BlastMap** (immagini a caricamento pigro).
- Nessuna fonte primaria per **Micromine Beyond** su cariche e animazione.
- **Sable Blast** e **Blast-Tech** non trovati. Per Scandinavia e Sudamerica non ho trovato strumenti dedicati con immagini entro il budget
  di ricerca: non ho cercato in svedese, norvegese o spagnolo.
- Non ho aperto i video, solo le copertine: luce e materiali nei fotogrammi successivi restano non visti.

---

## 2. Animazione dell'innesco o del movimento della roccia: esiste, e come è disegnata?

### Takeaway
Nelle suite generaliste l'«animazione» è quasi sempre **la sequenza d'innesco**: i fori si accendono o cambiano colore nell'ordine dei
tempi, con le frecce dei collegamenti, una barra o grafico «fori innescati nel tempo» e controlli di riproduzione. Il **movimento della
roccia** non è animato come fisica. Al massimo compaiono **linee di rottura**, **zone di danno** e grafici di proiezione (K-MINE), oppure
volumi statici («blast solids» in Surpac/Deswik).

### Cited Findings
- [letto] Deswik UGDB: «Set blast timing … and **animate the resultant blast**». Il testo non dice come è disegnata. — [Deswik UGDB](https://www.deswik.com/products/ugdb)
- [letto] Deswik OPDB, screenshot (b): lo stato della sequenza è codificato dal collare (**pallino nero pieno** = collegato e con tempo,
  **cerchio vuoto** = non ancora collegato) e dai tempi in ms sui collari. È lo stato da cui parte un'animazione d'innesco. — [Deswik OPDB](https://deswik.com/products/opdb)
- [letto] Surpac (EDS, 6.7.1): un pannello laterale con l'istogramma «**Detonation vs. Holes blasted**» accanto alla vista della volata. —
  [YouTube 27OaZ1hdvyA](https://www.youtube.com/watch?v=27OaZ1hdvyA)
- [letto] K-MINE: «visualize not only the detonation itself, but also the associated **rock breakage processes**». Riproduzione in tempo
  reale o a 0,5×, pausa, grafico dei ritardi in basso, «Damage zones and Breaking Lines that indicate expected rock movement», «Fly Rock»
  come strato grafico. — [K-MINE](http://k-mine.com/videos/k-mine-blast-block-design-wiring-up-and-blast-simulation/)
- [letto] BME BlastMap: «hole firing sequence simulation», «burden relief time», curve di livello dei tempi. — [BME](https://bme.co.za/usa-blastmap)
- [letto] Carlson Precision 3D: la «simulazione» riguarda il **caricamento** dei fori (materiali e densità), non lo sparo. — [Coal Age](https://www.coalage.com/operating-ideas/new-software-releases-help-bring-crucial-elements-into-better-focus-for-mines/)
- [seconda mano] Carlson Blast Commander: allineamento automatico e caricamento dei fori. La copertina è solo un titolo e non ho visto altro. — [YouTube _gzobRKOPes](https://www.youtube.com/watch?v=_gzobRKOPes)
- [seconda mano] Hexagon MinePlan Blast: «safety exclusion zones based on actual terrain in a 3D environment». Hexagon è già coperto, citato
  solo per confronto. — [Hexagon](https://hexagon.com:443/products/hxgn-mineplan-op-engineering-operational)

### Inferences
- [dedotto] Il linguaggio comune dell'animazione è **2D+tempo sopra il pattern**: collari che si accendono, frecce, cursore temporale e
  grafico del numero di fori per intervallo. Nessuna delle fonti viste descrive particelle, detriti in volo o deformazione della superficie
  nelle suite generaliste. L'unica che si spinge verso il «dopo» è K-MINE, con linee di rottura, proiezioni e zone di danno come **overlay
  vettoriali**, non come simulazione fisica visibile.

### Gaps
- Non ho visto fotogrammi dell'animazione Deswik né di quella BME: come cambiano i colori durante la riproduzione resta **non verificato**.
- Non ho trovato l'ID del video K-MINE: la pagina rimanda solo al canale `@kmine`.

---

## 3. Convenzioni visive condivise (palette, linee di cresta e piede, isocrone, legende)

### Takeaway
Ricorrono queste convenzioni:
- **rampa arcobaleno blu→verde→rosso** per la quota o per gli attributi (burden);
- **cresta e piede/limiti come polilinee** a colore singolo (giallo, bianco, rosso, ciano);
- **collegamenti d'innesco come frecce** con il ritardo scritto sopra, in colori contrastanti fra linea maestra e collegamenti di fila
  (rosso/azzurro in Deswik, nero/rosso in K-MINE, verde in Carlson);
- **curve isocrone** dei tempi (BME, e la funzione di contorno citata da Vulcan e BlastMap);
- **semaforo** per i controlli (Carlson: colore e tratteggio per vicinanza al fronte);
- **anelli di sgombero** concentrici su ortofoto per le tavole di sicurezza.

### Cited Findings
- [letto] Rampa blu→verde→rosso sulla superficie del gradone e cresta gialla (Vulcan). — [YouTube d3AKFIH9wlA](https://www.youtube.com/watch?v=d3AKFIH9wlA)
- [letto] Colorazione «Burden colours» del modello di faccia, con le alternative «Translucent / Contour lines / Wireframe» (Vulcan 10.1). — [YouTube XBIP1cTl1I8](https://www.youtube.com/watch?v=XBIP1cTl1I8)
- [letto] Frecce di collegamento rosse (linea maestra) e azzurre (fila), con tempo in ms su ogni collare (Deswik OPDB b). Frecce blu con
  «42ms»/«67ms» scritti sul collegamento (Deswik OPDB a). — [Deswik OPDB](https://deswik.com/products/opdb)
- [letto] Linea maestra nera e tubi d'urto rossi con frecce (K-MINE). — [K-MINE](http://k-mine.com/videos/k-mine-blast-block-design-wiring-up-and-blast-simulation/)
- [letto] Curve di livello per tempi, quote di superficie e platea, vibrazioni ed energia (BME BlastMap). — [BME](https://bme.co.za/usa-blastmap)
- [letto] Colore e tratteggio dei fori per vicinanza al fronte o per decks di caricamento, e avvisi a colori (Carlson). — [Coal Age](https://www.coalage.com/operating-ideas/new-software-releases-help-bring-crucial-elements-into-better-focus-for-mines/)
- [letto] Tavola di sgombero con due anelli verdi su ortofoto, raggi rossi per le sentinelle e cartiglio con vento e firme (Deswik OPDB). — [Deswik OPDB](https://deswik.com/products/opdb)
- [letto] Profilo delle cariche: blu = esplosivo, bianco tratteggiato = borraggio, pallino arancione = booster, con le scritte «Explosive»,
  «Stemming» e «Booster» direttamente sul disegno (Deswik UGDB). — [Deswik UGDB](https://www.deswik.com/products/ugdb)
- [letto] Legenda colori nel visore Whittle 2027. — [GEOVIA 2027](https://www.3ds.com/products/geovia/latest-release.md)
- [letto] Pattern «colour-coded» in 3D (Leica iRD3) e, nell'immagine, pallini di due colori per i fori fatti e quelli da fare. — [Leica iRD3](https://leica-geosystems.com/en-gb/products/machine-control-systems/leica-icon-ird3-driller)

### Inferences
- [dedotto] Il **blu per l'esplosivo** (Deswik, Carlson con i fori blu) e l'**arancio/giallo per l'innesco** sembrano le convenzioni più
  stabili per le cariche. Il rosso è usato sia per i limiti sia per le cariche (Carlson), quindi non è univoco.
- [dedotto] La rampa arcobaleno per la quota è il default «di fabbrica» delle suite CAD minerarie. È leggibile per le quote ma non per la
  percezione della roccia: chi la vede legge «mappa», non «parete».
- [dedotto] Gli overlay testuali per foro (ID, lunghezza, ms) sono la norma. Il problema della densità di etichette non è risolto in modo
  elegante in nessuno degli esempi visti.

### Gaps
- Non ho trovato palette dichiarate per le isocrone (quali colori per quali intervalli) in nessuna fonte primaria.
- Nessun dato su luce/ombre configurabili nelle viste di volata, oltre alla dichiarazione generica di Carlson («lighting»).

---

### Elenco immagini salvate (riferimento interno)

Cartella: `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/suite/`

| file | prodotto | fonte |
|---|---|---|
| deswik_ugdb_cad_model.jpg | Deswik UGDB, modello 3D dello stope | https://www.deswik.com/products/ugdb |
| deswik_ugdb_charge_plan.jpg | Deswik UGDB, piano di carica annotato | https://www.deswik.com/products/ugdb |
| deswik_opdb_screenshot_a.jpg | Deswik OPDB, pattern con ritardi | https://deswik.com/products/opdb |
| deswik_opdb_screenshot_b.jpg | Deswik OPDB, sequenza 3D con ms | https://deswik.com/products/opdb |
| deswik_opdb_blast_clearance.jpg | Deswik OPDB, tavola di sgombero | https://deswik.com/products/opdb |
| vulcan_enhanced_db_yt_d3AKFIH9wlA.jpg | Vulcan, gradone a rampa di quota | https://i.ytimg.com/vi/d3AKFIH9wlA/maxresdefault.jpg |
| vulcan_101_webinar_yt_XBIP1cTl1I8.jpg | Vulcan 10.1, colori per burden | https://i.ytimg.com/vi/XBIP1cTl1I8/maxresdefault.jpg |
| geovia_drill_blast_designer_yt_ylmjHv_TN8Y.jpg | GEOVIA D&B Designer | https://i.ytimg.com/vi/ylmjHv_TN8Y/maxresdefault.jpg |
| surpac_firing_sequence_yt_27OaZ1hdvyA.jpg | Surpac, sequenza d'innesco | https://i.ytimg.com/vi/27OaZ1hdvyA/hqdefault.jpg |
| surpac_patterns_yt_3QCNznxPID4.jpg | Surpac, pattern in pianta | https://i.ytimg.com/vi/3QCNznxPID4/hqdefault.jpg |
| surpac_production_pattern_yt_HKxbS-j0TgM.jpg | Surpac (copertina di terzi, inaffidabile) | https://i.ytimg.com/vi/HKxbS-j0TgM/hqdefault.jpg |
| micromine_surface_db_yt_6iPkOovVlz0.jpg | Micromine 2020.5, pattern per poligono | https://i.ytimg.com/vi/6iPkOovVlz0/maxresdefault.jpg |
| micromine_ring_design_yt_Mf0QQXIe62s.jpg | Micromine 2020, ring design 3D | https://i.ytimg.com/vi/Mf0QQXIe62s/maxresdefault.jpg |
| carlson_precision3d_coalage.png | Carlson Precision 3D (attribuzione incerta) | https://www.coalage.com/wp-content/uploads/2016/12/2016_11-NovDec_image004.png |
| carlson_blastops_yt_b7f5zjLF3KE.jpg | Carlson BlastOPS, pianta con ms | https://i.ytimg.com/vi/b7f5zjLF3KE/maxresdefault.jpg |
| leica_ird3_drill_pattern.jpg | Leica iRD3, schermo del pattern | https://leica-geosystems.com/-/media/images/leicageosystems/products/machine-control-system/800x428-slider/ird3_drill-pattern_slider_800x428.jpg |
