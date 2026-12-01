# Modelli predittivi della frammentazione da volata (Kuz-Ram, Kuz-Ram modificato 2005, KCO/Swebrec, CZM/TCM, xP-frag) — equazioni, parametri, validità, accuratezza misurata

Legenda delle marcature: **[letto]** = testo primario aperto e letto in questa ricerca (PDF estratto con `pdftotext`); **[seconda mano]** = da snippet di ricerca, abstract o citazione in un altro articolo; **[dedotto]** = mio ragionamento o calcolo, non scritto in una fonte.
Fonte primaria principale aperta: Cunningham C.V.B. (2005), *The Kuz-Ram fragmentation model – 20 years on*, Brighton Conference Proceedings 2005, EFEE, pp. 201–210 — PDF ospitato da Wits ([Wits PDF](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)). NON sono riuscito ad aprire: Cunningham 1983 e 1987 (testi originali), Ouchterlony 2005 sulla Swebrec (diva-portal rispondeva 503 a tre tentativi), Ouchterlony & Sanchidrián 2019 (ScienceDirect 403), Sanchidrián & Ouchterlony 2017 (oa.upm.es 403, Springer chiede l'accesso). Tutto quello che viene da quei lavori è quindi [seconda mano].

## Domanda 1 — Kuz-Ram (Cunningham 1983/1987) e Kuz-Ram modificato (Cunningham 2005): equazioni esatte, unità, fattore di roccia A

### Takeaway
Nella versione che Cunningham stesso ripubblica nel 2005, la dimensione centrale è `xm = A·K^-0,8·Q^(1/6)·(115/RWS)^(19/20)` in **cm**, con K in kg/m³ e Q in kg per foro; la versione 2005 aggiunge un fattore di ritardo `AT`, un fattore correttivo `C(A)` e un nuovo indice n con un termine di dispersione dei ritardi `ns`, tetti sui rapporti geometrici e un termine di durezza `(A/6)^0,3`. L'esponente sul termine RWS è **19/20** in Cunningham 2005, ma altre fonti usano **19/30** (forma di Kuznetsov), e la differenza va verificata sugli originali 1983/1987. Il testo 2005 contiene almeno due incoerenze interne che chi verifica un'implementazione deve conoscere (salto discontinuo nel fattore di ritardo; tabella B/d).

### Cited Findings

**Equazioni "classiche" (1987) come ripubblicate dall'autore nel 2005 [letto]** — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf):
- Eq. (1), «adapted Kuznetsov equation»: `xm = A·K^–0.8·Q^1/6·(115/RWS)^19/20`. Definizioni testuali: xm = «mean particle size, cm»; A = rock factor «varying between 0.8 and 22, depending on hardness and structure»; K = powder factor, «kg explosive per cubic metre of rock»; Q = «mass of explosive in the hole, kg»; RWS = «weight strength relative to ANFO, 115 being the RWS of TNT».
- Eq. (2), «adapted Rosin–Rammler equation»: `Rx = exp[–0.693·(x/xm)^n]`, con Rx = «mass fraction retained on screen opening x»; n = «uniformity index, usually between 0.7 and 2». (Il coefficiente 0,693 = ln 2 fa sì che xm sia di fatto il **passante al 50%**, cioè la mediana, non la media — vedi sotto la correzione di Spathis.)
- Eq. (3), indice di uniformità 1987 (ricostruito dall'estrazione del PDF, la cui impaginazione delle formule è a più righe): `n = (2.2 – 14B/d)·√[(1 + S/B)/2]·(1 – W/B)·(abs(BCL – CCL)/L + 0.1)^0.1·(L/H)`. Unità dichiarate: B = burden, m; S = spacing, m; **d = diametro del foro, mm**; W = «standard deviation of drilling precision, m»; L = charge length, m; BCL = bottom charge length, m; CCL = column charge length, m; H = bench height, m.
- L'autore scrive che il modello «has not been seriously changed since the 1987 publication» e che «there is still no modification for energy partitioning: explosive weight strength is the only input».

**Fattore di roccia A (versione 2005) [letto]** — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf):
- Eq. (4): `A = 0.06·(RMD + RDI + HF)`; RMD = rock mass description, RDI = density influence, HF = hardness factor. **JF non è un addendo separato**: entra *come valore di RMD* quando la roccia è a giunti verticali.
- RMD: «powdery/friable = 10; massive formation (joints further apart than blasthole) = 50; vertically jointed – derive jointed rock factor (JF)».
- Eq. (5): `JF = (JCF × JPS) + JPA`.
- JCF (joint condition factor): Tight joints 1; Relaxed joints 1,5; Gouge-filled joints 2,0.
- Eq. (6), «reduced pattern»: `P = (B × S)^0.5`, B e S in m.
- JPS (testuale 2005): spaziatura giunti < 0,1 m → JPS = 10; 0,1–0,3 m → 20; «0.3 m to 95% of P» → **80**; «> P» → **50**. L'autore avverte che se spaziatura e P sono entrambi < 0,3 m, o P < 1 m, l'algoritmo «could produce strange results», e che il legame con la dimensione massima dell'oversize dell'originale è stato tolto.
- JPA (vertical joint plane angle), 2005: Dip out of face **40**; Strike out of face **30**; Dip into face **20**. «'Dip' here means a steep dip, >30°. 'Out of face' means that extension of the joint plane from the vertical face will be upwards. This is a change from the 1987 paper» (citando Singh & Sastry 1987).
- HF (hardness factor): «If Y < 50, HF = Y/3; If Y > 50, HF = UCS/5», con Y = modulo elastico in GPa e UCS in MPa.
- RDI: nel testo 2005 è solo nominato («density influence»); la formula non compare nel testo estratto. La forma `RDI = 0.025·ρ – 50` (ρ in kg/m³) è riportata da [Mutinda et al. 2021, SAIMM vol. 121 n. 3](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) [letto] e da [Symmetry 2024, 16(8), 979](https://www.mdpi.com/2073-8994/16/8/979) [letto], entrambi come fonti secondarie.
- Eq. (7): `A = 0.06·(RMD + RDI + HF)·C(A)`; «The correction factor C(A) would normally be well within the range 0.5–2». È un moltiplicatore di calibrazione da usare se «preliminary runs against known results indicate that the rock factor needs to be changed».

**Discordanza sulle tabelle JPS/JPA fra fonti** — [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) [letto] scrive: JPS = 10 (Sj < 0,1 m), 20 (0,1–0,3 m), **50** (0,3–0,95√BS), **80** (Sj > √BS); JPA = **20** per giunti che immergono fuori dal fronte, 30 per direzione perpendicolare, **40** per giunti che immergono dentro il fronte. Sono **i valori invertiti** rispetto al testo di Cunningham 2005 (80/50 e 40/20). Cunningham 2005 dichiara esplicitamente che i valori JPA sono cambiati rispetto al 1987: quindi la tabella di Mutinda è probabilmente quella del 1987 (o un errore di trascrizione) — **[dedotto]**.

**Kuz-Ram modificato 2005: ritardo, dispersione, nuovo n [letto]** — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf):
- Eq. (8), ritardo fra fori per la massima frammentazione: `Tmax = (15.6/Cx)·B` [ms], con «the scaling factor is 15.6 = 3 ms/m × 5.2 km/s; B is the hole burden, m; and Cx is the longitudinal velocity, km/s». Base: ritardi ottimi di 3–6 ms per metro di burden (Bergmann et al. 1974, Winzer et al. 1979); granito di Bergmann con Cp = 5,2 km/s.
- Eq. (9a), per T/Tmax fra 0 e 1: `At = 0.66(T/Tmax)^3 – 0.13(T/Tmax)^2 – 1.58(T/Tmax) + 2.1`.
- Eq. (9b), per valori maggiori: `At = 0.9 + 0.1(T/Tmax – 1)`. «The output is a timing factor At, which is applied to Equation 1 as a multiplier».
- L'autore stesso: «It would be misleading to include this curve in a model that purported to provide precise prediction of fragmentation, but this the Kuz–Ram model does not do» — è un mezzo per esplorare **variazioni relative**.
- Eq. (10), rapporto di dispersione: `Rs = Tr/Tx = 6σt/Tx`, con Tr = «range of delay scatter for initiation system, ms», Tx = «desired delay between holes, ms», σt = deviazione standard del sistema di innesco, ms.
- Eq. (11): `ns = 0.206 + (1 – Rs/4)^0.8`. «Adopting low scatter delays would increase uniformity by up to 20%»; i ritardi pirotecnici vengono assunti con Rs ≈ 1.
- Eq. (12): `F(A) = (A/6)^0.3` — «fragmentation is intrinsically more uniform in harder rocks… taking 6 as the 'neutral' position».
- Tetti: «The S/B function is now capped so that, if it increases beyond 1.5, the n factor will not exceed 1.12, while if S/B falls below 0.5, the factor will not fall beneath 0.92»; «the burden/diameter expression has been capped between 25 and 35 diameters»; il termine BCL/CCL «has been removed owing to the complexity of expressing the effect meaningfully».
- Tabella 1 (parametro · f( ) · campo · campo di f): S/B · [(1+x)/2]^0,5 · 0,7–1,5 · 0,92–1,12; 30B/d · (2 – x)^0,5 · 24–36 · 1,2–0,9; W/B · 1 – x · 0–0,5B · 1–0,5; L/H · x^0,3 · 0,2–1 · 0,62–1; A · (x/6)^0,3 · 0,8–21 · 0,5–1,45; Scatter ratio · ns · 0–1,6 · 0,87–1,21. (Gli esponenti 0,5 sono ricostruiti dai campi di f, che tornano: (1,7/2)^0,5 = 0,92 e (2,5/2)^0,5 = 1,12 — **[dedotto]**.)
- Eq. (13): `xm = A·AT·K^–0.8·Q^1/6·(115/RWS)^19/20·C(A)`.
- Eq. (14), come estratta: `n = ns·√(2 – 30B/d)·√[(1 + S/B)/2]·(1 – W/B)·(L/H)^0.3·C(n)`. C(n) è il correttivo di calibrazione dell'uniformità («to overlay the above inputs and enable estimation of the effects of changes from a common base»).
- Esempio dell'autore (Fig. 6): stessa geometria e stesso powder factor, pirotecnici a 25 ms contro elettronici a 9 ms → xm più piccolo, uniformità migliore, «virtual elimination of material in excess of 1 m, and a significant decrease in 1 mm fine material» — curva **simulata**, non misurata.

**Esponente RWS: 19/20 o 19/30**
- 19/20 in Cunningham 2005, eq. (1) e (13) [letto] — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf).
- 19/30 in [Symmetry 2024](https://www.mdpi.com/2073-8994/16/8/979) [letto, fonte secondaria]: `X50 = A·(Vo/Qe)^0.8·Qe^(1/6)·(S_ANFO/115)^(19/30)`, attribuito a Kuznetsov 1973 con la correzione ANFO (testo dell'articolo parzialmente illeggibile, l'estrattore segnala di verificare sul PDF). Nota: lì il rapporto è scritto `S_ANFO/115`, cioè **rovesciato** rispetto a `115/RWS` di Cunningham — con esponente positivo sarebbe fisicamente al contrario (esplosivo più forte → frammenti più grossi); con la convenzione `(E/115)^(-19/30)` torna — **[dedotto]**, possibile errore di trascrizione dell'articolo.

**Media o mediana (correzione di Spathis)** — Cunningham 2005 [letto]: «Spathis (2004)… noticed that this author's use of the x50 term from Kuznetsov was at odds with the definition of the Rosin–Rammler 50% passing term, and that, for low values of n, there is a large deviation between the values. When corrected, the fines fraction in Kuz–Ram was considerably increased, which again improved the model.» Un lavoro successivo rileva che le tre versioni del Kuz-Ram «are de facto based on the median fragment size x50, even if the term mean is used» [seconda mano, snippet] — [Pure Leoben, "the median versus the mean fragment size…"](https://pure.unileoben.ac.at/en/publications/the-median-versus-the-mean-fragment-size-and-other-issues-with-th/).

**"Moltiplicatore 0,073"** — [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) [letto] scrive che il Kuz-Ram modificato del 2005 applica «a 0.073 multiplier» all'equazione di Kuznetsov (citando Gheibie et al. 2009). Nel testo di Cunningham 2005 **non c'è** nessun 0,073 [letto]. Origine non verificata.

**Limiti dichiarati dall'autore** [letto] — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf): «the model is less about precision than about guidance»; «a fragmentation model needs to conform with trends rather than absolutes»; pericolo che utenti inesperti la spingano «beyond its proper range of application»; l'equazione di uniformità «in particular needs to be viewed with caution»; parametri non considerati: struttura della roccia, dimensioni della volata (fori per fila, numero di file), borraggio/sottoperforazione, ritardi e precisione, VoD, decking, effetti di bordo.

### Inferences
- **[dedotto] Discontinuità nel fattore di ritardo.** Con i coefficienti come estratti dal PDF, l'eq. (9a) vale 2,1 a T = 0, ha il minimo ≈ 1,047 a T/Tmax ≈ 0,96 e vale **1,05 a T = Tmax**, mentre l'eq. (9b) vale **0,90** a T = Tmax: c'è un **salto del 15% proprio nel punto di ottimo**, e (9a) non scende mai sotto ~1,05. O il testo ha un refuso nei coefficienti (l'estrazione delle formule da PDF può perdere segni/esponenti), o la curva è davvero discontinua. Un'implementazione che usa (9a)/(9b) va confrontata con la Fig. 2 dell'articolo prima di fidarsene; il comportamento atteso dal testo è: «the degree of fragmentation rapidly attains a maximum, then gradually deteriorates as delay increases».
- **[dedotto] Incoerenza nella Tabella 1 (B/d).** Con B in m e d in mm, `(2 – 30B/d)^0,5` vale 1,13 per B = 24 diametri e 0,96 per 36 diametri (1,12 e 0,98 per 25 e 35), non «1,2–0,9» come in tabella; e il testo dice «capped between 25 and 35» mentre la tabella dice 24–36. Un controllo di un'implementazione dovrebbe dichiarare quale delle due ha scelto.
- **[dedotto] Il termine F(A) = (A/6)^0,3 compare nel testo e in Tabella 1 ma non è visibile nell'eq. (14) estratta.** Non so se sia un difetto dell'estrazione o della stampa; un'implementazione può includerlo o no, e deve dirlo.
- **[dedotto] ns è "neutro" a Rs = 1**: 0,206 + 0,75^0,8 = 1,0004; a Rs = 0 vale 1,206 (+20%) e a Rs = 1,6 vale 0,871 — coerente con la Tabella 1 e con «up to 20%».
- **[dedotto] Correzione media→mediana.** Per una Rosin-Rammler con parametro di scala xc: media = xc·Γ(1+1/n), mediana = xc·(ln2)^(1/n). Se l'equazione di Kuznetsov desse la *media*, la mediana sarebbe `x50 = xm·(ln2)^(1/n)/Γ(1+1/n)`: fattore 0,468 per n = 0,7; 0,693 per n = 1; 0,868 per n = 1,5; 0,939 per n = 2. Quindi a n basso la differenza è enorme, come dice Cunningham. Questa è la forma del correttivo che in letteratura viene chiamato g(n) nel modello KCO — ma la forma esatta di g(n) in Ouchterlony 2005 **non l'ho letta** (vedi Gaps).
- Chi verifica un'implementazione deve controllare almeno: (a) unità di d (mm) e di B (m) nel termine B/d; (b) se A somma JF *in più* a RMD (doppio conteggio: la forma «0,06(RMD+JF+RDI+HF)» che circola non è quella dell'autore 2005); (c) quale esponente RWS (19/20 o 19/30) e in quale verso; (d) se la curva usa 0,693 (mediana) o no.

### Gaps
- Testi originali Cunningham 1983 (Luleå, pp. 439–454) e 1987 (Keystone, pp. 475–487) non aperti: non posso confermare quale esponente RWS usasse il 1983 né la tabella JPS/JPA del 1987. Lilly 1986 (indice di brillabilità BI e la relazione A = 0,12·BI che circola) non verificato.
- La formula di RDI non è nel testo 2005 estratto; l'ho solo da due fonti secondarie concordi.
- Origine del «moltiplicatore 0,073»: non trovata.

## Domanda 2 — Modello KCO e funzione Swebrec (Ouchterlony 2005, 2009; Ouchterlony & Sanchidrián 2019)

### Takeaway
Il KCO sostituisce la Rosin-Rammler del Kuz-Ram con la funzione Swebrec a tre parametri (x50, xmax, b), che ha una dimensione massima finita e segue meglio la parte fine della curva. Il legame b–n più citato è `b = 2·ln2·ln(xmax/x50)·n`, e l'ho verificato derivandolo (pendenze uguali a x50); le rese testuali in letteratura sono ambigue (alcune lo stampano come potenza).

### Cited Findings
- La Swebrec ha tre parametri, xmax, x50 e l'esponente di ondulazione b; Ouchterlony (2005) propose di sostituire la RR nel Kuz-Ram, creando il modello KCO (Kuznetsov–Cunningham–Ouchterlony) [seconda mano, snippet] — [Springer RMRE 2023, s00603-023-03496-9](https://link.springer.com/article/10.1007/s00603-023-03496-9); [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004) [letto].
- Forma cumulativa: `P(x) = 1 / {1 + [ln(xmax/x) / ln(xmax/x50)]^b}`, per 0 < x ≤ xmax [seconda mano, snippet] — [Ouchterlony 2005 su DiVA (non aperto, 503)](https://www.diva-portal.org/smash/get/diva2:983449/FULLTEXT01.pdf); stessa forma in [Symmetry 2024, eq. 10](https://www.mdpi.com/2073-8994/16/8/979) [letto].
- Legame b–n: «b = [2 ln2 × ln(xmax/x50)]·n» nel preprint CIM (eq. 21) e in un altro testo; un'altra estrazione lo rende come frazione; la posizione di esponenti/frazioni è ambigua in tutte le rese viste [seconda mano, snippet] — [engrXiv CIM preprint](https://engrxiv.org/preprint/download/1032/2176/1564) (non aperto, 502).
- Relazione empirica approssimata alternativa: `b ≅ 2·[ln(xmax/x50)]^0.39` (eq. 19c di una review) [seconda mano, snippet]; valori tipici di xmax/x50 nelle volate fra 5 e 30 [seconda mano, snippet] — stessi risultati di ricerca ([DiVA 1011151](https://www.diva-portal.org/smash/get/diva2:1011151/FULLTEXT01.pdf), non aperto).
- Perché b dovrebbe essere costante: per rispettare le proprietà del «fragmentation–energy fan» b deve essere costante; il rapporto originale sulla Swebrec (Ouchterlony 2003) non lo indicava [seconda mano, snippet] — [Springer RMRE 2023](https://link.springer.com/article/10.1007/s00603-023-03496-9).
- Scelta di xmax nel KCO: «XMax is the minimum (in-situ block size; S or B)» [letto, fonte secondaria] — [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004); stessa fonte cita una forma alternativa di b (Choudhary & Gupta 2012) basata su «DbMax» e «Db50» come suggerito da Ouchterlony (2005) — le equazioni sono immagini e non le ho lette.
- Perché la Swebrec va meglio sui fini: la RR «usually severely underestimates the amount of fines in a muck pile and it has no largest block size»; la Swebrec aumenta il potere predittivo del Kuz-Ram «particularly in the finer ranges» [seconda mano, snippet] — [Springer RMRE 2023](https://link.springer.com/article/10.1007/s00603-023-03496-9). Cunningham 2005 [letto]: Ouchterlony «introduces the more adaptable Swebrec function, which is able to define fines better».
- Ouchterlony & Sanchidrián 2019, «A review of development of better prediction equations for blast fragmentation», J. Rock Mech. Geotech. Eng. 11(5):1094–1109, DOI 10.1016/j.jrmge.2019.03.001: rassegna su Kuz-Ram e i suoi errori, USBM, Chung & Katsabanis, CZM del JKMRC, KCO, e chiude con il «fragmentation-energy fan»; arriva a due modelli, uno dei quali è xP-frag, basato su analisi dimensionale e **169 serie di dati di setacciatura** da volate in scala piena e mezza scala [seconda mano, snippet] — [Pure Leoben](https://pure.unileoben.ac.at/en/publications/a-review-of-development-of-better-prediction-equations-for-blast-/).
- Prova pratica del confronto RR/KCO su una volata di calcare (WipFrag, 4 regioni d'immagine, una volata sola) [letto] — [Symmetry 2024, Tab. 2](https://www.mdpi.com/2073-8994/16/8/979): passante a 0,64 cm: WipFrag 0,00% / Kuz-Ram 0,69% / KCO 3,16%; a 3,81 cm: 2,30 / 6,49 / 9,72; a 40,64 cm: 75,47 / 73,96 / 76,79; a 81,28 cm: 93,57 / 96,07 / 99,07. Il KCO dà **più fini** della RR a ogni taglia fine; l'immagine ne dà meno di entrambi (gli autori lo attribuiscono alla risoluzione, non provato).

### Inferences
- **[dedotto] Verifica della forma di b.** Pendenza in coordinate log a x50: per la RR `P = 1 – exp[–ln2·(x/x50)^n]` vale `dP/dlnx = n·ln2/2`; per la Swebrec, con L = ln(xmax/x50), vale `dP/dlnx = b/(4L)`. Uguagliandole: **`b = 2·ln2·ln(xmax/x50)·n`** — prodotto, non potenza. Quindi la resa «[2 ln2 · ln(xmax/x50)]^n» è un errore di impaginazione. Controllo numerico: l'esempio di Symmetry 2024 (xmax = 107,4; x50 = 24,1; n = 1,27) dà con questa formula **2,63**; l'articolo stampa 2,77 — scarto non spiegato.
- [dedotto] Con questa scelta di b, KCO e RR hanno la **stessa mediana e la stessa pendenza** a x50 e differiscono solo nelle code: più fini e un tetto xmax. Un'implementazione KCO che non rispetta questo raccordo non è il KCO di Ouchterlony.

### Gaps
- Non ho letto Ouchterlony 2005 né 2009 né la review 2019: mancano l'equazione esatta del correttivo g(n) del KCO, l'esponente RWS usato nel KCO, la forma «estesa» della Swebrec (5 parametri) e le statistiche di adattamento RR contro Swebrec sulle serie setacciate.

## Domanda 3 — xmax, fini, Crush Zone Model (JKMRC) e Two Component Model (Djordjevic 1999)

### Takeaway
Fra i difetti del Kuz-Ram l'autore stesso mette al primo posto i fini. CZM e TCM li correggono aggiungendo una seconda popolazione di fini generata nella zona frantumata attorno al foro. Ma esperimenti successivi in scala modello mettono in dubbio che i fini nascano soprattutto lì. Non ho trovato un numero di letteratura su *quanto* il Kuz-Ram sottostimi i fini.

### Cited Findings
- «The main deficiency of Kuz–Ram modelling has been in the area of estimating fines»; Djordjevic (1999) «attributes the excess of fines to the crush zone around each blasthole, and introduces a term to incorporate this ratio into the Kuz–Ram model» [letto] — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf).
- Cunningham 2005 [letto]: con ritardi più precisi «the fines could actually increase in spite of the uniformity being greater», e cita una cava del Capo che ha aumentato la sabbia prodotta con gli elettronici (Cunningham et al. 1998).
- CZM (Kanchibotla, Valery & Morrell 1999): due funzioni Rosin-Rammler, una per i fini e una per la parte grossa; il raggio della zona frantumata è la distanza a cui lo sforzo radiale scende sotto la resistenza a compressione, con una formula che scala il raggio del foro con la radice quadrata del rapporto pressione di detonazione / resistenza a compressione [seconda mano, snippet] — [ResearchGate, schema del Crushed Zone Approach](https://www.researchgate.net/figure/Schematic-of-the-Crushed-Zone-Approach_fig1_43485871); [SAIMM 2016, «A modified model to calculate the size of the crushed zone»](https://scielo.org.za/pdf/jsaimm/v116n5/09.pdf) (non aperto).
- Disaccordo sulla zona frantumata: secondo alcuni la formula di Kanchibotla sovrastima il raggio, anche per alcune emulsioni [seconda mano, snippet] — stessi risultati di ricerca.
- «Common fixes of the Kuz-Ram model's fines issue are fragmentation models where the fines are mainly generated in a crushed zone around a blast hole. This is contradicted by careful model blasting tests» [seconda mano, snippet] — [Springer RMRE 2016, s00603-016-1094-x](https://link.springer.com/article/10.1007/s00603-016-1094-x).
- Kuz-Ram e CZM mostrano una **distorsione sistematica negativa** nella previsione delle taglie [seconda mano, snippet riferito a Sanchidrián & Ouchterlony 2017] — [author version UPM](https://oa.upm.es/50716/1/INVE_MEM_2017_276377.pdf) (403, non aperto).

### Inferences
- [dedotto] La RR non ha un massimo finito; un'implementazione Kuz-Ram che stampa un «xmax» o una percentuale di blocchi oltre una soglia lo deriva da un percentile (es. x95/x99) o da un tetto geometrico (min(S, B, blocco in situ) come nel KCO): va dichiarato quale.

### Gaps
- Equazioni esatte del CZM (raggio di frantumazione, taglia di separazione fini/grossi, n dei fini) e del TCM di Djordjevic: non lette.
- Nessun numero trovato su *quanto* il Kuz-Ram sottostimi i fini (es. passante a 1 mm previsto contro misurato).

## Domanda 4 — Accuratezza misurata (previsto contro misurato)

### Takeaway
L'unico dato di accuratezza su un campione grande che ho trovato (Sanchidrián & Ouchterlony 2017, setacciatura) dà per Kuz-Ram e CZM un errore relativo con distorsione negativa e scarto interquartile di circa **–75% / +50%**, cioè errori di un fattore 2 o più sono normali. Il modello xP-frag scende a ~20% di errore atteso. Gli studi di caso con analisi d'immagine riportano accordi molto migliori, ma con metriche deboli (R² sulla curva) e poche volate.

### Cited Findings
- Sanchidrián & Ouchterlony (2017), «A distribution-free description of fragmentation by blasting based on dimensional analysis», RMRE 50(4):781–806: errore atteso del nuovo modello «about 20%»; previsioni di Kuz-Ram e CZM con «systematic negative bias, with the interquartile range of about [-75, +50%]» [seconda mano, snippet] — [author version UPM](https://oa.upm.es/50716/1/INVE_MEM_2017_276377.pdf); [Springer RMRE 2023](https://link.springer.com/article/10.1007/s00603-023-03496-9) riporta gli stessi scarti interquartili «roughly +50% and −75%» per il Kuz-Ram [seconda mano, snippet].
- Un lavoro successivo: errore mediano atteso di xP-frag «about 20%», contro «about 60%» per Kuz-Ram e CZM; il vantaggio viene dall'analisi dimensionale, in cui ogni variabile indipendente compare una volta sola [seconda mano, snippet] — [Springer RMRE 2023](https://link.springer.com/article/10.1007/s00603-023-03496-9).
- Uno studio indipendente su dati in scala piena riporterebbe un errore relativo assoluto mediano di xP-frag 28,52%, Kuz-Ram 38,92%, xP-EF 24,36% [seconda mano, snippet; **non sono riuscito ad attribuirlo con certezza a una URL** fra i risultati — da verificare prima di usarlo].
- Mutinda et al. 2021, KCO su due cave di **calcare** in Kenya (Bisil e Simba), 6 volate per cava, fori **50 mm**, burden 2,5–3,5 m, spaziatura 3,0–3,5 m, banco 6–10 m, powder factor **0,35–0,42 kg/m³**, misura con Split-Desktop 4.1 da foto di smartphone: «The regression results from the two sites were 99.0% and 98.1%»; blocchi > 50 cm previsti «with error of less than 10%», con sottostima a Bisil e sovrastima a Simba [letto] — [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004).
- Symmetry 2024: una volata in calcare, WipFrag; per il modello iperbolico proposto R² = 0,99; **nessuna statistica d'errore** per Kuz-Ram o KCO, solo la tabella dei passanti (vedi Domanda 2) [letto] — [Symmetry 2024](https://www.mdpi.com/2073-8994/16/8/979).
- Cunningham 2005 sui limiti della misura [letto]: l'analisi d'immagine ha problemi di risoluzione sui fini e non sa determinare la massa rappresentata dall'immagine; il setaccio di una volata intera è quasi impossibile — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf).

### Inferences
- [dedotto] Un R² del 98–99% fra due curve cumulative monotone è una metrica quasi sempre alta e **non** misura l'errore su x50 o x80: per verificare un'implementazione servono errori relativi per percentile (x20, x50, x80), come fanno Sanchidrián & Ouchterlony.
- [dedotto] Un'interfaccia che mostra x50 del Kuz-Ram con decimali suggerisce una precisione che la letteratura smentisce (scarto interquartile –75%/+50% senza calibrazione). Il correttivo C(A) di Cunningham esiste proprio per tarare su risultati noti del sito.

### Gaps
- Non ho aperto né Gheibie et al. né Hekmat et al. né Morin & Ficarazzo (Monte Carlo): nessuna tabella previsto/misurato da quelle fonti.
- Dimensione e composizione esatte del database di Sanchidrián & Ouchterlony 2017 (rocce, diametri, powder factor): solo «169 serie di setacciatura» [seconda mano].

## Domanda 5 — Effetto dei ritardi elettronici sulla frammentazione

### Takeaway
L'evidenza è divisa. Cunningham 2005 costruisce il suo fattore di ritardo su prove su blocchi di granito (Bergmann 1974) e sull'esperienza di campo, con un ottimo intorno a 3 ms per metro di burden. Le prove in scala modello di Johansson & Ouchterlony (2013) e di Katsabanis non trovano invece un guadagno significativo dall'interazione delle onde di sforzo a ritardi brevissimi; alcune prove trovano frammenti più piccoli con ritardi più lunghi. L'effetto più solido è quello della **precisione** (meno dispersione → curva più uniforme), non quello del ritardo ultracorto.

### Cited Findings
- Cunningham 2005 [letto]: ritardi ottimi di 3–6 ms per metro di burden (Bergmann et al. 1974, Winzer et al. 1979); l'ottimo correla con «twice the time for cracks to propagate across the burden»; «Delays shorter than Tmax suppress fragmentation owing to destructive interference»; ritardi più lunghi peggiorano, ma meno bruscamente; le prove di Bergmann erano file singole di cinque fori in blocchi di granito, troppo piccoli per provare bene i ritardi lunghi; «There is significant debate as to the validity of ultrashort delays». Citazione di Winzer (1979) su 37 volate di produzione: le prestazioni scadenti «can be directly related to timing problems» — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf).
- Johansson & Ouchterlony 2013, «Shock wave interactions in rock blasting: the use of short delays to improve fragmentation in model-scale», RMRE 46:1–18: nessuna differenza netta fra ritardi dentro e fuori dalla finestra di interazione delle onde; «A statistical analysis of the results has been made to evaluate the minimum at short delays and it is not significant» [seconda mano, abstract] — [Springer](https://link.springer.com/article/10.1007/s00603-012-0249-7). Prove su modelli di banco con una sola faccia libera; lavori successivi notano che erano ritardi a tubo d'urto e che con elettronici i risultati potrebbero differire [seconda mano] — [PLOS ONE 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6157881).
- Tang et al. 2023 (Applied Sciences 13(1):85), 8 modelli di banco in granito in scala 1/50, due fori da 10 mm a 120 mm di distanza, 4,59 g di PETN per foro, ritardi da 13,69 a 339,6 µs, setacciatura totale con adattamento Swebrec: x50 = 122,1 mm (13,69 µs), 127,6 (27,36), 140,1 (54,72), 123,3 (60), 179,9 (90), 100,1 (120), 95,7 (180), **57,1 mm (339,6 µs)**; la frammentazione migliora quando l'interazione delle onde *manca*; un solo campione per ritardo; unità incoerenti nel testo (180 e 339,6 µs detti «9 ms e 17 ms») [letto] — [MDPI](https://www.mdpi.com/2076-3417/13/1/85).
- Rassegna dentro Tang et al. 2023 [seconda mano]: Vanbrabant & Espinosa, +45,6% sulla dimensione media rispetto ai ritardi lunghi (in campo); Katsabanis et al.: l'innesco simultaneo è il peggiore, miglioramento oltre ~1 ms (~11 ms/m di burden) in prove di granito in piccola scala; Schill & Sjöberg (numerico): interazioni non significative; Schimek e Omidi: ritardi più lunghi frammentano meglio; Blair: le analisi 2D sopravvalutano l'interazione — [MDPI](https://www.mdpi.com/2076-3417/13/1/85).

### Inferences
- [dedotto] Il fattore At di Cunningham 2005 è un algoritmo «tentativo» (titolo della Fig. 2: «Tentative algorithm») tarato su prove in blocco; le prove modello successive non confermano un forte guadagno da ritardi ultracorti. Un software che mostra un x50 ridotto per ritardi elettronici brevi sta mostrando un'ipotesi di Cunningham, non un effetto consolidato, e dovrebbe dirlo.
- [dedotto] Il termine ns (precisione) è concettualmente più difendibile del termine At (valore del ritardo): Cunningham stesso osserva che la precisione conta molto a 10 ms di intervallo e quasi niente a 100 ms.

### Gaps
- Katsabanis (articoli originali) non letto: solo la sintesi di Tang et al.
- Nessuno studio in scala piena con setacciatura che isoli l'effetto del ritardo.

## Domanda 6 — Dominio di validità (diametri, powder factor, tipi di roccia)

### Takeaway
Non ho trovato una dichiarazione primaria esplicita del campo di taratura del Kuz-Ram 1983/1987 in termini di diametri e powder factor. I campi espliciti che esistono sono quelli dei parametri dentro le formule di Cunningham 2005; il modello nasce per volate a gradino all'aperto.

### Cited Findings
- Campi dichiarati da Cunningham 2005 [letto]: A fra 0,8 e 22 (Tabella 1: 0,8–21); n «usually between 0.7 and 2»; S/B in pratica fra 0,7 e 1,5; burden fra 25 e 35 diametri; W fra 0 e 0,5B; L/H fra 0,2 e 1; Rs fra 0 e 1,6; C(A) «well within the range 0.5–2» — [Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf).
- Ouchterlony osserva che il Kuz-Ram è stato sviluppato per le volate all'aperto, quindi in sotterraneo vanno attesi risultati diversi [seconda mano, snippet] — [Fonseca de Castro 2021, UME 39](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143) [letto in parte].
- Valori pratici di A in letteratura secondaria: 7 per rocce medio-dure, 10 per rocce dure molto fessurate, 13 per rocce dure poco fessurate [letto, fonte secondaria] — [Symmetry 2024](https://www.mdpi.com/2073-8994/16/8/979).
- Esempio di applicazione in cava di calcare con fori da 50 mm e 0,35–0,42 kg/m³ [letto] — [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004).

### Inferences
- [dedotto] Una verifica di un'implementazione dovrebbe almeno segnalare quando gli input escono dai campi della Tabella 1 di Cunningham 2005 (S/B fuori da 0,7–1,5; B/d fuori da 25–35; A fuori da 0,8–22): lì il modello non è stato pensato per funzionare, e l'autore stesso mette in guardia contro l'uso «beyond its proper range».

### Gaps
- Campi di diametro, powder factor e rocce del database con cui Kuznetsov (1973) e Cunningham (1983) tararono le equazioni: non trovati in fonti aperte.
- Campi del database di Sanchidrián & Ouchterlony (169 volate): non letti.
