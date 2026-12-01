# Come il software professionale mostra particelle in moto, traiettorie, campi scalari e superfici di scavo

*Ricerca del 01/12/2026 — solo la metà sul mondo. Non è stato aperto né giudicato codice di Genesi.*
*Legenda delle marcature: **[letto]** = pagina primaria aperta con WebFetch e letta; **[seconda mano]** = riportato dal riassunto di un risultato di WebSearch, pagina non aperta (o aperta e rifiutata con 403); **[dedotto]** = deduzione mia, senza fonte.*
*Pagine rifiutate dal sito (403/redirect, non dal contenitore): help.dronedeploy.com, help.propelleraero.com, PDF Ansys Innovation Space (Rocky Lesson 2). Riferimenti visivi: **nessuno scatto salvato** — WebFetch restituisce testo e `curl` è vietato dal mandato; la cartella `scratchpad/riferimenti-visivi/particelle/` è stata creata ed è vuota.*

## 1. DEM e geomeccanica (EDEM, Rocky, PFC/3DEC, LS-DYNA, ParaView): resa delle particelle, colore per scalare, scie, vettori, trasparenza, sezioni, tempo

### Takeaway
Il vocabolario visivo è lo stesso in tutti gli strumenti DEM: la particella si disegna con la sua forma vera (o sfera), oppure si **sostituisce** con un glifo (freccia o cono) il cui verso e lunghezza codificano un vettore (velocità, forza); il colore è una scala continua min/mid/max con legenda e valori min/max fissabili o "auto"; le scie sono una storia di N passi che **sfuma**; l'opacità è un parametro 0–1, e Itasca la blocca di proposito sopra il 70 % per non falsare la profondità. Il riferimento più vicino a una volata è l'esempio PFC «Rock Blasting Throw», che mostra la stessa volata colorata in quattro modi diversi (tempo d'innesco, quota iniziale, velocità a 300 ms, distanza percorsa in sezione).

### Cited Findings
**Altair EDEM — Analyst, sezione «Particles»** [letto] — [Altair EDEM help, Display the Particles Sub-section](https://help.altair.com/EDEM/topics/edem_analyst/displaying_the_particles_subsection_t.htm)
- Rappresentazioni disponibili: *Default* («particles are displayed the way they are defined in EDEM Creator», cioè forma vera/multisfera), *Cone*, *Vector*, *Stream*, *Template*.
- *Vector*: la particella diventa una freccia, **direzione e lunghezza** legate ciascuna a un attributo scelto (velocità, forza totale, coppia, velocità angolare…). *Cone*: in più la **larghezza della base** è legata a un terzo attributo (es. massa, volume) — cioè un glifo che codifica tre grandezze.
- *Stream* (scia): «Number of Steps» = la scia copre gli ultimi n passi incluso il corrente; «Stream All Steps» = tutta la storia; «Stream Fade» = «Fades the color intensity of the streams» (la coda sbiadisce).
- Colore: *Uniform* (un solo colore) oppure *Attribute*; scelta della componente (modulo o X/Y/Z); *Levels* (numero di gradini della scala); tre colori espliciti **Max / Mid / Min Color**; *Min/Max Value* con casella «Auto Update» (si adatta al passo corrente) o fissi; *Log Scale* (solo massa e volume); *Smooth Colors*; **Hide Out of Bounds** (nasconde le particelle fuori dall'intervallo).
- Legenda: mostra/posizione, larghezza, altezza, **intervalli**, allineamento, **decimali**, titolo, colore del testo.
- Opacità: «from 0 (fully transparent) to 1 (opaque)».
- Un tutorial EDEM imposta i tre livelli Min/Mid/Max a **blu / verde / rosso** e usa un'opacità di **0,25** con colore per velocità [seconda mano] — [EDEM tutorial](https://help.altair.com/edem/topics/tutorials/tutorial_3_Part2/edem_analyst_analyze_your_results_t.htm).
- Se l'attributo scelto non ha valori, le particelle ritornano sfere standard [seconda mano] — [EDEM Tree-Display](https://help.altair.com/2023/EDEM/Analyst/AnalystTree-Display.htm).

**Itasca PFC / 3DEC — plot item «Ball»** [letto] — [Itasca docs, Ball plot item](https://docs.itascasoftware.com/minedw930/manual/interface/plotting/views/plotitems/items/ball.html)
- Forma: *Ball* (dischi in 2D, sfere in 3D), *Arrow*, *Minimum/Tolerance/Cell Extent*. *Arrow* si può usare **solo** con una grandezza vettoriale in «Color By» (es. velocità traslazionale) — la freccia e il suo colore nascono dalla stessa grandezza.
- «Color Opt»: colorazione **scaled** (a contorno continuo) oppure **named** (per nome di gruppo — es. gruppo/litologia, a colori discreti).
- Orientazione: con il tracciamento dell'orientazione attivo si può disegnare **una striscia sulla sfera** che mostra la rotazione corrente (colore, spessore, normale regolabili).
- Trasparenza: non disponibile in 2D; quando la si accende parte da **70** ed è bloccata nell'intervallo **70–100**; sbloccandola si va 0–100, ma la pagina avverte che sotto 70 l'effetto «può sembrare stranamente trasparente e creare indizi di profondità fuorvianti».
- Legenda: titolo con alias, carattere/stile/colore; voci *Count*, *Named*, *Scaled*.
- «Color by the accumulated displacement» è un'opzione standard della sfera [seconda mano dal riassunto della ricerca, coerente con la pagina letta].
- Esiste un plot item separato «Particle Trace» per le traiettorie [seconda mano] — [Itasca, Plot Items in PFC](https://docs.itascasoftware.com/itasca970/minedw/docproject/manual/interface/plotting/views/plotitems/plotitemsinpfc.html).

**Itasca PFC — esempio «Rock Blasting Throw» (volata in banco)** [letto] — [Itasca PFC 9.5, Rock Blasting Throw](https://docs.itascacg.com/itasca950/pfc/pfcmodule/test3d/example_applications/BlastingThrow/BlastingThrow.html)
- Sei figure, didascalie letterali:
  1. «Starting configuration of particles and walls representing benches and previously blasted materials» — gradone + parete inclinata a 30° circa 3,5 m davanti al piede che rappresenta il marino della volata precedente;
  2. «Particles colored by the assigned time that movement starts» — **colore = tempo d'innesco** (colonne larghe ~2 m, quattro gruppi per colonna, passo 0,05 s);
  3. «Particles colored by initial vertical position» — **colore = quota iniziale**, cioè le "strisce" della stratigrafia che poi si vedono rimescolate nel cumulo;
  4. «Particles colored by velocity magnitude after 300 ms» — colore = modulo della velocità, con **istante dichiarato nella didascalia**;
  5. «Cross section of the blast muckpile at y=0 showing the particles colored by the distance traveled» — **sezione** del cumulo, colore = distanza percorsa;
  6. «View of the muckpile at the end of the model run» — cumulo a riposo dopo 4,5 s.
- Parametri della scena: gradone 6 m alto, 6 m profondo, 40 m largo; particelle **sferiche** di raggio ~0,08–0,2 m; velocità imposta 4 m/s orizzontale (+1 m/s verticale nello script), primo foro in +X, poi 45° verso +X/+Y.
- La pagina **non** dà la scala di colore né i valori di legenda delle figure.

**Ansys Rocky** [seconda mano] — [Ansys Rocky, Use Properties and Curves](https://ansyshelp.ansys.com/public/views/secured/corp/v251/en/dem_ug/use-properties-and-curves.html); [Rocky tutorial index](https://ansyshelp.ansys.com/public/Views/Secured/corp/v261/en/dem_tut/dem_tut.html)
- Tre modi di colorare: barra «Coloring» (tutte le particelle per una proprietà), scheda «Coloring» del Data Editor (solo l'oggetto selezionato; «Faces» per i contorni, «Nodes» per le particelle), o **trascinare una proprietà** sulla finestra 3D.
- Traiettorie: «User Process» chiamato **Particles Trajectory**, che crea le «path lines» per un intervallo di tempo; «Timeset Filter» per mostrare solo un intervallo.
- Animazione per **fotogrammi chiave** di una vista 3D, con interpolazione fra gli output salvati e FPS regolabile.

**ParaView (usato con LIGGGHTS/YADE)**
- Default storico «Cool to Warm» (Moreland: divergente, **blu = basso, rosso = alto**); dalla 5.13 il nuovo default si chiama **«Fast»**, mantiene blu-basso/rosso-alto ma ha più contrasto; lo sfondo di default passa da **blu-grigio scuro** a **«Warm Gray» chiaro**, perché il blu dello sfondo disturbava la lettura dei dati a colori freddi, «especially point data» [letto] — [Kitware, New default colormap and background](https://www.kitware.com/new-default-colormap-and-background-in-next-paraview-release/).
- Cool to Warm ha luminanza non lineare: estremi scuri e centro chiaro [seconda mano] — [ParaView discourse](https://discourse.paraview.org/t/use-scientifically-derived-colour-scheme-as-default/9721).
- Filtro «Temporal Particles To Pathlines»: con «Max Track Length» le scie più lunghe del massimo spariscono e la traccia «appears like a snake of fixed length which progresses as the particle moves» (lunghezza in passi di tempo); «Mask Points» per diradare (1 = tutte, 2 = una sì e una no…); l'uscita «Particles» mostra la posizione corrente, tipicamente come **sfera**; richiede ID di particella stabili nel tempo [seconda mano] — [ParaView docs, TemporalParticlesToPathlines](https://paraview.org/paraview-docs/latest/python/paraview.simple.TemporalParticlesToPathlines.html).

**LS-DYNA / LS-PrePost** [seconda mano] — [LS-PrePost, Color](https://lsdyna.ansys.com/color/); [LS-PrePost, FComp](https://lsdyna.ansys.com/fcomp/)
- Il campo scalare si chiama «fringe»; la mappa colori è una griglia 6×7 ridefinibile, con colori per **livello di fringe** e un comando di ripristino ai default. Le pagine trovate non dichiarano la palette di default.

**Altri post-processori di traiettorie (per confronto)** [seconda mano]
- COMSOL: stile di punto «comet tail» (coda a cometa) che mostra il verso del moto; colore per espressione — [COMSOL Particle Tracing](https://doc.comsol.com/6.3/doc/com.comsol.help.comsol/comsol_ref_results.37.150.html).
- AVL IMPRESS M: particelle e pathline colorabili **ciascuna con una grandezza diversa**; consiglia di limitare il numero di particelle/scie mostrate (maschera) — [AVL blog](https://www.avl.com/en/blog/discover-particle-behaviors-new-pathlines-feature-avl-impress-m-0).

### Inferences
- [dedotto] Le convenzioni comuni da prendere in prestito per una volata: (a) sfera/forma vera per il "dove", freccia o cono per il "quanto e verso dove"; (b) scala colore con **min/max fissati e dichiarati** nella legenda (EDEM li rende fissi o auto, e "auto" fa cambiare significato al colore a ogni passo — per un'animazione la scala fissa è più onesta); (c) scie corte che sbiadiscono (n passi + fade) invece di storie intere, che in una volata di migliaia di frammenti diventano un groviglio; (d) diradamento (mask) di scie e frecce.
- [dedotto] L'esempio Itasca suggerisce una sequenza narrativa di "modalità colore" per la stessa scena: tempo d'innesco → quota iniziale (stratigrafia) → velocità a un istante dichiarato → distanza percorsa in sezione → cumulo finale. Ogni modalità risponde a una domanda diversa.
- [dedotto] Il blocco di Itasca a opacità ≥ 70 % è una regola visiva trasferibile: trasparenze basse su nuvole dense di particelle ingannano la profondità.
- [dedotto] Divergenti tipo Cool to Warm sono adatte solo a grandezze con un centro significativo (es. spostamento con segno); per grandezze ≥ 0 (velocità, distanza) gli strumenti usano scale sequenziali o il rainbow storico blu→verde→rosso.

### Gaps
- Palette di default effettive di Rocky, EDEM (colori Min/Mid/Max di fabbrica, numero di livelli), LS-PrePost, PFC: non dichiarate nelle pagine lette.
- Project Chrono (Irrlicht/VSG): non cercato per limite di chiamate.
- Rocky: forma reale (poliedri) vs sfere, «ghost» della geometria iniziale e piani di taglio — documentazione Ansys dietro login/redirect; non letta.
- Nessuna fonte trovata su "fantasma" della configurazione iniziale come funzione nominata in un DEM; l'equivalente documentato è il **colore per quota/posizione iniziale** (Itasca).
- Scala di colore delle figure Itasca: non indicata nel testo.

## 2. Volate specifiche: vettori di spostamento, superfici prima/dopo, confini minerale/sterile (BMT/Hexagon BMM, Orica OREPro 3D, Blo-Up/HSBM, Sandia DMC)

### Takeaway
Nel software di movimento della volata l'oggetto visivo centrale è il **vettore 3D di spostamento** fra posizione pre- e post-volata di ogni sensore, e il prodotto finale sono i **poligoni minerale/sterile spostati** (nuove linee di scavo) sovrapposti al rilievo del cumulo. Nessuna fonte aperta descrive colori, spessori o legende di questi prodotti: si sa *che cosa* disegnano, non *come*.

### Cited Findings
- BMT/BMM: sfere-trasmettitore direzionali messe nei fori prima della volata; dopo, un operatore cammina sul cumulo con un rilevatore e il software calcola profondità e **vettore 3D** di ciascun BMM; i dati servono a ridefinire i confini del minerale [seconda mano] — [Hexagon Blast Movement Monitoring](https://hexagon.com/products/hexagon-blast-movement-monitoring); [Hexagon solution page](https://hexagon.com/solutions/mine-blast-movement-monitoring).
- Nel 2012 una nuova versione del software BMM annunciava «visualizzazione 3D delle volate e dei vettori di movimento dei BMM» con import/export dei blocchi verso MineSight, Surpac, Vulcan [seconda mano] — [E&MJ, dic. 2012](https://emj.epubxp.com/i/98266/58).
- Il vettore di movimento è preso come modulo e direzione fra posizione pre- e post-volata del BMM; il metodo comune è **traslare i poligoni** pre-volata con quei vettori; ma "far scivolare" i poligoni non tiene conto del moto differenziale orizzontale/verticale, quindi si preferisce il modello 3D del cumulo [seconda mano] — [AusIMM MG 2022, abstract 31](https://www.ausimm.com/globalassets/conferences-and-events/international-mining-geology/mg-2022/abstract-31---implementation-of-three-dimensional-blast-movement-modelling-to-reduce-dilution-at-a-sub-saharan-copper-mine.pdf).
- Il metodo a tubi dà solo vettori **orizzontali (2D)** [seconda mano] — [La Rosa, APCOM 2011 (Scribd)](https://www.scribd.com/document/490634365/larosa-apcom-2011-pdf).
- Hexagon «Blast Movement Intelligence» produce un «Muckpile Block Model», rappresentazione post-volata del modello a blocchi di controllo tenori, integrabile in MinePlan Block Model Manager [seconda mano] — [Hexagon press release 2024](https://hexagon.com/about/news-media/press-releases/2024/global-release-of-hexagons-ai-powered-blast-movement-intelligence).
- Orica OREPro 3D: produce modelli a blocchi pre- e post-volata, griglie 2D e poligoni ottimizzati; la versione «Predict» simula la topografia post-volata dove il rilievo non è sicuro e **anima** il movimento previsto [seconda mano] — [Orica OREPro 3D](https://www.orica.com/Products-Services/Digital-Solutions/orepro-3d); [Mining Weekly 2023](https://www.miningweekly.com/article/orica-looks-to-the-future-with-latest-blast-movement-software-orepro-3d-predict-2023-02-08).
- Caso Toka Tindung: figura con i poligoni manuali e **cerchi** che marcano il minerale che resterebbe indietro ignorando il movimento, affiancata ai poligoni OREPro **sovrapposti al composito post-volata** [seconda mano] — [Orica case study 2026](https://www.orica.com/resource-hub/case-study/2026/unlocking-vein-ore-recovery-transforming-blast-movement-control-with-shotplus-and-orepro).
- Brevetto US11681837: centroidi dei blocchi pre-volata spostati orizzontalmente col movimento misurato/modellato, poi verticalmente con una relazione matematica, prima di ricostruire i poligoni [seconda mano] — [US11681837](https://patents.google.com/patent/US11681837). Titolare non verificato.
- Blo-Up/HSBM (Itasca): modello accoppiato in tre componenti; la parte DEM tratta propagazione d'onda, fratturazione e moto del burden fino alla formazione del cumulo; non in vendita, solo consulenza [seconda mano] — [Itasca, Blo-Up](https://www.itascacg.com/staging/cn/software/Blo-Up); [Sellers et al. 2012, SAIMM](https://www.scielo.org.za/pdf/jsaimm/v112n8/09.pdf).
- Sandia DMC_BLAST: codice 2D a elementi sferici (cerchi in 2D); un rapporto mostra la stessa volata in **quattro istanti: 100 ms, 300 ms, 1,0 s, 7,0 s** (con uno strato piritico); un altro mostra quattro istanti con strati immersi verso il fronte e via dal fronte [seconda mano] — [OSTI 10122698](https://www.osti.gov/servlets/purl/10122698); [Preece, Tidman, Chung (core.ac.uk)](https://core.ac.uk/download/71166349.pdf).

### Inferences
- [dedotto] La convenzione di settore per lo spostamento è la **freccia da posizione pre a posizione post** (un vettore per sensore/foro), insieme alla coppia "poligono originale / poligono spostato". Per una simulazione questo si traduce in: frecce dal centro iniziale al centro finale di un campione di frammenti, e contorni minerale/sterile disegnati due volte (prima e dopo).
- [dedotto] Le sequenze di istantanee con istante dichiarato (Sandia: 100 ms, 300 ms, 1 s, 7 s; Itasca: 300 ms, 4,5 s) sono la forma "da rapporto tecnico" del tempo: un'etichetta in ms nelle fasi rapide, in secondi a cumulo formato.
- [dedotto] La stratificazione colorata (Sandia strato piritico, Itasca colore per quota iniziale) è il modo usato in letteratura per far vedere il rimescolamento: le bande orizzontali iniziali diventano strisce inclinate nel cumulo.

### Gaps
- Colori, spessori, punte delle frecce, legende e stile dei poligoni in BMM/Hexagon, OREPro 3D, MinePlan: nessuna documentazione aperta li descrive; servirebbero manuali o immagini (non scaricabili qui).
- Figure di Blo-Up/HSBM e di Furtney et al.: non lette (PDF non aperti per limite di chiamate); la colorazione delle particelle nel cumulo resta non verificata.

## 3. Superfici prima/dopo (Maptek PointStudio, Deswik, Propeller, DroneDeploy, Trimble): colore per differenza, mappe sterro/riporto, legende, trasparenza

### Takeaway
La convenzione per una differenza fra due superfici è una **mappa di differenza con segno** (non una superficie): **rosso = sterro / sopra il riferimento, blu = riporto / sotto, verde o trasparente = entro tolleranza**, con una "banda morta" attorno allo zero e una legenda che in Maptek è un **istogramma colorato** delle distanze. Il riferimento è sempre la superficie più vecchia.

### Cited Findings
- Trimble (macchine movimento terra): «Shades of red (cut)» = sopra la superficie di progetto; «Shades of green (on-grade)» = entro la tolleranza; «Shades of blue (fill)» = sotto; **grigio** = valori ancora in calcolo [letto] — [Trimble, Cut/Fill Mapping](https://help.fieldsystems.trimble.com/ew/help/en/Lang/Com_CutFill_Mapping.htm).
- Trimble Business Center: la mappa sterro/riporto «is not a surface, but rather a difference model (isochore)»; colori modificabili o caricati da file di palette `.tcf` [seconda mano] — [Trimble TBC, Create a Cut/Fill Map](https://help.fieldsystems.trimble.com/tbc/9980.htm).
- Maptek PointStudio, «Analyse Surface Change»: si può colorare per **distanza spostata** o per **velocità di spostamento**; schema colori selezionabile; «Reset range» genera la scala dai risultati, poi modificabile a valori pratici; tipo **Signed** per distinguere punti davanti/dietro la superficie; «Generate legend» crea un **istogramma delle distanze nei colori della scala**, salvato in un contenitore «Colour by surface change legend». La pagina **non** dichiara i colori di default [letto] — [Maptek PointStudio 2023, Analyse Surface Change](https://help.maptek.com/pointstudio/2023/menus/colour/analyse-surface-change.htm).
- Maptek: la superficie più vecchia (con data di acquisizione assegnata) è la base; esporta CSV con x, y, z, distanza dalla superficie precedente e dalla base; soglie d'allarme opzionali; «Distance from Objects» con distanza con segno (positivo = dalla parte della normale) o assoluta, e legenda/istogramma davanti/dietro [seconda mano] — [Maptek, Distance from Objects](https://help.maptek.com/pointstudio/2025/topics/online-help/menus/home/colour/distance-from-objects.htm).
- DroneDeploy: strato «Cut/Fill» con spettro di colore regolabile e bande di quota; **riporto = ciano/blu**; le zone entro tolleranza (0,2 ft in un punto della pagina, 0,5 ft in un altro: contraddizione interna) sono **completamente trasparenti**; sterro in arancio/rosso secondo un riassunto [seconda mano; pagina primaria 403] — [DroneDeploy, Cut/Fill Elevation Comparison](https://help.dronedeploy.com/hc/en-us/articles/1500004860721).
- Propeller: «Surface Comparison» fra rilievo e progetto o base del cumulo, con inversione From/To che cambia il segno di sterro/riporto/netto; «Takeoff Map» = **mappa di calore** con schema colori e **deadband** regolabili [seconda mano; pagine primarie 403] — [Propeller, Surface comparisons](https://help.propelleraero.com/hc/en-us/articles/19384053844631); [Propeller, Takeoff Map](https://help.propelleraero.com/hc/en-us/articles/19384734018199).
- Maptek ha un video su conformità del gradone con mappe sterro/riporto [seconda mano, solo titolo] — [Maptek video](https://www.maptek.com/video/verify-bench-conformance-using-cut-fill-maps/).

### Inferences
- [dedotto] Per una scena "prima/dopo volata" la grammatica di settore è: superficie pre-volata come riferimento (spesso resa neutra o trasparente), superficie post-volata colorata per differenza con segno — rosso dove il materiale si è alzato (cumulo, rigonfiamento), blu dove si è abbassato (gradone scavato) — con banda neutra trasparente o verde attorno allo zero e legenda a istogramma.
- [dedotto] La banda morta trasparente di DroneDeploy è l'equivalente di "nessun cambiamento significativo → non disegnare niente", e toglie rumore fotogrammetrico.
- [dedotto] Attenzione al segno: in Trimble "cut" = terreno sopra il progetto (da togliere), quindi rosso = "sopra"; in un confronto prima/dopo il rosso finisce sul **guadagno** di quota. La legenda deve dire esplicitamente il verso (After − Before).

### Gaps
- Deswik: non cercato per limite di chiamate.
- Hillshade, isolinee e trasparenza della superficie "prima" in Maptek/Propeller: nessuna fonte letta li descrive.
- Colori di default di Maptek e Propeller: non dichiarati nelle pagine accessibili.

## 4. Convenzioni visive per lo "spostamento" (colori divergenti, frecce)

### Takeaway
Due convenzioni ricorrono: **grandezza con segno → mappa divergente** con centro neutro (Cool to Warm/Fast di ParaView: blu basso, rosso alto; rosso/verde/blu di Trimble), e **vettore → freccia** il cui verso e lunghezza seguono il vettore e il cui colore segue il modulo (EDEM Vector/Cone, PFC Arrow legata a una grandezza vettoriale).

### Cited Findings
- EDEM: freccia con direzione e lunghezza da attributo; cono con anche larghezza della base da un terzo attributo [letto] — [EDEM](https://help.altair.com/EDEM/topics/edem_analyst/displaying_the_particles_subsection_t.htm).
- PFC: la forma *Arrow* è ammessa solo con una grandezza vettoriale in Color By (con scelta della componente o del modulo) [letto] — [Itasca Ball](https://docs.itascasoftware.com/minedw930/manual/interface/plotting/views/plotitems/items/ball.html).
- ParaView: Cool to Warm/Fast, blu = basso, rosso = alto; sfondo chiaro caldo per non disturbare i colori freddi [letto] — [Kitware](https://www.kitware.com/new-default-colormap-and-background-in-next-paraview-release/).
- Blast movement: vettore = modulo e direzione fra posizione pre e post del sensore [seconda mano] — [AusIMM MG 2022](https://www.ausimm.com/globalassets/conferences-and-events/international-mining-geology/mg-2022/abstract-31---implementation-of-three-dimensional-blast-movement-modelling-to-reduce-dilution-at-a-sub-saharan-copper-mine.pdf).
- Itasca: «distance traveled» come colore scalare sulle particelle in sezione, invece delle frecce [letto] — [Itasca Rock Blasting Throw](https://docs.itascacg.com/itasca950/pfc/pfcmodule/test3d/example_applications/BlastingThrow/BlastingThrow.html).

### Inferences
- [dedotto] Per lo spostamento di una volata si vedono due rese complementari: **colore scalare** sulla particella (distanza percorsa, sequenziale, senza segno) quando ci sono migliaia di frammenti, e **frecce pre→post** su un campione diradato quando serve far vedere la direzione (es. 45° verso la libera faccia).
- [dedotto] Una divergente ha senso solo per componenti con segno (es. Δz: sollevato/abbassato, oppure spostamento lungo la direzione di lancio avanti/indietro); applicarla al modulo spreca metà della scala.

### Gaps
- Nessuna fonte letta stabilisce regole di scala delle frecce (lineare vs logaritmica, lunghezza massima in pixel) per i prodotti DEM; la pagina "arrow controls" di Itasca non è stata aperta.
- Nessun riferimento visivo salvato (vedi intestazione).
