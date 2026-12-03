# Letture sotto soglia («No Trigger», «< X mm/s») nella legge di sito PPV = K·SD^-β

Legenda: **[letto]** = testo primario aperto e letto da me (PDF estratto con `pdftotext` o pagina letta con WebFetch); **[seconda mano]** = frammento di un risultato di ricerca o fonte secondaria; **[dedotto]** = mia inferenza, compresa una simulazione Monte Carlo fatta da me (descritta sotto, non pubblicata da nessuno).
Strumenti: WebSearch e WebFetch funzionavano. Diversi PDF sono arrivati come binari compressi: li ho salvati ed estratti con `pdftotext` e li segno [letto]. Non ho aperto il codice del repository.

---

## 1. Che cosa dicono (o lasciano intendere) norme e guide sugli eventi non registrati nei dati di una legge di sito

### Takeaway
L'unico testo ufficiale trovato che affronta **esplicitamente** gli eventi «non triggerati» in una regressione di sito è la documentazione del programma OSMRE BIVDEP 2.0. Lascia due possibilità all'utente: **scartare** il record oppure **sostituirlo con la soglia di trigger** (es. 0,05 in/s ≈ 1,27 mm/s). Chiede di tenere questi record **sotto il 5%** del data set «per non distorcere i risultati». Non propone la sostituzione con metà soglia né la regressione censurata. Per USBM RI 8507/8485, Dowding, ISEE Blasters' Handbook, AS 2187.2 App. J, BS 5228-2, BS 6472-2, DIN 4150-3 e UNI 9916 non ho trovato nessun passo, letto o riportato, che parli dei non-trigger nella regressione.

### Cited Findings
- **OSMRE BIVDEP 2.0 (Blast-Induced Vibration Data Evaluation Program, OSMRE Appalachian Region, Pittsburgh)** [letto]. Il punto 13, «Important Guidance», dice testualmente: «For blast logs or seismograph records indicating the unit did not trigger to record the PPV and or the AB, the user may choose to eliminate the blast record from the BIVDEP data set or may choose to enter the trigger threshold settings for the unit (e.g. PPV = 0.05 inch/sec, AB = 120 db). To avoid biasing the BIVDEP results, the data set should not contain a large percentage of records (less than 5%) where the unit did not trigger. Refer to the ISEE Field Practice Guidelines for Blasting Seismographs, 2015 for guidance on blasting seismograph threshold settings.» La stessa avvertenza compare nella tabella dei campi, sia per la PPV sia per l'airblast. — [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- BIVDEP, metodo [letto]:
  - regressione ai minimi quadrati su grafico log-log di PPV contro SD2 = D/√W, cioè la distanza divisa per la radice della carica per ritardo (finestra di 8 ms);
  - una «Upper Bound Line» con «a confidence interval of at least ninety-five (95) percent»; la retta superiore ha **la stessa pendenza** della retta media e solo l'intercetta più alta (nell'esempio A = 37,18 per la media, A = 112,57 per la retta superiore, B = −1,16);
  - al massimo 220 eventi; si raccomandano «a minimum of thirty (30) monitored blast events» e un R² di almeno 0,70.

  Per l'interpretazione la documentazione rimanda al Blasters' Handbook ISEE, 18ª ed., cap. 26 «Vibration», pp. 551-630. — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- Il grafico d'esempio di BIVDEP disegna anche la «USBM RI 8507 Mean Line» e la «USBM RI 8507 Upper Bound Line» come riferimento [letto]. RI 8507 è quindi usato come **termine di paragone** delle rette. Nel testo BIVDEP non ho trovato regole di RI 8507 sui non-trigger. — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- AS 2187.2-2006, Appendice J [seconda mano]:
  - è un'appendice **informativa**;
  - dà la forma V = K(R/Q^½)^−B e dice che il calcolo «requires the use of site measurements to quantify the site factors». — [EPA WA, Appendix M](https://www.epa.wa.gov.au/sites/default/files/PER_documentation2/Appendix%20M%20-Vibration%20%26%20Overpressure.pdf)
  - I valori di default (K = 1140, B = 1,6, «average free-face blasting conditions» secondo AS 2187.2-2000) sono riportati dall'help di Arup. — [Arup Strutt help](https://strutt.arup.com/help/Vibration/BlastVibration.htm)
  - Sul trattamento dei dati sotto soglia non ho trovato nessun testo.
- BS 5228-2:2009+A1:2014 [seconda mano]: l'Annex E (informativo) si intitola «Prediction of vibration levels» e contiene una «Figure E.1 – Scaled distance graph». Non ho trovato il testo che dica come trattare i non-trigger. — [Nottinghamshire, copia BS 5228](https://www.nottinghamshire.gov.uk/media/110052/british-standard-bs5228-2009.pdf)
- Prassi britannica, caso reale (Cemex, ES cap. 8 «Blast Vibration», Halkyn NW extension, agosto 2025) [letto]:
  - «Seismographs used to record ground vibration routinely have a trigger level set at 0.5 mm/s to avoid a large number of false triggers… Three events resulted in the seismograph not triggering (DNT) meaning the vibration was below 0.5 mm/s» (3 eventi su 37);
  - nella tabella dei dati per la regressione le righe DNT compaiono come «DNT» (es. 17/10/2024, 1461 m: «DNT DNT DNT DNT»);
  - la regressione dà rette al **95% e al 99,9% di confidenza**, ma il testo **non dice** se i DNT sono stati scartati o sostituiti;
  - il modello al 95% viene usato fino a **3,3 km** per affermare quanta carica servirebbe a un'altra cava per produrre 0,5 mm/s, cioè proprio nella zona dei DNT;
  - cita BS 6472-2, PAN 50 Annex D e MTAN1.

  — [Cemex, Halkyn NW ES Chapter 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true)
- Prassi australiana nei registri di conformità [seconda mano]:
  - Holcim Lynwood definisce «DNT <(X)dB = Did Not Trigger with monitoring equipment set at a trigger point of "X"dB», cioè il non-trigger è registrato come **limite superiore** (dato censurato a sinistra), non come zero. — [Holcim Lynwood, env. monitoring](https://www.holcim.com.au/sites/australia/files/2023-10/env-mon2223-lynwood.pdf)
  - Boral Peppertree scrive «results are below the trigger levels for both Ground Vibration and Overpressure». — [Boral Peppertree](https://boral.com.au/peppertree-poela-blasting-monitoring-data-mar-2024)
- UNI 9916 e DIN 4150-3 [seconda mano]: la ricerca ha trovato solo indici di tesi italiane che le citano accanto a USBM per le volate. Nessun passo sulla legge di sito o sulla soglia di trigger. — [Tesi Fabbri, UniBO 2007](https://amsdottorato.unibo.it/id/eprint/9/1/_Fabbri_Anna__2007.pdf)

### Inferences
- [dedotto] La regola BIVDEP «meno del 5%» è un **limite di tolleranza**, non un metodo: riconosce che scartare e sostituire con la soglia sono entrambi distorsivi, e li accetta solo quando i casi sono pochi. La mia simulazione (punto 3) dà ragione all'ordine di grandezza: con il 2% di non-trigger le scelte non si distinguono, con il 13-35% sì.
- [dedotto] Nella prassi, il «DNT < X» dei registri australiani e britannici è già scritto come **dato censurato** (si sa solo che PPV < X). Il trattamento statistico coerente con questa notazione è la verosimiglianza censurata, che però nessuna norma trovata prescrive.
- [dedotto] Le norme che definiscono i **limiti** (DIN 4150-3, BS 7385/5228, UNI 9916) di solito non entrano nella costruzione statistica della legge di sito. Il loro silenzio sui non-trigger è quindi probabilmente strutturale, non una dimenticanza. Non l'ho verificato sui testi.

### Gaps
- Non ho letto i testi primari di USBM RI 8507 e RI 8485, Dowding «Construction Vibrations», ISEE Blasters' Handbook cap. 26, AS 2187.2 App. J, BS 5228-2 Annex E, BS 6472-2, DIN 4150-3, UNI 9916: non sono in accesso libero o la ricerca non li ha restituiti. Non posso quindi dire che cosa dicono sui non-trigger, né confermare che tacciano.
- BIVDEP non dice come calcola la retta al 95%: non ho trovato la formula, cioè se usa un intervallo di predizione o di confidenza, e se a una o due code. Dal foglio d'esempio la retta superiore è una traslazione parallela della media.
- Nel caso Cemex il trattamento dei 3 DNT nella regressione non è dichiarato.

---

## 2. Soglie di trigger tipiche dei sismografi e come nasce un rapporto «No Trigger»

### Takeaway
Le linee guida ISEE indicano come **punto di partenza 0,05 in/s (≈ 1,27 mm/s)** per la velocità, «leggermente sopra il fondo» del sito. Nel Regno Unito e in Australia si legge spesso **0,5 mm/s**. Gli strumenti permettono soglie molto più basse: Instantel Minimate da 0,25 mm/s, Minimate Pro e Blastmate III da 0,13 mm/s, Syscom MR3000BLA da 0,1 mm/s. Un «No Trigger» non è una misura: dice solo che **nessun canale ha superato la soglia** durante l'attesa. Per costruzione è un dato **censurato a sinistra** al valore della soglia.

### Cited Findings
- ISEE Field Practice Guidelines for Blasting Seismographs [seconda mano: copia ospitata da un'azienda, edizione non certa]: «The trigger level should be programmed low enough to trigger the unit from blast vibrations and high enough to minimize the occurrence of false events. The level should be slightly above the expected background vibrations for the area. A good starting level is 0.05 in/s.» — [ISEE guidelines (copia uttamblastech)](https://uttamblastech.com/wp-content/uploads/2024/06/ISEE_guidelines.pdf). Il PDF ufficiale ISEE 2020 risulta in ricerca ma dava 404 al fetch: [ISEE FPG 2020](https://isee.org/docs/default-source/isee-digital-downloads/isee-field-practice-guidelines-for-blasting-seismographs-2020.pdf?sfvrsn=877e0edf_3)
- Le linee guida ISEE sono state riviste (approvazione 2015, aggiornamento 2017) [letto: Eltschlager & Mann, «ISEE Blasting Seismograph Standards 2017»]. La specifica di prestazione chiede un'accuratezza di **«+/- 5% or +/-0.5 mm/sec (+/-0.02 in/sec), whichever is larger»** fra 4 e 125 Hz. — [Eltschlager & Mann 2017, mirror PA DEP](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/OSM%20Reports/ISEE%202017%20Eltschlager%20-%20ISEE%20Blasting%20Seismograph%20Standards%202017%20(2).pdf)
- OSMRE BIVDEP usa come esempio di soglia **PPV = 0,05 in/s e airblast = 120 dB** [letto]. — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- Regno Unito, prassi di cava: soglia «routinely» a **0,5 mm/s**, «coincides with the lower threshold of human perception» [letto]. — [Cemex Halkyn ES cap. 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true)
- Campo di soglia sismica regolabile per strumento [seconda mano, schede tecniche viste in ricerca]:
  - Instantel Minimate: 0,25-127 mm/s (0,01-5 in/s). — [scheda Minimate](https://cdn.shopify.com/s/files/1/0037/6635/3966/files/54497_Instantel_Minimate.pdf), [Pine Environmental](https://www.pine-environmental.com/products/instantel_minimate)
  - Instantel Minimate Pro: 0,13-254 mm/s.
  - Instantel Blastmate III: 0,125-254 mm/s.
  - Syscom MR3000BLA: minimo 0,1 mm/s. — [Syscom MR3000BLA](https://www.syscom.ch/wp-content/uploads/MR3000BLA_datasheet.pdf)
  - Syscom MR3003BLA: minimo 0,01 mm/s. — [Syscom MR3003BLA](https://www.syscom.ch/wp-content/uploads/MR3003BLA_datasheet.pdf)
- Una procedura del West Virginia DOT chiede di impostare il «Geo trigger minimum level at 0.5 inches per second» [seconda mano]: è **dieci volte** il valore ISEE, quindi le soglie delle singole committenze possono essere molto alte. — [WVDOT M1070040](https://webapps.transportation.wv.gov/TWS/WVDOTDocumentStorageMigration/PDF/Transportation/highways/mcst/Material%20Procedures/M1070040.pdf)
- Spesso il trigger dell'airblast segue quello del geofono: nel caso Cemex gli stessi tre eventi risultano non registrati anche per la sovrappressione [letto]. — [Cemex Halkyn ES cap. 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true)

### Inferences
- [dedotto] Con l'accuratezza ISEE di ±0,5 mm/s, una lettura **registrata** vicino a una soglia di 0,5-1,3 mm/s ha già un errore relativo fra il 40% e il 100%. I punti appena sopra soglia sono quindi rumorosi proprio dove la censura comincia, e questo rafforza la distorsione della coda lontana.
- [dedotto] Siccome la soglia è **una scelta dell'operatore** e cambia per strumento e per campagna (0,13 / 0,25 / 0,5 / 1,27 mm/s…), un archivio di più campagne ha **più livelli di censura**. Un dato senza la sua soglia non si può trattare correttamente: «No Trigger» senza il valore di soglia è un'informazione persa.
- [dedotto] Un non-trigger può avere anche cause diverse dalla vibrazione bassa: strumento spento, batteria scarica, memoria piena, geofono non accoppiato. Il «DNT < X» si può considerare censura solo se l'apparecchio era armato. Nelle fonti questa distinzione non è discussa.

### Gaps
- Non ho trovato schede di Nomis, Sigicom, White Industrial Seismology o GeoSonics con la soglia minima o di default. La pagina del manuale White trovata dà un campo di **misura** (1,0-58 mm/s sulla scala 10 IPS), non una soglia.
- Non ho letto un manuale Blastware/Instantel che descriva il contenuto del rapporto «No Trigger». Per esempio, non so se registra la PPV massima vista durante l'armamento (alcuni strumenti hanno modalità di istogramma continuo che rendono il non-trigger superfluo).

---

## 3. Letteratura sulla distorsione da esclusione dei dati sotto soglia e proposte di regressione censurata o troncata

### Takeaway
Nella letteratura specifica delle **volate** non ho trovato nessun articolo che quantifichi la distorsione da non-trigger o che proponga una regressione Tobit o a massima verosimiglianza censurata per K e β. La letteratura **sismologica** sulle leggi di attenuazione dei terremoti (GMPE) tratta invece il problema da vent'anni, perché le reti registrano anch'esse solo quando scattano:
- Bragato (2004, BSSA) propone la **regressione troncata**;
- Slejko & Bragato (2008) la applicano al Nord-Est italiano e trovano un'attenuazione **più rapida** a grande distanza;
- Kuehn et al. (2020) mostrano che ignorare la troncatura dà modelli distorti, soprattutto **a grande distanza e con soglie alte**, e **sottostima la deviazione standard**.

La statistica ambientale dei «non rilevati» (Helsel) giudica inaccurata la sostituzione con metà soglia. La mia simulazione conferma la direzione: **β si appiattisce e K cala**, quindi la retta al 95% è troppo prudente lontano e **troppo poco prudente vicino**.

### Cited Findings
- Bragato P.L., «Regression Analysis with Truncated Samples and Its Application to Ground-Motion Attenuation Studies», BSSA 94(4), 2004 [letto: abstract].
  - Il problema: il campione è ristretto alle stazioni che scattano, «so that bias may be introduced in the estimation of regression parameters».
  - Propone «a technique based on truncated regression analysis» che «does not require knowledge of which stations did not trigger», più una «randomly truncated regression analysis» per soglie che variano nel tempo (trigger STA/LTA).
  - Prove su dati sintetici e su dati reali europei e del Friuli-Venezia Giulia e Veneto.
  - L'abstract non dice in che direzione va la distorsione.

  — [BSSA 94-4, abstract](https://seismosoc.org/Publications/BSSA_html/bssa_94-4/03083.html)
- Slejko D. & Bragato P.L., «New ground motion attenuation relations for north-eastern Italy…», Boll. Geof. Teor. Appl. 49(3-4), 2008, pp. 315-327 [letto].
  - Nella stima, gli autori della relazione regionale «have taken into account the bias induced by non-triggering stations and adopted the techniques for Truncated Regression Analysis (TRA) described by Bragato (2004)».
  - L'abstract nota che la nuova relazione mostra una «fast attenuation in the far field» e un'**alta deviazione standard**, che spinge i valori di pericolosità verso l'alto.

  — [Slejko & Bragato 2008, PDF OGS](https://bgo.ogs.it/sites/default/files/pdf/bgta49.3.4_BRAGATO.pdf)
- Kuehn N.M. et al., «A Bayesian model for truncated regression for the estimation of empirical ground-motion models», Bull. Earthquake Eng. 18 (2020) 6149-6179, DOI 10.1007/s10518-020-00943-8 [seconda mano: snippet dell'abstract].
  - Ignorare la troncatura «leads to biased models»;
  - le differenze «occur at larger distances, and are more severe for the high trigger level data»;
  - «for untruncated regression, the values of the standard deviations are underestimated».

  — [scheda Buffalo](https://researchconnect.buffalo.edu/en/publications/a-bayesian-model-for-truncated-regression-for-the-estimation-of-e/)
- Kuehn & Kishida, studio sul Medio Oriente [seconda mano]: l'approccio troncato dà «a notably steeper attenuation compared to models that do not account for truncation». — [SSA session gallery](https://seismosoc.secure-platform.com/a/solicitations/24/sessiongallery/479/application/6655)
- Statistica dei non rilevati (Helsel & Lee, NADA per R, useR! 2008) [seconda mano: snippet; il PDF rimandava a una pagina che non lo contiene]: «The typical solution of substituting one-half the detection limit and proceeding with regression, t-tests, etc., has repeatedly been shown to be inaccurate». Il pacchetto offre la regressione censurata a massima verosimiglianza (`cenreg`) e una retta non parametrica di tipo Kendall/Theil-Sen per dati censurati. — [Helsel & Lee, abstract useR! 2008](https://r-project.org/nosvn/conferences/useR-2008/abstracts/Helsel+Lee.pdf)
- Una revisione CDC [seconda mano] riporta che la sostituzione con LOD/2 o LOD/√2 «could result in substantial bias when the proportion of censored data was large». Un caso studio su fornelli ha invece trovato threshold/2 la sostituzione meno distorta per medie e deviazioni standard: il giudizio dipende dalla frazione censurata e dalla statistica che si stima. — risultati di ricerca: [PMC8224532](https://pmc.ncbi.nlm.nih.gov/articles/PMC8224532)
- Lavori sulle volate trovati, nessuno sui non-trigger [seconda mano]:
  - Saha Dauji (IJGEE 2021) raccomanda le espressioni al 95% con circa 40 eventi. — [IDEAS/RePEc](https://ideas.repec.org/a/igg/jgee00/v12y2021i1p1-19.html)
  - Sensors 2024 sulla «discreteness» dei parametri di attenuazione. — [PMC10934757](https://pmc.ncbi.nlm.nih.gov/articles/PMC10934757/)

### Simulazione propria [dedotto — Monte Carlo, non una fonte]
Impostazione:
- legge vera log10 PPV = log10 1140 − 1,6·log10 SD + ε, con σ = 0,25 in log10 (K e B sono i default AS 2187.2 riportati da Arup);
- 40 eventi per data set, SD log-uniforme (SD in m/kg^½), 400 ripetizioni, mediane dei parametri;
- «retta al 95%» = K·10^(1,645σ) (percentile unilaterale dei residui, senza incertezza sui parametri);
- metodi confrontati: OLS su tutti i dati veri («vero»), scarto dei non-trigger, sostituzione con la soglia, sostituzione con metà soglia, Tobit a massima verosimiglianza censurata.

| caso | % sotto soglia | metodo | β | K50 | PPV95 a SD=3 | PPV95 a SD=150 |
|---|---|---|---|---|---|---|
| soglia 0,5 mm/s, SD 5-100 | 2% | vero / scarta / soglia / metà / Tobit | 1,61 / 1,58 / 1,60 / 1,62 / 1,61 | 1164 / 1094 / 1143 / 1183 / 1165 | 504 / 479 / 492 / 522 / 491 | 0,93 / 0,98 / 0,93 / 0,94 / 0,90 |
| soglia 0,5, SD 5-300 | 21% | vero / scarta / soglia / metà / Tobit | 1,60 / 1,49 / 1,39 / 1,56 / 1,60 | 1134 / 864 / 642 / 998 / 1148 | 499 / 421 / 341 / 453 / 492 | 0,94 / 1,25 / 1,46 / 1,01 / 0,95 |
| soglia 1,27, SD 5-100 | 13% | vero / scarta / soglia / metà / Tobit | 1,60 / 1,48 / 1,49 / 1,63 / 1,60 | 1147 / 834 / 870 / 1247 / 1151 | 507 / 407 / 404 / 541 / 493 | 0,97 / 1,26 / 1,16 / 0,90 / 0,95 |
| soglia 1,27, SD 5-300 | 35% | vero / scarta / soglia / metà / Tobit | 1,61 / 1,46 / 1,14 / 1,36 / 1,61 | 1167 / 815 / 331 / 593 / 1208 | 518 / 414 / 251 / 358 / 516 | 0,97 / 1,38 / 2,91 / 1,75 / 0,94 |

(Valori veri della retta al 95%: 507 mm/s a SD=3 e 0,97 mm/s a SD=150.)

### Inferences
- [dedotto, dalla simulazione] **Scartare** i non-trigger è una **troncatura**: a SD grande restano solo i residui positivi, la nube lontana si alza, **β si appiattisce** (1,6 → circa 1,46-1,49) e **K cala** (circa −25/−30%). La retta ruota attorno al baricentro dei dati: **lontano sovrastima** (retta al 95% a SD=150 più alta del 30-40%) e **vicino sottostima** (−18/−20% a SD=3, cioè non prudente proprio dove la PPV conta per i danni). La σ cambia di poco.
- [dedotto] **Sostituire con la soglia** è distorsivo **nello stesso verso**, ma peggiora molto al crescere della frazione censurata: con il 35% di non-trigger β = 1,14 e la retta al 95% vicina è la **metà** del vero (251 contro 518 mm/s). È la scelta che BIVDEP ammette sotto il 5%, e sotto il 5% in effetti non si distingue dalle altre.
- [dedotto] **Sostituire con metà soglia** non ha un verso fisso: è vicina al vero solo quando metà soglia cade per caso vicino alla media condizionata dei valori censurati (13%: β 1,63, qui leggermente troppo **ripida**); con frazioni alte appiattisce anch'essa (35%: β 1,36). È coerente con il giudizio di Helsel: il valore sostituito è arbitrario.
- [dedotto] **Tobit** (massima verosimiglianza con PPV < soglia come informazione) recupera β, K e la retta al 95% entro pochi punti percentuali in tutti i casi provati, purché la soglia di ogni record sia nota. È l'analogo della regressione troncata o censurata della sismologia (Bragato, Kuehn). Il fatto che lì la correzione renda l'attenuazione «più rapida a grande distanza» va nello stesso verso della simulazione.
- [dedotto] Il meccanismo dà un criterio pratico: la distorsione non dipende dal **numero** di non-trigger in sé, ma da **quanta parte della nuvola si avvicina alla soglia**. Cioè dipende dall'estensione verso le SD grandi rispetto alla soglia scelta. La regola «meno del 5%» di BIVDEP coglie questo solo indirettamente.

### Gaps
- Non ho trovato nessun articolo di ISEE, Fragblast, Rock Mech. Rock Eng. o IJRMMS che parli di non-trigger, censura o troncatura nella legge di sito delle volate. Due ricerche mirate («Tobit», «left-censored», «non-triggered» + «scaled distance») non hanno dato risultati pertinenti. È una mancanza delle mie ricerche, non una prova che non esistano: OneMine e gli atti ISEE non sono stati interrogati direttamente.
- Non ho letto il testo pieno di Bragato 2004 e di Kuehn et al. 2020: i numeri sulla grandezza della distorsione in quei lavori non li ho.

---

## 4. I software di progettazione e monitoraggio includono i non-trigger nella regressione?

### Takeaway
Fra i software, l'unico che dichiara come trattare i non-trigger è OSMRE BIVDEP: scartarli o inserirli alla soglia, e restare sotto il 5%. Per Datamine DataBlast la documentazione letta parla di K da regressione e di K50/K95, ma **non dice nulla** sui non-trigger. Per Instantel THOR/Blastware, Strayos, Orica BlastIQ e Vibra-Tech non ho trovato documentazione pubblica sul punto.

### Cited Findings
- OSMRE BIVDEP 2.0 (foglio Excel): scarto o sostituzione con la soglia, meno del 5%, minimi quadrati log-log, retta superiore al 95% [letto]. — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- Datamine DataBlast Pro, «Vibration Modelling» [letto: pagina dell'help].
  - k è «Ground transmission constant, chosen from regression analysis»;
  - l'esponente è «Geological constant, usually around -1.3, chosen from regression analysis»;
  - l'export CSV dà «K50 (the most likely result)» e «K95 (the 95th percentile result)»;
  - nessuna indicazione su dati sotto soglia.

  — [DataBlast Pro 2.13, Vibration Modelling](https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/Vibration-Modelling.htm)
- Instantel THOR: la ricerca «Instantel THOR regression analysis scaled distance» non ha restituito documentazione Instantel pertinente [seconda mano: esito negativo della ricerca]. — [risultati: DataBlast 2.7](https://docs.dataminesoftware.com/DataBlast/Pro/2.7/H-Initiation-Module/Vibration-Modelling.htm)

### Inferences
- [dedotto] Un software che importa gli eventi direttamente dai file dello strumento riceve come **evento** solo ciò che ha fatto scattare la registrazione. Senza un passaggio esplicito che importi anche i «No Trigger» con la loro soglia, il trattamento di fatto è lo **scarto**, cioè la troncatura descritta al punto 3. Non verificato su nessun prodotto.

### Gaps
- Instantel THOR/Blastware, Strayos, Orica BlastIQ, Vibra-Tech, Sigicom INFRA Net, Nomis: nessuna fonte trovata su se e come i non-trigger entrino nella regressione. Servirebbero i manuali o una domanda ai produttori.
