# Modelli di abbattimento aperti: codice open source, modelli pubblicati e dataset per la progettazione e la previsione delle volate

Legenda di provenienza, riga per riga:
- **«letto»**: lo ho letto io nella pagina primaria (README del repository, scheda del dataset, testo dell'articolo) aperta con WebFetch o Read.
- **«seconda mano»**: viene da un riassunto di risultati di ricerca (WebSearch) e non da una pagina aperta; va riverificato prima di usarlo.

Strumenti usati: WebSearch (funziona) e WebFetch (funziona su GitHub, Mendeley Data, SciELO e iredes.org). Nessun `curl`. Data di consultazione: 30/11/2026. Conteggi di stelle e commit fotografati quel giorno: cambiano.

Avvertenza di metodo: «non ho trovato» qui sotto vuol dire «non è emerso da 4-5 ricerche mirate più le pagine aperte», non «non esiste». Dove dico «non trovato» scrivo con quali parole ho cercato.

---

## 1. Implementazioni aperte dei modelli di frammentazione (Kuz-Ram, KCO/Swebrec, crush zone JKMRC, approcci energetici Bond/Rittinger, frammentazione legata ai tempi di innesco, distribuzioni di energia foro per foro)

### Takeaway
Esistono implementazioni aperte con licenza MIT di Kuz-Ram e Swebrec, ma sono progetti a una persona con 0 stelle e senza validazione indipendente pubblicata (FragMill in TypeScript, blast-fragmentation-ai in Python). Il modello KCO è descritto in modo completo in un articolo ad accesso aperto CC BY 4.0, validato però su sole 12 volate. Non ho trovato nessuna implementazione aperta del modello crush zone JKMRC, né un modello di frammentazione che tenga conto della dispersione dei ritardi (MBF/Monte Carlo sui tempi). L'unico Monte Carlo sui ritardi che ho trovato in codice aperto riguarda le vibrazioni, non la granulometria.

### Cited Findings
**FragMill / "FraGeo Suite" (HeritageDan), letto**
- Implementa: Kuz-Ram di Cunningham (versioni 1983, 1987 e 2005), distribuzione Swebrec (Ouchterlony 2005), Rosin-Rammler e una taratura bayesiana MCMC del fattore di roccia A. Contiene anche «3D blast hole initiation timing simulations», un controllo della carica massima per ritardo (MIC) e la conformità vibrazioni USBM, oltre a Bond Work Index e Morrell (A×b) per la comminuzione — [GitHub HeritageDan/FragMill](https://github.com/HeritageDan/FragMill) (letto).
- Licenza MIT. 0 stelle, 0 fork, 84 commit su `main`. Stack TypeScript/JavaScript (Vite + Vitest). Suite Vitest su Kuz-Ram, Swebrec, Rosin-Rammler e taratura bayesiana, con controlli «golden data» contro `tests/fixtures/Classeur1.xlsx` — [GitHub HeritageDan/FragMill](https://github.com/HeritageDan/FragMill) (letto).
- Dati di prova inclusi: quattro volate (`FragMill_Test_01` con 36 fori, `_02` con 32, `_03` con 35, `_04` con 30), più ortomosaici da drone, una nuvola di punti DEM in CSV e un log di volo DJI Matrice 300. La pagina non dichiara un confronto con setacciatura o con granulometria misurata — [GitHub HeritageDan/FragMill](https://github.com/HeritageDan/FragMill) (letto).

**blast-fragmentation-ai (Cyril-fr), letto**
- Implementa Kuz-Ram (Cunningham 1983/1987) come predittore principale, il fitting con Rosin-Rammler e con Swebrec, un predittore a ensemble scikit-learn (Random Forest + Gradient Boosting + MLP) «con stime d'incertezza», e un'ottimizzazione NSGA-II, bayesiana e a sezione aurea sul P80 — [GitHub Cyril-fr/blast-fragmentation-ai](https://github.com/Cyril-fr/blast-fragmentation-ai) (letto).
- Licenza MIT. 0 stelle, 1 fork. Nessuna metrica di accuratezza dichiarata. I 128 test di backend e i 36 di frontend riguardano il software (CRUD, autenticazione, report), non l'accuratezza del modello. Contiene preset di roccia per le formazioni Birimiana e Tarkwaiana del Ghana e chiede di tarare A sulla frammentazione misurata — [GitHub Cyril-fr/blast-fragmentation-ai](https://github.com/Cyril-fr/blast-fragmentation-ai) (letto).

**Modello KCO (Kuznetsov–Cunningham–Ouchterlony), articolo aperto, letto**
- Mutinda, Alunda, Maina, Kasomo, «Prediction of rock fragmentation using the Kuznetsov-Cunningham-Ouchterlony model», J. SAIMM vol. 121 n. 3 (2021), DOI 10.17159/2411-9717/1401/2021, licenza CC BY 4.0 — [SciELO SA](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) (letto).
- Struttura del modello. La funzione Swebrec P(x) dipende da X50, Xmax e dal parametro di ondulazione b. X50 (Kuznetsov) dipende dal fattore di roccia A, dalla carica specifica q (kg/m³), dalla carica per foro Q (kg) e dalla potenza in peso relativa all'ANFO. A dipende da RMD, JF, RDI e HF — [SciELO SA](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) (letto).
- Valori tabellati dei termini (letti):
  - RMD: 10 per roccia friabile o polverulenta, 50 per roccia massiva.
  - JCF: 1 per giunti serrati, 1,5 per giunti aperti, 2 per giunti con riempimento.
  - JPS: 10 se Sj < 0,1 m; 20 per Sj tra 0,1 e 0,3 m; 50 per Sj tra 0,3 m e 0,95·VBS; 80 se Sj > VBS.
  - JPA: 20 se i giunti immergono fuori dal fronte, 30 se sono perpendicolari, 40 se immergono verso il fronte.
  - Per b ci sono due formulazioni: Ouchterlony 2005 e Choudhary & Gupta 2012.

  Le equazioni sono nell'articolo come immagini, quindi coefficienti ed esponenti esatti non li ho letti a testo — [SciELO SA](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004).
- Validazione: 12 volate in totale (6 per cava) in due cave di calcare in Kenya (Bisil e Simba). Le foto sono state fatte con smartphone (app Split-Camera, dieci immagini, 600 dpi) e analizzate con Split-Desktop 4.1. Il fit di regressione è del 99,0% e del 98,1% (l'articolo non dice esplicitamente a quale cava vada ciascun valore). I massi oltre i 50 cm (apertura del frantoio) sono previsti con errore < 10% su tutte le volate, sottostimati a Bisil e sovrastimati a Simba — [SciELO SA](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) (letto).
- Il testo SciELO definisce Xmax in modo incoerente: in un punto è «la dimensione massima del blocco», in un altro «il minimo fra in-situ block size, S o B» — [SciELO SA](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) (letto). Chi lo implementa deve risalire a Ouchterlony 2005 ([DiVA, testo pieno Swebrec](https://www.diva-portal.org/smash/get/diva2:983449/FULLTEXT01.pdf), trovato ma non letto).
- Il KCO sostituisce la Rosin-Rammler del Kuz-Ram con la funzione Swebrec — [risultato di ricerca, ResearchGate/SciELO](https://www.researchgate.net/publication/351607393_Prediction_of_rock_fragmentation_using_the_Kuznetsov-Cunningham-Ouchterlony_model) (seconda mano).

**Frammentazione legata ai tempi di innesco**
- Il modello MBF (Multiple Blasthole Fragmentation) considera per ogni foro la dispersione dei ritardi, la variabilità geologica dell'attenuazione e la dispersione della velocità sonica — [ResearchGate, MBF in una miniera a cielo aperto](https://www.researchgate.net/publication/309408176_Fragmentation_modeling_using_the_Multiple_Blasthole_Fragmentation_MBF_model_at_an_openpit_mine) (seconda mano). Non ho trovato codice aperto per MBF (ricerca: «delay scatter Monte Carlo fragmentation model code timing blast open source python»).
- Il software commerciale DataBlast ha un modulo di frammentazione ([documentazione Datamine](https://docs.dataminesoftware.com/DataBlast/Pro/Latest/I-Fragmentation-Module/Fragmentation-Module.htm), trovato ma non letto). È citato solo come termine di confronto: non è open source.

### Inferences
- Lo «stato dell'arte aperto» per la frammentazione è fatto di formule note (Kuz-Ram, Swebrec, KCO) riscritte in progetti personali. Il valore di queste implementazioni non sta nel codice, che è di poche decine di righe, ma nelle tabelle dei fattori (A, JF, b) e nella taratura su dati misurati. Nessuno dei repository dichiara un errore di previsione sul campo.
- Le prove automatiche di FragMill (golden data da un foglio Excel) dimostrano che il codice concorda con un foglio di calcolo, non con la roccia: è una prova di andata e ritorno fra due implementazioni della stessa formula.
- La validazione KCO più leggibile e aperta (12 volate, 2 siti, misura fotografica Split) ha la stessa debolezza segnalata da Bamford et al. (vedi sezione 5): misura solo la superficie del cumulo. L'«R² 99%» si riferisce al fit della curva, non alla previsione su volate nuove.

### Gaps
- Crush zone JKMRC / Two-Component Model: nessuna implementazione aperta trovata. Le ricerche erano generiche sulla frammentazione e non ho fatto una ricerca dedicata con «crush zone model github»; resta da verificare.
- Approcci energetici Bond/Rittinger applicati all'abbattimento: trovato solo il Bond Work Index usato per la comminuzione in FragMill, non come modello di frammentazione della volata.
- Holmberg-Persson come distribuzione di energia foro per foro per la frammentazione: non trovato come mappa di frammentazione. Esiste invece come modello di vibrazione nel campo vicino (BlastingPy, sezione 2).
- Le formule KCO esatte (esponenti di X50 = A·q^-0,8·Q^(1/6)·(115/RWS)^(19/20) ecc.) non le ho lette a testo in una fonte aperta: nel PDF SciELO sono immagini. Va letto il testo primario di Ouchterlony 2005 o Cunningham 2005.

---

## 2. Implementazioni aperte di vibrazioni (distanza scalata, signature hole / Monte Carlo per sovrapposizione lineare), sovrappressione aerea, lancio di proiezioni (Lundborg, Richards & Moore) e profilo/lancio del cumulo

### Takeaway
La libreria aperta più completa trovata è **BlastingPy** (MIT, su PyPI, nucleo C++20). Copre:
- le leggi di sito sulla distanza scalata;
- Holmberg-Persson e Heelan nel campo vicino;
- la sovrapposizione di un'onda «seme» con Monte Carlo su ritardi e ampiezze;
- l'airblast secondo la legge della radice cubica con i limiti USBM/OSMRE;
- le proiezioni secondo Richards & Moore, Lundborg, Roth e McKenzie 2018.

Dichiara però apertamente di non essere validata su dati di campo nel campo vicino. Kirra ha modelli analoghi (PPV, Heelan, Blair Heavy, proiezioni R&M/Lundborg/McKenzie/Roth), ma il codice sorgente di Kirra Design non è pubblicato. Non ho trovato nessuna implementazione aperta di un modello di lancio o profilo del cumulo.

### Cited Findings
**BlastingPy (Miqueas7), letto**
- Sei blocchi: vibrazione del terreno, lettura dei sismografi, airblast, proiezioni, vibrazione nel campo vicino, schema di volata. Leggi di sito della distanza scalata in tre forme: `"sqrt"`, `"cbrt"` e `"general"` (es. PPV = K·(D/√W)^-β) — [GitHub Miqueas7/BlastingPy](https://github.com/Miqueas7/BlastingPy) (letto).
- Campo vicino: Holmberg-Persson nella forma integrale originale, in forma chiusa per β = 2α e nella forma modificata NIOSH, più Heelan — [GitHub Miqueas7/BlastingPy](https://github.com/Miqueas7/BlastingPy) (letto).
- Sovrapposizione di un'onda seme con Monte Carlo. L'arrivo di ogni foro ha una dispersione normale con deviazione `delay_sigma_s` e l'ampiezza varia con `amplitude_cv`. Il README nota che Blair (1999) non specifica né il tipo di distribuzione dei ritardi né la sua deviazione, quindi la scelta resta all'utente — [risultato di ricerca che cita il README](https://github.com/Miqueas7/BlastingPy) (seconda mano: il passaggio sul Monte Carlo non l'ho visto nella mia lettura diretta della pagina).
- Airblast: fit della legge della radice cubica con controllo contro i limiti USBM RI 8485 e OSMRE 30 CFR 816.67 — [GitHub Miqueas7/BlastingPy](https://github.com/Miqueas7/BlastingPy) (letto).
- Proiezioni: Richards & Moore (marcato V1, cioè letto dalla fonte primaria), Lundborg (V2, letto da fonte secondaria), Roth, McKenzie 2018 e un modello balistico senza resistenza dell'aria. Non c'è un modello di lancio del cumulo — [GitHub Miqueas7/BlastingPy](https://github.com/Miqueas7/BlastingPy) (letto).
- Validazione dichiarata dal progetto stesso: i formati di sismografo THOR, Blastware con intestazione e istogramma sono «Not validated against a real file»; il blocco del campo vicino è «Not validated against field data», nessuna simulazione confrontata con una volata misurata — [GitHub Miqueas7/BlastingPy](https://github.com/Miqueas7/BlastingPy) (letto).
- Licenza MIT, 0 stelle, 108 commit, cartella `tests` e workflow GitHub Actions (conteggi delle prove non dichiarati). Si installa con `pip install "blastingpy[io,viz,dxf]"`, versione 0.2.1, wheel per Python 3.10–3.14 — [GitHub Miqueas7/BlastingPy](https://github.com/Miqueas7/BlastingPy) (letto).

**Kirra (Brent Buffham), letto**
- Analisi della volata con «10 GPU/CPU shader models», tra cui PPV, Heelan e Blair Heavy, più danno, pressione e powder factor. Proiezioni secondo Richards & Moore, Lundborg, McKenzie e Roth. La pagina non cita modelli di frammentazione — [Kirra docs, About](https://brentbuffham.github.io/kirra-docs/about.html) (letto).

**Letteratura sulla sovrapposizione (nessun codice trovato), seconda mano**
- Il Monte Carlo sulla sovrapposizione produce un istogramma della PPV e dell'accelerazione previste nei punti d'interesse. Ogni foro emette un'onda seme ritardata secondo la sequenza di innesco — [ResearchGate, Charge Weight Scaling Laws and the Superposition…](https://www.researchgate.net/publication/232922308_Charge_Weight_Scaling_Laws_and_the_Superposition_of_Blast_Vibration_Waves) (seconda mano).
- La sovrapposizione lineare può sovrastimare la PPV vicino alla volata — [ResearchGate, wave superposition in time-delay blasts](https://www.researchgate.net/publication/352225655_Assessment_of_induced_vibrations_derived_from_the_wave_superposition_in_time-delay_blasts) (seconda mano).
- Varianti a più onde seme: modello MSW (Multiple Seed Waveform) e la sua applicazione alla dispersione dei ritardi — [ResearchGate, MSW](https://www.researchgate.net/publication/264822901_Multiple_Seed_Waveform_MSW_vibration_model_and_some_case_studies); [ResearchGate, delay scatter con MSW](https://www.researchgate.net/publication/311923105_Modeling_the_Effect_of_Delay_Scatter_on_Peak_Particle_Velocity_of_Blast_Vibration_Using_a_Multiple_Seed_Waveform_Vibration_Model) (seconda mano). Non ho trovato codice aperto per MSW né per MCWSM (ricerca: «github blast vibration Monte Carlo signature hole superposition seed waveform»).

### Inferences
- In codice aperto la sovrapposizione con Monte Carlo sui ritardi esiste in una sola libreria (BlastingPy), che è giovane (0 stelle) e onesta sui propri limiti. Il dato che manca nel mondo aperto non è l'algoritmo, ma la misura: nessun progetto pubblica un confronto fra PPV simulata e misurata.
- La marcatura V1/V2 di BlastingPy («letto dalla fonte primaria» o «da fonte secondaria») è la stessa distinzione richiesta da questa ricerca. Lundborg è marcato V2, quindi anche lì la formula non è stata letta alla fonte.
- Per le proiezioni le formule aperte (R&M, Lundborg, Roth, McKenzie) danno una distanza massima o una distanza di progetto con fattori di sicurezza. Nessuna delle implementazioni trovate riporta un confronto con lanci misurati.

### Gaps
- Profilo e lancio del cumulo (muckpile throw/profile): nessuna implementazione aperta trovata. Né BlastingPy né la pagina di Kirra lo citano (il balistico di BlastingPy riguarda le proiezioni).
- I coefficienti numerici dei modelli di proiezione (es. k = 13,5 per Richards & Moore, i 260·d^(2/3) di Lundborg) non li ho letti in una fonte primaria in questa ricerca: non li riporto.
- Airblast con modelli diversi dalla radice cubica (es. effetti meteorologici): non trovato in codice aperto.

---

## 3. Repository di machine learning e dataset pubblici su volate (frammentazione, PPV, proiezioni, backbreak): dimensioni, provenienza, licenza, accuratezze pubblicate e loro trappole

### Takeaway
I dataset di letteratura sono piccoli: da poche decine a circa 1.000 righe, quasi sempre da un solo sito o compilati da articoli. Sono raramente depositati con licenza: ho trovato solo due depositi CC BY 4.0 su Mendeley Data, uno con contenuto non descritto. La trappola principale è misurata in uno studio del 2026: con validazione incrociata per sorgente (leave-one-source-out) l'R² della frammentazione scende da +0,39 a **−0,65**, e su volate esterne nessun modello ha capacità predittiva positiva. Le accuratezze alte riportate nella letteratura di singolo sito non sono trasferibili.

### Cited Findings
**Lo studio che misura la trappola, letto (tramite un articolo divulgativo che lo riassume, con DOI)**
- Ochilov et al. 2026, «Investigation of rock-mass fragmentation by explosive charges using interpretable machine learning and literature-derived air-deck and related decked-charge blasting data», J. Eng. Appl. Sci. 73(1) art. 438, DOI [10.1186/s44147-026-01305-y](https://doi.org/10.1186/s44147-026-01305-y) — [Bioengineer.org](https://bioengineer.org/machine-learning-synthesizes-blasting-data-but-fails-cross-source-fragmentation-prediction/) (letto sulla pagina divulgativa, non sull'articolo).
- Dati: 42 righe a livello di caso da 6 pubblicazioni (1999–2025); 30 utilizzabili per la regressione (20 air-deck, 2 water-deck, 1 EPS, 1 polietilene, 6 controlli a carica piena). Dimensione obiettivo fra 20,60 e 641,00 mm (mediana 217,90 mm), 23 variabili — [Bioengineer.org](https://bioengineer.org/machine-learning-synthesizes-blasting-data-but-fails-cross-source-fragmentation-prediction/) (letto, seconda mano rispetto all'articolo).
- Accuratezze:

  | Validazione | Modello | MAE | RMSE | R² |
  |---|---|---|---|---|
  | Dentro la sorgente (leave-one-out) | Random Forest | 82,29 mm | 126,50 mm | 0,391 |
  | Fra sorgenti (leave-one-source-out) | Random Forest | 175,41 mm | 208,08 mm | −0,648 |
  | Dentro il dataset | HistGradientBoosting tarato | 74,84 mm | — | 0,492 (negativo in nested LOSO) |
  | Esterna (31 volate di 3 altri articoli) | HistGradientBoosting tarato | 134,64 mm | — | −0,194 |

  [Bioengineer.org](https://bioengineer.org/machine-learning-synthesizes-blasting-data-but-fails-cross-source-fragmentation-prediction/) (letto).
- Trappole dichiarate:
  - spostamento delle covariate: le volate esterne cadono fuori dal dominio di addestramento per carica specifica, rapporto burden/diametro e profondità;
  - copertura dello spazio dei parametri solo al 50–60%;
  - metodi di misura eterogenei (ImageJ, Split-Desktop, misura manuale);
  - definizione della risposta (media contro x50) annidata dentro le sorgenti, cioè artefatti di reporting scambiati per fisica;
  - raccomandazione: non usare modelli ML come strumenti pronti per la progettazione, ma tarare localmente.

  [Bioengineer.org](https://bioengineer.org/machine-learning-synthesizes-blasting-data-but-fails-cross-source-fragmentation-prediction/) (letto).

**Dataset depositati con licenza**
- **NKBhagat_Data repository** (Mendeley Data): contributore Narayan Bhagat, CSIR-CIMFR. Versione 1 del 23/03/2021, DOI 10.17632/rpxf6svm69.1, **CC BY 4.0**. Dati da un sito di stabilizzazione di scarpate della Konkan Railway (India). Categoria «Drilling and Blasting». La pagina **non** dichiara numero di righe, variabili né contenuto (proiezioni non nominate) — [Mendeley Data rpxf6svm69](https://data.mendeley.com/datasets/rpxf6svm69) (letto). Lo studio CART sulle proiezioni nel brillamento di massi su scarpate indica questo deposito come disponibilità dei dati — [Taylor & Francis, Geomatics Nat. Haz. Risk 2021](https://www.tandfonline.com/doi/full/10.1080/19475705.2021.1944917) (seconda mano).
- **Fragmented rocks by blasting** (Mendeley Data): contributore Hadi Yaghoobi. 226 immagini di roccia frammentata da varie volate della miniera di ferro di Gole-Gohar (Iran), con ripartizione per litotipo (es. 75 ematite, 56 magnetite, 52 scisto quarzoso). 15/11/2018, DOI 10.17632/z78ghz96bn.1, **CC BY 4.0**. Annotazioni (maschere, setacciature) e riferimento di scala **non** dichiarati — [Mendeley Data z78ghz96bn](https://data.mendeley.com/datasets/z78ghz96bn/1) (letto).

**Dimensioni dei dataset di letteratura, seconda mano (dai riassunti di ricerca, licenza e disponibilità non verificate)**

| Grandezza | Dataset | Fonte |
|---|---|---|
| Proiezioni | 204 volate in una miniera di rame (ORELM) | [ResearchGate](https://www.researchgate.net/publication/334895686_ORELM_A_Novel_Machine_Learning_Approach_for_Prediction_of_Flyrock_in_Mine_Blasting) |
| Proiezioni + PPV | 152 volate da tre cave di granito a Johor (Malaysia); repository citato github.com/CUMTBLIHENG/CRTDiff, non verificato se contenga i dati | [ResearchGate](https://www.researchgate.net/publication/259396950_Blasting-Induced_Flyrock_and_Ground_Vibration_Prediction_through_Expert_Artificial_Neural_Network_Based_on_Particle_Swarm_Optimization) |
| PPV | 1001 righe (CART/SVR/MARS) | [MDPI Sustainability 2022](https://doi.org/10.3390/su141711060) |
| PPV | 162 righe con 7 parametri (miniera piombo-zinco) | [PMC10121721](https://pmc.ncbi.nlm.nih.gov/articles/PMC10121721/) |
| PPV | 506 punti dalla letteratura più un database armonizzato di 386 volate | [MDPI Mining 2026](https://doi.org/10.3390/mining6020032) |
| Frammentazione | 97 campioni da varie miniere a cielo aperto, 7 ingressi, obiettivo X50 | [ResearchGate, Stacking](https://www.researchgate.net/publication/388403092_Open-Pit_Bench_Blasting_Fragmentation_Prediction_Based_on_Stacking_Integrated_Strategy) |
| Frammentazione | 91 volate da 8 miniere (Spagna, Turchia, Indonesia, India), X50 da analisi d'immagine | [Nature Sci. Rep. 2026](https://www.nature.com/articles/s41598-026-45479-0) |
| Frammentazione | 100 volate da una miniera in Perù | [ResearchGate](https://www.researchgate.net/publication/399129289_Optimization_of_Fragmentation_and_Operational_Costs_of_Drilling_and_Blasting_using_Hybrid_Machine_Learning_Models_in_an_Open-Pit_Mine_in_Peru) |
| Frammentazione | 150 volate (XAI) | [ScienceDirect 2025](https://www.sciencedirect.com/science/article/pii/S2590123025021188) |
| Backbreak | 234 campioni con 6 variabili, pubblicazione dei dati non dimostrata | [ResearchGate](https://www.researchgate.net/publication/382299924_Advanced_AI-Powered_Solutions_for_Predicting_Blast-Induced_Flyrock_Backbreak_and_Rock_Fragmentation) |

**Repository GitHub con dati, seconda mano**
- Repository con `Blast_Database_Table_1.csv` e 90 volate (frammentazione) — [GitHub mobashshir-ubn-zainuddin](https://github.com/mobashshir-ubn-zainuddin/Rock-fragmentation-analysis-post-blasting).
- Repository PPV con 44 righe reali dalla miniera di Bhanegaon, espanse con campioni **sintetici** — [GitHub PriyankaHichkad/Autonomous-Blast-PPV-Prediction](https://github.com/PriyankaHichkad/Autonomous-Blast-PPV-Prediction).
- Nessun dataset Kaggle su PPV o volate è emerso dalla ricerca «Kaggle blasting ground vibration PPV dataset».

### Inferences
- L'ordine di grandezza tipico è 50–200 volate per sito. Un dataset da circa 1.000 righe è eccezionale. Un repository che «espande» 44 righe reali con dati sintetici e poi riporta un R² alto misura il proprio generatore, non la miniera.
- L'R² negativo fra sorgenti dello studio 2026 è il dato più utile della sezione: dice che le accuratezze tipiche di singolo sito (spesso R² > 0,9 negli abstract) non sono stime della capacità di generalizzare. Il protocollo minimo da pretendere da qualunque modello ML è la validazione leave-one-site-out.
- Nel mondo aperto i dati di volata con licenza esplicita sono rarissimi. Quasi tutti i numeri sono «disponibili su richiesta» o nelle tabelle degli articoli (a volte riusabili, ma con la licenza dell'editore).

### Gaps
- Non ho aperto l'articolo primario di Ochilov et al. (solo il riassunto divulgativo con DOI): i numeri vanno riletti sulla fonte.
- Il contenuto effettivo del deposito NKBhagat (numero di righe, variabili) non è dichiarato nella scheda: servirebbe scaricare i file.
- Licenza e contenuto dei repository GitHub di PPV e frammentazione citati sopra non verificati (pagine non aperte).
- Non ho trovato un dataset aperto di backbreak.

---

## 4. Strumenti aperti di progettazione delle volate (Kirra, pianificatori di perforazione e brillamento) e standard aperti (IREDES)

### Takeaway
**Kirra Design non è open source.** È gratuito per i singoli professionisti, per l'uso interno delle aziende e per la ricerca, sotto la «Kirra Licence v1.0», ma vieta senza permesso scritto la ridistribuzione del sorgente e l'incorporazione in software commerciale. Solo il compagno **KirraScheduler** è su GitHub. Lo standard **IREDES** pubblica online gli schemi XML (Drill rig XML schema v1.3, `DrillPosPlan` ecc.) ed è anche un modello informativo OPC UA (OPC 40568-1).

### Cited Findings
- **Kirra Design** è un'applicazione web (nessuna installazione) per la progettazione di schemi di volata:
  - editor 2D/3D (canvas + Three.js), superfici, modelli di schema, caricamento DXF;
  - caricamento dei fori con deck tipizzati e posizionamento da formula, calcoli in massa;
  - analisi (PPV, Heelan, Blair Heavy, danno, pressione, powder factor) e proiezioni (R&M, Lundborg, McKenzie, Roth);
  - stampa PDF/XLSX, 7 lingue;
  - oltre 20 formati di file, fra cui **IREDES XML**, CSV, DXF, Surpac DTM/STR, GLTF/GLB, KML, Shapefile e LAS.

  [Kirra docs, About](https://brentbuffham.github.io/kirra-docs/about.html) (letto).
- Licenza Kirra v1.0 (2026): gratuita per i singoli professionisti, per le aziende minerarie e di costruzione per uso interno, per ricerca ed educazione non commerciale. Serve un permesso scritto per incorporarla in software commerciale, ridistribuire il sorgente in un altro pacchetto o ospitarla come servizio a pagamento. Bisogna citare Brent Buffham e blastingapps.com / kirra-design.com. La pagina non dà il repository di Kirra Design («Full licence text is included with the application») — [Kirra docs, About](https://brentbuffham.github.io/kirra-docs/about.html) (letto).
- KirraScheduler (pianificazione e sequenza degli eventi di volata, non la temporizzazione dei detonatori) è su github.com/brentbuffham/KirraScheduler, con una propria licenza pubblica non verificata — [Kirra docs, About](https://brentbuffham.github.io/kirra-docs/about.html) (letto per l'URL; licenza non letta).
- Kirra si presenta come «decision support tool»: i progetti vanno approvati da un fochino o da un ingegnere abilitato — [Kirra docs, About](https://brentbuffham.github.io/kirra-docs/about.html) (letto).
- Presentazione pubblica di Kirra sul forum three.js — [discourse.threejs.org](https://discourse.threejs.org/t/blast-design-analysis-and-mining-cad-design-web-application/89943) (trovato, non letto). Pagina del costruttore di deck — [Kirra docs, deck builder](https://brentbuffham.github.io/kirra-docs/charging/deck-builder.html) (trovata, non letta).
- **IREDES**:
  - iredes.org pubblica la documentazione per elemento con l'XSD in linea, per esempio `DrillPosPlan` (la posizione locale del piano) — [iredes.org DrillPosPlan](https://iredes.org/irdocs/drillposplan.html) — e `DRbaseClasses.xsd` — [iredes.org](https://iredes.org/irdocs/drbaseclasses_xsd.html). L'intestazione della pagina DrillRig riporta «IREDES Drill rig XML schema, version 1.3» (seconda mano).
  - L'architettura dichiara XML e in alternativa JSON schema — [iredes.org architecture](https://iredes.org/architecture-2/) (seconda mano).
  - IREDES è pubblicato anche come modello informativo OPC UA (OPC 40568-1) con NodeSet e file supplementari — [OPC Foundation reference](https://reference.opcfoundation.org/specs/OPC-40568-1/a-1) (seconda mano).
  - Trimble Business Center importa i file IREDES di piani di tunnel e perforazione (.xml) — [Trimble help](https://help.fieldsystems.trimble.com/tbc/12438.htm) (seconda mano).

### Inferences
- Nel mondo aperto non c'è oggi un pianificatore di perforazione e brillamento con licenza OSI e una comunità attiva. Kirra è la cosa più vicina come funzioni, ma è **source-available/freeware** con restrizioni, e non va descritta come open source.
- L'interoperabilità passa da IREDES. Gli schemi sono leggibili pubblicamente per elemento, ma non ho verificato i termini di licenza dello standard né l'esistenza di un pacchetto XSD unico da scaricare.

### Gaps
- Termini di licenza dello standard IREDES e pacchetto XSD scaricabile: non verificati.
- Licenza effettiva di KirraScheduler: non letta.
- Altri pianificatori aperti (es. su GitLab o PyPI) non emersi dalla ricerca «Kirra blast design open source…». Una ricerca dedicata («drill and blast planner open source») non è stata fatta.

---

## 5. Misura aperta della frammentazione da immagini (repository di segmentazione dei frammenti con deep learning e dataset pubblici annotati di foto di cumuli)

### Takeaway
I repository aperti sono prototipi:
- **SAM-Rock-Fragmentation** (Apache-2.0, 50 stelle, P80 da Segment Anything con sfere rosse come scala, «non per produzione»);
- **RockFragmentationUsingCNN** (Mask R-CNN, 48 + 12 immagini);
- **CAOS_FragmentIQ** (watershed + Rosin-Rammler su immagini sintetiche).

Il lavoro accademico più grande (Bamford et al. 2021: 61.853 immagini etichettate, errore entro ±25% sulle dimensioni grossolane) **non** pubblica il dataset. I dataset annotati aperti di cumuli da volata sono minuscoli (28 immagini su Roboflow) oppure non annotati (226 immagini di Gole-Gohar).

### Cited Findings
**Repository**
- **Yairama/SAM-Rock-Fragmentation**:
  - usa le maschere di Segment Anything (modello vit_b, interfaccia Streamlit) per calcolare il P80;
  - la scala viene dal diametro di sfere rosse nell'immagine (almeno una per immagine), senza correzione della profondità;
  - «not recommended to use the project in production (not yet)»;
  - nessuna validazione contro setacciatura dichiarata;
  - immagini d'esempio prese dal dataset Mendeley z78ghz96bn;
  - Apache-2.0, 50 stelle, 7 fork, 17 commit.

  [GitHub Yairama/SAM-Rock-Fragmentation](https://github.com/Yairama/SAM-Rock-Fragmentation) (letto). Ultima modifica giugno 2023 secondo la pagina dei topic — [GitHub topics](https://github.com/topics/fragmentation?l=python) (letto).
- **jdiazi/RockFragmentationUsingCNN**: segmentazione d'istanza con Mask R-CNN su 48 immagini di addestramento e 12 di validazione, etichettate a mano da immagini scaricate dal web. Curva granulometrica dalle maschere «pianificata», data augmentation «ancora da fare» — [GitHub jdiazi](https://github.com/jdiazi/RockFragmentationUsingCNN) (seconda mano).
- **fsantibanezleal/CAOS_FragmentIQ**: delineazione watershed → curva granulometrica → Rosin-Rammler, app nel browser. Le immagini sono **sintetiche** — [GitHub CAOS_FragmentIQ](https://github.com/fsantibanezleal/CAOS_FragmentIQ) (seconda mano).
- **xuezhen2018/Rock-segmentation-visual-system**: rocce da scavo con TBM (non cumuli di volata). «Rock Segmentation Dataset» su BaiduDisk, dimensione e licenza non indicate — [GitHub xuezhen2018](https://github.com/xuezhen2018/Rock-segmentation-visual-system) (seconda mano).

**Letteratura con dati non rilasciati**
- **Bamford, Esmaeili, Schoellig 2021**, Int. J. Rock Mech. Min. Sci. 145, 104839, DOI 10.1016/j.ijrmms.2021.104839:
  - un DNN prevede direttamente x20, x50, x80 e xmax da un'immagine 2D;
  - addestramento su **61.853 immagini etichettate**, test su **1.263**;
  - errore percentuale sulle dimensioni grossolane entro **±25%**, con il 50% del test entro **±10%**;
  - su cumuli setacciati l'errore è simile a quello dell'etichettatura manuale;
  - limite dichiarato: un'immagine 2D vede solo la superficie del cumulo.

  [PDF dynsyslab.org](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijrmms21.pdf) (letto, pagine 1–2; la sezione sul rilascio dei dati non l'ho letta). Il link al codice nel risultato di ricerca punta alla libreria generica UNet++ — (seconda mano).
- Nello stesso articolo, sullo stato dell'arte:
  - Ramezani et al.: errore di pixel 4,09 ± 1,4% su 64 immagini; confronto con setacciatura su 2 sole misure, entro il 10%.
  - Schenk et al.: Mask R-CNN su 4.323 immagini di laboratorio (1024×1024, circa 1.000 frammenti medio-grossi > 10 mm, 4 configurazioni di cumulo); solo 8 risultati di validazione di laboratorio sull'x50 setacciato, con errore assoluto medio del 59% e del 33% (calcolato da Bamford et al.).
  - Le quattro fonti d'errore dell'analisi d'immagine: si campiona solo la superficie, qualità dell'immagine, delineazione dei frammenti, stima dei fini.

  [PDF dynsyslab.org](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijrmms21.pdf) (letto).
- Una pipeline di segmentazione profonda con statistica spaziale per la frammentazione post-volata è su arXiv 2507.20126 — [arXiv](https://arxiv.org/pdf/2507.20126) (trovata, non letta).

**Dataset di immagini**
- Roboflow Universe «Rock fragments»: 28 immagini, segmentazione d'istanza a classe unica «rock», CC BY 4.0 — [Roboflow](https://universe.roboflow.com/venkatrockfragmentation/rock-fragments) (seconda mano).
- Zenodo 15595524 «Dataset for gradation evaluation of rock fragments»: fotogrammetria UAV ravvicinata per la granulometria di frammenti di roccia nella costruzione di dighe, CC BY 4.0, circa 39,5 MB. Non è chiaro se ci siano maschere né se la roccia sia abbattuta con esplosivo — [Zenodo 15595524](https://zenodo.org/records/15595524) (seconda mano).
- ReSyRIS (Zenodo 7691201): rocce su suolo lunare simulato, reale + sintetico. Non è materiale di cava — [Zenodo 7691201](https://zenodo.org/records/7691201) (seconda mano).
- Mendeley z78ghz96bn: 226 immagini di Gole-Gohar, CC BY 4.0, annotazioni non dichiarate (vedi sezione 3) — [Mendeley Data](https://data.mendeley.com/datasets/z78ghz96bn/1) (letto).

### Inferences
- Il divario fra mondo aperto e stato dell'arte è di circa tre ordini di grandezza nei dati annotati: decine di immagini aperte contro le 61.853 di Bamford. Chi vuole un misuratore d'immagine affidabile deve costruirsi il proprio dataset annotato con verità a terra da setacciatura.
- Gli errori del 33–59% sull'x50 riportati per Mask R-CNN in laboratorio, e il ±25% del miglior DNN sulle dimensioni grossolane, sono l'intervallo realistico per la misura da foto. Sui fini l'errore è strutturalmente peggiore, perché la superficie non rappresenta l'interno del cumulo.
- SAM come modello «zero-shot» elimina il bisogno di addestrare, ma il repository aperto non dichiara nessuna validazione e la scala da sfera ignora la prospettiva: è un prototipo, non uno strumento di misura.

### Gaps
- Se Bamford et al. rendano disponibile il dataset su richiesta: non letto (pagine successive del PDF).
- Contenuto e annotazioni del dataset Zenodo 15595524: non verificati (pagina non aperta).
- Nessun dataset aperto trovato con coppie immagine + setacciatura della stessa volata. È il dato che servirebbe per validare un misuratore.
