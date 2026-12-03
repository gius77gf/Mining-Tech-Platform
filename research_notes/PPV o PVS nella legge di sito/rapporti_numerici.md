# Rapporti numerici fra PVS, pseudo-somma vettoriale e picco di componente; errore nel fittare la legge di sito su una sola componente

Legenda delle marcature: **[letto]** = ho aperto la fonte primaria e letto il passo o la tabella; **[seconda mano]** = da snippet di ricerca o da una citazione fatta da altri; **[dedotto]** = mia inferenza o mio calcolo sui dati letti.

Nota sul metodo: molti PDF hanno risposto 503 o erano scansioni. Tre li ho scaricati e letti estraendo il testo (`pdftotext`): il rapporto NIRM di Adhikari et al. 2005, il Bulletin USBM 656 (Nicholls, Johnson, Duvall 1971, testo OCR, in parte rovinato) e l'articolo IOA di Cawser 2021. Non sono riuscito ad aprire Spathis 2001, la tesi di Luleå del 2005, l'RI 8506/8507 USBM, il rapporto finale OSMRE da 486 registrazioni (oltre 10 MB) né la tesi METU.

Definizioni usate qui sotto (la terminologia nelle fonti è confusa, vedi Q1):
- **PPV di componente** (picco della singola componente L/R, T, V); **PPVmax** = la maggiore delle tre.
- **PVS vera** (true vector sum, *resultant*) = max nel tempo di √(L(t)²+T(t)²+V(t)²).
- **Pseudo-somma vettoriale** (*pseudo vector sum*, a volte chiamata anche «PVS» o SRSS dei picchi) = √(Lmax²+Tmax²+Vmax²), con i picchi presi indipendentemente dall'istante in cui cadono.
- Relazione d'ordine, che vale per costruzione: PPVmax ≤ PVS vera ≤ pseudo-VS ≤ √3·PPVmax ≈ 1,73·PPVmax **[dedotto, matematica]**.

---

## Q1 — Rapporto tipico PVS / picco di componente (dati misurati e statistiche)

### Takeaway
Nell'unico dataset primario che ho potuto leggere e ricalcolare (NIRM, India, 2005: 14 volate × 4 trasduttori affiancati) la PVS vera supera PPVmax in media del **14 %**. La mediana è 1,11 e il campo va da 1,004 a 1,40. Il dato è coerente con il «5–10 %» che Dowding riporta per via indiretta. Il limite teorico √3 = 1,73 non compare mai nei dati: si avrebbe solo con tre componenti uguali e con i picchi nello stesso istante.

### Cited Findings
- **[letto]** Adhikari, Venkatesh, Theresraj et al., *Role of blast design parameters on ground vibration and correlation of vibration level to blasting damage to surface structures*, NIRM, settembre 2005, progetto MT/134/02. Tabella 4.1 (pp. 29–30): 56 eventi = 14 volate in miniere di carbone a cielo aperto (strati di copertura e carbone), D = 77–302 m, carica massima per ritardo (MCD) 43–56 kg. Ogni evento riporta PPV («the maximum velocity in any of the components») e PVS («the true vector sum of the three components»). Il testo dice: le norme che usano la PVS la usano con valori «slightly higher than PPV values». — [Rapporto NIRM/PA DEP](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2005%20Adhikari%20Role%20of%20Blast%20Design.pdf)
- **[dedotto, mio calcolo sulla Tab. 4.1]** Rapporto PVS/PPV su tutti i 56 eventi: media **1,142**, mediana **1,109**, dev. st. 0,112, min **1,004**, max **1,395**. Sui soli 14 trasduttori interrati (il riferimento «meglio accoppiato» secondo gli autori): media **1,158**, mediana **1,134**, min 1,004, max 1,383. Esempi di righe: volata 1 (88 m) 32,4 → 32,9 mm/s (1,02); volata 5 (272 m) 6,48 → 8,96 (1,38); volata 6 (287 m) 2,67 → 3,68 (1,38). — [Rapporto NIRM](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2005%20Adhikari%20Role%20of%20Blast%20Design.pdf)
- **[dedotto]** Sui 14 interrati il rapporto PVS/PPV cresce con la distanza scalata: correlazione fra rapporto e log(D/√W) ≈ **+0,45**. A distanza le componenti tendono a eguagliarsi e la PVS si stacca di più dal picco di componente. Il campione è piccolo, quindi va preso come indicazione e non come legge.
- **[seconda mano, citazione di Dowding 1992]** Navarro Torres (2025) scrive, sulla PVS come risultante delle tre componenti allo stesso istante: «it is usual that the largest component of all meassure at the corresponding instant of time, usually being 5 to 10% greater than this peak (Dowding, 1992)». La frase è sgrammaticata e il verso del confronto è ambiguo. La lettura più plausibile è «la PVS supera di solito del 5–10 % il picco della componente maggiore». Il libro di Dowding non l'ho aperto. — [Navarro Torres, Rev. Medio Ambiente y Minería 10(1), 2025](http://www.scielo.org.bo/scieloOrg/php/articleXML.php?pid=S2519-53522025000100003&lang=en)
- **[seconda mano]** Con tre componenti uguali la PVS supera la singola componente di un fattore √3 = 1,73. Nella fonte questo è un caso limite, non un valore tipico. — snippet di ricerca, [Navarro Torres 2025](http://www.scielo.org.bo/scieloOrg/php/articleXML.php?pid=S2519-53522025000100003&lang=en) e altri
- **[letto]** La letteratura usa almeno quattro definizioni di «PPV»: picco verticale, la maggiore delle tre componenti, risultante vera (max della somma vettoriale nel tempo) e √ della somma dei quadrati dei picchi «regardless of the times at which they occurred». L'autore scrive: «you could find people to argue in favour of all four, which is where the problem lies». — [Cawser, *Feeling a bit peaky*, Acoustics Bulletin IOA, lug/ago 2021](https://www.ioa.org.uk/sites/default/files/feeling_a_bit_peaky_ppv_july_august_2021.pdf)
- **[letto]** Prova che la confusione esiste anche fra i professionisti: un articolo di revisione delle norme neozelandesi scrive che la «peak component particle velocity» di BS 7385-2 «refers to the maximum PPV of the three orthogonal axes … also known as peak vector sum (PVS)». Così confonde PPVmax e PVS. — [Whitlock, *A Review of the Adoption of International Vibration Standards in New Zealand*, NZ Acoustics / ISSA 2010](https://www.acoustics.org.nz/sites/www.acoustics.org.nz/files/journal/pdfs/Whitlock,_J_NZA2011.pdf)
- **[seconda mano]** CREWES (Alcudia et al. 2007) definisce la PVS come radice della somma dei quadrati dei campioni allo stesso istante t, e precisa che il suo massimo «does not necessarily occur at the PPV of an individual waveform». — snippet, [CREWES Research Report 2007-16](https://www.crewes.org/Documents/ResearchReports/2007/2007-16.pdf) (PDF non aperto: 503)

### Inferences
- **[dedotto]** Ordine di grandezza da usare: PVS ≈ 1,05–1,20 × PPVmax nella maggior parte delle registrazioni, con code fino a ~1,4. Non esiste un rapporto fisso. Il rapporto dipende da quanto le tre componenti sono simili e da quanto i loro picchi sono vicini nel tempo.
- **[dedotto]** Se il rapporto cresce con la distanza, come suggerisce la correlazione +0,45, convertire una legge su PPVmax in una legge su PVS con un fattore costante non basta: cambia anche la pendenza (vedi Q4).

### Gaps
- Non ho trovato un grande dataset pubblicato, con centinaia di registrazioni, che riporti la distribuzione di PVS/PPVmax. Il rapporto OSMRE con 486 registrazioni su 37 siti ha un capitolo «distribution of peak component velocity», ma il PDF supera 10 MB e non l'ho potuto aprire ([OSMRE FINAL-REPORT](https://www.osmre.gov/sites/default/files/asp-files/FINAL-REPORT.pdf)).
- I valori «medie 1,1–1,3» della domanda non li ho trovati scritti in nessuna fonte. Il solo dato misurato che ho è quello NIRM (media 1,14–1,16).

---

## Q2 — Pseudo-somma vettoriale / PVS vera: perché sovrastima

### Takeaway
La pseudo-somma combina picchi che cadono in istanti diversi, quindi per costruzione è ≥ PVS vera e può arrivare a √3·PPVmax. Le fonti USBM la descrivono come «indipendente dal tempo» e quindi più alta della PVS vera. Siskind (2000) raccomanda di non usare le somme vettoriali. Non ho trovato una statistica pubblicata del rapporto pseudo/vera.

### Cited Findings
- **[seconda mano]** Un rapporto USBM descrive la pseudo-somma come derivata dalla «vector addition of the maximums of each component, independent of time». Un rapporto collegato dice che questo «will naturally give a higher reading than the true vector sum». — snippet di ricerca, [USBM RI 8506 (copia citeseerx)](https://citeseerx.ist.psu.edu/document?repid=rep1&type=pdf&doi=41c42eed489376b182c93dfcc0afd7b47070ca00) e [RI 8507](https://www.geo-instruments.com/wp-content/uploads/RI8507-BlastingVibration-scanned.pdf). Non aperti: redirect verso archive.org negato, poi 503.
- **[seconda mano]** Spathis (2001, *Fallacies in blast vibration analysis*) scrive che i picchi delle componenti non avvengono nello stesso istante e che la somma dei massimi «is not strictly a vector quantity and is rarely used». Attribuisce la formula a Dowding (1985) e riporta che Siskind (2000) raccomanda di non usare le somme vettoriali, preferendo gli inviluppi della storia temporale completa. — snippet, [Spathis 2001 su Scribd](https://es.scribd.com/doc/145206157/Fallacies-in-blast-vibration-analysis-Spathis-2001-pdf) (non aperto)
- **[letto]** Cawser elenca la quarta definizione: «the square root of the sum of the squares of the three components, which is the vector summation of the maximum of each component regardless of the times at which they occurred». — [Cawser, IOA 2021](https://www.ioa.org.uk/sites/default/files/feeling_a_bit_peaky_ppv_july_august_2021.pdf)
- **[dedotto, mio calcolo]** Sui dati di Yaramoko (Burkina Faso, 22 volate, tabella dei tre picchi di componente, vedi Q3), la pseudo-somma vale in media **1,41 × PPVmax** (mediana 1,43, campo 1,17–1,60). Il confronto diretto con il rapporto NIRM della **PVS vera** (media 1,14) misura quanto può pesare la sovrastima. I due siti però sono diversi, quindi il confronto è indicativo e non sullo stesso segnale. — dati da [Zoundi et al., JMMCE 12(6) 2024, Tab. 2](https://www.scirp.org/journal/paperinformation?paperid=137164)

### Inferences
- **[dedotto]** Se la PVS vera ≈ 1,05–1,20 × PPVmax e la pseudo-VS ≈ 1,2–1,6 × PPVmax, la pseudo-VS sovrastima la PVS vera grosso modo del **10–40 %**. Questo intervallo è una deduzione da due dataset diversi, non una misura diretta.
- **[dedotto]** Una legge di sito fittata sulla pseudo-VS e confrontata con un limite sulla PVS vera, o peggio sul picco di componente, è conservativa: sposta K verso l'alto. Il contrario, cioè fittare su PPVmax e confrontare con un limite in PVS, è non conservativo.

### Gaps
- Non ho trovato nessuno studio che misuri sullo stesso segnale pseudo-VS e PVS vera e ne dia la statistica. Probabilmente il dato sta nell'RI 8506 o nell'RI 8507 (USBM), che non sono riuscito ad aprire.

---

## Q3 — Quale componente è di solito la maggiore (vicino e lontano), e quanto spesso è la trasversale

### Takeaway
Non c'è una regola universale. Nei dati USBM di cava (Bulletin 656) la radiale ha di solito l'intercetta più alta e la trasversale la più bassa. La trasversale però si attenua più lentamente (β ≈ 1,28 contro ~1,6–1,7), quindi il suo peso relativo cresce con la distanza. In un sito africano recente la trasversale è stata la maggiore in 16 volate su 22 (17 contando un pari merito) e la verticale mai. In India, con colpi singoli, la verticale è risultata maggiore a 69–120 m e la longitudinale a 146–188 m.

### Cited Findings
- **[letto, testo OCR in parte rovinato]** USBM Bulletin 656 (Nicholls, Johnson, Duvall 1971), cap. 4, prove in cava. Tabella 4.4, intercette della velocità a 100 ft per 18 prove: la radiale è maggiore della verticale in quasi tutte le prove (es. prova 12: R 88,6 / V 22,1 / T 8,99 in/s; prova 8: 23,9 / 17,9 / 3,74), con un'eccezione (prova 3: R 2,99 < V 3,16). La trasversale è sempre la minore. — [Bulletin 656](https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf)
- **[letto]** Stesso bulletin, tabella 4.3: pendenze medie distanza–velocità **radiale −1,628 ± 0,043; verticale −1,741 ± 0,049; trasversale −1,279 ± 0,063**. Gli autori scrivono che «a grand common slope for all components could not be used», cioè le pendenze per componente sono statisticamente diverse. — [Bulletin 656](https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf)
- **[letto]** Zoundi, Béré, Balkoulga, Sawadogo (2024), miniera di Yaramoko, Burkina Faso. Tabella 2: 22 volate, picchi T, V, L e il massimo. L'articolo fitta solo il massimo delle tre componenti. — [JMMCE 12(6):316–333](https://www.scirp.org/journal/paperinformation?paperid=137164)
- **[dedotto, mio conteggio sulla Tab. 2]** La trasversale è la maggiore in **16/22** volate, più 1 pari merito con la longitudinale. La longitudinale è la maggiore in 5/22, più lo stesso pari merito. La verticale lo è in **0/22**. — [Zoundi et al. 2024](https://www.scirp.org/journal/paperinformation?paperid=137164)
- **[letto]** NIRM 2005, colpi singoli. Tab. 7.2 (arenaria, foro da 250 mm, 120 kg): a 69 m T 14,7 / **V 21,3** / L 11,0 mm/s; a 120 m T 4,19 / **V 5,46** / L 3,30. Tab. 7.1 (foro da 150 mm, 50 kg): a 146 m T 1,65 / V 3,43 / **L 4,19**; a 188 m T 1,27 / V 2,29 / **L 3,68**. Il testo chiama la longitudinale «the peak component» a 146 m. — [Rapporto NIRM](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2005%20Adhikari%20Role%20of%20Blast%20Design.pdf)
- **[letto]** NIRM 2005, Tab. 4.3: i difetti di accoppiamento del trasduttore (appoggiato in superficie, con sacchetti di sabbia, picchettato) si vedono soprattutto sulla **componente trasversale** («poor trace matching … Surface (T)», «Sandbagged (T)», «Spiked (T)»). — [Rapporto NIRM](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2005%20Adhikari%20Role%20of%20Blast%20Design.pdf)

### Inferences
- **[dedotto]** Con le leggi del Bulletin 656 il rapporto radiale/trasversale scende con la distanza come SD^−0,35, e quello verticale/trasversale come SD^−0,46. Quindi una componente che da vicino è la minore può diventare la maggiore da lontano. Il dato di Yaramoko, con T massima, è compatibile con questo meccanismo, ma non lo dimostra.
- **[dedotto]** Il fatto che la trasversale sia la più sensibile all'accoppiamento del sensore la rende la componente più fragile su cui fittare una legge di sito da sola.

### Gaps
- Nessuna statistica su grandi campioni («in X % delle registrazioni la componente maggiore è …»). Il rapporto OSMRE da 486 registrazioni la contiene forse, ma non l'ho potuto aprire.

---

## Q4 — Leggi di attenuazione fittate per componente e su PVS: valori di K e β e quanto cambiano

### Takeaway
Fittare su una componente diversa cambia sia K sia β, e la differenza su β non è piccola. Nel Bulletin 656 β vale 1,28 per la trasversale contro 1,63–1,74 per radiale e verticale. Passare da PPVmax a PVS sugli stessi eventi NIRM porta K da 2026 a 1686 e β da 1,66 a 1,56. Il risultato è una PVS prevista più alta del 12 % a SD = 20 m/kg^0,5 e del 20 % a SD = 40. Il fattore di conversione quindi non è costante.

### Cited Findings
- **[letto, OCR rovinato sui pedici]** Bulletin 656, equazioni 4.10–4.12, una sola cava, prove istantanee: v_r = 0,052·(D/W^a)^−1,63; v_v = 0,071·(D/W^a)^−1,74; v_t = 0,035·(D/W^a)^−1,28. Le unità sono in/s, D in centinaia di piedi, W in libbre. Gli esponenti di W stanno fra 0,421 e 0,521, «indicating the square root of W may be the proper scaling factor», però «there are insufficient data from this one site». — [Bulletin 656](https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf)
- **[letto]** Bulletin 656, tabella 4.9: esponente della carica stimato sito per sito e componente per componente, da 0,412 a 0,637. Medie: R 0,545, V 0,491, T 0,569. Tabella 4.10, dati combinati: R 0,513, V 0,497, T 0,516. Gli autori notano anche che «one line cannot be used to represent all the data from one component», a causa di sito, burden, spaziatura e roccia. — [Bulletin 656](https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf)
- **[dedotto, mio fit sui 14 trasduttori interrati della Tab. 4.1 NIRM, SD = D/√MCD in m/kg^0,5, campo 10–43]**:
  - su **PPVmax**: K = **2026**, β = **1,656**, R² = 0,80;
  - su **PVS vera**: K = **1686**, β = **1,556**, R² = 0,79;
  - previsione a SD = 20: PPVmax 14,2 mm/s contro PVS 15,9 mm/s (+12 %); a SD = 40: 4,5 contro 5,4 mm/s (+20 %).
  - Lo stesso fenomeno, cioè PVS/PPV che sale con la distanza, fa diminuire **sia K sia β**. Leggere solo K («K della PVS più basso») porterebbe alla conclusione sbagliata che la PVS sia minore.
  — dati da [Rapporto NIRM](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2005%20Adhikari%20Role%20of%20Blast%20Design.pdf). Avvertenza: solo 14 punti, due litologie, un campo di SD stretto.
- **[letto]** Yang et al. (2024) fittano la legge di Sadovsky **solo sulla verticale** e mostrano che K e α cambiano molto con il tipo d'onda dominante. K delle onde P 213–407 contro K «accoppiato» 155–288 contro K delle onde R 26–93; α delle onde P 1,76–1,98 contro α «accoppiato» 1,61–1,81 contro α delle onde R 1,37–1,65 (Tab. 2). Errori medi di previsione 29–40 % con il fit accoppiato contro 15–22 % sulle onde R. Il caso è un analogo, non un confronto fra componenti: K e β dipendono da *quale grandezza* si regredisce. — [Sensors 24(5):1355, MDPI 2024](https://www.mdpi.com/1424-8220/24/5/1355)
- **[letto]** Zoundi et al. (2024) fittano solo PPVmax (Duvall–Fogelson: k = 4762, esponente della carica 0,869, esponente della distanza 1,737, R² = 0,651; BIS: k = 6328, n = 2,07, R² = 0,676). Non danno fit per componente. — [JMMCE 2024](https://www.scirp.org/journal/paperinformation?paperid=137164)
- **[dedotto, mio fit sulla Tab. 2 di Yaramoko con D/√W]** Le regressioni per componente danno R² fra 0,01 e 0,09: il campo di SD è troppo stretto (1,1–1,8 nelle unità della tabella) e non permettono di confrontare K e β. Le distanze della tabella (23–53 m con 419–886 kg per ~1–4 mm/s) fanno anche sospettare un'unità diversa dai metri. Questo dataset **non** serve a dimostrare la dispersione di K e β fra componenti.
- **[seconda mano]** Riferimenti di confronto, tutti su un'unica grandezza: USBM V = 100·(d/√w)^−1,6 (in pollici e libbre), DuPont V = 160·(d/√w)^−1,6, AS 2187 «condizioni medie» PPV = 1140·(R/√Q)^−1,6 (mm/s, m, kg). — snippet di ricerca, es. [Kong, ACG 2013](https://papers.acg.uwa.edu.au/d/1308_95_Kong/95_Kong.pdf), [studio di cava di granito USM](https://erepo.usm.my/handle/123456789/21915)
- **[seconda mano]** Özer et al. (2008, *Engineering Geology* 100:82–90), tunnel della metro Kadıköy–Kartal: 659 eventi in 260 volate, leggi SD–PPV per sei regioni. Dagli abstract non risulta se siano per componente. — [scheda Istanbul Univ.](https://avesis.istanbul.edu.tr/yayin/6a930345-a915-4b5f-bbfb-8cf891ab34c3/environmental-impacts-of-ground-vibration-induced-by-blasting-at-different-rock-units-on-the-kadikoy-kartal-metro-tunnel)

### Inferences
- **[dedotto]** Effetto di una legge fittata sulla **sola trasversale** e usata per prevedere il picco massimo o la PVS. Con le pendenze del Bulletin 656 (1,28 contro ~1,65), su un intervallo di SD che varia di un fattore 10 la trasversale perde un fattore 10^1,28 ≈ 19 mentre la componente dominante ne perde ≈ 45. Il rapporto fra le due previsioni cambia quindi di ~2,3 volte lungo quell'intervallo. Una legge fittata su T sottostima il picco vicino alla volata e lo sovrastima (o lo segue meglio) lontano. L'errore non si corregge con una costante.
- **[dedotto]** Se il rapporto fra la grandezza fittata (Y) e quella del limite (Z) fosse costante (Z = c·Y), basterebbe K_Z = c·K_Y con lo stesso β. Nei dati NIRM e nel Bulletin 656 il rapporto dipende da SD, quindi la conversione richiede un fit separato oppure un modello del rapporto in funzione di SD.
- **[dedotto]** Con PVS/PPVmax ≈ 1,05–1,20, regredire PPVmax e confrontarla con un limite in PVS sottostima di ~5–20 % (fino a ~40 % nelle code). Regredire la pseudo-VS e confrontarla con un limite sulla componente sovrastima di ~20–60 %.

### Gaps
- Non ho trovato e letto uno studio moderno (indiano, turco, iraniano, australiano) che pubblichi **nella stessa tabella** K e β per L, T, V e PVS. Le ricerche lasciano pensare che esistano (es. Ak & Konuk 2008, Soil Dyn. Earthq. Eng. 28:686–694; tesi METU 12605058 su Tunçbilek), ma i testi non erano accessibili (503 o paywall) e non riporto numeri che non ho letto.
- Il libro di Dowding (*Construction Vibrations*) e quello di Persson–Holmberg–Lee non li ho consultati: niente valori da quelle fonti.

---

## Q5 — Indicazioni su quale grandezza regredire secondo il limite normativo (DIN 4150-3, USBM, AS 2187)

### Takeaway
USBM (Bulletin 656 e la prassi successiva) e BS 7385-2 fissano i limiti sul **picco di componente**. DIN 4150-3 usa il valore massimo per componente (il cosiddetto vi). AS 2187.2 è citata comunemente come norma che usa la **somma vettoriale**, ma non l'ho verificato sul testo. Non ho trovato una linea guida esplicita su «quale grandezza regredire». La conseguenza logica è regredire **la stessa grandezza su cui sta il limite**.

### Cited Findings
- **[letto]** Bulletin 656: «If the observed particle velocity exceeds 2.0 in/sec in any of the three orthogonal components, there is a reasonable probability that damage will occur… The safe vibration criterion is based upon the measurement of individual components… Since seismic motion is a vector quantity, individual components must be considered». La misura va fatta in tre direzioni: verticale, orizzontale radiale e orizzontale trasversale. — [Bulletin 656](https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf)
- **[letto]** Bulletin 656 cita anche studi precedenti (danni da esplosioni nucleari al Nevada Test Site) in cui «the particle velocity used was the vector sum of the three components». I dati storici su cui poggiano i limiti mescolano quindi le grandezze. — [Bulletin 656](https://www.resolutionmineeis.us/sites/default/files/references/nicholls-johnson-duvall-1971.pdf)
- **[letto]** BS 7385-2, Tab. 1: i valori guida per il danno estetico «are for peak component particle velocity», cioè la maggiore delle tre componenti ortogonali. — [Cawser, IOA 2021](https://www.ioa.org.uk/sites/default/files/feeling_a_bit_peaky_ppv_july_august_2021.pdf)
- **[letto]** NIRM 2005: «Some of the vibration standards consider PPV while others consider PVS, which are slightly higher than PPV values». Per questo gli autori riportano tutte e due le grandezze. — [Rapporto NIRM](https://files.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2005%20Adhikari%20Role%20of%20Blast%20Design.pdf)
- **[seconda mano]** DIN 4150-3: la grandezza è «the maximum absolute value of the unweighted signal» per componente. Per la struttura nel suo insieme si misura all'ultimo piano, nelle due direzioni orizzontali. — snippet di ricerca, pagine Svantek/DIN ([svantek.com](https://svantek.com/?p=147946))
- **[seconda mano / non verificato]** Secondo la prassi comune e le ricerche, AS 2187.2 esprime i limiti in PVS. Nessuna delle pagine che ho aperto lo conferma testualmente. Whitlock si limita a citare AS 2187.2:2006 come norma che richiama BS 7385-2. — [Whitlock, NZ Acoustics](https://www.acoustics.org.nz/sites/www.acoustics.org.nz/files/journal/pdfs/Whitlock,_J_NZA2011.pdf)
- **[seconda mano]** Studi di cava in Egitto (Elbeblawi 2016) e in Portogallo (Pires) fittano la legge direttamente sulla **PVS** («The vibration velocity values used in this study are the PVS»). — snippet, [Elbeblawi, Mining Revue 2016](https://www.upet.ro/miningrevue/Vol_22_2016/Issue_4/03%20Elbeblawi%20M.pdf), [Pires, IST Lisboa](https://fenix.tecnico.ulisboa.pt/downloadFile/844820067127950/Extended%20Abstract%20Maria%20Pires.pdf)
- **[seconda mano]** Un articolo di cava osserva che l'assunzione «that each of the three components belongs to separate longitudinal or transversal waves is obviously unrealistic». È un argomento contro il trattare L e T come onde fisicamente distinte. — snippet, risultati della ricerca «Quarry blast vibration monitoring methods» ([Pires](https://fenix.tecnico.ulisboa.pt/downloadFile/844820067127950/Extended%20Abstract%20Maria%20Pires.pdf))

### Inferences
- **[dedotto]** Regola pratica coerente con tutte le fonti lette:
  - con limite sul **picco di componente** (USBM, BS 7385-2, DIN 4150-3) si regredisce **PPVmax per evento**, cioè la maggiore delle tre, qualunque essa sia, e non una componente scelta prima (es. sempre la trasversale);
  - con limite in **PVS vera** (AS 2187 secondo la prassi) si regredisce la **PVS vera**, non la pseudo-somma;
  - se si dispone di una sola grandezza, la conversione va dichiarata e misurata sul sito. Un fattore fisso (1,1 o √3) è un'approssimazione, visto che nei dati il rapporto dipende dalla distanza.
- **[dedotto]** Fittare su una sola componente fissa è il caso peggiore: unisce la differenza di β fra componenti (fino a ~0,4–0,45 nel Bulletin 656) al fatto che la componente dominante cambia con la distanza e con il sito.

### Gaps
- Testo primario di AS 2187.2 e DIN 4150-3 non letto (sono a pagamento). Le loro definizioni qui sono di seconda mano.
- Nessuna linea guida ISEE o del fabbricante (Instantel, NOMIS) sulla scelta della grandezza da regredire è stata trovata o letta.
