# Calibrazione delle previsioni sulle misure e riconciliazione progettato/reale nelle volate

Note di ricerca, 01/12/2026. **Solo la metà sul mondo**: il nostro codice non è stato aperto né giudicato.
Legenda: **[letto]** = testo primario aperto con WebFetch o estratto dal PDF con `pdftotext`; **[seconda mano]** = da risultati di ricerca, riassunti o abstract non aperti per intero; **[dedotto]** = deduzione mia, non scritta in nessuna fonte.

Limiti degli strumenti, misurati in questa sessione: hanno risposto **403** le pagine di Hexagon MinePlan, gli articoli del supporto BlastIQ (`support.blastiq.com`) e l'archivio HKU. I PDF di OSMRE e di Bamford et al. sono arrivati come binari e li ho letti con `pdftotext` (quindi sono [letto]). Per O-Pitblast, DataBlast (lato riconciliazione), Instantel e NOMIS non ho trovato documentazione primaria: ne parlo nelle Gaps.

---

## 1. Riconciliazione progettato → perforato → caricato → sparato: come la fanno SHOTPlus/BlastIQ, BlastLogic, DataBlast, O-Pitblast e Strayos, e con quali KPI

### Takeaway
I software commerciali riconciliano **foro per foro**, su quattro stati (progetto, progetto aggiornato, perforato, caricato) e confrontano il caricato sia col progetto **originale** sia con quello **aggiornato**. I KPI documentati sono questi: conformità di perforazione (posizione orizzontale e verticale, profondità), scarto di carica per foro e per carica parziale ("deck"), errore di profondità della carica, densità misurata, quota del piede rispetto alla superficie dopo lo sparo, e a valle la frammentazione, la velocità di scavo e le vibrazioni. Il "fattore di carica reale" compare come concetto (dato reale al posto del progetto), ma nessuna fonte aperta ne dà una definizione formale come KPI.

### Cited Findings
- **BlastLogic (Maptek)**: la riconciliazione si può fare "by blast, bench, pit or month". Tra le metriche integrate a valle ci sono densità del modello a blocchi, tenore, velocità di scavo ("dig rates"), frammentazione e portata del frantoio o del mulino. Ci sono mappe di colore che confrontano l'obiettivo della volata col risultato misurato, foro per foro o per volata. Per le vibrazioni registra punto di misura, MIC, PPV e dB. [letto] — [Maptek Forge giugno 2018](https://www.maptek.com/forge/june_2018/blastlogic_reconciling_post_blast_performance/)
- BlastLogic conserva per ogni volata "drill design, as-drilled, dipping, backfill, charge plan, as-loaded and observed blast performance data". Maptek dichiara che caricare in base al dato reale invece che a quello di progetto migliora la volata: è un'affermazione commerciale non verificata. [seconda mano] — [Maptek BlastLogic Rock Factory benefit study](https://www.maptek.com/wordpress/wp-content/uploads/2022/12/Maptek_BlastLogic_Rock_Factory_benefitstudy.pdf)
- **I rapporti di carica di BlastLogic** [letto] — [Maptek help, Charging Report 2025.2](https://help.maptek.com/blastlogic/2025.2/topics/menus-and-tools/charging/charging-report.htm):
  - *Charge Reconciliation Report*: "compares the charge plan of each hole in a blast with the actual". In copertina c'è il riepilogo dei prodotti usati, poi il dettaglio foro per foro. Si esporta in PDF.
  - *Charge Placement Accuracy*: misura l'"errore di profondità della carica" con istogramma, pianta e tabella. Le soglie di colore le configura il sito ("Report setup"). Serve a scovare errori sistematici di carica o di riempimento. Considera solo i fori non abbandonati e caricati, e "Reconciled charge will take precedence over loaded charge" (la carica riconciliata vince su quella caricata).
  - *Protective Cap Performance*: confronta la superficie rilevata dopo lo sparo con i piedi dei fori come costruiti.
  - *Density Measurements*: densità misurate per carica parziale, con filtro "Out-of-tolerance rows" e opzione "Exclude decks without measurements".
- **SHOTPlus e BlastIQ (Orica)**:
  - Lo strumento "Edit Deck Measurements" mostra il caricamento "Design or Updated Design, and Actual" in tabella, con due schemi affiancati. In caso di conflitto fra dispositivi "the last device to sync … will overwrite". [seconda mano] — [support.blastiq.com](https://support.blastiq.com/hc/en-us/articles/4407387888537)
  - Il cruscotto *Loading Weight* di BlastIQ Insights confronta il caricato col progetto **originale** ("Design") oppure con quello **aggiornato** ("Adjusted Design"). [seconda mano: la pagina dà 403] — [BlastIQ Insights Loading Weight](https://support.blastiq.com/hc/en-us/articles/4426914009881-BlastIQ-Insights-Loading-Weight-Dashboard)
  - Il cruscotto *Loading Quantities* mostra la differenza fra progetto, progetto aggiornato e peso realmente caricato per ogni carica parziale. [seconda mano] — [BlastIQ Insights UG Loading Quantities](https://support.blastiq.com/hc/en-us/articles/40846231479193-BlastIQ-Insights-Underground-Loading-Quantities)
  - Dalla versione 6.9.3 la tabella dei fori di SHOTPlus contiene "design vs actual, hole histories". [seconda mano] — [SHOTPlus Hole Table](https://support.blastiq.com/hc/en-us/articles/360042881694-Hole-Table)
- Nel caso KPP Indexim (Indonesia), BlastIQ usa un **punteggio di conformità** legato ai dati di perforazione e allo scarto di caricamento, con l'obiettivo di evitare sottocariche e sovracariche rispetto al piano. I numeri sono solo nei grafici. [seconda mano] — [Orica case study KPP Indexim](https://www.orica.com/ArticleDocuments/2605/Case%20study_%20BlastIQ%20Implementation_KPP%20INDEXIM_Indonesia_Asia_English.pdf.aspx)
- Orica dichiara che a Grasberg BlastIQ Underground ha ridotto del 38% i costi annui di perforazione e volata "through improved design compliance". È un dato del produttore. [seconda mano] — [Orica, digital blast control](https://www.orica.com/industries-and-solutions/underground-mining/digital-blast-control-and-optimisation)
- **Hexagon MinePlan** (riferimento di categoria): KPI piano-reale "horizontal, vertical, depth and charge compliance", con un importatore di frammentazione per riconciliare la frammentazione prevista con quella reale e la tenuta delle scarpate. [seconda mano: la pagina dà 403] — [Hexagon MinePlan OP](https://hexagon.com/products/hexagon-mineplan-op-engineering-operational)
- **DataBlast (Datamine)**: nel caso Middlemount Coal integra in automatico le posizioni reali dei fori dal sistema di navigazione della perforatrice per ricalcolare i piani di carica. L'app di campo BlastPad raccoglie il controllo qualità dei fori e il caricato. [seconda mano] — [Datamine, Middlemount Coal](https://dataminesoftware.com/customer-success-story-middlemount-coal-datablast/)
- **Kirra**, documentazione aperta di un pianificatore: confronta per volata BCM, kg di esplosivo e date pianificati contro reali. Calcola l'avanzamento di perforazione come metri reali su metri pianificati e quello di carica come kg reali su kg pianificati. Le soglie di colore sono verde ≥90%, ambra 70–89%, rosso <70%. Le colonne del reale restano **nascoste** finché non si importa il dato, e un contatore dice quante volate hanno il reale. [letto] — [Kirra docs, conformance](https://brentbuffham.github.io/kirra-docs/scheduler/conformance.html)
- Caso di letteratura (Chirano, Ghana, 2016): i parametri reali si discostavano dal progetto del 25% in profondità del foro, del 24% in spalla e del 26% in spaziatura. La frammentazione scarsa è stata attribuita agli errori di perforazione. È il tipo di numero che una riconciliazione progetto/perforato deve far emergere. [seconda mano] — [core.ac.uk 478418525](https://core.ac.uk/download/478418525.pdf)
- A Gibraltar Mine (Orica DipPlus) il modello a blocchi contiene il "fattore di carica reale" per analizzare la resa della volata. [seconda mano] — [CIM store](https://store.cim.org/fr/hole-by-hole-blasthole-loading-using-oricas-dipplus-at-gibraltar-mine)

### Inferences
- [dedotto] La catena che le fonti descrivono ha **due riferimenti di progetto**: l'originale e quello aggiornato sul perforato. Confrontare il caricato solo con l'originale scarica sul caricatore la colpa di uno scarto che nasce in perforazione. BlastIQ tiene separate le due domande (Design / Adjusted Design).
- [dedotto] Nessuna fonte aperta tratta il "fattore di carica reale" come un KPI definito, con un numeratore e un denominatore dichiarati. Le fonti riportano il caricato per foro e i volumi, e il fattore si ricava dividendo i due. Resta da decidere se il volume al denominatore sia quello del progetto o quello del perforato.
- [dedotto] Il trattamento esplicito del dato mancante è una prassi già presente: Kirra nasconde il reale finché non arriva e conta le volate che lo hanno, BlastLogic offre "Exclude decks without measurements". Nessuna delle fonti lette dice come un foro senza dato reale entri nei totali.

### Gaps
- O-Pitblast: non ho trovato documentazione di un modulo di riconciliazione né dei suoi KPI. Esiste O-PitAnalytics, descritto solo come piattaforma "dal piano all'esecuzione" ([mining-technology](https://www.mining-technology.com/products/o-pitanalytics-data-management/), [seconda mano]).
- Strayos: le pagine lette coprono frammentazione e vibrazioni (sezioni 2 e 3), non un confronto progettato/perforato.
- Non ho trovato fonti con le tolleranze numeriche standard dei software (per esempio ±0,5 m di profondità o ±x% di carica): BlastLogic le lascia configurare al sito.
- "As-fired", cioè i tempi reali d'innesco: in nessuna fonte compare un KPI dedicato.

---

## 2. Misurare la frammentazione per calibrare: analisi d'immagine (WipFrag, Split-Desktop, Strayos, PortaMetrics), accuratezza, taratura dei parametri di Kuz-Ram e Swebrec

### Takeaway
L'analisi d'immagine è il metodo più diffuso, ma è affidabile solo nella parte **grossa** della curva. Rispetto alla vagliatura ("sieving") l'errore è sotto il 30% nella parte grossa e arriva all'85–100% nei fini. Per questo la parte grossa (circa sopra il 70% di passante) si adatta con Swebrec e si **estrapola** verso i fini, oppure si applica una correzione dei fini tarata su campioni vagliati. Nella pratica la calibrazione di Kuz-Ram è un ricalcolo all'indietro del fattore di roccia A (e dell'esponente n) dalla dimensione mediana x50 misurata.

### Cited Findings
- **Sanchidrián et al. (2009)**, riportato da Bamford: rispetto alla vagliatura "an error of less than 30% in the coarse region" e "an error of less than 85–100% … for the fine region which means that image analysis is not reliable for fine particles". [letto, citazione secondaria dentro Bamford et al. 2017] — [Bamford, Esmaeili, Schoellig 2017, IJMRE](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijmre17.pdf)
- **Bamford et al. (2017)**, limiti elencati dell'analisi d'immagine: particelle fuse insieme o frammentate dall'immagine, conversione da superficie a volume, risoluzione inferiore alla vagliatura, forma delle particelle, densità costante. Per le foto 2D: oggetti di scala sul cumulo, distanza sotto i 20 m, forma del cumulo, polvere e luce. [letto] — [stesso PDF](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijmre17.pdf)
- **Bamford et al. (2017)**, risultati con drone e Split-Desktop: in media la curva sta "within 17% of the sieving analysis". L'errore sulle dimensioni caratteristiche (P20, P50, P80, ricavate adattando Swebrec) è entro il 2–5% del metodo manuale. Con più foto l'errore del metodo a drone **scende**, mentre quello manuale resta fermo. Gli autori ipotizzano un "minimum number of photos" per una soglia d'errore. L'errore è espresso in scala **logaritmica**: (log P80 da immagine − log P80 da vaglio)/log P80 da vaglio. [letto] — [stesso PDF](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijmre17.pdf)
- **Swebrec sulla parte grossa, poi estrapolata**: Swebrec si adatta alla parte affidabile (passante sopra circa il 70%) e si estrapola fino al 5–10% di passante. Sotto il punto di taglio dei fini ("fines cut-off") Swebrec segue meglio di Rosin-Rammler e lognormale. [seconda mano] — [Rock Mech Rock Eng 2024, s00603-024-03765-1](https://link.springer.com/article/10.1007/s00603-024-03765-1)
- Nel lavoro di Sanchidrián et al. (2009) l'errore massimo a una data dimensione dipende soprattutto dalla sua posizione rispetto al punto di taglio dei fini dell'immagine. [seconda mano] — [Rock Mech Rock Eng 2009, s00603-007-0161-8](https://link.springer.com/doi/10.1007/s00603-007-0161-8)
- Swebrec rappresenta la frammentazione misurata dal 100% al 5% di passante con errore sotto il 12%. Si segnala anche che molti lavori "lack a realistic error analysis or a statement on ranges of validity". [seconda mano] — [Rock Mech Rock Eng 2022, s00603-022-02856-1](https://link.springer.com/10.1007/s00603-022-02856-1)
- **WipFrag (Maerz e Zhou)**: i parametri di calibrazione (xc e n di Rosin-Rammler, usati per correggere i fini) si ricavano vagliando un campione **e insieme** fotografandolo. È proposto anche un metodo con campioni standard di frantumato vagliato. [seconda mano] — [Maerz, calibrazione, MST](https://web.mst.edu/norbert/pdf/caljour.pdf); [OSTI 398361](https://www.osti.gov/biblio/398361)
- Confronto alla cieca di quattro sistemi (FragScan, PowerSieve, Split, WipFrag) contro la vagliatura su cumuli artificiali controllati, con correzione dei fini applicata a Split e WipFrag. [seconda mano] — [Latham et al. 2003, MST](https://scholarsmine.mst.edu/geosci_geo_peteng_facwork/120)
- **Strayos**: segmentazione a rete neurale ("deep learning"). Il diametro è il lato corto del rettangolo minimo che contiene il blocco. La versione 3D pesa ogni blocco per area × altezza del cumulo. D10, D50 e D80 si leggono sulla curva **misurata**, non su quella adattata. Restituisce n di Rosin-Rammler (con Chung–Katsabanis, n = 0,842/(ln d80 − ln d50)) e b di Swebrec (pendenze uguagliate in d50, secondo Ouchterlony). La pagina non dichiara accuratezza, bande d'errore né correzione dei fini, e non confronta la frammentazione prevista con quella misurata. [letto] — [Strayos Fragmentation Analysis User Guide](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- Nel controllo qualità di Strayos l'obiettivo è "≥ 90 % correct outlines in spot check": un controllo sulla segmentazione, non sulla vagliatura. [seconda mano] — [Strayos Fragmentation QA/QC](https://help.strayos.com/portal/en/kb/articles/fragmen)
- **Taratura di Kuz-Ram**: il fattore di roccia A spesso richiede una calibrazione "euristica". In un esempio di cava si parte da A = 6,1 e si ritara a 5,6 per far coincidere la curva prevista con quella misurata (fonte su Scribd, da verificare). Il modello modificato di Lawal ritara A con l'analisi d'immagine. Su andesite (Split Desktop) l'errore massimo di Kuz-Ram sul passante è circa 7%, quello medio 4,94%. [seconda mano] — [Jurnal Teknologi UTM](https://journals.utm.my/jurnalteknologi/article/download/20743/8493/84253); [IJMGE, Saubi e Suglo](https://ijmge.ut.ac.ir/article_106412_e528c1f5f568bd6945745741228c5657.pdf); [Scribd](https://es.scribd.com/document/191990401/Blasting-Design-Desired-Fragmentation)
- Le tre versioni di Kuz-Ram si basano tutte sulla **mediana** x50 anche quando la chiamano "media". Spathis propone una correzione di A per questo. [seconda mano] — [Montanuniversität Leoben](https://pure.unileoben.ac.at/en/publications/the-median-versus-the-mean-fragment-size-and-other-issues-with-th/)
- Esiste un lavoro specifico sulla taratura di un modello di frammentazione per una miniera nuova. Non l'ho letto. [seconda mano, solo titolo] — [OneMine](https://onemine.org/documents/calibration-of-a-fragmentation-model-for-a-new-mining-operation)

### Inferences
- [dedotto] Gli errori dichiarati sono **asimmetrici** lungo la curva: P80 è misurabile (errore entro qualche decina di punti percentuali), P20 e i fini quasi no. Ne segue che, se si calibra un modello su una misura da immagine, i parametri che governano la parte grossa (x50, n) si possono tarare, mentre la coda fine resta un'estrapolazione del modello e non una misura.
- [dedotto] Ricalcolare A all'indietro da x50 è semplice algebra sull'equazione di Kuz-Ram, ma un solo x50 tara un solo parametro: n va controllato a parte, per esempio con x80/x50 secondo Chung–Katsabanis.
- [dedotto] La pratica di Strayos (D-valori letti sulla curva misurata e non su quella adattata) separa **misura** e **modello**, che è la stessa distinzione utile in una riconciliazione previsto/misurato.

### Gaps
- PortaMetrics: non ho trovato né aperto fonti sulla sua accuratezza.
- Non ho trovato una validazione indipendente con vagliatura per Strayos.
- Non ho letto per intero Sanchidrián 2009, quindi mancano i numeri esatti dell'errore per funzione di distribuzione.
- Non ho trovato una procedura **statistica** pubblicata (minimi quadrati pesati, numero minimo di volate) per tarare A e n su più volate: le fonti mostrano tarature su singoli casi.

---

## 3. Calibrare la legge di sito delle vibrazioni: regressione PPV–distanza scalata, numero minimo di eventi, intervalli, aggiornamento, software dei sismografi

### Takeaway
Lo standard pratico è una regressione ai minimi quadrati in scala log-log di PPV contro la distanza scalata (radice quadrata della carica per il suolo, radice cubica per l'aria), con una **seconda retta "upper bound" al 95%** parallela alla migliore. Le soglie sul numero di eventi cambiano di un ordine di grandezza da fonte a fonte: OSMRE raccomanda **almeno 30** eventi e R² ≥ 0,70, mentre Strayos genera un modello già da **3** volate. I software maturi mostrano all'utente **due numeri**: il previsto, cioè la mediana, e il previsto al 95%. BlastIQ disegna anche la banda di confidenza separata dalla banda di previsione. L'aggiornamento bayesiano è descritto in letteratura, ma non risulta in nessun software tra quelli trovati.

### Cited Findings
- **OSMRE BIVDEP 2.0** (Dipartimento dell'Interno USA) [letto] — [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf):
  - "best-fit line … using a least squares regression analysis" con distanza scalata a radice quadrata (SD2) per le vibrazioni e a radice cubica (SD3) per la sovrappressione d'aria.
  - "An upper bound line is also generated … using a confidence interval of at least ninety-five (95) percent. Up to two-hundred and twenty (220) monitored blast events … can be evaluated."
  - "It is recommended the user enter a minimum of thirty (30) monitored blast events to ensure the evaluation are statistically valid."
  - R² "should be no less than 0.70 … However, this does not suggest the data set is not valid if the R2 is less than 0.70. The lower the R2, the greater the amount of data scatter."
  - Le celle di calcolo della retta migliore e della "Upper Bound Line (95% Confidence)" non vanno modificate "under any circumstances".
  - Nell'esempio: PPV = A·SD2^(−B) con A = 37,18 (migliore) e A = 112,57 (upper bound al 95%), **stessa pendenza** B = 1,16, R² = 0,8328. Nel grafico compaiono anche "USBM RI 8507 Mean Line" e "Upper Bound Line" come riferimento.
  - Rimanda a "ISEE Blaster's Handbook, 18th Ed., Ch. 26 – Vibration" per l'analisi statistica.
- **Strayos, previsione di vibrazioni e sovrappressione** [letto] — [Strayos help, Vibration & Airblast](https://help.strayos.com/portal/en/kb/articles/vibration-airblast):
  - lo storico è tenuto per punto di misura e il modello della somma vettoriale della PPV usa la distanza scalata standard;
  - "at least three blasts" prima di generare il modello;
  - se lo storico è insufficiente si possono imporre K e N per una singola previsione;
  - la carica è il "maximum instantaneous charge firing within an 8ms time window";
  - le uscite sono due, "Predicted PPV" e "95% Predicted PPV", cioè il valore sotto cui il modello è sicuro al 95% che resti la PPV reale;
  - in tabella i superamenti dei limiti arancione e rosso sono evidenziati.
- **DataBlast Pro, modellazione delle vibrazioni** [letto] — [Datamine docs 2.13](https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/Vibration-Modelling.htm):
  - k è la "ground transmission constant, chosen from regression analysis" e a la "geological constant, usually around -1.3";
  - l'esportazione contiene "K50 (the most likely result) and … K95 (the 95th percentile result)";
  - il calcolo procede millisecondo per millisecondo, per confrontarlo con le tracce registrate su finestre diverse (8 ms, 25 ms).
- **BlastLogic, modellazione delle vibrazioni**: le costanti di sito (variabile ed esponente) si impostano per punto di misura. "Vibrations will not be calculated at a location which does not have a default variable and exponent": niente costanti, niente previsione. Gli eventi osservati entrano in una cronologia e si importano o esportano in CSV. Si può scegliere fra distanza pesata e distanza minima; quest'ultima è l'opzione conservativa. La pagina non descrive bande o percentili. [letto] — [Maptek help, Modelling](https://help.maptek.com/blastlogic/2022/topics/menus-and-tools/analysis/modelling.htm)
- **BlastIQ**: nel suo grafico a dispersione la linea nera piena è la regressione lineare, "with a 95% confidence region and a 95% prediction band". [seconda mano: snippet di ricerca, la pagina dà 403] — [support.blastiq.com 17599344823193](https://support.blastiq.com/hc/en-us/articles/17599344823193)
- **Instantel**: Blastware ha un modulo "Compliance" e un modulo "Advanced" a licenza separata. THOR gestisce eventi e conformità e offre "Signature Hole Analysis". Non ho trovato la documentazione di una regressione sulla distanza scalata. [seconda mano] — [Blastware Help, Scribd](https://www.scribd.com/doc/299109798/BlastwareHelp-pdf); [Environmental Expert, THOR](https://www.environmental-expert.com/software/event-management-and-compliance-reporting-software-524849)
- **Variabilità di K e α**: su un solo sito (6 fori, 5,4–12 kg per ritardo, 20–150 m), adattando la PPV complessiva si ottengono K da 154,88 a 288,40, α da 1,61 a 1,81 e R² da 0,72 a 0,84 **da foro a foro**, con errore medio di previsione del 29–40%. Separando onde P e onde R, l'R² sale a 0,85–0,96. La fonte non indica né intervalli né un numero minimo di eventi. [letto] — [Yang et al., Sensors 2024, PMC10934757](https://pmc.ncbi.nlm.nih.gov/articles/PMC10934757/)
- **Approccio bayesiano**: Rukhaiyar et al. (2021, Mining Metall. Explor.) stimano con un metodo bayesiano e Monte Carlo le distribuzioni dei parametri del modello USBM su **33** osservazioni in una cava di granito (Kerala) e lo confrontano coi minimi quadrati. Il lavoro nota che l'incertezza del modello USBM "rarely" viene caratterizzata. [seconda mano, solo abstract] — [OneMine](https://onemine.org/documents/uncertainty-estimation-in-blast-vibration-attenuation-model-using-bayesian-probabilistic-approach-mining-metallurgy-exploration-2021-)
- Altri lavori sullo stesso tema [seconda mano] — [HKU Hub](https://hub.hku.hk/handle/10722/200517); [Acta Geophysica, s11600-022-00727-5](https://link.springer.com/article/10.1007/s11600-022-00727-5):
  - un lavoro del 2015 su Rock Mech Rock Eng tratta gli intervalli di confidenza delle formule di progetto con analisi bayesiana e Monte Carlo;
  - un altro sceglie con metodo bayesiano il modello di regressione dalla sola distanza scalata.
- **Monte Carlo come uscita probabilistica**: in un lavoro sulle gallerie gemelle si dichiara direttamente la probabilità di superamento, P(PPV > 10 mm/s) = 5,2%. [seconda mano] — [MDPI Applied Sciences 15/23/12643](https://www.mdpi.com/2076-3417/15/23/12643)
- **Sharp e Yule (1998)**: dagli stessi dati ricavano tre equazioni di previsione, media, non superamento al 95% e upper bound. [seconda mano] — [Shock and Vibration, DOAJ](https://doaj.org/article/eb8b65c3f3fb43cc8b9510eefe102541)
- Lo studio sismico della Pennsylvania (2004) usa PPV = k·(D/W^0,5)^A, con k intercetta e A pendenza, e nota che le equazioni da regressione funzionano nei piani di sito "when done properly". [seconda mano] — [PA DEP 2004](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/State%20Reports/2004%20Seismic%20Research.pdf)

### Inferences
- [dedotto] Nell'esempio OSMRE la retta "al 95%" ha la **stessa pendenza** della migliore e l'intercetta moltiplicata per circa 3,03. È quindi una retta parallela spostata in base alla dispersione dei residui, cioè di fatto un limite di **previsione** su un singolo evento, anche se OSMRE la chiama "confidence interval". BlastIQ invece separa "confidence region" (dove sta la retta media) e "prediction band" (dove cadrà il prossimo evento). Sono due domande diverse, e confonderle sottostima l'incertezza del singolo sparo.
- [dedotto] Fra 3 eventi (Strayos) e 30 (OSMRE) c'è la differenza fra un software che vuole dare subito un numero e un ente che vuole un numero difendibile. Con 3 punti e 2 parametri restano 1 solo grado di libertà, e un intervallo di previsione t-Student al 95% con 1 grado di libertà ha quantile 12,7: la banda è enorme e l'utente dovrebbe vederla.
- [dedotto] Quanto pesa questa dispersione si vede dal dato letto: fra fori dello **stesso** sito K varia quasi del doppio (154 contro 288). Questo argomenta per mostrare sempre la banda e non solo la retta.
- [dedotto] La finestra degli 8 ms per la massima carica istantanea compare uguale in Strayos e in BlastLogic: è la convenzione del settore per la carica che entra nella distanza scalata.

### Gaps
- NOMIS e Instantel: nessuna documentazione primaria trovata sulla regressione di sito nei loro software.
- Non ho trovato uno standard normativo (USBM RI 8507, BS 7385, norme europee) che fissi un numero minimo di eventi diverso dai 30 di OSMRE. Il capitolo 26 dell'ISEE Blaster's Handbook è citato ma non è accessibile.
- Aggiornamento continuo (bayesiano sequenziale o finestra mobile) **dentro un software commerciale**: nessuna evidenza trovata. In letteratura c'è solo la stima bayesiana su un gruppo di dati fisso (Rukhaiyar, 33 eventi).
- Non ho verificato come OSMRE calcoli esattamente la retta al 95% (per esempio intercetta + 1,645·σ dei residui oppure t·σ·√(1+1/n+…)): il foglio non mostra la formula nel testo.

---

## 4. Apprendimento automatico per prevedere la volata (reti neurali, foreste casuali su PPV, proiezioni, frammentazione): che cosa è pubblicato, dimensioni dei dati, accuratezza, critiche

### Takeaway
La letteratura è vasta e quasi sempre dichiara che l'apprendimento automatico batte le formule empiriche, ma i dati sono piccoli (spesso **meno di 100–150 volate**, quasi sempre da un sito solo) e la validazione è di solito una divisione **casuale** che mescola dati dello stesso sito fra addestramento e prova. Gli stessi autori lo riconoscono come possibile gonfiamento delle metriche. Le pratiche più solide sono il tenere fuori un sito intero, un insieme di validazione esterno e la divisione per volata invece che per misura. Su proiezioni e frammentazione l'evidenza è ancora più sottile che sulla PPV.

### Cited Findings
- **Studio PPV su dati raccolti dalla letteratura (MDPI Mining 2026)** [letto] — [MDPI Mining 6(2):32](https://www.mdpi.com/2673-6489/6/2/32):
  - dati e modelli: 506 dati da 12 fonti, 120 rimossi con filtro IQR, 386 usati; divisione casuale 70/30 (270 di addestramento, 116 di prova); il miglior modello è un processo gaussiano ottimizzato con metodo bayesiano (BO-GPR), con r = 0,984 e VAF 96,8% in prova;
  - gli autori sulla validazione: "the random 70/30 split likely places data from the same site in both subsets, potentially inflating generalization metrics" e "cross-site leakage remains a limitation". Raccomandano il "leave-one-site-out" per il futuro;
  - sui dati rimossi, gli autori ammettono che alcuni record con PPV alta "may represent valid extreme events";
  - sull'uso fuori dall'intervallo di addestramento: estrapolare oltre R < 45 m o Q > 313 kg "may yield unreliable predictions";
  - sugli ingressi: mancano spalla, spaziatura, borraggio e fattore di carica.
  - Nel testo l'ANN compare con due metriche diverse (r = 0,907 e R = 0,882) senza che siano riconciliate. Incoerenza interna.
- Uno studio SSA-ANN sulla PPV ha **55** record (45 fra addestramento e prova, 10 di validazione indipendente) e cita la dimensione ridotta come limite. [seconda mano] — [MDPI Algorithms 18(9):543](https://doi.org/10.3390/a18090543)
- Un quadro di intelligenza artificiale spiegabile per la PPV usa il "leave-one-site-out and external validation" per verificare la trasferibilità fra miniere. [seconda mano] — [ScienceDirect S2590123025021188](https://www.sciencedirect.com/science/article/pii/S2590123025021188)
- Un modello ibrido per le proiezioni ("flyrock") è validato su dati di campo di due luoghi (Malesia e Istanbul), con R² = 0,8778 sul caso applicativo. [seconda mano] — [Rock Mech Rock Eng 2025, s00603-025-04730-2](https://link.springer.com/article/10.1007/s00603-025-04730-2)
- Una rassegna sistematica dell'apprendimento automatico in miniera a cielo aperto (57 studi) trova che la dimensione dei dati è dichiarata in modo incoerente: si va da meno di 100 volate a basi industriali. La conclusione è che l'impiego è limitato da "site specificity, inconsistent reporting, and heterogeneous validation". [seconda mano] — [MDPI Applied Sciences 16(7):3246](https://doi.org/10.3390/app16073246)
- Altri casi riportati dagli stessi autori [seconda mano] — [stessa rassegna e risultati di ricerca](https://doi.org/10.3390/app16073246):
  - 125 campioni di PPV con generalizzazione dichiarata limitata fra geologie diverse;
  - 102 eventi in galleria, dove l'ottimizzazione ha **peggiorato** due modelli su tre e la causa è stata attribuita ai pochi dati;
  - 63 volate per la frammentazione, divise **per volata** per evitare la fuga di informazioni ("data leakage").
- Una rassegna "state-of-the-art" sugli effetti ambientali delle volate dice che l'apprendimento automatico supera i modelli empirici per proiezioni, vibrazioni, sovrascavo ("backbreak"), polveri e frammentazione, ma che alcune soglie trovate vanno trattate come "testable hypotheses requiring independent validation". [seconda mano] — [ResearchGate 377155147](https://www.researchgate.net/publication/377155147_State-of-the-art_review_of_machine_learning_and_optimization_algorithms_applications_in_environmental_effects_of_blasting)
- Asteris e Armaghani (2025) criticano il fatto che molti modelli per la PPV usano solo carica per ritardo e distanza, cioè gli stessi ingressi della formula empirica. Propongono di dare in ingresso al modello l'uscita della formula empirica ("empirical-driven ML"). [seconda mano] — [engrxiv / Bull Eng Geol Environ](https://engrxiv.org/preprint/download/6353/10434)
- Un'altra strada contro i pochi dati è generare dati sintetici per allargare il campione. [seconda mano] — [ScienceDirect S1568494625015765](https://www.sciencedirect.com/science/article/pii/S1568494625015765)

### Inferences
- [dedotto] Con 50–400 record e una divisione casuale, metriche come r = 0,98 descrivono la capacità di **interpolare dentro un sito**, non di prevedere una cava nuova. Una regressione di sito con 30 eventi (OSMRE) ha lo stesso campo di validità ma dichiara la propria banda.
- [dedotto] La critica più forte e ricorrente non è "l'apprendimento automatico non funziona", ma tre cose: la validazione non separa i siti, gli eventi estremi vengono tolti come anomalie, e l'estrapolazione fuori dall'intervallo dei dati non viene dichiarata. Nessuno degli studi letti fornisce una **banda di previsione** sul singolo evento: riportano metriche aggregate (r, VAF, RMSE).

### Gaps
- Non ho trovato una rassegna critica dedicata che rifaccia gli studi pubblicati con validazione per sito e misuri quanto cala l'accuratezza.
- Frammentazione e proiezioni con l'apprendimento automatico: ho trovato solo studi su un sito, nessun confronto fra siti.
- Le cifre di accuratezza della maggior parte degli studi sono [seconda mano] (abstract e snippet), salvo MDPI Mining 6(2):32.

---

## 5. Come gli strumenti migliori DICHIARANO l'incertezza all'utente (bande, livelli di confidenza, stati "dati insufficienti")

### Takeaway
I modi documentati sono quattro:
1. **coppia di numeri**: previsto + previsto al 95% (Strayos), oppure K50 + K95 (DataBlast);
2. **banda disegnata**: retta media + regione di confidenza + banda di previsione (BlastIQ); retta migliore + retta upper bound al 95% + rette di riferimento USBM (OSMRE);
3. **soglie di qualità dichiarate**: almeno 30 eventi, R² ≥ 0,70 come guida e non come scarto (OSMRE);
4. **rifiuto o ripiego esplicito quando mancano i dati**: niente modello sotto 3 volate e possibilità di forzare K e N "per questa previsione" (Strayos); niente calcolo dove mancano le costanti (BlastLogic); colonne del reale nascoste e contatore delle volate con dato (Kirra).

Sulla frammentazione nessuno strumento letto dichiara una banda d'errore: le bande stanno solo nella letteratura.

### Cited Findings
- Strayos: "Predicted PPV" e "95% Predicted PPV", la seconda descritta come il valore sotto cui il modello è sicuro al 95% che resti la PPV reale. La linea al 95% sul grafico è il limite superiore. Servono "at least three blasts" per il modello, e con storico insufficiente si forzano K e N per una sola previsione. [letto] — [Strayos Vibration & Airblast](https://help.strayos.com/portal/en/kb/articles/vibration-airblast)
- DataBlast: "K50 (the most likely result) and K95 (the 95th percentile result)" nell'esportazione. [letto] — [Datamine DataBlast Pro 2.13](https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/Vibration-Modelling.htm)
- BlastIQ: "95% confidence region and a 95% prediction band" attorno alla regressione. [seconda mano] — [support.blastiq.com 17599344823193](https://support.blastiq.com/hc/en-us/articles/17599344823193)
- OSMRE BIVDEP: minimo raccomandato di 30 eventi. R² ≥ 0,70 è una guida ("does not suggest the data set is not valid if the R2 is less than 0.70. The lower the R2, the greater the amount of data scatter"). Il periodo dei dati è stampato nel rapporto ("collected intermittently between … 07/27/00 and 08/29/01"). Le celle di calcolo sono protette dall'utente. [letto] — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- BlastLogic: "Vibrations will not be calculated at a location which does not have a default variable and exponent". Offre l'opzione conservativa della distanza minima al posto di quella pesata. [letto] — [Maptek Modelling](https://help.maptek.com/blastlogic/2022/topics/menus-and-tools/analysis/modelling.htm)
- BlastLogic, rapporti di carica: filtro "Out-of-tolerance rows", opzione "Exclude decks without measurements", colori dell'errore di profondità configurabili dal sito. [letto] — [Maptek Charging Report](https://help.maptek.com/blastlogic/2025.2/topics/menus-and-tools/charging/charging-report.htm)
- Kirra: colonne del reale nascoste finché non si importa, contatore delle volate con reale, soglie di colore 90% e 70%. [letto] — [Kirra conformance](https://brentbuffham.github.io/kirra-docs/scheduler/conformance.html)
- Strayos, frammentazione: D10, D50 e D80 letti sulla curva misurata, con le adattate (Rosin-Rammler, Swebrec) mostrate a fianco. Nessuna banda né accuratezza dichiarata. [letto] — [Strayos Fragmentation User Guide](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- Letteratura sulla frammentazione: errore d'immagine sotto il 30% nella parte grossa e all'85–100% nei fini (Sanchidrián, via Bamford). Molti lavori non danno un'analisi d'errore né un campo di validità. [letto / seconda mano] — [Bamford 2017](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijmre17.pdf); [s00603-022-02856-1](https://link.springer.com/10.1007/s00603-022-02856-1)
- Forma probabilistica dichiarata: "P(PPV > 10 mm/s) = 5,2%" (Monte Carlo). [seconda mano] — [MDPI Applied Sciences 15/23/12643](https://www.mdpi.com/2076-3417/15/23/12643)
- Apprendimento automatico: gli autori dichiarano in prosa i limiti d'uso, per esempio "may yield unreliable predictions" fuori da R ≥ 45 m e Q ≤ 313 kg. Non c'è una banda numerica per la singola previsione. [letto] — [MDPI Mining 6(2):32](https://www.mdpi.com/2673-6489/6/2/32)

### Inferences
- [dedotto] La forma più diffusa nei software di vibrazione è la **coppia mediana / 95%**, non un intervallo simmetrico: all'utente interessa il lato del superamento, e la soglia di legge si confronta col 95%.
- [dedotto] Per lo stato "dati insufficienti" si osservano tre comportamenti diversi:
  - **rifiuto**: BlastLogic senza costanti non calcola;
  - **soglia bassa con ripiego manuale**: Strayos a 3 volate più K e N forzati;
  - **avviso senza blocco**: OSMRE raccomanda 30 eventi e R² ≥ 0,70 ma non rifiuta.
  Nessuno degli strumenti letti mostra che la banda si **allarga** con pochi dati, né dichiara quanti eventi stanno dietro al modello accanto al numero previsto. Su questo nessuna fonte aperta mostra una pratica.
- [dedotto] Quando le fonti usano "confidenza 95%" per una retta parallela (OSMRE), confondono la confidenza sulla media con la previsione sul singolo evento. La distinzione di BlastIQ (regione contro banda) è la più corretta fra quelle trovate.

### Gaps
- Non ho potuto vedere le schermate né i testi d'interfaccia di BlastIQ, perché le pagine di supporto danno 403.
- Non ho trovato strumenti che dichiarino l'incertezza sulla frammentazione prevista (bande attorno a una curva di Kuz-Ram) né sulla distanza delle proiezioni.
- Non ho trovato come Instantel THOR o NOMIS presentino all'utente la legge di sito e la sua incertezza.
