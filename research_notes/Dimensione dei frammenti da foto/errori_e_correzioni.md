# Errori e correzioni della misura della frammentazione da foto 2D

Nota di ricerca, solo la metà sul mondo. Marcature: **[letto]** = testo primario aperto e letto
(PDF scaricato ed estratto, o pagina letta); **[seconda mano]** = da risultati di ricerca, abstract
riportati da altri, o citazione dentro un altro articolo; **[dedotto]** = ragionamento mio sulle fonti.

Fonti primarie lette per intero o quasi:
- Maerz N.H., Zhou W. (1998), *Optical digital fragmentation measuring systems – inherent sources of
  error*, FRAGBLAST 2(4):415-431 — https://web.mst.edu/norbert/pdf/wiperr.pdf
- Maerz N.H., Zhou W. (1999), *Calibration of optical digital fragmentation measuring systems*,
  FRAGBLAST 6, pp. 125-130 — https://web.mst.edu/norbert/pdf/calpap.pdf
- Sanchidrián J.A., Segarra P., López L.M. (2006), *A Practical Procedure for the Measurement of
  Fragmentation by Blasting by Image Analysis*, Rock Mech. Rock Eng. 39(4):359-382 —
  https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download
- Latham J.-P., Kemeny J., Maerz N., Noy M., Schleifer J., Tose S., *A blind comparison between
  results of four image analysis systems using a photo-library of piles of sieved fragments*
  (anno di pubblicazione non nel testo; prova svolta ad agosto 1999 a Fragblast-6; citato altrove come
  2003) — https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc (letto tramite riassunto
  automatico: la tabella risultati era rovinata nell'estrazione, vedi avvertenze)
- Bamford T., Esmaeili K., Schoellig A.P. (2017), *Point-Cloud-Based Aerial Fragmentation Analysis
  for Application in the Minerals Industry*, arXiv:1703.01945 — https://arxiv.org/pdf/1703.01945
- Cardu M., Calzamiglia A. (2021), *Analysis of the techniques for assessing the features of
  blast-induced fragmentation in an open pit quarry*, EUROCK 2021, IOP Conf. Ser. 833:012121 —
  https://iris.polito.it/bitstream/11583/2929189/1/Open%20Access%20proceedings%20Journal%20of%20Physics_%20Conference%20series_Cardu%20and%20Calzamiglia.pdf
- MDPI Minerals 14(7):654 (2024), segmentazione dei frammenti con SAM confrontata con la delineazione
  manuale e con Split-Desktop — https://www.mdpi.com/2075-163X/14/7/654 (letto tramite riassunto
  automatico; titolo e autori non estratti)

Non aperti (rifiuto del sito, non del contenitore): Sanchidrián, Segarra, Ouchterlony, López (2009)
*On the accuracy of fragment size measurement by image analysis in combination with some distribution
functions*, Rock Mech Rock Eng 42:95-116, DOI 10.1007/s00603-007-0161-8 (Springer reindirizza al
login); la pagina WipWare `wipware.com/products/wipfrag/accuracy/` risponde **404**; il documento
OneMine sulla calibrazione «xP-fan» risponde **403**.

---

## 1. Sottostima dei fini: quanto è grande, come si corregge, che cosa deve dichiarare uno strumento manuale

### Takeaway
Il difetto dominante delle misure da foto è che i fini non si vedono (troppo piccoli per la
risoluzione, o caduti dietro i blocchi grossi): la curva esce **spostata verso il grosso e più
uniforme del vero**, con errori sul x50 che arrivano a circa il **50%** per una volata tipica
(Rosin-Rammler n≈1). Tutti i sistemi professionali lo correggono con un **parametro calibrato su una
setacciatura** (fines factor in Split, calibrazione Rosin-Rammler in WipFrag) o estrapolando la coda
fine con una funzione; senza calibrazione la parte di curva sotto il «fines cut-off» non è una misura.

### Cited Findings
- **Due cause dei fini nascosti**: le particelle piccole sono sotto la risoluzione utile di una
  singola immagine, oppure sono cadute «in and behind the larger particles». L'effetto tipico è
  sovrastima della dimensione media e sottostima della variabilità, tanto più grave quanto più la
  distribuzione è assortita; l'errore è **sistematico**. [letto] —
  [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- «By far the greatest error in optical systems is a result of the consequence of "hidden fines"».
  [letto] — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- **Finestra di campionamento** come «filtro passa-banda»: in pratica passa-basso, perché si inquadra
  in modo da contenere il blocco più grande. Una singola immagine funziona meglio entro **un ordine di
  grandezza** (blocco massimo ≤ 10× il minimo); limite teorico circa **due ordini** (100×). [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Ordine di grandezza dell'errore**: da molto piccolo per materiale vagliato e scalpato fino a
  «an error of about **50% in the D50** in the case of typical blast fragmentation with a Rosin-Ramler
  slope (N) of about 1.0». [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- Le tre soluzioni di Maerz: (1) usare i valori così come sono, **solo per confronti relativi**
  (errore assoluto grande, errore relativo basso perché sistematico); (2) calibrazione empirica, che
  secondo l'esperienza WipFrag dipende **solo dalla forma della distribuzione** (n di Rosin-Rammler);
  (3) «zoom-merge»: foto a scale diverse fuse in un'unica analisi. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **WipFrag, tre correzioni dei fini**: correzione analitica dentro l'«unfolding» stereologico (tiene
  conto della minore probabilità che un frammento fine venga intercettato), efficace solo per
  distribuzioni moderatamente assortite, **al meglio intorno a n≈2,5**; zoom-merge, affidabile ma
  macchinoso; calibrazione empirica Rosin-Rammler con due fattori `xc_adjust` e `n_adjust`, ricavati
  setacciando un campione analizzato in parallelo, «the most effective way to include the correct
  weight of fines». [letto] — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- Calibrazione di laboratorio su sette distribuzioni di calcare frantumato (n = 0,5 · 0,75 · 1,0 ·
  1,25 · 1,5 · 2,0 · 3,0; 4 kg ciascuna, massimo 25,4 mm; blocco comune più grande ≈ 1/10 della
  larghezza dell'immagine; nessun editing manuale): tendenza centrale accurata **senza calibrazione per
  n fra 1,0 e 3,0**; **sovrastima significativa della dimensione caratteristica a n = 0,75**;
  distribuzioni con n più basso «may be difficult to analyze»; `n_adjust` funzione lineare del vero n.
  Per le volate in scala reale la setacciatura dà **n fra 0,75 e 1,75**, cioè proprio la zona
  difficile. [letto] — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- Per scegliere la calibrazione serve una stima del vero n: a occhio confrontando con foto-tipo, con
  una formula che stima n dai parametri di volata (burden, diametro, spaziatura, deviazione dei fori,
  lunghezze di carica, altezza del gradone; il testo la attribuisce a Ryan), o automaticamente dal n misurato
  (l'errore su n è sistematico). La scelta visiva accurata dà errori minori di quella automatica.
  [letto] — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- **Split: fines factor**. Parametro di calibrazione che «roughly, accounts for the material smaller
  than the resolution of the image»; **100%** di base, **<100%** se i fini sono sopravvalutati,
  **>100%** se sono nascosti. L'area dei fini = somma delle particelle sotto il **fines cut-off**
  (ricavato dai picchi dell'istogramma dei volumi) + area delle «macchie di fini» marcate × fines
  factor. Per la coda fine Split usa l'opzione «best fit» fra **Schuhmann e Rosin-Rammler**. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- Calibrazione del fines factor in una cava di calcare (El Alto): campione di volata setacciato
  (frazioni 800–110, 110–48, 48–20, <20 mm, pesate su camion), poi fotografato alla tramoggia; Swebrec
  adattato alla setacciatura fino a 4 mm (R² = 0,998). Scarto quadratico medio relativo fra Split e
  setacciatura su 14 punti da 750 a 4 mm: **0,134 · 0,081 · 0,050 · 0,081** per fines factor
  **130 · 120 · 110 · 100%** → scelto **110%**. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- In quello studio la risoluzione era **5,4 mm/pixel** (foto alte 576 pixel), la risoluzione ottica
  utile circa **50 mm**, e il fines cut-off sulle foto variava **da 52 a 108 mm (media 82, d.s. 16)**:
  sotto quella soglia la curva è estrapolazione. La coda fine sotto 14 mm è stata presa dalla
  setacciatura e «agganciata» alle altre volate, sull'ipotesi (Moser) che la forma della coda fine sia
  una caratteristica della roccia. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- L'opzione automatica «autofines» di Split è stata **spenta** «as large errors are committed using
  it». [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- Il fines factor non può tenere conto della **segregazione per gravità**: con molti fini naturali la
  superficie può sovra-rappresentarli (coprono i blocchi) o sotto-rappresentarli (scendono sotto);
  servirebbero più calibrazioni e un fattore variabile, a prezzo di più soggettività. [letto, che
  cita Latham et al. 2003 = seconda mano per quella frase] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- Split: le particelle sotto circa **16 pixel quadrati** non si delineano in modo affidabile e
  vengono raggruppate come fini; la correzione dei fini di Split è basata sull'estrapolazione della
  curva di Schuhmann (Kemeny 1999). [seconda mano] — risultati di ricerca su manuale Split-Desktop
  (Scribd, https://www.scribd.com/doc/285742292/Split-Desktop-Manual) e sul
  [blind comparison](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- Sanchidrián et al. 2009 (abstract riportato): l'errore massimo a una data dimensione dipende
  soprattutto dal suo rapporto col **fines cut-off (FCO)**; sopra l'FCO, con calcolo calibrato a
  volume o superficie, errore massimo **circa 30%**; sotto l'FCO solo il calcolo calibrato a volume
  resta intorno al 30% fino a circa **un quarto dell'FCO**; sotto **0,2×FCO** gli errori massimi
  «approach or exceed 100%». [seconda mano] —
  [Springer, DOI 10.1007/s00603-007-0161-8](https://link.springer.com/doi/10.1007/s00603-007-0161-8)
- Caso italiano (calcare, Nord Italia, Split-Desktop, moneta da 0,50 € come scala): «the curve is
  reliable up to a lower limit defined by the fines cut off», qui **32,5 mm**; massimo trovato
  219,5 mm. Il fines cut-off va scelto in base a roccia e alla «capacità/possibilità di isolare i
  grani più fini». [letto] —
  [Cardu & Calzamiglia 2021](https://iris.polito.it/bitstream/11583/2929189/1/Open%20Access%20proceedings%20Journal%20of%20Physics_%20Conference%20series_Cardu%20and%20Calzamiglia.pdf)
- Esiste una proposta recente di calibrazione «xP-fan» per la regione fine, motivata dai limiti della
  calibrazione Rosin-Rammler tradizionale nel rappresentare la parte fine. [seconda mano; documento
  non aperto, 403] —
  [OneMine](https://onemine.org/documents/novel-xp-fan-calibration-for-better-fine-fragment-detection-in-optical-granulometry)

### Inferences
- [dedotto] Uno strumento **manuale e non calibrato** su setacciatura ha esattamente la posizione
  della «soluzione 1» di Maerz: la curva grezza vale per **confronti fra volate fotografate nello
  stesso modo**, non come granulometria assoluta. Qualunque fines factor o estrapolazione applicati
  senza una setacciatura di quel sito sono un'**ipotesi**, non una correzione.
- [dedotto] Lo strumento dovrebbe dichiarare: (a) il **più piccolo frammento delineato** (o un fines
  cut-off esplicito) in mm reali; (b) che la parte di curva sotto quella soglia è **estrapolata** con
  quale funzione (Rosin-Rammler, Swebrec, Schuhmann) o **non mostrata**; (c) il rapporto fra blocco
  massimo e minimo misurati, perché oltre circa 10:1 Maerz indica il degrado; (d) che x20/x10 e i
  passanti sotto il cut-off non sono misure. I percentili sopra il cut-off (x50, x80) sono quelli che
  la letteratura considera difendibili (≈30% dopo calibrazione, secondo l'abstract 2009).
- [dedotto] Il verso dell'errore non calibrato è noto (x50 troppo grande, n troppo alto): una frase
  onesta è «probabilmente più grossolana e più uniforme del vero», non un intervallo simmetrico.

### Gaps
- Testo completo di Sanchidrián et al. 2009 non letto (Springer chiuso): mancano le tabelle per
  sistema e per funzione, e se x50/x80 cadano sopra o sotto il cut-off nei casi di cava.
- Nessun numero di Kemeny/Split Engineering letto di prima mano sull'entità tipica del fines factor
  nelle volate (solo il 110% di El Alto).
- Pagina accuratezza di WipWare non disponibile (404).

---

## 2. Sovrapposizione / occlusione e «unfolding» (passaggio 2D → 3D)

### Takeaway
Misurare frammenti parzialmente coperti **sottostima** la dimensione (Maerz: circa **−28%** sul
diametro medio); la correzione stereologica di WipFrag (unfolding per probabilità geometrica) l'ha
riportata a **+6%** in laboratorio. Nella misura pratica di una volata questo errore va in verso
opposto a quello dei fini nascosti e i due si compensano solo in parte: l'effetto netto tipico resta
una **sovrastima**. Esiste anche un bias di forma (la foto vede asse maggiore e intermedio, il setaccio
intermedio e minore) che da solo vale circa **+26%** in un caso idealizzato.

### Cited Findings
- **Esperimento sulla sovrapposizione**: calcare grigio frantumato vagliato, **3.588 frammenti**
  misurati uno per uno senza sovrapposizione → diametro medio **10,5 mm**; in un cumulo con
  sovrapposizione parziale, non corretto → **7,6 mm** (**−28%**); con la trasformazione di unfolding
  standard di WipFrag → **11,1 mm** (**+6%**). La trasformazione, basata su probabilità geometrica
  (Maerz 1996a), presuppone che la natura e il grado della sovrapposizione siano più o meno costanti.
  [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Modello di unfolding sbagliato**: l'errore dovuto a un modello meno accurato è «most likely
  slight» rispetto agli altri ed è **sistematico** (sovra- o sottostima di una proporzione fissa),
  quindi eliminabile con calibrazione empirica. Cunningham (1996b) ha sostenuto che l'unfolding non sia
  necessario e che per i confronti bastino le misure 2D. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Giacitura del frammento (fragment lay)**: con blocchi anisotropi che tendono a giacere piatti, la
  foto misura **asse maggiore e intermedio**, il setaccio **intermedio e minore**. Simulazione su 8
  ellissoidi ideali (rapporti da 1:1:1 a 2:3:3): errore del setaccio per singolo blocco fino a
  **±67%**, della foto fino a **+67%**; mediati, gli errori del setaccio si annullano mentre la foto
  **sovrastima in media del 26%**. Correggibile con calibrazione se la forma è costante. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Effetto netto**: la sovrapposizione rende le misure grezze troppo piccole, i fini non visti
  troppo grandi; «the net effect is typically a measurement that is too large»; di conseguenza
  «accuracy for optical systems can be achieved only by using calibrated solutions». [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- Sanchidrián 2006 conferma che la calibrazione su setacciatura confronta due misure con limiti
  propri: la foto vede diametri lungo e intermedio, il setaccio intermedio e corto, e la foto porta
  gli errori di un'analisi 2D come la sovrapposizione. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- WipWare stessa (per bocca dell'inventore, nel confronto cieco): «WipFrag requires multiple images
  for a 3D size analysis». [letto, via riassunto] —
  [Latham et al., blind comparison](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- Le misure da nuvola 3D (filone Thurley, Luleå/LKAB) affrontano la sovrapposizione **classificando i
  frammenti interamente visibili** (es. regressione logistica) prima di misurarli; l'errore da
  particelle parzialmente visibili è indicato come fonte principale di bias. [seconda mano] —
  risultati di ricerca: [avhandlingar.se (tesi pellet Luleå)](https://www.avhandlingar.se/avhandling/874b8a9b77/),
  [LKAB Kiruna, Thurley coautore](https://openpolar.no/Record/ftluleatu:oai:DiVA.org:ltu-31127)
- Studio con SAM (2024): i blocchi piccoli possono sfuggire e «overlaps or shading between small
  blocks» producono maschere più grandi; x10–x50 si scostavano dalla delineazione manuale. [letto, via
  riassunto] — [MDPI Minerals 14(7):654](https://www.mdpi.com/2075-163X/14/7/654)

### Inferences
- [dedotto] In uno strumento manuale l'operatore tende a tracciare il **contorno visibile**, non
  quello presunto del blocco intero: è esattamente il caso «non corretto» di Maerz (−28% sul medio in
  quel materiale). Se lo strumento non applica alcun unfolding, deve dirlo: le sue dimensioni sono
  **dimensioni apparenti in proiezione**, non diametri di setaccio né volumi.
- [dedotto] Poiché la sovrapposizione abbassa e i fini nascosti alzano, nessuno dei due errori si può
  dichiarare da solo come «il» verso dell'errore di una misura manuale non calibrata: la frase onesta è
  che il verso netto dipende dall'assortimento (nella letteratura su volate di solito è una
  sovrastima).
- [dedotto] Il fattore +26% di forma e il −28% di sovrapposizione sono numeri di laboratorio su ghiaia
  e frantumato vagliato: non vanno trasferiti come costanti a una volata.

### Gaps
- Gli articoli di **Maerz 1996a** (metodi di unfolding) e di **Kemeny** sull'unfolding/conversione
  area→volume di Split non sono stati aperti: nessuna formula né numero di prima mano.
- La tesi di **Thurley** (Monash 2002) e il lavoro 2008 sulla classificazione dei frammenti
  interamente visibili non sono stati letti: manca la stima numerica del bias da sovrapposizione
  misurato con dati 3D.

---

## 3. Prospettiva, pendenza del cumulo, angolo della camera, una o due scale, buona pratica di ripresa

### Takeaway
Tutti i sistemi assumono che la superficie fotografata sia **un piano perpendicolare all'asse ottico**
e che l'oggetto di scala **giaccia su quel piano**. Un cumulo inclinato o non piano viola entrambe le
ipotesi; le correzioni sono: fotografare ortogonale, usare teleobiettivo, rotazione geometrica, oppure
**due scale (in alto e in basso) con variazione lineare** fra le due, come fa Split. La posizione
dell'oggetto di scala cambia il risultato perché il cumulo non è piano. Buona pratica raccolta: luce
uniforme e diffusa ma con ombre fra i blocchi, niente bagnato, molte foto (≈20 per volata), blocco
comune più grande ≈1/10 della larghezza dell'immagine.

### Cited Findings
- Un'immagine senza distorsione prospettica richiede l'asse della camera **perpendicolare a una
  superficie più o meno piana**; gli errori nascono da ripresa obliqua o da superficie non piana.
  Soluzione migliore: ripresa ortogonale; gli errori di prospettiva sono «dramatically reduced» con
  **teleobiettivo**; WipFrag offre una rotazione geometrica per obiettivi corti, che su carta
  millimetrata rimuove l'errore, ma nella realtà **un lato dell'immagine ha scala e risoluzione
  diverse** e può essere troppo poco risolto. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- In Split-Desktop la scala si fissa tracciando un oggetto di scala «assuming that the spherical
  scale object lies on the rock pile surface and that the surface is planar»; in alternativa si può
  impostare una scala **uniforme** oppure **una in alto e una in basso** nell'immagine, «assuming that
  the scale changes linearly from top to bottom». [letto] —
  [Bamford et al. 2017](https://arxiv.org/pdf/1703.01945)
- La **posizione dell'oggetto di scala** influisce sull'accuratezza perché il cumulo è assunto piano
  «which is rarely the case»; posizioni diverse danno approssimazioni piane migliori o peggiori, quindi
  il posizionamento manuale è una fonte d'errore (attribuito ad Akyıldız & Hüdaverdi 2017). Mettere
  fisicamente la scala sul cumulo espone il tecnico a roccia instabile ed esplosivo non detonato.
  [letto; il risultato di Akyıldız = seconda mano] — [Bamford et al. 2017](https://arxiv.org/pdf/1703.01945)
- Nei dieci voli ripetuti con una sola sfera di scala da 60 mm al centro, la scala calcolata dalla
  nuvola di punti (che non assume il piano) ha dato un errore in norma 2 **migliore del 6%** e una
  dispersione minore della scala singola, attribuita a una scala più rappresentativa su tutta
  l'immagine; la camera era inclinata a **83°** (il più possibile verso il basso), come suggerito dal
  software. [letto] — [Bamford et al. 2017](https://arxiv.org/pdf/1703.01945)
- Pratica Split riportata in un caso italiano: foto di alta qualità e **non modificata**, «almeno una
  (meglio due)» riferimenti dimensionali, **nessuna distorsione**, luce **uniforme** (né flash che
  brucia né zone scure). [letto] —
  [Cardu & Calzamiglia 2021](https://iris.polito.it/bitstream/11583/2929189/1/Open%20Access%20proceedings%20Journal%20of%20Physics_%20Conference%20series_Cardu%20and%20Calzamiglia.pdf)
- In WipFrag (uso recente) la scala si dà indicando la lunghezza di **fino a due righelli** nel
  fotogramma. [seconda mano] — [arXiv 2602.11082](https://arxiv.org/pdf/2602.11082)
- Studio SAM 2024: scala con penna rossa (13,7 × 1,8 cm) e torcia (16 × 2,6 cm), **distanza costante
  di 1 m**, ripresa dall'alto e perpendicolare «whenever possible»; l'errore di prospettiva non è
  quantificato. [letto, via riassunto] — [MDPI Minerals 14(7):654](https://www.mdpi.com/2075-163X/14/7/654)
- **Luce**: gli algoritmi si basano sulle ombre fra i blocchi; luce troppo piatta (cielo coperto) →
  ombre deboli; luce radente e direzionale → ombre troppo forti che coprono i blocchi piccoli; per
  applicazioni critiche luce artificiale costante. **Colore e tessitura**: rocce chiare si delineano
  meglio; rocce multicolori, screziate o con vuoti confondono («disintegration and fusion»); bagnato e
  lavato esaltano le differenze di colore, mentre un velo di polvere aiuta. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Scala d'osservazione**: per la calibrazione, blocco comune più grande ≈ **1/10 della larghezza
  dell'immagine**; quando la scala d'osservazione si allontana da quella di riferimento, peggiora
  l'accuratezza relativa. Precisione: discriminazione minima **8%** con una foto sola, **2%** con 10
  foto replicate. [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf);
  [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- **Campionamento**: per Maerz è l'errore **più grande di tutti** (segregazione nel cumulo: il
  materiale scaricato è più grosso all'inizio, i grossi rotolano più lontano, i fini scendono negli
  interstizi), impossibile da quantificare in generale. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Quante foto**: a El Alto, da 40 foto di una volata si sono estratti gruppi casuali. Errore su x50
  rispetto alle 40: con **20 foto 4% e 3%**; con 10 foto **2% e 9%**; con 5 foto **28% e 2%**; con 2
  **36% e 5%**; con **1 foto 118% e 51%**. «If less than 10 photos are considered, the errors may
  increase strongly, especially in x50». Con d.s. ipotizzata del 25% su x50, 20 foto danno un
  intervallo di confidenza al 95% del **16%** della media. 20 foto ≈ **12%** del materiale del
  cumulo. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- Scarto manuale delle foto con qualità scarsa, luce irregolare o **tramoggia mezza vuota** («this
  has an influence on the distance between the camera and the material, hence on the scale»): in
  alcune volate **più di metà** delle foto è stata eliminata; scarto automatico degli outlier con la
  mediana delle deviazioni assolute (MAD) dei ln x50 per foto. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- Nel confronto cieco dei quattro sistemi le foto erano state scattate «perpendicular to the surface
  of the pile» e gli autori avvertono che la superficie può non rappresentare tutto il vassoio per la
  segregazione gravitativa. [letto, via riassunto] —
  [Latham et al., blind comparison](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)

### Inferences
- [dedotto] **Una scala** dà un rapporto mm/pixel giusto solo **nel punto e alla profondità** dove sta
  l'oggetto; su un fronte di cumulo inclinato la parte alta della foto è più lontana (o più vicina) e i
  blocchi lì risultano sottostimati (o sovrastimati) in proporzione al rapporto delle distanze. **Due
  scale** (in alto e in basso) permettono il gradiente lineare di Split: è la forma minima per un
  piano inclinato, ma non corregge un cumulo curvo o a gradini.
- [dedotto] Uno strumento manuale con due scale dovrebbe **mostrare la discordanza** fra le due (mm per
  pixel in alto contro in basso): se è grande, la foto è obliqua o il cumulo non è piano, e quella è
  un'informazione da dare all'utente, non da nascondere in una media.
- [dedotto] Le cifre di Sanchidrián sul numero di foto si applicano allo strumento manuale tanto
  quanto a uno automatico: una foto sola può sbagliare x50 di oltre il 100%. Un risultato da una foto
  andrebbe etichettato come **misura di quella superficie**, non della volata.

### Gaps
- Non ho trovato un numero pubblicato e letto per l'**errore in funzione dell'angolo di ripresa** o
  della pendenza del cumulo (es. «a 30° di obliquità l'errore su x50 è X%»). Maerz mostra la
  correzione solo su carta millimetrata.
- La guida WipWare «Sampling and Analysis Guide» (sezione «What is a suitable scale device?») è su
  Scribd e non è stata letta.
- Akyıldız & Hüdaverdi 2017 (effetto della posizione della scala) non aperto.

---

## 4. Accuratezza rispetto alla setacciatura: automatico contro delineazione corretta a mano

### Takeaway
Senza calibrazione i sistemi storici davano un x50 circa **1,5 volte** il vero (Split, WipFrag) e
circa **2 volte** (FragScan) in un confronto industriale; con calibrazione su setacciatura si scende a
pochi punti percentuali su materiale controllato e a circa **±30%** come inviluppo accettato per
l'analisi 2D industriale. La delineazione **automatica non corretta** sovrastima x50 (Maerz: fino a
**+33%**); la **correzione manuale** avvicina molto la curva alla setacciatura sopra il fines cut-off,
ma introduce soggettività che esplode sotto il cut-off (fra due operatori **4%** a 63 mm, **45%** a
4 mm).

### Cited Findings
- **Automatico contro rete corretta a mano (WipFrag)**: su ghiaia gialla −3/8″, confrontando una rete
  «near perfect manually edited» con reti automatiche a parametri diversi, le automatiche
  **sovrastimavano D50 fino al 33%** e **sottostimavano la pendenza (variabilità) fino al 34%**;
  scegliendo con giudizio la rete automatica più rappresentativa, **17% e 9%**. [letto] —
  [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- **Automatico contro auto+manuale (Split)**, su nastro trasportatore fermo, campione di 60 cm
  setacciato: la curva auto+manuale «is quite close» alla setacciatura, quella automatica «well
  below» (più grossa): l'automatico scambia le macchie di fini per frammenti → mediana più grande,
  distribuzione più uniforme, meno fini. «Manual correction of the automatic delineation is required in
  order to have reliable fragmentation results». [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- **Che cosa corregge l'editing manuale**: soprattutto i grossi **sovra-divisi** e le **zone di fini**
  da marcare, che sono «the main causes of the tendency of digital image analysis software to give
  more uniform distributions» (Ouchterlony 2003). Tempo: circa **20 minuti per foto**, quasi tutto
  per correggere la delineazione. [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- **Editing dettagliato (≈2 ore, particella per particella) contro editing rapido**, su due foto:
  differenze di passante circa **3% a 63 mm**, **10% e 27% a 4 mm** (ma 4 mm è molto sotto la
  risoluzione ottica di 50 mm). [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- **Due operatori sulle stesse 20 foto**: curve molto simili sopra **88 mm**; fines cut-off delle foto
  100 e 78 mm; errore relativo **4% a 63 mm** (ultimo punto sopra la risoluzione), **45% a 4 mm**.
  «The precise identification and delineation of patches of fines and fine particles is difficult
  not only for the image analysis software but also for the human eye». [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- **Verifiche WipFrag contro setacciatura**: frantumato calcareo medio, **<10% su D50 senza
  calibrazione**; ghiaia gialla, **+20% senza** e **entro 4% con** calibrazione (n = 3,0); prove di
  campo per lo US Bureau of Mines, D50 **entro 2–16%** dei vagliati «when adjustments were made for
  missing fines»; prove Noranda (Liu & Tran 1996, solo automatico, nessun intervento dell'operatore):
  WipFrag grezzo il più vicino, e con curva di calibrazione standard **entro 2%** su D50 (n = 1,5).
  [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- Le stesse prove Noranda, riportate nel confronto cieco: Split e WipFrag davano un 50% passante
  **circa 1,5 volte** il vero, FragScan **circa 2 volte** (valori grezzi). [letto, via riassunto;
  dato originale = seconda mano] —
  [Latham et al., blind comparison](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- **Confronto cieco a quattro sistemi** (FragScan, PowerSieve, Split, WipFrag): 10 foto da una
  libreria di 72 cumuli artificiali di calcare setacciato (vassoio 71,5 × 41,5 cm, 30–40 kg, Sc di
  riferimento 20–65 mm, n 0,5–1,75); stessa immagine 640×480 a tutti. Split: correzioni dell'operatore
  **<5 minuti per immagine** e correzione dei fini del 10% o 30%; WipFrag: editing di «pochi minuti» e
  correzione standard; FragScan e PowerSieve: nessuna correzione dei fini. FragScan «consistently
  predicts a more uniform range of sizes», pari a un aumento di n **fra 1 e 1,5**. Conclusione: «It
  would be unwise to single out particular systems»; la calibrazione specifica del sito è
  «invariably recommended» dagli inventori ma è «an unrealistic luxury for many users». ⚠️ La tabella
  dei risultati (R² ed errore standard su n e Sc) era rovinata nell'estrazione e l'assegnazione delle
  colonne è incerta: non riportarne i numeri senza riaprire l'originale. [letto, via riassunto] —
  [Latham et al., blind comparison](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- **Inviluppo d'errore**: Bamford et al. usano «the accepted maximum error envelope of **30%**
  recommended by [Sanchidrián et al. 2009] for industry standard 2D image analysis»; nelle loro 10
  prove di laboratorio (Split-Desktop, fines factor calibrato su setacciatura) i residui erano
  **<10%**. [letto] — [Bamford et al. 2017](https://arxiv.org/pdf/1703.01945)
- Bamford et al. (citati nello studio SAM): errore di dimensione entro **±25%** su X50, X80 e Xmax, con
  metà dei casi entro ±10%. [seconda mano] — [MDPI Minerals 14(7):654](https://www.mdpi.com/2075-163X/14/7/654)
- **Delineazione manuale come riferimento** nello studio SAM 2024: la segmentazione automatica
  confrontata con quella manuale dà R² **0,970** su X50 e **0,991** su X80; x10–x40/x50 si scostano di
  più; su Split-Desktop gli autori riportano x10–x40 sotto il vero per sotto-segmentazione, x50–x90
  con sovra-segmentazione e x100 sottostimato. ⚠️ Una cifra di MAE nelle conclusioni (0,936 / 6,154) è
  in contraddizione con un'altra sezione: da verificare prima di usarla. Nota di metodo: qui il
  «vero» è la delineazione **manuale**, non la setacciatura. [letto, via riassunto] —
  [MDPI Minerals 14(7):654](https://www.mdpi.com/2075-163X/14/7/654)
- Sanchidrián et al. 2009 (abstract): ≈30% di errore massimo sopra il fines cut-off con calibrazione;
  ≥100% sotto 0,2×FCO. Citato in seguito come «ragionevolmente accurato per le dimensioni grandi
  (errore <30%), inaffidabile per i fini». [seconda mano] —
  [Springer](https://link.springer.com/doi/10.1007/s00603-007-0161-8)

### Inferences
- [dedotto] Gli studi «auto+manuale» di Split ed WipFrag sono i più vicini a uno strumento di
  delineazione **interamente manuale**: dicono che l'occhio umano corregge bene i grossi e
  l'iper-segmentazione, e male i fini. Quindi una misura manuale può difendere x50/x80 **se stanno
  sopra il fines cut-off**, e non può difendere x10/x20.
- [dedotto] Nessuno dei numeri «entro 2–4%» vale per una misura manuale non calibrata su una volata:
  sono stati ottenuti su materiale vagliato di laboratorio o con calibrazione su setacciatura. Il
  numero onesto da avere in mente per una misura manuale ben fatta, con più foto, è l'ordine del
  **±30%** su x50/x80, e peggio con una foto sola.
- [dedotto] La variabilità fra operatori (4% sopra il cut-off, 45% sotto) suggerisce di dichiarare
  **chi** ha delineato e di non confrontare valori sotto il cut-off tra operatori diversi.

### Gaps
- Non ho trovato uno studio che confronti una delineazione **solo manuale** (senza rete automatica di
  partenza) con la setacciatura di una volata vera; gli studi trovati sono «auto + correzione manuale»
  o manuale come riferimento per un algoritmo.
- Tabelle per sistema di Sanchidrián 2009 non lette.

---

## 5. Come etichettare il risultato: stima contro misura; norme e linee guida

### Takeaway
Non ho trovato **nessuna norma** (ISO, ASTM, EN) per la granulometria di volata da foto. La
letteratura primaria però è concorde nel linguaggio: senza calibrazione su setacciatura i risultati
valgono per **confronti relativi** fatti nello stesso modo; l'accuratezza assoluta richiede una
calibrazione di sito; la parte sotto il fines cut-off non è misurata; e nemmeno il sistema calibrato
può verificare la propria accuratezza volata per volata.

### Cited Findings
- «Errors should not be thought of as "mistakes" but as a measure of the variability between the
  measured results and the "true" value»; il «vero» è definito di fatto dalla setacciatura, che ha i
  suoi errori. [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- «What you see is what you get»: un sistema da immagini misura solo ciò che sta nell'immagine; «if
  an appropriate image of an assemblage of rock cannot be taken, accurate measurements should not be
  expected». [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- Livello d'errore accettabile secondo l'uso: per una specifica di aggregato (curva stretta) l'errore
  da cumulo sovrapposto «most likely» supera il tollerabile; per scogliera/armourstone si accettano
  errori più grandi perché non c'è alternativa; per le volate «some degree of error is acceptable»; e
  quando si confrontano due volate o si segue un frantoio nel tempo «the absolute error is not
  important». [letto] — [Maerz & Zhou 1998](https://web.mst.edu/norbert/pdf/wiperr.pdf)
- «When imaging systems are used for the purposes of comparison, e.g. over time, between two blast
  designs, etc., the uncorrected imaging results may be used, ignoring the hidden fines problem».
  [letto] — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- Anche con calibrazione su setacciatura, «it is not possible to check the accuracy of the system in
  each particular blast»; per la maggior parte delle applicazioni può bastare che il sistema
  «respond to changes in the fragmentation consistently». La calibrazione serve «to obtain
  **moderately reliable** fragmentation values». [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- Prova di coerenza senza setacciatura usata da Sanchidrián: su 35 volate, x80, x50 e x20 calano
  all'aumentare dei fini naturali come atteso; la dispersione cresce verso le dimensioni piccole.
  [letto] —
  [Sanchidrián et al. 2006](https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download)
- La curva «is reliable up to a lower limit defined by the fines cut off». [letto] —
  [Cardu & Calzamiglia 2021](https://iris.polito.it/bitstream/11583/2929189/1/Open%20Access%20proceedings%20Journal%20of%20Physics_%20Conference%20series_Cardu%20and%20Calzamiglia.pdf)
- La calibrazione di sito è «invariably recommended by the system inventors» e insieme
  «an unrealistic luxury for many users»; i risultati dipendono dall'obiettivo d'uso. [letto, via
  riassunto] — [Latham et al., blind comparison](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- L'inviluppo del **30%** è presentato come «accepted maximum error envelope … for industry standard
  2D image analysis», attribuito a Sanchidrián et al. 2009: è la cosa più vicina a una soglia
  condivisa che ho trovato, ma è una raccomandazione di un articolo, non una norma. [letto per la
  citazione; contenuto 2009 = seconda mano] — [Bamford et al. 2017](https://arxiv.org/pdf/1703.01945)
- Lo studio SAM dichiara fra i limiti che la superficie è assunta rappresentativa dell'intero cumulo,
  cosa che «may not always hold true». [letto, via riassunto] —
  [MDPI Minerals 14(7):654](https://www.mdpi.com/2075-163X/14/7/654)

### Inferences
- [dedotto] Etichetta difendibile per una misura manuale non calibrata: **«stima della distribuzione
  delle dimensioni apparenti dei frammenti visibili in superficie»**, non «granulometria» né
  «curva di setacciatura». Accanto: numero di foto, fines cut-off (o frammento minimo delineato) in mm,
  numero di frammenti delineati, metodo di scala (una o due, con la discordanza), e se la coda fine è
  estrapolata e con che funzione.
- [dedotto] Frase di limite coerente con la letteratura: «valida per confrontare volate fotografate
  allo stesso modo; senza calibrazione su setacciatura l'errore assoluto atteso su x50/x80 è
  dell'ordine di decine di punti percentuali, di solito verso il grossolano; sotto [cut-off] mm la
  curva non è misurata».
- [dedotto] Un risultato da una foto sola andrebbe marcato come tale: con una foto Sanchidrián ha
  visto x50 sbagliato del 51–118% rispetto a 40 foto della stessa volata.

### Gaps
- Nessuna norma internazionale trovata; non ho cercato in modo esaustivo nelle norme nazionali
  (es. australiane o cilene) né nelle linee guida ISEE; la guida di campionamento WipWare non è stata
  letta. Il fatto che una norma non esista è quindi **non provato**, solo non trovato.
- Pagina «accuracy» di WipWare: 404 al momento della ricerca, quindi non so che cosa il produttore
  dichiari oggi.
