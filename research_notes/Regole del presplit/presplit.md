# Regole pubblicate per il presplit (pretaglio) di una parete finale in cava e miniera a cielo aperto

Scopo: verificare una regola che giudica «buona» una fila di presplit con interasse fra 8 e 14
diametri di foro e carica lineare fra 0,25 e 0,9 kg/m, **qualunque sia il diametro**.
Solo la metà sul mondo: nessun codice è stato aperto.

Legenda marcature:
- **[letto]** = ho aperto la pagina o il PDF ed estratto il testo.
- **[seconda mano]** = snippet di motore di ricerca o citazione in una fonte secondaria. Testo primario non aperto.
- **[dedotto]** = conversione o calcolo mio.

Fonti che hanno rifiutato l'accesso in questa sessione (rifiuti dei **siti**, non del contenitore):
- rockproducts.com (403);
- epdf.pub "Rock Blasting & Overbreak Control" (403);
- thefreelibrary (403);
- core.ac.uk (403);
- pdfcoffee (403);
- jpme.journals.ekb.eg (503);
- rock.epubxp.com (503, due volte);
- stacks.cdc.gov/226864 (404);
- OSMRE Module 3 (PDF oltre 10 MB);
- spec PennDOT su paconstructors.org (corpo vuoto).

Quindi **il testo primario di Konya & Walter (FHWA-HI-92-001) NON è stato aperto**: le formule di Konya qui sotto vengono da Austin Powder [letto] e da fonti secondarie.

---

## 1. Konya & Walter (FHWA): carica e interasse in funzione del diametro

### Takeaway
La regola «tradizionale» associata a Konya dice:
- carica lineare `dec = D²/28`, in **lb/ft**, con D in **pollici**;
- interasse `S = 10·D`, con S e D nella stessa unità, cioè **10 diametri**.

La carica quindi **cresce col quadrato del diametro**. In SI diventa q ≈ 8,24·10⁻⁵·d² kg/m con d in mm, cioè circa **82·d²** con d in metri. Da 0,48 kg/m a 76 mm si arriva a 2,24 kg/m a 165 mm.

Per il presplit di precisione, Konya figlio sostituisce la regola fissa con una costante di roccia legata al modulo di Young.

### Cited Findings
- Austin Powder, Blaster's Guide on-line, sezione «Presplit Design» [letto]:
  - «**W1 = D2 / 28**», con W1 = carica lineare in **lb/ft** e D = diametro del foro in **in**;
  - accanto, «**S = D2 / 2.8**», con S in **ft** e D in **in**.
  - ⚠️ Il «2» è quasi certamente un esponente perso nell'estrazione del testo (D²).
  - [dedotto] Le due formule insieme danno S = 10·W1, cioè W1/S = **0,1 lb/ft² di parete** (≈ 0,49 kg/m²): l'interasse è scelto per tenere costante la carica per metro quadro di parete.
  - [dedotto] Così scritto, l'interasse **non** è 10 D: vale S/D = 4,29·D(in). Fa **12,8 D a 76 mm** e **27,8 D a 165 mm**.
  - ⚠️ Ho letto questa formula attraverso un estrattore, e la sua forma è insolita: va riletta sulla pagina.
  - — [Austin Powder Blaster's Guide](https://austinpowder.com/unitedstates/blasters-guide/)
- Austin Powder dà anche formule per il presplit **con camera d'aria** (air-deck) [letto]:
  - «T = (1.0 → 1.2) x D», lunghezza di borraggio in ft con D in in;
  - «S = (1.5 → 2.0) x D», interasse in ft con D in in, cioè **18–24 diametri**;
  - «W = (0.08 → 0.12) x S x Lh», carica in lb, con S e lunghezza del foro Lh in ft.
  - [dedotto] Questa forma è ancora a **carica per area di parete costante**: 0,08–0,12 lb/ft² ≈ 0,39–0,59 kg/m².
  - — [Austin Powder](https://austinpowder.com/unitedstates/blasters-guide/)
- «Dcc=(Dh^2)/28», carica in libbre, presentata come «design rule of thumb»; «S=10Dh» senza unità né autore [seconda mano, blog]. Lo stesso blog attribuisce a Konya:
  - la costante «K=(40579/E)^0.625», con E = modulo di Young;
  - «EL=7000*(S/K)^2» per la carica in funzione dell'interasse, senza unità.
  - — [Giant Miner (blog)](https://giantminer.blogspot.com/2020/12/bench-control-blasting-presplitting.html)
- Una specifica PennDOT per i tagli in roccia usa l'equazione «Le = Dh²/28», con Le = carica in lb/ft e Dh = diametro in in. Impone che il diametro della carica sia **≤ metà** del diametro del foro [seconda mano, snippet]. — [PennDOT spec 2xx, via paconstructors.org](https://www.paconstructors.org/wp-content/uploads/2016/08/New-408-Spec_2xx-Blasting-CT-2.pdf)
- Konya (Rock Products, 2016):
  - in un foro da 3 pollici il presplit tradizionale caricava **0,32 lb/ft**, quello «di precisione» **0,08 lb/ft**;
  - il metodo di precisione dà a ogni roccia una costante K legata al modulo di Young e calcola la carica in funzione dell'interasse;
  - si sconsiglia di superare **60 in** di interasse, perché più è largo più è probabile la fessurazione radiale nella parete retrostante.
  - [seconda mano, snippet] — [Rock Products, Precision Presplitting: The Basics](https://rockproducts.com/2016/05/26/precision-presplitting-the-basics/); [Rock Products ago. 2016](https://rock.epubxp.com/i/710274/51); [ISEE, Precision Presplitting: Explosive Load Variations with Spacing](https://onemine.org/documents/precision-presplitting-explosive-load-variations-with-spacing)
  - [dedotto] 3²/28 = 0,32 lb/ft: torna con la regola D²/28.
- Altra forma della costante di Konya riportata da una review: «K = 652.56 × (d²ε/F)^(5/8)» [seconda mano, snippet]. — [JPME review](https://jpme.journals.ekb.eg/article_346398_1b0d95c781386ac752d4c3b261d47907.pdf)
- Tesi di dottorato di A. Konya (Missouri S&T 2019, relatore Worsey) [seconda mano, abstract]: l'onda d'urto è troppo debole per formare il taglio, mentre lo sforzo circonferenziale (hoop stress) dovuto alla pressione dei gas è sufficiente. — [Scholars' Mine](https://scholarsmine.mst.edu/doctoral_dissertations/2836/)

**Tabella [dedotto] — regola D²/28 convertita**
(1 lb/ft = 1,48816 kg/m; 1 in = 25,4 mm; interasse S = 10 D)

| Ø foro mm | Ø in | D²/28 lb/ft | **kg/m** | S = 10 D (m) | S di Austin, D²/2,8 (ft) → in diametri |
|---|---|---|---|---|---|
| 76  | 2,99 | 0,32 | **0,48** | 0,76 | 3,2 ft → 12,8 D |
| 89  | 3,50 | 0,44 | **0,65** | 0,89 | 4,4 ft → 15,0 D |
| 102 | 4,02 | 0,58 | **0,86** | 1,02 | 5,8 ft → 17,2 D |
| 115 | 4,53 | 0,73 | **1,09** | 1,15 | 7,3 ft → 19,4 D |
| 127 | 5,00 | 0,89 | **1,33** | 1,27 | 8,9 ft → 21,4 D |
| 165 | 6,50 | 1,51 | **2,24** | 1,65 | 15,1 ft → 27,8 D |

### Inferences
- [dedotto] La regola di Konya è **dimensionale nel diametro**: la carica «giusta» a 165 mm (2,24 kg/m) è 4,7 volte quella a 76 mm. Una finestra fissa 0,25–0,9 kg/m:
  - coincide con D²/28 solo fra circa 60 e 105 mm;
  - per i fori da 115 mm in su dichiara «troppo carica» la carica che la regola tradizionale prescrive.
- [dedotto] In verso opposto, 0,25 kg/m a 165 mm è un decimo del D²/28. Per Konya non è per forza sbagliato: il presplit «di precisione» carica fino a 4 volte meno del tradizionale (0,08 contro 0,32 lb/ft). Il limite inferiore dipende dalla roccia (K), non dal diametro.

### Gaps
- Testo primario di Konya & Walter, *Rock Blasting and Overbreak Control* (FHWA-HI-92-001): **non aperto** (403 e 404). Non posso confermare dal primario:
  - le unità esatte di `S = 10D`;
  - la formula del «trim blasting» (taglio finale fatto dopo la volata, con carica e interasse come il presplit ma con burden B ≥ 1,3·S, se ricordo bene).
  - L'ultimo punto è **non verificato**.
- La formula dell'interasse di Austin, «S = D2/2.8», va riletta sulla pagina vera.

---

## 2. Altre regole: FHWA, Dyno Nobel, scuola svedese (Langefors / Persson-Holmberg-Lee), Calder & Jackson, Jimeno, Atlas Copco/Epiroc

### Takeaway
Gli interassi pubblicati sono:
- **10–12 D** (FHWA, fino a 14 D in geologia molto favorevole);
- **12 D** (Dyno Nobel);
- fino a **15 D** (tesi McGill, roccia omogenea; 10–15 D citato da McKenzie solo con carica ben disaccoppiata).

Le cariche quasi mai sono date come numero fisso. Le forme sono tre:
- per **area di parete**: circa 0,5 kg/m² per Dyno Nobel e circa 0,45 kg/m² per FHWA;
- come funzione di **D²**;
- come **tabella per diametro**.

La regola svedese per lo smooth blasting, q = 90·d² (d in m, q in kg/m), è numericamente vicina a D²/28 di Konya (82·d²).

### Cited Findings
- **FHWA, Context Sensitive Rock Slope Design, cap. 3.6** [letto]:
  - «Hole spacing in presplit blasting is typically 10 to 12 times the borehole diameter»: fino a 14 D in geologia molto favorevole, meno in roccia tenera o alterata;
  - «A common charge density is approximately 0.45 kg per square meter (0.1 lbs per square foot) of face area»;
  - al fondo «A heavier charge (2 to 3 times the normal load)»: 0,9–1,3 kg/m² (0,2–0,3 lb/ft²), per garantire il taglio al piede;
  - fori guida scarichi nelle rocce deboli;
  - profondità limitata a circa 15 m per i piccoli diametri.
  - Tabella 4 del presplit:

    | Ø | interasse | carica |
    |---|---|---|
    | 38–44 mm | 0,3–0,46 m | 0,03–0,1 kg/m (0,08–0,25 lb/ft) |
    | 50–64 mm | 0,46–0,6 m | 0,03–0,1 kg/m |
    | 75–90 mm | 0,6–1,0 m | 0,05–0,23 kg/m (0,13–0,50 lb/ft) |
    | 100 mm | 0,6–1,2 m | 0,23–0,34 kg/m (0,25–0,75 lb/ft) |

  - Smooth blasting: interasse «about 14 to 20 times the hole diameter», B:S ≈ 1,5:1, fori borrati.
  - Cushion blasting: interasse 15–24 D, sempre minore del burden; tabella fino a 152–165 mm con 0,45–0,7 kg/m.
  - — [FHWA ch 3.6](https://www.fhwa.dot.gov/clas/ctip/context_sensitive_rock_slope_design/ch_3_6.aspx)
  - [dedotto] ⚠️ Nella tabella 4 le colonne kg/m e lb/ft **non sono conversioni l'una dell'altra**: 0,75 lb/ft = 1,12 kg/m, non 0,34. Anche 0,45 kg/m² arrotonda 0,1 lb/ft² = 0,49 kg/m². Le cifre di quella tabella non vanno prese alla lettera.
- **Dyno Nobel, *Blasting and Explosives Quick Reference Guide* 2010**, «Presplit blasting» [letto]:
  - «Spacing = Hole diameter x 12»;
  - «Burden = 0.5 x production blast burden (B)»;
  - «Uncharged length at top = 10 x D»;
  - «Powder factor = 0.5kg per square metre of face»;
  - «Do not stem holes.»;
  - «Fire all holes on the same delay, or in groups of ≥ 5 holes».
  - Nella sezione «Perimeter control» il fattore di carica è «usually 0.3 to 0.6 kg/m2».
  - Smooth blasting: «15 x Hole diameter (hard rock) / 20 x Hole diameter (soft rock)», burden = 1,25 × interasse, «Stem holes».
  - — [Dyno Nobel 2010 (copia depositata presso il Legislativo del Minnesota)](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf)
- **Scuola svedese**: carica minima per lo smooth blasting «q = 90 d² = 0.18 kg/m» nell'esempio a 45 mm [seconda mano, snippet di un documento sul calcolo delle cariche in galleria secondo Holmberg]. [dedotto] Torna con d in **metri**: 90 × 0,045² = 0,182. — [Charge Calculations for Tunneling (Holmberg), pdfcoffee](https://pdfcoffee.com/charge-calculations-for-tunneling-holmberg-3-pdf-free.html)
- Modello Holmberg-Persson per il danno [seconda mano]:
  - la carica lineare q (kg/m) è la variabile di progetto delle cariche perimetrali, con costanti K = 700, α = 0,7, β = 1,5;
  - esempio: un foro di parete pieno da 1,0 kg/m dà 0,5 m di sovrascavo; per stare a circa 0,15 m la carica va portata a ≤ 0,2 kg/m;
  - NIOSH avverte che la sola q non basta, perché per le cariche disaccoppiate la pressione sulla parete del foro dipende fortemente dal rapporto fra diametro della carica e diametro del foro.
  - — [NIOSH, Modified Holmberg-Persson](https://stacks.cdc.gov/view/cdc/161098/cdc_161098_DS1.pdf); [NRC ML040020461](https://www.nrc.gov/docs/ML0400/ML040020461.pdf)
- Tesi McGill 1996 sul wall-control blasting [seconda mano, snippet]: nel presplit in roccia omogenea l'interasse può arrivare a **15 diametri**. — [McGill eScholarship](https://escholarship.mcgill.ca/downloads/6w924d303)
- McKenzie [seconda mano, Scribd]:
  - un interasse di 10–15 D è ottenibile **solo** se la carica è accuratamente disaccoppiata;
  - l'interasse deve diminuire al crescere della resistenza della roccia;
  - un'altra fonte lo limita a **2 volte** la spaziatura dei giunti dominanti.
  - — [Scribd, McKenzie](https://www.scribd.com/document/609216945/0-5-McKenzie)
- Altre forchette citate da guide pratiche [seconda mano]:
  - «8–16 hole diameters» — [ERG Industrial](https://ergindustrial.com/pre-split-blasting-in-mining-quarrying-and-construction/);
  - 8–12 D — [Scribd, Presplitting](https://www.scribd.com/document/611648085/Presplitting-2).
- Interassi assoluti delle specifiche stradali USA (fori di circa 3"), senza legame col diametro [letto / seconda mano]:
  - 18–36 in nel corso PDH [letto];
  - partenza a 36 in per l'Ohio DOT [seconda mano];
  - prova di partenza a 30 in nella specifica FHWA [seconda mano].
  - — [PDHonline, Rock Blasting Fundamentals, slide 43](https://pdhonline.com/courses/c262/Rock_Blasting_Fundamentals_Course_Review_Notes.pdf); [Ohio DOT 208](https://www.dot.state.oh.us/Divisions/ConstructionMgt/OnlineDocs/2013MOP/200/208.htm)

**Tabella [dedotto] — cariche lineari per diametro secondo le tre forme**

| Ø mm | Konya D²/28 | Svedese 90·d² (d in m) | Dyno Nobel 0,5 kg/m² × S = 12 D | FHWA tab. 4 |
|---|---|---|---|---|
| 76  | 0,48 kg/m | 0,52 | 0,46 | 0,05–0,23 (75–90 mm) |
| 89  | 0,65 | 0,71 | 0,53 | 0,05–0,23 |
| 102 | 0,86 | 0,94 | 0,61 | 0,23–0,34 (100 mm) |
| 115 | 1,09 | 1,19 | 0,69 | — |
| 127 | 1,33 | 1,45 | 0,76 | — |
| 165 | 2,24 | 2,45 | 0,99 | — |

⚠️ La riga svedese 90·d² è data per lo **smooth blasting** in galleria con fori piccoli. Estenderla a 165 mm e al presplit è una mia estrapolazione.

### Inferences
- [dedotto] Su 8–14 D le fonti concordano abbastanza: il nucleo è 10–12 D, con estremi da 8 a 15–16 D. Ma Dyno Nobel e Austin Powder legano interasse e carica attraverso una **carica per area di parete costante** (≈ 0,3–0,6 kg/m²). Quindi interasse e carica **non sono indipendenti**: una fila a 14 D con la carica minima e una a 8 D con la massima sono, per area, progetti molto diversi.
- [dedotto] Il controllo più vicino alle fonti è doppio:
  - carica lineare confrontata con una funzione del diametro (D²/28 o 90·d², tollerando verso il basso fino a circa ¼ per il presplit «di precisione»);
  - **carica per m² di parete**, q/S, fra 0,3 e 0,6 kg/m².
- [dedotto] Con 0,25–0,9 kg/m e 8–14 D, a 165 mm la carica per area varia da 0,25/2,31 ≈ **0,11** a 0,9/1,32 ≈ **0,68** kg/m²: dal molto sotto al leggermente sopra la forchetta Dyno.

### Gaps
- **Calder & Jackson, ICI/Orica, Atlas Copco/Epiroc (Surface Drilling / Bench Drilling), Jimeno (*Drilling and Blasting of Rocks*), Persson-Holmberg-Lee (*Rock Blasting and Explosives Engineering*, 1994), Langefors-Kihlström**: nessun testo primario aperto in questa sessione. Non riporto le loro formule per non inventarle.
- Non ho trovato la forma «presplit» svedese (Sandén / Langefors) con le sue unità.

---

## 3. Disaccoppiamento e pressione nel foro rispetto alla resistenza della roccia

### Takeaway
- Il disaccoppiamento si esprime come rapporto **diametro della carica / diametro del foro**: tipicamente **0,2–0,3**, sempre **< 0,5**.
- Il criterio fisico è tenere la pressione sulla parete del foro sotto la resistenza a **compressione**, per non frantumare la parete, ma sopra quella che, sommata fra due fori vicini, supera la resistenza a **trazione** lungo la congiungente.

### Cited Findings
- Tesi McGill 1996 [seconda mano]: il rapporto di disaccoppiamento deve essere «smaller than 0.5», con forchetta tipica per il presplit «between 0.2 and 0.3». — [McGill eScholarship](https://escholarship.mcgill.ca/downloads/6w924d303)
- Specifica PennDOT [seconda mano]: diametro massimo dell'esplosivo ≤ ½ del diametro del foro. — [PennDOT spec](https://www.paconstructors.org/wp-content/uploads/2016/08/New-408-Spec_2xx-Blasting-CT-2.pdf)
- Austin Powder, formula della pressione [letto]: «P = 0.000000233 x VOD2 x dE», con P in **kbar**, VOD in **ft/s** e dE = densità dell'esplosivo in g/cm³. Il disaccoppiamento per Austin è «The use of cartridged explosive products significantly smaller in diameter than the diameter of the blasthole». — [Austin Powder](https://austinpowder.com/unitedstates/blasters-guide/)
- Criterio di trazione [seconda mano, snippet]: perché la fessura si formi fra due fori, la pressione radiale combinata deve raggiungere la resistenza a trazione della roccia. — [ISEE/OneMine, Presplit Design Based on Borehole Pressures](https://onemine.org/documents/presplit-design-based-on-borehole-pressures)
- Lo stesso lavoro ISEE [seconda mano]: la pressione nel foro può essere correlata al modulo di Young e alla resistenza a trazione dei vari tipi di roccia. — [ISEE/OneMine](https://onemine.org/documents/presplit-design-based-on-borehole-pressures)
- Worsey (tesi Newcastle, 1981) [seconda mano]: il disaccoppiamento nel presplit serve a ridurre gli effetti dinamici e a far prevalere quelli quasi-statici dei gas, «more in common with hydrofracture». — [Worsey 1981, Newcastle](https://theses.ncl.ac.uk/jspui/bitstream/10443/3613/1/Worsey%2C%20P.%201981.pdf)
- Tariq & Worsey 1996 [seconda mano, solo la citazione]: «An Investigation into the Effects of Some Aspects of Jointing and Single Decoupled Blast Holes on Pre-Splitting and Boulder Blasting», *Rock Fragmentation by Blasting* (Balkema 1996). Testo non trovato. — [OSTI 398383](https://www.osti.gov/biblio/398383)
- Rapporto di disaccoppiamento ottimale **1,5** (foro/carica) in uno studio sperimentale cinese recente [seconda mano, snippet]. — [PMC12260060](https://pmc.ncbi.nlm.nih.gov/articles/PMC12260060)

### Inferences
- [dedotto] Il disaccoppiamento è il parametro che separa il presplit dal foro pieno. Con lo stesso kg/m, una carica a piena sezione in un foro piccolo e una cartuccia sottile in un foro grande danno pressioni sulla parete molto diverse. Per questo NIOSH dice che q da sola non basta a prevedere il danno.

### Gaps
- La formula di Konya per la pressione nel foro disaccoppiato, del tipo P_b = P_e·(c·d_c²/d_h²)^1,2, **non è verificata** in questa sessione: niente testo primario.
- Il contenuto numerico di Tariq & Worsey 1996 non è stato trovato.

---

## 4. Distanza del presplit dall'ultima fila di produzione (buffer)

### Takeaway
Le regole trovate sono poche e diverse fra loro:
- Dyno Nobel mette l'ultima fila a **0,5 × il burden di produzione** dal presplit;
- FHWA chiede **almeno 10 m** di burden davanti al presplit quando lo si spara prima della volata (roccia ancora in posto);
- per cushion e smooth blasting FHWA usa una fila **buffer** caricata leggera.

### Cited Findings
- Dyno Nobel 2010, sezione Presplit [letto]: «Burden = 0.5 x production blast burden (B)». — [Dyno Nobel 2010](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf)
- FHWA [letto]:
  - «a minimum of 10 m (30 ft) of burden is recommended for any presplit blasting procedure»: il burden del presplit è teoricamente illimitato, ma la geologia nascosta lo limita;
  - nel cushion il burden è dato «by the last row of production boreholes» oppure da fori buffer leggeri riempiti di pietrisco, con diametro un po' maggiore dei fori cushion.
  - — [FHWA ch 3.6](https://www.fhwa.dot.gov/clas/ctip/context_sensitive_rock_slope_design/ch_3_6.aspx)
- Se la fila buffer è progettata bene, la fila di contorno serve solo a rifinire la superficie, non a frantumare [seconda mano]. — [NIOSH Modified Holmberg-Persson](https://stacks.cdc.gov/view/cdc/161098/cdc_161098_DS1.pdf)
- Hoek: nelle miniere a cielo aperto si usano fori grandi a interasse largo, e lo sfasamento dei ritardi può danneggiare gravemente la roccia che resta [letto]. — [Hoek, Practical Rock Engineering, cap. «Blast damage in rock»](https://www.rocscience.com/assets/resources/learning/hoek/Practical-Rock-Engineering-Chapter-16-Blasting-Damage-in-Rock.pdf)

### Inferences
- [dedotto] Il buffer dipende dalla **volata di produzione**, non dal presplit. Una regola che giudica la fila di presplit da sola non può verificarlo senza conoscere il burden della fila vicina.

### Gaps
- Nessuna regola numerica primaria trovata per la fila buffer in cava, per esempio «buffer al 50% della carica, a 0,5–0,8 B». Le guide Orica/ICI e Jimeno non sono state aperte.

---

## 5. Tempi di innesco e borraggio

### Takeaway
- Il presplit si spara **prima** della volata di produzione, che sia un tiro separato o i primi ritardi dello stesso tiro.
- I fori partono **insieme**, oppure a gruppi di almeno 5 fori sullo stesso ritardo.
- Il borraggio è discordante: Dyno dice **non borrare** e lasciare 10 D scarichi in testa; altre pratiche (Austin con l'air-deck, FHWA per lo smooth blasting) borrano.

### Cited Findings
- Dyno Nobel [letto]: «Do not stem holes.» / «Uncharged length at top = 10 x D» / «Fire all holes on the same delay, or in groups of ≥ 5 holes». — [Dyno Nobel 2010](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf)
- FHWA [letto]:
  - presplit «most often done before production blasting»;
  - smooth blasting prima della volata oppure «as the last delay of the production blast», con fori sigillati («tamping plug, clay plug, or other type of stemming»);
  - cushion dopo la volata.
  - — [FHWA ch 3.6](https://www.fhwa.dot.gov/clas/ctip/context_sensitive_rock_slope_design/ch_3_6.aspx)
- Hoek [letto]: in un presplit i fori paralleli ravvicinati sono «detonated before the main blast instead of after, as in the case of a smooth blast». — [Hoek cap. 16](https://www.rocscience.com/assets/resources/learning/hoek/Practical-Rock-Engineering-Chapter-16-Blasting-Damage-in-Rock.pdf)
- Austin Powder, air-deck [letto]: lunghezza di borraggio «T = (1.0 → 1.2) x D», con T in ft e D in in, cioè 12–14 diametri. — [Austin Powder](https://austinpowder.com/unitedstates/blasters-guide/)
- Konya secondo un blog [seconda mano]: il borraggio non influisce sull'onda d'urto ma sulla pressione dei gas. — [Giant Miner](https://giantminer.blogspot.com/2020/12/bench-control-blasting-presplitting.html)

### Inferences
- [dedotto] Il presplit vuole simultaneità, o gruppi, perché il taglio nasce dalla **somma** delle pressioni di fori vicini. Una fila sparata foro per foro con ritardi lunghi perde il meccanismo, anche con interasse e carica «giusti».

### Gaps
- Tolleranza massima di sfasamento fra fori dello stesso gruppo: non trovata.

---

## 6. Indicatori di riuscita: half-cast factor e sovrascavo

### Takeaway
L'indicatore usato è la percentuale di **mezze canne** (half casts o half barrels) visibili sulla parete, insieme al sovrascavo per m² di parete. **Non ho trovato una soglia numerica pubblicata** (del tipo «buono oltre l'X%») in una fonte aperta. Le fonti la trattano come indicatore da sito.

### Cited Findings
- Una tesi sulla miniera a cielo aperto di Kuusilampi ha provato il presplit calcolando:
  - lo «half core factor»;
  - il sovrascavo e il sottoscavo in **m³ per m² di parete di presplit**.
  - Non ha trovato differenze rilevanti fra i parametri provati.
  - [seconda mano, snippet] — [core.ac.uk 479339203](https://core.ac.uk/download/479339203.pdf)
- Rock Products (Konya, 2016) [seconda mano]: un presplit sovraccarico in roccia debole o molto fratturata lascia la parete con mezze canne **sparse**, forte backbreak e blocchi pendenti. — [Rock Products epubxp 673147](https://rock.epubxp.com/i/673147/25)
- Presentazione sul progetto del presplit [seconda mano]:
  - le mezze canne visibili sono l'esito da controllare in campo;
  - la loro assenza è legata a errori di burden, interasse o densità di carica della fila.
  - — [Scribd, Pre-Split](https://www.scribd.com/presentation/370674910/Pre-Split)
- FHWA [letto]: burden, interasse e densità di carica si fissano con **una o più volate di prova**. — [FHWA ch 3.6](https://www.fhwa.dot.gov/clas/ctip/context_sensitive_rock_slope_design/ch_3_6.aspx)
- Hoek [letto]: in gneiss fratturato un presplit ben fatto dà una parete più stabile della volata normale, anche se i giunti la condizionano. Quando il danno è già fatto, lo smooth blasting non lo ripara. — [Hoek cap. 16](https://www.rocscience.com/assets/resources/learning/hoek/Practical-Rock-Engineering-Chapter-16-Blasting-Damage-in-Rock.pdf)

### Inferences
- [dedotto] Secondo le fonti, la qualità di un presplit è un **esito misurato sulla parete**: mezze canne e sovrascavo. I parametri di progetto ne sono solo una premessa, e restano da tarare con volate di prova sul sito. Un giudizio «buono» dato dai soli parametri è una **previsione**, non una misura.

### Gaps
- Soglie numeriche dello half-cast factor (per esempio «> 80% buono»): **nessuna fonte aperta trovata**. Non riporto valori che circolano senza fonte.
- Come si misura lo HCF: definito di solito come lunghezza delle mezze canne visibili diviso lunghezza totale perforata, ma **non confermato** da un testo letto qui.
