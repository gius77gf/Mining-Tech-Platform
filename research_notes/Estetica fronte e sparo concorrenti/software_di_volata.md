# Come appaiono in 3D il fronte e lo sparo nei software di progettazione volate (commerciali e open source)

Note di ricerca — solo la metà sul mondo, nessun giudizio sul nostro codice.
Data: 01/12/2026. Strumenti: WebSearch + WebFetch (WebFetch funziona; i rifiuti sono dei **siti**: 403 da orica.com, support.blastiq.com, e-mj.com, hexagon.com).

Legenda marcature: **[letto]** = visto nella fonte o nell'immagine; **[seconda mano]** = da riassunto/risultato di ricerca, testo primario non aperto; **[dedotto]** = mia inferenza.

Immagini di riferimento (solo uso interno, mai pubblicare), cartella
`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/software/`:

| file | prodotto | fonte |
|---|---|---|
| `opitblast-terreno-3d-cresta-piede.jpg` | O-Pitblast, modello 3D del gradone (Fig. 2) | [Milanović et al., UME 2024, PDF](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/195/169) |
| `opitblast-foro-carica-3d.jpg` | O-Pitblast, finestra foro + carica (Fig. 4) | stesso PDF |
| `opitblast-simulazione-ritardi.jpg` | O-Pitblast, simulazione con i ritardi (Fig. 5) | stesso PDF |
| `opitblast-mappa-burden-fronte.jpg` | O-Pitblast, distribuzione del burden (Fig. 6) | stesso PDF |
| `maptek-blastlogic-profilo.png` | BlastLogic, vista di profilo di una fila | [help.maptek.com profile view](https://help.maptek.com/blastlogic/2026/topics/key-concepts/profile-view.htm) |
| `maptek-blastlogic-profilo-cariche.png` | BlastLogic, profilo con tabella deck | stessa pagina |
| `maptek-blastlogic-contorni-tempo.png` | BlastLogic, isocrone (Timing Contour) | [help.maptek.com timing](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm) |
| `maptek-blastlogic-superficie-burden-relief.png` | BlastLogic, superficie burden relief | stessa pagina |
| `maptek-blastlogic-primo-movimento-pdf.png` | BlastLogic, diagramma primo movimento (frecce) | stessa pagina |
| `datamine-datablast-analisi-innesco.png` | DataBlast, miniatura video tutorial (foto reale di volata) | [docs.dataminesoftware.com](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm) |

---

## 1. Come è disegnato il fronte del gradone (mesh fotogrammetrica, superficie colorata, grigio piatto, wireframe? stratigrafia? luce? sfondo?)

### Takeaway
Nell'unico prodotto di cui ho visto schermate 3D reali (O-Pitblast) il fronte è una **mesh da drone/fotogrammetria con ombreggiatura a rilievo ma in tinta unica arancio-sabbia** (non la foto vera), su **sfondo grigio medio piatto** con una **griglia a triangoli azzurro chiaro** sotto il modello; cresta e piede sono **polilinee rosse e blu**. Quando si analizza il burden la stessa mesh viene **ricolorata per valore** (blu/verde/rosso). Nessun prodotto mostra strati o tessitura di roccia "artistica": la superficie è un supporto per dati, non una scena.

### Cited Findings
- O-Pitblast: il modello 3D del terreno nasce da «un gran numero di punti» ottenuti elaborando foto da drone (UAV); su quello si definiscono cresta e piede del gradone — [letto] [Milanović et al. 2024, UME](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/195/169) (testo dell'articolo, §2).
- O-Pitblast, Fig. 2 (`opitblast-terreno-3d-cresta-piede.jpg`): la mesh del gradone è resa con **ombreggiatura in rilievo** (si vedono le scanalature verticali del fronte, le irregolarità del piazzale) ma con **colore uniforme arancio/terracotta** che sfuma a beige chiaro in alto (effetto luce, non texture fotografica); il fronte verticale appare grigio-brunastro per l'ombreggiatura. **Cresta = linea rossa**, **piede = linea blu**. **Sfondo grigio medio uniforme** (nessun cielo, nessun gradiente). Sotto il modello una **griglia triangolare a fil di ferro azzurro chiaro** in prospettiva. Assi XYZ piccoli in basso a sinistra. Interfaccia a nastro (ribbon) con barra arancione — [letto] immagine dal PDF citato.
- O-Pitblast, Fig. 4 (`opitblast-foro-carica-3d.jpg`): nella finestra "Borehole Information" il terreno diventa **semitrasparente rosato** con **wireframe triangolare azzurro** sovrapposto; i fori sono **cilindri semitrasparenti lilla/blu** che attraversano il fronte; il foro selezionato è **opaco, blu scuro con la parte alta nera**. Linee **rosso scuro a zig-zag** sul piazzale = collegamenti di superficie — [letto] immagine.
- O-Pitblast, Fig. 6 (`opitblast-mappa-burden-fronte.jpg`): tutta la mesh è **ricolorata**: **blu** = burden più grande del progetto, **verde** = vicino al progetto, **rosso** = burden più piccolo (rischio lancio); le macchie colorate attorno a ogni foro sono «tondi» verdi con cuore rosso dove il fronte è vicino — [letto] immagine + legenda nel testo «green… close to the designed one, blue… higher, red… smaller» [Milanović et al. 2024](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/195/169).
- Kirra Scheduler (open source, Three.js): superfici del pit disegnate come mesh con **colori per vertice secondo la quota: blu (basso) → verde (33%) → giallo (66%) → rosso (alto)**; slider di opacità 0–100%; modalità a **colore unico** scelto con selettore; interruttori per **sovrapposizione wireframe** e **griglia a terra** — [letto] [Kirra docs, 3D Playback](https://brentbuffham.github.io/kirra-docs/scheduler/3d-playback.html). Le schermate della pagina sono ancora segnaposto «Screenshot coming soon» — [letto] stessa pagina.
- Kirra Design: motore 3D Three.js con «superfici a gradiente di colore», editing di mesh, temi chiaro/scuro — [letto] [Kirra docs, About](https://brentbuffham.github.io/kirra-docs/about.html).
- SHOTPlus (6.9.3+): «Face Surface Burden Heatmap» = mappa di calore **continua** del burden fra una superficie di fronte registrata e i fori; si imposta la superficie in modalità «rendered» e si scelgono i **colori di burden minimo, nominale e massimo** — [seconda mano] risultato di ricerca su [support.blastiq.com/…/4492987667993](https://support.blastiq.com/hc/en-us/articles/4492987667993) (pagina 403 al fetch).
- Convenzione del settore per il burden sul fronte: <4 m **rosso**, =4 m **verde**, >4 m **blu** (sistema di profilatura citato da Quarry Magazine) — [seconda mano] [Quarry Magazine 2008](https://www.quarrymagazine.com/2008/01/08/the-bigger-better-picture-in-blast-design/). BlastMetriX3D (3GSM) mostra il burden «come codifica di colore sull'immagine 3D» (foto+topografia) — [seconda mano] [agg-net](https://agg-net.com/news/face-profiling-using-3d-images).
- Maptek PointStudio: le scansioni si colorano **per distanza** (colour scans by distance), per inclinazione (dip), con vista a sezione; schemi colore scansione «Grey Intensity» e «Hue Range» — [seconda mano] [Maptek Overview PDF](https://www.maptek.com/pdf/about_maptek/Maptek_Overview.pdf); [Maptek PointModeller colour scheme](https://help.maptek.com/pointmodeller/2023/menus/colour/colour-scheme.htm).
- Maptek BlastLogic: le superfici si colorano con uno schema colore scelto (da elenco report, di sito, o blocchi per soglia) secondo una «colouring metric» legata a un attributo di fori/volate — [seconda mano] [help.maptek.com surfaces](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/geometry/surfaces.htm).
- Datamine: la parte "fronte fotogrammetrico" è Sirovision (con CSIRO), immagini 3D con fotocamere reflex — [seconda mano] [CSIRO Sirovision](https://www.csiro.au/en/work-with-us/industries/mining-resources/Mining/Sirovision).

### Inferences
- [dedotto] Il linguaggio visivo comune è **"superficie come supporto per un dato"**: tinta neutra/uniforme in vista normale, ricolorazione a scala (arcobaleno blu→rosso o semaforo rosso/verde/blu) quando si analizza. Nessuno dei prodotti visti cerca il fotorealismo della roccia.
- [dedotto] La texture fotografica vera (RGB della nuvola di punti) non compare nelle schermate O-Pitblast viste: il rilievo si legge **solo grazie all'ombreggiatura**.
- [dedotto] Lo sfondo grigio medio piatto + griglia a terra è lo stile "CAD minerario"; Kirra lo rende configurabile (temi).

### Gaps
- Nessuna schermata 3D vista per **SHOTPlus, BlastIQ, DataBlast, Hexagon MinePlan Blast, i-Blast, JKSimBlast**: orica.com, support.blastiq.com e hexagon.com rispondono 403 al fetch; JKSimBlast e i-Blast hanno solo manuali su Scribd (non letti).
- Colore di sfondo predefinito, luci e ombre di BlastLogic/PointStudio 3D: non trovati in testo.
- Kirra Design: il repository dell'app non è fra i pinned di [github.com/brentbuffham](https://github.com/brentbuffham) (pubblici: kirra-docs, KirraScheduler, blast-physics-js, trimesh-boolean) — [letto]; nessuna immagine trovata.

---

## 2. Come sono disegnati fori, cariche, borraggio e deck in 3D

### Takeaway
Ovunque i fori sono **cilindri o barre colorati per stato/prodotto**, con il **borraggio scuro (grigio/nero)** in alto, l'esplosivo in **colore del catalogo prodotti** (rosa per ANFO, azzurro per l'emulsione nell'esempio Maptek, arancio in O-Pitblast) e **etichette numeriche gialle/arancio** di profondità o tempo. Gli inneschi sono **pallini**; l'acqua è indicata con un tratto azzurro e la scritta "Water".

### Cited Findings
- BlastLogic, visualizzazione: ogni opzione colora i fori **«di solito come cilindri»**; modalità: stato attuale, bagnato/asciutto (wet sides), progetto, scarto di profondità di perforazione, scarto di profondità di carica, **deck di carica (colori dal Blast Product Catalogue)**, piano deck, primer, intervalli; «i fori senza dati sufficienti appaiono **senza cilindro colorato**» — [letto] [help.maptek.com visualisation](https://help.maptek.com/blastlogic/2026/topics/key-concepts/visualisation.htm).
- BlastLogic, vista di profilo (`maptek-blastlogic-profilo.png`, `…-profilo-cariche.png`): **sfondo bianco**; ogni foro è una **barra verticale sottile** affiancata: **grigio scuro/nero** = borraggio/aggregato, **rosa** = ANFO 0,85, **grigio medio** = "Stemming product", **azzurro chiaro** = T2070G (emulsione); accanto una **barra viola/magenta** per lo stato asciutto/bagnato ("Dry"); **quadratini e pallini oliva** sono i "paddle" trascinabili ai limiti dei deck e i primer; **etichette di profondità in grassetto con sfondo giallo** ("0.0m", "4.5m", "12.4m"); nomi fori blu ("A3", "A5"), il foro selezionato in verde ("A8"); **frecce rosse** sul righello per profondità e carica; parola "Water" blu al fondo — [letto] immagini; la pagina conferma frecce rosse e paddle quadrati/tondi [help.maptek.com profile view](https://help.maptek.com/blastlogic/2026/topics/key-concepts/profile-view.htm).
- BlastLogic: intervalli e bagnato mostrabili come **Labels** (testo accanto al foro), **Flags** (sezioni colorate accanto al foro) o Off — [letto] stessa pagina.
- O-Pitblast (`opitblast-foro-carica-3d.jpg`): colonna di carica a destra della finestra come **barra verticale con scala metrica**: **grigio scuro** in alto (borraggio "gravel", 25%), **arancio-terracotta** per l'ANFO, **rosso scuro** al fondo per la cartuccia ("3.0"); in 3D il foro selezionato è un cilindro **blu scuro con cappello nero** — [letto] immagine. Testo: tipo di borraggio, % borraggio, deck da strato a strato, carica totale, volume, powder factor — [letto] stessa immagine.
- Kirra Design: "Deck Builder" a trascinamento per impilare deck di esplosivo, borraggio, distanziatori e primer — [seconda mano] riassunto di [Kirra docs deck builder](https://brentbuffham.github.io/kirra-docs/charging/deck-builder.html) (pagina non aperta).
- JKSimBlast TimeHEx: opzioni di visualizzazione per colori, griglia e **dimensione del foro**, salvabili come schemi con nome — [seconda mano] [Scribd, TimeHEx manual](https://www.scribd.com/doc/140628807/5-TimeHEx).
- Hexagon MinePlan Blast: «istruzioni di rilievo, tempi e carica visibili nell'applicazione»; HxGN MineMeasure Blast Control mostra nel browser la zona di esclusione col terreno 3D e lo schema di perforazione — [seconda mano] [hexagon.com MinePlan OP](https://hexagon.com/products/hexagon-mineplan-op-engineering-operational), [HxGN MineMeasure Blast Control](https://hexagon.com/products/hxgn-minemeasure-blast-control).

### Inferences
- [dedotto] Convenzione condivisa: **borraggio = grigio scuro/nero, esplosivo = colore "caldo" o di catalogo, acqua = azzurro**. Il colore dell'esplosivo non è standard fra fornitori (Maptek lo prende dal catalogo prodotti, configurabile).
- [dedotto] Le etichette numeriche sono quasi sempre **testo nero su fondo giallo/arancio** o testo colorato senza fondo; i dettagli di carica preferiscono una **vista 2D di profilo** affiancata invece che nel 3D.

### Gaps
- Aspetto 3D delle cariche in SHOTPlus, DataBlast, Hexagon, i-Blast: nessuna fonte primaria letta.

---

## 3. Come è mostrata l'animazione dello sparo

### Takeaway
L'animazione nei software di volata è **schematica, non fisica**: i fori **cambiano colore o ricevono un simbolo/una sfera** quando sparano, opzionalmente con **anelli di propagazione** che si allargano; contorno è dato da **isocrone**, **mappe a colori del burden relief** e **frecce di primo movimento**. Comandi tipo videoregistratore (play/pausa, fotogramma per fotogramma, velocità, slider, ciclo). **Nessuna fonte** mostra particelle di roccia in volo né polvere: il "movimento" è reso con frecce.

### Cited Findings
- BlastLogic "Animate Tie-up": animazione della sequenza di detonazione con velocità di riproduzione e orizzonti visibili; opzionali **anelli di propagazione** che mostrano l'onda d'urto che si allarga, con velocità di propagazione (m/s), condizione di fine e distanza oltre la quale gli anelli spariscono; comandi Play/Pausa + slider per i singoli fotogrammi — [letto] [help.maptek.com timing](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm).
- BlastLogic "Timing Contour" (`maptek-blastlogic-contorni-tempo.png`): **sfondo bianco**, isocrone come **linee grigie sottili** con **linee nere più spesse ai valori maggiori** etichettati ("30ms", "40ms", "50ms"); fori come **pallini arancio** con nome e profondità in arancio ("D1 15m"), i fori del primo innesco in **viola**; bussola N/E/Z al centro — [letto] immagine. Posizione di detonazione selezionabile (Collar / Earliest primer / Toe) e intervallo maggiore in ms — [letto] pagina.
- BlastLogic "Burden Relief Surface" (`…-superficie-burden-relief.png`): superficie a **campiture piene, 6 classi** con legenda a barre: **blu → ciano → verde → giallo → rosso** (2,3–7,2 ms/m), sfondo bianco, nessuna sfumatura — [letto] immagine; definizione: tempo di detonazione per metro di burden — [letto] pagina.
- BlastLogic "First Movement Diagram" (`…-primo-movimento-pdf.png`): vista prospettica isometrica su **sfondo bianco**, i fori come **linee verticali nere sottili** con etichette arancio al fondo, e su ogni foro una **grossa freccia blu 3D** che indica la direzione attesa del movimento della roccia; esportabile in PDF; colore e dimensione delle frecce modificabili — [letto] immagine e pagina.
- BlastLogic "Timing Envelope": grafico conteggio detonazioni / massa / energia / PPV nel tempo con finestra di 8 ms; doppio clic su un picco **evidenzia i fori** nella vista — [letto] pagina timing.
- DataBlast: **simulazione di sparo** con velocità regolabile, pausa, riavvolgimento, avanti veloce e varie opzioni di visualizzazione; isocrone che uniscono fori con lo stesso tempo, colorate coi **colori delle zone di tempo** (elettronico) oppure **nere su bianco / bianche su scuro** (non elettrico); **frecce opzionali** dalla zona di tempo più alta alla più bassa; relief in ms per metro di burden triangolato fra i fori — [letto] [docs.dataminesoftware.com Initiation Analysis](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm). La pagina **non dice** come si evidenzia il singolo foro durante la riproduzione — [letto].
- DataBlast, miniatura del tutorial (`datamine-datablast-analisi-innesco.png`): usa una **foto vera** di volata (colonne di polvere bruna sopra un gradone, una vampata arancio) — cioè per il marketing il riferimento visivo è la ripresa reale, non il rendering — [letto] immagine.
- Vulcan (Maptek) "Create Timing Animation": ogni foro, quando spara, viene mostrato con un **simbolo** scelto dal database simboli; ritardi di fondo e di superficie inclusi o solo superficie; unica regolazione di velocità = durata del fotogramma in ms; barra con Indietro, Fotogramma precedente, Stop, Fotogramma successivo, Avanti, Ciclo, Avanti-poi-indietro — [letto] [help.maptek.com Vulcan](https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Create/DrillandBlast_TimingAnimation.htm).
- O-Pitblast, Fig. 5 "Simulation of blasting with the delay time" (`opitblast-simulazione-ritardi.jpg`): sulla mesh arancio, i fori della prima fila sono coperti da **grandi sfere arancio-rosse lucide** (sferiche, con riflesso), mentre più avanti i fori hanno **piccoli cappelli neri/bruni** con **numeri dei tempi** (es. "1475", "1450"); **linee blu** collegano i fori (collegamenti) e **linee rosse** la cresta; in alto a sinistra un **istogramma** dei tempi (finestra 25 ms, MIC), nel nastro "Simulation Speed" con opzioni e un pulsante **Play** — [letto] immagine. [dedotto] le sfere sono i fori già detonati in quell'istante della simulazione; la didascalia non lo spiega.
- O-Pitblast: la simulazione serve a verificare che nessun foro inneschi in contemporanea con un altro — [letto] [Milanović et al. 2024](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/195/169) §3.2.
- JKSimBlast TimeHEx: fori colorati per stato rispetto a una barra evidenziata: **"esplosi"** (prima), **"in esplosione"** (collegati alla barra), **"non esplosi"** nel colore predefinito — [seconda mano] [Scribd TimeHEx](https://www.scribd.com/doc/140628807/5-TimeHEx). 2DBench: modalità "Detonation" calcola i tempi durante la simulazione — [seconda mano] [Scribd 2DBench Tutorial](https://www.scribd.com/document/135646129/2DBench-Tutorial).
- Kirra Scheduler: riproduzione 3D **giorno per giorno** del programma di volate (non del singolo sparo): contorno volata **blu** = perforazione, **ambra/oro** = carica, **rosso** = giorno di sparo, **grigio** = completata, **grigio chiaro** = programmata; contorno colorato con riempimento semitrasparente; macchine segnaposto (perforatrice, MPU); velocità 1x/2x/5x/10x, ciclo, telecamere Top/Iso/3D/Ortho — [letto] [Kirra docs 3D Playback](https://brentbuffham.github.io/kirra-docs/scheduler/3d-playback.html).
- Kirra Design: «visualizzazione 3D a guscio (shroud) per il lancio di frammenti» — [letto] [Kirra docs About](https://brentbuffham.github.io/kirra-docs/about.html). La libreria open source **blast-physics-js** dello stesso autore dichiara previsione delle vibrazioni, danno, simulazione della detonazione e analisi del lancio — [letto] descrizione in [github.com/brentbuffham](https://github.com/brentbuffham).
- SHOTPlus: «ambiente di progettazione 3D completo» e «gestione di tempi e simulazione» — [seconda mano] snippet di [orica.com SHOTPlus](https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus) (403 al fetch). La guida BlastIQ dice che ogni punto/linea ha coordinate 3D e che il mouse manipola la vista 2D e 3D — [seconda mano] [support.blastiq.com](https://support.blastiq.com/hc/en-us/articles/360044008394-Handy-hints-and-tips-for-using-SHOTPlus).

### Inferences
- [dedotto] Il "vocabolario" dell'animazione è: **cambio di stato del foro (colore/simbolo/sfera) + anelli di propagazione + isocrone + frecce di movimento**. La massa che si muove, la polvere e i frammenti **non sono rappresentati** in nessuna fonte vista; il lancio è un **guscio/inviluppo** (Kirra) o una zona di esclusione (Hexagon), non particelle.
- [dedotto] Il rallentatore è implicito: si controlla con velocità di riproduzione o durata del fotogramma in ms, più il passo fotogramma per fotogramma; nessuna fonte parla di "slow motion" con fattore esplicito.

### Gaps
- Nessun video o fotogramma visto dell'animazione SHOTPlus, BlastLogic (i due video della pagina timing sono incorporati senza URL), DataBlast (Vimeo 395651981 / 397128058 non aperti), Hexagon, i-Blast.
- Non trovato in nessuna fonte un prodotto che mostri **particelle di roccia** o **polvere** nella simulazione di tempo: se esiste, non è emerso.

---

## 4. Palette e convenzioni condivise

### Takeaway
Due famiglie di colori ricorrono: (a) **scala "arcobaleno" a classi blu→ciano→verde→giallo→rosso** per qualunque grandezza continua (quota, burden relief, tempo), con rosso = valore alto/critico; (b) **semaforo rispetto al progetto** per il burden (rosso = troppo poco, verde = giusto, blu = troppo). Sfondo **bianco** nelle viste di analisi 2D/profilo, **grigio medio** nelle viste 3D (O-Pitblast). Linee di **cresta rossa / piede blu**. Etichette arancio/gialle.

### Cited Findings
- Scala blu→ciano→verde→giallo→rosso a 6 classi nella superficie burden relief di BlastLogic — [letto] `maptek-blastlogic-superficie-burden-relief.png`, [help.maptek.com timing](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/timing.htm).
- Scala per quota blu→verde→giallo→rosso in Kirra — [letto] [Kirra 3D Playback](https://brentbuffham.github.io/kirra-docs/scheduler/3d-playback.html).
- Burden: verde = come progetto, blu = più grande, rosso = più piccolo (O-Pitblast) — [letto] [Milanović et al. 2024](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/195/169); la stessa terna rosso/verde/blu con soglia 4 m in un sistema di profilatura — [seconda mano] [Quarry Magazine](https://www.quarrymagazine.com/2008/01/08/the-bigger-better-picture-in-blast-design/); SHOTPlus: colori scelti dall'utente per burden min/nominale/max — [seconda mano] [support.blastiq.com](https://support.blastiq.com/hc/en-us/articles/4492987667993).
- Cresta rossa e piede blu in O-Pitblast — [letto] `opitblast-terreno-3d-cresta-piede.jpg`.
- Colori dei prodotti esplosivi presi da un catalogo configurabile (BlastLogic) — [letto] [help.maptek.com visualisation](https://help.maptek.com/blastlogic/2026/topics/key-concepts/visualisation.htm); colori isocrone DataBlast dalle zone di tempo, oppure nero/bianco in base allo sfondo — [letto] [DataBlast Initiation Analysis](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm).
- Le legende sono personalizzabili e salvabili come schemi (BlastLogic: schemi colore caricabili, copiabili fra pannelli; JKSimBlast: schemi con nome) — [letto] pagina timing Maptek; [seconda mano] TimeHEx su Scribd.

### Inferences
- [dedotto] Gli utenti del settore sono abituati a leggere **rosso = attenzione** sia come "burden troppo piccolo" sia come "valore alto" della scala: le due convenzioni coesistono e possono contraddirsi (in burden relief il rosso è "molto ritardo per metro", non necessariamente pericolo).
- [dedotto] L'estetica è **funzionale/ingegneristica**: classi a campitura piena, contorni netti, niente sfumature di luce sulle mappe di analisi; la "bellezza" non è un obiettivo dichiarato da nessun fornitore nelle fonti lette.

### Gaps
- Palette predefinite di SHOTPlus 3D, Hexagon e DataBlast 3D non verificate (fonti primarie inaccessibili o non trovate).
- i-Blast: esiste solo un manuale utente di 342 pagine su Scribd, senza fornitore identificato — [seconda mano] [Scribd](https://www.scribd.com/document/634067990/Untitled); nulla sull'aspetto visivo.
