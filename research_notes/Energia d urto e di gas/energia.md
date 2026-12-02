# Energia d'urto e energia di gas (bolla / heave) degli esplosivi commerciali — come si misura, valori pubblicati, e se la sola VOD la predice

Legenda: **[letto]** = pagina aperta con WebFetch (nota: il testo è passato da un riassuntore automatico, quindi i numeri delle tabelle sono riportati come li ha estratti lui; i calcoli derivati sono miei e marcati [dedotto]); **[seconda mano]** = solo frammento di risultato di ricerca o citazione; **[dedotto]** = mia inferenza o calcolo.

Limiti dello strumento in questa tornata (misurati, non creduti): `WebSearch` funziona; `WebFetch` ha letto Google Patents, ma ha ricevuto **403** da onemine.org (ISEE), yadda.icm.edu.pl (Bohanek 2013, Sanchidrián), uknowledge.uky.edu, msiac.nato.int, image-ppubs.uspto.gov; **503** da open.uct.ac.za; il PDF EPA/NSWC è una scansione senza testo. L'ultima ricerca (sul fattore d'urto di Bjarnholt) è stata interrotta dal servizio. Quindi **Persson-Holmberg-Lee, Cunningham, Sanchidrián & López, Brinkmann, Lownds non sono stati letti**: tutto ciò che li riguarda qui è di seconda mano o un vuoto dichiarato.

## 1. Il test subacqueo: definizioni di Es, Eb, correzioni, valori pubblicati per tipo di esplosivo

### Takeaway
Le tre serie di dati primari che ho aperto (tre brevetti USA con tabelle di prove subacquee) danno per l'**ANFO** una quota d'urto Es/(Es+Eb) **fra il 17% e il 40%** a seconda della carica, del confinamento e del laboratorio, e per l'**emulsione** **fra il 40% e il 47%**. Il dato più robusto non è il valore assoluto ma l'**ordinamento**: ANFO è sempre il più «a bolla», l'emulsione il più «a urto». Lo stesso ANFO cambia di oltre il doppio da un laboratorio all'altro, cioè il test misura anche la geometria della carica, non solo l'esplosivo.

### Cited Findings

**Definizioni e metodo**
- I parametri del test subacqueo sono: energia subacquea totale Eu, energia di bolla Eb, energia d'urto Es, pressione di picco Pm, periodo di pulsazione della bolla Tb [seconda mano] — [Study on Energy Output Characteristics of Aluminized Emulsion Explosive](https://www.researchgate.net/publication/372347967_Study_on_Energy_Output_Characteristics_of_Aluminized_Emulsion_Explosive)
- Bohanek, Dobrilović, Škrlec (2013, ANFO in vasca): energia d'urto equivalente espressa in **Pa²·s** (integrale del quadrato della pressione) ed energia di bolla equivalente calcolata dal **periodo della bolla**; i calcoli seguono la norma **EN 13763-15**; lo studio esamina anche la relazione di queste energie con la VOD dell'ANFO [seconda mano: solo frammento, PDF 403] — [Bohanek vol 10 4 2013](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-1705b0a8-7216-4e3e-a582-f9ec6aa0a4bc/c/Bohanek_vol_10_4_2013.pdf)
- Bjarnholt, «Strength Testing of Explosives by Underwater Detonation», *Propellants, Explosives, Pyrotechnics* **1978** (non 1976; DOI 10.1002/prep.19780030117): la **perdita di energia d'urto** fra la carica e il sensore (riscaldamento dell'acqua) è stata stimata correlando con dati di calorimetro di detonazione per alcuni esplosivi [seconda mano: solo abstract] — [zendy.io](https://zendy.io/title/10.1002/prep.19780030117)
- Vengono suggeriti standard di valutazione di picco, impulso, energia d'urto e di bolla, ma «servono procedure standardizzate» per confrontare dati di laboratori diversi [seconda mano] — [risultato di ricerca sull'aluminized emulsion / test subacqueo](https://www.researchgate.net/publication/372347967_Study_on_Energy_Output_Characteristics_of_Aluminized_Emulsion_Explosive)
- Per gli esplosivi militari in acqua profonda la ripartizione citata di solito è circa **53% all'impulso d'urto iniziale e 47% alla prima bolla** (attribuita a Swisdak) [seconda mano] — [tesi UCT (Malan)](https://open.uct.ac.za/bitstreams/9ac15ee5-6625-406a-a49e-aa293c641c3d/download); un documento ONR dà «circa il 50%» all'onda d'urto e il 50% alla bolla [seconda mano] — [ONR, Hydrodynamics of underwater explosions](https://www.onr.navy.mil/media/document/hydrodynamics-underwater-explosions)

**Valori pubblicati — Serie A: US 5,454,890 (emulsione incartucciata), Tabella 3, MJ/kg** [letto] — [US5454890A](https://patents.google.com/patent/US5454890A/en)

| Esplosivo | Ec calcolata | Eb bolla | Es urto | Et misurata | Efficienza | Eb/Es | Carica |
|---|---|---|---|---|---|---|---|
| Emulsione | 3,00 | 1,56 | 1,26 | 2,82 | 94% | 1,24 | 50 mm, 500 g |
| Emulsione drogata (AN in prill) | 3,25 | 1,65 | 1,11 | 2,76 | 85% | 1,49 | 50 mm, 500 g |
| Gelatina NG (27% NG) | 3,97 | 2,20 | 1,37 | 3,57 | 90% | 1,60 | 50 mm, 500 g |
| Slurry/watergel EGMN (5% Al) | 4,09 | 2,10 | 0,80 | «3,90» | 71% | 2,62 | 50 mm, 500 g |
| ANFO (94/6) | 3,72 | 1,85 | 0,38 | 2,23 | 60% | 4,87 | 75 mm, 500 g |

- Frasi testuali del brevetto: «emulsion is a high brisant explosive while ANFO is a high heave explosive, and doped emulsion, NG gelatin, and EGMN slurry are in between»; «In commercial blasting, too high shock energy or heavy energy are undesirable» [letto] — [US5454890A](https://patents.google.com/patent/US5454890A/en)
- VOD delle emulsioni dello stesso brevetto: da **4205 a 5121 m/s** in diametri 25–50 mm, densità 1,15–1,22 g/cc (es. formula 5: 4568 / 4739 / 5121 m/s a 25 / 32 / 50 mm) [letto] — [US5454890A](https://patents.google.com/patent/US5454890A/en)

**Serie B: US 6,214,140 (cariche da 6 pollici non confinate, innesco 1 lb di booster fuso, 22 °C; cal/g)** [letto] — [US6214140B1](https://patents.google.com/patent/US6214140B1/en)

| Prodotto | Densità | Urto (cal/g) | Bolla (cal/g) | Totale (cal/g) | VOD |
|---|---|---|---|---|---|
| ANFO standard | 0,87 g/cc | 348 | 519 | 867 | 12.470 ft/s (6 in.) |
| Emulsione standard | 1,25 g/cc | 331 | 381 | 712 | 19.000 ft/s (4 in.) |
| HANFO 60/40 | 1,29 g/cc | 224 | 310 | 534 | 14.200 ft/s (4 in.) |
| Watergel, Mix E | 1,19 g/cc | 330 | 387 | 717 | 17.120 ft/s (4 in.) |

- Testuale: aggiungere Yellow D all'ANFO aumenta la componente d'urto e riduce quella di bolla senza cambiare significativamente l'energia totale misurata [letto] — [US6214140B1](https://patents.google.com/patent/US6214140B1/en)
- ⚠️ Il riassuntore ha scritto «1 cal/g ≈ 4,184 MJ/kg»: **è sbagliato**, 1 cal/g = 4,184 kJ/kg. Conversioni corrette qui sotto [dedotto].

**Serie C: US 5,505,800 (ANRUB, gomma in AN; J/g, con deviazione standard)** [letto] — [US5505800A](https://patents.google.com/patent/US5505800A/en)

| Esplosivo | Latta da vernice 4 L, 350 g — SE | BE | Tubo d'acciaio 101,7 mm d.i., 500 mm, parete 6,3 mm — SE | BE |
|---|---|---|---|---|
| ANFO 94/6 | 693 (87) | 2217 (50) | 810 (19) | 2044 (27) |
| ANRUB grosso 93/7 | 440 (48) | 1659 (114) | 634 (6) | 1713 (39) |
| ANRUB fine 93/7 | 587 (51) | 1965 (102) | 732 (29) | 1914 (43) |

(Innesco: booster HDP-3, circa 140 g di pentolite; parte della tabella era impaginata male e alcune celle della riga 89,5/10,5 sono incerte.)
- Testuale: «The internal energy of the gas in the bubble, or the bubble energy, is equivalent to the heave energy»; «Even with heavy confinement it appears the underwater explosive reactions were incomplete» (l'esplosivo non resta a densità e pressione sufficienti mentre la bolla si espande); «In rock where the explosive gases cannot expand as freely as they do in water» le reazioni potrebbero completarsi e alzare l'heave effettivo [letto] — [US5505800A](https://patents.google.com/patent/US5505800A/en)

**Altri valori sparsi**
- TNT: energia subacquea totale **4,09 MJ/kg** (riferimento in uno studio su un alluminizzato CL-20 a 5,74 MJ/kg) [seconda mano] — [CJEM 2017376](https://www.energetic-materials.org.cn/weixin/2018/8/CJEM2017376.htm)
- Emulsione, carica da 10 kg: energia d'urto specifica di circa **0,7 MJ/kg** a 0,3 m [seconda mano] — [risultato di ricerca, ScienceDirect PVDF](https://www.sciencedirect.com/science/article/abs/pii/S0029801824010515)
- Uno studio ISEE: l'energia misurata dell'ANFO è risultata circa il **19% sotto** il valore teorico, in parte perché il diametro di 15 cm era troppo piccolo per una detonazione ideale [seconda mano: solo frammento, fonte non aperta] — [risultato di ricerca onemine «Underwater Explosions Part 1»](https://onemine.org/documents/underwater-explosions-part-1-estimation-of-the-test-method-for-the-determination-of-energy-content-of-explosives)

### Inferences
- **Quota d'urto Es/(Es+Eb) calcolata dalle tabelle [dedotto]:**
  - Serie A: emulsione **44,7%**; emulsione drogata **40,2%**; gelatina NG **38,4%**; watergel EGMN **27,6%** (usando Et = 0,80 + 2,10 = 2,90: il «3,90» della tabella è incompatibile sia con Es+Eb sia con l'efficienza 71% × 4,09 = 2,90, quindi è con ogni probabilità un refuso o un errore di estrazione); ANFO **17,0%**. In questa serie Et = Es + Eb esattamente (2,82 = 1,56 + 1,26; 2,23 = 1,85 + 0,38): **non sembra applicato un fattore d'urto** moltiplicativo su Es, ma il brevetto non lo dichiara nel testo estratto.
  - Serie B: ANFO **40,1%** (348 cal/g = 1,456 MJ/kg urto; 519 cal/g = 2,172 MJ/kg bolla; totale 3,628 MJ/kg); emulsione **46,5%** (1,385 + 1,594 = 2,979 MJ/kg); HANFO 60/40 **41,9%** (0,937 + 1,297 MJ/kg); watergel E **46,0%**.
  - Serie C: ANFO in latta **23,8%** (0,693 + 2,217 MJ/kg); ANFO in tubo d'acciaio 101,7 mm **28,4%** (0,810 + 2,044 MJ/kg). Il confinamento alza la quota d'urto dell'ANFO di circa 5 punti e abbassa la bolla.
- **Lo stesso ANFO va dal 17% al 40%** fra tre laboratori: 500 g in 75 mm (A), 350 g in latta (C), carica da 6 pollici con 1 lb di booster (B). Il valore di un singolo laboratorio non è una «proprietà dell'ANFO»; lo è l'ordinamento ANFO < HANFO/watergel < emulsione.
- Le energie d'urto del test subacqueo dipendono da se e come si applica la correzione per la perdita vicino alla carica (Bjarnholt): con il fattore d'urto la quota d'urto sale. I numeri delle tre serie non sono quindi direttamente confrontabili fra loro, e nemmeno con un valore «ideale».

### Gaps
- Non ho potuto leggere le formule esatte di Es, Eb e del **fattore d'urto μ** (Bjarnholt 1978, EN 13763-15, Cole 1948): il PDF di Bohanek e il testo di Bjarnholt erano inaccessibili, la ricerca dedicata è stata interrotta. Dalla conoscenza generale (non verificata in questa tornata) la forma consueta è Es ∝ (4πR²/ρw·cw)·∫p²dt, Eb ∝ Ph^2,5·Tb³/ρw^1,5, Et = μ·Es + Eb con μ funzione crescente della pressione di detonazione — **da verificare sulla fonte primaria prima di usarla**.
- Mancano valori di prova subacquea per **PETN**, **dinamite** commerciale, **emulsione sfusa (bulk)** e **heavy ANFO** di produttori (Orica, Dyno Nobel, Maxam, Austin, Sasol): non ho trovato schede tecniche che pubblichino Es ed Eb separati. Le schede che ho visto citate riportano RWS/RBS ed energia «effettiva», non la ripartizione.
- Non è stato possibile leggere i lavori ISEE di Sanchidrián/Castedo/López sul test subacqueo né il «Underwater Explosions Part 1» (onemine 403).

## 2. Approcci teorici: che quota dell'energia va in urto per esplosivi a VOD bassa e alta? Esiste una relazione pubblicata con la VOD o con P ≈ ρ·VOD²/4?

### Takeaway
Non ho trovato **nessuna** relazione pubblicata che ricavi la quota d'urto dalla sola VOD, né tanto meno la forma (VOD² − 3000²)/(6000² − 3000²). I dati misurati la smentiscono quantitativamente: con quella formula l'emulsione a ~5800 m/s avrebbe il 91% d'urto, mentre il test subacqueo le dà 40–47%; l'ANFO a 3800 m/s avrebbe il 20%, mentre lo stesso laboratorio gli dà il 40%. La pressione di detonazione (che dipende da densità **e** VOD) ordina gli esplosivi nella direzione giusta, ma la differenza di quota d'urto misurata fra ANFO ed emulsione è di pochi punti percentuali in un laboratorio e di 27 punti in un altro, non di 70.

### Cited Findings
- Laboratorio B: ANFO **12.470 ft/s** (= 3801 m/s [dedotto]) → quota d'urto **40,1%**; emulsione **19.000 ft/s** (= 5791 m/s) → **46,5%**; HANFO **14.200 ft/s** (= 4328 m/s) → **41,9%**; watergel **17.120 ft/s** (= 5218 m/s) → **46,0%** [valori letti, quote dedotte] — [US6214140B1](https://patents.google.com/patent/US6214140B1/en)
- Laboratorio B: l'aggiunta di Yellow D all'ANFO porta la VOD da 12.470 a 13.970 e 15.430 ft/s, mentre l'urto sale da 348 a 381 e 390 cal/g e la bolla scende da 519 a 496 e 474 cal/g, a totale quasi costante (867 → 877 → 864) [letto] — [US6214140B1](https://patents.google.com/patent/US6214140B1/en)
- Laboratorio C: ANFO e ANRUB — l'ANRUB ha VOD «consistently lower» dell'ANFO e anche **meno urto e meno bolla** (non solo meno urto), per reazione incompleta [letto] — [US5505800A](https://patents.google.com/patent/US5505800A/en)
- Price & Ghee: il lavoro di espansione idrodinamico è il lavoro pressione-volume dal punto CJ meno l'energia di compressione d'urto [seconda mano] — [Price/Ghee, CEJEM 2009](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-article-BAT1-0034-0035/c/httpwww_wydawnictwa_ipo_waw_plcejemcejem-3-4-2009price.pdf)
- EXPLO5 adatta i dati pressione-volume lungo l'isentropica d'espansione con il modello JWL per calcolare l'energia disponibile per il lavoro meccanico; l'energia calcolata con codici a **reazione parziale** correla strettamente con l'energia utile dell'esplosivo [seconda mano] — [frammento di ricerca, CEJEM](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-9d0b126d-933d-4c4a-9725-c00acdda8f16/c/17_27_HEM_13.pdf)
- Sanchidrián et al.: costanti JWL per ANFO ed emulsioni ricavate dalla prova del cilindro, con energia d'espansione in funzione del volume relativo; metodo valutato su **tredici** serie di dati di esplosivi commerciali di tipo ANFO ed emulsione [seconda mano: PDF 403] — [Sanchidrián v12 2](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-6a63833e-ae2e-4ebb-9737-081a3ce0cdaf/c/Sanchidrian_v12_2.pdf)
- L'ANFO ha una zona di reazione larga (decine di mm), fronte d'urto curvo e **reazione parziale** alla fine della zona che sostiene la detonazione [seconda mano] — [frammento di ricerca, RGN Zagabria](https://repozitorij.rgn.unizg.hr/islandora/object/rgn:1786/datastream/FILE0/view)
- Un lavoro sovietico conclude che l'energia trasmessa alla roccia «aumenta con la potenza (velocità di detonazione)» dell'esplosivo [seconda mano] — [Springer BF02501809](https://link.springer.com/article/10.1007/BF02501809)
- Bilanci energetici in roccia: Ouchterlony et al. (cave) stimano che **60–70%** dell'energia sia trasmessa alla roccia (passaggio estratto male, cautela); un altro studio misura al massimo il **26%** del calore d'esplosione; Calnan riporta che i lavori precedenti spiegano meno del **30%** e i suoi il **73%** [tutto seconda mano] — [frammenti di ricerca, Calnan/Kentucky](https://uknowledge.uky.edu/mng_etds/24)

### Inferences
- **Confronto diretto formula ↔ misura [dedotto]**: quota = (VOD² − 9·10⁶)/(27·10⁶):
  - ANFO 3801 m/s → **20,1%**; misurato 40,1% (lab B), 17,0% (lab A, VOD non dichiarata), 23,8–28,4% (lab C);
  - HANFO 4328 m/s → **36,0%**; misurato 41,9%;
  - watergel 5218 m/s → **67,5%**; misurato 46,0%;
  - emulsione 5791 m/s → **90,9%**; misurato 46,5% (lab B), 44,7% (lab A).
  Nella stessa serie (lab B) la formula fa variare la quota di **71 punti** fra ANFO ed emulsione; la misura di **6,4 punti**. La formula **esagera di un ordine di grandezza la sensibilità alla VOD** e satura (96%) dove nessun esplosivo commerciale misurato supera il 47%.
- Un fatto della serie B contraddice la premessa stessa della formula: la VOD cresce del **24%** (12.470 → 15.430 ft/s) e la quota d'urto sale solo da 40,1% a 45,1%, mentre con la formula andrebbe da 20% a 49%.
- Una relazione con la **pressione di detonazione** P ≈ ρ·VOD²/4 avrebbe almeno il merito di includere la densità: ANFO 0,87 g/cc × 3801² / 4 ≈ **3,1 GPa**, emulsione 1,25 × 5791² / 4 ≈ **10,5 GPa** [dedotto]. Ma anche lì il salto di pressione (×3,3) corrisponde a un salto di quota d'urto modesto. Nessuna fonte letta propone una legge quota-d'urto = f(P).
- La serie C indica che la riduzione di VOD per **reazione incompleta** taglia tutte e due le componenti, non sposta energia dall'urto alla bolla: una VOD bassa non implica automaticamente «più heave», può implicare **meno energia totale liberata in tempo utile**.

### Gaps
- Non ho letto **Persson, Holmberg & Lee** (*Rock Blasting and Explosives Engineering*), **Sanchidrián & López** («Calculation of the energy of explosives with a partial reaction model»), **Lownds (PRODET)**, **Cook**, **Brinkmann**: nessun testo raggiungibile. Non posso dire quale frazione teorica ciascuno attribuisce all'urto.
- Di Brinkmann so solo, di seconda mano, che separò sperimentalmente i due meccanismi con un **rivestimento del foro** che limita la penetrazione dei gas lasciando quasi invariata l'onda di sforzo (SPIE 1987; FRAGBLAST 2) — [SPIE](https://nanolithography.spiedigitallibrary.org/conference-proceedings-of-spie/674/0000/Rock-Fragmentation-And-Heave-From-Stoping-Blastholes-During-Controlled-Gas/10.1117/12.975567.full). I numeri non li ho.

## 3. L'impostazione «urto contro heave» è ancora accettata o è criticata?

### Takeaway
È ancora il linguaggio corrente di brevetti e manuali, ma chi lo usa con cura lo tratta come una **ripartizione misurata in acqua** che non si trasferisce tale e quale alla roccia: l'acqua non confina come la roccia, le reazioni lente dell'ANFO in acqua non si completano, e le misure in roccia mancano. Non ho trovato (perché inaccessibile, non perché assente) un testo esplicito di Ouchterlony, Sanchidrián o Persson che la dichiari superata.

### Cited Findings
- La tesi dell'Università del Kentucky (che cita Ouchterlony et al. e Sanchidrián) descrive ancora la detonazione in due fasi, «Shock Energy» e «Heave Energy», trattando la ripartizione come problema di modellazione [seconda mano] — [UKnowledge mng_etds](https://uknowledge.uky.edu/cgi/viewcontent.cgi?httpsredir=1&article=1026&context=mng_etds)
- Wieland (ISEE 2007): modella il lavoro d'espansione totale (TXW) come somma di urto e heave in acqua/roccia e osserva che **per la roccia non esistono risultati di tiro comparabili**, perché le misure in roccia restano difficili «if not intractable» [seconda mano: abstract indicizzato, pagina 403] — [Relative Shock And Heave – Underwater, Rock And Thermodynamic Irreversibility](https://onemine.org/documents/relative-shock-and-heave-underwater-rock-and-thermodynamic-irreversibility)
- Cunningham (ISEE): l'energia da sola non basta a prevedere i risultati, si guardano le sue manifestazioni, **pressione e temperatura**; la prestazione è legata direttamente all'**impulso di pressione sulla parete del foro** [seconda mano: abstract] — [Breakthrough in the Portrayal of Explosive Energy](https://onemine.org/documents/breakthrough-in-the-portrayal-of-explosive-energy); [Defining Detonation Energy for Practical Blasting](https://onemine.org/documents/defining-detonation-energy-fro-practical-blasting)
- US 5,505,800: la bolla in acqua sottostima l'heave in roccia per gli AN-combustibile, perché in acqua le reazioni restano incomplete anche con confinamento pesante [letto] — [US5505800A](https://patents.google.com/patent/US5505800A/en)
- MSIAC (NATO), rapporto O-012 «About the Misuse of Detonation Velocities for the Characterization of High Explosives» [seconda mano: solo titolo, pagina 403] — [MSIAC](https://www.msiac.nato.int/publication/o-012-about-the-misuse-of-detonation-velocities-for-the-characterization-of-high-explosives/)

### Inferences
- Per uno strumento che stampa «heave 80%» la critica pertinente non è che la distinzione urto/gas non esista, ma che (a) il numero vale per **una prova in acqua con una carica e un laboratorio precisi**, (b) non è funzione della sola VOD, (c) in roccia la quota «gas» dell'ANFO può essere **maggiore** di quella misurata in acqua (reazione che si completa) e quella d'urto dipende dall'impedenza della roccia, che la formula ignora [dedotto].

### Gaps
- Nessun testo primario di Ouchterlony, Sanchidrián o Persson letto su questo punto; l'eventuale critica esplicita resta da verificare.

## 4. VOD tipica dell'ANFO in fori da circa 100 mm e come confinamento e diametro spostano la ripartizione

### Takeaway
L'ANFO è non ideale: la VOD CJ stimata è circa 4800 m/s, ma in fori da 89 mm in granito è stata misurata **3550 m/s**, in cariche da 6 pollici non confinate **3801 m/s**, in fori da 381 mm **4370–4380 m/s**. Un valore di 3800 m/s per 100 mm è quindi plausibile come ordine di grandezza. Più confinamento e diametro alzano VOD e quota d'urto misurata (23,8% → 28,4% passando dalla latta al tubo d'acciaio da 101,7 mm).

### Cited Findings
- VOD CJ dell'ANFO standard stimata **4,8 mm/µs**, con calo marcato al diminuire del raggio di carica [seconda mano] — [Jackson 2017, CYLEX ANFO (LANL)](https://public.lanl.gov/sjackson/papers/2017-Jackson-CYLEX_ANFO.pdf)
- VOD dell'ANFO in fori (Tabella 2 del brevetto): granito, foro **89 mm**: **3550 m/s**; minerale di ferro, foro **381 mm**: **4370, 4380 m/s**; minerale di ferro tenero, 381 mm: **4350 m/s** [letto] — [US5505800A](https://patents.google.com/patent/US5505800A/en)
- ANFO standard, carica da 6 pollici (152 mm) non confinata: **12.470 ft/s** (= 3801 m/s [dedotto]), densità 0,87 g/cc [letto] — [US6214140B1](https://patents.google.com/patent/US6214140B1/en)
- Kumtor (tesi METU): la VOD in sito cresce con diametro del foro e grado di confinamento; l'ANFO bagnato ha VOD più bassa [seconda mano] — [METU](https://open.metu.edu.tr/bitstream/handle/11511/21051/index.pdf)
- NIRM (India): VOD dell'ANFO maggiore in fori da 250 mm che da 115 mm [seconda mano] — [rapporto 2001 Ministry of Coal](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/2001%20Ministry%20of%20Coal.pdf)
- Energies 2022: forte correlazione fra rapporto massa del confinamento / massa dell'esplosivo (M/C) e VOD dell'ANFO [seconda mano] — [DOAJ, Energies giugno 2022](https://doaj.org/article/7345abd34e98406b8f64586123d4b60f)
- Confinamento e ripartizione: ANFO in latta (350 g) SE 693 / BE 2217 J/g; in tubo d'acciaio 101,7 mm SE 810 / BE 2044 J/g [letto] — [US5505800A](https://patents.google.com/patent/US5505800A/en)

### Inferences
- Con l'interpolazione lineare fra 89 mm (3550 m/s) e 152 mm (3801 m/s), circa **3600–3700 m/s** per 100 mm in roccia dura, ma i due dati vengono da laboratori e confinamenti diversi: è un ordine di grandezza, non un valore [dedotto].
- Il confinamento sposta la quota d'urto **in su** di circa 5 punti e la bolla in giù; la formula VOD-only cattura il verso (più VOD → più urto) ma non l'ampiezza, e non distingue l'effetto della densità né quello della reazione incompleta [dedotto].

### Gaps
- Nessun dato letto che misuri la ripartizione urto/bolla della stessa carica di ANFO in funzione **sistematica** del diametro (es. 75 / 100 / 150 / 250 mm). Bohanek et al. 2013 sembrano studiare proprio la relazione energia–VOD dell'ANFO, ma il PDF non era raggiungibile.
