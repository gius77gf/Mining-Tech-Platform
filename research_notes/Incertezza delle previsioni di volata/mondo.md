# Incertezza delle previsioni di volata — come la mostra il mondo

*Ricerca solo sul mondo, 10/12/2026. Nessuna riga su un nostro prodotto.*

**Marcature.** [letto] = ho aperto la fonte primaria e letto il passo; [seconda
mano] = viene da risultati di ricerca, da un riassunto o da una fonte che cita
un'altra; [dedotto] = ragionamento mio sui dati letti. Accanto a ogni riga c'è
l'URL.

**Strumenti usati.** `WebSearch` + `WebFetch`; i PDF che `WebFetch` non sapeva
leggere sono stati scaricati da lui stesso e letti con `pdftotext`. Molti siti
hanno risposto **403** o **404** al `WebFetch` (Orica, Springer, AusIMM,
Scribd, WA EPA, WorkSafe Tasmania, Wits, Dyno Nobel): sono rifiuti dei **siti**,
non del contenitore — altri domini qualunque si leggevano. Quello che viene da
quei siti è marcato [seconda mano].

---

## In due righe

- Per la **vibrazione (PPV)** l'incertezza si mostra quasi sempre allo stesso
  modo, da cinquant'anni: **due rette parallele sul grafico log-log PPV–distanza
  scalata**, una «media» (50%) e una «di progetto» più alta (95%, cioè 5% di
  probabilità di superamento). I limiti di legge sono scritti **sulla stessa
  statistica** («5 mm/s nel 95% delle volate, mai oltre 10»).
- Per il **flyrock** non si usano percentili: si calcola una gittata e la si
  **moltiplica per un fattore di sicurezza** (tipicamente 2), disegnando un
  **inviluppo** sulla mappa. Per la **pezzatura** non esiste una pratica
  consolidata di «bande» a schermo; la letteratura dice solo **quanto sbaglia**
  Kuz-Ram in media, ed è molto.

---

## 1. Vibrazione (PPV): quale percentile, e come si comunica

### 1.1 La legge di sito e le sue due rette

- **La forma classica.** USBM Bulletin 656 (Nicholls, Johnson, Duvall, 1971):
  la PPV si confronta a «distanza scalata» (distanza / radice quadrata della
  carica per ritardo); su assi log-log i dati di un sito stanno su una retta.
  Nello stesso testo la dispersione **non è piccola**: le deviazioni standard
  attorno alla retta, dopo la scalatura, «varied from 28 to 5[?] percent»
  (il secondo numero è illeggibile nella scansione), prima della scalatura
  «from 42 to 136 percent». [letto]
  https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf
- **Il primo modo di dire «quanto può sbagliare» fu un inviluppo, non un
  percentile.** Bulletin 656, §6.5: per le cave senza misure si usa la
  figura con tutti i dati di molte cave, dove «the heavy line is the upper
  limit envelope of all the data points»; a 50 ft/lb^½ «the probability is
  small» di superare 2,0 in/s, quindi 50 ft/lb^½ è un limite «with a
  reasonable margin of safety». [letto] (stesso URL)

### 1.2 Lo standard di fatto: la retta del 95%

- **Regolamento federale USA, 30 CFR 816.67(d)(3)(ii).** Se il cavatore vuole
  un fattore di distanza scalata su misura, va ricavato dai sismogrammi del sito
  in modo che la PPV prevista non superi il limite «at a 95-percent confidence
  level». Tabella di default senza monitoraggio: 0–300 ft → 1,25 in/s e
  Ds 50; 301–5.000 ft → 1,00 in/s e Ds 55; oltre 5.000 ft → 0,75 in/s e Ds 65.
  [letto] https://www.law.cornell.edu/cfr/text/30/816.67
- **Lo strumento ufficiale dell'OSMRE (BIVDEP 2.0, foglio Excel).** Disegna PPV
  contro distanza scalata su log-log con **quattro rette in legenda**: «Best Fit
  Line», «Upper Bound Line (95% Confidence)», «USBM RI 8507 Mean Line», «USBM
  RI 8507 Upper Bound Line»; mostra **R²** sul grafico e stampa sotto le due
  equazioni. Raccomanda **almeno 30 volate** monitorate e un **R² ≥ 0,70**
  («the lower the R2, the greater the amount of data scatter»), e vieta di
  toccare le celle che calcolano la retta del 95%. Dichiara di basarsi sul
  *Blasters' Handbook* ISEE, 18ª ed., cap. 26. [letto]
  https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf
  - Nell'esempio del manuale le due rette hanno **la stessa pendenza** (B =
    −1,16) e intercette 37,18 (migliore) e 112,57 (95%). [letto] → la retta del
    95% è la media **moltiplicata per circa 3,0** a ogni distanza. [dedotto]
- **Instantel Blastware** (il software dei sismografi più diffusi) calcola una
  «95%-line» e **non la calcola con meno di 4 punti**. [seconda mano: lo
  riporta Stanković et al. 2022, che ho letto; il manuale Blastware non l'ho
  aperto] https://www.mdpi.com/2076-3417/12/12/5820
- **Scozia, PAN 50 Annex D (feb. 2000).** È il testo più chiaro sul *perché*:
  «It is the upper confidence level, generally taken as 95%, that forms the
  basis of most vibration regulations», e quindi «blasts must be designed for
  mean or average vibration values of around half of the 95% confidence level».
  Limite tipo: 6 o 10 mm/s nel 95% delle volate, nessuna oltre 12 mm/s;
  conformità valutata idealmente su **100 o più volate** in non più di 12 mesi.
  [letto] https://www.gov.scot/publications/blasting-surface-mineral/
- **Regno Unito, oggi.** Una presentazione del 2024 a un convegno di
  pianificazione mineraria riassume: «Limits quoted at 95%»; 6 mm/s
  raccomandati in Galles (MTAN 1). [letto]
  https://www.rtpi.org.uk/media/17939/tom-clifford-mpc-2024.pdf
  BS 5228-2 e BS 7385 non li ho potuti leggere sul punto del percentile.
  [non verificato]

### 1.3 Australia: il limite stesso è un percentile

- **ANZECC 1990**: 5 mm/s superabili nel **5% delle volate** su 12 mesi, mai
  oltre 10 mm/s. [letto, come citazione testuale nel rapporto SLR qui sotto; il
  PDF NEPC ha risposto 503] https://www.nepc.gov.au/sites/default/files/2022-09/anzec-gl-technical-basis-guidelines-minimise-annoyance-due-blasting-overpressure-and-ground.pdf
- **Victoria**: 5 mm/s per il 95% e 10 mm/s per il 100% delle volate.
  **Queensland**: 5 mm/s in 9 volate consecutive su 10, mai oltre 10. [seconda
  mano] https://resources.vic.gov.au/legislation-and-regulations/guidelines-and-codes-of-practice/ground-vibration-and-airblast-limits
- **AS 2187.2 (2006), App. J**: dà la formula V = K·(R/Q^½)^−B; i valori
  generici K = 1140, B = 1,6 sono descritti come «average conditions for
  blasting on a free face». [letto su Arup Strutt, che cita AS 2187.2; la
  norma non l'ho aperta] https://strutt.arup.com/help/Vibration/BlastVibration.htm

### 1.4 L'esempio più completo di «come si comunica»: una tabella di percentili

Rapporto SLR Consulting per un'estensione di discarica a Gundagai (NSW), 12/05/2016
[letto]
https://apps.planningportal.nsw.gov.au/prweb/PRRestService/DocMgmt/v1/PublicDocuments/DATA-WORKATTACH-FILE%20PEC-DPE-EP-WORK%20PPS-2016STH003!20190614T215814.204%20GMT

- Dichiara che la formula AS 2187/Orica (K 1140, B 1,6) corrisponde alla
  **media**, cioè al «50% likelihood of exceedance».
- Ne ricava la retta del **5% di superamento** (K 4261) e la definisce così:
  il livello «above which 5% of the total population (of data points) will lie,
  assuming that the population has the same statistical distribution as the
  underlying measured sample» — cioè dichiara anche **l'ipotesi** sotto il
  numero.
- **Tabella 6 e 7**: per sette livelli di probabilità di superamento — 1%,
  2,5%, 5%, 10%, 15%, 20%, 50% — dà la K (7379, 5485, 4261, 3180, 2624, 2253,
  1140) e, accanto, **la carica massima ammessa** (3,7 → 38,2 kg) oppure **la
  distanza minima** (19,8 → 6,2 m). Il lettore sceglie il rischio e legge la
  conseguenza pratica.
- I grafici del rapporto portano «(5% Exceedance)» nel titolo; per il
  monitoraggio futuro promette di disegnare «the median of the measured data»
  e le «5% exceedance lines».
- [dedotto] Fra 50% e 5% c'è un fattore 3,7 sulla PPV; fra 50% e 1% un fattore
  6,5. Stesso ordine del ×3 di BIVDEP e del ×2 «di comodo» di PAN 50.

### 1.5 Un'altra forma: scenari nominati

Rapporto DynoConsult (Dyno Nobel) per la cava Alamance, NC, 22/02/2019 [letto]
https://www.deq.nc.gov/energy-mineral-and-land-resources/dyno-alamance-llc-final-report-2-1/download

- Senza dati di sito, per ogni distanza stampa **tre righe**: «Upper Bounds BU
  656 (Quarry Production Blasts Worst Case)», «Average BU 656 (Quarry Production
  Blasts Average)», «ISEE Blasters Handbook». Esempio a 2675 ft con 432 lb:
  0,169 / 0,064 / 0,067 in/s.
- Dichiara che il progetto «is in no means the definitive design» e che sarà
  corretto col monitoraggio.

### 1.6 Che cosa mostrano i software commerciali

| Prodotto | Che cosa mostra dell'incertezza PPV | Marca |
|---|---|---|
| **Datamine DataBlast** | Esporta per ogni ms **«K50 (the most likely result)»** e **«K95 (the 95th percentile result)»**; finestre 8 e 25 ms. La pagina non descrive come li disegna. | [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.10/H-Initiation-Module/Vibration-Modelling.htm |
| **Maptek BlastLogic** | Un solo valore deterministico (K e b del sito, AS 2187.2): tabella per punto, superficie, **heat map 2D** — con l'avviso che il valore interpolato sulla mappa «può differire» dal calcolo nel punto. Nessun percentile. Due immagini: approccio «conservativo» e «non conservativo». | [letto] https://help.maptek.com/blastlogic/2025.2/topics/menus-and-tools/analysis/Modelling/modelling-vibration-modelling.htm |
| **Kirra** (open source) | Legge di scala con default K 1140 / b 1,6; scala di colori **spezzata sulla «Target PPV»** (sotto la soglia scala invertita). Nessun percentile. | [letto] https://brentbuffham.github.io/kirra-docs/analysis/ppv-models.html |
| **Orica AVM** (in SHOTPlus) | Modello Monte Carlo sui segnali di foro singolo; secondo un articolo del 2008 le figure mostrano **la probabilità di superare un livello in un punto di conformità**, un **istogramma** della PPV attesa e un **inviluppo** della storia temporale. Interfaccia online «predicted vs actual». | [seconda mano] https://www.scribd.com/doc/229410769/Advanced-Vibration-Management-0 · [letto, solo la parte «predicted and actual»] https://im-mining.com/?p=75580 |
| **Dyno Nobel SignaShot / Advanced Vibration Prediction** | Monte Carlo di volate sintetiche; risultato come «statistical confidence window» con limiti superiore e inferiore. | [seconda mano: il PDF risponde 404] |
| **O-Pitblast** | Articolo tecnico dell'azienda: leggi di attenuazione per **zone di Voronoi** e regressione a **minimo residuo assoluto** (meno sensibile a un dato anomalo). Nessun percentile nell'articolo. | [letto] https://downloads.o-pitblast.com/files/technical/A%20New%20Blast%20Vibrations%20Analysis%20Methodology.pdf |
| **JKSimBlast, BME BLASTMAP, Aegis/Micromine** | Nessuna fonte trovata su come mostrano l'incertezza della PPV. | [non trovato] |

---

## 2. Flyrock (gittata): fattore di sicurezza e inviluppo, non percentili

- **Regola generale di sicurezza** (Bajpayee, Verakis, Lobb, ISEE 2005, NIOSH):
  il primo compito della sicurezza dell'area è «estimate the flyrock zone based
  on shot conditions, and add a factor of safety to determine the bounds of the
  blast area». Il testo non dà un numero. [letto]
  https://stacks.cdc.gov/view/cdc/220960/cdc_220960_DS1.pdf
- **USA, 30 CFR 816.67(c)**: il flyrock non deve cadere oltre **metà della
  distanza** dall'abitazione o struttura occupata più vicina, né oltre l'area
  controllata o il confine del permesso. È di fatto un **fattore 2 scritto in
  legge**. [letto; «di fatto fattore 2» è dedotto]
  https://www.law.cornell.edu/cfr/text/30/816.67
- **Richards & Moore (ISEE 2004, «Flyrock Control – By Chance or Design»)**:
  formule empiriche per tre meccanismi (face burst, cratering, stem eject) che
  danno una gittata da usare per le distanze di sgombero. [seconda mano, articolo
  a pagamento] https://www.onemine.org/documents/flyrock-control-by-chance-or-design
- **Quanto vale il fattore.** La documentazione di Kirra riporta le regole
  pubblicate: **Terrock ×2 per impianti e attrezzature, ×4 per le persone**;
  McKenzie ×1,2 e ×1,4 con rischi di riferimento diversi; default del software
  **2**. Lo dice in chiaro: è una **decisione di rischio, non di calcolo**.
  [letto su Kirra; le fonti Terrock e McKenzie sono seconda mano]
  https://brentbuffham.github.io/kirra-docs/analysis/flyrock.html
  Uno studio indonesiano usa 200 m = **2 volte** la gittata massima calcolata,
  citando Richards & Moore (2005). [seconda mano]
  https://jurnal.tekmira.esdm.go.id/index.php/imj/article/view/1498/1061
- **Quanto sono incerti i modelli**, sempre da Kirra: sullo stesso caso (246
  fori) quattro modelli danno **132, 176, 232 e 248 m** (circa ×2 di
  scarto); la costante K di Richards & Moore misurata in cava va da 15,4 a
  21,9 (fino a 28,3 nella stessa miniera); nella validazione di McKenzie la
  gittata misurata era **in media 4,8 volte minore** del previsto e il massimo
  misurato il **56%** del previsto. [letto su Kirra; i numeri di McKenzie sono
  seconda mano]
- **Come si mostra a schermo:**
  - **Maptek BlastLogic**: due modelli (McKenzie 2009, Richards & Moore 2006);
    in 2D il fattore di sicurezza **moltiplica la distanza**, in 3D **moltiplica
    la velocità di lancio** (quindi la distanza cresce col quadrato
    [dedotto]). A schermo: **inviluppo** dato dal foro peggiore, confine
    *cratering* **arancione** e *face burst* **verde**, salvabili come
    poligoni; riepilogo con i fori peggiori e tabella esportabile in CSV.
    Nessun percentile. Il campo «fattore di sicurezza» non ha default in pagina.
    [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-fly-rock-modelling.htm
  - **Kirra**: una superficie «Flyrock Shroud (RM-FoS2)» — il fattore
    **scritto nel nome** dello strato — unione di cupole paraboliche per foro,
    trasparenza 0,5; la descrive come «inviluppo indicativo con un fattore di
    sicurezza dichiarato», non come previsione. [letto] (URL sopra)
  - **O-Pitblast**: il manuale calcola il rischio per face burst, cratering e
    rifling, prende **il caso peggiore** e applica fattori di sicurezza; si può
    inserire a mano la zona di sgombero. [seconda mano: il manuale supera i
    10 MB e non si è aperto] https://downloads.o-pitblast.com/files/manual/O-Pitblast%20Manual%20v.3.0.pdf
- **L'approccio probabilistico esiste ma è di nicchia.** Little (EXPLO 2007,
  «Flyrock Risk») distingue *burden throw*, *flyrock normale* (dentro la zona di
  esclusione) e *wild flyrock* (fuori); riporta che la distanza del flyrock è
  distribuita **esponenzialmente** (Davies 1995) e che da lì si stima la
  probabilità di superare una distanza. Gibson (EXPLO 2001) ha stimato distanze
  di sicurezza con Monte Carlo su un modello balistico con resistenza dell'aria.
  [seconda mano entrambi; AusIMM e Scribd hanno rifiutato la lettura]
  https://www.ausimm.com/publications/conference-proceedings/explo-2007/flyrock-risk/
  https://onemine.org/documents/estimation-of-flyrock-travel-distances-a-probabilistic-approach
- **I regolatori australiani non danno numeri**: Tasmania chiede una zona di
  esclusione «with an appropriate factor of safety» [seconda mano]; WA (MSH SB
  109) chiede che la distanza la decidano insieme responsabile, produttore
  dell'esplosivo e fochino [seconda mano]; NSW rimanda all'App. E di AS 2187.2
  e a una valutazione del rischio [seconda mano].

---

## 3. Pezzatura (x50, curva): quanto sbaglia la previsione

- **Non ho trovato una pratica consolidata di bande o percentili sulla curva
  granulometrica prevista**, né in un software né in una norma. [dedotto
  dall'assenza nelle fonti cercate: Maptek, Kirra, O-Pitblast, DataBlast, Orica,
  JKSimBlast]
- Quello che la letteratura dice è **quanto sbaglia il modello in media**:
  - Kuznetsov stesso dichiarava uno scarto medio fra previsto e misurato di
    **±15%**; ri-analisi successive riportano errori massimi di **−42% e +55%**
    (Ouchterlony 2016). [seconda mano]
  - Sanchidrián & Ouchterlony (2017), su **169 serie di setacciatura** di volate
    a gradone: per Kuz-Ram l'intervallo interquartile dell'errore relativo sulle
    taglie è circa **+50% / −75%**; l'errore mediano atteso è circa **60%** per
    Kuz-Ram e CZM contro circa **20%** del loro modello xP-frag (che dichiara
    «below 25% at any percentile»). [seconda mano: Springer reindirizza al
    login; i numeri vengono dal riassunto dei risultati di ricerca del lavoro
    2023 degli stessi autori] https://link.springer.com/article/10.1007/s00603-023-03496-9
  - Una fonte conclude che con Kuznetsov–Cunningham ci si deve aspettare un
    errore **fino a circa il 100%**. [seconda mano] https://link.springer.com/article/10.1007/s00603-015-0722-1
  - **Dove sbaglia**: Rosin-Rammler (la curva di Kuz-Ram) **sottostima i fini**;
    la funzione Swebrec (Ouchterlony 2005, modello KCO) è nata per questo e
    «increases the predictive power of the Kuz-Ram model particularly in the
    finer ranges». [letto, CORDIS progetto LESS FINES 2001–2004]
    https://cordis.europa.eu/article/id/82032-accurate-predictions-of-rock-fragmentation-after-blasting
  - **Il «mean» di Kuz-Ram è in realtà la mediana x50**: Cunningham dice
    «mean» ma usa x50 (Spathis 2004, Ouchterlony 2016). [seconda mano]
- **Studi di singolo sito** (tutti [seconda mano]): un caso su andesite con
  errore medio 4,9% sulla percentuale passante; una miniera di diamanti con x80
  vicino al misurato ma **x50 sovrastimato sempre**; due cave con fini previsti
  2–3% contro 16,5% misurati, e grossi previsti 1% contro 42% misurati. Cioè
  l'errore dipende dal sito e dalla parte della curva.
- **Monte Carlo sugli ingressi** (Morin & Ficarazzo 2006 e studi successivi):
  si estraggono a caso i parametri di roccia e di progetto da intervalli
  rappresentativi e si ottiene una **distribuzione** di curve. È la sola forma
  di «banda» sulla pezzatura che ho trovato, e sta in articoli, non in software.
  [seconda mano] https://ejournal.unp.ac.id/index.php/mining/article/view/127789
- **JKSimBlast**: secondo un documento promozionale offre Kuz-Ram e un modello
  JKMRC per i fini, e usa Monte Carlo per la **sequenza d'innesco**, non per la
  pezzatura. [seconda mano] https://www.scribd.com/document/386651118/Why-use-JKSimBlast-pdf

---

## 4. Quello che ritorna in tutte le fonti (sintesi)

1. **La vibrazione si comunica con due numeri, non con uno**: la media (50%) e
   il valore di progetto (95% = 5% di superamento). Il secondo è quello su cui
   sono scritti i limiti; il primo è quello che la volata «fa di solito».
   [letto: CFR, BIVDEP, PAN 50, SLR, DataBlast]
2. **Il rapporto fra le due rette è grande**: ×2 (PAN 50, regola pratica),
   ×2,6 (DynoConsult, generico USBM), ×3,0 (esempio BIVDEP), ×3,7 (SLR, 5%
   contro 50%). [letto i numeri; i rapporti sono dedotti]
3. **La retta alta si dichiara con le sue condizioni**: numero di volate (≥30
   BIVDEP, ≥100 PAN 50 per la conformità, ≥4 Blastware), R² (≥0,70 BIVDEP),
   ipotesi sulla distribuzione (SLR). [letto, tranne Blastware]
4. **Il formato più utile al lettore è la tabella «rischio → conseguenza»**:
   per ogni probabilità di superamento, la carica ammessa o la distanza minima
   (SLR, Tab. 6–7). [letto]
5. **Per il flyrock l'incertezza è un moltiplicatore dichiarato**, di solito 2
   (4 per le persone in Terrock), e il risultato è un **inviluppo** del foro
   peggiore. Alcuni software scrivono il fattore nel nome dello strato
   (Kirra «RM-FoS2»). [letto su Maptek e Kirra; Terrock seconda mano]
6. **Per la pezzatura nessuno mostra una banda**: si sa che Kuz-Ram sbaglia
   tipicamente del 50–60% sulle taglie e soprattutto sui fini, e la letteratura
   lo dice in articoli, non a schermo. [seconda mano sui numeri; l'assenza nei
   software è dedotta]

## 5. Limiti di questa ricerca

- Non letti in originale: AS 2187.2, BS 5228-2, BS 7385, ISEE Blasters'
  Handbook, USBM RI 8507 sul punto delle rette (RI 8507 l'ho aperto: tratta le
  soglie di danno, non la legge di sito), manuali di Orica, Dyno Nobel,
  JKSimBlast, BME, Instantel e il manuale O-Pitblast (>10 MB).
- Gli articoli di Sanchidrián/Ouchterlony e di Richards & Moore sono dietro login:
  i loro numeri sono **seconda mano** e vanno marcati così ovunque vengano usati.

---

## Delta con Genesi (fatto dal ciclo, partendo dal meccanismo, 10/12)

- **PPV**: `sitoFit` (genesi-data.js) calcola sia `K` (retta media, 50%) sia `K95` (media + 1,645·s, 95%); la PPV di
  progetto usa `K95`. → allineato con BIVDEP / PAN 50 / DataBlast.
- **Condizioni della retta**: `sitoFit` rifiuta sotto 3 referti (`errore:'pochi'`) e segna `avviso:'pochi'` sotto 8;
  l'R² è calcolato e mostrato ma nessun avviso dipende da lui. BIVDEP chiede ≥30 volate e R²≥0,70. → scarto vero,
  è una soglia di sicurezza: **decisione 91** in docs/DECISIONI_WEEKEND.md, non implementato.
- **Flyrock**: lo sgombero è gittata × 2 (mezzi) e × 4 (persone) (`grep -n "mezzi a 2×, persone a 4×" genesi-data.js`).
  → allineato con Terrock.
- **Pezzatura**: nessuna banda; testo «previsione, non garanzia». → coerente con quello che fa il mondo; i numeri
  d'errore di Kuz-Ram sono di seconda mano e non vanno a schermo.
