# Come si muove la faccia libera del gradone lungo la sua altezza durante la volata

Note di ricerca, solo «metà sul mondo»: qui non si valuta nessun software.
Ogni fatto porta la sua marcatura:
- **[letto]** = letto da me sul testo primario (pagina o figura del documento);
- **[seconda mano]** = viene da un riassunto o un estratto restituito dalla ricerca web, non dal testo intero;
- **[dedotto]** = ragionamento mio sui dati citati, non scritto da nessuna fonte.

Limite degli strumenti, misurato in questa sessione: `WebSearch` funziona. `WebFetch` ha risposto **403** su oa.upm.es, ResearchGate, OneMine, Springer e sul portale di Leoben. La tesi di Leoben (PDF) **supera il limite di 10 MB** di WebFetch e non è stata letta. L'unico documento primario letto per intero è il rapporto Sandia/ICI su OSTI (SAND94-0292C). È una scansione senza testo: l'ho trasformata in immagini con `pdftoppm` e l'ho letta pagina per pagina. Per questo la maggior parte dei dati sul caso El Aljibe è **[seconda mano]**.

---

## 1. Velocità della faccia misurata in funzione dell'altezza (piede, metà altezza, colonna di carica, borraggio, ciglio) e rapporti fra le quote

### Takeaway
Tutte le fonti trovate concordano su un profilo **convesso**: la velocità è massima nella parte centrale della faccia, davanti alla colonna di carica, e cala sia verso il ciglio (zona del borraggio) sia verso il piede.

Esiste un solo profilo misurato con i numeri, letto sul documento primario (Lee Ranch, 1994, gradone di 23,8 m):
- 12 m/s all'altezza della testa della carica;
- 19 m/s nel terzo superiore della colonna;
- 14 m/s a un terzo dell'altezza;
- **4 m/s a 2,7 m dal piede**.

Il piede quindi va a circa **0,2 volte** il massimo, la testa della carica a circa **0,6**. Il caso però ha il piede volutamente confinato.

A El Aljibe (gradoni di 12–13 m, 2000 fotogrammi/s) le velocità iniziali vanno da **4 a 17 m/s**. Lì il ciglio risulta **leggermente più veloce** del piede.

### Cited Findings

**Lee Ranch Mine (New Mexico), volata di cast blasting in arenaria e argillite sopra il carbone** — [Chung, McGill, Preece, «Computer Cast Blast Modelling», SAND94-0292C, 1994](https://www.osti.gov/servlets/purl/10162263)

- **[letto]** Strumenti usati:
  - prima della volata faccia e fossa sono state rilevate con un **Laser Profiler**;
  - il movimento della faccia è stato ripreso con una camera **Locam a 350 fotogrammi/s**, posta nella fossa a circa **300 m** dall'estremità della sezione volata e quasi **parallela alla faccia**;
  - dopo la volata il cumulo è stato rilevato nella stessa sezione trasversale.
- **[letto]** Geometria della volata (videata SABREX, fig. 6 del rapporto). È una scansione di bassa qualità: le cifre in grassetto sono lette con sicurezza, quelle con il punto interrogativo con qualche incertezza.

  | Parametro | Valore |
  |---|---|
  | Altezza del gradone | **23,8 m** |
  | Angolo della faccia | **72°** |
  | Diametro del foro | **270 mm** |
  | Inclinazione dei fori | **75°** |
  | Burden | **4,88 m** |
  | Burden al piede, prima fila | **6,10 m** (?) |
  | Spaziatura | 4,57 m in prima fila, 9,14 m nelle altre |
  | Lunghezza del foro | 22,15 m |
  | Borraggio («Collar») | **5,58 m** |
  | Altezza della carica di colonna | 13,65 m |
  | Altezza della carica di fondo | 3,00 m (?) |
  | Tappo inerte | 0,80 m |
  | Sottoperforazione | **−1,60 m**, cioè il foro si ferma sopra il fondo |
  | Esplosivo | ANFO |
  | Ritardi fra file | 0, 100, 125, 142, 165, 200, 242 ms |

- **[letto]** Tabella «Summary of Measured and Computed Results» (fig. 6). Velocità della faccia misurate in funzione della distanza dal piano superiore del gradone:

  | Distanza dal piano superiore | Velocità misurata | Velocità DMC | Velocità SABREX |
  |---|---|---|---|
  | 5,5 m | **12 m/s** | 12 m/s | 11 m/s |
  | 7,9 m | **19 m/s** | 18 m/s | – |
  | 10,4 m | **19 m/s** | 19 m/s | 17 m/s |
  | 12,8 m | **16 m/s** | 17 m/s | – |
  | 15,2 m | **14 m/s** | 16 m/s | 15 m/s |
  | 21,1 m | **4 m/s** | 4 m/s | – |

  La percentuale lanciata è il 29% secondo il rilievo, il 28% secondo DMC e il 30% secondo SABREX.
- **[letto]** Lo stesso testo dice che il modello SABREX calcola «the face velocities that control the shape of the muck profile … at three locations namely the crest, mid-face and toe». Cioè le tre quote considerate determinanti per la forma del cumulo sono **ciglio, metà faccia e piede**.
- **[letto]** Sequenza fisica descritta dagli autori: «The face does not move until the gas-generated cracks cause the rock to fail. Then the gas pressure … imparts a momentum to the rock, beginning with blocks at the free face and ending with rock at the back and base of the blast». In parole semplici: la faccia resta ferma finché le fessure aperte dai gas non fanno cedere la roccia; poi la pressione dei gas spinge prima i blocchi sulla faccia libera e per ultimi quelli sul retro e alla base della volata.
- **[letto]** Le velocità della faccia sono descritte come «sensitive to the drill pattern, the properties of the burden rock, and the available explosive energy excluding the portion being lost through stemming ejection or venting into open cracks». Dipendono quindi dallo schema di perforazione, dalla roccia e dall'energia che non si perde nell'espulsione del borraggio o nelle fessure aperte.

**El Aljibe (Almonacid de Toledo, Spagna)**

- **[seconda mano]** Herrero, Sanchidrián, Gómez e Segarra (ISEE) hanno ripreso **tre volate a 2000 fotogrammi/s**, con burden da **3,86 a 5,54 m** e gradone di **12–13 m**. Le velocità iniziali vanno da **4 a 17 m/s**. Il «tempo di risposta» è l'intervallo fra la detonazione e l'inizio del moto della faccia. Il modello analitico che ne ricavano spiega circa l'**87%** della variabilità — [OneMine, «Modeling of rock fragments trajectories ejected from blasting based on high-speed video analysis»](https://onemine.org/documents/modeling-of-rock-fragments-trajectories-ejected-from-blasting-based-on-high-speed-video-analysis).
- **[seconda mano]** La tesi di laurea magistrale di M. P. Franco García (Montanuniversität Leoben, 2022) ha trasformato le riprese in coordinate su un piano perpendicolare alla faccia, usando come riferimento sacchi rilevati in cava. Le conclusioni riportate dall'estratto:
  - la velocità iniziale più bassa si ha sia al ciglio sia al piede, «being slightly higher at the crest», cioè un po' più alta al ciglio;
  - i valori più alti stanno nella parte centrale del gradone;
  - a burden maggiore corrisponde velocità iniziale minore.

  Fonti: [Pure Leoben, scheda della tesi](https://pure.unileoben.ac.at/en/publications/video-analysis-of-the-blast-face-at-the-el-aljibe-quarry/); [PDF della tesi](https://pure.unileoben.ac.at/ws/portalfiles/portal/8834015/AC16513053.pdf), non letto perché oltre i 10 MB.
- **[seconda mano]** Bermejo Castro, Navarro Miguel, Sanchidrián e Segarra, «SPH Modelling of Rock Blasting: Calibration from Bench Face Movement Data» (EFEE, 10ª World Conference, Helsinki, 2019). La velocità della faccia vi è descritta come «a convex function of the target height, being maximum at about mid-height, decreasing towards the top and the floor of the bench»: massima circa a metà altezza, decrescente verso il piano superiore e verso il fondo. Il tempo di risposta della faccia è di **23–25 ms** — [oa.upm.es/64657](https://oa.upm.es/64657/); [PDF](https://oa.upm.es/64657/2/INVE_MEM_2019_319824.pdf), 403 a WebFetch.

**Altre fonti**

- **[seconda mano]** «Analysis of bench face movement in quarry blasting» (ResearchGate): la velocità al ciglio e al fondo «is usually smaller» rispetto alla parte centrale della faccia. In un caso di modellazione la velocità al piede è presa pari al **65%** di quella del bersaglio superiore. Il contesto di quel 65% non è verificato: potrebbe essere un'ipotesi di modello e non una misura — [ResearchGate 300395364](https://www.researchgate.net/publication/300395364_Analysis_of_bench_face_movement_in_quarry_blasting).
- **[seconda mano]** Floyd (ISEE 1988, cast blasting): una ripresa a circa **500 fotogrammi/s** permette di misurare il movimento iniziale della faccia, la traiettoria della roccia e le «differential face velocities» (le differenze di velocità fra punti della faccia), oltre alla velocità di sollevamento del terreno e a quella di espulsione del borraggio — [OneMine, «Increasing Cast Blasting Benefit…»](https://onemine.org/documents/increasing-cast-blasting-benefit-with-the-use-of-high-speed-motion-picture-photography-and-analysis).
- **[seconda mano]** Chiappetta, Dailey e Burchell, «The Use of High-Speed Motion Picture Photography in Blast Evaluation and Design» (ISEE 1989). Dalla ricerca esce solo il riassunto: nessun numero sulle velocità per quota — [OneMine](https://onemine.org/documents/the-use-of-high-speed-motion-picture-photography-in-blast-evaluation-and-design).

### Inferences

- **[dedotto]** Le stesse misure di Lee Ranch espresse come quota sopra il fondo e come frazione del massimo di 19 m/s:

  | Quota sopra il fondo | Frazione dell'altezza | Velocità rispetto al massimo |
  |---|---|---|
  | 18,3 m | 77% | 0,63 |
  | 15,9 m | 67% | 1,00 |
  | 13,4 m | 56% | 1,00 |
  | 11,0 m | 46% | 0,84 |
  | 8,6 m | 36% | 0,74 |
  | 2,7 m | 11% | 0,21 |

- **[dedotto]** Il massimo cade **subito sotto la testa della carica**, fra il 56 e il 67% dell'altezza, e non a metà esatta. Il punto più alto misurato (5,5 m dal piano superiore) coincide quasi con la base del borraggio (5,58 m): lì la velocità è già scesa al 63% del massimo. Il ciglio vero (0 m) non è stato misurato, ma sta interamente nella zona del borraggio, quindi ci si aspetta una velocità **più bassa di 12 m/s**.
- **[dedotto]** A Lee Ranch il piede è **volutamente confinato**: sottoperforazione negativa (il foro si ferma 1,6 m sopra il carbone per non danneggiarlo) e burden al piede maggiore del burden di progetto (6,10 m contro 4,88 m, lettura con incertezza). Il rapporto piede/massimo di **0,2** va quindi preso come caso di **piede trattenuto**, non come valore tipico. A El Aljibe la differenza piede–ciglio è descritta come «leggera»: con piede ben caricato il profilo è probabilmente meno sbilanciato.
- **[dedotto]** Le due serie di dati sono coerenti nel dire che la faccia **si incurva in avanti a pancia**: davanti alla colonna di carica avanza più in fretta, ciglio e piede restano indietro.

### Gaps

- Il profilo numerico per quota di El Aljibe (velocità di ciascun bersaglio, numero di bersagli per volata) **non l'ho letto**: sta nella tesi di Leoben (>10 MB, non scaricabile con WebFetch) e nell'articolo SPH (403). Sono i due documenti da procurarsi per primi.
- Non ho trovato nessuna misura **al ciglio esatto** (quota 0 m) con la velocità numerica.
- Non ho trovato nessuna misura per quota che confronti, nello stesso sito, sottoperforazione diversa, fori inclinati e verticali o borraggio diverso.
- Un riassunto di ricerca ha attribuito a «un caso di studio su calcare» la frase «la velocità della massa rocciosa aumenta con l'altezza del gradone», ma non ha indicato con certezza la fonte: **non la riporto come fatto**.

---

## 2. La parte alta della faccia si ribalta in avanti sulla parte bassa, oppure il piede scalza e la parte alta si affloscia? In quali condizioni?

### Takeaway
Nessuna fonte trovata descrive con parole esplicite il ribaltamento o la rotazione della parte alta, né lo scalzamento del piede con crollo del ciglio, sulla base di riprese. Quello che c'è va in due direzioni.

**(a) Il profilo di velocità misurato.** Parte medio-alta veloce e piede lento fanno **ruotare in avanti** la faccia attorno al piede, a pancia. Questa è una deduzione dai numeri. I modelli a elementi discreti riprodotti sul caso Lee Ranch mostrano un «curved front face», cioè una faccia che si incurva.

**(b) La letteratura di progetto.** Il piede si muove se è caricato e poco confinato. La sottoperforazione, fino a circa il 30% del burden, esiste per «aumentare la rottura e il movimento della parte bassa». Il primo segno di un burden eccessivo è al piede. I fori inclinati liberano il piede e riducono la sottoperforazione necessaria.

### Cited Findings

- **[letto]** Nella simulazione DMC di Lee Ranch: «a maximum packing angle of 30 degrees … allows a significant amount of dilatation … This setting supports a **curved front face** during the heaving process». Le istantanee del modello a 100 ms, 500 ms, 1,0 s e 7,0 s mostrano il fronte che si gonfia nella parte medio-bassa e il ciglio che resta indietro, poi scende. Attenzione: questa è una **simulazione** confrontata con il rilievo, non una ripresa — [SAND94-0292C](https://www.osti.gov/servlets/purl/10162263).
- **[seconda mano]** Hustrulid, cap. 4: i gradoni sono «typically subdrilled as much as 30% of the burden to increase the breakage and movement of this bottom region». L'effetto riguarda soprattutto il fondo, e «the first sign of excessive burden will be at the toe»: il primo segno di un burden eccessivo si vede al piede — [Scribd, Hustrulid cap. 4](https://www.scribd.com/doc/248995248/Hustralid-Ch-4).
- **[seconda mano]** Testo di riferimento sulla sottoperforazione: va dimensionata in modo che il punto in cui la detonazione raggiunge il regime stia **alla quota del piede o sopra**, così che il piede venga rotto e non resti confinato — [Slideshare, «blast design»](https://www.slideshare.net/SreedharSiddhu/blast-design2pdf).
- **[seconda mano]** Posizione contraria (Washington DNR, blasting workshop): «sub-drill is not a function of the burden … it is a function of the largest dimension in the blast geometry», cioè di solito della **spaziatura** — [DNR WA](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf).
- **[seconda mano]** In un caso di cast blast, i profili 3D della faccia mostrano che nei **15 m inferiori** (50 ft) il burden reale è maggiore di quello di progetto. Il motivo: il bulldozer aveva tagliato la parete bassa con un angolo meno ripido dell'escavatore. Gli autori osservano che un eccesso del genere può causare «poor face movement» — [coal.epubxp.com](https://coal.epubxp.com/i/791412/41/).
- **[seconda mano]** Auranen, «Inclined Hole Drilling»: i fori inclinati mettono l'energia contro il materiale da togliere invece che contro il piede. Ne derivano una migliore rimozione del piede, meno sottoperforazione, meno danno al gradone inferiore e un piano più regolare; la geometria del piede usa meglio l'onda d'urto riflessa — [Scribd](https://www.scribd.com/document/428853870/Inclined-Hole-Drilling).
- **[seconda mano]** Austin Powder, «Blasting over 40 feet of toe burden»: i fori inclinati sono efficaci dove c'è molto burden al piede (oltre **12 m**, 40 ft) o dove l'erosione della faccia impedisce di avvicinare la perforatrice. Molti cavatori però li temono per il rischio di proiezioni e per l'incertezza sull'angolo realmente perforato — [OSTI 433694](https://www.osti.gov/biblio/433694); [OneMine](https://onemine.org/documents/blasting-over-40-feet-of-toe-burden-a-case-study-to-outline-modern-planning-techniques).
- **[seconda mano]** Worsey (ISEE 1990): da riprese ad alta velocità su un gradone di **1,2 m** (4 ft) in dolomia, con borraggi di lunghezza diversa e tappi di controllo, risulta un forte **legame inverso** fra la velocità di espulsione del borraggio e il movimento della faccia. Più energia esce dal colletto, meno se ne muove nella faccia, quindi il borraggio governa la parte alta — [OneMine](https://onemine.org/documents/experimental-data-indicating-a-direct-link-between-the-rate-of-stemming-ejection-and-the-degree-of-rock-face-movement-in-bench-blasting).
- **[seconda mano]** OSMRE, Blaster's Training Module 3: la ripresa ad alta velocità serve a valutare «the movement or flexing of the face and top of the shot». Burden troppo grandi portano a frammentazione scadente, «toe problems» e vibrazioni eccessive — [OSMRE Module 3](https://www.osmre.gov/sites/default/files/inline-files/Module3_0.pdf).

### Inferences

- **[dedotto]** Con piede confinato (sottoperforazione nulla o negativa, burden al piede maggiore del burden di progetto, fori verticali su faccia inclinata) il profilo misurato produce una **rotazione in avanti**. La parte davanti alla colonna di carica si stacca a 15–19 m/s, il piede avanza a pochi m/s e il ciglio, nella zona del borraggio, resta indietro e **ricade** sul cumulo. È la forma «a pancia» che il modello DMC riproduce.
- **[dedotto]** Con piede ben caricato (sottoperforazione intorno al 30% del burden, carica di fondo, fori inclinati paralleli alla faccia) ci si attende che il piede **scalzi in avanti lungo il piano**. Allora la parte alta, che ha perso l'appoggio e sta nella zona del borraggio a bassa velocità, scende quasi verticalmente: è il crollo del ciglio. Nessuna ripresa trovata documenta questo secondo scenario con numeri: è una **deduzione** dalla logica di progetto delle fonti.
- **[dedotto]** Il borraggio lungo o efficace (Worsey) sposta energia verso la faccia, ma il ciglio resta comunque la zona meno spinta, perché sopra la testa della carica non c'è esplosivo.

### Gaps

- Nessuna descrizione testuale da riprese («the upper part topples», «the crest slumps», «the toe kicks out») è stata trovata nelle fonti accessibili. Probabilmente si trova in Chiappetta 1989, Floyd 1988 e nella tesi di Leoben, tutti non letti.
- Non ho trovato una regola quantitativa che leghi sottoperforazione, burden al piede o inclinazione del foro al rapporto fra velocità al piede e velocità massima.
- Il testo di Konya («Rock blasting and overbreak control») non è stato raggiungibile. Una sola citazione indiretta via FHWA: Konya e Walter (2003), dove i fori perpendicolari alla faccia richiedono «toe lifters» inclinati per mobilitare il piede — [FHWA ch. 3.4](https://www.fhwa.dot.gov/clas/ctip/context_sensitive_rock_slope_design/ch_3_4.aspx).

---

## 3. Rilievi prima/dopo (laser, fotogrammetria da drone, LiDAR): profilo del cumulo e del gradone rimasto, posizione del piede, abbassamento del ciglio

### Takeaway
Il rilievo prima/dopo per sezione trasversale si fa almeno dal 1992 (laser profiler a Lee Ranch). Oggi è prassi con drone e fotogrammetria: modelli del terreno prima e dopo, da cui si ricavano rigonfiamento, spostamento del cumulo, sezioni e «cast line» a partire dalla linea del piede.

**Non ho trovato nessuna fonte con valori numerici di abbassamento del ciglio in metri, né di avanzamento del piede, ricavati da rilievi prima/dopo.**

### Cited Findings

- **[letto]** Lee Ranch: gradone e fossa rilevati con Laser Profiler prima della volata; cumulo rilevato dopo nella stessa sezione, comprendente cumulo e parte della discarica. Il confronto con DMC è «relatively good, though there are some differences at the back of the blast and where the muck pile meets the spoil pile», cioè con scostamenti sul retro della volata e dove il cumulo incontra la discarica. Percentuale lanciata: **29%** dal rilievo. La fig. 5 sovrappone gradone rilevato, cumulo rilevato del 12/06/1992, previsione SABREX e cumulo DMC su una sezione lunga circa **110 m** — [SAND94-0292C](https://www.osti.gov/servlets/purl/10162263).
- **[letto]** SABREX: il profilo finale si ottiene aggiungendo un rigonfiamento proporzionale all'altezza dei blocchi caduti. Il fattore di rigonfiamento è **1,18**, ricavato dal rilievo. Il «Rock Absorption Factor», cioè la frazione di energia dei gas persa nella roccia, sta fra **0 e 20%** e qui è posto a 0,05. Questi fattori «can be determined through the study of high speed film and the surveyed muck pile profile» — [SAND94-0292C](https://www.osti.gov/servlets/purl/10162263).
- **[seconda mano]** Bamford et al. (2020, Remote Sensing 12(17):2801): fotogrammetria da drone prima e dopo la volata; i modelli del terreno servono a stimare il rigonfiamento e lo spostamento del cumulo — [PDF dynsyslab](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-rs20.pdf); [Crossref](https://api.crossref.org/works/10.3390%2FRS12172801).
- **[seconda mano]** Prassi commerciale (Strayos):
  - volo a **20–80 m** sopra il cumulo;
  - un punto a terra visibile in entrambi i rilievi;
  - «cast line» generata a partire dalla **linea del piede** del progetto.

  Pix4D descrive sezioni e volumi dal modello georeferenziato. Fonti: [Strayos help](https://help.strayos.com/portal/en/kb/articles/measuring-muckpile-shape-and-cast-with-muckpile-ai); [Pix4D](https://pix4d.com/supporting-blasting-operations-with-drones/).
- **[seconda mano]** Aitik (Marklund, Sjöberg, Ouchterlony, Nilsson): l'angolo effettivo della faccia del gradone risulta **più piatto** di quello di progetto, a causa del back-break provocato dalle volate al ciglio — [ACG, 16 Marklund](https://papers.acg.uwa.edu.au/d/708_16_Marklund/16_Marklund.pdf).

### Inferences

- **[dedotto]** Il back-break al ciglio è osservato abbastanza da appiattire **sistematicamente** l'angolo di scarpata (Aitik). Il ciglio quindi non solo ricade sul cumulo durante la volata: perde anche roccia **oltre** l'ultima fila.

### Gaps

- **Abbassamento del ciglio in metri, avanzamento del piede in metri, profilo del gradone rimasto dopo la volata**: nessun numero trovato. Le fonti di prassi (drone e LiDAR) parlano di volumi, rigonfiamento e cast, non di ciglio e piede.
- Il grafico della fig. 5 di Lee Ranch è una scansione capovolta e a bassa definizione: non ne ho estratto quote numeriche del cumulo per non inventarle.

---

## 4. Ruolo della sottoperforazione e del confinamento al piede nel muovere il piede (con sollevamento del piano superiore e borraggio)

### Takeaway
La sottoperforazione e la carica di fondo esistono per **rompere e muovere il piede**. Senza di esse, o con il piede confinato, il piede è la zona più lenta della faccia: **4 m/s contro 19 m/s** a Lee Ranch, dove il foro si fermava sopra il fondo.

Il piano superiore si gonfia e si solleva prima e più lentamente della faccia. Dati di seconda mano:
- inizio del rigonfiamento fra **1 e 60 ms** dalla detonazione;
- velocità di sollevamento vicino al colletto fra **2 e 37 m/s**;
- velocità di espulsione del borraggio fino a qualche centinaio di m/s.

### Cited Findings

- **[letto]** Lee Ranch: sottoperforazione **−1,60 m**, carica di fondo, burden al piede di circa 6,10 m contro un burden di 4,88 m. La velocità misurata a 2,7 m dal fondo è **4 m/s**, contro i 19 m/s della parte centrale — [SAND94-0292C](https://www.osti.gov/servlets/purl/10162263).
- **[seconda mano]** Sottoperforazione fino al **30%** del burden «to increase the breakage and movement of this bottom region» — [Hustrulid cap. 4](https://www.scribd.com/doc/248995248/Hustralid-Ch-4). Il criterio alternativo basato sulla spaziatura è in [DNR WA](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf).
- **[seconda mano]** Back-break e rimedi (DNR WA): il back-break e le proiezioni nascono quando le **ultime file** non sono controllate. I rimedi indicati:
  - ridurre il numero di file;
  - allungare il ritardo fra la penultima e l'ultima fila;
  - ridurre il burden di circa **0,3 m** (un piede).

  Fonte: [DNR WA](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf).
- **[seconda mano]** Piano superiore: per borraggi e burden tipici il rigonfiamento del piano superiore comincia fra **1 e 60 ms** dopo la detonazione. Le velocità di sollevamento attorno al colletto vanno da **2 a 37 m/s**. Il documento è una copia con errori di riconoscimento del testo: da verificare sull'originale — [Scribd, «Uso do Tampão Open Pit»](https://www.scribd.com/document/574827560/Uso-Do-Tampao-Open-Pit).
- **[seconda mano]** Lo stesso documento (Hammele, Atlas Powder) riporta velocità di espulsione del borraggio da circa **3 a 457 m/s** (da 10 a 1500 ft/s) — [Scribd](https://www.scribd.com/document/574827560/Uso-Do-Tampao-Open-Pit).
- **[seconda mano]** Floyd (ISEE 1988): dalla ripresa si ricavano la velocità di sollevamento del terreno, il confinamento del borraggio e la velocità di espulsione del borraggio — [OneMine](https://onemine.org/documents/increasing-cast-blasting-benefit-with-the-use-of-high-speed-motion-picture-photography-and-analysis).
- **[seconda mano]** Per la volata nel suo insieme è la **pressione dei gas**, non l'onda d'urto, a muovere la roccia di un gradone confinato — [Hustrulid cap. 4](https://www.scribd.com/doc/248995248/Hustralid-Ch-4).
- **[seconda mano]** Il tempo di risposta della faccia è di **23–25 ms**: [articolo SPH UPM 2019](https://oa.upm.es/64657/). Questo tempo è dello stesso ordine dell'inizio del rigonfiamento del piano superiore (1–60 ms).

### Inferences

- **[dedotto]** In ordine di tempo: il piano superiore comincia a gonfiarsi e il borraggio a uscire nei primi millisecondi; la faccia parte dopo circa 20–25 ms, prima davanti alla colonna e poi il resto; il piede, se confinato, parte ultimo e lento.
- **[dedotto]** La sottoperforazione e un burden al piede pari o inferiore al burden di progetto servono a portare la velocità al piede verso quella della colonna. Senza di esse il rapporto piede/massimo può scendere a circa 0,2, come a Lee Ranch.

### Gaps

- Non ho trovato una misura del sollevamento del piano superiore **in metri** (cupola), né della sua forma lungo la fila.
- Non ho trovato nessuno studio con riprese che confronti la velocità al piede **con e senza** sottoperforazione nello stesso sito.
