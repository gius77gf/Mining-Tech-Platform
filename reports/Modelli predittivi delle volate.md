# Quattro modelli di volata e i loro margini veri

I quattro modelli che un software di progetto usa per prevedere una volata hanno basi molto diverse. Nessuno dei quattro è una legge fisica: sono **regressioni o regole empiriche**, tarate su dati di altri siti, e la loro precisione dichiarata è bassa. Il **Kuz-Ram** (Cunningham 1983/1987, rivisto nel 2005) per la pezzatura ha un errore tipico di un **fattore 2** se non viene tarato sul sito: lo scarto interquartile misurato è circa **−75 % / +50 %**. L'autore stesso scrive che serve «a dare una direzione, non la precisione». Le leggi della **sovrapressione aerea** di USBM RI 8485 sono 14 rette medie, separate per tipo di volata e per filtro dello strumento, con una dispersione di **±4–9 dB a una deviazione standard**; il vento verso il ricevitore può aggiungere **oltre 20 dB**. Per la **gittata del flyrock**, Richards & Moore, McKenzie e Lundborg danno risultati che, a parità di dati d'ingresso, differiscono di **più di un ordine di grandezza**; nel modello di Richards & Moore la costante k entra al quadrato, quindi passare da k = 13,5 a k = 27 quadruplica la gittata. La **legge di sito delle vibrazioni** è l'unico dei quattro con una teoria statistica chiara. Ma la «linea al 95 %» che quasi tutti calcolano come `exp(lnK + 1,645·s)` è giusta solo con molte volate: con 5 volate copre circa l'**88 %** dei casi, non il 95 %, e il margine onesto è **1,6–1,8 volte** più grande. Per chi controlla un'implementazione, la regola che vale per tutti e quattro è questa: le **unità** (mm o pollici, m o piedi, kg o libbre, log naturale o decimale) e le **varianti** (anno della costante, esponente, versione della tabella) cambiano il risultato di fattori interi, e in nessun caso il numero sbagliato produce un errore visibile.

*Marcature usate in tutto il rapporto:* **[letto]** = il testo primario è stato aperto e il passo letto; **[seconda mano]** = viene da un risultato di ricerca, da un abstract o da chi cita la fonte, non dal testo originale; **[dedotto]** = calcolo o ragionamento di chi ha fatto la ricerca, con il conto rifatto. In questo rapporto i numeri con la virgola sono scritti all'italiana (2,6), quelli dentro le formule in blocco col punto (2.6), come li scriverebbe un programma.

## Il Kuz-Ram dà una tendenza, non una misura

### Le equazioni classiche, come le ripubblica l'autore nel 2005

Il modello Kuz-Ram unisce due pezzi: un'equazione di Kuznetsov (1973) che dà la **dimensione centrale** dei frammenti, e una curva di Rosin-Rammler che distribuisce le altre taglie attorno a quella. Cunningham, l'autore, nel 2005 ha ripubblicato le equazioni del 1987 dicendo che il modello «has not been seriously changed since the 1987 publication» **[letto]** ([Cunningham 2005, PDF Wits](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)):

```
(1)  xm = A · K^-0.8 · Q^(1/6) · (115/RWS)^(19/20)        [xm in cm]
(2)  Rx = exp[ -0.693 · (x/xm)^n ]                         [frazione trattenuta al vaglio x]
(3)  n  = (2.2 - 14·B/d) · sqrt[(1 + S/B)/2] · (1 - W/B)
          · ( abs(BCL - CCL)/L + 0.1 )^0.1 · (L/H)
```

Le unità sono quelle dichiarate dall'autore **[letto]**: xm in **cm**; A fattore di roccia, fra 0,8 e 22; K = consumo specifico (powder factor) in **kg di esplosivo per m³** di roccia; Q = massa di esplosivo **nel foro**, in kg; RWS = potenza in peso relativa all'ANFO (115 è quella del TNT); B = burden (m); S = spaziatura (m); **d = diametro del foro in mm**; W = deviazione standard della precisione di perforazione (m); L = lunghezza di carica (m); BCL e CCL = lunghezze della carica di fondo e di colonna (m); H = altezza del gradone (m). L'indice n «usually between 0.7 and 2».

Due dettagli sono fonte di errori. Il primo: il numero 0,693 è ln 2, quindi xm è di fatto la taglia che passa al **50 %** (la mediana), non la media. Cunningham racconta che Spathis (2004) se ne accorse; corretto questo punto, la quantità di fini prevista dal modello «was considerably increased, which again improved the model» **[letto]** ([Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)). Un lavoro successivo conferma che le tre versioni del Kuz-Ram «are de facto based on the median fragment size x50, even if the term mean is used» **[seconda mano]** ([Pure Leoben](https://pure.unileoben.ac.at/en/publications/the-median-versus-the-mean-fragment-size-and-other-issues-with-th/)). Quanto conta la differenza **[dedotto]**: se l'equazione di Kuznetsov desse la media, la mediana sarebbe `x50 = xm · (ln2)^(1/n) / Γ(1 + 1/n)`, cioè 0,468·xm con n = 0,7; 0,693 con n = 1; 0,868 con n = 1,5; 0,939 con n = 2. A n basso la differenza è più che un fattore 2.

Il secondo dettaglio è l'**esponente del termine RWS**. Cunningham 2005 scrive **19/20** sia nell'equazione 1 sia nella 13 **[letto]**. Un articolo del 2024 scrive invece `(S_ANFO/115)^(19/30)`, attribuendolo a Kuznetsov 1973 con la correzione per l'ANFO **[letto, fonte secondaria]** ([Symmetry 2024, 16(8), 979](https://www.mdpi.com/2073-8994/16/8/979)). Lì il rapporto è anche scritto al contrario (`S_ANFO/115` invece di `115/RWS`): con un esponente positivo vorrebbe dire che un esplosivo più forte dà frammenti più grossi, cosa fisicamente sbagliata, quindi è probabilmente un errore di trascrizione **[dedotto]**. I testi originali del 1983 e del 1987 non sono stati aperti, quindi quale esponente usassero resta da verificare.

### Il fattore di roccia A e la tabella che circola invertita

Nel 2005 il fattore di roccia è **[letto]** ([Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)):

```
(4)  A  = 0.06 · (RMD + RDI + HF)
(5)  JF = (JCF · JPS) + JPA
(6)  P  = (B · S)^0.5                 [B, S in m]
(7)  A  = 0.06 · (RMD + RDI + HF) · C(A)
```

RMD (descrizione dell'ammasso) vale **10** per roccia polverulenta o friabile, **50** per roccia massiccia (giunti più distanti della spaziatura dei fori), e per la roccia a giunti verticali vale **JF**. Questo punto è importante: **JF non è un addendo in più**, è il valore che prende RMD. La forma `0,06·(RMD + JF + RDI + HF)`, che circola, conta i giunti due volte. Gli altri valori del 2005: JCF (condizione dei giunti) = 1 per giunti chiusi, 1,5 per giunti allentati, 2,0 per giunti con riempimento; JPS (spaziatura dei giunti) = 10 sotto 0,1 m, 20 fra 0,1 e 0,3 m, **80** fra 0,3 m e il 95 % di P, **50** oltre P; JPA (orientamento) = **40** se i giunti immergono fuori dal fronte, 30 se la direzione esce dal fronte, **20** se immergono dentro il fronte. HF (durezza) = Y/3 se il modulo elastico Y < 50 GPa, altrimenti UCS/5 con UCS in MPa. C(A) è un correttivo di taratura, «normally well within the range 0.5–2», da usare quando le prime prove su risultati noti dicono che A va cambiato. L'autore avverte che se la spaziatura dei giunti e P sono entrambi sotto 0,3 m, o P è sotto 1 m, l'algoritmo «could produce strange results» **[letto]**.

La formula di RDI (influenza della densità) **non compare** nel testo del 2005. Due fonti secondarie concordi la danno come `RDI = 0.025·ρ − 50`, con ρ in kg/m³ **[letto, fonti secondarie]** ([Mutinda et al. 2021, SAIMM 121(3)](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004); [Symmetry 2024](https://www.mdpi.com/2073-8994/16/8/979)).

Attenzione alle tabelle di JPS e JPA. Mutinda et al. 2021 scrivono JPS = **50** fra 0,3 m e 0,95·√(BS) e **80** oltre √(BS), e JPA = **20** per giunti che immergono fuori dal fronte e **40** dentro il fronte **[letto]** ([Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004)). Sono i valori **invertiti** rispetto al testo di Cunningham 2005. Cunningham scrive esplicitamente che i valori di JPA sono cambiati rispetto al 1987 («This is a change from the 1987 paper»), quindi la tabella di Mutinda è probabilmente quella del 1987, o un errore di trascrizione **[dedotto]**. Mutinda parla anche di un «moltiplicatore 0,073» del Kuz-Ram 2005, citando Gheibie et al. 2009: nel testo di Cunningham 2005 quel numero **non c'è**, e la sua origine non è stata trovata **[letto]**.

Per avere un ordine di grandezza, una fonte secondaria indica A ≈ 7 per rocce medio-dure, 10 per rocce dure molto fessurate, 13 per rocce dure poco fessurate **[letto, fonte secondaria]** ([Symmetry 2024](https://www.mdpi.com/2073-8994/16/8/979)).

### Il Kuz-Ram modificato del 2005: ritardi, dispersione e tetti

La versione del 2005 aggiunge l'effetto del **tempo fra un foro e l'altro** e della **precisione dei detonatori** **[letto]** ([Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)):

```
(8)   Tmax = (15.6 / Cx) · B                      [ms; B in m; Cx velocità longitudinale in km/s]
(9a)  At = 0.66·(T/Tmax)^3 - 0.13·(T/Tmax)^2 - 1.58·(T/Tmax) + 2.1     per 0 ≤ T/Tmax ≤ 1
(9b)  At = 0.9 + 0.1·(T/Tmax - 1)                                       per T/Tmax > 1
(10)  Rs = Tr / Tx = 6·σt / Tx
(11)  ns = 0.206 + (1 - Rs/4)^0.8
(12)  F(A) = (A/6)^0.3
(13)  xm = A · At · K^-0.8 · Q^(1/6) · (115/RWS)^(19/20) · C(A)
(14)  n  = ns · sqrt(2 - 30·B/d) · sqrt[(1 + S/B)/2] · (1 - W/B) · (L/H)^0.3 · C(n)
```

Il 15,6 di (8) è 3 ms/m × 5,2 km/s: un ritardo ottimo di 3 ms per metro di burden, tarato su un granito con velocità delle onde di 5,2 km/s (prove di Bergmann et al. 1974). In (10) Tr è l'ampiezza della dispersione del sistema d'innesco, Tx il ritardo voluto fra i fori, σt la deviazione standard dei detonatori, tutti in ms. C(n) è il correttivo di taratura dell'uniformità. Il termine con BCL/CCL della versione 1987 è stato **tolto**. I rapporti geometrici hanno dei **tetti**: «if S/B increases beyond 1.5, the n factor will not exceed 1.12, while if S/B falls below 0.5, the factor will not fall beneath 0.92»; il burden è limitato «between 25 and 35 diameters» **[letto]**.

La tabella 1 dell'articolo riassume i campi: S/B da 0,7 a 1,5 (fattore 0,92–1,12); B in diametri da 24 a 36 (fattore «1,2–0,9»); W da 0 a 0,5·B (1–0,5); L/H da 0,2 a 1 (0,62–1); A da 0,8 a 21 (0,5–1,45); rapporto di dispersione da 0 a 1,6 (0,87–1,21) **[letto]**.

Su At l'autore è molto cauto: «It would be misleading to include this curve in a model that purported to provide precise prediction of fragmentation, but this the Kuz–Ram model does not do». La figura che lo mostra si intitola «Tentative algorithm». Serve a esplorare **variazioni relative**, non a dare un numero **[letto]**.

Il testo del 2005, come si estrae dal PDF, ha **tre incoerenze** che chi controlla un'implementazione deve conoscere, tutte **[dedotto]** con il conto rifatto. Primo: con i coefficienti come stampati, (9a) vale **1,05** a T = Tmax e (9b) vale **0,90** nello stesso punto. C'è un **salto del 15 %** proprio nel punto di ottimo, e (9a) non scende mai sotto circa 1,05 (minimo a T/Tmax ≈ 0,96). O nella stampa manca un segno, o la curva è davvero discontinua: un'implementazione va confrontata con la figura 2 dell'articolo. Secondo: con B in metri e d in millimetri, `(2 − 30·B/d)^0.5` vale 1,13 per un burden di 24 diametri e 0,96 per 36 diametri, non «1,2–0,9» come dice la tabella; e il testo dice 25–35 diametri mentre la tabella dice 24–36. Terzo: il termine F(A) = (A/6)^0,3 compare nel testo («fragmentation is intrinsically more uniform in harder rocks… taking 6 as the 'neutral' position») e in tabella, ma non si vede nell'equazione 14 estratta. Un'implementazione può includerlo o no, ma deve dire quale scelta ha fatto. Il termine ns invece torna con la tabella: vale 1,0004 con Rs = 1 (detonatori pirotecnici, per l'autore), 1,206 con Rs = 0 (+20 %, cioè «up to 20%» come scrive Cunningham) e 0,871 con Rs = 1,6.

### KCO e Swebrec: stessa mediana, code diverse

Il modello **KCO** (Kuznetsov–Cunningham–Ouchterlony, 2005) tiene l'equazione di xm ma sostituisce la Rosin-Rammler con la **funzione Swebrec**, che ha una taglia massima finita e descrive meglio i fini **[seconda mano]** ([Springer RMRE 2023](https://link.springer.com/article/10.1007/s00603-023-03496-9); [Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004)):

```
P(x) = 1 / { 1 + [ ln(xmax/x) / ln(xmax/x50) ]^b }        per 0 < x ≤ xmax
b    = 2 · ln2 · ln(xmax/x50) · n
```

La forma di P(x) è riportata uguale da più fonti, ma il testo di Ouchterlony 2005 non è stato aperto (il server rispondeva 503) **[seconda mano]**; la stessa forma è letta in [Symmetry 2024, eq. 10](https://www.mdpi.com/2073-8994/16/8/979). La relazione fra b e n viene resa in modo ambiguo dalle fonti: alcune la stampano come una potenza, `[2·ln2·ln(xmax/x50)]^n`. La forma giusta è il **prodotto**, e lo si dimostra **[dedotto]**: imponendo che le due curve abbiano la stessa pendenza (in coordinate logaritmiche) alla mediana, la Rosin-Rammler dà `n·ln2/2` e la Swebrec dà `b/(4·ln(xmax/x50))`, e uguagliandole si ottiene il prodotto. Con questa scelta KCO e Rosin-Rammler hanno **la stessa mediana e la stessa pendenza** a x50 e differiscono solo nelle code: il KCO dà più fini e ha un tetto xmax. Un'implementazione che non rispetta questo raccordo non è il KCO. Nota di controllo: con l'esempio di Symmetry 2024 (xmax = 107,4; x50 = 24,1; n = 1,27) la formula dà **2,63**, l'articolo stampa 2,77, e lo scarto non è spiegato.

Per xmax il KCO usa la dimensione minima fra blocco in situ, spaziatura e burden: «XMax is the minimum (in-situ block size; S or B)» **[letto, fonte secondaria]** ([Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004)). Circola anche un legame approssimato `b ≅ 2·[ln(xmax/x50)]^0.39`, e valori tipici di xmax/x50 fra 5 e 30 **[seconda mano]** ([DiVA 1011151](https://www.diva-portal.org/smash/get/diva2:1011151/FULLTEXT01.pdf)). La Rosin-Rammler invece non ha un massimo: un'implementazione Kuz-Ram che stampa una «taglia massima» la ricava da un percentile (per esempio x95 o x99) o da un tetto geometrico, e deve dire quale **[dedotto]**.

Una prova pratica su una sola volata in cava, misurata con analisi d'immagine (WipFrag), mostra l'effetto sui fini **[letto]** ([Symmetry 2024, tab. 2](https://www.mdpi.com/2073-8994/16/8/979)): passante a 0,64 cm 0,00 % misurato, 0,69 % Kuz-Ram, 3,16 % KCO; a 3,81 cm 2,30 / 6,49 / 9,72 %; a 40,64 cm 75,47 / 73,96 / 76,79 %; a 81,28 cm 93,57 / 96,07 / 99,07 %. Il KCO dà più fini a ogni taglia piccola; l'immagine ne vede meno di tutti e due, e gli autori lo attribuiscono alla risoluzione delle foto, senza dimostrarlo.

### Fini, zona frantumata e ritardi elettronici: le parti più discusse

Per Cunningham stesso il difetto principale del Kuz-Ram «has been in the area of estimating fines». Djordjevic (1999) attribuisce i fini in eccesso alla **zona frantumata** attorno a ogni foro e aggiunge un termine al modello (Two Component Model) **[letto]** ([Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)). Il **Crush Zone Model** del JKMRC (Kanchibotla, Valery & Morrell 1999) usa due curve Rosin-Rammler, una per i fini e una per la parte grossa; il raggio della zona frantumata è la distanza alla quale lo sforzo radiale scende sotto la resistenza a compressione, calcolato scalando il raggio del foro con la radice del rapporto fra pressione di detonazione e resistenza **[seconda mano]** ([ResearchGate, schema](https://www.researchgate.net/figure/Schematic-of-the-Crushed-Zone-Approach_fig1_43485871)). Le equazioni esatte di CZM e TCM non sono state lette. E l'ipotesi stessa è contestata: «Common fixes of the Kuz-Ram model's fines issue are fragmentation models where the fines are mainly generated in a crushed zone around a blast hole. This is contradicted by careful model blasting tests» **[seconda mano]** ([Springer RMRE 2016](https://link.springer.com/article/10.1007/s00603-016-1094-x)). Cunningham aggiunge un fatto controintuitivo: con ritardi più precisi «the fines could actually increase in spite of the uniformity being greater» **[letto]**.

Sui ritardi l'evidenza è divisa. Il fattore At di Cunningham si basa su prove in blocchi di granito (file singole di cinque fori) e sull'esperienza di campo; l'autore stesso scrive «There is significant debate as to the validity of ultrashort delays» **[letto]** ([Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)). Le prove in scala modello di Johansson & Ouchterlony (2013) non trovano un guadagno significativo dai ritardi brevissimi: «A statistical analysis of the results has been made to evaluate the minimum at short delays and it is not significant» **[seconda mano, abstract]** ([Springer](https://link.springer.com/article/10.1007/s00603-012-0249-7)). Tang et al. (2023), con otto blocchi di granito in scala 1/50 setacciati per intero, trovano la frammentazione **migliore quando l'interazione delle onde manca**: x50 = 122,1 mm a 13,69 µs e 57,1 mm a 339,6 µs, con un solo campione per ritardo **[letto]** ([MDPI Applied Sciences 13(1):85](https://www.mdpi.com/2076-3417/13/1/85)). L'esempio di Cunningham (detonatori pirotecnici contro elettronici a 9 ms fra i fori, con «virtual elimination of material in excess of 1 m») è una curva **simulata**, non misurata **[letto]**. In sintesi **[dedotto]**: il termine ns (precisione dei detonatori) è più difendibile del termine At (valore del ritardo). Un software che mostra un x50 più piccolo grazie a ritardi elettronici brevi sta mostrando un'ipotesi di Cunningham, non un effetto dimostrato.

### Quanto sbaglia: un fattore 2 è la norma

Il solo dato di accuratezza su un campione grande viene da Sanchidrián & Ouchterlony (2017), basato su **169 serie di setacciatura** di volate in scala piena e mezza scala: le previsioni di Kuz-Ram e CZM hanno una «systematic negative bias, with the interquartile range of about [−75, +50%]», mentre il loro modello xP-frag (analisi dimensionale) ha un errore atteso di circa il **20 %** **[seconda mano]** ([versione autore UPM](https://oa.upm.es/50716/1/INVE_MEM_2017_276377.pdf); [Pure Leoben, review 2019](https://pure.unileoben.ac.at/en/publications/a-review-of-development-of-better-prediction-equations-for-blast-/)). Un lavoro successivo indica un errore mediano atteso di circa il **20 %** per xP-frag contro circa il **60 %** per Kuz-Ram e CZM **[seconda mano]** ([Springer RMRE 2023](https://link.springer.com/article/10.1007/s00603-023-03496-9)). «Distorsione negativa» vuol dire che il modello tende a prevedere frammenti più piccoli di quelli veri.

Gli studi di caso con analisi d'immagine danno numeri molto migliori, ma con metriche deboli. Mutinda et al. (2021), su due cave in Kenya, 6 volate per cava, fori da 50 mm, powder factor 0,35–0,42 kg/m³, riportano una regressione del **99,0 % e 98,1 %** e i blocchi sopra 50 cm previsti con errore sotto il 10 % **[letto]** ([Mutinda et al. 2021](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004)). Un R² del 98–99 % fra due curve cumulative che salgono entrambe da 0 a 100 è però quasi sempre alto e **non misura l'errore** su x50 o x80: per giudicare servono errori relativi per percentile (x20, x50, x80) **[dedotto]**. Cunningham ricorda anche i limiti della misura stessa: l'analisi d'immagine vede male i fini e non sa quale massa rappresenta la foto, e setacciare una volata intera è quasi impossibile **[letto]**.

Sul dominio di validità non è stata trovata una dichiarazione primaria del campo di taratura del 1983/1987 (diametri, powder factor, rocce). I soli campi espliciti sono quelli della tabella 1 del 2005 e le frasi dell'autore: il modello è «less about precision than about guidance», deve seguire «trends rather than absolutes», e utenti inesperti lo spingono «beyond its proper range of application». Fra le cose che il modello **non considera** l'autore elenca la struttura della roccia, le dimensioni della volata (fori per fila, numero di file), borraggio e sottoperforazione, precisione dei ritardi, VoD, cariche frazionate ed effetti di bordo **[letto]** ([Cunningham 2005](https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/The%20Kuz-Ram%20fragmentation%20model%20%C3%A2%C2%80%C2%93%2020%20years%20on.pdf)). Ouchterlony osserva che il Kuz-Ram è nato per le volate all'aperto **[seconda mano]** ([Fonseca de Castro 2021, UME 39](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143)).

| Punto da controllare in un'implementazione della pezzatura | Che cosa può andare storto | Fonte |
|---|---|---|
| Unità di d nel termine B/d | d va in **mm**, B in **m**; con d in m il termine esplode | [letto] Cunningham 2005 |
| Composizione di A | JF è il **valore** di RMD, non un addendo in più | [letto] |
| Tabelle JPS e JPA | versione 2005 (80/50, 40/20) o invertita (50/80, 20/40)? | [letto] + [dedotto] |
| RDI | `0.025·ρ − 50`, ρ in kg/m³, da fonti secondarie | [letto, secondarie] |
| Esponente RWS | 19/20 (Cunningham 2005) o 19/30, e in quale verso | [letto] + [dedotto] |
| Unità di xm | **cm** | [letto] |
| Coefficiente 0,693 nella curva | se manca, xm smette di essere la mediana | [letto] |
| Raccordo (9a)/(9b) a T = Tmax | salto da 1,05 a 0,90 | [dedotto] |
| Tetti S/B e B/d | 0,92–1,12; 25–35 o 24–36 diametri | [letto] + [dedotto] |
| F(A) = (A/6)^0,3 dentro n | incluso o no? va dichiarato | [dedotto] |
| b della Swebrec | prodotto `2·ln2·ln(xmax/x50)·n`, non potenza | [dedotto] |
| xmax / «oversize» | percentile o tetto geometrico? va dichiarato | [dedotto] |
| Ingressi fuori campo | S/B fuori 0,7–1,5, B fuori 25–35 diametri, A fuori 0,8–22 | [letto] |
| Precisione mostrata | errore tipico ±fattore 2 senza taratura C(A), C(n) | [seconda mano] |

## La sovrapressione aerea varia di 20 dB per ragioni che la formula non vede

### USBM RI 8485 non dà una legge, ne dà quattordici

Il riferimento storico è il rapporto USBM RI 8485 (Siskind, Stachura, Stagg, Kopp 1980). La sua tabella B-1 (pag. 84), letta sull'immagine della pagina perché la conversione automatica storpiava gli esponenti, contiene **14 regressioni** della forma `AB = K · (D / W^(1/3))^(−b)`, con **AB in psi, D in piedi, W in libbre** **[letto]** ([USBM RI 8485, PDF](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)). Sono separate per tipo di volata e per filtro passa-alto dello strumento (taglio a 0,1 / 2 / 5 Hz, o ponderazione C lenta). Le righe che contano per una cava:

| Tipo | Filtro | Equazione (psi; ft; lb) | r | Err. std. trasformato | N |
|---|---|---|---|---|---|
| Coal highwall | 0,1 Hz | AB = 0.162·(D/W^1/3)^−0.794 | 0,739 | 5,5 | 115 |
| Coal highwall | 2 Hz | AB = 0.146·(D/W^1/3)^−0.823 | 0,774 | 4,9 | 83 |
| Coal parting | 0,1 Hz | AB = 169·(D/W^1/3)^−1.623 | 0,587 | 6,8 | 19 |
| Metal mine, highwall | 0,1 Hz | AB = 0.401·(D/W^1/3)^−0.713 | 0,679 | 7,5 | 14 |
| **Quarry (tutte)** | 0,1 Hz | **AB = 0.246·(D/W^1/3)^−0.711** | 0,580 | 8,4 | 73 |
| Quarry, direzione d'innesco | 0,1 Hz | AB = 0.979·(D/W^1/3)^−1.120 | 0,757 | 6,9 | 10 |
| Quarry, dietro il fronte | 0,1 Hz | AB = 0.056·(D/W^1/3)^−0.515 | 0,571 | 7,8 | 28 |
| Quarry, opposto all'innesco | 0,1 Hz | AB = 0.028·(D/W^1/3)^−0.098 | 0,050 | 9,3 | 11 |
| Quarry, davanti al fronte | 0,1 Hz | AB = 1.317·(D/W^1/3)^−0.966 | 0,793 | 6,1 | 22 |

La tabella completa ha anche le righe highwall a 5 Hz e C-slow e coal parting a 2 Hz, 5 Hz e C-slow; nella riga coal parting a 5 Hz la terza cifra dell'esponente (1,666 o 1,686) è poco leggibile sulla scansione **[letto]**. Sono **rette medie**, non linee al 95 %. Nella tabella **non ci sono** righe per volate confinate/sepolte o da costruzione, e la curva del caso peggiore («unconfined») esiste solo come linea grafica nelle figure B-1 e B-5: «The worst case can be determined from the "unconfined" line» **[letto]**.

La colonna «errore standard trasformato» è in realtà la dispersione **in dB**: 20·log10(1 + 0,882) = 5,5, e così via **[dedotto]**. Quindi la dispersione a una deviazione standard va da **±4,1 dB** (highwall, filtro 5 Hz) a **±9,3 dB**, e per la riga «cave, tutte» è **±8,4 dB**. Una linea «al 95 %» richiederebbe di aggiungere 1,65–2 deviazioni, cioè **14–17 dB** per la cava generica **[dedotto]**. È probabilmente per questo che il rapporto, invece di dare una linea al 95 %, dà delle **distanze scalate minime** da rispettare in assenza di monitoraggio: coal highwall **180 ft/lb^(1/3)**, coal parting **500**, cave e miniere **250**, costruzioni e scavi **500**, volate non confinate **800**, con la nota «Because these are necessarily restrictive, it would be an advantage to monitor enough blasts to determine typical site values» **[letto]** ([RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)). In unità metriche sono circa 71, 198, **99**, 198 e 317 m/kg^(1/3) **[dedotto]**.

### Le stesse leggi in decibel, e le coppie che non hanno una fonte

Il decibel lineare di picco è `Lp = 20·log10(P/P0)` con P0 = 20 µPa = 2,9·10⁻⁹ psi **[letto]** ([RI 8485, pag. 9](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)). In pratica **[dedotto]**:

```
dB = 20·log10(P_psi) + 170.75
dB = 20·log10(P_kPa) + 153.98
```

Il 170,75 è confermato anche dal Dipartimento dell'ambiente della Pennsylvania («psi = log⁻¹((dB – 170.75)/20)») **[seconda mano]** ([PA DEP 2004](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/State%20Reports/2004%20Seismic%20Research.pdf)). Riferimenti utili: 115 dB = 11,2 Pa; 120 dB = 20 Pa; 133 dB = 89,3 Pa; 134 dB = 100 Pa; raddoppiare la pressione vale +6,02 dB **[dedotto]**.

Riscritte in decibel, con SD = distanza scalata, le leggi di cava di RI 8485 diventano **[dedotto]**:

| Tipo | dB = A − B·log10(SD), SD in ft/lb^(1/3) | stessa legge con SD in m/kg^(1/3) | a SD = 250 ft/lb^(1/3) |
|---|---|---|---|
| Coal highwall 0,1 Hz | 154,9 − 15,9·log SD | 148,6 − 15,9·log SD | 116,9 dB |
| Coal highwall 2 Hz | 154,0 − 16,5·log SD | 147,4 − 16,5·log SD | 114,6 dB |
| Coal parting 0,1 Hz | 215,3 − 32,5·log SD | 202,3 − 32,5·log SD | 137,5 dB |
| Metal mine 0,1 Hz | 162,8 − 14,3·log SD | 157,1 − 14,3·log SD | 128,6 dB |
| Quarry (tutte) 0,1 Hz | 158,6 − 14,2·log SD | 152,9 − 14,2·log SD | 124,5 dB |
| Quarry, direzione d'innesco | 170,6 − 22,4·log SD | 161,6 − 22,4·log SD | 116,9 dB |
| Quarry, dietro il fronte | 145,7 − 10,3·log SD | 141,6 − 10,3·log SD | 121,0 dB |
| Quarry, davanti al fronte | 173,1 − 19,3·log SD | 165,4 − 19,3·log SD | 126,8 dB |

Il passaggio da piedi/libbre a metri/chilogrammi vale 3,28084 ÷ 2,20462^(1/3) = **2,521**, il cui logaritmo è **0,4015**: l'intercetta in unità metriche è quella imperiale meno B × 0,4015 **[dedotto]**. La riga «opposto all'innesco» (r = 0,05 su 11 misure) è quasi piatta e **non va usata come legge**.

L'unica forma «di norma» che si è potuta leggere è quella australiana **AS 2187.2-2006**, riportata dalla documentazione di Arup: `P = K_a · (R / Q^(1/3))^a`, con P in **kPa**, Q in **kg**, R in **m**; per cariche in superficie non confinate **a = −1,45 e K_a = 516**, «for situations not affected by meteorological conditions»; per cariche in foro confinate, con lo stesso a, «K_a is commonly in the range 10 to 100» **[letto, ma è una sintesi, non il testo della norma]** ([Arup Oasys, Blast overpressure](https://strutt.arup.com/help/Vibration/BlastOverpressure.htm)). In decibel **[dedotto]**:

```
non confinata, K_a = 516 :  dB = 208.2 - 29·log10(SD)
confinata,     K_a = 100 :  dB = 194.0 - 29·log10(SD)
confinata,     K_a = 10  :  dB = 174.0 - 29·log10(SD)        [SD in m/kg^(1/3)]
```

Il ventaglio di K_a da 10 a 100 vale **20 dB**: è il peso del confinamento (borraggio, burden, fronte). Il testo della norma (Appendice J, «J7.2 Airblast overpressure») è a pagamento e non è stato letto **[seconda mano]** ([Standards Australia](https://store.standards.org.au/product/as-2187-2-2006)).

Le coppie «164,4 − 24·log» e «172 − 24·log» **non sono state trovate in nessuna fonte aperta**. «165 − 24·log10(D/W^x)» compare attribuita a McKenzie (1990), con D in m e W carica per ritardo in kg, ma solo di seconda mano e con un dubbio: lo snippet parla di scala «a radice quadrata» **[seconda mano]** ([Dehghani & Ali Mohammad Nia 2021](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-9c9d9c76-9085-470b-9cc3-1f15d289bf60/c/06_Dehghani_Estimation_2021_28.pdf)). Se fosse a radice quadrata non sarebbe confrontabile con le leggi a radice cubica **[dedotto]**. Per una legge con pendenza 24 (esponente −1,2 sulla pressione), cambiare unità da ft/lb^(1/3) a m/kg^(1/3) sposta l'intercetta di 24 × 0,4015 = **9,6 dB**: «172 − 24·log» in unità imperiali e «≈162,4 − 24·log» in metriche sarebbero la stessa legge, e in kPa «172 − 24·log» con SD metrico vale P ≈ **7,96 kPa·SD^−1,2** **[dedotto]**. Prima di usare una di queste coppie va controllata l'unità di SD. Nel Regno Unito circolano altre forme: una con costante 204,6 e un termine di vento (Saunders & Waites, IOA) e una regressione di cava solo sulla distanza, «SPL = 216 − 28.7 log (D)» **[seconda mano]** ([IOA, Slyper](https://www.ioa.org.uk/system/files/publications/HA%20SLYPER%20ASSESSMENT%20OF%20NOISE%20FROM%20PRIMARY%20BLASTING%20IN%20QUARRIES.pdf)). Il modello di Richards & Moore per l'airblast, con burden e borraggio scalati, non è stato trovato.

Le pendenze delle leggi di cava di RI 8485 (14–22 dB per decade di distanza) sono più dolci dei 24 dB/decade delle forme «A − 24·log» e dei 29 dB/decade di AS 2187.2. Con pochi dati e molta dispersione, una regressione tende ad appiattire la pendenza. Quindi la pendenza è un parametro da tarare sul sito, non una costante universale **[dedotto]**. Lo stesso RI 8485 riporta, in appendice, attenuazioni da −6 a −7,2 dB per raddoppio della distanza secondo vari autori, e nota che per le cave alcuni ricercatori «do not plot an overall regression because of scatter between sites and tests» **[letto]**.

### Che cos'è W, e perché la dispersione è così grande

In tutte queste leggi W (o Q) è la **carica massima per ritardo**, e la distanza si divide per la **radice cubica** **[letto]** ([OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)). Usare la carica totale ha senso solo se i ritardi sono così corti da far sommare le onde **[dedotto]**.

RI 8485 elenca i fattori che dominano: «Airblast character and level are dominated by factors of charge weight, distance, delay intervals, face orientation, explosive confinement, and weather». Le condizioni che alzano i livelli sono: grande carica per ritardo, ritardo effettivo troppo corto (rinforzo), fronte rivolto verso il ricevitore, confinamento insufficiente, vento verso il ricevitore e forti inversioni termiche **[letto]** ([RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)). Il vento è il fattore meteo più forte: «Strong winds blowing from the sound source toward the receiver can increase the sound level by over 20 dB from the normal cube-root-scaled propagation»; l'inversione termica è «secondaria», senza numeri **[letto]**. Fra il davanti e il retro del fronte ci sono **5–10 dB** di differenza (Kamperman, Taylor), e il davanti è più pericoloso **[letto]**. Il confinamento conta moltissimo: per fori da 9–12 pollici, una profondità scalata di sepoltura di 2,3 ft/lb^(1/3) riduce di 20 dB l'impulso che esce dal borraggio, 4,6 di 40 dB, 6,8 di 60 dB; la miccia detonante scoperta va trattata come esplosivo non confinato, e 3 pollici di sabbia la abbattono di 20 dB **[letto]**. Il rapporto ammette che per la meteorologia «a practical prediction scheme has not been developed» **[letto]**.

Messo tutto insieme **[dedotto]**: la dispersione di una legge di sito è ±5–9 dB a una deviazione standard, a cui si sommano fino a +20 dB per vento sfavorevole e 5–10 dB per la direzione rispetto al fronte. Una previsione che non tiene conto di direzione e meteo dà un **ordine di grandezza** del livello medio.

### I limiti di legge: picco lineare, e due filosofie

Negli Stati Uniti (30 CFR 817.67) i limiti sono **134 dB** con strumento a 0,1 Hz, **133 dB** a 2 Hz, **129 dB** a 6 Hz, tutti picco a risposta piatta, e **105 dBC** a risposta lenta; 0,1 Hz e ponderazione C solo se approvate dall'autorità. Si applicano presso abitazioni ed edifici pubblici fuori dall'area autorizzata **[letto]** ([30 CFR 817.67](https://www.law.cornell.edu/cfr/text/30/817.67)). RI 8485 li indica come livelli sicuri, con «95 to 99 pct nondamage probability», e avverte che sopra 120 dB comincia il fastidio per vetri che vibrano e spavento **[letto]**. In Australia vale la regola ANZECC del 1990: **115 dB(L) di picco** per 9 volate su 10 e **mai oltre 120 dB(L)** **[seconda mano]** ([DES Queensland](https://www.ehp.qld.gov.au/assets/documents/regulation/ts-gl-blasting-noise-and-vibration.pdf)); è un limite di risposta umana, «not a limit to prevent possible damage» **[seconda mano]** ([Terrock 2009](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf)). La distanza fra 133 dB (danno, USA) e 115 dB (disturbo, Australia) è di 18 dB, cioè un fattore circa 8 sulla pressione **[dedotto]**. Per il Regno Unito non è stato trovato un limite numerico.

Sulla taratura di sito la prassi è una regressione log-log del picco misurato contro la distanza scalata cubica. RI 8485 raccomanda di monitorare «enough blasts» senza fissare un numero; le sue regressioni di cava usano da 10 a 73 misure con r da 0,05 a 0,79 **[letto]**. Una ricerca del West Virginia su 71 volate trova una correlazione «too low for reliable predictive analysis» **[seconda mano]** ([WV DEP 2011](https://dep.wv.gov/dmr/blasting/Documents/2011%20Airblast%20Research%20Final.pdf)). Dato che RI 8485 mostra K che cambia di un fattore circa 47 fra «davanti al fronte» e «opposto all'innesco», una taratura seria **separa le direzioni** e dichiara l'errore standard in dB **[dedotto]**.

| Punto da controllare in un'implementazione dell'airblast | Che cosa può andare storto | Fonte |
|---|---|---|
| Unità di SD | ft/lb^(1/3) contro m/kg^(1/3): 9,6 dB di differenza con B = 24 | [dedotto] |
| Unità di pressione | psi (+170,75) o kPa (+153,98) | [letto] + [dedotto] |
| Origine delle costanti A, B | 164,4/24 e 172/24 senza fonte aperta; 165/24 di seconda mano | [seconda mano] |
| Radice cubica | W per ritardo, radice cubica; non quadrata | [seconda mano] |
| Filtro dello strumento | la legge e il limite devono usare lo stesso filtro (0,1 / 2 / 6 Hz) | [letto] |
| Media o caso peggiore | le rette RI 8485 sono **medie**; ±8,4 dB a 1σ per le cave | [letto] + [dedotto] |
| Direzione rispetto al fronte | fino a 5–10 dB; K varia di un fattore ~47 | [letto] + [dedotto] |
| Vento | fino a +20 dB, non nella formula | [letto] |
| Confinamento (AS 2187.2) | K_a da 10 a 100 = 20 dB | [letto, sintesi] |
| Limite usato | picco lineare 115/120 dB(L) (AUS) o 133–134 dB (USA) | [letto] / [seconda mano] |

## La gittata del flyrock dipende da quale modello si sceglie

### Richards & Moore: k al quadrato e burden alla 2,6

Il modello di Richards & Moore (2004, *Flyrock control – By chance or design*, ISEE) distingue tre meccanismi. Il testo originale **non è stato aperto**; le equazioni vengono da due fonti indipendenti che le riportano uguali **[letto la tabella, seconda mano sul modello]** ([Cánovas et al. 2026, AIMS Geosciences 12(2)](https://www.aimspress.com/aimspress-data/aimsgeo/2026/2/PDF/geosci-12-02-017.pdf); [documentazione del software Kirra](https://brentbuffham.github.io/kirra-docs/analysis/flyrock.html)):

```
face burst (dal fronte):         L = (k² / g) · ( sqrt(m) / B  )^2.6
cratering (dalla testa del foro): L = (k² / g) · ( sqrt(m) / SH )^2.6
stem ejection / rifling:          L = (k² / g) · ( sqrt(m) / SH )^2.6 · sin(2θ)
```

Unità: **m = carica per metro di foro, in kg/m**; B = burden **minimo** dalla carica alla faccia libera, in m; SH = altezza del borraggio, in m; g = 9,81 m/s²; L in metri; θ = inclinazione del foro **[seconda mano, Kirra]**. Per k, Kirra riporta: «Soft competent: 13.5», «Harder competent: 27», «Span of published field data: 15 to 37», «Measured values across four limestone mines: 15.4 to 21.9», «Same pit: 28.3 (oxide) vs 21.9 (sulphide)», con valore predefinito del software k = 20 **[seconda mano]**. Secondo Quarry Magazine, in roccia competente k non supera in genere 27, e la gittata cresce molto quando borraggio o burden scendono sotto circa 40 diametri **[seconda mano]** ([Quarry Magazine](https://www.quarrymagazine.com/flyrock-prediction-from-mystery-to-science/)).

Tre conseguenze si ricavano direttamente dalle formule **[dedotto]**. Primo, la **sensibilità**: per un foro da 89 mm con ANFO a 0,85 g/cm³ (m ≈ 5,29 kg/m) e burden di 3 m il face burst vale circa **9 m** con k = 13,5, **20 m** con k = 20, **37 m** con k = 27; e il 10 % di burden in meno dà circa il **31 %** di gittata in più. Secondo, il **rifling non può mai essere il massimo**: è il cratering moltiplicato per sin 2θ ≤ 1, quindi `max(FB, CR, SE) = max(FB, CR)` per qualunque angolo. Ha senso solo per dire la **direzione** del lancio (lungo l'asse del foro). Terzo, la **convenzione dell'angolo** non si vede nel numero: con θ misurato dall'orizzontale un foro a 80° dà sin 160° ≈ 0,34; misurato dalla verticale (10°) dà sin 20°, che è lo stesso valore. Con un foro verticale il rifling orizzontale è zero. Infine il ricalcolo della tabella di Cánovas (d = 317,5 mm, m ≈ 102,9 kg/m, B = 9,23 m, borraggio 3 m, k = 27) dà face burst **95,0 m**, come il loro «95 m», ma un cratering di circa **1765 m**: la tabella riporta solo il face burst.

Un frammento di ricerca attribuiva a un software un angolo predefinito di 80° per lo stem ejection; la pagina Kirra, aperta, dice che lì quell'impostazione **non esiste**. L'origine dell'80° non è verificata.

### McKenzie: la profondità scalata di sepoltura e tre coefficienti

McKenzie lega la gittata massima alla **profondità scalata di sepoltura** (SDoB, Scaled Depth of Burial). Dalle sue diapositive del 2018 **[letto]** ([McKenzie 2018, ISEE Australia](https://iseeaustralia.org/wp-content/uploads/2022/08/1_2McKenzie_FlyrockModelValidation-1.pdf)):

```
Range_max       = 10 · SDoB^-2.167 · Ø^0.667        [Ø diametro del foro in mm; SDoB in m/kg^(1/3); Range in m]
Dist_clearance  = FoS · Range_max                    [FoS = fattore di sicurezza]
xf*             = 3.1 · SDoB^-2.167 · Ø^0.667 · (2.6/ρr)     [taglia del frammento; ρr in g/cm³]
```

Il **coefficiente** cambia con l'anno: **11** nel 2009 (36ª conferenza ISEE), **10** nel 2018, **9,74** nel 2022 (Fragblast 13). Il 10 è letto; l'11 è letto nella tabella di Cánovas, che scrive `Lmax = 11 · SDOB^−2.167 · (d/Fs)^0.667` con Fs «shape factor»; il 9,74 è solo **[seconda mano]**, da Kirra ([Kirra](https://brentbuffham.github.io/kirra-docs/analysis/flyrock.html); [Cánovas et al. 2026](https://www.aimspress.com/aimspress-data/aimsgeo/2026/2/PDF/geosci-12-02-017.pdf)). Fra 11 e 9,74 la gittata cambia di circa il 13 % **[dedotto]**. Kirra calcola la profondità come `SDoB = (stemming + (m/2) · diametro_m) / cbrt(carica_che_contribuisce_kg)`, cioè fino al **centro** della carica che contribuisce, contata in m diametri **[seconda mano]**; nelle diapositive compare un termine `−0.0005·m·Ø` coerente con questo (con Ø in mm, `(m/2)·Ø/1000` metri) **[dedotto]**. Che la carica che contribuisce sia di 10 diametri è un uso diffuso ma **non letto**. La formula completa del borraggio minimo non si ricostruisce dal PDF delle diapositive. McKenzie considera 0,596 m/kg^(1/3) un SDoB «normale» per la volata a gradino **[letto]** ([Szendrei & Tose 2022, JSAIMM 122(12)](https://scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532022001200009)).

Sul **fattore di sicurezza** le diapositive sono esplicite **[letto]** ([McKenzie 2018](https://iseeaustralia.org/wp-content/uploads/2022/08/1_2McKenzie_FlyrockModelValidation-1.pdf)). La distribuzione delle distanze dei frammenti è una Weibull cumulativa `N = 1 − exp(−(R/R0)^m)` con R0 = 15,3 e m = 1,056, da prove con fori da 1 pollice (Lundborg 1979), scalata sulla Rmax calcolata. La probabilità che un sasso superi Rmax è «~ 2x10⁻⁹»; con un milione di frammenti espulsi diventa «~ 2x10⁻³»; e «For every 20% FoS added to Rmax, the probabilities reduce by a factor of ~100». La conclusione: «Modelling must use actual charge configurations for every hole, and a Factor of Safety determined from a formal Risk Analysis». Il punto debole non è il fattore, ma la premessa che Rmax sia davvero il caso peggiore **[dedotto]**. Altre fonti danno numeri pratici: Raina et al. vogliono la gittata massima non oltre **metà** della distanza protetta, cioè FoS = 2 **[letto, tramite Cánovas]**; Kirra usa FoS = 2 come predefinito (campo 1–5) e attribuisce a Terrock la regola **«x2 plant and x4 personnel»** (doppio per i mezzi, quadruplo per le persone) **[seconda mano]**; BlastLogic di Maptek applica il fattore come moltiplicatore della distanza orizzontale **[seconda mano]** ([Maptek BlastLogic](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-fly-rock-modelling.htm)). Secondo Chernigovskii, citato da Cánovas, le traiettorie non si calcolano meglio del 20 %, perché resistenza dell'aria e velocità iniziale non si conoscono **[letto]**.

### Lundborg: il tetto per la carica senza borraggio

La formula di Lundborg è la più antica e la più semplice **[letto]** ([Roth 1979, USBM OFR 77-81](https://stacks.cdc.gov/view/cdc/206583/cdc_206583_DS1.pdf); [McKenzie 2018](https://iseeaustralia.org/wp-content/uploads/2022/08/1_2McKenzie_FlyrockModelValidation-1.pdf)):

```
volata a cratere:  Lmax [m]  = 260 · d^(2/3)        [d in POLLICI]
                   Lm   [ft] = 853 · d^(2/3)        [d in pollici; forma di Roth/Lundborg 1975]
volata a gradino:  Lmax [m] ≈ 40 · d^(2/3)          [d in pollici; circa un sesto]
```

McKenzie: «Under crater-blast conditions Max Range = 260 × HoleDia^0.667»; «Under bench-blast conditions Max Range ~40 × HoleDia^0.667»; «In Lundborg's equations, HoleDia is expressed in inches, and Max Range in metres» **[letto]**. Roth spiega da dove vengono le costanti: in gran parte da tiri **senza borraggio** e da velocità misurate su piccoli tiri a cratere, quindi «may be too large for most production blasts» **[letto]**. Con d in millimetri le due forme diventano **≈30,1·d_mm^(2/3)** e **≈4,6·d_mm^(2/3)**, perché 25,4^(2/3) = 8,641; e 853 ft × 0,3048 = 260,0 m, quindi tutte le forme sono coerenti **[dedotto]**. Kirra le usa proprio così **[seconda mano]**.

Valori tipici nella forma a cratere **[dedotto]**: 76 mm → **541 m**; 89 mm → **599 m**; 102 mm → **655 m**; 127 mm → **760 m**. Nella forma a gradino: 83, 92, 101 e 117 m. Se un programma mette d in mm dentro la forma da 260, il risultato si gonfia di **8,64 volte** (con 89 mm, circa 5180 m). E se usa Lundborg come tetto per Richards & Moore, conta quale forma: quella a gradino taglierebbe valori di Richards & Moore plausibili. Con borraggi molto corti in fori grandi il tetto **scatta davvero**: nell'esempio di Cánovas il cratering di Richards & Moore (≈1765 m) supera Lundborg (1400 m) **[dedotto]**.

### Le validazioni vanno in direzioni opposte

Le prove pubblicate sono poche e non concordano. Roth (1979) confronta Lundborg con l'osservato su volate a gradino: Fernstead Quarry, foro da 3,5″, **450 ft** osservati contro 1966 previsti; Mine I, 9″, circa 200 contro 3690; «this formula grossly overestimates flyrock range». Ma sui tiri anomali («wild») l'ordine di grandezza torna: Okalona Quarry, 2,5″, 1600 contro 1571; Roberta Quarry, 3″, 1600 contro 1774; Mine O, 9–15″, 4500 contro 3690–5188 **[letto]** ([Roth 1979](https://stacks.cdc.gov/view/cdc/206583/cdc_206583_DS1.pdf)). McKenzie, con prove su foro singolo e rilievo dei frammenti, sostiene che il suo modello «appears to predict maximum projection distances, for worst case conditions… to within 10%. No data has been collected to suggest the model is under-predicting… but much more testing is required», e ammette che trovare il frammento andato più lontano è «impractical/impossible» **[letto]** ([McKenzie 2018](https://iseeaustralia.org/wp-content/uploads/2022/08/1_2McKenzie_FlyrockModelValidation-1.pdf)). Szendrei & Tose (2022) trovano invece misure in media **4,8 volte più basse** del previsto (da 1,4 a 10 volte), con il massimo misurato pari al 56 % del previsto; per loro i metodi di Lundborg e McKenzie «err on the side of being too conservative» **[letto]** ([Szendrei & Tose 2022](https://scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532022001200009)). La sintesi non è univoca su quale modello fosse confrontato, quindi va riletta prima di usarla. Gli stessi autori ricordano casi reali fino a **1000 m**, un masso di 3 t atterrato a 300 m e un sasso che ha sfondato un muro a 360 m; per arrivare a centinaia di metri servono velocità fino a 250 m/s, possibili solo per azione dei gas **[letto]** ([Szendrei & Tose 2024, JSAIMM 124(9)](https://scielo.org.za/pdf/jsaimm/v124n9/03.pdf)).

Il confronto più chiaro è quello di Cánovas et al. (2026), con gli stessi dati per tutti (foro da 317,5 mm, lancio a 45°): Lundborg **1400 m**, McKenzie **1025 m**, Roth 317 m, Richards & Moore (k = 27) **95 m**, Bagchi & Gupta 90 m, Trivedi 64,9 m, il loro modello 209 m. Più di un **ordine di grandezza** fra i modelli **[letto]** ([Cánovas et al. 2026](https://www.aimspress.com/aimspress-data/aimsgeo/2026/2/PDF/geosci-12-02-017.pdf)). Per Richards & Moore non è stata trovata una validazione su un campione indipendente. Esistono approcci probabilistici (Little & Blair 2010; Blair 2022 su 6 siti; uno studio Monte Carlo su cave malesi in cui solo il 10 % degli eventi supera 290 m), ma i loro numeri non sono stati letti **[seconda mano]** ([Springer s11053-020-09730-3](https://link.springer.com/article/10.1007/s11053-020-09730-3)).

Il perché delle due direzioni **[dedotto]**: i modelli di gittata massima sono **conservativi** perché calcolano un lancio a 45°, senza aria, sul frammento più favorito e col confinamento peggiore; e **non lo sono** quando la volata esce dalle loro ipotesi (cavità, giunti aperti, foro deviato, **burden reale minore di quello di progetto**, lancio da più in alto del punto d'arrivo). Un modello alimentato col burden di progetto invece di quello reale sottostima, ed è il caso che Roth vede arrivare all'ordine di Lundborg.

### Le zone di esclusione: nessuna distanza universale

Cánovas et al. scrivono che «for small-scale blasting, evacuation zones between 100 and 300 m must be applied, whereas for larger-scale blasting, more than 500 m are usually employed» **[letto]** ([Cánovas et al. 2026](https://www.aimspress.com/aimspress-data/aimsgeo/2026/2/PDF/geosci-12-02-017.pdf)). Il Queensland dà regole di progetto, non distanze: «Good blast design is the best way to avoid flyrock», burden circa da un terzo a metà della profondità del foro, borraggio di almeno **25 diametri** o pari al burden se maggiore **[letto]** ([Business Queensland](https://www.business.qld.gov.au/industries/mining-energy-water/explosives-fireworks/requirements/blasting/flyrock-precautions)). MSHA e Virginia chiedono di sgomberare l'area senza fissare una distanza **[seconda mano]** ([MSHA](https://www.msha.gov/news-media/announcements/2016/03/24/flyrock-dangers-best-practices)). In Italia le norme sugli esplosivi in cava stanno nel Titolo VIII del DPR 128/1959 (artt. 296–355), con ordine di servizio del direttore responsabile e competenze in parte regionali; **una distanza numerica non è stata trovata** **[seconda mano]** ([DPR 128/1959](https://www.provincia.bz.it/lavoro-economia/economia/downloads/DPR_12859_Polizia_delle_miniere_e_cave.pdf)).

| Punto da controllare in un'implementazione del flyrock | Che cosa può andare storto | Fonte |
|---|---|---|
| Unità di m in R&M | kg/m; in g/m il risultato sbaglia di ordini di grandezza | [dedotto] |
| B in R&M | burden **minimo** reale, non di progetto | [seconda mano] + [dedotto] |
| Valore di k | 13,5 / 20 / 27: la gittata scala con k² | [seconda mano] |
| Rifling | non può superare il cratering; serve per la direzione | [dedotto] |
| Coefficiente McKenzie | 11 (2009), 10 (2018), 9,74 (2022) | [letto] / [seconda mano] |
| Ø in McKenzie | mm; SDoB in m/kg^(1/3), al centro della carica che contribuisce | [letto] + [seconda mano] |
| d in Lundborg | **pollici** nella forma 260; in mm la costante è 30,1 | [letto] + [dedotto] |
| Forma di Lundborg usata come tetto | cratere (260) o gradino (40)? | [letto] |
| Gittata e distanza di sgombero | vanno separate; FoS dichiarato e con la sua origine | [letto] |
| Meccanismo che governa | mostrarlo, e mostrare la forbice di k | [dedotto] |

## La linea al 95 % della legge di sito è spesso più bassa del dovuto

### Che cosa vuol dire davvero «al 95 %»

La legge di sito delle vibrazioni è `PPV = K · SD^(−β)`, dove SD è la distanza scalata. Per stimarla si fa una regressione di **y = ln PPV** su **x = ln SD** con n volate. La retta che si ottiene, `ŷ = lnK − β·x`, descrive la **mediana** delle vibrazioni: metà delle volate sta sopra, metà sotto. La pratica inglese lo dice apertamente: la retta di regressione è «also known as the 50% confidence line as half of the data will be above the line and half below» **[letto]** ([Farnfield, Proof of Evidence, Craig yr Hesg 2022](https://communities.heidelbergmaterials.co.uk/sites/default/files/2024-08/APP9.1%20-%20Proof%20of%20Evidence%20of%20Dr%20Robert%20Farnfield_194919653_1.pdf)). Chiamarla «PPV medio» è improprio: la media di una lognormale è `exp(ŷ + s²/2)` **[dedotto]**.

Per progettare una volata serve un'altra cosa: un valore che **la prossima volata** non superi con il 95 % di probabilità. È il **limite superiore di previsione unilaterale**. La varianza di una nuova osservazione in x₀ è `σ²·(1 + 1/n + (x₀ − x̄)²/Sxx)`, e le statistiche seguono una t di Student con **n − 2 gradi di libertà** **[letto]** ([Wikipedia, Mean and predicted response](https://en.wikipedia.org/wiki/Mean_and_predicted_response)). Da qui la formula completa, ricostruita perché i testi di statistica (NIST, Penn State) non si sono aperti **[dedotto]**:

```
s      = sqrt( Σ residui² / (n - 2) )                  [log NATURALI]
h(x0)  = 1/n + (x0 - x̄)² / Sxx                          [leva; Sxx = Σ(xi - x̄)²]
ln PPV95(x0) = ŷ(x0) + t(0.95; n-2) · s · sqrt(1 + h(x0))
K95(x0)      = exp( lnK + t(0.95; n-2) · s · sqrt(1 + h(x0)) )
```

Non è una retta parallela: il margine **si allarga allontanandosi dal centro dei dati**. La formula che molti usano, `K95 = exp(lnK + 1,645·s)`, è il caso limite con infinite volate. Quanto sbaglia con poche volate **[dedotto, calcolato con scipy]** («centro» = x₀ al centro dei dati; «bordo» = all'estremo di n punti ugualmente distanziati):

| n volate | t₀,₉₅ | fattore giusto, centro | fattore giusto, bordo | rapporto con 1,645 (centro / bordo) | copertura vera di 1,645·s (centro / bordo) |
|---|---|---|---|---|---|
| 3 | 6,314 | 7,290 | 8,549 | 4,43 / 5,20 | 80,5 % / 78,1 % |
| 5 | 2,353 | 2,578 | 2,977 | 1,57 / 1,81 | 88,5 % / 85,8 % |
| 8 | 1,943 | 2,061 | 2,313 | 1,25 / 1,41 | 91,4 % / 89,2 % |
| 15 | 1,771 | 1,829 | 1,973 | 1,11 / 1,20 | 93,2 % / 91,8 % |
| 30 | 1,701 | 1,729 | 1,806 | 1,05 / 1,10 | 94,2 % / 93,4 % |
| 50 | 1,677 | 1,694 | 1,741 | 1,03 / 1,06 | 94,5 % / 94,0 % |

In concreto **[dedotto]**: con una dispersione s = 0,554 in logaritmi naturali (quella dell'esempio OSMRE, vedi sotto), `exp(1,645·s)` moltiplica K per **2,49**. Il moltiplicatore onesto con 5 volate è **4,17** al centro e **5,20** al bordo; con 8 volate 3,13 / 3,60; con 30 volate 2,61 / 2,72. Cioè con 5 volate la formula semplice dichiara un «PPV al 95 %» pari a circa il **60 %** di quello che dovrebbe dichiarare. Con 3 volate la t ha un solo grado di libertà e la banda si allarga di un fattore circa **55**: la risposta onesta è «non calcolabile con questi dati».

Ci sono tre trappole indipendenti in più **[dedotto]**. Se s è calcolata dividendo per **n invece di n − 2**, il margine si accorcia ancora di √(n/(n−2)): 1,73 volte con n = 3, 1,29 con n = 5, 1,15 con n = 8. Se s viene da **logaritmi decimali** e poi si fa `exp`, il margine si accorcia di ln 10 = **2,30** volte. E se la richiesta è che il 95 % di **tutte** le volate future stia sotto il limite (non solo «la prossima, in media»), serve un **limite di tolleranza 95/95**, più severo: fattore k = √h · t′₀,₉₅(n−2, non centralità z₀,₉₅/√h), che vale 5,08 / 5,55 con n = 5, 3,37 / 3,77 con n = 8, 2,23 / 2,46 con n = 30, 1,85 / 1,94 con n = 184 (centro / bordo); la formula è classica (Owen, Odeh) ma la fonte primaria non è stata aperta.

### Che cosa fanno OSMRE BIVDEP e la pratica di settore

Nessuna delle fonti di pratica aperte usa la t di Student o la leva. Il foglio federale americano **OSMRE BIVDEP 2.0** «generates a best-fit line… using a least squares regression analysis. An upper bound line is also generated… using a confidence interval of at least ninety-five (95) percent», e accetta fino a 220 volate **[letto]** ([OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)). La linea superiore ha **la stessa pendenza** della retta media («A = 37.18… Best Fit Line… A = 112.57… Upper Bound Line (95% Confidence)… B = −1.16»), il calcolo è protetto e la formula **non è scritta** **[letto]**. Rifacendo la regressione sulle 184 righe d'esempio della documentazione si ottengono pendenza −1,1591, intercetta **37,184** e R² = 0,8328, identici al documento; e log10(112,57/37,18) = 0,48111 = **2,0001·s** in log10. Quindi BIVDEP usa **retta media + 2·s (in log10), parallela, senza t e senza leva** **[dedotto, combacia a 4 cifre]**. Con 184 volate questa regola copre davvero il **97,6 %** delle nuove volate al centro; con poche volate meno: 91,7 % con n = 5, 94,6 % con n = 8, 97,0 % con n = 30 **[dedotto]**. Rispetto a 1,645·s, la regola di BIVDEP è più prudente del 22 % sul margine logaritmico. BIVDEP dichiara di seguire il capitolo 26 del Blasters' Handbook ISEE (18ª edizione), che non è stato aperto **[letto la citazione]**.

In Gran Bretagna le perizie parlano di «95% confidence line» costruita «via classic statistics», senza scrivere la formula **[letto]** ([Farnfield 2022](https://communities.heidelbergmaterials.co.uk/sites/default/files/2024-08/APP9.1%20-%20Proof%20of%20Evidence%20of%20Dr%20Robert%20Farnfield_194919653_1.pdf)). Lo studio d'impatto Cemex di Halkyn (2025) calcola linee al 95 % e al 99,9 % su **34 volate** e la carica massima per ritardo ammessa per stare sotto 6 mm/s al 95 % e 10 mm/s al 99 % **[letto]** ([Cemex, Halkyn ES cap. 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true)). La condizione tipo del governo britannico chiede che la vibrazione non superi «[6 mm/sec][10 mm/sec] in 95% of all blasts measured over any period of [6 months] and no individual blast shall exceed… [12 mm/sec]», misurata come «the maximum of three mutually perpendicular directions» **[letto]** ([UK Government, Annex M 2007](https://assets.publishing.service.gov.uk/media/5a78ec34ed915d042206667f/325943.pdf)). È una richiesta sulla **popolazione** delle volate: lo strumento coerente sarebbe il limite di tolleranza, o almeno quello di previsione con t e leva; la parallela a +k·s è un'approssimazione per molte volate **[dedotto]**. In pratica di settore «95 %» è un'etichetta, non una definizione statistica.

### Quante volate servono, e che cosa fare con poche

OSMRE è esplicito: «It is recommended the user enter a minimum of thirty (30) monitored blast events to ensure the evaluation are statistically valid», e R² dovrebbe essere almeno **0,70**, senza che sotto quella soglia i dati siano da buttare («The lower the R2, the greater the amount of data scatter») **[letto]** ([OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)). Cemex aggiorna il suo modello **ogni trimestre** con le nuove registrazioni **[letto]**. Con poche volate la via sensata è partire da una **legge regionale già nota** e aggiornarla con le misure locali (regressione bayesiana): la sismologia lo fa per le leggi del moto del suolo, e c'è almeno un lavoro sul PPV con selezione bayesiana del modello, ma **nessuna procedura di settore** è stata trovata **[seconda mano]** ([J. Seismology](https://link.springer.com/content/pdf/10.1007/s10950-018-9792-3.pdf); [Acta Geophysica 2022](https://link.springer.com/article/10.1007/s11600-022-00727-5)). Nella forma standard (normale–gamma inversa) la previsione per una nuova volata resta una t di Student, con gradi di libertà e leva «gonfiati» dalla legge di partenza; con una partenza piatta si ritrova esattamente il limite classico **[dedotto]**. Le soglie pratiche che ne escono **[dedotto]**: sotto 5 volate il limite non è usabile senza una legge di partenza; da circa 8 volate è usabile se dichiarato; da 30 (la soglia OSMRE) la differenza con 1,645·s è del 5–10 %.

### Radice quadrata, estrapolazione e dati che non sono indipendenti

La convenzione OSMRE è: «divide the distance by the square root (for ground vibration) or the cube root (for airblast) of the maximum charge-weight per delay» **[letto]**. La radice quadrata si giustifica col fatto che il foro è una carica cilindrica, il cui diametro va con la radice della carica (Dowding 1985) **[letto]** ([Miranda et al., O-Pitblast](https://downloads.o-pitblast.com/files/technical/A%20New%20Blast%20Vibrations%20Analysis%20Methodology.pdf)). BIVDEP indica anche che una distanza scalata di **55 ft/lb^(1/2)** fra 301 e 1000 piedi «provides a high level of confidence that damage to structures will not occur» **[letto]**. Per scegliere fra le due radici sui propri dati si può stimare il modello libero `ln PPV = a − b·ln D + c·ln W`: il rapporto c/b dice quale scala regge (0,5 radice quadrata, 0,33 cubica); se la carica per ritardo varia poco, i dati non sanno scegliere **[dedotto]**. Il modello di campo vicino di Holmberg–Persson (1979), per distanze paragonabili alla lunghezza della carica, non è stato trovato in fonti leggibili.

Fuori dal campo di distanze tarato il margine giusto cresce in fretta. Con dati su un'ampiezza unitaria di ln SD, il fattore che sostituisce 1,645 vale, per n = 8, **2,31** al bordo, **2,94** mezza ampiezza oltre e **3,76** un'ampiezza intera oltre; per n = 30, 1,81 / 2,02 / 2,33 **[dedotto]**. Cemex avverte che il modello «implicitly assumes the same, or similar, geology, explosive characteristics and application will continue to be used» e che un cambio richiede nuovo monitoraggio prima di usarlo per progettare **[letto]**. Nessuna fonte dà una soglia numerica di estrapolazione.

Altri tre punti **[letto]** e **[dedotto]**. Un solo valore anomalo sposta molto la retta dei minimi quadrati: O-Pitblast usa per questo la regressione a minimo residuo assoluto, e separa le leggi per zone del terreno; in tre esempi di validazione un reale di 7,33 mm/s era previsto 9,56 con la legge unica e 7,55 con quella per zona (lavoro di un'azienda di software, non revisionato) **[letto]** ([Miranda et al.](https://downloads.o-pitblast.com/files/technical/A%20New%20Blast%20Vibrations%20Analysis%20Methodology.pdf)). Togliere i valori anomali abbassa la linea al 95 %, quindi va motivato con una causa fisica (sensore mal fissato, trigger sbagliato) e non col residuo **[dedotto]**. E più sismografi della **stessa volata** non sono osservazioni indipendenti: contarli come n volate gonfia n e rende troppo stretta la banda; il denominatore onesto è il numero di volate **[dedotto]**.

| Punto da controllare in un'implementazione della legge di sito | Che cosa può andare storto | Fonte |
|---|---|---|
| Margine al 95 % | 1,645·s è giusto solo con molte volate; serve t(n−2)·√(1+h) | [letto] + [dedotto] |
| Divisore di s | n − 2, non n | [letto] |
| Base del logaritmo | `exp` con log naturali; `10^` con log10 | [dedotto] |
| Margine al punto usato | leva al SD richiesto, non al centro | [dedotto] |
| Fuori dal campo tarato | segnalare l'estrapolazione; il margine cresce | [dedotto] + [letto] Cemex |
| Poche volate | sotto ~5 «non calcolabile» o legge di partenza | [dedotto] |
| Numero minimo | 30 volate e R² ≥ 0,70 per OSMRE | [letto] |
| Radice della carica | quadrata per le vibrazioni, cubica per l'airblast | [letto] |
| Unità di n | volate, non registrazioni | [dedotto] |
| Nome della retta media | è la mediana, non la media | [letto] + [dedotto] |
| Valori anomali | esclusione dichiarata con causa fisica | [dedotto] |

## Conclusione

Dei quattro modelli, uno solo ha una teoria che dice quanto fidarsi del numero: la legge di sito delle vibrazioni. Proprio lì l'errore più comune è statistico e si corregge con una formula, la t di Student con la leva. Negli altri tre la cosa onesta da fare non è un calcolo più preciso, ma **dichiarare la forbice**. Per la pezzatura vuol dire un errore di un fattore 2 finché C(A) e C(n) non sono tarati su volate misurate. Per l'airblast vuol dire ±8 dB a una deviazione standard, più fino a 20 dB per il vento e 5–10 per la direzione. Per il flyrock vuol dire il valore di k (che pesa al quadrato), il meccanismo che governa e il tetto di Lundborg. Un numero mostrato con i decimali, senza la sua forbice, promette una precisione che la letteratura smentisce, e questo è il difetto che chi audita il codice deve cercare per primo.

Il secondo insegnamento riguarda le varianti. Il 19/20 contro 19/30, le tabelle JPS/JPA invertite, l'11, 10 o 9,74 di McKenzie, il 260 in pollici contro 30 in millimetri, le coppie in dB senza unità dichiarata: ognuna di queste scelte è una variante legittima che circola in letteratura, e nessuna fa fallire il programma. L'unico controllo che regge è chiedere a ogni costante **da quale fonte, di quale anno e in quali unità** viene, e scriverlo accanto al codice. Restano tre buchi che solo i testi originali possono chiudere: le equazioni di Cunningham 1983/1987 e di Ouchterlony 2005, il testo di Richards & Moore 2004 con la definizione esatta di k, e l'Appendice J di AS 2187.2.
