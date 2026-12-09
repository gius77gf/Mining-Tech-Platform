# I fini nella misura della frammentazione da foto — metà sul mondo

*Note di ricerca, 09/12/2026. Solo la metà sul mondo: nessun confronto col
nostro codice (il delta lo fa chi ha il codice in mano).*

Marcature: **[letto]** = ho aperto il testo primario e la frase è lì;
**[seconda mano]** = da frammenti di ricerca o da una fonte che cita;
**[dedotto]** = inferenza mia.

Strumento usato: `WebSearch` + `WebFetch`, con i PDF convertiti con `pdftotext`.
Non si sono potuti aprire, per rifiuto dei siti (403/503, non del contenitore):
Springer per l'articolo del 2009 (paywall), DiVA di Luleå (503 su tutti i PDF,
compresi Ouchterlony 2005 sulla Swebrec e il rapporto Swebrec 2005:2), core.ac.uk,
oa.upm.es, il manuale di Split-Desktop su Scribd e icdst, onemine.

---

## 0. Il problema, detto dalle fonti

- I sistemi ottici vedono solo la superficie. I fini mancano per **due ragioni
  distinte**: sono (1) troppo piccoli per essere risolti nell'immagine, oppure
  (2) caduti dentro e dietro i blocchi grossi (segregazione). Effetto: il sistema
  **sovrastima la dimensione media e sottostima la dispersione**; più la
  distribuzione è larga, peggio è. L'errore è **sistematico**. — Maerz & Zhou
  2000, *FRAGBLAST Int. J.* 4(2):126-138 **[letto]**
  (https://web.mst.edu/norbert/pdf/caljour.pdf).
- La «fines» è la «causa di errore di gran lunga maggiore» dei sistemi ottici
  (*«By far the greatest error … "hidden fines"»*). — stesso testo **[letto]**.
- Gamma risolvibile in una sola foto: WipFrag lavora bene su circa **un ordine di
  grandezza** (blocco più grande ≤ 10× il più piccolo); limite teorico circa
  **due ordini** (100×). Per una volata tipica con Rosin-Rammler n ≈ 1,0
  l'errore sul D50 dovuto a questo effetto è stimato in **circa il 50%**. —
  Maerz & Zhou 1998, *FRAGBLAST Int. J.* 2(4):415-431 **[letto]**
  (https://web.mst.edu/norbert/pdf/wiperr.pdf).
- L'immagine si comporta come un **filtro passa-banda**, che in pratica diventa
  un **passa-basso** perché la scala si sceglie per far stare il blocco più
  grande (Santamarina & Fratta 1996, citati da Maerz & Zhou 1998) **[letto]**.
- Nella fotogrammetria 3D da drone (Segarra, Sanchidrián et al. 2024,
  *RMRE* 57:4033-4050, open access) il limite di rilevazione è posto a **3 volte
  il GSD** (GSD dei voli 4–7 mm): sotto, tutto è «fini». I fini misurati sui
  modelli sono **sotto il 2,1%** in tutte le volate e **zero** in tre cumuli;
  gli autori: *«The absence of fines in the photogrammetric models has the effect
  of steep size distributions and thus to systematically coarser fragmentation
  compared to sieving»*; causa probabile la segregazione **[letto]**
  (https://link.springer.com/article/10.1007/s00603-024-03765-1).
- Bamford, Esmaeili & Schoellig 2021 (*IJRMMS* 145:104839) definiscono i fini
  come frammenti di **diametro equivalente < 3 px**: la soglia è in **pixel**,
  quindi cambia con la scala dell'immagine e non è una misura fisica **[letto]**.

---

## 1. Il metodo della «zona dei fini» (Split, fines factor)

### Come funziona in Split (Split-Desktop / Split+)

- Esiste un **fines cut-off** (FCO): la dimensione sotto la quale il programma
  smette di misurare e comincia a stimare. In Split si ricava **dal picco (o
  dai picchi) dell'istogramma dei volumi delle particelle** (Split Engineering
  2001; Kemeny et al. 1999). — Sanchidrián, Segarra & López 2006, *RMRE*
  39(4):359-382, §4.2 **[letto]**.
- L'utente, nella correzione manuale, **corregge i blocchi grossi spezzati in
  troppi pezzi e marca le zone di fini** («marking the fines' areas»). Queste
  due cose sono indicate come le cause principali per cui l'analisi d'immagine
  dà distribuzioni troppo uniformi (Ouchterlony 2003). — 2006, §4.2 **[letto]**.
- **Conversione area → massa, testuale**: *«The software calculates the total
  area of fines from the sum of the areas of the particles smaller than the fines
  cut-off and the product of the fines patches' area times the fines adjustment
  factor.»* Cioè: area fini = Σ aree delle particelle sotto FCO + (area delle
  zone marcate × fines factor). — 2006, §4.2 **[letto]**.
- Quella massa di fini viene poi **distribuita sotto l'FCO** con una curva
  scelta: Schuhmann o Rosin-Rammler, oppure «best fit» = quella che si adatta
  meglio alle particelle delineate. — 2006, §3.2 (cita Split Engineering 2001)
  **[letto]**; la stessa opzione «Best Fit» col risultato marcato «RosRam» o
  «Schuhmann» è descritta in un estratto del manuale 2008 **[seconda mano]**.
- Il fines factor **può essere < 100%** se i fini sono sovrastimati, **> 100%**
  se sono nascosti. — 2006, §3.1 **[letto]**.
- Nel manuale (v. 3.1, 2011) il fines factor è un **cursore** in Image |
  Properties, default **«Medium»**, modificabile in ogni momento con
  ricalcolo automatico; la ragione dichiarata: misurare la frazione di fini in
  un'immagine *«can be an intractable problem»*, quindi Split usa un valore di
  stima **definito dall'utente**. Un altro estratto lo descrive come la **quota
  dei pixel neri** (che rappresentano sia fini sia contorni) da contare come
  fini, regolabile per cumulo; esiste anche un «Border Fines Factor».
  **[seconda mano]** (frammenti di ricerca sul manuale; Scribd non leggibile).
- Origine del metodo: Kemeny, Girdner, Bobo & Norton 1999, *«Improvements for
  fragmentation measurement by digital imaging: accurate estimation of fines»*,
  Fragblast 6, Johannesburg, pp. 103-109. Latham et al. 2003 lo riassumono come
  **estrapolazione della curva di Schuhmann** e uso delle **aree «nere» non
  delineate** come mezzo per correggere i fini **[letto in Latham et al.;
  il testo di Kemeny 1999 non l'ho aperto]**.
- Opzione «autofines» (riconoscimento automatico delle zone di fini): in El Alto
  **spenta**, *«as large errors are committed using it»*; le zone di fini
  argillose vengono spesso scambiate per blocchi. — 2006, §3.1 e §4.2
  **[letto]**.

### Il 110% di Sanchidrián, Segarra & López 2006 — confermato, con la procedura

Cava di calcare El Alto (Spagna, cemento). Fonte: il PDF dell'articolo,
§3.2 **[letto]**
(https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download).

1. **Prima, la delineazione**: una prova su nastro (foto + campione di ~60 cm
   vagliato in laboratorio) con FF = 100% mostra che la modalità automatica dà
   una curva «well below» il vaglio (troppo grossa, troppo uniforme, meno fini);
   auto + correzione manuale è vicina. Conclusione: la correzione manuale è
   obbligatoria, **e in più** il fines factor va calibrato col vaglio.
2. **La calibrazione va fatta nella stessa «topologia» delle foto di
   produzione**: una calibrazione su nastro *«would be useless»* per le foto in
   tramoggia. Quindi: volata 10/03, taglio perpendicolare al fronte con una
   pala Cat 992 (da parete a ~30 m), vagliatura con vaglio mobile Powerscreen
   Turbo Chieftain 1400: frazioni 800–110, 110–48, 48–20, <20 mm; masse pesate
   su camion (205 / 103 / 47 / 126 t, totale **481 t**); passante cumulato
   57,4% a 110 mm, 36,0% a 48, 26,2% a 20. La frazione < 20 mm vagliata in
   laboratorio fino a 0,063 mm.
3. Il materiale vagliato viene **ricomposto, omogeneizzato, ricaricato e
   scaricato nella tramoggia del frantoio primario**, dove si scattano **4 foto**.
4. Le 4 foto: auto + manuale, «best fit» per la curva dei fini, correzione fatta
   da **due operatori** e mediata; densità costante (curve di Split in volume
   confrontate col vaglio in massa).
5. Siccome i punti di Split e del vaglio hanno ascisse diverse, si adatta una
   **Swebrec** ai punti del vaglio fino a 4 mm (R² = 0,998) e si confronta.
6. **Scarto quadratico medio relativo** fra Swebrec del vaglio e Split da 750 a
   4 mm (14 punti): **0,134 / 0,081 / 0,050 / 0,081** per fines factor
   **130 / 120 / 110 / 100%**. Scelto **110%**.
7. In produzione: 20 foto per volata, ~20 minuti di correzione a foto, FF = 110%
   e «best fit» per tutte.

Altri numeri dello stesso studio **[letto]**:
- risoluzione della camera **5,4 mm/pixel**, foto alta 576 px; risoluzione
  ottica del sistema dichiarata **50 mm**;
- FCO delle foto analizzate: da **52 a 108 mm**, media **82**, dev. std. 16;
- due operatori sulla stessa volata: curve quasi identiche sopra 88 mm (gli FCO
  di quelle foto erano 100 e 78 mm); errore relativo **4% a 63 mm**, **45% a
  4 mm**;
- correzione dettagliata (~2 h a foto) contro rapida: differenze ~3% su P63,
  **10% e 27%** su P4;
- sotto 14 mm la curva **non viene da Split**: si usa la coda dei fini misurata
  col vaglio sulla volata calibrata, normalizzata e **agganciata a 14 mm**
  (eq. 8: P(x) = P(14)·P₋₁₄(x)/100), assumendo (Moser et al. 2000, Moser 2003)
  che la forma della coda fine sia **una caratteristica della roccia**;
- i P14 ottenuti da Split risultano spesso *«unrealistic»*: troppo vicini alla
  quota di fini naturali del cappellaccio, o perfino minori — indice della
  scarsa affidabilità nella zona dei fini.

### Che succede se non si calibra — e perché un fattore unico non basta

- Con un FF fisso, **i fini sono sottostimati quando abbondano**: più evidente
  sopra il 25% di fini naturali. Il FF = 110% era stato tarato su una volata con
  **10,8%** di fini naturali. Gli autori introducono un **fattore variabile**
  ricalcolando le foto con FF a passi di 10% finché P14 combacia con una retta
  ideale: **FF = 83,0 + 2,77·NF** (NF in %, R² = 0,93). — 2006, §6 **[letto]**.
  (A NF = 10,8% la retta dà ~113%, coerente col 110 [dedotto].)
- Il fattore **non può** tener conto degli effetti imprevedibili della
  segregazione per gravità (citano Latham et al. 2003); con molti fini
  naturali i grossi possono essere coperti (fini **sovra**rappresentati) o i fini
  segregati sotto (fini **sotto**rappresentati), e le due cose accadono nella
  stessa volata. — 2006, §5.2 **[letto]**.
- Prova cieca Fragblast-6 (agosto 1999; Latham, Kemeny, Maerz, Noy, Schleifer,
  Tose 2003, *FRAGBLAST Int. J.* 7(2):105-132): l'operatore Split ha usato
  correzioni dei fini del **10%** per due foto e del **30%** per le altre,
  *«subjectively judged to be optimum settings»*; meno di 5 minuti a foto
  «correcting the most obvious errors and filling fines». Senza correzione
  Split e WipFrag scendevano a ~**5 mm**, con la correzione a **1 mm**; le curve
  non corrette di Split e WipFrag erano simili a quelle di FragScan (che non
  correggeva). — **[letto]** (https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc).
- Esempio di un uso in cui il fines factor è stato messo a **zero** dopo
  calibrazione col vaglio (mucchio di laboratorio, Split-Desktop su foto da
  drone): Bamford et al. 2016, arXiv:1607.04243 **[letto]**. Cioè il valore
  «giusto» dipende dal caso e può andare da 0 a >100% [dedotto].

---

## 2. Estrapolazione: adattare una curva sulla parte grossa e prolungarla

### WipFrag: tre correzioni (Maerz & Zhou 2000) — **[letto]**

1. **Correzione analitica interna**: la ricostruzione 3D dalle misure 2D
   (stereologia, probabilità geometrica) compensa la minor probabilità che un
   frammento fine cada nel piano di campionamento. Efficace solo su
   distribuzioni moderatamente graduate; **più efficace a n ≈ 2,5**.
2. **Zoom-merge**: più foto a scale diverse, fuse nell'analisi (Santamarina et
   al. 1996). Potenzialmente molto affidabile ma macchinoso.
3. **Calibrazione empirica Rosin-Rammler** (la più efficace secondo gli
   autori): si adatta una RR alla parte misurata e si correggono i due
   parametri: y = 1 − exp(−(x / (xc·xca))^(n·na)), con **xca** che lega l'xc
   vero a quello misurato e **na** che lega l'n vero all'n misurato.
   Ipotesi dichiarata: per un dato processo **la forma (pendenza) della
   distribuzione è circa costante**, quindi le variazioni nella parte fine si
   prevedono da quelle nella parte grossa (Simkus & Dance 1998).
   - Taratura col vaglio: si fotografa un campione nella stessa posizione e
     stato di mescolamento della misura di produzione, si analizzano più
     immagini, poi lo si vaglia e si ricavano xca e na.
   - Taratura su modelli: 7 distribuzioni di calcare frantumato con n = 0,5 /
     0,75 / 1,0 / 1,25 / 1,5 / 2,0 / 3,0, 4 kg ciascuna, massimo 25,4 mm, foto
     col blocco comune più grande ≈ 1/10 della larghezza. Esiti: xc accurato per
     n vero fra 1,0 e 3,0 anche senza calibrazione; **forte sovrastima di xc a
     n = 0,75** perché i fini numerosi non si risolvono; **na è funzione
     lineare dell'n vero**; a n ≈ 2,5 n e xc sono accurati senza calibrazione.
   - Serve quindi una stima dell'n vero: a occhio (tavole tipo, idea del
     Compaphoto di Cunningham 1996), con la formula di Cunningham 1987 dai
     parametri di volata, o automaticamente dalla relazione fra n misurato e n
     vero (polinomio di 3° grado, R² = 0,94). Per volate reali il vaglio dà n
     fra **0,75 e 1,75** (Ryan 1998). L'auto-calibrazione non corregge lo
     scatter dovuto al campionamento; *«it is not clear at this time whether
     auto calibration is a useful option»*.
   - Conclusione 2 degli autori: per **confronti** (nel tempo, fra due schemi
     di volata) si possono usare i risultati **non corretti**, ignorando i fini
     nascosti.
- Verifiche storiche in Maerz & Zhou 1998 **[letto]**: D50 entro 2–16% dal
  vaglio in prove USBM «when adjustments were made for missing fines»; prova
  Noranda (Liu & Tran 1996) con calibrazione standard: D50 entro 2% (n = 1,5).
- Nella prova cieca 1999, senza un modello di calibrazione affidabile, WipFrag
  dava **n troppo alti** con Sc molto vicini (foto P49, P59, P67) **[letto]**.
- Una tesi del 2015 (Tucker, Univ. of Utah) dice che sotto il cut-off le stime
  si fanno con opzioni di curva: Rosin-Rammler (Split e WipFrag),
  Gaudin-Schuhmann (Split) o **Swebrec (WipFrag)** **[letto nella tesi;
  seconda mano per WipFrag]**. Non ho trovato il manuale attuale di WipFrag:
  il nome esatto e il funzionamento attuale di un comando «fines adjustment»
  restano **non verificati**.
- Un articolo ISEE (2026, «Novel xP-fan calibration for better fine fragment
  detection in optical granulometry») afferma che le calibrazioni empiriche
  legate a funzioni come la Rosin-Rammler *«have shown limitations in the fine
  region»* **[seconda mano: solo il frammento di ricerca; onemine risponde 403]**.

### FragScan e PowerSieve (stato 1999) — **[letto]** in Latham et al.

- **FragScan**: nessuna correzione dei fini; *«It is basically not possible to
  measure with an image-based process something that cannot be seen»*. Opzioni
  allo studio: «intelligent extrapolation» o correzione empirica
  («correction-vector»); esempio dichiarato: non viste il **15%** delle particelle
  14–20 mm e il **45%** delle 10–14 mm; soglia di risoluzione 5 mm. Effetto
  senza correzione: curva spinta verso il grosso e più ripida (errore su n
  equivalente a **+1 / +1,5**). Si ipotizza un modello a due lognormali
  (Djordjevic 1999) per estrapolare.
- **PowerSieve**: nessuna correzione; dimensione minima considerata **10 mm**;
  nel confronto, le caselle sotto 10 mm sono state **lasciate vuote** e non
  interpolate.

### Rosin-Rammler contro Swebrec nei fini (Ouchterlony)

- Ouchterlony 2005, *«The Swebrec function: linking fragmentation by blasting
  and crushing»*, *Mining Technology* 114:29-44: per quasi tutti i dati di
  vaglio raccolti la Swebrec a 3 parametri si adatta meglio della RR; esempio
  citato: stima dei fini −4 mm nel cumulo **≈2% con la Swebrec, 0,4% con la RR,
  valore vero ≈2,5%**; adattando le due funzioni ai soli dati grossi (+90 mm) ed
  estrapolando ai fini la RR dà risultati *«entirely different»* (0,3–0,4% di
  fini). **[seconda mano]** — il PDF su DiVA risponde 503.
- La Swebrec ha un comportamento **lineare in log P contro log x nella zona dei
  fini** (frammento del 2005) **[seconda mano]**. Anche la RR per x ≪ xc tende
  a P ≈ (x/xc)^n, cioè una retta in log-log, ma con pendenza **n, la stessa che
  governa il corpo della curva**: adattata sui grossi, impone ai fini la
  pendenza dei grossi. La Swebrec ha un parametro (b) che separa le due cose
  **[dedotto dalla forma delle funzioni, non letto in Ouchterlony]**.
- Ouchterlony & Sanchidrián (rassegna 2019, *JRMGE* 11(5):1094-1109, e lavori
  collegati): il «ventaglio frammentazione-energia» contraddice due ipotesi del
  Kuz-Ram — che la RR riproduca bene i dati di vaglio e che **n sia costante**;
  da qui la scelta di prevedere direttamente i percentili x_P. Nel modello
  esteso si aggiunge una zona frantumata attorno al foro *«to raise the
  underpredicted amount of fine fragments»*. **[seconda mano]** (Springer non
  accessibile). ⚠️ Nota [dedotto]: l'ipotesi «n costante» è la stessa su cui
  poggia la calibrazione RR di WipFrag (§3.3 di Maerz & Zhou 2000).
- Sanchidrián et al. 2009 (sotto) trovano che **sotto l'FCO la Swebrec si adatta
  meglio ai fini della RR e della lognormale** **[seconda mano: abstract]**.
  Una ricerca cita anche che *«both have a deficiency in representing fittingly
  the fines sieving curves»* **[seconda mano, fonte non identificata con
  certezza]**.

### La strada moderna: adattare sopra un limite scelto, prolungare fino al 5–10%

Segarra, Sanchidrián et al. 2024 (fotogrammetria 3D da drone, 11 volate con
vaglio) **[letto]**:
- la Swebrec si adatta alla **parte affidabile** e si prolunga verso i fini
  **fino al 5–10% di passante**; il limite inferiore del fit (x_cut) è scelto
  come quello che minimizza l'errore e risulta **indipendente dalla risoluzione
  del modello**: in media **357 mm**, pari a un passante del **66–86%**;
- errori medi in passante col limite fisso di 357 mm: **5–36%**; con il limite
  ottimo per volata gli errori sono 3–8% in passante e 9–19% in dimensione;
  le curve combaciano con quelle in massa **fino a 8 mm**;
- i dati grezzi del modello, invece: errore relativo assoluto medio sui
  percentili **fino a ~30% scendendo al 60% di passante**, e **fino a 2,5 (cioè
  250%) a P = 10%**, dove la dimensione è in media 9,3 volte il GSD;
- gli autori avvertono che 357 mm e 66–86% **«might be case-dependent»**.

---

## 3. Confronti pubblicati foto contro vaglio nella zona dei fini

- **Sanchidrián, Segarra, Ouchterlony & López 2009**, *«On the accuracy of
  fragment size measurement by image analysis in combination with some
  distribution functions»*, *RMRE* 42:95-116, DOI 10.1007/s00603-007-0161-8.
  Nastri trasportatori + un cumulo, vaglio contro Split. Dall'abstract
  **[seconda mano: frammenti di ricerca; il testo è dietro paywall e la copia
  aperta di Luleå risponde 503]**:
  - l'errore **cresce dal grosso verso il fine**; l'errore massimo a una data
    dimensione dipende soprattutto dal suo rapporto con l'**FCO**;
  - sopra l'FCO, i calcoli calibrati danno un errore massimo atteso **≈30%**;
  - sotto l'FCO, solo il calcolo **in volume calibrato** resta vicino al 30%,
    e solo fino a circa **¼ dell'FCO**;
  - se la calibrazione è fatta con dati **sopra** l'FCO, sotto può sbagliare
    **oltre l'80% a metà dell'FCO**;
  - nella zona dei fini (**sotto 0,2 × FCO**) l'errore massimo è **vicino o
    oltre il 100%** per la maggior parte dei calcoli e delle funzioni;
  - sotto l'FCO la Swebrec si adatta meglio di RR e lognormale.
  Come lo riportano altri, **[letto nelle fonti che citano]**: Bamford et al.
  2016 (arXiv:1607.04243) scrivono «error of less than 30% in the coarse
  region … less than **85–100%** … for the fine region»; Bamford et al. 2021
  scrivono «30%–40%» per il grosso e «**80%–90%**» per i piccoli. ⚠️ Le tre
  versioni non coincidono: la cifra primaria che regge è quella dell'abstract
  («close to or greater than 100%» sotto 0,2·FCO; «in excess of 80%» a metà
  FCO); l'**85–100%** della domanda è una parafrasi di seconda mano, non
  verificata sul testo.
- **Sanchidrián et al. 2006**: due operatori, 4% a 63 mm e **45% a 4 mm**;
  correzione rapida vs dettagliata **10–27%** a 4 mm, con 4 mm *«far below the
  optical resolution of the system (50 mm)»* **[letto]**.
- **Latham et al. 2003** (prova cieca, 10 foto di cumuli di laboratorio vagliati):
  FragScan sottostima sistematicamente sotto 20 mm; PowerSieve sovrastima 10–30
  mm; le foto con molto materiale < 2 mm sono state trattate in modi diversi dai
  sistemi (fuse in un blocco, attribuite ai fini, cancellate come fondo del
  vassoio) e un'unica foto cambia molto il giudizio su Split **[letto]**.
- **Bamford et al. 2021** (rete neurale): errore medio su **x20 −144%** del
  modello e **−50,5%** dei principianti rispetto all'esperto; il principiante
  *«does not delineate fine particles whereas fines regions are delineated by
  the expert»* **[letto]**.
- Swebrec Rapport 2005:2 (*«The capacity of image analysis to measure…»*, su
  Split-Desktop): la quantità vera di fini **supera quella vista nell'immagine
  di una quantità fissa**; l'analisi tende a **spezzare i blocchi grossi e
  fondere quelli fini** **[seconda mano: frammento; DiVA 503]**.

### Che cosa raccomandano di riportare

- **Usare le misure non corrette per confronti relativi**: l'errore è
  sistematico, quindi l'errore relativo fra due misure è basso anche se quello
  assoluto è grande. — Maerz & Zhou 1998 e 2000 **[letto]**.
- **Non oltre la risoluzione senza dati in massa**: Sanchidrián et al. 2006
  costruiscono la curva sotto 14 mm **dal vaglio**, non da Split **[letto]**;
  Ouchterlony & Sanchidrián (2019) **innestano** l'analisi d'immagine (+10 cm)
  o la cernita in cava (+2,5 cm) sul vaglio di laboratorio — **[seconda mano,
  letto in Bamford 2021]**.
- **Dichiarare il limite**: Segarra et al. 2024 danno il limite inferiore del
  fit e la percentuale di passante a cui corrisponde, e prolungano solo fino al
  5–10% **[letto]**.
- Nessuna delle fonti aperte dà una **norma** su come presentare i fini non
  misurati: è prassi di ricerca, non uno standard **[dedotto dall'assenza nei
  testi aperti; non ho cercato in norme ISO/EN]**.
- Fornitori recenti (Orica FRAGTrack, Motion Metrics PortaMetrics): le pagine
  pubbliche **non dicono** come stimano i fini sotto la risoluzione. Per
  PortaMetrics un articolo MDPI 2023 riporta la particella minima rilevabile
  **0,03 m** e l'opzione manuale di «delimiting the fines region»
  **[letto, Figueiredo et al. 2023, Appl. Sci. 13:7090]**.

---

## 4. Che cosa dovrebbe mostrare uno strumento quando i fini non sono misurati

Le fonti non lo prescrivono in modo esplicito; quello che segue è ciò che se ne
ricava, con la marcatura di ognuna.

1. **L'FCO va dichiarato accanto alla curva**: è la grandezza che governa
   l'errore (Sanchidrián 2009, [seconda mano]) ed è calcolata per foto (52–108 mm
   in El Alto, [letto]). Una curva senza il suo FCO non dice dove smette la
   misura [dedotto].
2. **La parte sotto l'FCO è una stima, non una misura**: Split la chiama così
   («stops measuring and begins to estimate», [seconda mano]); FragScan:
   «not possible to measure … something that cannot be seen» [letto].
   Quindi va resa distinguibile (tratto, colore, etichetta) dalla parte
   misurata [dedotto].
3. **Il modello di estrapolazione va nominato** (RR, Schuhmann, Swebrec): danno
   fini molto diversi dagli stessi dati grossi — 0,4% contro 2% su un vero 2,5%
   ([seconda mano], Ouchterlony 2005).
4. **Il fines factor va dichiarato con la sua origine**: tarato col vaglio
   (e su quale volata, con quanti fini naturali) oppure default. Un default non
   tarato è la condizione in cui la modalità automatica dava la curva «well
   below» il vaglio [letto, 2006]; e un fattore tarato su una volata con pochi
   fini sottostima quelle con molti [letto, 2006].
5. **Percentili sotto l'FCO (x10, x20 se cadono lì) vanno marcati come non
   misurati**, o non mostrati: è lì che l'errore va dal 45% fra operatori
   ([letto]) a oltre il 100% ([seconda mano]). L'esempio di PowerSieve nel 1999
   — caselle **vuote** sotto i 10 mm invece di interpolate — è la forma onesta
   [letto il fatto; il giudizio è dedotto].
6. **Per confronti fra volate va detto che sono relativi**: Maerz lo ammette
   esplicitamente per i dati non corretti [letto]; e la condizione perché il
   confronto regga è che le foto abbiano scala e topologia simili (stesso punto
   di presa: nastro e tramoggia non sono intercambiabili, 2006 [letto]).
7. **La quota di area non risolta («% optical fines»)** è un numero misurabile
   per foto, usato come parametro da Bamford et al. 2021 [letto] e dal modello
   3D 2024 («percentage passing at the lower detection limit», [letto]). È
   l'unica grandezza sui fini che lo strumento conosce davvero; convertirla in
   massa richiede il fattore [dedotto].

---

## Fonti aperte (lette)

- Maerz N.H., Zhou W. 2000. *Calibration of optical digital fragmentation
  measuring systems.* FRAGBLAST Int. J. 4(2):126-138 —
  https://web.mst.edu/norbert/pdf/caljour.pdf
- Maerz N.H., Zhou W. 1998. *Optical digital fragmentation measuring systems –
  inherent sources of error.* FRAGBLAST Int. J. 2(4):415-431 —
  https://web.mst.edu/norbert/pdf/wiperr.pdf
- Latham J.P., Kemeny J., Maerz N., Noy M., Schleifer J., Tose S. 2003. *A
  blind comparison between results of four image analysis systems using a
  photo-library of piles of sieved fragments.* FRAGBLAST Int. J. 7(2):105-132 —
  https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc
- Sanchidrián J.A., Segarra P., López L.M. 2006. *A practical procedure for the
  measurement of fragmentation by blasting by image analysis.* RMRE
  39(4):359-382 —
  https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download
- Segarra P., Sanchidrián J.A. et al. 2024. *A method for reconstruction of size
  distributions from 3D drone image analysis: a case study.* RMRE 57:4033-4050
  — https://link.springer.com/article/10.1007/s00603-024-03765-1
- Bamford T., Esmaeili K., Schoellig A.P. 2021. *A deep learning approach for
  rock fragmentation analysis.* IJRMMS 145:104839 —
  https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijrmms21.pdf
- Bamford T., Esmaeili K., Schoellig A.P. 2016. *A real-time analysis of rock
  fragmentation using UAV technology.* arXiv:1607.04243
- Tucker S.A. 2015. Tesi di dottorato, University of Utah (Split Desktop:
  colonne «Fines Cutoff» e «Fines Factor» nei risultati).
- Figueiredo J. et al. 2023. Appl. Sci. 13(12):7090 (PortaMetrics).

## Fonti non aperte (solo seconda mano)

- Sanchidrián J.A., Segarra P., Ouchterlony F., López L.M. 2009. RMRE
  42:95-116 (paywall; copia DiVA 503).
- Ouchterlony F. 2005. *The Swebrec function…* Mining Technology 114:29-44
  (DiVA 503).
- Ouchterlony F., Sanchidrián J.A. 2019. JRMGE 11(5):1094-1109.
- Kemeny J., Girdner K., Bobo T., Norton B. 1999. Fragblast 6, pp. 103-109.
- Split Engineering 2001/2008/2011, manuale Split-Desktop (Scribd/icdst non
  leggibili).
- Swebrec Rapport 2005:2 (DiVA 503).
