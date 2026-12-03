# Modelli di previsione nel progetto delle volate a cielo aperto: frammentazione, vibrazioni, sovrapressione, lancio di schegge, cumulo

Note di ricerca sulla sola metà «mondo». Il nostro codice non è stato aperto né giudicato.
Marcature: **[letto]** = testo primario o pagina aperta e letta in questa sessione;
**[seconda mano]** = da riassunto di ricerca, abstract, o fonte che riporta un'altra fonte;
**[dedotto]** = ragionamento mio sulle fonti. Data: 01/12/2026.

Nota sugli strumenti: `WebSearch` funziona; `WebFetch` ha letto pagine HTML e PDF con
strato di testo (i PDF salvati sono stati convertiti con `pdftotext`). Hanno rifiutato:
Springer (redirect al login), USPTO (403), diva-portal e provincia di Venezia (503),
la pagina Wits con il PDF di Cunningham 2005 (404). Per questo **le formule di Kuz-Ram
non sono state lette in un testo primario** (vedi Gaps della prima sezione).

Rapporto precedente già esistente (non ripetuto qui): `reports/Fisica reale delle volate
in cava.md` copre fisica dei gas, velocità della parete, tabella Sharma 2019 su lancio/
caduta/allargamento, famiglie di simulatori (balistica, DEM, FEM-DEM), precisione DEM
7,9%/6,0%, scarto BMT 1–7 m sul singolo punto.

---

## 1. Frammentazione: Kuz-Ram, Swebrec/KCO, modelli JKMRC (CZM, TCM), errori, software

### Takeaway
Kuz-Ram (Kuznetsov + Rosin-Rammler + indice di uniformità di Cunningham) resta la base
di quasi tutti i software commerciali, oggi spesso con la coda di Swebrec al posto di
Rosin-Rammler (modello KCO). È riconosciuto che **sottostima i fini**; i modelli JKMRC
(CZM, TCM) cuciono una seconda curva per i fini. L'errore mediano di previsione dichiarato
in letteratura per Kuz-Ram e CZM è dell'ordine del **60%** sulla dimensione, ~20% per un
modello più recente (xP-frag) — e **nessun software trovato presenta un intervallo di
incertezza**: tutti chiedono un fattore di correzione da tarare sul sito.

### Cited Findings
- **Revisione 2005 di Cunningham.** Il lavoro «The Kuz-Ram fragmentation model – 20 years
  on» è negli atti EFEE di Brighton (2005), non nella rivista Fragblast; la modifica
  principale è l'introduzione dell'effetto della **precisione dei tempi** (detonatori
  elettronici) nell'indice di uniformità, funzione di diametro, spalla, interasse,
  deviazione di perforazione, rapporto H/B e un termine di tempo — [seconda mano]
  [Wits, PDF non aperto: 404](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%E2%80%93%2020%20years%20on.pdf).
- **x50 è la mediana, non la media.** L'uso di x50 (mediana) chiamandola «media» nella
  formula principale di Kuz-Ram è stato indicato più volte come errore; tutte e tre le
  versioni di Kuz-Ram sono di fatto basate sulla mediana — [seconda mano]
  [Ouchterlony et al., Rock Mech Rock Eng 2015](https://link.springer.com/article/10.1007/s00603-015-0722-1);
  [AusIMM, Fragblast 11](https://www.ausimm.com/publications/conference-proceedings/11th-international-symposium-on-rock-fragmentation-by-blasting/the-median-versus-the-mean-fragment-size-and-other-issues-with-the-kuz-ram-model/).
  Lo stesso articolo cita una correzione di Spathis (Fragblast 2004) all'analisi originale
  — [seconda mano] (stessa fonte).
- **Costante di Lilly modificata.** Al posto del moltiplicatore 0,06 del fattore di roccia
  A è stato proposto 0,073 (miniera di rame di Sungun) — [seconda mano]
  [Gheibie et al. 2009, IJRMMS](https://www.sciencedirect.com/science/article/abs/pii/S1365160909000811).
- **Componenti del fattore di roccia (Lilly).** RMD = 10 per roccia polverulenta/friabile,
  = JF per roccia con giunti verticali, = 50 per roccia massiccia; condizione dei giunti
  JCF = 1 / 1,5 / 2 (chiusi / aperti / riempiti); spaziatura JPS = 10, 20, 50, 80;
  angolo JPA = 20, 30, 40; RDI dalla densità; HF dalla durezza (modulo E o UCS) — [letto]
  [Mugo & Gichaga 2021, SAIMM/SciELO](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004)
  (le equazioni nella pagina sono immagini; solo i valori in testo sono stati letti).
- **KCO = Kuz-Ram esteso con Swebrec.** Il modello KCO (Kuznetsov–Cunningham–Ouchterlony,
  Ouchterlony 2005, *Mining Technology* 114(1):29–44) restituisce i parametri di Swebrec
  xmax (blocco massimo), x50 (mediana), b (esponente di ondulazione della curva); tra gli
  ingressi ci sono UCS, modulo di Young, dimensione dei blocchi in situ, RMD — [letto]
  [Met Dynamics wiki](https://wiki.metdynamics.com.au/view/Blasting_(KCO)) (la parte con le
  equazioni è riservata agli utenti registrati).
- Swebrec sostituisce interamente Rosin-Rammler nel Kuz-Ram esteso; il parametro b ha il
  ruolo dell'indice n e ne dipende — [seconda mano] [Datamine DataBlast Pro](https://docs.dataminesoftware.com/DataBlast/Pro/2.7/I-Fragmentation-Module/Fragmentation-Module.htm);
  [SciELO](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) [letto: «b resembles and depends on n»].
- **Validazione KCO in calcare (Kenya).** 2 cave di calcare (Bisil, Simba), **6 volate
  ciascuna, 12 in tutto**, misura con 10 foto per volata da smartphone (Split-Camera) e
  analisi in Split-Desktop 4.1; correlazione fra curva prevista e misurata **99,0% e
  98,1%**; errore sulla previsione dei blocchi fuori bocca (frantoio 50 cm) **< 10%** in
  tutte le volate; il modello **sottostima** i blocchi a Bisil e li **sovrastima** a Simba
  (attribuito alla diversa roccia); gli autori dichiarano che nessun modello attuale prevede
  con precisione la curva granulometrica e presentano KCO come guida — [letto]
  [Mugo & Gichaga 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004).
- **Kuz-Ram e i fini.** Kuz-Ram stima ragionevolmente la parte grossa ma può sottostimare
  in modo significativo i fini, perché non riconosce le due zone della volata (zona
  frantumata attorno al foro, zona fessurata oltre); il progetto AMIRA P483A (Mine to Mill)
  ha confrontato TCM e CZM con la pezzatura ROM misurata, giudicando lo scarto soprattutto
  nella parte **1–100 mm** — [seconda mano] [Brunton et al., AusIMM 2001 (abstract)](https://onemine.org/documents/critical-comparison-of-julius-kruttschnitt-mineral-research-centre-jkmrc-blast-fragmentation-models).
  Numeri dello scarto non visibili nell'abstract.
- **Come sono fatti CZM e TCM.** Due curve tipo Kuz-Ram cucite: una sulla parte fine e una
  sulla grossa; in un confronto su cinque modelli il Kuz-Ram esteso e il TCM vanno meglio
  sui fini, con MAPE dell'**8%** — [seconda mano] [preprint 2026, Preprints.org](https://www.preprints.org/manuscript/202602.1279)
  (pagina dietro protezione Akamai, non aperta). Nel CZM di Kanchibotla et al. (1998) il
  raggio della zona frantumata si stima dalla pressione di picco nel foro e dalla
  resistenza della roccia, e i fini sono assunti < 1 mm — [seconda mano, scansione di
  bassa qualità] [Scribd](https://www.scribd.com/document/398084785/Kanchibotla-pdf).
  Il TCM originale è [Djordjevic, AusIMM Proc. 304(2)](https://www.ausimm.com/publications/conference-proceedings/the-ausimm-proceedings-volume-304-no-2/a-two-component-model-of-blast-fragmentation) [seconda mano, solo titolo].
- **Errore dichiarato dei modelli.** Per il modello xP-frag l'errore mediano atteso sulla
  dimensione prevista è circa **20%**, contro circa **60%** per Kuz-Ram e CZM — [seconda
  mano, risultato di ricerca su un articolo Springer non aperto] [Rock Mech Rock Eng 2023](https://link.springer.com/content/pdf/10.1007/s00603-023-03496-9.pdf).
  È un confronto degli stessi autori del modello vincente, non una verifica indipendente.
- **Maptek BlastLogic.** Swebrec «sostituisce semplicemente la parte Rosin-Rammler di
  Kuz-Ram»; mediana e massimo vengono dall'equazione di Kuznetsov adattata; ingressi: RMD
  (polverulenta / massiccia / con giunti verticali), condizione, spaziatura e angolo dei
  giunti, densità, E (GPa), UCS (MPa, cilindro 50 mm), **fattore di correzione** del
  fattore di roccia, velocità di compressione della roccia (per il ritardo ottimo fra fori,
  «**3–6 ms per metro di spalla**»), **dispersione dei ritardi** («probabilmente 0» con
  elettronici). Uscite: curva a S con e senza i tempi, blocco massimo atteso, superficie
  della mediana, mappa di calore pesata sulla densità di energia di ogni foro. Il fattore
  di correzione «va tarato e aggiornato quando i risultati sono stati misurati». **Nessuna
  presentazione dell'incertezza.** — [letto] [Maptek BlastLogic 2026](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-fragmentation-modelling.htm).
- **Datamine DataBlast Pro** usa KCO e dichiara che la frammentazione va tarata a livello
  di sito per essere accurata — [seconda mano] [Datamine](https://docs.dataminesoftware.com/DataBlast/Pro/2.10/I-Fragmentation-Module/Fragmentation-Module.htm).
- **O-Pitblast**: usato in uno studio con Kuz-Ram e Swebrec per volate in galleria; gli
  autori notano che Kuz-Ram è nato per il cielo aperto — [seconda mano]
  [Underground Mining Engineering, Belgrado](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143).

### Inferences
- [dedotto] Il «salto» dei prodotti migliori non è nella formula (tutti usano Kuznetsov +
  Rosin-Rammler/Swebrec) ma in tre cose: (1) il termine dei **tempi** con la dispersione
  dell'innesco, (2) la **taratura** con un fattore di correzione aggiornato dopo la misura
  fotografica, (3) la visualizzazione **per foro** (mappa di calore pesata sull'energia).
- [dedotto] Con un errore mediano dichiarato del ~60% sulla dimensione per Kuz-Ram non
  tarato, presentare un singolo x50 senza forbice è un numero più preciso di quanto il
  modello sappia. Nessuna delle fonti commerciali lette mostra una banda; è un punto in cui
  si può fare meglio dei concorrenti.
- [dedotto] La correlazione 98–99% dello studio keniota misura l'accordo **di forma** fra
  due curve cumulative (che è alto quasi per costruzione), non l'errore su x50 o x80: non
  va riportata come «precisione del 99%».

### Gaps
- **Formule di Kuz-Ram non lette in un testo primario.** Le forme note sono
  x50 = A·K^-0,8·Q^(1/6)·(115/RWS)^(19/30) [cm], n = (2,2 − 14B/d)·√((1+S/B)/2)·(1 − W/B)·
  (|BCL−CCL|/L + 0,1)^0,1·L/H, A = 0,06·(RMD+JF+RDI+HF), Swebrec
  P(x) = 1/{1 + [ln(xmax/x)/ln(xmax/x50)]^b}: **sono da conoscenza pregressa, NON verificate
  in questa sessione** (PDF Cunningham 404, patent USPTO 403, Swebrec su diva 503,
  pagine con equazioni come immagini). Vanno confermate prima di scriverle da qualunque
  parte. Il termine di tempo di Cunningham 2005 (coefficienti) non è stato trovato.
- Lo scarto numerico CZM/TCM contro misura di AMIRA P483A non è visibile negli abstract.
- SHOTPlus (Orica) e JKSimBlast/JKBMS: nessuna pagina trovata sulla loro frammentazione e
  su come presentano l'incertezza.

---

## 2. Vibrazioni del terreno: legge di sito, distanza scalata, campioni, bande, limiti UNI 9916 / DIN 4150-3 / USBM RI 8507

### Takeaway
La legge di sito è PPV = K·(D/√Q)^-β per le vibrazioni (radice quadrata) e la radice
cubica si usa per la sovrapressione; si ricava con regressione ai minimi quadrati su scala
log-log, con una retta di miglior adattamento e una retta «limite superiore» al **95%**.
L'ente minerario USA (OSMRE) raccomanda **almeno 30 volate monitorate** e R² ≥ 0,70. I
limiti DIN 4150-3 (ripresi da UNI 9916) sono **dipendenti dalla frequenza e dal tipo di
edificio**: per le abitazioni **5 / 5–15 / 15–20 mm/s** in fondazione nelle bande
<10 / 10–50 / 50–100 Hz.

### Cited Findings
- **Distanza scalata.** OSMRE BIVDEP: si combina distanza e carica per ritardo dividendo la
  distanza per la **radice quadrata** (vibrazioni) o la **radice cubica** (sovrapressione)
  della carica massima per ritardo → SD2 e SD3 — [letto]
  [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- **Regressione e bande.** Il programma traccia PPV contro SD2 e AB contro SD3 in log-log,
  calcola la retta di miglior adattamento ai minimi quadrati (A, B) e una **retta limite
  superiore con intervallo di confidenza di almeno il 95%**; fino a 220 volate. Metodo
  basato su ISEE Blasters' Handbook 18ª ed., cap. 26 (pp. 551–630) — [letto] (stessa fonte).
- **Quante misure.** «Si raccomanda di inserire un **minimo di trenta (30)** volate
  monitorate perché la valutazione sia statisticamente valida»; più dati danno stime più
  affidabili — [letto] (stessa fonte, punto 17).
- **Qualità della legge.** R² «non meno di **0,70**»; sotto 0,70 i dati non sono invalidi
  ma la dispersione è maggiore — [letto] (stessa fonte, punto 18).
- Il software Instantel Blastware non calcola la retta al 95% con meno di **4** punti
  (limite del software, non statistico) — [seconda mano, riassunto di ricerca; pagina di
  origine non aperta] [Studia Geotechnica et Mechanica 2019](https://reference-global.com/article/10.2478/sgem-2019-0025?tab=article).
- Uno studio della Pennsylvania su **275 volate** conclude che le equazioni di previsione
  funzionano se applicate correttamente — [seconda mano]
  [PA DEP 2004 Seismic Research](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/State%20Reports/2004%20Seismic%20Research.pdf).
- **DIN 4150-3, Tabella 1 (vibrazioni di breve durata)**, vi,max in mm/s — [letto, estratto
  in una perizia della Regierung von Niederbayern, 2024]
  [Erschütterungsabschätzung Isar-Altheim](https://regierung.niederbayern.bayern.de/mam/service/planfeststellungsverfahren/aktuell/20240923_isar_altheim/u_08_03__8.3_ersch%C3%BCtterungsabsch%C3%A4tzung.pdf):

  | Tipo di edificio | Fondazione <10 Hz | 10–50 Hz | 50–100 Hz* | Ultimo solaio, orizz., tutte le freq. | Solai, verticale |
  |---|---|---|---|---|---|
  | 1 Commerciali, industriali | 20 | 20–40 | 40–50 | 40 | 20 |
  | 2 Abitazioni e simili | 5 | 5–15 | 15–20 | 15 | 20 |
  | 3 Sensibili / da tutelare (es. vincolati) | 3 | 3–8 | 8–10 | 8 | 20** |

  \* sopra 100 Hz si possono usare almeno i valori a 100 Hz. ** per evitare danni lievi può
  servire una riduzione marcata. Superare il valore **non** implica che il danno avvenga;
  «vibrazioni di breve durata» = non abbastanza frequenti da dare fatica né da eccitare
  risonanza — [letto] (stessa fonte).
- **DIN 4150-3, Tabella 3 (vibrazioni permanenti)**, ultimo solaio orizzontale /
  solai verticali: 10/10 (tipo 1), 5/10 (tipo 2), 2,5/10* (tipo 3) mm/s — [letto] (stessa fonte).
- **UNI 9916:2014** si intitola «Criteri di misura e valutazione degli effetti delle
  vibrazioni sugli edifici» e richiama la DIN 4150-3 (appendice D con i valori di
  riferimento); usa il valore di picco delle componenti di velocità sui tre assi; i valori
  sono quelli sotto i quali è ragionevole escludere danni architettonici — [seconda mano]
  [riassunto da più pagine italiane](https://shop.standards.ie/en-ie/standards/uni-9916-2014-1079759_saig_uni_uni_2515628);
  [PuntoSicuro](https://www.puntosicuro.it/magazine/view-pdf/vibrazioni-valori-d-azione-danni-architettonici-mezzi-di-trasporto-AR-22394/).
  Una pagina Dewesoft riporta per UNI 9916 una tabella **diversa** nella forma
  (classe 1: 20 / 40 / 20; classe 2: 5 / 15 / 20; classe 3: 3 / 8 / «3/4») — [letto]
  [Dewesoft](https://dewesoft.com/blog/measuring-the-effects-of-vibration-on-buildings);
  **contraddice** la colonna «solai verticali» della DIN (20 per la classe 3) e salta le
  bande di frequenza: probabile trascrizione errata.
- **USBM RI 8507 (Siskind et al. 1980).** Livelli sicuri **0,5 in/s (12,7 mm/s)** per
  interni in intonaco su listelli e **0,75 in/s (19 mm/s)** per cartongesso, nella banda di
  frequenza delle risonanze delle case (circa 4–12 Hz), cioè 3–4 volte sotto il vecchio
  limite di **2 in/s (51 mm/s)** indipendente dalla frequenza; sotto circa 4 Hz il criterio
  passa a uno spostamento costante — [seconda mano] [Pierce 1996, issuu](https://issuu.com/straamgroup/docs/7_piercelfvibrationsandstructures1996);
  [risultati di ricerca su stacks.cdc.gov](https://stacks.cdc.gov/view/cdc/10368/cdc_10368_DS1.pdf).
  Una critica successiva nota che RI 8507 non ha misure dirette di volate con frequenza
  dominante < 5 Hz e pochissime > 40 Hz — [seconda mano] (stesse fonti).
- **Regola federale USA 30 CFR 816.67**: PPV massima 1,25 / 1,00 / 0,75 in/s a 0–300 /
  301–5.000 / >5.000 ft; fattori di distanza scalata senza monitoraggio Ds = 50 / 55 / 65;
  W = (D/Ds)² = carica massima in qualunque intervallo di **8 ms**; in alternativa il
  grafico di Figura 1 (dipendente dalla frequenza) con registrazione di velocità e
  frequenza — [letto] [Cornell LII, 30 CFR 816.67](https://www.law.cornell.edu/cfr/text/30/816.67).

### Inferences
- [dedotto] La «banda al 50%» è la retta di miglior adattamento ai minimi quadrati su
  log-log (la mediana dei residui se sono simmetrici); la banda al 95% è quella da usare per
  il progetto vicino ai recettori. BIVDEP la chiama «upper bound» ma il testo non dice se è
  un intervallo di **previsione** o di **confidenza della retta** (sono molto diversi: il
  secondo si stringe con N, il primo no).
- [dedotto] Le tabelle DIN/UNI sono a **intervalli** nelle bande centrali (es. 5–15): nella
  pratica si interpola linearmente con la frequenza dominante; la fonte letta non lo dice
  esplicitamente → va verificato sul testo della norma.
- [dedotto] Con meno di ~30 volate una legge di sito andrebbe dichiarata «provvisoria»; un
  prodotto può mostrare N, R² e la distanza fra retta 50% e 95% come misura della sua
  stessa incertezza.

### Gaps
- Testo di UNI 9916 (appendice D) non letto: la norma è a pagamento; il fatto che riprenda
  la DIN 4150-3 alla lettera è [seconda mano].
- RI 8507 (curva completa, punti 2,75 Hz, 40 Hz, 0,008 in / 0,03 in di spostamento): il
  PDF trovato era in realtà RI 8485; la curva Z non è stata letta.
- Formula esatta dell'intervallo «95%» di BIVDEP e ISEE (previsione vs confidenza) non letta.
- Valori tipici di K e β per cave di calcare italiane: non cercati in questa sessione.

---

## 3. Sovrapressione aerea (airblast): formule, costanti, limiti in dB(L)

### Takeaway
Il modello di base è a **radice cubica**: P = K·(D/W^(1/3))^a, con a ≈ −1,45 (≈ 9 dB per
raddoppio della distanza) e K = 516 per cariche libere, **10–100 per cariche confinate in
foro**. Il modello di Richards (Terrock) aggiunge il controllo da borraggio o da spalla
(distanza della curva dei 120 dBL), più forte davanti alla parete di 6–10 dBL. Limiti:
USBM **134/133/129 dBL** (0,1/2/6 Hz) per i danni; per il disturbo **115 dBL** (95% delle
volate) e **120 dBL** massimo in Australia (AS 2187.2 app. J / ANZEC).

### Cited Findings
- **Formula a radice cubica.** P = K·(D/W^(1/3))^a con P in kPa, W carica per ritardo (kg),
  D distanza (m); per cariche libere non influenzate dal meteo a = −1,45 («attenuazione di
  9 dBL per raddoppio della distanza») e K = 516; per cariche confinate in cava K
  «comunemente 10–100» (con a = −1,45), equivalente a K = 3,15–31,5 con a = −1,2 — [letto]
  [Richards, GEO Report 232, Hong Kong](https://cedd.gov.hk/filemanager/eng/content_417/er232links.pdf);
  stessi valori attribuiti ad AS 2187.2-2006 da [Arup Strutt](https://strutt.arup.com/help/Vibration/BlastOverpressure.htm) [letto].
- La sovrapressione è proporzionale alla radice cubica della carica: ridurre la carica è
  poco efficace, contano di più gli altri fattori — [letto] (GEO 232).
- **Equazione di riferimento di Heilig**: dBL = 164 − 24·log(D/W^(1/3)), equivalente alla
  precedente con a = −1,2 e K = 3,17, adatta a una carica **pienamente confinata** — [letto]
  (GEO 232).
- **Modello di Richards per il controllo da borraggio** (niente parete libera o borraggio
  insufficiente; curve circolari): D120 = (ks·d/SH)^2,5·m^(1/3), con D120 distanza della
  curva dei 120 dBL, d diametro (mm), SH borraggio (mm), m carica per ritardo (kg),
  **ks = 80–180**; vale finché il borraggio non scende a circa **8 diametri** (con
  pietrisco buono), sotto si comporta da carica libera — [letto] (GEO 232, eq. 3).
- **Controllo da spalla** (parete libera e borraggio adeguato; curve ellittiche):
  D120 = (kb·d/B)^2,5·m^(1/3), B spalla (mm), **kb = 150–250** (250 = più prudente);
  limite: spalla sotto circa **17 diametri** → carica libera. Davanti alla parete la
  sovrapressione è **6–10 dBL più alta** che dietro — [letto] (GEO 232, eq. 4).
- Entrambe le formule «richiedono una taratura locale con misure di sito» — [letto] (GEO 232).
- Fattori che contano: carica e distanza, altezza e orientamento della parete, schermatura
  topografica (barriere < 2 dBL se l'angolo di incidenza è < 15°), borraggio, rapporto
  diametro/spalla, spalla-interasse-tempi, meteo (in Hong Kong +1–2 dBL sottovento) — [letto] (GEO 232).
- **Scale dBL e dBA.** La sovrapressione da volata sta sotto 20 Hz e si misura in dB lineari
  (2–250 Hz); per cariche confinate X dBA ≈ (X + 25) dBL, confermato su **137** misure
  comparate a Hong Kong — [letto] (GEO 232).
- **USBM RI 8485 (Siskind et al. 1984)**: livelli sicuri per le strutture **134 dBL
  (0,1 Hz), 133 dBL (2 Hz), 129 dBL (6 Hz), 105 dB C-slow**, equivalenti fra loro; il
  metodo a 2 Hz è il miglior compromesso se si usa un solo sistema; il disturbo umano viene
  soprattutto dal tremolio delle pareti e dei rumori secondari — [letto]
  [RI 8485, PDF](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
  (il file con quel nome contiene in realtà RI 8485). Equivalenti in risposta strutturale a
  0,5 in/s: 135 dB (0,1 Hz), 134 dB (2 Hz), 132 dB (6 Hz), 112 dB C-slow — [letto] (stessa fonte).
- RI 8485, appendice B: le leggi di propagazione misurate in cava hanno esponenti molto
  diversi da sito a sito e a seconda della direzione (davanti / dietro la parete,
  direzione d'innesco); fra carica totalmente confinata e carica in aria libera la
  differenza è «notevolmente costante, **41 ± 5 dB**» — [letto, testo OCR in parte
  illeggibile: le singole costanti della tabella B-1 non sono riportabili con sicurezza]
  (stessa fonte).
- Gli stessi limiti federali USA in 30 CFR 816.67(b): 134 / 133 / 129 dB e 105 dBC — [letto]
  [Cornell LII](https://www.law.cornell.edu/cfr/text/30/816.67).
- **Australia**: ANZEC raccomanda **115 dBL**, superabile nel 5% delle volate in 12 mesi,
  mai oltre **120 dBL**; AS 2187.2-2006 appendice J (informativa): per attività > 12 mesi
  o > 20 volate 115 dBL per il 95% delle volate e 120 dBL massimo; per attività brevi
  120/125 dBL — [letto] (GEO 232). Canada: limite provinciale **128 dBL**; molte cave
  adottano volontariamente **120 dBL** per ridurre le lamentele; 133 dBL è sicuro per le
  strutture ma genera «lamentele sostanziali» — [letto] (GEO 232).

### Inferences
- [dedotto] La conversione kPa → dB è dB = 20·log10(P/20 µPa) (definizione acustica
  standard, non letta in una fonte di questa sessione): 115 dBL ≈ 11 Pa, 120 ≈ 20 Pa,
  134 ≈ 100 Pa.
- [dedotto] Per un prodotto di progetto la previsione da sola K·(D/W^(1/3))^a è insufficiente
  davanti alla parete: il modello D120 di Richards distingue il caso «borraggio» dal caso
  «spalla», ed è quello che lega la sovrapressione al progetto del foro (borraggio, spalla,
  diametro) invece che alla sola carica.

### Gaps
- Testo di AS 2187.2 non letto (norma a pagamento); i valori sono attribuiti alla norma da
  GEO 232 e Arup.
- Limiti italiani per la sovrapressione da volata: nessuna norma trovata in questa sessione.

---

## 4. Lancio di schegge (flyrock): Lundborg, Richards & Moore, McKenzie, Roth; fattori di sicurezza

### Takeaway
Richards & Moore (2004) danno tre meccanismi: **sfondamento della parete** (dipende dalla
spalla), **craterizzazione** (dipende dal borraggio) e **rifling/espulsione del borraggio**;
la gittata è L = (k²/g)·(√m/B)^2,6 con k costante di sito (13,5 roccia tenera, 27 dura,
15–37 dai dati pubblicati). Le zone di sgombero si ottengono moltiplicando: **×2 per
macchine, ×4 per persone** (Terrock). Lundborg dà un inviluppo massimo in funzione del solo
diametro; McKenzie (2009–2022) usa la profondità scalata della carica.

### Cited Findings
- **Richards & Moore (2004)**: sfondamento L = (K²/g)·(√m/B)^2,6; craterizzazione
  L = (K²/g)·(√m/SH)^2,6; espulsione del borraggio = craterizzazione × sin(2θ); m = carica
  per metro (kg/m), B spalla (m), SH borraggio (m) — [seconda mano]
  [Kirra docs (software open source)](https://brentbuffham.github.io/kirra-docs/analysis/flyrock.html).
- **Valori di K**: roccia tenera competente **13,5**, più dura **27**, dati di campo pubblicati
  **15–37**, siti in calcare misurati **15,4–21,9**, ossido / solfuro nella stessa miniera
  28,3 / 21,9; default di Kirra 20 — [seconda mano] (stessa fonte). K è un valore di sito
  da ricavare con prove sul posto — [seconda mano]
  [risultati di ricerca, Maptek](https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/analysis/modelling/modelling-fly-rock-modelling.htm).
- **Fattori di sicurezza Terrock**: ×2 per impianti e macchine, ×4 per il personale — [seconda
  mano] (Kirra). Esempio di Kirra: foro 115 mm, gradone 12 m, borraggio 2 m, spalla 3,6 m,
  sottoperforazione 1 m, esplosivo 1,2 g/cm³, K = 20, FoS = 2 → 12,46 kg/m, sfondamento
  77,5 m, craterizzazione **357,5 m (governa)** — [seconda mano] (Kirra).
- **Lundborg (1974)**: Lmax = 4,6·d^(2/3) (gradone con parete libera) e 30·d^(2/3)
  (cratere pienamente confinato), d in mm, L in m; per 115 mm: 109 m e 709 m; la
  craterizzazione si elimina in pratica con borraggio > **40 diametri** — [seconda mano] (Kirra).
- **McKenzie (2009/2018/2022)**: SDoB = (borraggio + (m/2)·diametro)/∛(carica che
  contribuisce); gittata = 9,74·SDoB^-2,167·d_mm^(2/3) (coefficiente 11 nel 2009, 10 nel 2018,
  9,74 nel 2022); moltiplicatori su base di rischio da **30 fori misurati**: ×1,2 ≈ rischio di
  un fulmine mortale (~1 su 10 milioni), ×1,4 circa 100 volte più sicuro — [seconda mano] (Kirra).
- **Roth (1979)**: v0 = 0,44·VOD·√(c/m) (ANFO) o (VOD/3)·√(c/m), c/m = carica per metro /
  (densità roccia · B²); gittata = v0²/g; derivato dall'equazione di Gurney — [seconda mano]
  (Kirra); il rapporto Roth 1979 su cdc.gov è citato anche nel rapporto precedente.
- **Inviluppo di sicurezza**: quota(d) = (V⁴ − g²·d²)/(2·g·V²); la cupola ha altezza pari a
  metà del raggio — [seconda mano] (Kirra).
- Maptek BlastLogic: il **rifling non è considerato** in nessun modello — [seconda mano,
  risultato di ricerca] [Maptek](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-fly-rock-modelling.htm).
  Il rifling avviene con borraggio di altezza adeguata ma materiale scadente — [seconda mano]
  [UNP, Indonesia](https://ejournal.unp.ac.id/index.php/mining/article/download/131222/109896).
- **Regola USA**: le schegge non devono arrivare oltre metà della distanza dall'abitazione
  o struttura occupata più vicina, oltre l'area di controllo, né oltre il confine del
  permesso — [letto] [30 CFR 816.67(c)](https://www.law.cornell.edu/cfr/text/30/816.67).
- Articolo originale: Richards & Moore, «Flyrock Control – By Chance or Design», ISEE 2004:
  serve a stabilire distanze di sgombero sicure — [seconda mano, abstract]
  [OneMine](https://www.onemine.org/documents/flyrock-control-by-chance-or-design).

### Inferences
- [dedotto] L'esponente 2,6 rende la gittata molto sensibile al borraggio e alla spalla: a
  parità del resto, borraggio da 2 a 3 m riduce la gittata del fattore (2/3)^2,6 ≈ 0,35.
  È la ragione per cui nell'esempio governa la craterizzazione.
- [dedotto] Il miglior strumento oggi (per quel che si vede pubblicamente) è la
  combinazione Richards & Moore + McKenzie con inviluppo balistico 3D per foro; nessuno
  modella il rifling.

### Gaps
- Testo originale di Richards & Moore 2004 e di McKenzie non letto: tutte le formule vengono
  da una documentazione di software open source che le riporta (Kirra) — da confermare.
- Dati di validazione (gittata misurata contro prevista) non trovati.

---

## 5. Cumulo: lancio e spostamento

### Takeaway
I modelli di cumulo sono **empirici per sito** (Kavetsky & Lilly cinematico, Dyno Nobel
per le volate a getto) o **DEM** con velocità iniziale imposta; tutte le fonti dicono che
servono **taratura locale**. La misura del movimento (BMT) è il riferimento di campo. In
questa sessione non sono stati trovati numeri nuovi oltre a quelli già nel rapporto
precedente.

### Cited Findings
- Il modello empirico di Kavetsky & Lilly calcola la traiettoria dei singoli blocchi, il
  punto d'impatto nel cumulo e la forma finale; ingressi: borraggio, altezza del gradone,
  sottoperforazione, spalla, interasse ecc. — [seconda mano, abstract]
  [OneMine](https://onemine.org/documents/a-kinematic-model-for-the-prediction-of-fragment-trajectories-and-muckpile-shape-during-bench-blasting).
- Un approccio cinematico dà previsioni accurate per progetti modificati **solo dopo la
  taratura** sulle condizioni del sito — [seconda mano] [OSTI 469032](https://www.osti.gov/biblio/469032).
- Gli approcci empirici e statistici producono solo modelli **specifici del sito** — [seconda
  mano] [AIMS Geosciences 2026](https://www.aimspress.com/aimspress-data/aimsgeo/2026/2/PDF/geosci-12-02-017.pdf).
- Nel DEM di Lamont et al. forma, taglia e distribuzione degli elementi hanno poco effetto
  sulla capacità predittiva — [seconda mano] [Univ. Kentucky](https://scholars.uky.edu/en/publications/prediction-of-casted-muck-pile-profiles-using-discrete-element-mo/).
- Esiste un lavoro AusIMM 2021 che usa apprendimento automatico per prevedere la forma del
  cumulo — [seconda mano, solo titolo] [AusIMM Future Mining 2021](https://ausimm.com/publications/conference-proceedings/fifth-international-future-mining-conference-2021/using-machine-learning-and-novel-algorithms-to-predict-muck-pile-shape-and-engineer-a-perfect-blast).
- Velocità di lancio di Roth: v0 = 0,44·VOD·√(c/m) (vedi sezione 4) — [seconda mano] (Kirra),
  usabile anche come velocità iniziale della massa in un modello balistico [dedotto].

### Inferences
- [dedotto] Per un prodotto, il modello «velocità iniziale per foro (es. Roth/Gurney) +
  istante d'innesco + volo balistico + attrito» è coerente con le fonti e con il rapporto
  precedente; la precisione credibile è quella **dopo** taratura con un rilievo del cumulo.

### Gaps
- Nessuna formula empirica di lancio (es. throw = f(carica specifica, H, B)) letta in
  testo primario in questa sessione; pagina Dyno Nobel «Cast Blast Modelling» reindirizzata
  alla home; dati BMT (misure di spostamento) non trovati oltre a quelli già nel rapporto
  precedente.
