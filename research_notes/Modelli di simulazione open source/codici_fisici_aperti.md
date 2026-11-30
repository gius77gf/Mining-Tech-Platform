# Codici fisici open source per simulare le volate in roccia (frattura da carico esplosivo, frammentazione spinta dai gas, volo dei blocchi, formazione del cumulo)

Note di ricerca scritte il 30/11/2026. Metà sul mondo soltanto, nessun confronto col nostro codice.
Marcatura: **«letto»** = ho aperto la pagina primaria (repository, documentazione, abstract
dell'editore) e il fatto viene da lì; **«seconda mano»** = viene dai frammenti dei risultati di
ricerca, non dal testo primario. Dove non ho trovato una fonte, il punto sta in «Gaps».
Limite dichiarato: diverse pagine primarie hanno risposto 403/404, con redirect al login o con
DNS non risolto (Wiley, Springer, HAL Mines ParisTech, SAIMM/SciELO, bzycj.cn). Per questo molti
numeri sugli articoli sono di seconda mano.

## 1. Quali codici open source esistono e sono mantenuti (licenza, ultimo rilascio)

### Takeaway
Esistono codici aperti maturi per ognuna delle famiglie richieste: DEM (YADE, LAMMPS con il
pacchetto BPM, Chrono DEM-Engine, MUSEN, PhasicFlow), peridinamica (Peridigm, PeriLab), FDEM
(famiglia Y: Y2D/Y-Geo), CFD per esplosivi con JWL (blastFoam). Nessuno però è un «simulatore di
volate» pronto: la volata va costruita sopra ciascuno. L'unico progetto aperto scritto proprio
per il lancio e il cumulo che ho trovato è una libreria JavaScript giovane (blast-physics-js).

### Cited Findings
**DEM / modelli a particelle legate**
- YADE: si descrive come «an extensible open-source framework for discrete numerical models».
  Il calcolo è in C++, la costruzione della scena e il post-processing in Python. La
  documentazione riporta la versione `2026-11-06.git-9829e77` (**sviluppo attivo a novembre
  2026**) e collega una pagina di accoppiamento parallelo «Multiscale FEMxDEM» con Escript. La
  pagina non nomina la licenza e non parla di volate — «letto» — [YADE doc](https://yade-dem.org/doc/)
- LAMMPS, pacchetto **BPM** (bonded particle models): costruisce solidi mesoscopici con
  particelle legate da legami elastici. Il legame conserva uno stato di riferimento, quindi la
  struttura iniziale è senza tensioni, e i legami **possono rompersi sotto grandi deformazioni
  producendo frattura**. Gli stili di legame sono cinque: `bpm/spring`, `bpm/spring/plastic`,
  `bpm/rotational` (taglio, flessione e torsione, con `atom_style bpm/sphere`), `bpm/peri`
  (porta i modelli peridinamici del pacchetto PERI) e `bpm/zero`. Le rotture si possono esportare
  con `dump local`. Il riferimento è Clemmer, Monti e Lechman, *Soft Matter* 20, 1702 (2024).
  Copyright 2003-2026 Sandia; la pagina non dice la licenza — «letto» — [LAMMPS Howto BPM](https://docs.lammps.org/Howto_bpm.html)
- Project Chrono: **Chrono::GPU** è un pacchetto aperto di dinamica granulare DEM su GPU, che
  nel lavoro del 2021 gestiva solo sistemi monodispersi. **DEM-Engine** (sottomodulo di Chrono)
  simula materiali polidispersi e forme complesse come aggregati di primitive («clumps»). Il
  preprint lo dichiara BSD-3; l'articolo è su *Computer Physics Communications* 2024 — «seconda
  mano» — [arXiv 2311.04648](https://arxiv.org/pdf/2311.04648v1); [NSF PAR](https://par.nsf.gov/servlets/purl/10518863)
- MUSEN: framework DEM aperto con supporto GPU. Ne esiste un mirror ElsevierSoftwareX; licenza
  non confermata dal frammento — «seconda mano» — [GitHub mirror MUSEN](https://github.com/ElsevierSoftwareX/SOFTX-D-20-00025)
- PhasicFlow: codice DEM aperto in C++, parallelo e multi-architettura, licenza **GPL-3.0** —
  «seconda mano» — [Mendeley Data PhasicFlow](https://data.mendeley.com/datasets/fs7w7jb8mr)

**Peridinamica**
- Peridigm: codice C++ sviluppato a Sandia, **reso aperto nel 2011**. Integrazione esplicita,
  implicita e quasi-statica; modelli materiali «linear peridynamic solid» ed «elastic
  correspondence»; rottura per **stiramento critico del legame**; contatto a corto raggio;
  dipendenza da Trilinos, MPI e CMake. Numeri del repository: 3.107 commit, 277 stelle, 151 fork,
  nessun rilascio nella sezione Releases, nessun avviso di archiviazione. **La pagina non cita
  JWL.** La licenza sta nel file LICENSE.md, che non ho aperto — «letto» — [GitHub Peridigm](https://github.com/peridigm/peridigm)
- PeriLab (PeriLab.jl): risolutore peridinamico in **Julia** sviluppato al DLR. La v1.0 è su
  Zenodo con data **30/11/2023**; un articolo SoftwareX (2025) descrive la v1.3.6 e lo dichiara
  open source. Il codice sta su `github.com/PeriHub/PeriLab.jl`. Licenza non confermata — «seconda
  mano» — [Zenodo v1.0](https://zenodo.org/records/10229386); [DLR elib SoftwareX](https://elib.dlr.de/203582/1/1-s2.0-S2352711024000712-main.pdf); [Helmholtz RSD](https://helmholtz.software/software/perilab)

**FDEM (elementi finiti e discreti combinati)**
- Y-Geo è descritto come codice per la geomeccanica basato sulla modellazione combinata
  continuo/discontinuo (lignaggio Munjiza). Il programma aperto **Y2D** discende dal lavoro FDEM
  originale di Munjiza — «seconda mano» — [HAL hal-02461023 (pagina bloccata da anti-bot)](https://hal-mines-paristech.archives-ouvertes.fr/hal-02461023); [MDPI Appl. Sci. 12/15/7517](https://www.mdpi.com/2076-3417/12/15/7517/html)
- **Y-HFDEM** (An, Song, Liu, Han, *Shock and Vibration* 2021) è uno strumento parallelizzato
  su GPGPU, costruito sui codici a elementi finiti arricchiti RT2D e TunGeo3D e **sulle librerie
  FDEM open source**. Non è chiaro se Y-HFDEM stesso sia distribuito — «seconda mano» — [DOI 10.1155/2021/6622926](https://www.doi.org/10.1155/2021/6622926)
- MultiFracS è un pacchetto FDEM diverso, usato in studi applicativi; non risulta aperto —
  «seconda mano» — [MDPI Appl. Sci. 12/15/7517](https://www.mdpi.com/2076-3417/12/15/7517/html)

**CFD con equazioni di stato degli esplosivi**
- **blastFoam** (Synthetik Applied Technologies, basato su OpenFOAM-7), versione **3.0.2**.
  Equazioni di stato: JWL, JWL forma C (JWLC), BKW, BWR, gas ideale, gas rigido («stiffened»),
  Tait, van der Waals, Murnaghan, Birch–Murnaghan, tabulate. Modelli di postcombustione
  («afterburn»): nessuno, costante, lineare, Miller. Ambito: onda d'aria e sicurezza esplosivi,
  flusso compressibile multifase con un numero arbitrario di fasi. **Nessun accoppiamento col
  solido** menzionato. Il fork `unicfdlab` ha 174 commit e avvisi di workshop del 2020; la
  licenza è nel file COPYING, che non ho aperto — «letto» — [GitHub unicfdlab/blastfoam](https://github.com/unicfdlab/blastfoam)
- **M2C**: software aperto per flussi compressibili multimateriale e interazione
  fluido-struttura, con modello JWL implementato in `VarFcnJWL.h` — «seconda mano» — [arXiv 2508.16387](https://arxiv.org/pdf/2508.16387)

**Specifico per lancio e cumulo**
- **blast-physics-js** (Brent Buffham), licenza **MIT**. Comprende un simulatore di lancio e
  cumulo: legge un file Kirra `.kap`, riduce a voxel il volume della volata, applica un carico
  cinematico, fa il trasporto con un **DEM a sfere** (sottopassi fissi di 5 ms, gravità, contatti
  fra sfere, guscio statico, piano di terra, rilevamento della quiete) e restituisce vettori di
  spostamento, spostamento del baricentro, rigonfiamento e mappa delle quote del cumulo.
  - Le velocità di lancio seguono **Yang 3DMuck** (Yang & Kavetsky 1990; Yang 2020).
  - Maturità bassa: 13 stelle, 40 commit, CHANGELOG 0.3.1 del 21/09/2026, con l'avviso che la
    0.3.x ha corretto numeri pubblicati in precedenza.
  — «letto» — [GitHub blast-physics-js](https://github.com/brentbuffham/blast-physics-js)

**Riferimenti commerciali (solo per confronto)**
- Negli studi sul cumulo compaiono **PFC** (PFC5.0) e **3DEC** (Itasca), **CDEM/GDEM**,
  **LS-DYNA** e **ANSYS/LS-DYNA** — «seconda mano» — [Gao 2023, Shock and Vibration](https://onlinelibrary.wiley.com/doi/10.1155/2023/2859668); [PMC12571288](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12571288/); [Dotto & Pourrahimian, MDPI](https://mdpi.com/2720814)

### Inferences
- Dal lato aperto, la combinazione più completa per «frattura + gas + volo + cumulo» non è un
  codice solo ma una **catena**: un codice di frattura vicino al foro (FDEM tipo Y, peridinamica,
  BPM) che passa velocità e frammenti a un DEM granulare veloce su GPU (DEM-Engine, MUSEN,
  PhasicFlow, YADE) per il volo e l'assestamento. È lo stesso schema degli articoli commerciali
  (FEM per il carico, poi particelle legate).
- I codici con «JWL pronto» (blastFoam, M2C) sono **dalla parte del fluido**: per la roccia la
  JWL va portata dentro il codice dei solidi oppure accoppiata.

### Gaps
- **Licenze e ultime versioni che NON ho verificato in questa sessione.** Valori da conoscenza
  pregressa, da controllare sui file LICENSE prima di qualunque uso:
  - YADE GPL-2;
  - LAMMPS GPL-2;
  - LIGGGHTS-PUBLIC GPL-2, ultima versione pubblica 3.8.0 (circa 2017), sviluppo spostato su
    LIGGGHTS-PREMIUM commerciale;
  - MercuryDPM BSD-3;
  - Project Chrono BSD-3;
  - Kratos Multiphysics licenza BSD, con le applicazioni DEMApplication e DEM-FEM;
  - ESyS-Particle GPL-3, attività bassa;
  - DualSPHysics LGPL;
  - PySPH BSD;
  - Taichi Apache-2.0;
  - Uintah MIT;
  - MOOSE LGPL-2.1;
  - Peridigm BSD.
- Per MercuryDPM, Kratos DEM, ESyS-Particle, DualSPHysics, PySPH, Taichi MLS-MPM, Uintah, MOOSE
  e GeoMPM non ho trovato **nessuna fonte** che li colleghi alle volate in roccia: le ricerche
  hanno risposto solo con codici commerciali o «in-house».
- Irazu (Geomechanica) è commerciale; non ho cercato fonti dedicate.
- La pagina HAL di Y-Geo era bloccata da un sistema anti-bot, quindi licenza, distribuzione e
  capacità dei gas di Y-Geo **non sono verificate**.

## 2. Uso pubblicato in volate, frammentazione da esplosivo, cumulo, crateri

### Takeaway
Gli articoli di volata «a ciclo completo» (frattura, lancio, cumulo) usano quasi sempre codici
**commerciali** (PFC, CDEM, 3DEC, LS-DYNA) o **interni** (FDEM, peridinamica, MPM scritti dai
gruppi). Per YADE, LIGGGHTS, LAMMPS, Chrono, MercuryDPM e Kratos non ho trovato nessun articolo
di volata in roccia. La validazione di campo, quando c'è, è qualitativa («accordo in una certa
misura» sulla forma del cumulo) oppure fatta su un foro singolo.

### Cited Findings
- **Banco a particelle legate** (*Rock Mech Rock Eng* 2022): il carico della volata è calcolato
  con FEM, la volata di banco con il metodo a particelle legate. Il codice non è nominato nel
  frammento — «seconda mano» — [Springer 10.1007/s00603-022-02831-w](https://link.springer.com/article/10.1007/s00603-022-02831-w)
- **Forma del cumulo di un banco a cielo aperto con PFC** (Gao 2023, *Shock and Vibration*):
  usa PFC5.0, commerciale — «seconda mano» — [Wiley 10.1155/2023/2859668](https://onlinelibrary.wiley.com/doi/10.1155/2023/2859668)
- **Processo completo di una volata di banco 3D con CDEM**: forma del cumulo e sollevamento
  simulati «in accordo in una certa misura» con la prova di campo. CDEM non è open source — «seconda
  mano» — [bzycj 2017-0393](https://www.bzycj.cn/en/article/doi/10.11883/bzycj-2017-0393); [ResearchGate, CDEM 3D su GPU](https://www.researchgate.net/publication/388150129_Development_and_Application_of_a_3D_GPU-parallelized_CDEM_for_Blasting_induced_rock_fractures)
- Uno studio con 3DEC osserva che il codice **non è stato esplorato a fondo** per la formazione
  del cumulo e del suo profilo — «seconda mano» — [ScienceDirect S0734743X15300063](https://www.sciencedirect.com/science/article/abs/pii/S0734743X15300063)
- **Peridinamica + JH2 + JWL** (Zhu & Zhao 2021, *J. Mech. Phys. Solids*): peridinamica
  non-ordinaria a stati con il modello JH2 per la roccia. La detonazione è simulata con
  peridinamica lagrangiana aggiornata e equazione di stato **JWL**. Validazione su una **volata a
  foro singolo nel granito**. Non è chiaro se il codice sia aperto — «seconda mano» — [X-MOL JMPS](https://www.x-mol.com/paper/1391202928821948416)
- Un quadro peridinamico successivo è validato su flessione a tre punti, prova SHPB e volata a
  foro singolo: riproduce frantumazione vicino al foro, cricche radiali e danno anulare — «seconda
  mano» — [Preprints 202611.1240](https://www.preprints.org/manuscript/202611.1240)
- **MPM**: un lavoro del 2022 accoppia GIMP e CPDI per la frattura 3D da volata, in buon accordo
  con un esperimento a foro singolo. Altri articoli notano «frattura numerica» dell'MPM nei
  problemi di esplosione e l'instabilità a trazione di GIMP. Il codice non è identificato; esiste
  **MPM3D**, codice MPM 3D esplicito parallelo per impatto ed esplosione (licenza ignota) — «seconda
  mano» — [OUCI GIMP+CPDI](https://ouci.dntb.gov.ua/works/4Y1A38q4); [arXiv 1201.2452](https://arxiv.org/pdf/1201.2452)
- **FDEM per volate**: articoli dell'Università della Tasmania su frattura e frammentazione da
  volata nel tunnel (contorno, alta tensione orizzontale in situ) e nel processo minerario —
  «seconda mano» — [UTAS figshare 22986794](https://figshare.utas.edu.au/articles/journal_contribution/Combined_finite-discrete_element_modelling_of_rock_fracture_and_fragmentation_induced_by_contour_blasting_during_tunnelling_with_high_horizontal_in-situ_stress/22986794); [UTAS figshare 22995422](https://figshare.utas.edu.au/articles/journal_contribution/Combined_finite-discrete_element_modelling_of_dynamic_rock_fracture_and_fragmentation_during_mining_production_process_by_blast/22995422)
- **Banco subacqueo** (*Scientific Reports* 2023): modello di banco in calcestruzzo in vasca,
  moto dei blocchi ripreso con camera veloce GX-8, confronto con CFD-DEM (Fluent accoppiato a un
  programma DEM ingegneristico); la profondità dell'acqua incide molto sulla gittata — «seconda
  mano» — [Nature s41598-023-31656-y](https://www.nature.com/articles/s41598-023-31656-y)
- **Riferimenti storici non aperti** validati in campo:
  - **DMC** (Sandia), validato su una volata di banco a scala reale, con accoppiamento fra flusso
    dei gas esplosivi e moto della roccia — «seconda mano» — [OSTI 6605813](https://www.osti.gov/biblio/6605813)
  - **HSBM** (Hybrid Stress Blasting Model), validato su esperimenti di volata controllata — «seconda
    mano» — [PubMed 26412978](https://pubmed.ncbi.nlm.nih.gov/26412978/)

### Inferences
- In letteratura, la «validazione contro dati di campo» di un banco intero è rara e qualitativa.
  Le validazioni quantitative stanno su **foro singolo**, prove di laboratorio e camera veloce.
- Il fatto che nessun articolo di volata emerga per i grandi DEM aperti fa pensare a un vuoto
  reale di pubblicazioni, ma la ricerca era limitata (vedi Gaps).

### Gaps
- Non ho trovato articoli di volata con YADE, LIGGGHTS, LAMMPS, MercuryDPM, Chrono, Kratos,
  ESyS-Particle, PySPH, DualSPHysics, Taichi o Uintah. Un «non trovato» con una quindicina di
  ricerche **non prova che non ce ne siano**: le ricerche dirette «YADE blasting» hanno dato solo
  codici commerciali.
- Numero di particelle, tempi di calcolo e misure di validazione degli articoli PFC, CDEM e RMRE
  2022 sono dietro paywall o pagine irraggiungibili.

## 3. Quali approcci aperti catturano meglio la pressione dei gas (JWL, flusso nelle fratture)

### Takeaway
La JWL «pronta» nei codici aperti sta nei solutori fluidi (blastFoam: JWL, JWLC, BKW e
postcombustione; M2C). Nei codici dei solidi la pressione dei gas è quasi sempre scritta dai
gruppi: un carico di pressione sulla parete del foro, che cala col volume della camera, più il
flusso del gas nelle fratture nuove (Y-HFDEM; FDEM interno 2026; peridinamica con JWL).

### Cited Findings
- **Y-HFDEM**: la pressione del gas è un carico di superficie sulla roccia attorno al foro, e
  anche il suo **flusso dentro le fratture** che si formano è modellato — «seconda mano» — [DOI 10.1155/2021/6622926](https://www.doi.org/10.1155/2021/6622926)
- **FDEM interno** (*Applied Sciences* 2026, roccia fratturata): lega la pressione dei gas
  esplosivi alla **variazione d'area della camera** dovuta alla propagazione delle cricche. Il
  codice è del gruppo, non Y-Geo — «seconda mano» — [MDPI 2076-3417/16/3/1470](https://www.mdpi.com/2076-3417/16/3/1470)
- Più fonti concordano che la frammentazione massima si ha quando agiscono **insieme** onda
  d'urto, riflessione a trazione e pressione dei gas; il modello con gas ed energia d'urto
  frammenta di più — «seconda mano» — [MDPI 2076-3417/16/3/1470](https://www.mdpi.com/2076-3417/16/3/1470); [Springer s40948-023-00654-9](https://link.springer.com/content/pdf/10.1007/s40948-023-00654-9.pdf)
- **Peridinamica**: JWL per la detonazione (Zhu & Zhao 2021); una variante a campo di fase
  valuta la pressione dei gas con un'equazione di stato — «seconda mano» — [X-MOL JMPS](https://www.x-mol.com/paper/1391202928821948416); [UOW Phase-field PD](https://ro.uow.edu.au/test2021/11180)
- blastFoam: JWL, JWLC, BKW, BWR e altre, più postcombustione costante, lineare o Miller; nessun
  solido — «letto» — [GitHub blastFoam](https://github.com/unicfdlab/blastfoam)
- Un lavoro SPH con modello RHT per la roccia (UCS 35 MPa) e JWL per l'ANFO (densità
  930 kg/m³) non nomina il software, e la copia è caricata su Scribd senza verifica — «seconda
  mano», affidabilità bassa — [Scribd 501796846](https://www.scribd.com/document/501796846/25867042)
- Un DEM a reticolo (lattice) **accoppiato a un modello di flusso del gas** è stato validato in
  laboratorio e in campo nella kimberlite. I frammenti diventano particelle DEM con molle di
  contatto temporanee fino al cumulo finale. Il reticolo accelera il DEM standard ma rappresenta
  male le onde di taglio — «seconda mano» (PDF SAIMM 404) — [SAIMM v112n8](https://www.scielo.org.za/pdf/jsaimm/v112n8/09.pdf)

### Inferences
- Per una catena aperta, il percorso più documentato è: **JWL calibrata per l'esplosivo** →
  pressione nel foro che decresce col volume → (opzionale) penetrazione nelle cricche in un
  FDEM/BPM. La JWL ha «implementazioni di riferimento» leggibili in blastFoam e M2C.
- La parte «gas nelle cricche» non risulta in nessun codice aperto pronto: va scritta.

### Gaps
- Non ho verificato se Y-Geo/Y2D aperti contengano già un modulo per i gas: la pagina HAL era
  bloccata.
- Non ho trovato una JWL documentata in DualSPHysics o PySPH.

## 4. Modelli semplificati aperti: DEM balistico (velocità iniziali imposte) e che cosa richiedono

### Takeaway
Il modello semplificato più usato è: velocità di lancio per blocco da un modello cinematico
(Yang 3DMuck o simili), poi trasporto DEM con gravità e contatti fino a quiete. È economico ed è
calibrabile su un rilievo del cumulo. L'unica implementazione aperta trovata è blast-physics-js
(MIT).

### Cited Findings
- **blast-physics-js**: velocità con Yang 3DMuck (ogni elemento di carica contribuisce alla
  variazione di velocità di un blocco, e la quantità di moto confinata è orientata lungo il
  gradiente dei tempi di innesco), in alternativa un modello di ripartizione dell'energia per
  zone di profondità. Trasporto DEM a sfere.
  - **Input**: file del progetto di volata (`.kap` di Kirra con fori, cariche, tempi), un
    parametro di efficienza Pe.
  - **Calibrazione**: **un solo** rilievo, con rigonfiamento 1,43×, gittata 34 m a 130° e Pe ≈ 1,5.
    È un adattamento, non una prova indipendente.
  - Secondo il README il DEM a sfere riproduce il cumulo rilevato meglio del motore opzionale
    Rapier3D.
  — «letto» — [GitHub blast-physics-js](https://github.com/brentbuffham/blast-physics-js)
- Tesi Lamont (Università del Kentucky, 2024, supervisore Schafrik): profili di cumulo da cast
  blast con DEM + Monte Carlo. Il frammento di ricerca riporta che il metodo stocastico riduce le
  variabili pre-volata alla sola **velocità iniziale**, assunzione dichiarata valida. Pesano molto
  l'attrito, le irregolarità del fondo e i tempi di innesco. La pagina della tesi non nomina il
  software DEM né i tempi di calcolo — «letto» (pagina della tesi) e «seconda mano» (frammento) — [UKnowledge mng_etds/82](https://uknowledge.uky.edu/mng_etds/82); [UKY scholars](https://scholars.uky.edu/en/publications/prediction-of-casted-muck-pile-profiles-using-discrete-element-mo/)
- Le prove a scala che confrontano modelli e profili veri di cast blast sono scarse — «seconda
  mano» — [UKY scholars](https://scholars.uky.edu/en/publications/prediction-of-casted-muck-pile-profiles-using-discrete-element-mo/)

### Inferences
- Input minimi di un DEM balistico:
  - geometria del banco e dei fori;
  - carica per foro e sequenza di innesco;
  - una legge velocità/energia (Yang 3DMuck, oppure velocità di spinta tipo Chiappetta) con
    1-2 parametri di efficienza;
  - attrito e restituzione dei blocchi;
  - quota e asperità del fondo;
  - una distribuzione di dimensioni dei blocchi.

  I parametri di efficienza si calibrano su rilievi del cumulo (drone o fotogrammetria) e
  idealmente su video ad alta velocità.
- Qualunque DEM aperto (YADE, LAMMPS granular/BPM, DEM-Engine, MUSEN, PhasicFlow) sa fare la
  parte di trasporto: la parte di dominio è la legge delle velocità iniziali.

### Gaps
- Non ho trovato implementazioni aperte di Yang 3DMuck oltre a blast-physics-js, né la licenza
  del modello di Yang in sé.

## 5. Costo pratico: tempi tipici per un banco intero

### Takeaway
Non ho trovato numeri verificabili (particelle, ore CPU/GPU) per una volata di banco completa
in nessuno degli articoli raggiungibili: questa domanda resta **aperta**.

### Cited Findings
- Il DEM a reticolo della kimberlite è descritto come un'accelerazione del DEM standard, a prezzo
  di onde di taglio mal rappresentate; nessun numero nel frammento — «seconda mano» — [SAIMM v112n8](https://www.scielo.org.za/pdf/jsaimm/v112n8/09.pdf)
- Esiste un CDEM 3D parallelizzato su GPU per le fratture da volata, cioè la GPU è la via usata
  per rendere fattibili i casi 3D; numeri non letti — «seconda mano» — [ResearchGate CDEM GPU](https://www.researchgate.net/publication/388150129_Development_and_Application_of_a_3D_GPU-parallelized_CDEM_for_Blasting_induced_rock_fractures)
- Y-HFDEM è parallelizzato su GPGPU proprio per il costo dell'FDEM — «seconda mano» — [DOI 10.1155/2021/6622926](https://www.doi.org/10.1155/2021/6622926)
- Il DEM balistico di blast-physics-js gira nel browser o in Node con sottopassi da 5 ms; nessun
  tempo dichiarato — «letto» — [GitHub blast-physics-js](https://github.com/brentbuffham/blast-physics-js)

### Inferences
- Il divario di costo è strutturale. La frattura fisica vicino al foro (FDEM, peridinamica, MPM
  con JWL) richiede passi temporali da microsecondi, quindi nella letteratura raggiungibile
  compare su foro singolo o in 2D. Il volo e il cumulo (DEM balistico) richiedono passi da
  millisecondi su qualche secondo di volo, quindi sono abbordabili anche per un banco intero.
  Questo spiega perché gli articoli «ciclo completo» spezzano il problema in due fasi.

### Gaps
- Particelle, tempi di parete e hardware di PFC (Gao 2023), CDEM (bzycj 2017), RMRE 2022 e
  Lamont 2024 non sono leggibili da qui (paywall, 403, DNS). Servirebbe l'accesso ai PDF.
- Nessun benchmark pubblico confronta, sulla stessa volata, i DEM aperti su GPU (DEM-Engine,
  MUSEN, PhasicFlow); esiste solo un dataset generico di verifica per LAMMPS, non di volata — «seconda
  mano» — [PMC10964069](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10964069/)
