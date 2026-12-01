# Consumo specifico (powder factor) nelle volate a gradino in cava, per tipo di roccia e abbattibilità

Legenda delle marcature: **[letto]** = testo primario aperto e letto da me (estratto il testo del PDF); **[seconda mano]** = numero preso da un estratto di ricerca o da una fonte che cita un'altra fonte, senza aver aperto l'originale; **[dedotto]** = calcolo o ragionamento mio.
Note di metodo: `WebFetch` funzionava, ma diversi siti hanno risposto 503/403 (leg.mn.gov, hsa.ie, core.ac.uk, ajol.info, Springer). Il manuale FHWA di Konya & Walter supera i 10 MB e non si è potuto aprire. Hustrulid, Atlas Copco/Epiroc, Sandvik, Persson-Holmberg-Lee e López Jimeno in originale **non sono stati aperti**.

Unità: 1 lb/yd³ = 0,5933 kg/m³ [dedotto, 0,4536 kg / 0,7646 m³].

---

## 1. Intervalli pubblicati di consumo specifico per tipo di roccia (calcare, dolomia, arenaria, marna/argillite, granito, basalto)

### Takeaway
L'unica tabella "da manuale di produttore" che ho letto (Dyno Nobel, 2015) dà, per le volate di produzione: duro 0,7–0,8; medio 0,4–0,5; tenero 0,25–0,35; molto tenero 0,15–0,25 kg/m³. È presentata come "prima stima in mancanza di dati migliori", **senza un esplosivo di riferimento dichiarato** nella tabella. Le altre fonti lette sono coerenti con questi intervalli: López Jimeno, ripreso da dispense, dà 250–550 g/m³ per fori da 65–165 mm; Ghose dà 0,2–0,8 kg/m³ con slurry. Konya invece sostiene che il consumo specifico non sia un parametro di progetto.

### Cited Findings
- **Dyno Nobel, "Surface Mining Products, Services and Reference Guide" (© Dyno Nobel Asia Pacific 2015), p. 50, "Rules of Thumb"** [letto]: *"These rules provide a first estimate in the absence of any better data."* Tabella *"Typical powder factors used in mass blasts"*, PF (kg/m³): **Hard 0.7 – 0.8; Medium 0.4 – 0.5; Soft 0.25 – 0.35; Very Soft 0.15 – 0.25**. Per le volate di presplitting e smooth blasting la tabella dà: Hard 0,6–0,9; Medium 0,4–0,5; Soft 0,2–0,3 kg/m³. La tabella **non nomina rocce e non nomina l'esplosivo**. — [Dyno Nobel 2015](https://www.dynonobel.com.au/siteassets/brochures/surface-mining-products-services-and-reference-guide.pdf)
- Stessa guida, p. 49 [letto]: *"PF (kg/m3) = Total explosives in the blast/volume of rock blasted (for kg/Tonne, divided by blasted tonnes T)"*; *"Energy factor = PF x RWS"*, *"RWS = AWS of explosive/AWS of ANFO"*. Il riferimento ANFO entra quindi solo tramite l'energy factor, non nella tabella del PF. — [Dyno Nobel 2015](https://www.dynonobel.com.au/siteassets/brochures/surface-mining-products-services-and-reference-guide.pdf)
- Stessa guida, p. 50 [letto], regole geometriche: *"Burden (B) = (25 to 40) x (D)"*; *"Spacing (S) = 1.15 x B"*; *"Sub drill = (3 to 15) x D"*; *"Stemming ≥ 20 x D or (0.7 – 1.2) x B"*; *"Blasthole diameter in mm ≤ 15 x Bench height (BH) in metres"*; *"Burden stiffness ratio = BH/B : 2 to 3.5 good fragmentation : > 3.5 very good fragmentation"*. — [Dyno Nobel 2015](https://www.dynonobel.com.au/siteassets/brochures/surface-mining-products-services-and-reference-guide.pdf)
- Stessa guida, p. 51, *"Properties of Typical Rock Types"* [letto]. Densità (t/m³) e resistenza a compressione monoassiale (MPa):

  | Roccia | Densità (t/m³) | UCS (MPa) |
  |---|---|---|
  | Basalto | 3,00 | 78–412 |
  | Dolerite | 2,80 | 290–500 |
  | Dolomia | 2,96 | 15–118 |
  | Granito | 2,72 | 100–275 |
  | Calcare | 2,64 | 10–245 |
  | Marmo | 2,48 | 50–200 |
  | Arenaria | 2,40 | 50–160 |
  | Argillite (shale) | 2,58 | 20–150 |
  | Quarzite | 2,50 | 85–350 |

  — [Dyno Nobel 2015](https://www.dynonobel.com.au/siteassets/brochures/surface-mining-products-services-and-reference-guide.pdf)
- **Esempi di roccia associati alle classi Dyno Nobel** [seconda mano, da un estratto di ricerca che attribuisce la tabella a "Dyno Nobel 2010"]: duro = *granito, dolerite, basalto duro* 0,70–0,80; medio = *gritstone, calcare duro* 0,40–0,50; tenero = *arenaria, argillite, calcare tenero* 0,25–0,35; molto tenero = *gesso/creta (chalk)* 0,15–0,25 kg/m³. Il PDF del 2010 ha risposto 503 e non l'ho potuto aprire; nella versione 2015 che ho letto gli esempi di roccia **non ci sono**. — [Dyno Nobel 2010 (copia leg.mn.gov, non aperta)](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf)
- **López Jimeno, metodo per volate in banco di piccolo diametro (65–165 mm)**, riportato in una dispensa ESPOL [letto la dispensa, seconda mano rispetto a Jimeno]: *"Los consumos específicos de explosivos varían entre 250 y 550 g/m3."* La stessa dispensa riporta la tabella 3.4.3.3, che dà i parametri geometrici in funzione della resistenza a compressione (MPa):

  | | Blanda <70 | Media 70–120 | Dura 120–180 | Muy dura >180 |
  |---|---|---|---|---|
  | Burden B | 39 D | 37 D | 35 D | 33 D |
  | Spaziatura S | 51 D | 47 D | 43 D | 38 D |
  | Borraggio T | 35 D | 34 D | 32 D | 30 D |
  | Sottoperforazione J | 10 D | 11 D | 12 D | 12 D |
  | Lunghezza carica di fondo | 30 D | 35 D | 40 D | 46 D |

  Altezza di banco consigliata: 8–10 m per fori da 65–90 mm e 10–15 m per fori da 100–150 mm. La dispensa aggiunge: *"la altura máxima aconsejada en minas y canteras es de 15 m y solo para aplicaciones especiales, como en voladuras para escollera, se deben alcanzar altura de 20m"*. L'esplosivo è a carica selettiva, ad alta densità e potenza sul fondo e a bassa densità in colonna, senza un riferimento ANFO esplicito. — [ESPOL, "Métodos de diseño de voladura"](https://dspace.espol.edu.ec/bitstream/123456789/6367/15/6.METODOS%20DE%20DISE%C3%91O%20DE%20VOLADURA.pdf)
- **Ghose (1988), tabella blastability index → powder factor**, ricavata da 12 miniere a cielo aperto (carbone) con **slurry a VOD 3800 m/s** [letto in Alipour et al. 2018 e in Dey & Sen 2003, seconda mano rispetto a Ghose]: BI 70–85 → 0,2–0,3; 60–70 → 0,3–0,5; 50–60 → 0,5–0,6; 40–50 → 0,6–0,7; 30–40 → 0,7–0,8 kg/m³. Il BI di Ghose cresce con la facilità d'abbattimento, quindi la sua scala è inversa rispetto a quella di Lilly. — [Alipour, Mokhtarian, Chehreghani, Periodica Polytechnica Civil Eng. 2018](https://pp.bme.hu/ci/article/download/11276/7938/33498); [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf)
- **Konya & Konya, Pit & Quarry, 17/04/2019** [letto]: nelle volate di superficie il PF *"will typically be stated as between 0.5 and 2.0 pounds per cu. yd."*, cioè 0,30–1,19 kg/m³ [conversione dedotta]. Gli autori **non danno intervalli per tipo di roccia**: per calcari, arenarie e graniti dicono che non esiste un intervallo stretto. Sostengono che il PF serva all'analisi dei costi e **non al progetto della volata**. Riportano variazioni di oltre il 140% cambiando i ritardi fra i fori, del 300% cambiando le facce libere e di oltre il 133% cambiando il numero di file. — [Pit & Quarry](https://www.pitandquarry.com/blasting-mechanics-material-properties-and-powder-factor/)
- **Esempio JKMRC, Hunter Valley (NSW), con ANFO** [letto in Dey & Sen, seconda mano]: rocce sedimentarie da 40–60 MPa e densità 2,42–2,51, con PF **0,16–0,24 kg/t = 0,39–0,61 kg/m³** a seconda dell'obiettivo (dragline, shovel, FEL) e dell'acqua. — [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf)
- **Definizione** [letto]: *"the weight of the explosive used divided by either the volume or weight of fragmented rock. Its units are lb/ton or lb/yd3, or in the metric system, kg/tonne or kg/m3."* — [Penn State MNG 230, 8.3.1 Bench Blasting](https://courses.ems.psu.edu/mng230/node/869)

### Inferences
- [dedotto] Gli intervalli del tool da verificare (0,25–0,40 / 0,40–0,55 / 0,55–0,80 kg/m³) sono **dentro l'inviluppo** della tabella Dyno Nobel: 0,25–0,35 / 0,4–0,5 / 0,7–0,8. Ci sono però due differenze. La fascia "media" del tool sale fino a 0,55, sopra lo 0,5 di Dyno. La fascia "dura" del tool parte da 0,55, mentre Dyno colloca il duro a 0,7–0,8: lo 0,5–0,7 resta scoperto in Dyno e il tool lo assegna al duro. Con Ghose il tool è coerente (0,2–0,8). Rispetto al Jimeno per piccolo diametro (0,25–0,55) la fascia dura del tool, fino a 0,80, è più alta.
- [dedotto] Nessuna tabella letta dichiara che i suoi valori siano **ANFO-equivalenti**. Dyno Nobel non indica l'esplosivo (introduce RWS solo per l'energy factor) e Ghose usa slurry. Chi scrive "ANFO-equivalente" deve convertire con RWS o RBS: il fattore ANFO-equivalente è PF × RWS/100.
- [dedotto] Le tabelle classificano per **classe di durezza o abbattibilità**, non per litotipo: il calcare compare sia come "duro/medio" sia come "tenero" (seconda mano). Il range di UCS del calcare nella tabella Dyno, 10–245 MPa, mostra che il litotipo da solo non determina la classe.

### Gaps
- Non ho potuto aprire le tabelle originali di ICI/Orica, Atlas Copco/Epiroc "Surface Drilling", Sandvik, Langefors & Kihlström, Persson-Holmberg-Lee, Hustrulid e del FHWA Konya & Walter (PDF oltre 10 MB). Per queste fonti non ho valori per litotipo.
- Non ho trovato valori distinti per dolomia, marna e basalto, se non gli esempi di classe di seconda mano.

---

## 2. Relazioni fra consumo specifico e proprietà della roccia (Lilly BI, Langefors c, Ashby, Kuz-Ram, energia)

### Takeaway
La relazione pubblicata di Lilly è **PF = 0,004 × BI in kg di ANFO per tonnellata**, non per m³, con BI = 0,5·(RMD+JPS+JPO+SGI+H). La costante di roccia di Langefors vale c = 0,4 kg/m³ "per il progetto" (c₀ = 0,17 kg/m³ nel granito cristallino). La relazione di Ashby è PF(ANFO) = 0,56·tan(φ+i)/∛(fratture/m) in kg/m³. Il fattore A di Cunningham deriva dal BI di Lilly ma **non è convertibile linearmente** in BI, perché il termine di durezza è definito su scale diverse.

### Cited Findings
- **Lilly (1986), "An empirical method of assessing rock mass blastability", AusIMM, pp. 89–92** [letto in Alipour et al. 2018, seconda mano rispetto a Lilly]:
  - `BI = 0.5 × (RMD + JPS + JPO + SGI + HD)`;
  - RMD: polverulento/friabile 10, a blocchi 20, totalmente massiccio 50;
  - JPS: ravvicinato (<0,1 m) 10, intermedio (0,1–1 m) 20, ampio (>1 m) 50;
  - JPO: orizzontale 10, immersione verso l'esterno del fronte 20, direzione normale al fronte 30, immersione verso l'interno 40;
  - SGI = 25·D − 50 (D in t/m³) per D > 2, oppure 0,05 × UCS (MPa);
  - H = durezza di Mohs, da 1 a 10.

  Gli autori scrivono: *"The PF (kg Anfo/ton) is equivalent to [0.004 × BI]."* Esempio: argillite ferruginosa tenera laminata, somma 46, BI = 23, PF = 0,092 kg/t. — [Alipour et al. 2018](https://pp.bme.hu/ci/article/download/11276/7938/33498)
- Dey & Sen (2003) [letto] riportano la stessa tabella Lilly e avvertono: *"To use Lilly's blastability Index it is required to establish a site specific relationship between this Blastability Index and the Powder Factor... either with the help of historical blast records or from trial blast results."* — [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf)
- Estratto di ricerca [seconda mano]: oltre a CE (kg ANFO/t) = 0,004×BI, una fonte riporta l'energy factor **FE (MJ/t) = 0,015 × BI**. — estratto da ricerca su "blastability index Lilly 0.004", fonte specifica non aperta ([es. Review of Characterization and Assessment of Rock Mass Blastability, ResearchGate](https://www.researchgate.net/publication/323303268_Review_of_Characterization_and_Assessment_of_Rock_Mass_Blastability_-_An_Update))
- **Langefors** [letto in Dey & Sen, seconda mano]: *"C 0 has a value of 0.17kg/m3 for crystalline granite ... and has value between 0.18 to 0.35 kg/m3 for other rocks. For blast designs, C = 0.4 kg/m3 is considered"*. La costante C vale 1,2 × C₀, cioè include un margine tecnico. Larson (1974): *"rock constant value (0.4 kg/m3) might vary upto ± 25%"*. Fraenkel (1954) definisce C con una prova su foro singolo da 33 mm, profondo 1,33 m, con gradino da 1 m. — [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf)
- **Formula di Langefors-Kihlström per il burden** [letto nella dispensa ESPOL]: `Bmax = (D/35.6)·((P·S)/(C·F·E/V))^½`, con D in mm, P = densità di carica in kg/dm³, S = potenza relativa in peso (da 1 a 1,4), F = fissità e E/V = rapporto spaziatura/burden. *"C : constante específica de la roca ... normalmente en voladuras a cielo abierto y rocas duras se toma C = 0.4"*. La correzione per burden piccoli è C' = C + 0,75 per B = 1,4–1,5 m e C' = 0,07/B + C per B < 1,4 m. — [ESPOL](https://dspace.espol.edu.ec/bitstream/123456789/6367/15/6.METODOS%20DE%20DISE%C3%91O%20DE%20VOLADURA.pdf)
- **Ashby (1977/1981), Bougainville Copper Mine** [letto in Dey & Sen, seconda mano]: *"the powder factor of rock with ANFO may be determined"* da `Powder Factor = 0.56 × Tan(φ + i) / ∛(fracture/meter)` kg/m³, con φ = angolo d'attrito e i = angolo di rugosità. Dalla disposizione del PDF la radice cubica della frequenza di fratturazione sta al **denominatore**. Un'altra review, ricevuta solo come estratto con OCR guastato, riporta la formula con un fattore di densità ρ in più. La forma esatta va controllata sull'originale di Ashby. — [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf); variante con ρ: [AJOL, Nigerian J. Technology (non aperto, 403)](https://ajol.info/index.php/njt/article/view/216226/203908)
- **Gupta et al. (1990)** [letto in Dey & Sen]: `Charge Factor = 0.278 × B^-0.407 × F^0.62` (kg/m³), con B = burden effettivo in m e F = indice di Protodyakonov. Un'altra relazione basata sull'indice di perforazione Ip: `CE (kg of ANFO/m3) = 1.124 × e^(-0.5727 Ip)`. — [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf)
- **Cunningham (1987)**, che adatta il BI di Lilly al rock factor A del Kuz-Ram [seconda mano, da estratti di ricerca]: `A = 0.06 · (RMD + JF + RDI + HF)`, con RDI = 0,025·ρ − 50 (ρ in kg/m³). Secondo un'altra fonte il termine JF diretto è un probabile errore di stampa, rimosso da Cunningham (2005), che introduce un fattore di condizione dei giunti (1, 1,5 o 2) moltiplicato per la spaziatura. A varia **da 0,8 a 22**, e il prefattore 0,06 è stato tarato sulla mediana. — [Sanchidrián & Ouchterlony 2017, Rock Mech Rock Eng (non aperto)](https://link.springer.com/article/10.1007/s00603-016-1131-9); [Wits, "Rock strength, brittleness and blast fragmentation" (non aperto)](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/Rock%20strength,%20brittleness%20and%20blast%20fragmentation.pdf)
- **Kuz-Ram, forma base** [seconda mano]: `xm = A · K^-0.8 · Q^(1/6)`, con K = powder factor in kg/m³, completata dal termine di potenza dell'esplosivo (115/E)^n con E = RWS (ANFO = 100). L'esponente n compare nelle fonti come 19/20 o 19/30 e **non l'ho verificato** sull'originale. — come sopra.
- **Approccio energetico**: la guida Dyno Nobel definisce l'energy factor = PF × RWS [letto, link sopra]. Il libro di Hustrulid, *Blasting Principles for Open Pit Mining*, **non l'ho aperto**.

### Inferences
- [dedotto] **Ordine di grandezza dell'intervallo Lilly convertito in m³.** Per un calcare a ρ = 2,64 t/m³ (densità Dyno), SGI = 25·2,64 − 50 = 16. Il BI minimo, ammasso polverulento con giunti ravvicinati orizzontali e H = 1, vale 0,5·(10+10+10+16+1) = 23,5, cioè 0,094 kg/t ≈ **0,25 kg/m³**. Il BI massimo, ammasso massiccio con giunti ampi immersi verso l'interno e H = 10, vale 83, cioè 0,332 kg/t ≈ **0,88 kg/m³**. L'intervallo intero di Lilly in m³, circa 0,25–0,88, coincide quasi con l'inviluppo del tool (0,25–0,80).
- [dedotto] **Conversione A ↔ BI: attenzione.** Con le stesse voci varrebbe A = 0,06·Σ e BI = 0,5·Σ, quindi A = 0,12·BI. In Cunningham però il termine di durezza HF è E/3 (GPa) oppure UCS/5 (MPa), a seconda della fonte di seconda mano, mentre in Lilly H è la scala di Mohs (1–10). Per una roccia da 100 MPa HF vale circa 20, contro un Mohs di circa 4–6. **Non si può quindi trasportare la soglia A ≤ 6 / 6–10 / > 10 su una soglia BI, né sulla formula 0,004·BI, con la sola costante 0,12.** Se lo si facesse ingenuamente, con PF ≈ A/30 kg/t, si otterrebbero per A = 6 circa 0,53 kg/m³ e per A = 10 circa 0,88 kg/m³ (ρ = 2,64), cioè valori più alti delle fasce del tool. Il risultato è però **inaffidabile per costruzione**, perché il termine HF gonfia A rispetto al BI. Un audit dovrebbe trattare la corrispondenza "A → fascia di PF" del tool come **convenzione propria**, non come relazione pubblicata.
- [dedotto] **Inversione del Kuz-Ram.** Fissati X50 obiettivo, A, Q ed E, si ottiene K = [A·Q^(1/6)·(115/E)^n / X50]^(1/0,8). Il PF ricavato così è quello che produce una data **mediana** di frammentazione, non un PF "raccomandato" per classe di roccia. È la via coerente per legare A al PF, ma dipende dalla carica per foro Q, quindi dal diametro.

### Gaps
- Non ho aperto il testo originale di Lilly (1986/1992) né quello di Cunningham (1987, 2005). Le tabelle delle voci e l'esponente del termine di potenza vanno verificati.
- Non ho trovato una tabella pubblicata con **valori tipici di A per litotipo** (per esempio "A = 7 medio, 10 duro, 13 molto duro"). Una ricerca mirata non ha restituito la fonte, quindi quei valori **non sono confermati**.
- L'approccio energetico di Hustrulid e il suo esempio di Kiruna non sono stati trovati in testo.

---

## 3. Dipendenza da diametro del foro, altezza del gradino e obiettivo di prodotto; pratica italiana (calcare per aggregati)

### Takeaway
Le fonti lette fanno scalare **la geometria** con il diametro (burden 25–40 D in Dyno, 33–39 D in Jimeno) e collegano l'altezza di banco al diametro. Una sola fonte, di seconda mano, afferma che il diametro grande **aumenta** il consumo specifico. Per l'Italia ho trovato solo casi singoli: in una cava di marna da cemento (Sasso Poiano, VA) la produzione su gradoni da 15 m usava 0,30–0,35 kg/m³, e il preminaggio ne usa 0,04–0,18. In un tema d'esame del PoliTo su calcare da 190 MPa il consumo minimo, ricavato da tiri di prova, è 0,19 kg/m³.

### Cited Findings
- Dyno Nobel [letto]: *"Blasthole diameter in mm ≤ 15 x Bench height (BH) in metres"*. Burden = 25–40 D. Rapporto di rigidità BH/B: 2–3,5 per una buona frammentazione, oltre 3,5 per una frammentazione molto buona. — [Dyno Nobel 2015](https://www.dynonobel.com.au/siteassets/brochures/surface-mining-products-services-and-reference-guide.pdf)
- Jimeno, riportato da ESPOL [letto]: altezza di banco 8–10 m per fori da 65–90 mm e 10–15 m per 100–150 mm. Per le volate da *escollera* (scogliera) si arriva a 20 m. Il consumo di 250–550 g/m³ è riferito al **piccolo diametro, 65–165 mm**. — [ESPOL](https://dspace.espol.edu.ec/bitstream/123456789/6367/15/6.METODOS%20DE%20DISE%C3%91O%20DE%20VOLADURA.pdf)
- [seconda mano, estratto] Dispense UNICAN: *"el diámetro grande aumenta el consumo específico y el retacado requerido"*; per rocce tenere (<1000 kg/cm²) il consumo specifico è inferiore a 200 g/m³. Il PDF ha risposto 503 e non l'ho aperto. — [UNICAN, Bloque III](https://ocw.unican.es/pluginfile.php/2194/course/section/2056/BLOQUE-III.pdf)
- Konya & Konya [letto]: il PF varia con il tipo di roccia, la struttura, la configurazione, i ritardi, l'altezza del gradino e il borraggio. Fra i fattori elencati l'articolo **non** cita il diametro. — [Pit & Quarry 2019](https://www.pitandquarry.com/blasting-mechanics-material-properties-and-powder-factor/)
- **Cardu, Deangeli, Martinelli, GEAM 159(1), 2020, pp. 26–32** [letto]: miniera di **marna da cemento** di Sasso Poiano (VA), non calcare. Tab. 1 dell'articolo:

  | Periodo | Altezza gradino | Tipo di volata | Maglia | P.F. | CPD |
  |---|---|---|---|---|---|
  | 1950–1980 | 15 m | produzione | n/d | 0,30–0,35 kg/m³ | 30–40 kg |
  | 1980–1990 | 5 m | preminaggio | 4×5 m | 0,04 kg/m³ | 5 kg |
  | 1990–2016 | 5 m | preminaggio | 2,5×2,7 m | 0,12 kg/m³ | 7 kg |
  | 2016–2018 | 5 m | preminaggio | 2×2 m | 0,18 kg/m³ | 7 kg |

  Nelle volate di prova i valori sono 0,13 e 0,135 kg/m³, mentre il piano proposto prevede 0,18 kg/m³ con CPD di 21 kg. Il basso consumo è imposto dai vincoli di vibrazione: l'obiettivo è pre-fratturare l'ammasso per lo scavo con escavatore, non produrre direttamente. — [Cardu et al. 2020, IRIS PoliTo](https://iris.polito.it/bitstream/11583/2852525/1/IndaginiGEAM_159_2020_026_CARDU.pdf)
- **Esame di Stato PoliTo 2010, Tema 1** [letto], un esercizio didattico e non un dato di campo: cava di calcare di monte per cementificio con C₀ = 190 MPa, E = 70.000 MPa e γ = 2,65 t/m³. Fori da 65 mm, emulsione, CPD massima 15 kg, frantoio con bocca da 0,7 m. *"Il consumo specifico minimo di esplosivo in cava è risultato, da tiri di prova, pari a 0.19 kg/m3."* — [PoliTo, Esame di Stato 2010](https://digit.biblio.polito.it/1785/16/prat38s_01.pdf)
- Obiettivo di prodotto [letto in Dey & Sen, esempio JKMRC con ANFO]: a parità di roccia il PF passa da 0,18 a 0,24 kg/t (0,44 → 0,61 kg/m³) quando si aggiunge il cast blasting, e da 0,17 a 0,21 kg/t con l'acqua. Il modello aggiunge il 2% di PF per ogni unità d'acqua sopra 1 e ±1% per ogni unità di modificatore sopra o sotto 5. — [Dey & Sen 2003](http://dspace.nitrkl.ac.in/dspace/bitstream/2080/403/1/kdy2.pdf)

### Inferences
- [dedotto] Se la geometria è in similitudine, con B e S proporzionali a D, carica lineare proporzionale a D² e borraggio proporzionale a D, il PF **nel tratto carico** non dipende dal diametro. Il PF **medio** del gradino dipende invece dalla frazione non carica, borraggio più sottoperforazione, rispetto all'altezza del banco. Con H fisso e D crescente cresce la frazione di borraggio: per mantenere la frammentazione si alza la carica di fondo o si stringe la maglia. Questo è coerente con l'affermazione UNICAN che il grande diametro aumenta il consumo. Un tool che dà il PF solo in funzione della roccia ignora quindi un fattore del secondo ordine legato a D/H.
- [dedotto] Le fasce del tool per la roccia "facile" (0,25–0,40) sono **coerenti** con il caso italiano di produzione su marna (0,30–0,35) e con il calcare d'esame (minimo 0,19, quindi sopra il minimo). Il preminaggio (0,04–0,18) è un'altra famiglia di volata e non andrebbe confrontato con quelle fasce.
- [dedotto] Per escollera e blocchi ornamentali non ho numeri. Tipicamente si usano consumi minori e maglie diverse per preservare i blocchi, ma è una deduzione senza fonte e va marcata così.

### Gaps
- Non ho trovato valori pubblicati di PF per escollera o per pietra ornamentale.
- Non ho trovato una fonte di pratica italiana sul **calcare per aggregati** con dati di campo; ci sono solo l'esercizio d'esame e il caso della marna. Le tesi PoliTo emerse dalla ricerca (webthesis 8917, 13776, 15642) non sono state aperte.
- Non ho trovato in testo letto una relazione quantitativa pubblicata fra PF e diametro.

---

## 4. Consumo specifico per m³ e per tonnellata: conversione

### Takeaway
PF (kg/t) = PF (kg/m³) / ρ (t/m³), dove ρ è la densità **in posto** (solid density). Lilly è espresso in kg ANFO/t, mentre Dyno Nobel, Langefors, Ashby, Ghose e Jimeno sono in kg/m³. Confondere le due unità sposta il valore di un fattore 2,4–3.

### Cited Findings
- Dyno Nobel [letto]: *"Blasted tonnes (T) = V x Density of rock in t/m3"*; PF in kg/t si ottiene dividendo per le tonnellate abbattute. — [Dyno Nobel 2015](https://www.dynonobel.com.au/siteassets/brochures/surface-mining-products-services-and-reference-guide.pdf)
- Penn State [letto]: la densità della roccia entra solo quando il PF è espresso per peso (*"multiply this volume by the density of the rock"*). — [Penn State MNG 230](https://courses.ems.psu.edu/mng230/node/869)
- Estratto di ricerca [seconda mano]: *"Ghose's related index uses kg/m³ rather than kg/t, so don't mix the two."* — [Alipour et al. 2018](https://pp.bme.hu/ci/article/download/11276/7938/33498)

### Inferences
- [dedotto] Le fasce del tool convertite in kg/t con le densità Dyno (arenaria 2,40; calcare 2,64; granito 2,72; basalto 3,00):

  | kg/m³ | arenaria 2,40 | calcare 2,64 | granito 2,72 | basalto 3,00 |
  |---|---|---|---|---|
  | 0,25 | 0,104 | 0,095 | 0,092 | 0,083 |
  | 0,40 | 0,167 | 0,152 | 0,147 | 0,133 |
  | 0,55 | 0,229 | 0,208 | 0,202 | 0,183 |
  | 0,80 | 0,333 | 0,303 | 0,294 | 0,267 |

  Questi valori stanno dentro l'intervallo di Lilly, 0,094–0,332 kg/t per BI da 23,5 a 83 (vedi sezione 2), e nell'ordine dei valori JKMRC (0,16–0,24 kg/t).
- [dedotto] Per l'equivalenza ANFO: PF_ANFO-eq = PF_prodotto × RWS_prodotto/RWS_ANFO, come pesi, oppure si usa RBS per i volumi di foro. Le emulsioni ad alta densità hanno spesso un RWS diverso da 100. Una tabella "ANFO-equivalente" deve dichiarare quale delle due conversioni usa.

### Gaps
- Nessuna fonte letta specifica se le tabelle per classe di roccia usino la densità in banco o quella del materiale sciolto. Il buon senso indica la densità in posto ("volume of rock blasted" in banco), ma non è dichiarato.
