# Maglia e foro nelle volate a gradone: come lo fanno i software migliori e la letteratura

> Solo la «metà sul mondo». Il nostro codice NON è stato aperto né giudicato.
> Marcatura: **[letto]** = pagina/PDF aperto e passo letto; **[seconda mano]** = da risultato di
> ricerca o riassunto, pagina non letta; **[dedotto]** = mia deduzione.
> Strumenti usati: WebSearch + WebFetch (31 chiamate, 01/12/2026). Pagine rifiutate dai **siti**:
> `support.blastiq.com` (Orica SHOTPlus) → **403** sull'articolo «Pack Rows»; `e-mj.com` → **403**;
> modulo OSMRE Module3 → PDF oltre 10 MB, non leggibile; `help.maptek.com/blastlogic` radice e pagina
> «validation» → **404** (indirizzo indovinato da me). Il PDF Dyno Nobel 2010 è stato letto per intero
> estraendone il testo.

## 1. Regole empiriche e rapporti di progetto (burden, spaziatura, sottoperforazione, borraggio, diametro, altezza del gradone)

### Takeaway
Le fonti concordano sulla *forma* (tutto si scala sul burden, che si scala sul diametro e sulle densità)
ma non sui coefficienti: burden 24–40 × d, S/B 1,0–1,3 (fino a 1,6), sottoperforazione 0,2–0,5 B
(0,3 B la regola di Konya), borraggio 0,7–1,2 B (0,7 B pietrisco, 1,0 B detrito di perforazione),
rapporto di rigidità H/B ≥ 2 e ottimo verso 3–4. Ogni fonte le chiama «prima stima» da tarare in sito.

### Cited Findings
**Guida rapida Dyno Nobel 2010 («Blasting and Explosives Quick Reference Guide»)** — tutto [letto]
dal PDF ([Dyno Nobel 2010](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf)):
- Intestazione delle regole: «These rules provide a first estimate in the absence of any better data». [letto]
- Diametro del foro (mm) ≤ 15 × altezza del gradone (m); equivalente: altezza (m) ≥ D(mm)/15. [letto]
- Burden B = (25–40) × D; spaziatura S = 1,15 × B («gives an equilateral pattern»). [letto]
- Sottoperforazione = (3–15) × D. [letto]
- Lunghezza di carica C ≥ 20 D. [letto]
- Borraggio ≥ 20 × D oppure (0,7–1,2) × B. [letto]
- Rapporto di rigidità BH/B: 2–3,5 «good fragmentation»; > 3,5 «very good fragmentation». [letto]
- Pezzatura del materiale di borraggio = D/10 – D/20, «angular material with minimum fines». [letto]
- Pre-taglio: S = 12 × D, burden = 0,5 × burden di produzione, tratto scarico in testa = 10 D, 0,5 kg/m² di parete, fori NON borrati, tutti sullo stesso ritardo o a gruppi ≥ 5. [letto]
- Smooth blasting: S = 15 D (roccia dura) / 20 D (tenera); burden = 1,25 × S. [letto]
- Fattori di carica tipici nelle volate di massa: duro 0,7–0,8 kg/m³; medio 0,4–0,5; tenero 0,25–0,35; molto tenero 0,15–0,25. [letto]
- Formule di base: L = BH + SD; C = L − SL; V = B × S × BH × N; massa per foro = volume del tratto carico × densità; PF = esplosivo totale / volume; RBS = RWS × densità esplosivo / densità ANFO; lunghezza verticale di un foro inclinato = lunghezza misurata × cos α. [letto]
- **Burden al piede di un foro inclinato su una parete inclinata** (sezione «Angle faced holes»): Crest Burden (CB) = distanza del colletto dal ciglio; Toe Burden (TB) = (tan(FA) × H + CB) − (tan(HA) × H), con FA angolo della parete e HA angolo del foro dalla verticale; borraggio verticale = borraggio misurato × cos(HA). [letto]
- Tabella kg/m di colonna per diametro (25–121 mm) e densità (0,60–1,40 g/cm³), es. 102 mm a 0,85 g/cm³ → 6,95 kg/m; 89 mm a 1,20 → 7,47 kg/m. [letto]

**Corso Penn State MNG 230, «8.3.1 Bench Blasting»** — [letto] ([PSU](https://courses.ems.psu.edu/mng230/node/869)):
- B = K_B × D con K_B = 20 in sotterraneo e 25 in superficie, per ANFO e roccia ~2,5 g/cm³; «If the rock density is significantly greater or less than 2.5, then the factor should be examined». [letto]
- Correzione per esplosivo diverso: K_Bx = K_B × (BS_x)^½, BS = bulk strength relativa. [letto]
- S = K_S × B con K_S = 1–1,3; citato anche S:B tipico 1,25. [letto]
- Borraggio T = K_T × B con K_T = 0,7. [letto]
- Diametri da gradone: da 3" a 15"; la superficie usa la parte medio-alta dell'intervallo. [letto]
- La pagina non tratta la sottoperforazione né il rapporto di rigidità. [letto]

**Konya & Walter (metodo «Surface Blast Design» / ISEE)** — non ho potuto aprire il testo primario:
- Burden (piedi) = 3,15 × d_e (pollici) × (SG esplosivo / SG roccia)^⅓. [seconda mano] da un calcolatore ([formuladen](https://www.formuladen.com/en/burden-suggested-in-konya-formula-formula/Formula-9409)); un documento EPA usa le stesse variabili come «first-trial burden» ([EPA](https://semspub.epa.gov/work/01/550567.pdf)) [seconda mano].
- Konya: borraggio 0,7 B con pietrisco, 1,0 B con detrito di perforazione, **sottoperforazione 0,3 B**. [seconda mano] (tesi di dottorato, [Scholars' Mine](https://scholarsmine.mst.edu/cgi/viewcontent.cgi?article=3379&context=doctoral_dissertations)).
- Il modulo OSMRE dà 0,7 × B come «good first approximation» per il borraggio. [seconda mano] ([OSMRE Module 3](https://www.osmre.gov/sites/default/files/inline-files/Module3_0.pdf))
- Il metodo Konya applica poi correzioni geologiche moltiplicative al burden (K_d per l'ambiente deposizionale, K_s per la fratturazione); borraggio, sottoperforazione, spaziatura e tempi foro-foro e fila-fila sono «direct scaling» del burden; roccia più densa → burden minore («a sandstone will be blasted with a larger burden than a granite»). [letto] ([Pit & Quarry, Konya](https://www.pitandquarry.com/blasting-mechanics-material-properties-and-powder-factor/)) — i valori numerici di K_d/K_s stanno in tabelle non riportate nel testo.
- Rapporto di rigidità (H/B): sotto 2 «stiff», rompe male; 2–3,5 buono; sopra 4 eccellente; ottimo «around 4»; per combattere il fuori misura l'intervallo ideale è 3–4; aumentando la rigidità da 1 a 4 Konya aumenta anche la spaziatura (equazioni di spaziatura funzione di rigidità e tempi). [seconda mano] ([Pit & Quarry, stiffness ratio part 2](https://www.pitandquarry.com/overcoming-oversize-oversize-and-stiffness-ratio-part-2), [part 3 spacing](https://www.pitandquarry.com/overcoming-oversize-oversize-and-spacing-part-3/)).
- Profondità del foro / burden 1,4–4,0 nel gradone; fori più corti di 1,5 B danno onda d'aria e lancio eccessivi. [seconda mano] (stessi risultati di ricerca; fonte primaria non individuata con certezza).

**Altre fonti**:
- Ohio DOT: burden «usually 24 to 30 times the production hole diameter»; borraggio ≥ 0,7 B «to control the air blast». [seconda mano] ([ODOT 208](https://www.dot.state.oh.us/Divisions/ConstructionMgt/OnlineDocs/2009MOP/200%20Earthwork/208/208%20Rock%20Blasting.htm))
- Sottoperforazione 0,2–0,5 B, «one-third is a good guideline». [seconda mano] (corsi/slide da risultati di ricerca; non aperte)
- Atlas Powder (1987): diametro in pollici ≈ 1/10 dell'altezza del gradone (in piedi, [dedotto] — le unità non sono dichiarate nel riassunto). [seconda mano]
- S/B > 1 → frammentazione più fine; S/B < 1 → più grossa. [seconda mano]

### Inferences
- [dedotto] Le due regole sulla sottoperforazione non sono equivalenti: «3–15 × D» con D=102 mm dà 0,3–1,5 m; «0,3 B» con B=3 m dà 0,9 m. Un buon strumento dichiara **quale regola** applica invece di un numero solo.
- [dedotto] La catena gerarchica (densità roccia/esplosivo → B → S, T, J, tempi) è il cuore comune: chi cambia il diametro o l'esplosivo deve vedere *tutti* i rapporti ricalcolati insieme.
- [dedotto] Dyno Nobel e PSU scrivono «prima stima»: nessuna fonte presenta questi rapporti come vincoli; i software migliori li usano come **valori di partenza** e come **soglie di avviso**, non come verità.

### Gaps
- Testo primario dell'ISEE Blasters' Handbook e di Konya & Walter non aperto (libri a pagamento); la tabella di Konya rigidità → frammentazione/onda d'aria/lancio non confermata nei valori.
- Guide Orica e Austin Powder con i loro rapporti: non trovate in forma leggibile.

## 2. Come i software migliori progettano la maglia: rilievo della parete, burden al piede/al ciglio, editing foro per foro, prima fila

### Takeaway
Quello che distingue i migliori non è la griglia (tutti fanno quadrata/sfalsata/equilatera) ma il
**burden misurato in 3D contro la superficie reale della parete**, lungo il foro e sul tratto carico,
con mappa a colori, tolleranze e strumenti che spostano/inclinano i fori della prima fila finché il
burden rientra. SHOTPlus lo dichiara nelle note di versione; BlastLogic punta su validazione e flusso
dati con la perforatrice; i profilatori laser/drone (Face Profiler, BlastMetriX, Strayos) forniscono il
dato di parete.

### Cited Findings
**Orica SHOTPlus** (pagine di supporto 403 al fetch → tutto [seconda mano] dai risultati di ricerca):
- Il burden fra fori e una **superficie di parete registrata** si mostra come **heatmap**; i colori si basano su burden minimo/nominale/massimo definiti in «Design Data» per **tipo di foro**. [seconda mano] ([blastiq 4492987667993](https://support.blastiq.com/hc/en-us/articles/4492987667993))
- Versione 6.14.2: il **burden minimo ora si calcola sulla posizione delle cariche (deck)** e non sull'intera lunghezza del foro, «much more accurate». [seconda mano] ([note 6.14.2](https://support.blastiq.com/hc/en-us/articles/20650192033049-6-14-2-SHOTPlus-Release-Notes))
- Versione 6.23.5 (beta): **vista per fila** del burden di parete con burden nominale obiettivo e **tolleranza**; visualizzazione degli angoli dei fori solo per la prima fila. [seconda mano] ([note 6.23.5](https://support.blastiq.com/hc/en-us/articles/46598473061913))
- **Pack Rows**: progetta le file con burden minimo, massimo o nominale, misurato in un punto scelto (piede o colletto). [seconda mano] ([Pack Rows](https://support.blastiq.com/hc/en-us/articles/31888828878745-Using-the-Pack-Rows-Function) — 403 al fetch)
- **Blast Optimiser**: regola i singoli fori per bilanciare il burden davanti e dietro a ciascun foro. [seconda mano] ([Blast Optimiser](https://support.blastiq.com/hc/en-us/articles/31935418999577-Blast-Optimiser-Tool))

**Maptek Vulcan (modulo di progetto volata)** — [letto] ([Vulcan 2024.4 setup](https://help.maptek.com/vulcan/2024.4/Content/topics/OpenPit/Blast_Design_Bench/OpenPit_02SETUP.htm)):
- Maglie quadrata, sfalsata, equilatera (sullo sfalsato; la spaziatura è il lato del triangolo). [letto]
- Il progetto parte dalla **quota del piede** (inserita o calcolata da datum, numero di gradone, altezza), i fori si estendono fino al colletto a tutta altezza o a mezza altezza. [letto]
- Angolo = deviazione dalla verticale 0–90°, con l'avvertimento «This is NOT the dip of the hole, 60° is a down hole of 30° dip»; orientazione 0–360°. [letto]
- Sottoperforazione = profondità verticale sotto il piede. Fori più corti della lunghezza minima di perforazione non vengono creati. [letto]
- Una pagina affine avverte che la maglia equilatera con fori non rettilinei dà «poor results» e offre un punto di riferimento digitato **al piede** da cui i fori si proiettano fino alla superficie del colletto. [seconda mano] ([Vulcan spec pattern](https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Files/DrillandBlast_Files_Spec_Pattern.htm))

**Maptek BlastLogic** — [letto] ([help BlastLogic 2025.2, Hole](https://help.maptek.com/blastlogic/2025.2/topics/menus-and-tools/home/hole.htm)):
- Strumenti di foro: vista tabellare (esportabile PDF/CSV), creazione di pattern, **Edit Intervals** (sezioni del foro da superfici, distanza da una superficie o database di sondaggi), proprietà di foro singolo e **multiplo** (schede Design, Commenti, **Charge rule parameters**, proprietà custom). [letto]
- Scheda «Decks and intervals» con sotto-scheda **Charge plan** (cambia prodotti, lunghezze, masse di deck e innesco) e **Target charge plan** in sola lettura. [letto]
- La validazione non è fra gli strumenti di foro: rimanda al pannello «Validate Drilling» (misure as-drilled). [letto]
- BlastLogic «validate as-drilled holes to design within site defined parameters»; tolleranze e soglie configurabili per sito. [seconda mano] ([blog Maptek](https://www.maptek.com/blogs/blastlogic-august-blog/))
- Non ho trovato una fonte che confermi in BlastLogic un modulo di profilatura della parete/burden della prima fila. [seconda mano — assenza nei risultati, non provata]

**Datamine Aegis**: è dichiarato per volate **sotterranee** (stope, slot, carica, innesco, tempi). [seconda mano] ([docs Aegis](https://docs.dataminesoftware.com/Aegis/index.htm)) — quindi non è un riferimento per il gradone a cielo aperto. DataBlast non approfondito.

**O-Pitblast**: importazione topografia, modello 3D con ciglio e piede, progetto fori, aggiunta di fori dove serve ridurre il burden (caso studio in cava); app di campo con carica reale per foro, lunghezza, borraggio e KPI; confronto previsto/reale di volume e fattore di carica. [seconda mano] ([UME Belgrado](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/132/122), [mining-technology O-PitApp](https://www.mining-technology.com/products/o-pitapp/))

**JKSimBlast**: 2DBench = progetto di volate a cielo aperto in pianta 2D; 2DFace = progetto in sezione/parete con carica, collegamenti, simulazione di detonazione; componenti fori, deck, ritardi. [seconda mano] ([Scribd 2DFace](https://www.scribd.com/document/432129960/3-2DFace-pdf), [Scribd 2DBench tutorial](https://www.scribd.com/document/135646129/2DBench-Tutorial))

**Profilatura della parete (strumenti dato)**:
- LTI Face Profiler calcola altezze di gradone, **burden minimo e ottimale**, angoli e offset dei fori, profondità. [seconda mano] ([mining-technology](https://www.mining-technology.com/products/faceprofiler-blast-analysis/))
- MSHA: la profilatura indica dove la parete ha burden eccessivo o troppo scarso; il metodo manuale è la «burden pole» col metro per trovare il «maximum burden». [seconda mano] ([MSHA archivio](https://webarchive.library.unt.edu/web/20130221164646/http:/www.msha.gov/Accident_Prevention/ideas/face.pdf))
- Strayos (drone): il software rileva ciglio e piede, analizza il **burden 3D** trovando la distanza minima alla parete «anche quando non è in linea col foro», usa il burden ottimale come vincolo e **modifica inclinazione o posizione del colletto** del foro per rientrarvi. [letto] ([blog Strayos](https://blog.strayos.com/influence-of-front-row-burden-on-mining-2/)) — è un blog di produttore.
- Prima fila: Choudhary e Arora (2017, tre cave di calcare) riportano che una prima fila a **0,50–0,70 del burden di progetto** ha migliorato frammentazione, forma del cumulo e parete finale; 0,8–1,0 ha dato materiale congestionato e backbreak. [letto] *come citato nel blog Strayos* — studio originale non aperto. Le cifre «+20% tempo di scavo», «+25% pezzatura media» nel blog sono senza fonte. [letto]
- Parete non verticale: il burden della prima fila varia dal ciglio al piede. [seconda mano] ([Hustrulid cap. 4, Scribd](https://www.scribd.com/doc/248995248/Hustralid-Ch-4))

### Inferences
- [dedotto] Gerarchia di qualità emersa: (1) burden dichiarato = distanza fra file (Vulcan base); (2) burden al piede/ciglio con formula 2D su parete piana (Dyno Nobel TB); (3) burden minimo 3D contro superficie misurata lungo tutto il foro; (4) **solo sul tratto carico** (SHOTPlus 6.14.2) con tolleranza per fila e correzione automatica. Il salto fra (3) e (4) conta: il borraggio vicino al ciglio non deve far scattare un avviso di lancio, la carica sì.
- [dedotto] La prima fila è trattata come un caso a parte in tutte le fonti (burden proprio, angoli propri, vista propria).

### Gaps
- Manuali SHOTPlus non leggibili (403): i dettagli dell'algoritmo heatmap/Pack Rows restano di seconda mano.
- i-Blast e DataBlast: nessuna fonte utile trovata.
- Nessuna fonte primaria che confermi numeri per «distanza minima dal ciglio» del colletto.

## 3. Deck e air-deck; tappi di borraggio

### Takeaway
I software trattano il foro come una **sequenza di intervalli** (deck di esplosivo, inerte, aria,
borraggio) modificabili per foro e regolati da «charge rules»; nella letteratura la lunghezza ottimale
dell'air-deck non ha una regola di campo accettata: si prova in sito.

### Cited Findings
- BlastLogic: deck e intervalli per foro, charge plan modificabile, charge rule parameters per gruppi di fori. [letto] ([BlastLogic Hole](https://help.maptek.com/blastlogic/2025.2/topics/menus-and-tools/home/hole.htm))
- SHOTPlus calcola il burden minimo sulla posizione dei deck di carica. [seconda mano] ([note 6.14.2](https://support.blastiq.com/hc/en-us/articles/20650192033049-6-14-2-SHOTPlus-Release-Notes))
- JKSimBlast: fori, deck e ritardi come componenti. [seconda mano]
- Kirra (software open source di progetto volate): «Deck Builder» per assegnare gli esplosivi; i fori senza deck esplosivi vengono saltati dall'analisi di lancio. [letto] ([Kirra flyrock](https://brentbuffham.github.io/kirra-docs/analysis/flyrock.html))
- Air-deck: in laboratorio (blocchi di calcestruzzo) un air-deck pari al **20% della colonna** in posizione centrale dava la frammentazione migliore — risultato di laboratorio, non regola di campo. [seconda mano] ([Archiwum Górnictwa, Saqib](https://czasopisma.pan.pl//Content/132706/PDF/Archiwum-69-3-03-Shahab%20Saqib.pdf))
- Modellazione numerica: serve una lunghezza **minima** di air-deck per avere un beneficio in produzione. [seconda mano] ([OSTI 469032](https://www.osti.gov/biblio/469032))
- Prove in campo (Powder River Basin): air-deck di 8 e 16 ft, con overbreak oltre il ciglio nei primi progetti, poi corretti. [seconda mano] ([Lewis, Univ. Kentucky](https://pem.engr.uky.edu/sites/pem/files/17.%20Lewis%20-%20Blasting%20with%20Air%20Decks.pdf))
- OSMRE: air-deck con gas bag o tappi di buona qualità ottengono gli stessi risultati con meno tempo di carica. [seconda mano]
- Dyno Nobel «Stempac»: dispositivo di borraggio (tappi Stemtite + inerte frantumato in confezione) per fori orizzontali o in salita, posto dopo la carica. [letto] (PDF Dyno Nobel 2010)

### Inferences
- [dedotto] Un modello di foro «a intervalli» (ogni intervallo con tipo, lunghezza, prodotto, densità) è il requisito minimo che accomuna tutti i software visti; il borraggio intermedio e l'aria sono solo tipi di intervallo.

### Gaps
- Nessuna regola di campo pubblicata per la lunghezza dell'air-deck (in % della colonna) né per il rapporto borraggio/air-deck.

## 4. Fori inclinati: quando si usano e come si controlla il burden lungo il foro

### Takeaway
L'inclinazione rende il burden più uniforme fra ciglio e piede, riduce la sottoperforazione e il danno
al gradone sotto; il controllo si fa con la formula del burden al piede (2D) o, nei migliori, con la
distanza 3D minima dalla parete lungo il foro.

### Cited Findings
- Formula del burden al piede con angolo parete e angolo foro, e lunghezza verticale = lunghezza × cos α. [letto] (Dyno Nobel 2010)
- Auranen: geometria al piede più efficiente, **meno sottoperforazione, meno danno al gradone inferiore**, quota del piano mantenuta, miglior uso dell'energia; difficile coi rotary in roccia dura, facile con top-hammer idraulici. [seconda mano] ([Marklund/ACG](https://papers.acg.uwa.edu.au/d/708_16_Marklund/16_Marklund.pdf) — attribuzione Auranen dal riassunto)
- Miniere scandinave (AusIMM 1989, fori 200 mm): migliore selettività, condizioni di perforazione, pareti finali più ripide, più sicurezza; ad Aitik pre-taglio in fori a 70°. [seconda mano] ([AusIMM](https://www.ausimm.com/publications/conference-proceedings/second-large-open-pit-mining-conference-latrobe-valley-vic/inclined-blastholes-for-pit-wall-control-using-tamrock-4000-drill/))
- Vulcan: angolo misurato dalla verticale, non è il «dip». [letto]
- Strayos: correzione automatica dell'inclinazione della prima fila per rispettare il burden. [letto]

### Inferences
- [dedotto] Il «10–20°» spesso citato per i fori inclinati in cava non l'ho trovato in una fonte: non va usato come dato.

### Gaps
- Nessuna fonte con un intervallo di inclinazioni raccomandato per il gradone di cava.

## 5. Controlli prima dell'approvazione (validazione)

### Takeaway
I controlli dichiarati dai prodotti sono: burden minimo/massimo per foro contro la parete reale (sul
tratto carico), tolleranze per fila, rispetto as-drilled vs progetto entro soglie di sito, lunghezza
minima di perforazione, carica coerente con il foro; per il lancio, modelli empirici con soglie
(SDoB < 1 pericoloso) e fattore di sicurezza, con avvisi sui casi non calcolabili.

### Cited Findings
- SHOTPlus: heatmap min/nom/max per tipo di foro; tolleranza sul burden obiettivo per fila. [seconda mano]
- BlastLogic: validazione as-drilled contro progetto con soglie configurabili per sito. [seconda mano]
- Vulcan: fori sotto la lunghezza minima di perforazione non creati. [letto]
- **Kirra, analisi del lancio** — [letto] ([Kirra flyrock](https://brentbuffham.github.io/kirra-docs/analysis/flyrock.html)):
  - Richards & Moore (2004): face burst = (K²/g) × (√(kg/m) / burden)^2,6; cratering = idem con il borraggio; K roccia 13,5 (tenera) – 27 (dura), pubblicati 15–37, misurati 15,4–21,9 in quattro cave di calcare; default 20 con l'avvertenza «do not trust a default».
  - McKenzie (2009/2022): SDoB = (borraggio + (m/2) × diametro) / ∛(carica contributiva); gittata = 9,74 × SDoB^−2,167 × d_mm^⅔; **SDoB < 1,0 = fascia pericolosa**.
  - Lundborg (1974): gradone Lmax = 4,6 × d_mm^⅔; cratere 30 × d_mm^⅔; craterizzazione praticamente eliminata con borraggio > **40 diametri**.
  - Il burden usato è il **minimo verso una parete libera misurata** (ventaglio di 120° dal solo tratto carico), adottato solo se minore di quello dichiarato; avviso se > 3× il burden di progetto; resoconto «fori senza parete trovata» → superficie che non copre la maglia.
  - Fori saltati (e dichiarati) se senza carica, diametro 0, nessun deck esplosivo o borraggio < 0,5 m; fattore di sicurezza di default 2; i quattro modelli differiscono di circa 2× (246 fori: 132–248 m); la validazione in campo di McKenzie misurava in media 4,8× meno del previsto.
- EPA/formazione: burden insufficiente → roccia lanciata a distanze eccessive dalla parete. [seconda mano] ([EPA](https://semspub.epa.gov/work/01/550567.pdf))

### Inferences
- [dedotto] Il tratto comune dei controlli seri: ogni controllo **dichiara su quanti fori ha lavorato e quali ha saltato e perché** (Kirra lo fa esplicitamente); un verde senza denominatore non c'è.
- [dedotto] Controlli citati dalla richiesta ma non trovati documentati in fonti lette: fori sovrapposti/troppo vicini fra loro, distanza minima colletto–ciglio, carica vs capacità del foro. Sono plausibili (la capacità si ricava dalla tabella kg/m × lunghezza carica), ma non ho una fonte che li descriva in un prodotto.

### Gaps
- Elenco ufficiale dei controlli pre-approvazione di SHOTPlus/BlastIQ: pagine 403.
- Soglie numeriche standard di distanza colletto–ciglio: nessuna fonte trovata.
