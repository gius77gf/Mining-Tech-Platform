# Come appare a schermo una simulazione di volata fatta bene (solo la metà sul mondo)

Note di ricerca, 01/12/2026. Questa è **solo la metà sul mondo**: il codice di Genesi non è stato aperto né giudicato.
Marcatura: **[letto]** = testo o immagine aperti davvero in questa ricerca; **[seconda mano]** = da risultati di ricerca o da sintesi, senza aprire la fonte primaria; **[dedotto]** = ragionamento di chi scrive, non scritto in nessuna fonte.
I due rapporti precedenti (`reports/Realismo visivo dello sparo 3D.md`, `reports/Movimento della roccia lungo il gradone.md`) coprono già i numeri della fisica, i colori dei fumi AEISG e le funzioni di Maptek BlastLogic. Qui si guarda **la presentazione visiva**. Dove una cosa era già nei rapporti la si cita solo per collegarla.

Le immagini di riferimento, **solo per uso interno**, stanno in
`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/sparo/` (12 file, tutti aperti e guardati). ⚠️ Lo scratchpad non è durevole: se servono domani vanno copiate altrove. Le fonti restano protette dal diritto d'autore e non vanno pubblicate.

## 1. Simulazioni DEM e fisiche accademiche/industriali: come disegnano le particelle

### Takeaway
Le tre simulazioni pubbliche guardate (Itasca PFC3D, CSIRO Benchblaster, Sandia DMC) **non nascondono che le particelle sono sfere**. Tutte mostrano **la stessa scena colorata ogni volta per una sola grandezza**: istante d'innesco, quota di partenza, velocità, spostamento o materiale. Accanto mettono sempre **legenda con unità, istante (t = …) e numero di particelle**. Il fondo è neutro (bianco o blu), la geometria fissa è grigia, e la credibilità viene dal **confronto con la misura**: fotogrammi del film e profilo rilevato del cumulo. Il realismo fotografico non c'entra.

### Cited Findings

**Itasca PFC3D 9.5, esempio «Rock Blasting Throw»** — [pagina dell'esempio](https://docs.itascacg.com/itasca950/pfc/pfcmodule/test3d/example_applications/BlastingThrow/BlastingThrow.html) [letto]; immagini 01–04 [letto, guardate]
- Sei figure della **stessa scena**: configurazione iniziale; particelle colorate per **istante assegnato di partenza**; per **quota iniziale**; per **modulo della velocità dopo 300 ms**; **sezione verticale del cumulo a y=0** colorata per **distanza percorsa**; cumulo finale **4,5 s** dopo l'inizio. Ogni grafico è esportato a 3800×3400 px [letto].
- Impaginazione (immagini 01–04) [letto]: un **pannello a sinistra** porta il titolo del programma, il **nome della grandezza** («Initiation timing», «Ball velocity_mag», «Ball displacement_mag»), il **conteggio delle sfere** («Balls (65160)») e una **legenda a gradini** con 9–12 classi. A destra la vista 3D su **fondo bianco**, con pareti e gradoni come **facce grigie piatte** e i bordi dei triangoli in vista. In basso a destra c'è la terna di assi X/Y/Z.
- La **scala di colori è un arcobaleno a gradini** blu→ciano→verde→giallo→arancio→rosso. I gradini sono numerici (per esempio 0,00E+00…1,10E+00 per i tempi, 0…4,00E+00 per la velocità, 6,12E-01…8,25E+00 per lo spostamento) [letto, immagini 01–03].
- **Immagine 01 (tempi)**: la colonna di sfere vista dal fronte mostra **blocchi a gradini** di colore, una macchia per foro. L'innesco va dal blu in basso a sinistra al rosso in alto a destra, quindi la sequenza si legge **come una diagonale di colore** [letto].
- **Immagine 02 (velocità a 300 ms)**: il gruppo di sfere già partito è **tutto rosso**, cioè fondo scala a 4 m/s. Il resto ancora fermo è **tutto blu**. In mezzo c'è una fascia sottile giallo-verde. È una scala che **satura**: dice «chi si muove e chi no», non le sfumature [letto].
- **Immagine 03 (sezione)**: il cumulo tagliato ha un **gradiente orizzontale**. Il materiale al piede avanzato (arancio-giallo, ~7–8 m) ha viaggiato più del retro (blu, ~1–2 m). È la vista che fa capire **dove è finita la roccia** [letto].
- **Immagine 04 (finale)**: cumulo di **sfere color sabbia uniformi** (legenda «ball»), senza grandezza associata, appoggiato a una rampa grigia. È la vista meno informativa delle quattro [dedotto dal confronto fra le immagini].

**CSIRO Benchblaster (Cummins, Cleary et al., MODSIM 2023)** — [PDF](https://mssanz.org.au/modsim2023/files/cummins.pdf) [letto, figure estratte dal PDF e guardate: immagini 05–07]
- **Immagine 07 (Fig. 8, «Visualization of simulation mid-blast»)** [letto]: vista 3D obliqua **da dietro-alto**, con tempo scritto in grande in alto a sinistra («**Time = 1.5 s**»). La barra di colore orizzontale in basso a sinistra dice «**Speed (m/s)**», scala **0–20**, colormap tipo *jet* (blu→ciano→verde→giallo→rosso). Sono milioni di particelle piccole di **grandezze diverse**, disegnate come sfere ombreggiate con bordo scuro. Il banco intatto e il piazzale restano **blu pieni**, perché fermi. La massa lanciata forma una **tenda curva** che si apre a ventaglio: è più veloce (giallo-rosso) **al piede del fronte** e più lenta (blu-ciano) verso il retro e in alto. In cima c'è una **nuvola rada di particelle singole** verdi-rosse più veloci, cioè i proiettati. Sul piazzale le particelle si vedono una per una come puntini.
- Il testo dice che l'utente può **colorare le particelle per velocità, forza o materiale** e che le animazioni mostrano le particelle **espulse dalle zone di volata** [letto, p. 6].
- Requisito di interfaccia scritto: poter **accendere e spegnere** superficie, fori e particelle, **regolarne la trasparenza** e **colorarli per attributo**: la superficie per quota, i fori per **istante di detonazione o durata** [letto, p. 4].
- Fig. 6 (anteprima del banco, vista nella pagina renderizzata) [letto]: superficie a triangoli **colorata per quota** (rosso-arancio-verde-blu) su **fondo blu-violetto**, fori come **cilindretti rossi**, terna di assi.
- **Immagini 05–06 (Fig. 2, foto vere)** [letto, guardate]. La 05 mostra una volata in corso in miniera a cielo aperto. Su una fila ci sono **getti verticali bianco-grigi** dalle bocche dei fori, sottili come pennacchi. Davanti la roccia **marrone-ocra** scende in avanti come una **cortina scura e polverosa**, con polvere color terra che sale dalla massa in moto. Il ripiano superiore è grigio. La 06 mostra il cumulo finale: superficie **grumosa**, materiale **grigio e marrone-arancio mescolati**, nessuna nube residua. Didascalia del testo: «la roccia si muove in avanti con lo **spostamento maggiore a metà altezza**» e «le rocce grigie e arancio adiacenti sono state **mescolate**» [letto, p. 2].

**Sandia DMC (Distinct Motion Code), Lee Ranch** — [OSTI 10162263](https://www.osti.gov/servlets/purl/10162263) [letto: testo estratto e Fig. 5 guardata, immagine 08]
- **Immagine 08 (Fig. 5)** [letto]: **quattro fotogrammi** di una sezione 2D in bianco e nero, con le sfere come **cerchietti/puntini neri** e il tempo scritto in ogni riquadro: «DMC simulation Time = 100 ms / 500 ms / 1.0 s / 7.0 s». Gli assi sono in metri (x 0–105, quota 0–30). La sequenza si legge da sola: a 100 ms il fronte è ancora intero con **fessure diagonali** visibili, a 500 ms la faccia **si incurva in avanti**, a 1,0 s la massa è **sciolta e sollevata**, a 7,0 s c'è un **cumulo basso disteso** fino al piede della scarpata opposta. Sotto c'è il grafico **quota/distanza** che sovrappone il **gradone rilevato**, il gradone del modello, il **cumulo calcolato**, il **cumulo rilevato** e la previsione SABREX.
- Il moto del fronte era stato filmato con una camera **Locam a 350 fotogrammi/s**, posta **a circa 300 m**, quasi parallela al fronte. Il cast misurato era del 29%, quello calcolato del 28% [letto, testo p. 5].
- Il modello aveva **1960 sfere**. Un angolo d'impacchettamento massimo di 30° «permette una faccia frontale **curva** durante il sollevamento» [letto].
- Altri articoli DMC (secondo la sintesi di ricerca) mostrano figure a 50 ms e 200 ms con **frecce di velocità** sulle sfere [seconda mano: [OSTI 5721844](https://www.osti.gov/biblio/5721844), [OSTI 6194055](https://www.osti.gov/servlets/purl/6194055)]. Esiste anche uno studio sul **tracciamento degli strati geologici** durante la volata, che fa pensare a una colorazione **per strato d'origine** [seconda mano, solo titolo: [OSTI 10122698](https://www.osti.gov/biblio/10122698)].

**Itasca Blo-Up**: Itasca dichiara che **non è in vendita** e lo usa solo in consulenza. Gli output dichiarati sono il profilo finale del cumulo, le velocità dei frammenti, la pressione del gas nel foro e la granulometria [seconda mano: [Itasca Blo-Up](https://www.itascacg.com/staging/cn/software/blo-up), [validazione Blo-Up 2.5](https://itascacg.com/staging/cn/technical-papers/numerical-modeling-of-rock-blasting-validation-tests-for-blo-up-2-5)]. Non è stata trovata nessuna immagine pubblica della sua animazione.

**Blast Movement Technologies (BMT)**: la visualizzazione è un visore 3D che mostra i **blocchi di minerale prima e dopo** la volata. I **vettori 3D** del moto di ogni sensore BMM vengono calcolati dopo la volata [seconda mano: [ProtoTech, caso BMT](https://prototechsolutions.com/portfolio/bmm-blast-movement-monitor-explorer-a-3d-viewer-for-bmt); [E&MJ](https://emj.epubxp.com/i/98266/58)]. Orica OREPro 3D trasforma il modello di tenore in posto in un modello «rigonfiato» dopo la volata tramite i «SmartVectors» [seconda mano: [Engineering News](https://www.engineeringnews.co.za/article/orica-expands-digital-capability-with-3d-blast-movement-technology-2021-10-29)]. Hexagon ha lanciato una «Blast Movement Intelligence» con IA [seconda mano: [Hexagon](https://hexagon.com/about/news-media/press-releases/2024/global-release-of-hexagons-ai-powered-blast-movement-intelligence)].

**SPH / LS-DYNA**: esistono articoli ad accesso aperto su volate a gradone con accoppiamento FEM-SPH, che si occupano anche dei proiettati e dell'effetto di bloccaggio a 25/50 ms. Nessuna loro figura è stata aperta [seconda mano: [MDPI Appl. Sci. 2023](https://www.mdpi.com/2076-3417/13/1/348/html), [FDMP 2026](https://www.techscience.com/fdmp/v22n6/67875/html), [Atlantis Press 2016](https://atlantis-press.com/article/25867042.pdf)].

### Inferences
- **Il codice visivo comune** delle simulazioni di ricerca è sempre lo stesso: particelle a sfera, **una grandezza per immagine**, colormap blu→rosso, **legenda con unità e scala numerica**, **tempo in sovrimpressione**, geometria fissa grigia e neutra, **sezione verticale** del cumulo per far vedere dove finisce la roccia. È il «linguaggio» che un tecnico riconosce come serio [dedotto dalle immagini 01–03, 07, 08].
- La colormap *jet*/arcobaleno è lo **standard di fatto** di questi strumenti, nonostante i suoi difetti percettivi noti. La CSIRO la usa continua (07), Itasca a gradini (01–03) [letto per l'uso; il giudizio percettivo è dedotto e non verificato qui].
- La CSIRO (07) è l'esempio **più comunicativo** fra quelli trovati. Particelle di **grandezze diverse**, una massa che si apre a **tenda**, proiettati come **pochi punti isolati** in alto, il banco fermo a colore uniforme, il tempo grande: un profano capisce «cosa si muove, quanto forte e quando» senza leggere la legenda [dedotto].
- La scala che **satura** (Itasca 02, tutto rosso a 4 m/s) comunica bene «partito / non partito» ma perde le differenze dentro la massa. La scelta del fondo scala è **una decisione di racconto**, non un dettaglio [dedotto].
- La vista **colorata per origine** (quota iniziale, file, strati) è quella che risponde alla domanda del cliente minerario («dove è finito il mio minerale?»). In tutte le fonti è **affiancata alla foto o al rilievo vero** del rimescolamento [dedotto da CSIRO Fig. 2 e dalla Fig. 3 di Itasca].

### Gaps
- Nessuna immagine pubblica di **Blo-Up**, **BMT** (schermata dei vettori), **SHOTPlus**, **OREPro 3D**, **O-Pitblast**, **i-Blast** o **JKSimBlast** in animazione. Le sole fonti sono comunicati e descrizioni di funzioni.
- Non sono state aperte le figure SPH/LS-DYNA: non si sa se colorino per velocità, danno o pressione.
- Il sorgente delle legende Itasca (`set_colors.py`) non è descritto nella pagina, quindi non si sa se i colori dei tempi siano scelti per foro o continui. Le immagini mostrano blocchi per foro.
- Non è stato trovato **nessuno studio percettivo** su quale colormap faccia capire meglio una volata.

## 2. Video ad alta velocità di volate in cava: la sequenza visiva

### Takeaway
I filmati veri si leggono in quest'ordine. Prima i **getti bianco-grigi verticali** dalle bocche dei fori, uno dopo l'altro nell'ordine d'innesco. Poi il **fronte che si gonfia e scivola come una massa** (la pancia davanti alle cariche). Poi la **cortina di roccia scura e polverosa** che cade in avanti. Poi la **polvere color roccia** che sale dalla massa in moto. Infine il **cumulo grumoso e mescolato**. Per misurare, i ricercatori **non** seguono i sassi uno per uno: tracciano **il contorno del fronte a intervalli fissi di fotogrammi**, cioè delle «isocrone del fronte» disegnate sopra il film.

### Cited Findings
- **Immagine 10 (USBM, «Typical Production-Quarry Blast»)** [letto, guardata; [911 Metallurgist](https://www.911metallurgist.com/blog/high-speed-camera-rock-blasting/), sintesi di un rapporto del Bureau of Mines]: foto in bianco e nero di un fronte verticale alto, ripreso **di lato e da sotto**. In cima al gradone ci sono **due-tre pennacchi verticali bianchi**, gas e polvere fine sparati dalle bocche, alti quanto un terzo del fronte e con bordo «a cavolfiore». Sotto, la parete è ancora **in piedi** ma già **fessurata a blocchi** in una fascia scura centrale, che è la zona davanti alle cariche. La massa non si è ancora staccata.
- **Immagine 09 (USBM, «Quarry-Blast Contours», Fig. 15)** [letto, guardata]: schema ricalcato dal film. I fori sono numerati 1–5 e disegnati come **sagome dei getti** sul ciglio, in ordine di altezza decrescente, cioè in ordine d'innesco. C'è un **riferimento dipinto** sul fronte, una **stazione di tiro**, una **asta graduata** per la scala e un **riferimento secondario** sul piazzale. Sopra il fronte sono tracciati i **contorni della faccia ogni 100 fotogrammi** (400…1000): linee curve a **pancia**, sporgenti di più a metà altezza, con due linee di misura A e B e gli angoli di vista 2°/4°/6°.
- Il testo della stessa fonte [letto]: la massa si muove «più o meno come una massa» e **si traccia il bordo anteriore** lungo una verticale. Il primo moto del fronte libero si stima in circa **0,7 ms**. Con le cariche divise in tratti il fronte **si gonfia di più davanti ai tratti carichi**. I proiettati si muovono **circa perpendicolari alla faccia**. Le camere andavano da **1.000 a 3.200 fotogrammi/s**, con riproduzione a **13–25 fotogrammi/s**. I contorni del fronte erano disegnati **«a intervalli di 100 fotogrammi»**. Il primo segno dello sparo si fissa come **fotogramma zero**. Ci sono **bersagli** in sito per la scala, scelti in punti che la volata non oscura.
- Elementi osservabili elencati: **primo moto della roccia, ordine di detonazione dei fori, confinamento o espulsione del borraggio, fuga dei gas dal foro** [letto, stessa fonte].
- **Foto CSIRO (immagini 05–06)**, già descritte al punto 1 [letto]: getti bianchi dalle bocche, **cortina ocra-marrone** che cade, polvere color terra, cumulo grigio e arancio mescolato.
- Tempi dai filmi storici (Atlas Powder): il **rigonfiamento del piano** del gradone avviene fra **1 e 60 ms**, l'**espulsione del borraggio fra 2 e 80 ms** [seconda mano, scansione OCR con errori, citata nella sintesi di ricerca; fonte di contesto: [Rock Products p. 29](https://rock.epubxp.com/i/43707/29)].
- Prova di campo moderna: camera a **1.000 fotogrammi/s** con **indicatori di segnale nei fori**. Si sono letti il tempo di ritenzione dei gas, l'espulsione del borraggio e il primo moto; i fori con tappo trattenevano il gas circa il **216% più a lungo** [seconda mano: [Rock Products](https://rock.epubxp.com/i/43707/29)].
- Exchem: camera **1.000 fps a 800×600**, usata per misurare il tempo al primo moto del fronte [seconda mano: [Agg-Net](https://agg-net.com/news/high-speed-video-analysis-in-quarry-blasting), pagina 403 alla lettura].
- Floyd (ISEE 1988): **500 fps** bastano per l'analisi della risposta della roccia. Dai film si ricavano il primo moto, la traiettoria, le **velocità differenziali** del fronte, il confinamento e la velocità di espulsione del borraggio [seconda mano: [Scholars' Mine 944](https://scholarsmine.mst.edu/min_nuceng_facwork/944)]. El Aljibe a **2.000 fps** [seconda mano, già nel rapporto precedente].
- Worsey (ISEE 1990): relazione **inversa forte** fra movimento del fronte ed espulsione del borraggio. Se il borraggio «parte», il fronte si muove meno [seconda mano: [OneMine](https://onemine.org/documents/experimental-data-indicating-a-direct-link-between-the-rate-of-stemming-ejection-and-the-degree-of-rock-face-movement-in-bench-blasting)].
- Colore di fumi e polvere (scala AEISG, NO₂ giallo-rosso) e venting dalle fessure con borraggio corto: **già nel rapporto «Realismo visivo»**, qui non ripetuto.

### Inferences
- Il **getto bianco verticale** dalla bocca è il primo segno visibile e **segna l'ordine dei fori meglio di qualunque lampo**: nelle foto non si vede nessuna fiamma, si vede polvere e gas chiaro [dedotto dalle immagini 05 e 10; nessuna fonte letta descrive una fiammata visibile].
- La sequenza da riprodurre, in ordine: (1) getti verticali chiari che **si accendono foro per foro**; (2) il fronte resta in piedi per pochi ms e **si fessura a blocchi**, con una fascia scura davanti alle cariche; (3) **pancia** a metà altezza; (4) cortina che cade in avanti come **massa unica**, con pochi proiettati isolati; (5) polvere color roccia che sale **dalla massa** e non dai fori; (6) cumulo grumoso, con i materiali di colore diverso **mescolati** [dedotto componendo le immagini 05, 06, 09, 10 e i testi letti].
- Le linee di contorno del fronte ogni N fotogrammi (immagine 09) sono il **modo storico e più leggibile** di riassumere il moto in **un'immagine sola**. Sono la versione «film» di una isocrona [dedotto].

### Gaps
- Nessuna fonte scritta letta descrive **colore e comportamento della polvere** fotogramma per fotogramma: quanto sale, quando si stacca, come la porta il vento. Quel poco che c'è sta nel rapporto precedente.
- Non sono stati aperti i video Orica/Dyno né le descrizioni ISEE con sequenze a colori. Le immagini a colori di una volata vera trovate sono solo le due CSIRO, piccole (414×200 e 618×210 px).
- La tesi di Leoben (El Aljibe, 2000 fps) resta non letta (403).

## 3. Sovrapposizioni usate dall'industria durante l'animazione

### Takeaway
L'industria non anima rocce: anima **il tempo**. Gli strumenti sono le **isocrone** (linee di uguale tempo con etichetta in ms), le **frecce del primo movimento** su ogni foro, la **superficie colorata per «ritardo per metro di spalla»** (burden relief), l'**animazione dell'innesco con anelli di propagazione**, e i **comandi da lettore video**: play/pausa, velocità, cursore fotogramma per fotogramma, passi da ±0,5 ms, loop.

### Cited Findings
- **Immagine 12 (Maptek BlastLogic, Timing Contour)** [letto, guardata; [pagina](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) letta]: vista in pianta su **fondo bianco**. I fori sono **pallini arancio**, con sigla di riga e colonna (A0…D2) e **profondità in m** («15m», «14.5m»); i fori speciali sono viola. Le **isocrone** sono linee chiuse **grigie sottili** con **linee maggiori nere** etichettate «30ms», «40ms», «50ms» in testo ruotato lungo la linea. C'è un intervallo maggiore regolabile (10 ms) e una **bussola N/E/Z** al centro. Il testo dice: le isocrone servono a «dedurre la **direzione del moto** della roccia» [letto].
- **Immagine 11 (Maptek BlastLogic, First Movement Diagram)** [letto, guardata]: vista 3D obliqua. I fori sono **cilindri gialli** con etichetta; su ogni foro c'è una **freccia blu piena e spessa** che indica la direzione del primo movimento. Le frecce formano un **campo di flusso** che converge in una zona a V attorno al punto d'innesco. Comandi: colore e dimensione delle frecce, posizione della detonazione (collare / primo innesco / piede), **esporta in PDF** [letto].
- Animazione dell'innesco: **velocità di riproduzione**, orizzonti visibili, **Play/Pausa** e **cursore** per vedere i singoli fotogrammi. Ci sono **anelli di propagazione** a velocità in m/s scelta dall'utente, che possono **sparire dopo una distanza**. La fine dell'animazione si sceglie per tempo dopo l'ultima detonazione, tempo dopo l'innesco o distanza [letto, stessa pagina]. Il testo **non** dice come appare un foro quando spara [letto: assenza dichiarata].
- Superficie di **burden relief** colorata secondo una legenda personalizzabile; si possono caricare solo schemi di colore con dimensione «velocità inversa», cioè ms/m [letto].
- Datamine DataBlast Pro: **frecce sulle isocrone** che vanno dal tempo più alto al più basso [seconda mano: [DataBlast Pro 2.14](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm)]. Maptek Vulcan: animazione della sequenza con riproduzione **avanti e indietro**, modi ciclici, cursore dei fotogrammi [seconda mano: [Vulcan 2026](https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Create/DrillandBlast_TimingAnimation.htm); la pagina era troppo lunga e il testo utile non è stato raggiunto].
- **Kirra** (open source) [letto: [documentazione](https://brentbuffham.github.io/kirra-docs/analysis/overview.html)]: modalità «**Interact**» per scorrere la sequenza e vedere l'effetto **crescere foro per foro**. Comandi: riavvolgi, **passo −0,5 ms**, Play/Pausa, Stop, **passo +0,5 ms**, avanti a fine, **Loop**, velocità. Il **cursore parte dalla fine** («si vede prima la volata intera»). Rampe di colore: Ppv, **Jet**, **Viridis**, Damage, Grey, Pressure, Spectrum, Thermal, **Diverging**. Ci sono scala logaritmica, min/max (sotto il minimo **non si disegna**) e opacità del livello (70% predefinito). Il modello «Ripple Tank» mostra i **fronti d'onda P e S** che viaggiano, ed è dichiarato «visualizzazione educativa, non uno strumento di previsione quantitativo».
- CSIRO Benchblaster: **fori colorabili per istante di detonazione** e trasparenza regolabile per livello [letto, vedi punto 1].
- Il metodo USBM disegna i **contorni del fronte ogni 100 fotogrammi** con il **fotogramma zero** al primo segno dello sparo (immagine 09) [letto].

### Inferences
- Le sovrapposizioni «da ingegnere» sono quasi tutte **in pianta e statiche**: isocrone, frecce, superficie ms/m. L'animazione è un **lettore della sequenza**. Nessuno degli strumenti letti unisce la sequenza dei fori al **moto della roccia** in 3D, tranne i codici di ricerca (DMC, PFC, Benchblaster) [dedotto; per SHOTPlus il motore di movimento è dichiarato ma non mostrato, vedi rapporto precedente].
- Un **«lampo» o anello al foro che spara** è un'idea ovvia e coerente con gli anelli di propagazione Maptek, ma **nessuna fonte letta ne descrive l'aspetto**. Va trattato come scelta di progetto, non come standard di settore [dedotto].
- I comandi a passi di **±0,5 ms** e il **cursore che parte dalla fine** (Kirra) sono due dettagli concreti e trasferibili. Il primo serve a chi analizza; il secondo mostra subito il risultato e poi lascia «tornare indietro» [dedotto].

### Gaps
- Non si sa come O-Pitblast, i-Blast, JKSimBlast e SHOTPlus disegnino il colpo di un foro (colore, simbolo, scia). Non sono state trovate pagine pubbliche leggibili.
- Non sono stati aperti i due video Maptek «con e senza anelli di propagazione»: c'è solo il loro titolo.
- Nessuna fonte su un **fattore di rallentatore scritto a schermo** negli strumenti commerciali. Le fonti dicono solo «velocità di riproduzione regolabile».

## 4. Che cosa fa «comunicare» una simulazione a un non specialista

### Takeaway
Nessuna fonte trovata studia questa domanda in modo diretto. Dalle immagini raccolte emergono però tre ingredienti ricorrenti nelle viste più leggibili: **una sola domanda per immagine**, cioè un colore con legenda grande e unità; **il tempo sempre scritto**; e **il confronto con il vero**, cioè una foto della volata o un profilo rilevato accanto alla simulazione. Le viste più povere sono quelle con particelle tutte dello stesso colore e senza grandezza (Itasca 04), o con scala satura (Itasca 02).

### Cited Findings
- La CSIRO apre l'articolo con **due foto vere** (volata in corso e cumulo) **prima** di mostrare la simulazione, e ne scrive la morale in due frasi: spostamento massimo a metà altezza, materiali mescolati [letto, [MODSIM 2023](https://mssanz.org.au/modsim2023/files/cummins.pdf)].
- La figura DMC mette in una pagina sola **quattro istanti etichettati** e il **profilo rilevato contro quello calcolato** [letto, [OSTI 10162263](https://www.osti.gov/servlets/purl/10162263)].
- Kirra dichiara esplicitamente quando una visualizzazione è «**educativa, non quantitativa**» [letto, [Kirra](https://brentbuffham.github.io/kirra-docs/analysis/overview.html)].
- BMT voleva un visore 3D proprio per mostrare i **blocchi di minerale prima e dopo** la volata [seconda mano, [ProtoTech](https://prototechsolutions.com/portfolio/bmm-blast-movement-monitor-explorer-a-3d-viewer-for-bmt)].

### Inferences
- Per un profano gli elementi che «parlano», in ordine di forza [dedotto dalle immagini 05, 07, 08, 09, 10, 11]:
  1. **Il tempo scritto in grande** (Time = 1.5 s), e un rallentatore dichiarato se c'è.
  2. **Il prima e il dopo affiancati**: gradone intatto e cumulo finale, meglio ancora con la sezione verticale colorata per distanza percorsa (immagine 03).
  3. **Una grandezza sola con barra di colore e unità**, con una scala scelta per il messaggio: «chi si muove» satura, «quanto lontano» continua.
  4. **Il fermo a colore uniforme e calmo**, cioè il banco intatto tutto di un colore, perché l'occhio vada solo su ciò che si muove.
  5. **Particelle di grandezze diverse** e **pochi proiettati isolati** sopra la massa. Una pioggia uniforme sembra sabbia.
  6. **Getti chiari dalle bocche dei fori in ordine d'innesco**: è la sola cosa che un profano vede davvero nei video e collega alla «sequenza».
  7. **Frecce del primo movimento** e **isocrone etichettate** come livello che si accende a parte. Sono il linguaggio del fochino, non quello del profano.
- Il realismo fotografico **non** è ciò che rende credibili gli strumenti seri: tutti mostrano sfere su fondo neutro. La fiducia nasce dal **confronto con una misura** e dall'**onestà della didascalia** [dedotto].
- Rischio di comunicazione: la colormap arcobaleno con il **rosso al massimo** si legge come «pericolo». In una vista per un cliente, rosso sui sassi veloci può essere letto come «flyrock pericoloso» anche quando sono velocità normali [dedotto, non verificato con fonti].

### Gaps
- Nessuno studio di comunicazione o percezione su animazioni di volate per non specialisti (vicini, autorità, committenti).
- Non è stato verificato come i fornitori (Orica, Dyno Nobel) presentano le simulazioni **ai clienti** nei video promozionali.

---

### Catalogo delle immagini (uso interno, non pubblicare)

Cartella: `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/sparo/`

| File | Fonte | Che cosa mostra |
|---|---|---|
| `01_itasca_pfc_blastingthrow_timing.png` | [Itasca](https://docs.itascacg.com/itasca950/_images/blastingthrow_timing.png) | 65.160 sfere colorate per istante di partenza (0–1,1 s), blocchi per foro, legenda a gradini, fondo bianco, pareti grigie |
| `02_itasca_pfc_blastingthrow_velocity_300ms.png` | [Itasca](https://docs.itascacg.com/itasca950/_images/blastingthrow_velocity.png) | Velocità a 300 ms, scala 0–4 m/s satura: massa partita rossa, resto blu |
| `03_itasca_pfc_blastingthrow_distance_section.png` | [Itasca](https://docs.itascacg.com/itasca950/_images/blastingthrow_distancetraveled.png) | Sezione del cumulo a y=0 colorata per distanza percorsa (0,6–8,25 m) |
| `04_itasca_pfc_blastingthrow_final.png` | [Itasca](https://docs.itascacg.com/itasca950/_images/blastingthrow_final.png) | Cumulo finale a 4,5 s, sfere color sabbia uniformi, terna assi |
| `05_csiro_foto_volata_in_corso.png` | [CSIRO MODSIM 2023, Fig. 2a](https://mssanz.org.au/modsim2023/files/cummins.pdf) | Foto vera: getti bianchi dalle bocche, cortina ocra che cade, polvere color terra |
| `06_csiro_foto_cumulo_finale.png` | stessa, Fig. 2b | Foto vera: cumulo grumoso con materiale grigio e arancio mescolato |
| `07_csiro_benchblaster_meta_volata.png` | stessa, Fig. 8 | DEM a 1,5 s, velocità 0–20 m/s jet, tenda curva, proiettati isolati, banco fermo blu |
| `08_sandia_dmc_lee_ranch_fotogrammi_e_profilo.png` | [OSTI 10162263, Fig. 5](https://www.osti.gov/servlets/purl/10162263) (ruotata di 180°) | Quattro fotogrammi 2D (100 ms, 500 ms, 1 s, 7 s) e profili rilevato contro calcolato |
| `09_usbm_contorni_fronte_da_film.jpg` | [911 Metallurgist / USBM, Fig. 15](https://bunny-wp-pullzone-oaxdht8z82.b-cdn.net/wp-content/uploads/2020/05/High-Speed-Camera-Quarry-Blast-Contours.jpg) | Contorni del fronte ogni 100 fotogrammi, fori numerati, riferimenti dipinti |
| `10_usbm_volata_produzione_cava.jpg` | [911 Metallurgist / USBM, Fig. 14](https://bunny-wp-pullzone-oaxdht8z82.b-cdn.net/wp-content/uploads/2020/05/High-Speed-Camera-Typical-Production-Quarry-Blast.jpg) | Foto B/N: pennacchi bianchi dalle bocche, fronte ancora in piedi e fessurato |
| `11_maptek_first_movement_diagram.png` | [Maptek BlastLogic 2025](https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/analysis/timing.htm) | Frecce blu del primo movimento su fori gialli in 3D |
| `12_maptek_timing_contour.png` | stessa pagina | Isocrone in pianta, linee maggiori nere etichettate in ms, fori arancio con profondità |
