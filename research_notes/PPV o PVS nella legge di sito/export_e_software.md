# Come i sismografi da volata esportano il riepilogo dell'evento, e quale velocità regrediscono i software di legge di sito

Note di ricerca (solo la metà sul mondo). Marcature: **[letto]** = documento primario aperto e letto da me (testo estratto con `pdftotext` dove il PDF lo permetteva); **[seconda mano]** = frammento di motore di ricerca o citazione altrui, non aperto; **[dedotto]** = mia inferenza.
Strumenti: `WebSearch` + `WebFetch`; i PDF scaricati da WebFetch come binari sono stati convertiti con `pdftotext` in locale. Rifiuti incontrati: instantel.com (403 su `/thor-faqs` e su `/media/1756/download`), manuals.plus (403), geo-instruments.com (503 sul manuale Blastware). Sono rifiuti dei **siti**, non del contenitore: altri domini si sono letti normalmente.

---

## 1. Instantel — Blastware e THOR: campi del rapporto evento, dell'elenco eventi e dell'export

### Takeaway
Il rapporto evento stampato da Blastware ha un'impaginazione fissa e nota alla lettera: tre colonne **`Tran  Vert  Long`** (in quest'ordine), con le righe `PPV`, `ZC Freq`, `Time (Rel. to Trig)`, `Peak Acceleration`, `Peak Displacement`, `Sensor Check`, e **sotto, a parte, una sola riga `Peak Vector Sum <valore> mm/s at <t> sec`**; il microfono ha `PSPL` e `ZC Freq` e canale `MicL`. Cioè il rapporto porta **insieme** le tre componenti e la PVS. Lo schema di colonne dell'export CSV di THOR (oltre 60 colonne selezionabili) **non sono riuscito a leggerlo**: i documenti Instantel rifiutano l'accesso.

### Cited Findings
- **[letto]** Rapporto evento Instantel reale (Minimate Blaster, serie `BE13371 V 10.72-1.1`, stampato con Blastware «Printed: March 6, 2020 (V 10.74)», «Format © 1995-2015 Xmark Corporation»). Intestazione: `Event Report`; campi di testata `Date/Time` (scritto «**Vert** at 2:59:37 PM March 2, 2020» — cioè il canale che ha fatto scattare), `Trigger Source` («Geo: 0.910 mm/s»), `Range` («Geo: 254.0 mm/s»), `Record Time` («6.0 sec at 1024 sps»), `Serial Number`, `Battery Level`, `Unit Calibration`, `File Name` («O371ICQC.BD0»), `Client:`, `Monitor Location:`, `Monitor Operator:`, `Shot ID:`. Norma del grafico di frequenza: «Australia 2187.2-1993». — [Blakebrook Quarry blast reports 2020, Lismore City Council](https://www.lismore.nsw.gov.au/files/assets/public/v/1/5.-council/9.-northern-rivers-quarry/blakebrook-quarry-blast-reports-2020_redacted.pdf)
- **[letto]** Stesso rapporto, blocco microfono, testo esatto: `Microphone  Linear Weighting` / `PSPL  102.8 dB(L) 2.750 pa.(L) at 0.130 sec` / `ZC Freq  20 Hz` / `Channel Test  Passed (Freq = 20.1 Hz Amp = 496 mv )`. — [stesso documento](https://www.lismore.nsw.gov.au/files/assets/public/v/1/5.-council/9.-northern-rivers-quarry/blakebrook-quarry-blast-reports-2020_redacted.pdf)
- **[letto]** Stesso rapporto, blocco geofono, righe e ordine esatti (colonne `Tran  Vert  Long`):
  ```
  PPV                  0.889  2.159  1.270   mm/s
  ZC Freq                 13     15     19   Hz
  Time (Rel. to Trig)  0.136  0.043  0.066   sec
  Peak Acceleration    0.013  0.027  0.027   g
  Peak Displacement    0.010  0.025  0.010   mm
  Sensor Check        Passed Passed Passed
    Frequency            7.4    7.6    7.5   Hz
    Overswing Ratio      3.8    3.5    3.6
  Peak Vector Sum 2.366 mm/s at 0.043 sec
  ```
  Nota numerica utile: PVS 2,366 contro componente massima 2,159 (Vert) — la PVS qui è il **vero risultante istantaneo** (stesso istante 0,043 s del picco verticale), non la radice della somma dei tre picchi (che darebbe √(0,889²+2,159²+1,270²) ≈ 2,66). I canali della forma d'onda sono etichettati `MicL`, `Long`, `Vert`, `Tran`; il grafico di frequenza ha la legenda «Tran: + Vert: x Long: ø» e le curve «A - Industrial», «B - Residential». — [stesso documento](https://www.lismore.nsw.gov.au/files/assets/public/v/1/5.-council/9.-northern-rivers-quarry/blakebrook-quarry-blast-reports-2020_redacted.pdf) (il ≈2,66 è un mio conto **[dedotto]** dai tre numeri letti)
- **[seconda mano]** Altri rapporti Instantel con lo stesso impianto (Peak Vector Sum più valori Tran/Vert/Long per canale, rapporti di overswing, canale MicL) in un EIA panamense del 2019. — [documentoesia.miambiente.gob.pa/4941.pdf](https://documentoesia.miambiente.gob.pa/4941.pdf)
- **[seconda mano]** Manuale Blastware: l'Event List si personalizza cambiando colonne e nomi di colonna, e la disposizione si salva in un file di setup con estensione `.evm` nella sottocartella `dbase`; esiste una colonna descritta come `Tran / Peak (mm/s)` (velocità di picco del canale trasversale); la PVS si può includere nel rapporto evento spuntando una casella. — [Blastware Operator Manual (geo-instruments, 503 al tentativo di lettura)](https://www.geo-instruments.com/wp-content/uploads/blastware-manual.pdf)
- **[seconda mano]** Blastware ha due moduli: *Compliance* (copia, visione, stampa rapporti, cancellazione) e *Advanced* (venduto a parte, funzioni avanzate e setup personalizzabili). Lo strumento di accesso per terze parti per Series IV funziona solo col modulo Compliance e «Event data can be exported into the XML, CSV or ASCII file formats». — [Rock Products, 2017](https://rockproducts.com/2017/01/13/instantel-third-party-access-series-iv-software/); [Scribd, Blastware Help](https://www.scribd.com/doc/299109798/BlastwareHelp-pdf)
- **[seconda mano]** THOR: si esporta l'Event List (manuale, sez. 5.7.7, p. 106) spuntando le colonne volute e «Apply», oppure «Select All Columns»; l'evento ha «over 60 data columns», con ordine modificabile trascinando. La FAQ dice che THOR esporta un singolo rapporto in quattro formati: PDF, XML, Text/ASCII, CSV; più rapporti insieme solo come PDF unico; rimanda alla sez. 5.9.3 p. 131 per l'export verso foglio di calcolo/XML. — [THOR FAQs, Instantel (403 alla lettura)](https://www.instantel.com/thor-faqs); [Instantel, risorsa THOR](https://www.instantel.com/resource/thor)
- **[seconda mano]** THOR permette di raggruppare, filtrare e ordinare per numero di serie, data, ora, soglia di trigger, **PPV**, tipo di evento, frequenza di campionamento; converte la forma d'onda fra velocità, accelerazione e spostamento; le «Advanced» si vendono in abbonamento mensile o annuale. — [environmental-expert.com](https://www.environmental-expert.com/software/event-management-and-compliance-reporting-software-524849); [Canadian Mining Journal](https://canadianminingjournal.com/news/software-new-thor-instantel-features-advanced-analysis)

### Inferences
- **[dedotto]** Le stringhe proposte nel mandato come intestazioni CSV («Tran PPV», «Vert PPV», «Long PPV», «PVS», «MicL») sono plausibili come nomi di colonna di Event List/THOR (le etichette di canale e di grandezza esistono alla lettera nel rapporto stampato), ma **nessuna fonte letta le conferma come intestazioni di file**: vanno trattate come ipotesi.
- **[dedotto]** Un export Instantel contiene di regola **quattro velocità insieme** (tre componenti + PVS), nell'ordine **Tran, Vert, Long**, con la PVS separata. Il canale di trigger («Vert at…») sta nella testata, non nelle colonne.

### Gaps
- Intestazioni esatte del CSV/ASCII di THOR e dell'export ASCII di Blastware Advanced: non lette (instantel.com e manuals.plus 403, geo-instruments 503). Ricerche provate: «Instantel THOR event report CSV export Tran Vert Long PVS columns», «Blastware Advanced Module … export ASCII», «Instantel THOR operator manual pdf event list export columns», «Blastware "Event Manager" columns "Tran PPV" OR "PVS"».
- THOR con funzione di regressione / distanza scalata: **nessuna fonte trovata** che la descriva (ricerca «Instantel THOR "scaled distance" regression feature» a vuoto). Non posso dire che non esista; posso dire che non è pubblicizzata in nessuna pagina trovata.

---

## 2. Altri produttori di sismografi (GeoSonics, NOMIS, Sigicom, Syscom, White, Vibrock, Avanti, Profound, Vibra-Tech)

### Takeaway
Ho letto alla lettera solo il rapporto **GeoSonics** (AnalysisNET v8.1.57): ordine di colonne **`Long  Tran  Vert`** (diverso da Instantel), righe `PPV (in/s)`, `PD (.001")`, `PPA (g)`, `FREQ(Hz)`, poi `Peak Vector Sum` e `PSPL`. Per NOMIS, Sigicom, Syscom, White, Vibrock, Avanti, Profound e Vibra-Tech VMS **non ho trovato nessun formato di export pubblico**.

### Cited Findings
- **[letto]** (testo dal livello OCR di un PDF scansionato, quindi con refusi tipo «S» per «5») Rapporto «GeoSonics Inc. Seismic Analysis / Velocity Waveform Report», piè di pagina «GeoSonics Inc. AnalysisNET v8.1.57», file `.g3k`. Testata: `Serial Number` («5763 v3.85»), `Event Date`, `Event Number`, `Recording Time`, `Seismic Trigger Level` («0.050 in/s»), `Sound Trigger Level`, `Sample Rate` («1000 samples/second»), `Notes`, `Client:`, `Location:`, `User:`, `Seis Location:`, `Distance:`, `Comment:`, `Additional Notes`, `Dynamic Geo Cal`, `Calibration`, `Battery Level`. Blocco velocità, colonne **`Long  Tran  Vert`**, righe `PPV (in/s)`, `PD (.001")` (spostamento in millesimi di pollice), `PPA (g)`, `FREQ(Hz)`; poi `Peak Vector Sum  0.073 in/s`, `Microphone  N/A`, `PSPL  95 db  0.00032 psi`. Esempio di valori: Long 0.193 / Tran 0.160 / Vert 0.178, Peak Vector Sum 0.253. — [City of Miramar, blasting January 2025 (3 of 3)](https://www.miramarfl.gov/files/assets/public/v/1/engineering/images/miramar-blasting-january-2025-3-of-3.pdf)
- **[letto]** Nello stesso rapporto il campo `Distance:` è **vuoto** in tutte le pagine viste: il sismografo non conosce la distanza dalla volata, che va aggiunta dall'utente. — [stesso documento](https://www.miramarfl.gov/files/assets/public/v/1/engineering/images/miramar-blasting-january-2025-3-of-3.pdf)
- **[seconda mano]** Sigicom INFRA Net: strumento web per amministrazione di progetto e analisi, con rapporti personalizzati, tabelle di dati personalizzate ed export; nessuna colonna documentata. — [Sigicom, construction site monitoring](https://www.sigicom.com/construction-site-monitoring)
- **[seconda mano]** Syscom MR3000C/MR3003C: soglie e frequenze impostabili per asse, idoneo per DIN 4150-3 e SN 640312; cloud SCS con rapporti automatici e confronto con norme; nessun formato di export documentato. — [MR3003C datasheet](https://www.syscom.ch/wp-content/uploads/Syscom_Instruments_MR3003C_datasheet.pdf); [MR3000C datasheet](https://www.syscom.ch/wp-content/uploads/MR3000C_datasheet.pdf)

### Inferences
- **[dedotto]** L'ordine delle tre componenti **non è uno standard**: Instantel scrive Tran-Vert-Long, GeoSonics Long-Tran-Vert. Un lettore di CSV che assuma un ordine fisso sbaglia componente; il nome della colonna va letto, non la posizione.
- **[dedotto]** Entrambi i rapporti letti stampano tre PPV di componente **e** la PVS; nessuno dei due stampa una «PPV» unica senza qualificazione. Quale delle quattro sia «la PPV» la decide chi riassume, non lo strumento.

### Gaps
- NOMIS (Mini-Supergraph, NOMIS Connect/Web), White (Mini-Seis, Seismograph Sentinel/SeisWare), Vibrock, Avanti (Gem/Proteus), Profound (VIBRA), Vibra-Tech VMS, Sigicom INFRA Net, Syscom ROCK/SCS: nessuna intestazione di export trovata. Ricerche provate: «NOMIS Mini-Supergraph report "Peak Vector Sum" … NOMIS Web export», «Sigicom INFRA Net export Excel vibration "vector sum" OR "Vsum"», «Syscom MR3000 ROCK software blasting export "vector sum" DIN 4150 CSV», «White Industrial Seismology SeisWare OR NOMIS Connect OR GeoSonics SSU export CSV "peak vector sum"», «Vibra-Tech OR "White Industrial Seismology" OR Vibrock seismograph report "peak vector sum"». Tutte senza documenti del produttore.
- **[dedotto]** Sigicom e Syscom nascono per norme europee (SS 460 48 66, DIN 4150, SN 640312) che ragionano per componente/per asse; che i loro export portino o no una PVS non l'ho verificato.

---

## 3. Software di progetto volata e di legge di sito: quale velocità regrediscono

### Takeaway
Fra gli strumenti di cui ho letto la documentazione, **solo Strayos dichiara esplicitamente la grandezza: «Vector Sum PPV»**. BIVDEP (OSMRE, governo USA) dice «the maximum PPV as reported from the blasting seismograph record» senza dire se componente o PVS. Maptek BlastLogic, Datamine DataBlast Pro e Kirra parlano di «PPV» senza qualificarla. Per Orica SHOTPlus/BlastIQ, O-Pitblast, Dyno Nobel, i-Blast, JKSimBlast **nessuna documentazione pubblica trovata** su quale velocità regrediscono.

### Cited Findings
- **[letto]** OSMRE BIVDEP 2.0 (foglio Excel del Dipartimento dell'Interno USA): regressione ai minimi quadrati di PPV contro distanza scalata in radice quadrata (SD2) e dell'airblast contro SD3, con retta di limite superiore al 95%; fino a 220 volate; «only data necessary … is the D, CW, PPV, and AB». Definizione del campo, testo esatto: «The PPV is the absolute highest zero to peak value measured from a seismograph time-history waveform. Provide the maximum PPV as reported from the blasting seismograph record.» Per i non-trigger suggerisce di scartare la volata o di inserire la soglia (es. 0,05 in/s), purché siano meno del 5% del campione; minimo raccomandato 30 volate. Intestazioni della tabella dati: `Blast Record`, `Blast Date`, `Seismograph Location`, `Distance From Blast (D)`, `Charge Weight Per Delay (CW)`, `Peak Particle Velocity (PPV)`, `Airblast (AB)`, `Square Root Scaled Distance (SD2)`, `Log SD2`, `Log PPV`, `Cube Root Scaled Distance (SD3)`, `Log SD3`, `Log AB`. La carica per ritardo è definita su finestra di **8 ms**. — [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- **[letto]** Strayos (Strata OS), articolo «Vibration & Airblast»: dai dati storici di vibrazione e airblast per volata il software genera automaticamente «a prediction model for **Vector Sum PPV** using the standard Scaled Distance formula»; servono almeno tre volate; K e N si possono forzare a mano; nessuna intestazione di import documentata. — [Strayos help, vibration-airblast](https://help.strayos.com/portal/en/kb/articles/vibration-airblast)
- **[letto]** Maptek BlastLogic, «Vibration Modelling»: calcola «the peak particle velocity (PPV) of a blast at a specific location», in mm/s o in/s; «the maximum calculated particle velocity over the entire blast is reported as the predicted PPV»; costanti chiamate «site variable» e «site exponent», impostate nella Location o modificate a mano; esiste un'opzione «Using vibration observations» filtrabile per stazione, luogo di detonazione, tag e data. Non dice se la PPV è PVS o componente, né il formato di import. — [Maptek BlastLogic 2025.2](https://help.maptek.com/blastlogic/2025.2/topics/menus-and-tools/analysis/Modelling/modelling-vibration-modelling.htm)
- **[letto]** Datamine DataBlast Pro, «Vibration Modelling»: «modified scale distance relationship»; costanti «k: Ground transmission constant, chosen from regression analysis» e «a: Geological constant, usually around -1.3, chosen from regression analysis»; per il punto di monitoraggio `V` (velocità sismica del terreno, per i tempi d'arrivo), `K50` (risultato più probabile), `K95` (95° percentile). L'export CSV per punto di monitoraggio porta, per foro: indice del deck, distanza dal monitor, massa del deck, tempo di sparo, tempo d'arrivo; per millisecondo: deck che sparano, carica istantanea, distanza media, distanza scalata, velocità K50 e K95. Non dice quale PPV. — [DataBlast Pro 2.13, Vibration Modelling](https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/Vibration-Modelling.htm); [View Vibration Analysis](https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/View-Vibration-Analysis.htm)
- **[letto]** Kirra (documentazione libera): «PPV = K × (D / Q^n) ^ −b»; «K: Site constant, from your monitoring», «b: Attenuation slope, typically 1.5 – 2.0», «n: Charge exponent (0.5 = square-root scaling)»; avvisa che un fit fatto con registrazioni a distanze e cariche simili può dare una pendenza negativa («The fix is more spread, not more records»). Non dice quale PPV. — [Kirra docs, PPV models](https://brentbuffham.github.io/kirra-docs/analysis/ppv-models.html)
- **[seconda mano]** Orica: un caso di cava (servizio «Advanced Vibration Management») usa SHOTPlus-i Pro, «proprietary blast-design software incorporating the vibration prediction model», per stabilire la legge di sito per deck singolo. Non dice quale velocità. — [Scribd, Advanced Vibration Management](https://www.scribd.com/doc/229410769/Advanced-Vibration-Management-0)

### Inferences
- **[dedotto]** La parola «PPV» nei software di progetto è **ambigua per costruzione**: tre su cinque documentazioni lette non la qualificano. L'unico che la qualifica (Strayos) sceglie la PVS; il documento governativo USA dice «maximum PPV as reported», che negli Stati Uniti (OSM, USBM RI 8507) si legge di solito come componente massima — ma è una mia lettura, il testo non lo dice.
- **[dedotto]** Nessuno dei software letti mostra un import che pretenda una colonna specifica dei sismografi: si inseriscono D, carica per ritardo e «PPV» già riassunta. La scelta componente/PVS avviene quindi **prima** del software, in chi compila.

### Gaps
- Orica SHOTPlus / BlastIQ, O-Pitblast, Dyno Nobel (Nobel Insights / DynoConsult), i-Blast, JKSimBlast: nessun manuale pubblico trovato che dica quale velocità regrediscono o che cosa importano. Ricerche provate: «Orica SHOTPlus vibration site law regression PPV scaled distance import», «SHOTPlus "vibration" "site constants" … "vector peak" OR "peak component"», «O-Pitblast vibration analysis site law regression PPV vector sum import seismograph», «O-Pitblast vibration module "site law" monitoring data import».

---

## 4. Quali export portano più velocità insieme, e in che ordine; il problema della definizione

### Takeaway
Entrambi i formati letti (Instantel/Blastware e GeoSonics/AnalysisNET) portano **quattro velocità insieme**: tre componenti più la Peak Vector Sum, con ordini diversi (Tran-Vert-Long contro Long-Tran-Vert). E la stessa sigla «PPV» ha storicamente **quattro definizioni** diverse, senza una norma strumentale che ne fissi il calcolo.

### Cited Findings
- **[letto]** Ordine Instantel: `Tran  Vert  Long`, PVS su riga a parte con l'istante. — [Lismore, Blakebrook 2020](https://www.lismore.nsw.gov.au/files/assets/public/v/1/5.-council/9.-northern-rivers-quarry/blakebrook-quarry-blast-reports-2020_redacted.pdf)
- **[letto]** Ordine GeoSonics: `Long  Tran  Vert`, `Peak Vector Sum` su riga a parte, senza istante. — [Miramar 2025](https://www.miramarfl.gov/files/assets/public/v/1/engineering/images/miramar-blasting-january-2025-3-of-3.pdf)
- **[letto]** S. Cawser (AECOM), Institute of Acoustics, «Feeling a bit peaky» (2021): gli studi hanno usato la PPV in quattro modi — «the peak value in the vertical direction»; «the largest of the three mutually perpendicular components»; «the true resultant, which is the maximum value of the vector summation of the three components»; «the square root of the sum of the squares of the three components, which is the vector summation of the maximum of each component regardless of the times at which they occurred». E: «there is no formal definition of how instrumentation should calculate the PPV from the incoming transducer signals». BS 7385-2, Tabella 1: i valori guida «are for peak component particle velocity», cioè il maggiore dei tre assi. — [IOA Acoustics Bulletin, lug/ago 2021](https://www.ioa.org.uk/sites/default/files/feeling_a_bit_peaky_ppv_july_august_2021.pdf)

### Inferences
- **[dedotto]** Il rapporto Instantel letto stampa la PVS come **vero risultante istantaneo** (stesso istante del picco verticale, 2,366 contro i 2,66 che darebbe la somma dei tre picchi): quindi delle quattro definizioni di Cawser Instantel usa la terza. Per GeoSonics il rapporto non stampa l'istante, quindi non so distinguere terza da quarta.
- **[dedotto]** Un archivio di volate che mescola strumenti diversi può avere sotto la stessa etichetta «PVS» due grandezze diverse (risultante istantaneo contro pseudo-vettore dei picchi), e sotto «PPV» o la componente massima o la PVS: la differenza fra componente massima e PVS nel caso letto è circa il 10% (2,159 contro 2,366).

### Gaps
- Non ho trovato un documento di un produttore che dichiari per esteso come calcola la PVS (istantanea o somma dei picchi), salvo quanto si deduce dall'istante stampato da Instantel.
- Non ho trovato rapporti di consulenti che riproducano tabelle di export CSV complete con le intestazioni (le tabelle trovate sono rapporti evento stampati).
