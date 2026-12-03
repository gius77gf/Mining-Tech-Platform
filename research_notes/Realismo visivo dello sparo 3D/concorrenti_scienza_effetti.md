# Come si mostra uno sparo: software di volata, visualizzazione scientifica ed effetti visivi (VFX) a confronto

Legenda delle marcature (obbligatoria su ogni fatto):
- **«letto»** = ho aperto la pagina o il PDF e letto il testo primario (per due PDF: testo estratto con `pdftotext` dal file scaricato da WebFetch).
- **«seconda mano»** = viene solo dal riassunto di un risultato di ricerca (WebSearch) o da una fonte che riporta altre fonti; il testo primario non l'ho letto.
- **«dedotto»** = è una mia inferenza, non c'è una fonte che lo dica.

Strumenti usati: WebSearch, WebFetch (mai `curl`). Limiti incontrati: il volantino PDF di Austin Powder Paradigm supera i 10 MB e WebFetch non lo apre; la pagina OneMine dell'articolo di Thierry Bernard (i-Blast) risponde 403; le pagine di GDC Vault mostrano solo l'abstract (il video è riservato ai membri); la pagina «Chaos Destruction overview» di Epic arriva vuota. Questo documento è **solo la metà sul mondo**: non contiene valutazioni del nostro codice.

---

## 1. Che cosa animano i software dei concorrenti (sequenza dei tempi, sparo foro per foro, cumulo previsto, volo dei blocchi, polvere?) e con quale stile (schematico o fotorealistico)?

### Takeaway
Nei software commerciali di progettazione della volata l'animazione è quasi sempre **schematica e centrata sul tempo**: contorni di isocrone, sparo foro per foro, anelli di propagazione, frecce di primo movimento, superfici colorate per «ritardo per metro di spalla». Il moto della roccia (cumulo, volo dei blocchi) compare solo nei moduli di **modellazione fisica** (Orica Next Gen SHOTPlus/OREPro 3D, Itasca Blo-Up/PFC, CSIRO Benchblaster, Dyno Nobel HSBM), e lì lo stile resta **scientifico** (particelle sferiche colorate per un attributo), non fotorealistico. In nessuna fonte trovata un fornitore mostra polvere, fumo o fiammate come parte del prodotto.

### Cited Findings

**Maptek BlastLogic (analisi dei tempi) — «letto»**
- La funzione «Timing Contour» serve a «visualise the timing between nearby holes» per riconoscere schemi e **dedurre la direzione del moto della roccia**; si sceglie la posizione di detonazione (collare, primo innesco, piede), l'intervallo dei contorni principali, e l'orizzonte per i collegamenti elettronici; i collegamenti pirotecnici mostrano «surface initiation timing curves». — [Maptek BlastLogic 2025, Timing](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) «letto»
- «Burden Relief Surface»: superficie colorata secondo una legenda che mostra il **ritardo di detonazione per metro di spalla** («Burden relief is the amount of detonation time delay per metre of burden»); la legenda è personalizzabile e accetta solo schemi di colore con dimensione «Inverse velocity»; si può interrogare un punto cliccando sulla superficie. — [stessa fonte](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) «letto»
- «First Movement Diagram»: **frecce** che indicano la direzione attesa di primo movimento della roccia, colore e dimensione regolabili, esportabile in PDF. — [stessa fonte](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) «letto»
- «Animate Tie-up»: riproduce la sequenza di detonazione; comandi di **velocità di riproduzione**, orizzonti visibili, play/pausa e **cursore fotogramma per fotogramma**; opzione «Show propagation rings», anelli che rappresentano l'onda d'urto che attraversa la volata, con **velocità di propagazione in m/s** impostabile, scelta di quando finisce l'animazione (tempo dopo l'ultima detonazione, dopo l'innesco, o distanza) e di quanto lontano viaggiano gli anelli prima di sparire. La pagina non dice i colori dell'animazione. — [stessa fonte](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) «letto»

**Maptek Vulcan — «seconda mano»**
- Lo strumento «Create Timing Animation» crea un'animazione che imita la sequenza di esplosione e la salva come file `.anim_seq`. — [Maptek Vulcan 2026](https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Create/DrillandBlast_TimingAnimation.htm) «seconda mano»

**Datamine DataBlast Pro — «seconda mano»**
- Le linee di contorno uniscono i fori che sparano allo stesso tempo; **frecce** possono mostrare la direzione della volata dai tempi più alti ai più bassi; per i detonatori elettronici si sceglie quale oggetto di tempo mostrare. — [DataBlast Pro 2.14, Initiation analysis](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm) «seconda mano»

**Orica SHOTPlus / Next Gen SHOTPlus / OREPro 3D — «seconda mano»**
- Il modulo di SHOTPlus 5 permette di generare il piano di sparo e poi **animare la sequenza di sparo**; l'utente guarda l'animazione e corregge ordine e schema prima di rilasciarlo. — [E&MJ, Software solutions for better blasting](https://www.e-mj.com/features/software-solutions-for-better-blasting/) «seconda mano»
- Ambiente di progettazione 3D con strumenti di rotazione per vedere i fori da qualsiasi angolo (fronte e piano di perforazione); i progetti si visualizzano in 3D per ottimizzare la sequenza d'innesco in base a posizione, orientamento e vicinanza dei fori. — [Orica, SHOTPlus](https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus) «seconda mano»
- Next Gen SHOTPlus (2024) usa un motore fisico proprietario, «Helfire Damage Model», e «Advanced Vibration Management» per modellare **movimento della volata, danno e vibrazioni**. — [Orica, SHOTPlus](https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus) «seconda mano»
- OREPro 3D modella il movimento della volata usando come ingressi progetto della volata, modello a blocchi in posto e rilievi del cumulo dopo lo sparo. — [Orica OREPro 3D](https://www.orica.com/Products-Services/Digital-Solutions/orepro-3d); [Engineering News 2021](https://www.engineeringnews.co.za/article/orica-expands-digital-capability-with-3d-blast-movement-technology-2021-10-29) «seconda mano»

**Blast Movement Technologies (BMM) / Hexagon — «seconda mano»**
- Il sistema BMM usa rilevatori (con GPS di precisione) che, dopo lo sparo, vengono localizzati sul cumulo; il software BMM Explorer calcola profondità e movimento 3D, e da lì **nuove linee di scavo** per gli escavatori e le aree di perdita/diluizione del minerale; un articolo del 2019 dice che il software offre «full 3D visualisation of the moved polygon». — [Issuu, BMT ottobre 2019](https://issuu.com/endeavour1/docs/_blast_movement_technologies) «seconda mano»
- Hexagon HxGN MineMeasure calcola la posizione 3D dei poligoni di minerale dopo la volata e produce nuove linee di scavo; Hexagon ha poi rilasciato «Blast Movement Intelligence», basato su IA. — [Hexagon BMM](https://hexagon.com/products/hexagon-blast-movement-monitoring); [Hexagon, comunicato 2024](https://hexagon.com/about/news-media/press-releases/2024/global-release-of-hexagons-ai-powered-blast-movement-intelligence) «seconda mano»

**Itasca Blo-Up e PFC3D**
- Blo-Up accoppia tre modelli: continuo (detonazione e frantumazione nel campo vicino), elementi discreti fragili (onda, fratturazione, moto della spalla) e gas (accelerazione della spalla, flusso nelle fratture, sfogo in atmosfera), perché «no single numerical technique was found to adequately describe all the physical phenomena». La pagina **non dice nulla** su come si visualizzano i risultati. — [Itasca, Blo-Up](https://www.itascacg.com/staging/cn/software/blo-up) «letto»
- Blo-Up non è in vendita: Itasca lo usa in consulenza; tra le uscite elencate: profilo finale del cumulo, velocità dei frammenti, pressione del gas nel foro, granulometrie. — [risultato di ricerca su pagine Itasca](https://www.itascacg.com/staging/cn/software/blo-up) «seconda mano»
- L'esempio PFC3D «Rock Blasting Throw» presenta sei figure, ognuna un modo diverso di **colorare le stesse sfere**: (1) configurazione iniziale con pareti che rappresentano gradoni e materiale già abbattuto; (2) «Particles colored by the assigned time that movement starts»; (3) «colored by initial vertical position»; (4) «colored by velocity magnitude after 300 ms»; (5) «Cross section of the blast muckpile at y=0 showing the particles colored by the distance traveled»; (6) vista del cumulo a fine calcolo (circa 4,5 s). Nell'esempio la velocità orizzontale impressa alla spalla è **prescritta** a 4 m/s. — [Itasca PFC docs, BlastingThrow](https://docs.itascacg.com/itasca950/pfc/pfcmodule/test3d/example_applications/BlastingThrow/BlastingThrow.html) «letto» (la velocità di 4 m/s: «seconda mano», dal riassunto di ricerca della stessa pagina)
- Progetto Itasca (Fu, Furtney, Valencia, ARMA 23-831): FLAC3D/PFC3D + apprendimento automatico per il getto (cast blasting); la forma del cumulo simulato concorda con quella osservata di solito in campo. — [Itasca, featured project](https://www.itascacg.com/consulting/projects/blast-movement-simulation-using-modeling-and-machine-learning) «seconda mano»

**CSIRO Benchblaster (Cummins, Cleary et al., MODSIM 2023) — «letto»**
- Requisito dichiarato: poter **accendere/spegnere** gli elementi chiave (superficie pre-sparo, fori, particelle DEM), **regolarne la trasparenza** e **colorarli per attributo**: altezza per la superficie, **tempo di detonazione** per i fori, proprietà del materiale per le particelle, «to easily check the initial conditions of the numerical model before running the blast simulation». — [Cummins et al., MODSIM 2023](https://mssanz.org.au/modsim2023/files/cummins.pdf) «letto»
- I fori sono glifi cilindrici colorabili per tempo di detonazione o durata; la superficie è una mesh a triangoli colorata per quota; «Animations of the DEM particles being ejected from the blast zones are provided with the user able to colour particles by attributes such as speed, force or material» (Fig. 8, «simulation mid-blast»). — [stessa fonte](https://mssanz.org.au/modsim2023/files/cummins.pdf) «letto»
- Il testo usa una foto reale (Fig. 2) per spiegare che la roccia rotta avanza **con il massimo spostamento a metà altezza della volata** e che nel cumulo finale rocce grigie e arancio adiacenti risultano **mescolate**. — [stessa fonte](https://mssanz.org.au/modsim2023/files/cummins.pdf) «letto»
- Una scheda «Postprocessing» con diagnostica è dichiarata come futura, non ancora presente. — [stessa fonte](https://mssanz.org.au/modsim2023/files/cummins.pdf) «letto»

**Dyno Nobel, Austin Powder, O-Pitblast, i-Blast**
- Dyno Nobel: piattaforma «Nobel Fire» (progettazione e modellazione integrata); strumento storico «ViewShot 3D» per progettare i tempi e inviarli ai detonatori elettronici; un caso studio del 2016 usa l'«HSBM 3D Blast Model» per verificare che lo schema proposto non lasciasse uscire proiezioni dall'area. — [Dyno Nobel, Blast Modeling (PDF)](https://www.dynonobel.com:443/apac/~/media/Files/Dyno/ResourceHub/Case%20Studies%20and%20Abstracts/Blast%20Modeling.pdf); [Nobel Fire brochure](https://dynonobel.com.au/siteassets/brochures/nobel-fire-brochure-spreads_new-logo_a4_web.pdf) «seconda mano»
- O-Pitblast: software portoghese per pianificazione, controllo e ottimizzazione di perforazione e volata, con previsione di vibrazioni e frammentazione; nessuna fonte trovata conferma un'animazione 3D del cumulo. — [Underground Mining Engineering 34 (2019)](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/132/122); [mining-technology.com](https://www.mining-technology.com/products/blasting-software/) «seconda mano»
- i-Blast è attribuito a Thierry Bernard Technologie (non a O-Pitblast); esiste un articolo ISEE (circa 2020) di Thierry Bernard intitolato «New Model for Realistic 3D Blast Simulation», ma la pagina è bloccata (403). — [OneMine](https://onemine.org/documents/new-model-for-realistic-3d-blast-simulation) «seconda mano»

### Inferences
- «dedotto» Il vocabolario visivo dominante del settore è **il tempo reso spazio**: isocrone, anelli che si allargano, frecce, colore per ritardo/metro. Chi usa questi software è abituato a leggere uno sparo come **mappa dei tempi**, non come film.
- «dedotto» Dove c'è fisica, la convenzione condivisa da Itasca e CSIRO è **la stessa scena colorata in modi diversi** (tempo d'inizio moto, quota iniziale, velocità, distanza percorsa, materiale): il colore è la variabile, la forma della particella resta semplice. Nessuno dei due nasconde che sono sfere.
- «dedotto» Il colore per **quota iniziale** (PFC Fig. 3) e la foto CSIRO con rocce grigie e arancio mescolate indicano la stessa domanda del mestiere: *dove è finito lo strato X* — cioè diluizione e linee di scavo, la stessa domanda a cui rispondono BMT/Hexagon.
- «dedotto» Il fatto che Maptek offra un cursore fotogramma per fotogramma e una velocità di riproduzione regolabile indica che l'utente vuole **fermare** l'animazione, non solo guardarla.

### Gaps
- Non ho trovato schermate o descrizioni dirette dell'**aspetto** (colori, stile) delle animazioni di SHOTPlus, Next Gen SHOTPlus, OREPro 3D, BlastIQ, Paradigm, O-Pitblast, i-Blast: solo descrizioni di funzioni. Il volantino Paradigm (Austin Powder) non si è potuto aprire (oltre 10 MB); l'articolo i-Blast è bloccato (403).
- Nessuna fonte trovata su animazioni di **polvere** o **fumo** in un software di volata commerciale; non ho prove né del sì né del no.
- Non ho trovato la descrizione dei video YouTube dei fornitori (non cercati in modo mirato per limite di tempo).

---

## 2. Convenzioni della visualizzazione scientifica delle simulazioni DEM/SPH di volata: colore per velocità/tempo, resa delle particelle, sequenze nel tempo, confronto con filmati reali; che cosa apprezzano i revisori

### Takeaway
Le convenzioni ricorrenti sono: **colorare per attributo** (velocità, tempo di innesco, distanza percorsa, quota iniziale, materiale), **istantanee a tempi dichiarati** (es. «dopo 300 ms», fine calcolo a ~4,5 s), **sezioni** verticali del cumulo, e — come validazione — il confronto delle **velocità del fronte** con riprese ad alta velocità e del cumulo con il rilievo. La credibilità scientifica nasce dalla misura confrontata, non dalla resa.

### Cited Findings
- Itasca PFC3D: ogni figura dichiara **l'attributo del colore e l'istante** («velocity magnitude after 300 ms»); il cumulo si mostra anche in **sezione a y=0** colorata per distanza percorsa. Nota: la didascalia dice 300 ms mentre il testo descrive l'istantanea in termini di «gruppi di fori» avviati — la pagina non è del tutto coerente. — [Itasca PFC, BlastingThrow](https://docs.itascacg.com/itasca950/pfc/pfcmodule/test3d/example_applications/BlastingThrow/BlastingThrow.html) «letto»
- CSIRO Benchblaster: la visualizzazione serve **anche a controllare le condizioni iniziali** prima del calcolo (fori colorati per tempo, superficie per quota); trasparenza e accensione/spegnimento dei livelli sono requisiti espliciti. — [Cummins et al., MODSIM 2023](https://mssanz.org.au/modsim2023/files/cummins.pdf) «letto»
- Preece (Sandia), codice DMC: in una volata alla miniera Lee Ranch il moto del fronte fu ripreso con una cinepresa Locam a **350 fotogrammi al secondo**, e le velocità misurate del fronte sono messe a confronto con quelle calcolate dal modello; il testo dice che i parametri si ricavano dallo studio del «high speed film and the surveyed muck pile». — [OSTI 10162263](https://www.osti.gov/servlets/purl/10162263) «seconda mano»
- Su una volata di getto in scala reale, la percentuale di getto e le velocità del fronte previste da DMC e SABREX «compare well» con le misure. — [Sandia, Computer cast blast modelling (1994)](https://www.sandia.gov/research/publications/details/computer-cast-blast-modelling-1994-07-01/) «seconda mano»
- Il progetto Itasca dichiara la validazione per **forma del cumulo** contro quella osservata in campo. — [Itasca, featured project](https://www.itascacg.com/consulting/projects/blast-movement-simulation-using-modeling-and-machine-learning) «seconda mano»

### Inferences
- «dedotto» Per un revisore tecnico, un'immagine è credibile quando porta **la sua didascalia di misura**: quale attributo è il colore, che istante è, che scala ha la legenda. Una scena senza legenda né tempo non si può verificare.
- «dedotto» Le due grandezze che la letteratura confronta con la realtà sono **velocità del fronte nel tempo** (da video ad alta velocità) e **profilo finale del cumulo** (da rilievo): sono le due cose che conviene rendere leggibili e confrontabili in una vista.
- «dedotto» Il confronto affiancato «simulazione | filmato reale» compare come metodo di validazione (velocità del fronte), ma non ho trovato una fonte che lo descriva come **presentazione visiva** sincronizzata fotogramma per fotogramma.

### Gaps
- Non ho trovato fonti su visualizzazione SPH di volate specificamente, né su mappe colore preferite (es. viridis contro arcobaleno) nella letteratura sulle volate.
- Non ho trovato recensioni o linee guida di revisori su «che cosa rende credibile una figura DEM di volata»; le conclusioni sopra sono dedotte dalle pratiche osservate.
- Non ho letto direttamente articoli Fragblast/ISEE con figure (non raggiunti nel tempo disponibile).

---

## 3. Principi VFX per una distruzione credibile: moto secondario, distribuzione delle dimensioni dei frammenti, tempi, polvere e fumo a strati, indizi di scala, scuotimento della camera; errori tipici che fanno sembrare finta un'esplosione

### Takeaway
Nella pratica dei film e dei giochi la credibilità viene da: **frammenti di dimensioni varie e bordi irregolari** (mai tasselli uguali e piani), **gerarchia** (pochi pezzi grandi che si staccano tardi, molti piccoli come particelle), **strati secondari** (polvere, detriti fini) aggiunti dopo la simulazione rigida, **interazione con il suolo e la luce**, e soprattutto **tempi coerenti con la scala**: le cose grandi si muovono «lente» a schermo, e la regola dei modellini è fps = 24 × √(scala). Gli artisti però **barano sulla fisica** (gravità ridotta, smorzamento) per far *sembrare* grande una cosa — un trucco che in uno strumento ingegneristico non è lecito.

### Cited Findings

**Dimensioni e forma dei frammenti**
- Disney, «Frozen 2» (SIGGRAPH 2020): la diga costruita da **17.841 blocchi singoli**; «special care was taken to vary the size, shape, and placement of the individual stones while avoiding any repeating patterns»; dettagli e imperfezioni scolpiti su tutte le superfici; **fratturazione aggiuntiva e geometria più fine solo nella zona vista da vicino** con camera statica «to showcase the interior stone structure». — [Tollec et al., Deconstructing Destruction](https://media.disneyanimation.com/technology/publications/2020/siggraphDestruction_2020_talk.pdf) «letto»
- Disney: la pre-fratturazione è stata fatta **una volta sola** e condivisa fra tutte le inquadrature, per coerenza dell'intera sequenza. — [stessa fonte](https://media.disneyanimation.com/technology/publications/2020/siggraphDestruction_2020_talk.pdf) «letto»
- Houdini Voronoi Fracture: per impostazione predefinita le facce interne sono **piani lisci**; l'opzione «Add Interior Detail» aggiunge rumore per romperli; nei forum si consiglia anche di pre-tagliare con piani rumorosi e di spargere i punti in un volume deformato da rumore, perché i punti presi semplicemente da un volume sono «very uniform»; si suggerisce di rifratturare alcuni pezzi per un secondo livello di dettaglio. — [SideFX docs, Voronoi fracture](https://sidefx.com/docs/houdini/dyno/voronoifracture.html); [SideFX forum, Detailed cracks with Voronoi](https://www.sidefx.com/forum/post/119615) «seconda mano»
- Cinema 4D (Maxon): frammenti troppo lisci risultano irrealistici; si offre rumore interno sui punti del Voronoi. — [Maxon C4D docs](https://help.maxon.net/c4d/en-us/Content/html/OMOGRAPH_FRACTUREVORONOI-ID_FRACTURE_DETAILING_TAB.html.md) «seconda mano»
- Unreal Chaos: ogni applicazione di frattura crea un **nuovo livello** nella gerarchia (si può usare uno strumento diverso per livello); il metodo «Cluster» raggruppa i siti Voronoi in isole vicine e dà uno schema **più vario** del metodo uniforme; il metodo «Radial» distribuisce i siti da un centro verso l'esterno. — [Epic, Fracturing Geometry Collections](https://dev.epicgames.com/documentation/en-us/unreal-engine/fracturing-geometry-collections-user-guide) «seconda mano»
- MPC impone un **limite di dimensione minima** dei pezzi «to avoid things becoming pulverized if the director does not want that». — [fxguide, The Art of Destruction](https://www.fxguide.com/?p=27433) «letto»

**Gerarchia, moto secondario, polvere**
- I detriti fini si fanno con **particelle** che portano geometria istanziata: «handle tens of thousands or even millions of particles» (Hoyle, Double Negative). — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- Polvere e fluidi girano **dopo** la simulazione rigida, in un verso solo («particles were added after the simulation»); Preston (Framestore): «you end up covering everything in smoke anyway». — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- ILM, «Transformers 3»: un passaggio a corpo morbido a bassa risoluzione dà «an overall bend and wobble at a gross scale level» all'edificio, mentre la simulazione rigida dettagliata gestisce muri e vetri. — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- Oggetti fragili restano **un corpo unico finché lo sforzo non li rompe** («sim the whole object as one body until something happens»). — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- Disney: la distruzione è stata **coreografata in anticipo** con il layout per decidere tempi e inquadrature; la simulazione rigida approvata dal regista guidava camera e animazione. — [Tollec et al.](https://media.disneyanimation.com/technology/publications/2020/siggraphDestruction_2020_talk.pdf) «letto»
- La polvere può nascondere l'oggetto che crolla, e si regola la simulazione perché resti in vista (esempio dell'edificio che crolla). — [Creative Bloq](https://www.creativebloq.com/3d/discover-secrets-behind-ultra-realistic-cg-71412191) «seconda mano»

**Tempi e scala**
- Double Negative («Harry Potter e i Doni della Morte – Parte 2», il ponte): **gravità ridotta dopo una soglia** per far leggere i detriti come più grandi e più lenti, e **smorzamento della velocità** per evitare che le prime esplosioni sembrino «di carta». — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- Hoyle (Double Negative): «a lot of the time we have to tweak it to adjust weights» — la fisica pura non dà da sola l'aspetto voluto. — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- Regola dei modellini: fps = 24 × √(D/d), con D/d rapporto di scala (es. scala 1/48 → circa 166 fps; 1:4 → 48 fps); per le esplosioni «the smaller the scale, the higher the frame rate»; la miccia detonante (prima cord) è molto rapida e chiede fps più alti di un evento simile fatto con mortai interrati; per grandi esplosioni di terra si suggeriscono almeno 96-120 fps; tutti raccomandano di **provare**. È una regola pratica, non una legge. — [CML, Miniature formula](https://cinematography.net/edited-pages/MiniatureFormula.htm); [CML, Earth Explosion fps](https://cinematography.net/edited-pages/Earth_Explosion_-_fps.htm) «seconda mano»
- Fumo, vapore o nebbia possono essere ripresi piccoli e ingranditi, spesso **a velocità aumentata** (overcrank) per dare il giusto senso di scala. — [risultato di ricerca su RedShark News](https://www.redsharknews.com/post-vfx/item/1226-the-history-of-vfx-part-vi-models-make-up-things-that-go-bang?hs_amp=true) «seconda mano»

**Camera, luce, dettaglio**
- Framestore: accuratezza della simulazione **proporzionale alla distanza dalla camera** — geometria quasi piena vicino alla camera, involucri convessi lontano; la tecnica di frattura si sceglie in base a quanto si vede (un oggetto parzialmente nascosto da polvere o particelle non ha bisogno degli interni dettagliati). — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- Kyme (Double Negative): «you can hide a lot with motion blur and other objects, particles etc.». — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- La distruzione sta in mano agli artisti VFX a valle dei moduli dell'ambiente (Remedy, «Control»): gli artisti d'ambiente forniscono moduli e oggetti, il reparto VFX costruisce i rig e le animazioni di distruzione. — [GDC Vault, Destructible Environments in Control](https://gdcvault.com/play/1030643/Destructible-Environments-in-Control-Lessons); [80.lv](https://80.lv/articles/gdc-talk-destructible-environments-in-control) «seconda mano»
- GDC 2019, Fred Hooper (NVIDIA), «Visual Effects Bootcamp: Sorting Through the Rubble»: copre tipi di distruzione, dinamiche, stati, parametri degli effetti e buone pratiche; la pagina **non elenca principi specifici** (il video è per membri). — [GDC Vault](https://gdcvault.com/play/1026329/Visual-Effects-Bootcamp-Sorting-Through) «letto»
- «The Dao of VFX» (GDC): sostiene che conta catturare il **modo di muoversi** del fenomeno più del dettaglio di superficie. — [GDC Vault](https://gdcvault.com/play/1026279/The-Dao-of-VFX) «seconda mano»

**Errori tipici (opinioni di praticanti, non ricerca controllata)**
- Scala incoerente: un fuoco con fumo denso «legge» come un'esplosione enorme, ma l'impronta complessiva sembra piccola. — [Realtime VFX forum](https://realtimevfx.com/t/looking-for-feedback-on-explosion-vfx/29528) «seconda mano»
- Manca l'**interazione col suolo**: servono polvere e detriti che mostrino il terreno colpito (anello di polvere, sbuffi bassi marroni sollevati dall'onda). — [Realtime VFX forum](https://realtimevfx.com/t/looking-for-feedback-on-explosion-vfx/29528); [Roblox devforum](https://devforum.roblox.com/t/need-advice-for-explosion-crater-and-how-to-make-it-more-realistic/2491029) «seconda mano»
- L'esplosione che non perturba l'ambiente sembra «incollata» sulla scena; un'esplosione che non illumina gli elementi vicini sembra posticcia. — [vitrina.ai](https://vitrina.ai/blog/realistic-fire-explosion-vfx-simulation-techniques/) «seconda mano» (fonte commerciale, valore basso)
- Senza scuotimento della camera l'impatto sembra debole. — [Realtime VFX forum](https://realtimevfx.com/t/looking-for-feedback-on-explosion-vfx/29528) «seconda mano»
- Facce di frattura piatte e punti di Voronoi uniformi danno pezzi «tagliati con precisione». — [SideFX docs](https://sidefx.com/docs/houdini/dyno/voronoifracture.html); [Lincoln coursework](https://med3018m181914565893level3digital.coursework.lincoln.ac.uk/?p=118) «seconda mano»

### Inferences
- «dedotto» I quattro segni che fanno sembrare finto uno sparo, messi insieme dalle fonti: (1) frammenti **tutti uguali** e con facce piane; (2) **tempi sbagliati per la scala** (una massa di dieci metri che si muove «veloce come un sasso»); (3) **assenza di strati secondari** (niente detrito fine, niente polvere al suolo); (4) **scena che non reagisce** (né suolo, né luce, né camera).
- «dedotto» La regola √(scala) è la stessa fisica della similitudine di Froude: per un fenomeno governato dalla gravità i tempi scalano con la radice delle lunghezze. Ne segue che uno sparo vero, visto alla velocità reale, ha già i «tempi giusti» per la sua scala: il difetto «sembra un modellino» nasce quando si accelera o si rallenta senza dichiararlo, o quando la gravità di simulazione non è quella vera.
- «dedotto» Il trucco di Double Negative (gravità ridotta per sembrare più grande) è **l'esatto opposto** di ciò che un software ingegneristico deve fare: lì il moto è un risultato, non una scelta estetica.
- «dedotto» La polvere nei film è anche uno **strumento per nascondere** l'imprecisione della simulazione rigida («covering everything in smoke»). Per uno strumento di verifica è un argomento per renderla **disattivabile**.

### Gaps
- Non ho trovato fonti primarie su Frostbite/Battlefield («Levolution») né su Red Faction Guerrilla (Geo-Mod 2.0) che descrivano principi visivi di detriti e polvere; solo voci enciclopediche e un articolo audio.
- Non ho trovato una fonte autorevole con una **legge numerica** della distribuzione delle dimensioni dei frammenti usata nei VFX («pochi grandi, molti piccoli»): le fonti VFX lo trattano solo qualitativamente (varietà, gerarchia, dimensione minima). Il principio è noto in geomeccanica (Rosin-Rammler), ma non l'ho trovato citato da fonti VFX.
- Atmosfera e prospettiva aerea come indizio di scala, scelta dell'obiettivo (focale) e altezza della camera: non ho trovato fonti specifiche nel tempo disponibile.
- La pagina di Epic sulla panoramica Chaos Destruction è arrivata vuota; i dettagli Chaos sono solo da riassunti di ricerca.

---

## 4. Che cosa è appropriato in uno strumento ingegneristico: compromesso fra realismo e leggibilità (polvere nascondibile, rallentatore, colore per ritardo)

### Takeaway
Le fonti del settore e della scienza convergono su una forma: **la scena fisica resta fedele alla misura, e la leggibilità si ottiene con strati attivabili e colori per attributo**, non con la resa fotografica. I comandi di riproduzione (velocità, fotogramma per fotogramma), il colore per tempo/velocità/distanza/quota iniziale, la trasparenza, le sezioni e gli anelli di propagazione sono già pratica dei concorrenti; la polvere e i trucchi del cinema non compaiono in nessuno strumento trovato.

### Cited Findings
- Maptek: velocità di riproduzione regolabile, cursore fotogramma per fotogramma, anelli di propagazione con velocità in m/s dichiarata, orizzonti visibili selezionabili, contorni che si possono nascondere o mostrare sopra il collegamento. — [Maptek BlastLogic 2025](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) «letto»
- CSIRO Benchblaster: accensione/spegnimento dei livelli, trasparenza, colore per attributo (altezza, tempo di detonazione, materiale; nell'animazione velocità, forza, materiale). — [Cummins et al., MODSIM 2023](https://mssanz.org.au/modsim2023/files/cummins.pdf) «letto»
- Itasca PFC: la stessa scena mostrata con colori diversi (tempo d'inizio del moto, quota iniziale, velocità a un istante, distanza percorsa in sezione). — [Itasca PFC, BlastingThrow](https://docs.itascacg.com/itasca950/pfc/pfcmodule/test3d/example_applications/BlastingThrow/BlastingThrow.html) «letto»
- VFX: la polvere copre l'imprecisione della simulazione; la gravità e lo smorzamento si ritoccano per l'aspetto. — [fxguide](https://www.fxguide.com/?p=27433) «letto»
- VFX: frammenti vari, facce interne non piane, gerarchia di livelli e una dimensione minima controllata. — [Tollec et al.](https://media.disneyanimation.com/technology/publications/2020/siggraphDestruction_2020_talk.pdf) «letto»; [fxguide](https://www.fxguide.com/?p=27433) «letto»; [Epic, Fracturing](https://dev.epicgames.com/documentation/en-us/unreal-engine/fracturing-geometry-collections-user-guide) «seconda mano»

### Inferences
Principi che **si trasferiscono** a uno strumento ingegneristico (tutti «dedotto»):
1. **Variabilità di forma e dimensione dei frammenti** (no tasselli uguali, facce irregolari): migliora la credibilità senza falsare la fisica, se la distribuzione delle dimensioni viene dal modello di frammentazione e non dal gusto.
2. **Gerarchia di livelli** (pochi blocchi grandi simulati + molti fini come particelle): è sia la soluzione VFX al costo di calcolo sia una rappresentazione onesta di «grossi» e «fini».
3. **Tempi veri, e qualunque cambio di velocità dichiarato a schermo** (es. «×0,25»): la regola √(scala) mostra che l'occhio giudica la scala dal tempo; uno strumento non deve mai alterare la gravità per l'effetto, ma può offrire rallentatore **etichettato**.
4. **Indizi di scala**: interazione col suolo, il gradone e la sua altezza visibili, un oggetto di dimensione nota; senza riferimenti la massa non si legge (dalle critiche VFX su «impronta piccola»).
5. **Strati attivabili**: polvere/fumo come livello separato e spegnibile, perché nel cinema servono anche a nascondere; in un'analisi devono poter sparire.
6. **Colore per attributo con legenda e istante dichiarati** (ritardo, velocità, distanza percorsa, quota/strato d'origine): è la convenzione di Maptek, CSIRO e Itasca, e permette di verificare.
7. **Controllo della riproduzione**: velocità, pausa, fotogramma per fotogramma, anelli di propagazione.
8. **Sezione verticale del cumulo** e vista finale: le due grandezze che la letteratura confronta con la realtà sono velocità del fronte e profilo del cumulo.

Principi che **non** si trasferiscono (tutti «dedotto»): gravità ridotta o smorzamento per l'effetto; polvere usata per coprire; dettaglio concentrato solo dove guarda la camera *se* cambia il risultato fisico (accettabile solo come livello di dettaglio grafico); scuotimento della camera (aggiunge spettacolo, toglie leggibilità — al più come opzione); illuminazione di fiammate che in una volata in cava normalmente non sono il fenomeno da mostrare.

### Gaps
- Non ho trovato studi di usabilità o linee guida pubblicate sul compromesso realismo/leggibilità in software di volata: le conclusioni sono dedotte dalle funzioni offerte e dalle pratiche VFX.
- Non ho trovato se qualche fornitore offra modalità «fotorealistica» con polvere per formazione o comunicazione al pubblico (possibile ma non documentato nelle fonti raggiunte).
