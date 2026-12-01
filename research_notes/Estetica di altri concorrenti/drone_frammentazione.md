# Come i programmi di frammentazione, rilievo da drone e movimento della volata mostrano fronte, cumulo e risultati

Note di ricerca, 01/12/2026, **solo la metà sul mondo** (il nostro codice non è stato aperto).
Legenda: **[letto]** = visto dalla fonte primaria (pagina letta o immagine aperta e guardata);
**[seconda mano]** = da risultati di ricerca, articoli di settore o pagine che descrivono senza
mostrare; **[dedotto]** = mio ragionamento sulle fonti.

Immagini raccolte (11, solo riferimento interno), in
`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/drone-frammentazione/`
(⚠️ lo scratchpad non è durevole: se servono domani vanno copiate altrove):

| file | che cosa è | fonte |
|---|---|---|
| `01-strayos-frag-fig3.png` | Strayos, Fragmentation AI: ortofoto zenitale, cumulo contornato in viola, ogni blocco campito per classe di dimensione (blu/verde/arancio/rosso), tabella D10/D50/D80/n/b a sinistra | [help Strayos, fig. 3](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide) |
| `02-strayos-frag-fig4.png` | Strayos, istogramma «Fragmentation Size Ranges» a classi colorate con % sopra ogni barra | idem, fig. 4 |
| `05-strayos-frag-fig7.png` | Strayos, «Size Distribution Graph»: curve cumulate Actual/Kuz-Ram/Swebrec su asse log, istogramma blu, barre verticali D10/D50/D80, riquadro statistiche, tabella setacci | idem, fig. 7 |
| `03-3gsm-blastmetrix-bench-face-profiling.png` | 3GSM BlastMetriX: fronte reale come mesh fototexturizzata, piani di profilo azzurri semitrasparenti in cresta, pallini arancio dei punti a burden minimo, pannello «Minimum Burden» 2D accanto | [3gsm.at BlastMetriX](https://3gsm.at/products/blastmetrix/) |
| `04-wipfrag-1-2-3.png` | WipFrag (app mobile, tema scuro): 1) presa con riquadro di scala verde, 2) foto del cumulo con contorni dei blocchi in blu-violetto, 3) curva PSD azzurra + istogramma rosso su fondo nero | [wipware.com WipFrag](https://wipware.com/products/wipfrag/) |
| `07-propeller-blast-image1.png` | Propeller: modello 3D fototexturizzato della cava, volume sopra un livello di riferimento come «pelle» rossa con pareti verticali bianche, piano viola/blu, pannello Cut/Fill a sinistra | [Propeller, cut & fill in cava](https://propelleraero.com/measuring-cut-and-fill-quantities-on-your-quarry-or-mine) |
| `08-propeller-blast-image4.png` | Propeller: report stampabile di cumuli (poligoni gialli semitrasparenti sull'ortofoto, tabella volumi) | idem |
| `11-propeller-cutfill-map.png` | Propeller: «Dynamic Cut/Fill Map» fra due voli, rosso/arancio = scavo, azzurro/blu = riporto, sopra il modello 3D, con etichetta al passaggio del mouse | [Propeller blog](https://www.propelleraero.com/blog/beyond-stockpiles-measure-drones-and-propellers-volumetric-tools/) |
| `12-propeller-terreno-vs-progetto.png` | Propeller: stesso schema, terreno contro superficie di progetto | idem |
| `09-motionmetrics-mining-technology-main.jpg` | Motion Metrics: foto di marketing (escavatore + monitor in cabina con vista della benna) — **non** è una schermata dei risultati | [mining-technology.com ShovelMetrics](https://www.mining-technology.com/products/shovelmetrics/) |
| `10-pix4dmapper-raycloud.jpg` | Pix4Dmapper, vista «rayCloud»: nuvola di punti su fondo nero, coni verdi delle camere, raggi verso un punto, colonna di miniature delle foto a destra | [pix4d.com mining](https://www.pix4d.com/industry/mining/) |

Scartate dopo averle guardate: tre immagini della galleria FRAGTrack su good-design.org
(`FRAGTrack_Orica_3/4/7/8.jpg`) — sono **foto dell'hardware** (telecamera F60, processore F50), non
dell'interfaccia. Le miniature dei disegni del brevetto US11681837 scaricate da Google Patents sono
di 91×120 px: inutilizzabili.

---

## 1. Come si disegna il fronte / gradone / cumulo: mesh fototexturizzata, nuvola di punti, mappe di colore, luce, sfondo

### Takeaway
Il registro dominante è **fotografico, non sintetico**: il fronte e il cumulo sono la mesh o
l'ortofoto **con la texture delle foto vere**, luce «cotta» dentro la foto (ombre reali del sole), e
l'informazione si aggiunge **sopra** come strato colorato semitrasparente o come geometria sottile
(piani, linee, pallini). Le mappe a colore pieno (scavo/riporto, dimensione blocco) coprono solo
l'area d'interesse e lasciano la foto attorno come contesto.

### Cited Findings
- **3GSM BlastMetriX**: il fronte è una mesh fotorealistica del gradone (roccia grigio-scura con
  fratture, detrito alla base, tracce dei cingoli sul piazzale), vista di tre quarti dal basso; sopra
  la cresta stanno piani di profilo **azzurri semitrasparenti** con montanti **rossi** sottili, e
  sulla parete compaiono **pallini arancio** (i punti a burden minimo); il cielo è **bianco pieno**,
  senza orizzonte. Accanto, un pannello 2D su fondo bianco «Minimum Burden»: asse di profondità
  0–21 m, foro in **rosso spesso**, curva del burden in nero, soglie tratteggiate 2,5/3,0/3,5 m in
  rosso/grigio/viola, etichetta «Minimum: 2.84 m Depth: 4.30 m». [letto, immagine 03] —
  [3gsm.at](https://3gsm.at/products/blastmetrix/)
- BlastMetriX dichiara modelli 3D da drone e da terra, fori mostrati in 3D e in pianta, «Bench Face
  Profiling» che mostra la distribuzione del burden sul fronte ed **evidenzia le zone a rischio con
  corridoi definiti dall'utente**, profili per ogni foro, diagrammi di burden minimo, e una
  **mappa di calore delle deviazioni dei fori** (progetto contro realizzato). Non descrive i colori
  della mappa del burden. [letto, testo] — [3gsm.at](https://3gsm.at/products/blastmetrix/)
- **Propeller**: la cava è un modello 3D fototexturizzato visto in prospettiva obliqua; il volume
  calcolato è disegnato come una **superficie rossa** che segue il terreno, chiusa da **linee
  verticali bianche** fino a un piano di riferimento campito in blu/viola semitrasparente; un
  poligono **magenta** semitrasparente marca un'altra area. Interfaccia scura con barra superiore
  **gialla**, bussola e zoom a destra, «Thumbnails» e «Timeline» in basso, coordinate ed elevazione
  sul bordo inferiore. [letto, immagine 07] —
  [propelleraero.com](https://propelleraero.com/measuring-cut-and-fill-quantities-on-your-quarry-or-mine)
- Propeller: «all volume measurements are instantly visualized in 3D»; passando il mouse su un
  punto della fossa mostra la variazione di quota in quel punto. [letto, testo] —
  [Propeller blog](https://www.propelleraero.com/blog/beyond-stockpiles-measure-drones-and-propellers-volumetric-tools/)
- **Strayos (frammentazione)**: vista **zenitale** dell'ortofoto del drone; il cumulo è chiuso da un
  poligono **viola** con vertici a pallino, il terreno attorno resta in foto naturale (grigi, con
  uno specchio d'acqua verde-azzurro), e **dentro il poligono ogni blocco è campito a colore pieno**.
  [letto, immagine 01] — [help Strayos](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- Strayos descrive la stessa schermata come «mappa 3D» con contorno del cumulo e rocce colorate per
  dimensione relativa secondo la legenda laterale. [letto, testo] — idem
- **Pix4Dmapper**: la vista di lavoro «rayCloud» è una nuvola di punti grigia **su fondo nero**,
  con le posizioni delle camere come piramidi verdi/bianche e raggi colorati verso un punto
  selezionato, più una colonna di miniature delle foto. È una vista di **controllo**, non di
  presentazione. [letto, immagine 10] — [pix4d.com](https://www.pix4d.com/industry/mining/)
- **DJI Terra**: produce DOM (ortofoto), DSM, nuvola di punti e modello 3D; annotazioni, misure e
  volumi si fanno in Terra; i prodotti si importano in software terzi (es. 3DMine per progettare la
  volata). Non ho trovato schermate dei colori usati. [seconda mano] —
  [DJI mining survey](https://enterprise.dji.com/geospatial/mining-survey);
  [DJI Geospatial Mining Solution](https://enterprise-insights.dji.com/dji-geospatial-mining-solution)
- Articolo di settore: dalle foto si ricavano condizione e volume del blocco prima dello sparo,
  posizioni dei fori, e dopo lo sparo **forma del cumulo, danno a tergo e frammentazione**. [seconda
  mano] — [Mining Weekly 2015](https://www.miningweekly.com/article/existing-technology-used-to-enhance-blast-design-methods-2015-10-23)

### Inferences
- [dedotto] Ciò che fa sembrare «vero» il fronte in BlastMetriX non è un'illuminazione calcolata:
  è la **texture fotografica ad alta risoluzione** con le ombre del sole già dentro, più una
  geometria abbastanza fitta da mostrare fratture e spigoli. Gli strati d'informazione sono pochi,
  sottili e in colori **non presenti nella roccia** (azzurro, rosso, arancio) — così si leggono
  senza coprire la pietra.
- [dedotto] Sfondo: BlastMetriX lascia il cielo **bianco/neutro**; Propeller e Strayos mostrano il
  contesto fotografico attorno all'area d'interesse; Pix4D usa il nero per il lavoro tecnico. Nessuno
  dei tre usa sfondi a gradiente «da videogioco».
- [dedotto] Le mappe a colore coprono **solo** l'area misurata (dentro il poligono), mai l'intera
  scena: il contesto resta foto, il dato resta colore.

### Gaps
- Skycatch e DJI Terra: nessuna schermata trovata; non so come colorano elevazione o differenze.
- La palette della mappa del burden di BlastMetriX (se esiste un gradiente sul fronte) non è
  descritta da nessuna fonte aperta.
- Nessuna fonte esplicita su illuminazione sintetica (ombre calcolate, ambient occlusion) in questi
  prodotti: tutte le viste viste usano la luce della foto.

---

## 2. Come si mostrano i risultati di frammentazione (contorni sui blocchi, colore per classe, curva PSD accanto) e come si disegnano i vettori di movimento della volata

### Takeaway
La forma canonica è a **tre pezzi**: (1) la foto/ortofoto con **ogni blocco contornato o campito**
per classe di dimensione, (2) un **istogramma a classi** con le stesse tinte, (3) la **curva
cumulata (% passante su asse logaritmico)** con le marcature D10/D50/D80 e i modelli di confronto
(Rosin-Rammler / Kuz-Ram, Swebrec). I vettori di movimento della volata sono **frecce fra la
posizione del sensore prima e dopo lo sparo**, e servono a **traslare i poligoni minerale/sterile**
in pianta o in sezione — ma di questi non ho visto un'immagine.

### Cited Findings
- **Strayos, mappa**: blocchi campiti a colore pieno con quattro classi nella legenda laterale
  **blu → verde → arancio → rosso** (piccoli → grossi), i grossi in rosso saturo; tabella
  «Particle Size Distr (mm)» con D10 3, D50 653, D80 1355, n 1.15, b 3.03; GSD medio 7,51 mm/pixel
  dichiarato; esportazioni CSV «Rock Diameters» e «Size Distribution». [letto, immagine 01] —
  [help Strayos](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- Strayos: interruttori separati «Detect Rock Size» (linee di contorno dei blocchi) e «Particle Size
  Color» (campitura); filtro «D80 Rocks Filter» a cursore che mostra solo i blocchi in un intervallo;
  «Modified Rocks» per correggere a mano i contorni; «Customize Ranges» per colorare per **soglie
  assolute in mm** o per **percentili DXX**, aggiungendo/togliendo soglie e cambiando il colore di
  ciascuna. [letto, testo] — idem
- **Strayos, istogramma a classi**: sei classi con colori propri — **magenta** «Fines < 5 mm»,
  **blu** 5–100, **verde** 100–500, **giallo** 500–1000, **arancio** 1000–1500, **rosso**
  1500–3235 mm — con la percentuale stampata sopra ogni barra (12,44 / 5,46 / 40,74 / 23,62 /
  10,14 / 7,6 %). [letto, immagine 02] — idem
- **Strayos, curva**: asse x logaritmico «Sieve Size (mm)» 6–4000, y «% Passing» 0–100; curva
  «Actual» **nera**, «Kuz-Ram» **verde**, «Swebrec» **rossa/cremisi**; istogramma non cumulato a
  barre **blu scuro**; tre barre verticali spesse **D10 verde, D50 arancio, D80 rosso**; riquadro
  grigio scuro con statistiche (area cumulo 2208,31 m², 27.866 blocchi, diametro min/max/medio,
  scarto); a destra tabella «Sieve Size Passing(%)» e controlli «Fines Factor», «3D Analysis»,
  «Compare with Prediction», «Create Target Zone». [letto, immagine 05] — idem
- Strayos calcola la dimensione dall'ortofoto, tratta ogni blocco come un **rettangolo** e prende la
  media dei due diametri; ordina i blocchi dentro il contorno e ricava D01…D90; stima **n**
  dinamicamente. [seconda mano, sintesi di ricerca sulla FAQ] —
  [FAQ Strayos](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-faqs)
- Un articolo (non Strayos) sui modelli 3D da drone del cumulo trova buona concordanza nella parte
  **grossa** (P ≥ 60 %) e scarti crescenti verso i fini. [seconda mano] —
  [Springer, Rock Mech. Rock Eng.](https://link.springer.com/article/10.1007/s00603-024-03765-1)
- **WipFrag (WipWare)**: app mobile a **tema scuro**; foto del cumulo frontale con i **contorni dei
  blocchi tracciati in blu-violetto** (rete sottile sopra la foto, non campitura); grafico con curva
  cumulata **azzurra** su asse log 10–1000 mm, istogramma **rosso**, riquadro con COV, D80, D99, XMA,
  e tabella «Size (mm) / % Passing» a destra; in fase di presa un riquadro **verde** di scala/area.
  [letto, immagine 04] — [wipware.com](https://wipware.com/products/wipfrag/)
- **Motion Metrics ShovelMetrics**: telecamera rivolta alla **benna**, un'immagine per passata,
  scala data dalla dimensione nota della benna; «segmented bucket images and rock fragmentation
  charts» caricati su MetricsManager Pro. Non ho visto una schermata dei risultati (l'unica immagine
  trovata è una foto di marketing con un monitor in cabina). [seconda mano] —
  [mining-technology.com](https://www.mining-technology.com/products/shovelmetrics/);
  [AusIMM Bulletin](https://www.ausimm.com/bulletin/bulletin-articles/case-study-using-ai-enabled-machine-vision-and-load-sensors-to-determine-the-optimal-p80-for-a-real-life-australian-mine/)
- **Orica FRAGTrack**: immagini 2D/3D su pala o nastro, ogni immagine con coordinate e ora;
  interfaccia web con dati vivi e storici, dati **legati al confine della volata**, «segmentazione
  della singola immagine per verificarne l'accuratezza»; un caso cliente usa una dashboard PowerBI.
  [seconda mano] — [good-design.org](https://good-design.org/projects/fragtrack/);
  [Global Mining Review](https://www.globalminingreview.com/product-news/04062019/orica-releases-new-digital-fragmentation-measurement-technology-key-to-improving-downstream-productivity)
- **Split-Desktop**: delineazione dei contorni; sotto circa **16 pixel quadrati** i blocchi non si
  delineano e finiscono nei **fini**; serve almeno un oggetto di dimensione nota per la scala.
  [seconda mano, manuale su Scribd] — [Split-Desktop Manual](https://www.scribd.com/doc/73979396/Split-Desktop-Manual)
- **Movimento della volata (BMT, oggi Hexagon)**: i monitor BMM si posano in fori rilevati prima
  dello sparo e si ritrovano dopo; «magnitude and direction of the blast movement is given by the
  vectors between the pre- and post-blast BMM locations»; con questi si **traslano i limiti
  minerale/sterile** (prassi alternativa: spostare i poligoni di una distanza fissa in direzione del
  burden); rilevabili fino a circa 25 m di profondità. [seconda mano] —
  [larosa APCOM 2011 (Scribd)](https://www.scribd.com/document/490634365/larosa-apcom-2011-pdf);
  [OneMine](https://onemine.org/documents/modeling-vs-monitoring-blast-movement-the-cost-of-variation)
- Il sito blastmovement.com **reindirizza** a Hexagon (301), e la pagina Hexagon risponde 403 al
  lettore: non ho potuto vedere le loro schermate. [letto, esito della richiesta] —
  [hexagon.com](https://hexagon.com/products/hexagon-blast-movement-monitoring)
- Brevetto **US11681837** (assegnatario **Orica International**, prima OrePro) sulla modellazione 3D
  del confine nel cumulo: le figure descritte sono FIG. 2 «poligoni traslati orizzontalmente» (19→19′,
  21→21′), FIG. 3 **sezione** di una volata reale con **vettori di movimento** in quattro viste (poco
  movimento al piede, perdita e diluizione risultanti), FIG. 8 sezione col **campo vettoriale 3D**
  che varia con tempi, progetto, altezza del gradone, FIG. 9 modello post-volata popolato dai
  **centroidi dei blocchi spostati**, FIG. 10 movimento differenziale **a profondità diverse**.
  [letto, testo della pagina; immagini non leggibili] —
  [Google Patents](https://patents.google.com/patent/US11681837)
- Movimento e rimescolamento: la volata non solo sposta lateralmente ma **rimescola** dentro il
  gradone, quindi la semplice traslazione del poligono non basta. [seconda mano] —
  [Blast Movement Thesis (Scribd)](https://www.scribd.com/document/668515933/Blast-Movement-Thesis)

### Inferences
- [dedotto] Due «grammatiche» per i blocchi: **campitura piena** a 4–6 classi (Strayos, vista
  d'insieme da drone, si legge a distanza) e **solo contorno** sottile (WipFrag, foto ravvicinata,
  si vede ancora la roccia). La scelta dipende dalla distanza di lettura.
- [dedotto] La scala dei colori più usata va **dal freddo al caldo con la dimensione** (blu/verde
  piccoli → rosso grossi) e il rosso è riservato al grossolano, cioè al problema (blocchi da
  ridurre).
- [dedotto] La coerenza fra mappa e grafico (stesse tinte per le stesse classi) è ciò che rende il
  risultato leggibile in un colpo d'occhio; in Strayos però la legenda della mappa (4 colori) e
  quella dell'istogramma (6) **non coincidono** nelle due schermate viste: è un punto debole, non un
  modello.
- [dedotto] Per i vettori della volata la vista naturale è la **sezione verticale** (dove si vede
  che il piede si muove poco e la cresta molto) affiancata alla **pianta** con i poligoni prima/dopo.

### Gaps
- Nessuna schermata vista di: BMX/BMM (frecce, colori, spessori), Split-Online, Motion Metrics
  (benna segmentata), FRAGTrack (interfaccia), PortaMetrics. Tutto ciò che è scritto su questi
  prodotti è testuale e di seconda mano.
- Non so come BMT codifichi la **componente verticale** del movimento (colore? lunghezza in
  sezione?).

---

## 3. Confronti prima/dopo, linee del tempo, cursori temporali

### Takeaway
Il prima/dopo nei programmi da drone è quasi sempre una **differenza di superfici fra due voli**
(o fra volo e progetto) dipinta come mappa **scavo/riporto rosso↔blu** sopra il modello 3D, con
volumi «Cut / Fill / Net» numerici nel pannello e una **Timeline** di voli in basso. Non ho trovato
un cursore che «tendini» fra due stati.

### Cited Findings
- **Propeller «Volume Compare»**: menu a tendina con due date («Feb 15, 2017 → May 3, 2017»), cifre
  grandi Fill **blu** / Net / Cut **rosso** in yd³, interruttore «Dynamic Cut/Fill Map», barra di
  colore **divergente** rosso→arancio | 0 | azzurro→blu con quattro soglie modificabili (−3,28 /
  −0,33 / 0,33 / 3,28 ft), cioè una **fascia neutra trasparente** fra −0,33 e +0,33 ft in cui la foto
  resta visibile; etichetta al passaggio del mouse con quota, variazione («C −17.50 ft») e quota
  precedente; «Timeline» in basso. [letto, immagine 11] —
  [Propeller blog](https://www.propelleraero.com/blog/beyond-stockpiles-measure-drones-and-propellers-volumetric-tools/)
- Stesso schema contro la **superficie di progetto** («31 May 2017 → Design Surface»), con tinte
  più morbide (rosso mattone / ocra / blu medio / blu viola) e la mappa semitrasparente sopra il
  modello. [letto, immagine 12] — idem
- Propeller: rosso = scavo, blu = riporto («The red sections show where contractors have cut away
  20,000yd3… the blue shows where they've filled in 11,000yd3»); «Volume Compare: Used to track
  changes between flights, or compare your current terrain against the design». [letto, testo] —
  idem
- Propeller per le volate: strumento «Volume to Reference Level» sul modello 3D, «Volume Compare»
  per confrontare il volume abbattuto col piano, linee di progetto sovrapponibili. [letto, testo] —
  [Propeller cut & fill in cava](https://propelleraero.com/measuring-cut-and-fill-quantities-on-your-quarry-or-mine)
- Propeller dichiara anche una vista **timeline** del cambiamento fra rilievi e report programmati
  con mappa di calore dei volumi. [seconda mano] —
  [propelleraero.com/platform](https://propelleraero.com/platform)
- **DJI**: confronto di dati prima/dopo volata per misurare il volume estratto e seguire i cumuli;
  confronti multitemporali «ogni 24 ore». [seconda mano] —
  [DJI Geospatial Mining Solution](https://enterprise-insights.dji.com/dji-geospatial-mining-solution)
- **Strayos**: «Compare with Prediction» nel grafico PSD (curva misurata contro prevista) e
  «Create Target Zone» (fascia obiettivo sul grafico). [letto, immagine 05] —
  [help Strayos](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- **FRAGTrack**: PSD prima e dopo frantoio monitorate in parallelo; dati storici nell'interfaccia
  web. [seconda mano] —
  [Mining Weekly](https://www.miningweekly.com/article/orica-expands-its-fragmentation-monitoring-solution-with-fragtrack-crusher-2022-03-25)

### Inferences
- [dedotto] La **fascia neutra** attorno allo zero (dove non si colora nulla) è la scelta che rende
  la mappa leggibile: il rumore di pochi centimetri non diventa colore, e la foto sotto resta il
  contesto.
- [dedotto] Il confronto si racconta con **numeri grandi** (Cut / Fill / Net) prima che con il
  disegno; il disegno dice **dove**.

### Gaps
- Non ho visto un cursore a tendina prima/dopo né un'animazione temporale in nessun prodotto
  (Propeller ha «Timeline», ma non ho visto come si comporta).

---

## 4. Quali scelte visive rendono il fronte 3D più vero e più leggibile

### Takeaway
Dalle schermate viste: **texture fotografica vera + geometria fitta + inquadratura obliqua bassa**
per il realismo; **pochi strati, sottili, semitrasparenti, in colori estranei alla roccia** per la
leggibilità; e **un pannello 2D accanto** (profilo, grafico, numeri) che dice in cifre quello che il
3D mostra in forma.

### Cited Findings
- BlastMetriX affianca alla mesh fotografica un **profilo 2D** con numeri ogni metro e il minimo
  etichettato, invece di caricare il 3D di testo. [letto, immagine 03] —
  [3gsm.at](https://3gsm.at/products/blastmetrix/)
- Propeller tiene il 3D pulito e mette le cifre in un **pannello laterale scuro** con numeri grandi;
  in scena solo un'etichetta al passaggio del mouse. [letto, immagini 07, 11, 12] —
  [Propeller](https://www.propelleraero.com/blog/beyond-stockpiles-measure-drones-and-propellers-volumetric-tools/)
- Strayos: sul 3D/ortofoto solo contorno + campiture; numeri in tabella a sinistra e grafici in
  finestre separate. [letto, immagini 01, 02, 05] —
  [help Strayos](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)

### Inferences
- [dedotto] La luce: in tutte le viste il realismo viene dalla **luce del sole fotografata**
  (ombre nette sulle fratture, alte luci sui piani esposti, detrito più chiaro della parete). Chi non
  ha una foto vera deve **imitare quella luce**: sole radente da un lato, ombre proprie scure nelle
  rientranze, piazzale più chiaro e caldo della parete.
- [dedotto] Il fronte appare «vero» quando ha **tre scale di dettaglio** insieme: grandi piani di
  frattura, spigoli/gradini medi, e grana fine (detrito alla base). Le immagini di BlastMetriX le
  hanno tutte e tre.
- [dedotto] Colori d'informazione scelti **fuori dalla gamma della roccia** (azzurro, magenta,
  rosso puro) restano leggibili su qualunque tinta di pietra; gialli e ocra si confondono con
  calcari e terre.
- [dedotto] Sfondo neutro (bianco o foto attenuata) concentra l'occhio sul fronte; il nero va bene
  per nuvole di punti, meno per superfici texturizzate.

### Gaps
- Nessuna fonte primaria che spieghi **perché** i produttori facciano queste scelte (linee guida di
  design): tutto il punto 4 è dedotto dalle immagini.
- Non ho trovato miniature YouTube utili nel tempo disponibile (la ricerca su «BMX» restituisce
  biciclette); restano da cercare per nome di canale (Hexagon Mining, Strayos, 3GSM).
