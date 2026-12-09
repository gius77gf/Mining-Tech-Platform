# Dalla foto alla curva granulometrica: come si pesa la curva, come si stima il volume, come si ricavano x20/x50/x80 e n

Legenda dei marcatori:
- **[letto]**: ho letto io il testo primario (PDF estratto con `pdftotext`, o pagina web).
- **[seconda mano]**: viene da un risultato di ricerca o da un riassunto di terzi, non dal testo primario.
- **[dedotto]**: è un mio ragionamento o un mio calcolo, non una citazione.

Fonti primarie lette per intero o quasi: Maerz, Palangio & Franklin 1996 (WipFrag, FRAGBL4); Maerz & Zhou 1999 (calibrazione, calpap); Maerz 1996 (campionamento, FRAGBL2); Outal, Schleifer & Pirard, Fragblast 9 (2009); Outal, Jeulin & Schleifer 2008 (Image Anal Stereol 27:97-105); il confronto alla cieca dei quattro sistemi (Fragblast-6, documento ospitato sul sito di Maerz); BoBo, «What's new with Split-Desktop»; la guida utente di Strayos (un sistema commerciale moderno, usato come esempio di prassi attuale).
Non raggiunti: gli articoli Springer (Sanchidrián, Segarra, Ouchterlony 2009/2022/2024 → rinvio al login), il manuale di Split-Desktop e quello di WipFrag 3 (solo su Scribd), Girdner/Kemeny 1996 e Kemeny 1999 (non trovati in rete aperta), la tesi di Thurley (non raggiunta), il testo di ISO 9276.

---

## 1. La curva cumulativa si costruisce per numero, per area o per volume/massa? Con quale formula si passa dal contorno 2D al volume?

### Takeaway
Tutti i sistemi classici pubblicano una curva **in percentuale di peso (volume × densità)**, perché il riferimento è la vagliatura; ma il passaggio 2D→3D è fatto in modi diversi e quasi sempre con una legge **∝ A^1,5 (cioè ∝ d³)**, esplicita (sfera/disco equivalente, ellisse) oppure empirica (Outal 2008: V ≈ 0,393·A^1,5). Una curva per **area** proiettata (2D) è un'altra cosa e dà curve più «ripide» (n più alto) di quella vagliata.

### Cited Findings

**WipFrag (Maerz)**
- [letto] WipFrag misura sulla rete dei contorni «block profile areas and shape factors», salva la lista delle aree, poi divide la distribuzione 2D misurata «into **40 size classes or "bins"**»; su ogni classe fa la conversione 2D→3D «using principles of geometric probability (Maerz, 1996)». La distribuzione viene convertita prima in una **frequenza 3D**, poi «to a **weight percent basis**», e infine in «cumulative weight percent distribution». La densità della roccia è un parametro scelto dall'utente «for the purpose of the calculation of weight». — [Maerz, Palangio & Franklin 1996, WipFrag image based granulometry system (FRAGBL4)](https://web.mst.edu/norbert/pdf/FRAGBL4.pdf)
- [letto] Il metodo di «unfolding» usa stereologia e probabilità geometrica; una parte del procedimento «compensates for missing fines by considering the smaller probability of a finer fragment being detected in a sampling plane». Questa correzione analitica funziona solo per distribuzioni moderatamente ben gradate, ed è «most effective at a Rosin-Rammler n-value of about 2.5». — [Maerz & Zhou 1999, Calibration of optical digital fragmentation measuring systems (Fragblast 6)](https://web.mst.edu/norbert/pdf/calpap.pdf)
- [letto] La formula esatta dell'unfolding di WipFrag non è nei due articoli letti: rinviano a Maerz 1996, «Reconstructing 3-D block size distributions from 2-D measurements on sections» (FRAGBL1.pdf, non letto). Outal et al. 2008 scrivono che Maerz «is not explicit concerning, neither the adopted size concept, nor the method followed for the computation of volumes». — [Outal, Schleifer & Pirard, Fragblast 9](https://orbi.uliege.be/bitstream/2268/99838/1/PUB_09_04%20Fragblast9%20Calibration%203D2D%20method.pdf)

**L'approccio «di forma» più comune (ellisse / disco equivalente)**
- [letto] Outal, Schleifer & Pirard descrivono l'approccio usuale: a ogni area proiettata si assegna una «Screen size» calcolata dai due assi Ama e Ami della «Best fitting ellipse» (nel PDF estratto la formula è mutilata in «S_S = Ama × Ami»; per coerenza con la frase successiva — per un disco S_S = d — la forma è la media geometrica √(Ama·Ami) **[dedotto]**). «The volume of the fragment is then considered as being its Ss multiplied by its projected area». Notano che l'ellisse non serve: per il disco di diametro d con la stessa area, «S_S = d and V_f = (π/4)·d³». — [Outal, Schleifer & Pirard, Fragblast 9](https://orbi.uliege.be/bitstream/2268/99838/1/PUB_09_04%20Fragblast9%20Calibration%203D2D%20method.pdf)
- [dedotto] Quindi V = S·A con S = √(4A/π) dà V = (2/√π)·A^1,5 ≈ 1,128·A^1,5: è la legge «V ∝ A^1,5» con lo spessore (terza dimensione) posto uguale al diametro equivalente.
- [letto] Outal, Jeulin & Schleifer 2008 riassumono la prassi: i metodi correnti calcolano la curva volumetrica «by using first of all a volumic model based on a shape assumption for the fragments (spheres, cubes, ellipsoids, etc.)», e poi la tarano sulla vagliatura con «corrective coefficients (Chavez, 1996; Maerz, 1996; Kemeny et al., 1999)». — [Outal, Jeulin & Schleifer 2008, Image Anal Stereol 27:97-105](https://www.ias-iss.org/ojs/IAS/article/download/835/738)

**Split (Kemeny, Girdner)**
- [seconda mano] Un risultato di ricerca riporta da un articolo di Rock Mech Rock Eng che in Split «the size distribution is calculated from the volume of the **ellipsoid fitted to each non-overlapped particle**», con le particelle sovrapposte trattate a parte. Non ho potuto leggere il testo primario (Girdner et al. 1996; Kemeny 1994; Kemeny et al. 1999), quindi **non so quale terza dimensione assuma l'ellissoide** (l'ipotesi «terzo asse = asse minore», spesso citata, non l'ho trovata scritta in nessuna fonte letta). — risultato di ricerca su [Springer s00603-024-03765-1](https://link.springer.com/article/10.1007/s00603-024-03765-1)
- [letto] Il documento di Split letto (BoBo, Split Engineering) non descrive la formula di volume; dice solo che il programma ha cinque passi (scala, delineazione automatica, …, risultati) e una classificazione automatica delle zone di fini per tessitura (La Rosa et al. 2001), che «reconsiders the largest delineated particles in the image … and classifies them as fines or particles». — [BoBo, What's new with Split-Desktop](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/whats_new_with_split-desktop.pdf)
- [letto] Nel confronto alla cieca, Split corregge i fini considerando le zone «nere» non delineate (Kemeny et al. 1999) ed estrapolando la curva di **Schuhmann**; WipFrag invece usa una correzione che «assumes a Rosin-Rammler form». I fattori di correzione dei fini di Split nel test erano «10% for P01 and P10, and 30% for the remaining photos», scelti a giudizio. — [Confronto alla cieca FragScan/PowerSieve/Split/WipFrag (Fragblast-6)](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)

**FragScan e PowerSieve**
- [letto] FragScan non corregge i fini («basically not possible to measure with an image-based process something that cannot be seen»); propone un «correction-vector», «a value for each size-class to be multiplied by the **raw number of fragments**», ancora in studio — cioè lavora partendo da **conteggi per classe**. PowerSieve, secondo il suo inventore, «was not designed to deliver a 3D distribution from the 2D surface distribution». I risultati dei quattro sistemi sono stati presentati come «weight fraction in each size interval». — [Confronto alla cieca (Fragblast-6)](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)

**Metodo empirico senza ipotesi di forma (Outal, Jeulin, Schleifer 2008)**
- [letto] Si vagliano ~19 kg di gneiss in 15 classi (3,15-63 mm), si fotografa ogni classe in strato singolo senza sovrapposizioni, e per ogni classe si ricavano l'area media Ā₂D = area totale / numero di frammenti e il volume medio V̄ = volume trattenuto / numero. Lo «spessore» è e = V̄/Ā₂D. Con i minimi quadrati ottengono due leggi: **taglia** r₃D = 0,63·Ā^0,5237 ≈ 0,7556·Ā^0,5; **spessore** e = 0,282·Ā^0,5326 ≈ 0,393·Ā^0,5; quindi V̄ = η(Ā)·Ā ≈ **0,393·Ā^1,5**. — [Outal, Jeulin & Schleifer 2008](https://www.ias-iss.org/ojs/IAS/article/download/835/738)
- [dedotto] Confronto con il disco equivalente: d_eq = √(4A/π) ≈ 1,128·√A, quindi la «taglia di vaglio» empirica (0,7556·√A) è circa **0,67·d_eq**, e il volume empirico (0,393·A^1,5) è circa **0,35 volte** quello del disco-cilindro (1,128·A^1,5). L'esponente 1,5 regge; il coefficiente no — ed è il coefficiente che sposta le taglie assolute, mentre per una curva **in percentuale** un coefficiente costante si cancella.
- [letto] La legge vale per quel tipo di roccia: gli autori dicono che, se si dimostra valida su altre rocce, le due leggi si potranno stimare su un campione ridotto. — [Outal, Jeulin & Schleifer 2008](https://www.ias-iss.org/ojs/IAS/article/download/835/738)

**Curva per area 2D contro curva per volume 3D**
- [letto] Outal, Schleifer & Pirard: la vagliatura dà P3D (taglie pesate per volume); l'analisi d'immagine dà P2D, «2D-sizes, r2D, weighted by the **projected areas**», con taglia 2D = diametro del **massimo disco inscritto** (ottenuto con aperture morfologiche per ricostruzione di dimensione crescente: la taglia di un'area è la dimensione dell'apertura che la elimina, il peso è il numero dei suoi pixel). Cercano una funzione di passaggio Q con P3D(r) = P2D(Q(r)); se entrambe sono Rosin-Rammler, Q è una potenza Q(r) = k·r^α (anamorfosi). — [Outal, Schleifer & Pirard, Fragblast 9](https://orbi.uliege.be/bitstream/2268/99838/1/PUB_09_04%20Fragblast9%20Calibration%203D2D%20method.pdf)
- [letto] Esito: la taglia caratteristica Xc si recupera bene **già in 2D** (es. P01 64,9 vagliato contro 65 da immagine; P29 66,8 contro 62,1 mm), ma **n2D è più alto di n3D per quasi tutte le distribuzioni** (es. P67: 0,49 vagliato contro 0,92 da immagine; P32: 1,32 contro 2,15): le curve da immagine sono «steeper» del riferimento. I parametri k, α tarati su un campione **non sono stabili** per ricostruire le altre distribuzioni. — stessa fonte.
- [seconda mano] La documentazione HORIBA (strumenti di laboratorio) dice che i risultati primari dell'analisi d'immagine sono **per numero** e che convertirli in volume è «an accepted and valid conversion»; il contrario (volume → numero) vale solo per distribuzioni simmetriche. Cita ISO 9276-2 per medie e momenti. — [HORIBA, Understanding and interpreting particle size distribution calculations](https://www.horiba.com/gbr/scientific/products/particle-characterization/particle-education/understanding-and-interpreting-particle-size-distribution-calculations/)

**Un sistema commerciale attuale (Strayos, da drone)**
- [letto] Taglia di ogni roccia = «the shorter edge of the smallest rectangle that bounds the entire rock area»; la curva 2D è **per area** («share of total detected area»); la curva 3D è per volume, con volume = area della roccia × altezza del cumulo nel suo baricentro. D10/D50/D80 sono letti sulla **distribuzione misurata**, non sul modello adattato. — [Strayos, Fragmentation Analysis – User Guide](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)

### Inferences
- [dedotto] Per numero, per area e per volume sono tre curve diverse sugli stessi frammenti: pesare per A sposta il peso verso i grandi con esponente 1 sull'area, pesare per A^1,5 con esponente 1,5. Siccome la vagliatura è per massa, la sola curva confrontabile con un rapporto di vagliatura è quella pesata per un volume stimato ∝ A^1,5 (o d³).
- [dedotto] In una curva in **percentuale**, qualunque coefficiente costante davanti ad A^1,5 (1,128 del disco, 0,393 di Outal, π/6 della sfera) si cancella: conta solo l'esponente e il modo in cui si assegna la taglia. Il coefficiente conta solo se si vuole una massa assoluta (tonnellate).
- [dedotto] Una curva per area 2D senza conversione avrà n più alto del vero (Outal: sistematicamente): va dichiarata per quello che è.

### Gaps
- La formula esatta del volume in Split (quale terzo asse dell'ellissoide) e in WipFrag (unfolding di Maerz 1996, FRAGBL1.pdf) non l'ho letta nel testo primario.
- Thurley (dati 3D, Luleå/Monash): non raggiunto.
- ISO 9276-1/-2 (notazione Q0/Q2/Q3 e conversione per potenze della taglia): non letto; quello che so viene da memoria generica e da HORIBA, quindi non lo riporto come fatto.

---

## 2. Come si leggono x20, x50, x80: interpolazione sulla curva, classi, quale serie di classi?

### Takeaway
I sistemi lavorano **per classi** (WipFrag: 40 classi; nel confronto alla cieca, le stesse classi dei vagli di laboratorio 1-125 mm, con interpolazione lineare quando un sistema aveva classi diverse); i percentili si leggono o sulla curva misurata (Strayos: «not from the fitted models») o sui parametri del modello adattato. Nessuna fonte letta specifica il tipo di interpolazione né una progressione √2 obbligatoria.

### Cited Findings
- [letto] WipFrag divide la distribuzione 2D in **40 classi** prima della conversione 3D; il risultato è istogramma + curva cumulativa per peso. Non è detto come le classi siano spaziate. — [Maerz, Palangio & Franklin 1996 (FRAGBL4)](https://web.mst.edu/norbert/pdf/FRAGBL4.pdf)
- [letto] Nel confronto alla cieca le classi dei vagli erano 12 frazioni da 1 a 125 mm, fra cui «10-14, 14-20, 20-31.5 mm» (serie normalizzata dei vagli); FragScan, Split e WipFrag hanno potuto rifare l'istogramma sulle stesse classi; PowerSieve no, e i suoi valori sono stati «converted by **linear interpolation** from the 10-20, 20-30, 30-40 mm etc. bins». — [Confronto alla cieca (Fragblast-6)](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- [dedotto] 10 → 14 → 20 → 31,5 è la serie dei vagli normalizzati (rapporto ≈ √2 fra 10, 14, 20; poi un salto); non è una regola dei sistemi d'immagine, è la serie che aveva il laboratorio.
- [letto] Strayos: D10, D50, D80 sono «sieve sizes at which 10%, 50%, and 80% of the area passes», presi dalla distribuzione misurata; si può chiedere un DXX qualunque; il metodo di interpolazione non è dichiarato. Le classi di uscita sono configurabili (min, max, passo lineare, es. 5-4330 mm a passo 200). — [Strayos, Fragmentation Analysis – User Guide](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- [letto] Nel documento Split, un caso di studio riporta i risultati in colonne **P20, P50, P80 e Top size** (mm) per esplosivo. — [BoBo, What's new with Split-Desktop](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/whats_new_with_split-desktop.pdf)
- [letto] Outal 2008 lavora per «classi individuali» di vaglio: a ogni classe si assegna come taglia il vaglio più piccolo dei due che la delimitano, e come peso il volume totale della classe. — [Outal, Jeulin & Schleifer 2008](https://www.ias-iss.org/ojs/IAS/article/download/835/738)
- [seconda mano] HORIBA (laser): la taglia rappresentativa di un canale è la **media geometrica** dei suoi estremi, √(inferiore·superiore). — [HORIBA](https://www.horiba.com/gbr/scientific/products/particle-characterization/particle-education/understanding-and-interpreting-particle-size-distribution-calculations/)

### Inferences
- [dedotto] Su una curva cumulativa per classi, la lettura naturale di x_p è l'interpolazione fra i due estremi di classe che racchiudono p; poiché le curve granulometriche sono quasi rette in scala logaritmica delle taglie, interpolare **in log(x)** è più coerente che in x lineare (con classi a progressione geometrica le due scelte divergono di più nelle classi larghe). Nessuna fonte letta lo prescrive.
- [dedotto] Con pochi frammenti, un percentile letto sulla curva **misurata** salta di classe in classe; quello letto sul **modello adattato** è liscio ma eredita la scelta del modello. Le due letture vanno distinte e dichiarate (Strayos dichiara la prima).

### Gaps
- Nessuna fonte letta descrive in dettaglio l'interpolazione (lineare, log-lineare) usata da WipFrag o Split per i percentili, né la spaziatura delle 40 classi di WipFrag.
- La progressione √2 come serie standard per l'analisi d'immagine non l'ho trovata scritta in nessuna fonte di sistema.

---

## 3. Come si ottiene l'indice di uniformità n? Fit Rosin-Rammler linearizzato? Su quali punti? Swebrec?

### Takeaway
La forma classica è la **regressione ai minimi quadrati sulla Rosin-Rammler linearizzata** (ln(−ln(1−P)) contro ln x), su tutti i punti fra il taglio inferiore del sistema (fines cut-off) e il primo 100 %; in alternativa, n da due percentili (n = 0,842 / ln(x80/x50)). WipFrag poi **corregge** xc e n con fattori di calibrazione. Swebrec si adatta su x50, xmax, b; nei lavori recenti lo si adatta sulla parte affidabile della curva e lo si estende verso i fini.

### Cited Findings
- [letto] Rosin-Rammler come la scrive Maerz: y = 1 − exp(−(x/xc)^n), con xc = taglia al **63,2 %** passante e n che descrive la dispersione. — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- [letto] Nel confronto alla cieca i coefficienti «were obtained by **linearised least squares regression** of cumulative % passing values that include data points from the **lowest size range accommodated by the system settings up to the first 100% passing size**». Taglio inferiore: 10 mm per FragScan e PowerSieve; per Split e WipFrag circa 5 mm prima della correzione dei fini e fino a 1 mm dopo. — [Confronto alla cieca (Fragblast-6)](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- [letto] Nello stesso lavoro: relazione con la Gates-Gaudin-Schuhmann a parità di s50, m = 0,645·n (Tsirel 1997); e la taratura di un metodo a linee di scansione (Lu & Latham): sc = 1,119·sc(p), n = 1,096·n(p) − 0,175. — stessa fonte.
- [letto] Calibrazione WipFrag: si adatta la Rosin-Rammler ai dati misurati e la si corregge con y = 1 − exp(−(x/(xc·xc_adjust))^(n·n_adjust)); xc_adjust e n_adjust si ricavano vagliando un campione fotografato, o da modelli in scala (sette campioni di calcare da 4 kg, n = 0,5…3,0, blocco più grande ≈ 1/10 della larghezza dell'immagine), o dai valori predefiniti. Risultati: tendenza centrale buona per n vero fra 1,0 e 3,0 anche senza calibrazione; forte sovrastima di xc per n vero 0,75; **n_adjust è funzione lineare dell'n vero**; a n ≈ 2,5 n e xc sono già giusti. Per volate a scala reale la vagliatura dà n fra 0,75 e 1,75. L'errore sull'n misurato è «systematic and predictable», quindi si può usare l'n misurato per stimare l'n vero e scegliere da sé i fattori («automatic calibration»); i risultati sono più accurati per xc che per n. — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- [letto] Senza correzione, l'immagine sovrastima la taglia e **sottostima la dispersione** (n troppo alto), tanto più quanto la distribuzione è larga: «biased toward the coarser sizes» per distribuzioni ben gradate; il problema compare quando le taglie coprono più di un ordine di grandezza. Fusione e disintegrazione dei contorni si compensano sulla mediana ma pesano di più su deviazione standard e pendenza. — [Maerz, Palangio & Franklin 1996](https://web.mst.edu/norbert/pdf/FRAGBL4.pdf)
- [letto] Esito del confronto alla cieca (tabella 2, letta su testo parzialmente corrotto): R² sull'n 0,956 FragScan, 0,775 PowerSieve, 0,939 Split, 0,959 WipFrag; FragScan sovrastima n «by an amount equivalent to … between 1 and 1.5». — [Confronto alla cieca](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- [letto] Outal et al.: dopo l'anamorfosi, i parametri si ricavano adattando i punti di P3D* «plotted in a **log-log** network, to a straight line»; n2D > n3D quasi sempre (vedi §1). — [Outal, Schleifer & Pirard, Fragblast 9](https://orbi.uliege.be/bitstream/2268/99838/1/PUB_09_04%20Fragblast9%20Calibration%203D2D%20method.pdf)
- [letto] Strayos stima n con **due percentili**: n = 0,842 / (ln d80 − ln d50) (cita Chung & Katsabanis); Swebrec P(x) = 1/(1 + [ln(dmax/x)/ln(dmax/d50)]^b), con b «computed automatically by equating slopes at d50 (Ouchterlony)»; il modo di fissare dmax non è dichiarato. — [Strayos, User Guide](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)
- [dedotto, verificato col calcolo] 0,842 non è empirico: per la Rosin-Rammler ln(−ln 0,2) − ln(−ln 0,5) = 0,8424, quindi n = 0,842/ln(x80/x50) è **esatto** se la curva passa per quei due punti. Analogamente n = 1,976/ln(x80/x20) usando x20 e x80.
- [dedotto, verificato col calcolo] «Uguagliare le pendenze in x50»: pendenza in ln x della Rosin-Rammler al 50 % = n·ln2/2; della Swebrec = b/(4·ln(xmax/x50)). Uguagliandole: **b = 2·ln2·n·ln(xmax/x50) ≈ 1,386·n·ln(xmax/x50)**.
- [seconda mano] Sanchidrián, Segarra, Ouchterlony et al. 2009, «On the accuracy of fragment size measurement by image analysis in combination with some distribution functions»: l'errore massimo a una data taglia dipende soprattutto dal suo valore **relativo al fines cut-off (FCO)** dell'analisi d'immagine. — riassunto da risultato di ricerca (testo Springer non raggiungibile).
- [seconda mano] Un lavoro del 2022 (DOI 10.1007/s00603-022-02856-1) riporta che la Swebrec rappresenta bene la frammentazione misurata fra il 100 % e il 5 % di passante in massa con errore < 12 %. — [risultato di ricerca](https://link.springer.com/10.1007/s00603-022-02856-1)
- [seconda mano] Un lavoro del 2024 (DOI 10.1007/s00603-024-03765-1, modelli fotogrammetrici 3D del cumulo/ortofoto) adatta la Swebrec alla **parte affidabile** della distribuzione e la estende fino al 5-10 % di passante; errore relativo sui percentili 15,5 ± 3,4 %; considera le ortofoto un progresso sulle immagini 2D perché riducono errori di scala e prospettiva. — [risultato di ricerca](https://link.springer.com/article/10.1007/s00603-024-03765-1)
- [seconda mano] Avvertenza: un capitolo Taylor & Francis (Spathis) osserva che Ouchterlony 2005 e Ouchterlony & Moser 2006 confondono media e mediana; prima di confrontare fit va controllata la definizione di x50. — [Spathis, Size distributions… (risultato di ricerca)](https://www.taylorfrancis.com/chapters/edit/10.1201/b13761-15/size-distributions-three-parameter-rock-fragmentation-distribution-spathis)

### Inferences
- [dedotto] Le due vie per n non sono equivalenti: la regressione su tutti i punti fra FCO e 100 % è sensibile ai punti estremi (la coda fine sottostimata alza n); quella da due percentili (x50, x80) usa solo la parte grossa, che è quella che l'immagine vede meglio. La seconda è coerente con l'indicazione di Sanchidrián (errore governato dalla distanza dal FCO), ma nessuna fonte letta confronta le due vie sugli stessi dati.
- [dedotto] Nella regressione linearizzata, P = 100 % va escluso (ln(−ln 0) = ∞): è per questo che il confronto alla cieca si ferma «al primo 100 %».

### Gaps
- Il testo primario di Ouchterlony 2005 (Swebrec) e i fit di Sanchidrián (funzione obiettivo, peso dei punti, intervallo di P) non li ho letti: sono dietro Springer/Taylor & Francis.
- Non ho trovato se WipFrag o Split pesino i punti nella regressione o usino minimi quadrati non lineari.

---

## 4. Quanti frammenti servono per una stima stabile? Quante immagini per cumulo?

### Takeaway
La regola pratica pubblicata più chiara è quella di Maerz: **almeno 400 frammenti visibili per immagine, meglio 500-1500**, col blocco più grande non oltre il **20 %** dell'immagine; una sola scala copre solo **1-1,5 ordini di grandezza** di taglie, e più immagini alla stessa scala unite migliorano l'accuratezza. Split dichiara che la delineazione automatica richiede **circa 50 particelle** per immagine (soglia di funzionamento, non di stabilità statistica).

### Cited Findings
- [letto] «A general rule of thumb is to sample **at least 400 visible fragments**, and preferably **between 500 and 1500 fragments per image**. The largest block in the image should occupy no more than **20%** of the image.» Troppi frammenti per immagine fanno perdere i piccoli per risoluzione. — [Maerz 1996, Image sampling techniques and requirements… (FRAGBL2)](https://web.mst.edu/norbert/pdf/FRAGBL2.pdf)
- [letto] Unire più immagini alla stessa scala «results in much greater accuracy» perché aumenta il numero di blocchi campionati senza allargare la finestra; la finestra di una singola scala dà «a measurable fragment size range between **1 and 1.5 orders of magnitude**»; per allargarla servono immagini a scale diverse (zoom-merge), con un numero di immagini per scala che rifletta le differenze di scala. — stessa fonte.
- [letto] Altrove Maerz & Zhou dicono che l'analisi di singole immagini è limitata a «less than **two orders of magnitude** of fragment linear size». — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf) — [dedotto] le due cifre (1-1,5 e <2 ordini) non si contraddicono: sono un intervallo pratico e un limite superiore.
- [letto] L'errore di campionamento (puntare la macchina dove dominano grossi o fini) è indicato come potenzialmente **il più grave** di tutti. — [Maerz, Palangio & Franklin 1996](https://web.mst.edu/norbert/pdf/FRAGBL4.pdf)
- [letto] Split: «The software needs roughly **fifty particles** in the image to properly delineate automatically»; con pochissime particelle conviene la delineazione manuale. — [BoBo, What's new with Split-Desktop](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/whats_new_with_split-desktop.pdf)
- [letto] Nel confronto alla cieca: un'immagine per cumulo (640×480 px), l'inventore di PowerSieve attribuisce un risultato sbagliato (P59) a un campione insufficiente; quello di WipFrag dice che un'analisi 3D richiede più immagini e che rimescolare e rifotografare sarebbe stato utile. — [Confronto alla cieca](https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc)
- [letto] La calibrazione per vagliatura si fa con «multiple images of the assemblage … analyzed and merged». — [Maerz & Zhou 1999](https://web.mst.edu/norbert/pdf/calpap.pdf)
- [letto] Strayos non dichiara un minimo di frammenti. — [Strayos, User Guide](https://help.strayos.com/portal/en/kb/articles/fragmentation-analysis-user-guide)

### Inferences
- [dedotto] La soglia di 400 è per **immagine** e riguarda il numero; in una curva pesata per volume, i pochi blocchi grossi pesano molto più degli altri, quindi la parte alta (x80, top size) resta instabile anche con centinaia di frammenti: la stabilità della coda grossa dipende dal numero di **blocchi grossi**, non dal totale.
- [dedotto] Il criterio «blocco più grande ≤ 20 % dell'immagine» e «1-1,5 ordini di grandezza» insieme dicono che una singola foto non può dare insieme x20 e x80 di una volata larga (n basso): quando x80/x20 supera ~10-30, servono scale diverse o una dichiarazione che la coda fine è estrapolata.

### Gaps
- Nessuna fonte letta dà un numero minimo di immagini per cumulo (oltre a «più immagini unite») né un intervallo di confidenza su x50 in funzione del numero di frammenti.
- Il documento Palangio 1996 con le specifiche di campionamento di WipFrag, citato da Maerz, non l'ho raggiunto.
