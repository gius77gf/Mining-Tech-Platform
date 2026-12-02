# Precisione di perforazione dei fori da mina nelle volate a gradino di cava

Note di ricerca, solo la parte sul mondo; il codice non è stato aperto. Il contesto è la verifica di uno strumento che di default usa
errore di imbocco 0,15 m + deviazione nel foro 2,5 % della lunghezza.
Marcature: **[letto]** = testo primario aperto da me; **[seconda mano]** = frammento
di risultato di ricerca o citazione dentro un'altra fonte; **[dedotto]** = mia
inferenza; **[memoria, non verificato]** = ricordo di letteratura che NON ho potuto
aprire in questa sessione.

Limiti dello strumento, misurati in questa sessione: WebSearch funziona. WebFetch ha letto il PDF RESPEC e
l'articolo JNGS 2020 (estratto con `pdftotext`) e la pagina MDPI. Hanno risposto 403 il manuale
Epiroc "SED Reference book", la pagina Epiroc HNS, il libro di Langefors su
pdfcoffee e il brevetto USPTO; Aalto ha risposto 503. Le pagine Scribd non sono state aperte. Le fonti
primarie più importanti (Langefors & Kihlström 1963, Cunningham 1987/2005,
i manuali Atlas Copco/Sandvik) quindi **non sono state lette**.

## 1. Langefors & Kihlström: burden pratico = burden massimo − errore di perforazione

### Takeaway
La forma più citata è **V1 = Vmax − F**, con **F = 0,05 + 0,03·H** [m], dove H è la
profondità del foro in metri: 5 cm di errore d'imbocco più 3 cm per metro di foro,
cioè il 3 %. L'ho trovata solo di seconda mano (Scribd, testo OCR in parte
illeggibile). La variante «d/1000 + 0,03·H» **non è emersa** da nessuna ricerca.
Langefors precisa inoltre che la sua formula presuppone errori d'allineamento
**inferiori al 3 %**.

### Cited Findings
- [seconda mano] Formula: «Drilling error = 5 cm application error + 3 cm/meter
  drillhole», F = 0,05 + 0,03·H con H = profondità del foro in m; poi «V1 = Vmax − F —
  Practical burden = Maximum burden − Drilling error». Lo stesso testo dà la profondità
  del foro come H = 1,05·(K + U), cioè altezza del gradino più sottoperforazione e
  5 cm/m, valida «for burdens between 1.0 and 10.0 m». —
  [Scribd, "04-Quarrying.pdf"](https://www.scribd.com/document/397683042/04-Quarrying-pdf).
  Testo OCR non verificato contro l'originale.
- [seconda mano] Dal libro di Langefors (copia OCR): «The formula presupposes
  alignment faults less than 3 %. This means that the practical burden is more
  restricted by the deviations in the drilling than by the swell». Lo stesso testo cita
  anche una soglia di «0.06 m/m» nel passaggio fra burden massimo e pratico. —
  [Langefors, The Modern Technique of Rock Blasting (pdfcoffee)](https://pdfcoffee.com/ulf-langefors-the-modern-technique-of-rock-blast-b-ok-cc-pdf-2-pdf-free.html)
  (la pagina diretta ha risposto 403: è solo un frammento di ricerca).
- [seconda mano] Il metodo Holmberg in versione spagnola usa un errore di
  perforazione Ep con un esempio numerico «Ep = 0,01 × (profondità) + 0,02 = 0,055 m».
  La struttura è diversa: 1 cm/m + 2 cm. — [idoc.pub, Método de Holmberg](https://idoc.pub/documents/metodo-de-holmberg-klzzymdjz7lg)
- [seconda mano] Quarry Magazine riporta una «regola di Langefors» diversa, basata
  sulle sue ricerche nelle miniere svedesi: il burden di progetto è il burden ottimale
  meno la deviazione «per 30 cm (or foot)». È una regola per lunghezza e non va confusa
  con 0,05 + 0,03·H. —
  [Quarry Magazine 2019, "To the power of six"](https://www.quarrymagazine.com/2019/08/02/to-the-power-of-six-promoting-a-team-oriented-approach-to-drilling-blasting/)
  (la pagina aperta con WebFetch è arrivata vuota).
- [letto] **Variante francese/europea per componenti** (Ousmanou et al., *Journal
  of Nepal Geological Society* 60, 2020, pp. 131-137, cava Bamesso-Latet, Camerun),
  attribuita a Langefors 1963. Le componenti si sommano «in modo sfavorevole» e senza
  compensazione: **BR = Bth − Σε**. Gli addendi:
  - errore di **picchettamento** («implantation defaults»), fisso e indipendente
    dall'altezza: «30 cm for estimation, 10 cm for tamping bar, 5cm for decametre
    and 1 cm for theodolite»;
  - errore di **posizionamento della macchina / attacco del foro**: «of the order
    0.5 to 1 multiplied by the diameter of the drilling bit»;
  - **deviazione di perforazione**, che dipende dalla macchina («bottom hole or out
    hole», cioè fondo foro o testa) e dalla fratturazione: «The error is 0.5% ×
    height of the bench»;
  - errore di **regolazione dell'angolo**, proporzionale alla profondità: «0.1% for
    optic, 1% for decimeter and 2% for wire».

  Nell'esempio (foro 89 mm, gradino 10 m, inclinazione 10°, fondo foro, picchettamento
  col teodolite, angolo regolato con l'ottica) le correzioni sono 0,01 m + 0,001 m +
  0,06675 m (= 0,75 × 0,089) + 0,05 m (= 0,005 × 10). Il burden scende da Bth 3,36 m a
  BR 3,23 m. — [JNGS 2020, Ousmanou et al.](https://www.nepjol.info/index.php/JNGS/article/download/31273/24741)
  (rivista minore; l'attribuzione a Langefors 1963 è degli autori).

### Inferences
- [dedotto] Confronto su un foro di 10 m con i default dello strumento: 0,15 + 0,025·10
  = **0,40 m**; Langefors-Svezia: 0,05 + 0,03·10 = **0,35 m**. Il parametro per metro
  dello strumento (2,5 %) è **più ottimista** del 3 % di Langefors, mentre l'errore
  d'imbocco (0,15 m) è **più pessimista** dei 5 cm. Il punto di parità sta a H = 20 m.
  Sopra i 20 m lo strumento sottrae meno di Langefors.
- [dedotto] La scomposizione francese dà ordini di grandezza molto più bassi per un
  cantiere ben attrezzato: 1 cm di picchettamento, 0,1 % d'angolo e 0,5 % di deviazione,
  cioè circa 0,13 m su 10 m. Per un cantiere «a stima» dà 30 cm + 2 % + 0,5 %. La forbice
  fra cantiere curato e cantiere approssimativo è più larga di qualunque valore unico
  di default.
- [dedotto] Langefors somma gli errori **linearmente** («cumulate in an unfavorable
  way»), cioè considera il caso peggiore. Chi li tratta come deviazioni standard
  indipendenti deve sommarli **in quadratura**, e il risultato è un'altra grandezza:
  una σ, non un margine.

### Gaps
- Non ho letto il testo originale di Langefors & Kihlström (Wiley 1963/1978): non
  posso confermare né la forma **F = 0,05 + 0,03·H** né se H sia la profondità del foro
  o l'altezza del gradino. La variante «E = d/1000 + 0,03·H» non è comparsa in nessuna
  fonte. Se lo strumento la cita, va trovata la fonte.
- [memoria, non verificato] In Olofsson (*Applied Explosives Technology for
  Construction and Mining*) e nei manuali Atlas Copco/Dyno la stessa regola dovrebbe
  comparire come «faulty drilling». Non l'ho potuto aprire.

## 2. Valori tipici di errore d'imbocco, d'allineamento e di deviazione, per metodo e per sistema di guida

### Takeaway
Non ho trovato una tabella pubblica e primaria «metodo per metodo». Quello che regge,
con le fonti:
- **imbocco** da 1 cm (teodolite) a 30 cm (stima a occhio), oppure 0,5–1 × il
  diametro per il posizionamento della macchina;
- **GNSS su perforatrice** ±50 mm con stazione base (dichiarazione del costruttore);
- **deviazione** 0,5 % dell'altezza per il fondo foro (metodo francese), 3–5 % per il
  martello in testa con guide (Sandvik, dichiarazione commerciale), oltre l'8 % =
  problemi;
- **requisito tipico** di Sandvik: lo scostamento dal punto di progetto non deve
  superare il diametro del foro;
- **in campo** si misurano valori molto peggiori: 3,6 m d'imbocco contro una
  tolleranza di 0,3 m in una miniera a cielo aperto.

### Cited Findings
**Errore d'imbocco (collar)**
- [letto] Picchettamento: 30 cm a stima, 10 cm con l'asta di battitura, 5 cm col
  decametro, 1 cm col teodolite. Attacco del foro: 0,5–1 × il diametro del bit. —
  [JNGS 2020](https://www.nepjol.info/index.php/JNGS/article/download/31273/24741)
- [seconda mano] Epiroc Hole Navigation System (HNS): GNSS con stazione base locale,
  accuratezza dichiarata «+/- 50 mm» in tutti e tre gli assi; senza stazione base
  circa ±5 m. Sono dichiarazioni del costruttore. —
  [Epiroc HNS](https://www.epiroc.com/en/products/drill-rigs/surface-drill-rigs-options/holenavigationsystem-option)
  (403 alla lettura diretta), [SITECH HNS product guide](https://support.sitechcs.com/hc/en-us/articles/45305254674317-Hole-Navigation-System-HNS)
- [seconda mano] Un articolo Sandvik (ISARC 2014) sul posizionamento e
  l'allineamento automatico dei fori dice che il GNSS è diventato la soluzione
  prevalente e che un requisito tipico è che lo scostamento dal punto pianificato
  «should not exceed the hole diameter». —
  [ISARC 2014, submission 46](https://www.iaarc.org/publications/fulltext/isarc2014_submission_46.pdf)
- [letto] Bamford, Medinac & Esmaeili, *Remote Sensing* 12(17):2801, 2020. Volata in
  una miniera d'oro a cielo aperto, 230 fori da 225 mm; la posizione d'imbocco reale è
  stata misurata con fotogrammetria da drone (GSD 1,13 cm/pixel, 5 GCP). «The desired
  maximum deviation at Mine D was 0.3 m (1′)», «The measured maximum deviation was
  about 3.6 m (12′)». Gli scostamenti più grandi stanno nella **prima fila, vicino al
  fronte libero**, e nei fori di presplitting e buffer. La fotogrammetria non misura
  la profondità. Citando la loro fonte [48]: «if a hole is misplaced by 0.4 m, it
  could reduce the explosive power at a certain point by about 28%». —
  [MDPI Remote Sensing 2020](https://www.mdpi.com/2072-4292/12/17/2801)

**Errore d'allineamento (angolo)**
- [letto] Regolazione dell'angolo: 0,1 % con l'ottica, 1 % col decimetro, 2 % col
  filo, da moltiplicare per la profondità. — [JNGS 2020](https://www.nepjol.info/index.php/JNGS/article/download/31273/24741)
- [letto] RESPEC: l'errore d'allineamento nasce quando il mast non è all'angolo
  giusto prima di partire. Per i fori verticali basta una livella a bolla, per quelli
  inclinati un inclinometro sull'asta; per l'azimut si usa un filo guida. «All of these
  devices are extremely affordable and can prevent collar and alignment errors». Harris
  (1999): «more than 50 percent of borehole path inaccuracy is caused by the drill
  operator». —
  [RESPEC whitepaper, giugno 2019](https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf)
- [seconda mano] Uno studio di Cubex attribuisce circa il 60 % della deviazione al
  disallineamento della macchina e il 40 % alla deviazione nel foro. La provenienza
  (Scribd) non è chiara. — [Scribd, Cubex – Peter Corcoran](https://www.scribd.com/doc/291201305/Cubex-Peter-Corcoran)

**Deviazione nel foro, per metodo**
- [letto] Metodo francese: deviazione 0,5 % × altezza del gradino, dichiarata
  dipendente da «bottom hole or out hole» (cioè fondo foro / testa). L'esempio è con
  fondo foro. — [JNGS 2020](https://www.nepjol.info/index.php/JNGS/article/download/31273/24741)
- [seconda mano] Sandvik: una deviazione sopra l'**8 %** crea problemi a chi perfora
  i gradini; il suo guide adapter avrebbe portato i clienti fra il **3 % e il 5 %**
  (dichiarazione commerciale). —
  [Mining Monthly, "Stopping productivity-sapping deviance"](https://www.miningmonthly.com/technology/news/1387653/stopping-productivity-sapping-deviance)
- [seconda mano] Fornitori di utensili e perforatrici: DTH 0,4–1,2 % contro martello
  in testa 2–6 %, soprattutto oltre i 30–50 m; «DTH can sometimes get below 1
  percent»; DTH idraulico «<1 % a 300 m». È materiale di marketing senza metodo
  dichiarato. — [Sinodrills](https://www.sinodrills.com/dth-vs-top-hammer/),
  [Windrilling](https://windrilling.com/dth-vs-top-hammer-drilling-comparison/),
  [rock-drillbits](https://www.rock-drillbits.com/knowledge/top-hammer-drilling)
- [seconda mano] «Deviations away from the planned blast hole by 10 percent of the
  hole length are not uncommon»; altrove: «12% deviation in some holes». —
  [911metallurgist, Drilling Management](https://911metallurgist.com/wp-content/uploads/2015/01/Drilling-Management.pdf)
- [seconda mano] In sotterraneo (drawbell, non gradino): su più di 2.000 fori da
  76 mm lunghi in media 12 m, il 59 % dei punti misurati ha una deviazione oltre il
  2 % e il 2 % dei punti oltre il 10 %. — [Bustos, Villaescusa, Onederra, MassMin 2020](https://papers.acg.uwa.edu.au/p/2063_63_Bustos/).
  Telfer (drawbell): deviazione al piede in media circa 3 % su fori tipici da 30 m,
  fino a 7,7 %, 6 % di fori riperforati (testo di un brevetto) —
  [USPTO 11994028](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11994028)
- [letto] Fattori della deviazione di traiettoria, secondo RESPEC che riprende
  Hendricks et al. 1994 e Singh 1996:
  - diametro del foro: i fori piccoli deviano più di quelli grandi;
  - inclinazione: i fori inclinati deviano più di quelli verticali;
  - spinta, rotazione, percussione, flussaggio, stato di bit, aste, stabilizzatori e
    manicotti;
  - passaggi fra rocce di durezza diversa, peggiori con spinta alta;
  - strati che immergono verso il fronte, perché allora la deviazione va **verso la
    faccia libera**;
  - nelle rocce dure «geological features play a more significant role».

  — [RESPEC 2019](https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf)

**Rotary**
- Nessun dato numerico trovato sul rotary da produzione nelle cave (vedi Gaps).

### Inferences
- [dedotto] Il default di 0,15 m d'imbocco corrisponde a un picchettamento con
  asta/decametro (5–10 cm) più l'attacco del foro (0,5–1 × d, cioè 4–9 cm per
  80–90 mm). Per un cantiere con GNSS e stazione base è **pessimista** (±5 cm
  dichiarati). Per un picchettamento a stima, o per la prima fila vicino al ciglio, è
  **ottimista**: la misura di campo arriva a 3,6 m.
- [dedotto] Il default del 2,5 % sta fra i valori dichiarati per il DTH (0,4–1,2 %,
  0,5 % nel metodo francese) e quelli del martello in testa (2–6 %, 3–5 % con guide).
  Per un martello in testa senza guide è ottimista, per un DTH è pessimista. Un default
  unico non distingue il metodo, e il metodo è la variabile che conta di più.
- [dedotto] Gli errori d'angolo (0,1–2 % della lunghezza) e di deviazione (0,5–5 %)
  sono della stessa natura proporzionale alla lunghezza. Un «2,5 % della lunghezza»
  unico li fonde. La letteratura li separa perché si curano in modo diverso:
  l'allineamento con strumenti d'angolo, la deviazione con utensili e guide.

### Gaps
- **Tabelle Atlas Copco/Epiroc «Surface drilling» e Sandvik «Rock Excavation
  Handbook»**: non lette (il PDF Epiroc ha risposto 403). Non posso riportare i loro
  numeri. [memoria, non verificato] Le tabelle dovrebbero dare la deviazione in
  % o cm/m distinta fra martello in testa standard, con tubi guida o aste guidate, e
  DTH. Vanno aperte prima di citarle.
- **Rotary**: nessun valore pubblico trovato.
- **Sandvik TIM3D / Navigator, Pulsar**: nessuna specifica trovata.
- Distribuzioni statistiche (media, σ) dell'errore d'imbocco in cava con e senza
  GNSS: non trovate in fonti aperte. Bamford et al. mostrano solo un istogramma senza
  valori nel testo, e io ho letto i primi 100.000 caratteri su 152.000.

## 3. Tolleranze nei contratti e nelle linee guida (es. ±0,15 m all'imbocco, ±1°)

### Takeaway
Trovati solo tre riferimenti:
- tolleranza di progetto dell'imbocco **0,3 m** in una miniera d'oro (Bamford et al.
  2020);
- un «requisito tipico» di Sandvik: **scostamento ≤ diametro del foro**;
- la riduzione di Langefors, **< 3 %** d'allineamento come ipotesi della formula.

**Nessun capitolato o linea guida** con «±0,15 m / ±1°» è emerso dalla ricerca.

### Cited Findings
- [letto] «The desired maximum deviation at Mine D was 0.3 m (1′)». —
  [Bamford et al. 2020](https://www.mdpi.com/2072-4292/12/17/2801)
- [seconda mano] «a typical requirement is that deviation from the planned location
  should not exceed the hole diameter». — [ISARC 2014 (Sandvik)](https://www.iaarc.org/publications/fulltext/isarc2014_submission_46.pdf)
- [seconda mano] «The formula presupposes alignment faults less than 3 %». —
  [Langefors (pdfcoffee)](https://pdfcoffee.com/ulf-langefors-the-modern-technique-of-rock-blast-b-ok-cc-pdf-2-pdf-free.html)
- [seconda mano] HSA (Irlanda) ha pagine dedicate a «Drilling of Shotholes» e «Face
  Profiling and Drill Hole Logging» nella sezione sulle cave. Ho letto 200.000
  caratteri su 456.000 della pagina senza raggiungere il corpo del testo, quindi non so
  se contengano tolleranze. —
  [HSA, Drilling of Shotholes](https://hsa.ie/your_industry/quarrying/drilling_and_blasting/drilling_of_shotholes/)

### Inferences
- [dedotto] «±0,15 m all'imbocco» non trova appoggio come norma di settore nelle
  fonti trovate. Il valore pubblicato più vicino è la tolleranza di 0,3 m di una
  singola miniera, e il criterio «≤ diametro» darebbe 0,08–0,11 m per i fori da cava
  tipici di 76–115 mm.

### Gaps
- Norme UK (Quarries Regulations 1999, guida HSE/QNJAC sul profilo del fronte), il
  BS 5607 e i capitolati di strade e gallerie: non letti. Lì potrebbero esserci
  tolleranze esplicite.

## 4. Come si misura la deviazione (Boretrak, Pulsar, sonde giroscopiche) e come entra nei modelli di frammentazione

### Takeaway
Gli strumenti vanno dal più povero al più completo: torcia o specchio, poi dispositivo
ottico, poi sonde a flessione ottica ed emettitori di segnale, poi sonde ad aste
orientate (Boretrak, ±0,1°, letture ogni 2 m, fori fino a 100 mm), poi sonde
giroscopiche (Boretrak3), che non risentono del magnetismo. Nel modello di Cunningham
(Kuz-Ram) la deviazione entra come **W, la deviazione standard della precisione di
perforazione [m]**, nel fattore **(1 − W/B)** dell'indice di uniformità n. Più W
cresce, più n scende e la granulometria diventa meno uniforme.

### Cited Findings
- [letto] RESPEC 2019 descrive gli strumenti in ordine:
  - **torcia** calata nel foro (il metodo più economico);
  - **specchio con filo a piombo**: l'inclinazione si ricava con la trigonometria;
  - **dispositivo ottico** (Stemlock 2013): dà inclinazione e direzione. Giles &
    Roller (2012) lo trovano «numerous pitfalls»: misura solo la deviazione
    perpendicolare al fronte, non quella parallela, ed è difficile oltre i 15 m;
  - **flessione ottica** (anelli e telecamera, non sente il magnetismo);
  - **emettitore** calato nel foro, con ricevitore al piede del gradino, che dà il
    burden approssimativo in quel punto;
  - **sonde con bussola digitale**: soffrono l'interferenza magnetica, con l'effetto
    «corkscrew» che la segnala;
  - **sonde ad aste orientate**: aste in carbonio da 1 m, diametro massimo del foro
    100 mm, letture tipicamente ogni 2 m, 2–3 s ferme per ogni lettura;
  - **giroscopi** (Carlson): 360° e nessuna interferenza magnetica.

  — [RESPEC 2019](https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf)
- [seconda mano] Carlson Boretrak: «accuracies to +/- 0.1 degree»; il Boretrak3 è
  giroscopico. — [Carlson Boretrak2](https://carlsonsw.com/product/carlson-boretrak2),
  [RESPEC Blasthole Survey Systems](https://www.respec.com/?p=19798),
  [Carlson Boretrak3](https://info.carlsonsw.com/boretrak3)
- [seconda mano] Cunningham (2005, «The Kuz-Ram fragmentation model – 20 years on»)
  definisce l'indice di uniformità n in funzione di B, S, d, W e della geometria della
  carica, con W = «standard deviation of drilling accuracy» e un fattore (1 − W/B). Un
  brevetto riporta la stessa forma con (1 + S/B) e (1 − W/B), con W = «standard
  deviation of the drilling precision». —
  [Scribd, The Kuz-Ram Fragmentation Model](https://www.scribd.com/doc/211947439/The-Kuz-Ram-Fragmentation-Model),
  [USPTO 11199389](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11199389)
  (403 alla lettura diretta)
- [seconda mano] ISEE 2018, «Methods to Quantify Drilling Accuracy»: anche con imbocchi
  posizionati con precisione, all'aumentare della profondità ci si aspetta una
  variazione del burden e della spaziatura reali. —
  [OneMine](https://onemine.org/documents/methods-to-quantify-drilling-accuracy)

### Inferences
- [memoria, non verificato] La forma di Cunningham 1987 che ricordo è
  n = (2,2 − 14·B/d)·√((1 + S/B)/2)·(1 − W/B)·(|BCL − CCL|/L + 0,1)^0,1·(L/H),
  con B, W, L, H in m e d in mm. Nella versione 2005 il primo termine diventa
  (2 − 30·B/d). Vanno verificate entrambe sul testo prima di usarle.
- [dedotto] W di Cunningham è una **deviazione standard**, non un margine di caso
  peggiore come la F di Langefors. Usare lo stesso numero, ad esempio 0,40 m, nei due
  posti significa mescolare due grandezze diverse.

### Gaps
- Pulsar: nessuna specifica trovata.
- Testo originale di Cunningham 1987/2005: non letto. Nessun valore tipico di W per
  la cava trovato in fonti aperte.

## 5. Come la deviazione entra nel rischio di proiezioni (burden ridotto al piede, sfondamento del fronte) e statistiche di casi

### Takeaway
Il meccanismo è descritto in modo concorde: se il burden reale scende sotto quello
critico, si hanno proiezioni e sfondamento prematuro del fronte. Avviene con un foro
che devia verso la faccia, con la deviazione laterale verso un foro vicino (che
concentra l'esplosivo) o con un fronte sottoscavato o a sbalzo. Il rischio è massimo
in **prima fila**. Nelle fonti trovate **non ci sono statistiche di casi**: ci sono
solo programmi (Giles & Roller 2012) e casi singoli in cui profilatura del fronte più
rilievo dei fori hanno «eliminato» il problema.

### Cited Findings
- [letto] «If the actual burden drops below the critical burden, flyrock and premature
  blowout on the face can occur. Flyrock can be caused by a single hole deviating
  toward the face or lateral deviation toward another hole, which results in a higher
  concentration of explosives than originally designed for that point». Anche il
  burden ridotto o i fori convergenti causano sfondamento, proiezioni, onda d'urto
  aerea, fini e detonazione per simpatia. Il burden eccessivo causa invece blocchi
  fuori misura, espulsione del borraggio e vibrazioni. —
  [RESPEC 2019](https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf)
- [letto] Giles & Roller (2012), citati da RESPEC: il programma di prevenzione delle
  proiezioni combinava profilatori 2D del fronte e strumenti di misura della
  deviazione per ottenere «the actual burden through the entire hole length compared
  to the design». Lo studio concluse che misurare profilo e orientamento era «beneficial
  in reducing flyrock potential». RESPEC riporta questa conclusione senza numeri. —
  [RESPEC 2019](https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf)
- [seconda mano] Caso OSTI, «Blasting over 40 feet of toe burden»: con la profilatura
  laser, la misura della deviazione dei fori e la modellazione del fronte, «the concerns
  about flyrock and other hazards were eliminated». — [OSTI 433694](https://www.osti.gov/biblio/433694)
- [seconda mano] MSHA (Accident Prevention idea): la sonda per fori insieme al
  profilatore del fronte permette di misurare il volume che ogni carica deve muovere. —
  [MSHA bhprobe (archivio UNT)](https://webarchive.library.unt.edu/web/20081105042942/http://www.msha.gov/Accident_Prevention/ideas/bhprobe.htm)
  (la pagina d'archivio è arrivata vuota)
- [letto] Gli scostamenti d'imbocco più grandi stanno nella prima fila vicino al fronte
  libero (Bamford et al. 2020), cioè proprio dove il burden minimo governa le
  proiezioni. — [MDPI 2020](https://www.mdpi.com/2072-4292/12/17/2801)
- [seconda mano] Esiste un caso studio Dyno Nobel, «Boretrak Used to Detect Hole
  Deviation and Toe Burden». Il contenuto non è stato raggiungibile: la pagina
  reindirizza alla home. —
  [Dyno Nobel](https://www.dynonobel.com:443/apac/~/media/Files/Dyno/ResourceHub/Case%20Studies%20and%20Abstracts/Boretrak%20Used%20to%20Detect%20Hole%20Deviation%20and%20Toe%20Burden-%20Abstract.pdf)

### Inferences
- [dedotto] Le fonti pongono il burden minimo reale come la grandezza da confrontare
  col burden critico. Ma il burden minimo reale **si misura** combinando profilo del
  fronte e traiettoria rilevata, non si stima con un default. Uno strumento che lo
  calcola da valori di default dovrebbe dichiararlo una **stima** e, dove possibile,
  accettare i valori misurati.
- [dedotto] La deviazione laterale verso un foro vicino (concentrazione di carica) è un
  secondo meccanismo di proiezione, indipendente dalla riduzione del burden verso il
  fronte. Un calcolo che considera solo «burden ridotto» non lo vede.

### Gaps
- Nessuna statistica pubblica trovata del tipo «X % degli eventi di proiezione con
  deviazione verso il fronte». I lavori ISEE di Giles & Roller 2012 e il caso Dyno
  Nobel non sono stati letti in originale.
