# Segmentazione di un oggetto con un clic, nel browser, in JavaScript semplice (metà sul mondo)

> Legenda: **[letto]** = ho aperto il testo primario con WebFetch (attenzione: WebFetch restituisce un riassunto fatto da un modello piccolo sopra la pagina, quindi le citazioni sono fedeli ma filtrate); **[seconda mano]** = frammento di ricerca o fonte secondaria (forum, blog, aggregatore); **[dedotto]** = ragionamento mio, non preso da una fonte.
> Vincolo rispettato: nessun confronto con il codice di questo repository. Questa è solo la metà «mondo»; il delta lo fa chi ha il codice in mano.
> Data della ricerca: 09/12/2026. Diverse pagine primarie hanno risposto **403** (docs.opencv.org, helpx.adobe.com): dove è successo è scritto.

## 1. Riempimento per allagamento (flood fill / region growing) su ImageData

### Takeaway
L'algoritmo da usare è il riempimento **a segmenti orizzontali (scanline/span)** con una pila esplicita, mai la ricorsione. Gli editor di immagini misurano la soglia **rispetto al pixel cliccato** (GIMP lo dice esplicitamente) e lasciano scegliere il canale su cui confrontare (composito, R/G/B, HSV, LCh). Per roccia grigia su roccia grigia, il confronto sul colore da solo è debole: serve un freno sul gradiente [dedotto].

### Cited Findings
- **Ricorsivo a 4 vicini**: facile da capire ma «impractical» dove lo stack è limitato; la versione a pila/coda esplicita «prevents a stack overflow» ma «uses a lot of memory, particularly when using a stack» [letto] — [Wikipedia, Flood fill](https://en.wikipedia.org/wiki/Flood_fill)
- Il metodo pixel per pixel testa «most filled pixels a total of four times» [letto] — [Wikipedia, Flood fill](https://en.wikipedia.org/wiki/Flood_fill)
- **Span filling** (scanline): da un seme si riempie a sinistra e a destra per definire un segmento, poi si cercano nuovi semi nelle righe sopra e sotto; la variante «combined scan-and-fill» del 1990 tiene in pila segmenti di quattro valori `(x1, x2, y, dy)`; è «2–8x faster than the pixel-recursive algorithm», ma «still visits pixels it has already filled» [letto] — [Wikipedia, Flood fill](https://en.wikipedia.org/wiki/Flood_fill)
- Riempimento per **grafo di segmenti**: «never retests filled pixels», fino al doppio della velocità dello span originale su riempimenti semplici, ma codice complicato e soggetto a errori, e più lento su forme complicate [letto] — [Wikipedia, Flood fill](https://en.wikipedia.org/wiki/Flood_fill)
- La pagina di Wikipedia **non dà la complessità in O-grande**, solo costi relativi [letto] — [Wikipedia, Flood fill](https://en.wikipedia.org/wiki/Flood_fill)
- **GIMP, selezione fuzzy (bacchetta magica)**: seleziona «contiguous pixels whose colors are similar to the starting pixel»; più alta la soglia, più grande la selezione; dopo il primo clic, trascinando in basso/destra la selezione cresce e in alto/sinistra si restringe; la soglia può anche far saltare piccoli varchi [letto] — [GIMP 2.10, Fuzzy Select](https://docs.gimp.org/2.10/en/gimp-tool-fuzzy-select.html)
- GIMP, **«Select by»**: «determines which component of the image GIMP uses to calculate the similarity in color»; opzioni Composite, Red, Green, Blue, Alpha, HSV Hue, HSV Saturation, HSV Value, LCh Lightness, LCh Chroma, LCh Hue. La pagina **non** dice come si calcola ciascuna distanza [letto] — [GIMP 2.10, Fuzzy Select](https://docs.gimp.org/2.10/en/gimp-tool-fuzzy-select.html)
- GIMP, **Sample Merged**: se spento la bacchetta reagisce solo al colore del livello attivo, se acceso al composito di tutti i livelli visibili. **Select Transparent Areas**: se spento le zone trasparenti non entrano mai. **Draw Mask**: mentre si tiene premuto il tasto, la zona selezionata si colora di magenta (anteprima dal vivo) [letto] — [GIMP 2.10, Fuzzy Select](https://docs.gimp.org/2.10/en/gimp-tool-fuzzy-select.html)
- GIMP: antialiasing e sfumatura (feather) sono solo nominati come «Common select options», senza descrizione in quella pagina [letto] — [GIMP 2.10, Fuzzy Select](https://docs.gimp.org/2.10/en/gimp-tool-fuzzy-select.html)
- **Photoshop, bacchetta magica**: la pagina Adobe primaria ha risposto 403. Da fonti secondarie: «Contiguous» seleziona solo i pixel simili adiacenti; «Anti-alias» ammorbidisce il bordo con una leggera sfocatura; «Sample All Layers» spento per impostazione predefinita; il «Sample Size» predefinito è «Point Sample» (guarda solo il pixel cliccato) e si imposta dallo strumento Contagocce; tolleranza predefinita **32** [seconda mano] — [Adobe, Magic wand (web)](https://helpx.adobe.com/photoshop/web/edit-images/make-selections/enhance-selections-with-magic-wand-tool.html); [Photoshop Essentials](https://photoshopessentials.com/basics/selections/magic-wand-tool/)
- Una descrizione da forum (estratto di un libro su CS5) dice che la tolleranza 20 seleziona i pixel con luminanza fra −20 e +20 rispetto al pixel cliccato; **non è documentazione ufficiale**, e nessuna fonte Adobe trovata conferma la scala 0–255 [seconda mano] — [Adobe Community, Magic wand tool tolerance setting](https://community.adobe.com/t5/photoshop-ecosystem-discussions/magic-wand-tool-tolerance-setting/m-p/9722334)

### Inferences
- [dedotto] Per un'immagine ridotta a ~1 Mpx, uno span fill con una pila di `Int32Array` e una maschera `Uint8Array` grande quanto l'immagine visita ogni pixel un numero piccolo e costante di volte: tempo lineare nei pixel riempiti, tipicamente pochi millisecondi in JS moderno. Numeri di tempo misurati **non** ne ho trovati: vanno misurati.
- [dedotto] **Soglia rispetto al seme contro soglia rispetto alla media corrente**: la soglia rispetto al seme (comportamento GIMP) è prevedibile e ripetibile; quella rispetto alla media che si aggiorna («region growing» classico) si adatta alle sfumature d'illuminazione ma **deriva**: una catena di passi piccoli può attraversare un bordo sfumato e invadere lo sfondo. Un compromesso comune è media su un piccolo intorno del seme (equivalente al «Sample Size 3×3/5×5» di Photoshop) e confronto fisso contro quella.
- [dedotto] **Distanza di colore**: la euclidea RGB è economica ma non percettiva; ΔE76 in Lab (euclidea in L\*a\*b\*) è la forma percettiva più semplice e costa una conversione per pixel (si può precalcolare una volta per tutta l'immagine ridotta in `Float32Array`). Su materiale quasi grigio (roccia), a\* e b\* sono vicini a zero e la distanza si riduce di fatto alla luminanza: la differenza fra Lab e grigio diventa piccola e il vero discriminante è la **tessitura/bordo**.
- [dedotto] **Freno sul bordo (edge-stopping)**: si calcola una volta il modulo del gradiente (Sobel sulla luminanza, su immagine leggermente sfocata) e si vieta al riempimento di entrare in pixel con gradiente sopra una soglia. È la stessa idea della «trappola dei varchi»: con un bordo che ha un buco di un pixel, il riempimento esce comunque; un'apertura/chiusura morfologica della maschera (erosione+dilatazione di 1–2 px) chiude i ponti sottili.
- [dedotto] Il «trascina per cambiare la soglia» di GIMP con anteprima magenta è un'interazione ben riuscita da copiare: una soglia numerica astratta è difficile da scegliere, il trascinamento con anteprima no.

### Gaps
- Nessuna formula ufficiale per la tolleranza di Photoshop (scala, canale, rispetto a cosa): la pagina Adobe ha risposto 403 e le fonti secondarie non concordano tutte.
- La pagina GIMP non dice come calcola la distanza in «Composite» (massimo delle differenze per canale? somma?). Non verificato.
- Nessun benchmark trovato di flood fill JS su immagini da 1–12 Mpx su telefono.

## 2. Dal riempimento al poligono: tracciamento del contorno e semplificazione

### Takeaway
Due strade solide: (a) **Moore-neighbour tracing con il criterio d'arresto di Jacob**, che dà solo il bordo esterno; (b) **marching squares** sulla maschera binaria (come fa d3-contour), che restituisce un MultiPolygon con anelli e quindi gestisce anche i buchi. Poi si semplifica con **Ramer–Douglas–Peucker** (simplify-js: ~120 righe, tolleranza nelle stesse unità delle coordinate).

### Cited Findings
- **Moore-neighbour tracing**: si cerca un pixel di partenza scansionando; da ogni pixel di bordo si torna al pixel da cui si è arrivati e si visitano gli 8 vicini (Moore neighbourhood) in senso orario fino al primo pixel pieno, che diventa il nuovo corrente [letto] — [Ghuneim, Contour Tracing – Moore-Neighbor](https://www.imageprocessingplace.com/downloads_V3/root_downloads/tutorials/contour_tracing_Abeer_George_Ghuneim/mmain.html)
- Il **criterio d'arresto originale** (fermarsi quando si rivisita il pixel di partenza) «will fail to contour trace a large family of patterns» [letto] — [Ghuneim, Contour Tracing](https://www.imageprocessingplace.com/downloads_V3/root_downloads/tutorials/contour_tracing_Abeer_George_Ghuneim/mmain.html)
- **Criterio di Jacob** (Jacob Eliosoff): fermarsi quando si rientra nel pixel di partenza «in the same manner you entered it initially»; alternativa: fermarsi dopo n ≥ 2 visite al pixel di partenza. L'autrice dichiara che la garanzia «has yet to be proved» [letto] — [Ghuneim, Contour Tracing](https://www.imageprocessingplace.com/downloads_V3/root_downloads/tutorials/contour_tracing_Abeer_George_Ghuneim/mmain.html)
- Il tutorial **non tratta i buchi**: il metodo estrae il solo bordo esterno di una componente connessa [letto] — [Ghuneim, Contour Tracing](https://www.imageprocessingplace.com/downloads_V3/root_downloads/tutorials/contour_tracing_Abeer_George_Ghuneim/mmain.html)
- **Square tracing**: fa solo svolte a sinistra o a destra, quindi «misses "diagonal" pixels» e può fallire dove Moore riesce; ha la stessa debolezza del criterio d'arresto [letto] — [Ghuneim, Contour Tracing](https://www.imageprocessingplace.com/downloads_V3/root_downloads/tutorials/contour_tracing_Abeer_George_Ghuneim/mmain.html)
- **d3-contour**: «computes contour polygons by applying marching squares to a rectangular array of numeric values» [letto] — [d3/d3-contour README](https://github.com/d3/d3-contour)
- d3-contour, ingresso: array piatto di lunghezza n×m, riga per riga, con `values[i + j*n]` = valore in ⟨i, j⟩; `size([n, m])` con n colonne e m righe [letto] — [d3-contour, documentazione](https://d3js.org/d3-contour/contour)
- d3-contour, uscita: un **GeoJSON MultiPolygon** per soglia, l'area dove i valori sono ≥ soglia; `contours.contour(values, threshold)` calcola una soglia sola. Convenzione: «⟨i + 0.5, j + 0.5⟩ corresponds to element i + jn» — cioè il centro del pixel sta a +0,5 [letto] — [d3-contour, documentazione](https://d3js.org/d3-contour/contour)
- d3-contour, `smooth`: interpolazione lineare dei vertici, **attiva per impostazione predefinita** [letto] — [d3-contour, documentazione](https://d3js.org/d3-contour/contour)
- **simplify-js** (Vladimir Agafonkin, estratta da Leaflet): `simplify(points, tolerance, highestQuality)`; due passate: `simplifyRadialDist` (scarta i punti più vicini di `tolerance` all'ultimo tenuto; **saltata** se `highestQuality` è vero) e poi Douglas–Peucker (`simplifyDouglasPeucker` → `simplifyDPStep`, **ricorsivo**). La tolleranza è elevata al quadrato internamente (`sqTolerance = tolerance*tolerance`, predefinita 1); con ≤ 2 punti restituisce l'ingresso; file di circa 123 righe [letto] — [simplify.js, sorgente](https://raw.githubusercontent.com/mourner/simplify-js/master/simplify.js)
- simplify-js funziona su **polilinee** aperte: tiene sempre il primo e l'ultimo punto [letto] — [simplify.js, sorgente](https://raw.githubusercontent.com/mourner/simplify-js/master/simplify.js)
- **OpenCV findContours / approxPolyDP**: la pagina di riferimento ha risposto 403; non ho letto il testo primario.

### Inferences
- [dedotto] Per un oggetto solo con un clic, **marching squares sulla maschera binaria a soglia 0,5** è la strada più robusta: produce anelli chiusi per costruzione, separa i buchi come anelli interni, e non ha un criterio d'arresto da sbagliare. d3-contour fa esattamente questo, ma include anche la logica delle soglie multiple: la parte utile (marching squares + chiusura anelli) è piccola.
- [dedotto] **Ponti di un pixel**: con l'8-connettività due regioni che si toccano solo in diagonale diventano una sola componente, e Moore le traccia come un contorno a «8» che passa due volte per lo stesso vertice; marching squares ha i due casi ambigui (sella, configurazioni 5 e 10) che vanno decisi con una regola fissa. Il rimedio pratico prima del tracciamento è un'**apertura morfologica** (erosione + dilatazione) e il tenere solo la **componente connessa che contiene il seme**.
- [dedotto] **Buchi**: per un blocco di roccia i buchi della maschera sono quasi sempre difetti del riempimento (ombre, macchie) e non buchi veri: conviene riempirli (flood fill dello sfondo dai bordi dell'immagine, poi inversione) e tracciare solo l'anello esterno.
- [dedotto] **Douglas–Peucker su un anello chiuso**: simplify-js tiene fisso il primo e l'ultimo punto, quindi su un anello chiuso il punto di partenza scelto per caso resta sempre un vertice. Rimedio usuale: far partire l'anello dal punto più lontano dal baricentro, oppure spezzare l'anello in due metà ai due punti più lontani fra loro.
- [dedotto] **Scelta di epsilon**: la tolleranza è nelle unità delle coordinate (pixel dell'immagine di analisi). Valori di 1–2 px all'analisi a ~1000 px tolgono la scalettatura dei pixel senza perdere angoli; un epsilon relativo (es. 0,5–1% del perimetro, come si fa spesso con `approxPolyDP`) si adatta alla grandezza dell'oggetto. Se dopo si riporta il poligono all'immagine originale, si semplifica **prima** del riscalamento.
- [dedotto] Il passo radiale di simplify-js è un'ottimizzazione di velocità; per contorni di qualche migliaio di punti si può passare `highestQuality = true` senza costi percepibili.

### Gaps
- Testo primario di OpenCV `findContours` (algoritmo di Suzuki–Abe 1985, modalità RETR_EXTERNAL/RETR_TREE) e `approxPolyDP` non letto: 403 su docs.opencv.org.
- Articolo originale di Douglas–Peucker (1973) non aperto.
- Non ho trovato una fonte primaria sulla gestione dei casi di sella nel marching squares di d3 (dovrebbe stare nel sorgente `src/contours.js`, non aperto).

## 3. Forbici intelligenti (livewire) in JS

### Takeaway
OpenCV ha una classe `IntelligentScissorsMB` e un tutorial **JavaScript** ufficiale con dimostrazione interattiva; ma i testi primari hanno risposto 403, quindi i dettagli dell'API JS sono solo di seconda mano. Scriverla a mano è fattibile: è un Dijkstra su griglia di pixel con un costo locale [dedotto].

### Cited Findings
- Esiste il tutorial ufficiale «Intelligent Scissors» per OpenCV.js, con una pagina d'esempio in cui si clicca per scegliere il punto sorgente e si muove il puntatore per indicare il punto d'arrivo candidato; nella documentazione 5.x la classe è `cv::segmentation::IntelligentScissorsMB` e la funzione è citata come parte dello strumento di annotazione **CVAT** [seconda mano] — [OpenCV docs, tutorial js intelligent scissors](https://docs.opencv.org/4.x/d9/df5/tutorial_js_intelligent_scissors.html); [Intelligent Scissors Example](https://docs.opencv.org/4.x/js_intelligent_scissors.html)
- La pagina di riferimento della classe e il tutorial JS hanno risposto **403** a WebFetch: non ho potuto leggere il codice (`applyImage`, `buildMap`, `getContour`) né i pesi predefiniti [letto: rifiuto] — [IntelligentScissorsMB, riferimento](https://docs.opencv.org/4.x/df/d6b/classcv_1_1segmentation_1_1IntelligentScissorsMB.html)
- La javadoc Java di `IntelligentScissorsMB` mostra un costruttore senza argomenti e un metodo `setWeights` [seconda mano] — [IntelligentScissorsMB javadoc](https://docs.opencv.org/4.x/javadoc/org/opencv/imgproc/IntelligentScissorsMB.html)

### Inferences
- [dedotto, dalla conoscenza dell'articolo di Mortensen & Barrett 1995, **non riaperto**] Il costo locale classico è una somma pesata di tre termini — attraversamento dello zero del laplaciano, modulo del gradiente (invertito, così i bordi forti costano poco) e direzione del gradiente (penalizza le svolte brusche rispetto al bordo) — e il percorso minimo dal punto ancorato a ogni pixel si calcola con Dijkstra; con costi interi limitati si può usare una coda a secchi (bucket queue) che rende ogni passo O(1). In JS puro sono qualche centinaio di righe.
- [dedotto] Sul calcolo: un Dijkstra completo da un seme su 1 Mpx è un milione di nodi con 8 archi: fattibile in decine/centinaia di millisecondi in JS, ma va fatto una volta per ancora, non a ogni movimento del puntatore; poi si legge il percorso all'indietro dalla mappa dei predecessori.
- [dedotto] Le forbici intelligenti rispondono a una domanda diversa dal riempimento: chiedono **più clic lungo il bordo** invece di uno dentro l'oggetto. Su un telefono, con il dito, sono meno comode di un clic singolo.

### Gaps
- API JS esatta e presenza di `segmentation_IntelligentScissorsMB` nella build **predefinita** di opencv.js: non verificata (403).
- Articolo di Mortensen & Barrett 1995: non aperto; i pesi citati sopra sono da memoria e vanno marcati come tali.

## 4. OpenCV.js: peso, WASM, watershed e grabCut

### Takeaway
Le sole cifre trovate sul peso sono vecchie e di seconda mano: circa **6–8 MB** per la build completa, **~4 MB** togliendo moduli, e un pavimento intorno ai **2 MB** anche tenendo solo `core`. È un peso molto superiore a un riempimento scritto a mano (poche KB) [dedotto].

### Cited Findings
- Dimensione predefinita di `opencv_js.wasm` «~6MB»; un altro utente nel 2019 riporta un pacchetto «>>8mb» [seconda mano] — [OpenCV Q&A, opencv_js.wasm is too large](https://answers.opencv.org/question/229032/opencv_jswasm-is-too-large); [OpenCV Q&A, smaller package](https://answers.opencv.org/question/209264/opencvjs-smaller-package)
- Togliendo moduli con i flag `-DBUILD_opencv_xxx=OFF` un utente è sceso «to about 4.2MB from 8.4MB»; un altro con solo `core` e `features2d` resta a «~2MB» [seconda mano] — [OpenCV Q&A, Decreasing size of opencv.js](https://answers.opencv.org/question/181963/decreasing-size-of-opencvjs); [OpenCV Q&A, smaller package](https://answers.opencv.org/question/209264/opencvjs-smaller-package)
- La build si fa con `python <opencv_src_dir>/platforms/js/build_js.py <build_dir>`; l'opzione `--disable_single_file` scrive il WebAssembly in un file `.wasm` separato e riduce il totale (invece di incorporarlo in base64 nel `.js`) [seconda mano] — [OpenCV docs, Build OpenCV.js](https://docs.opencv.org/4.x/d4/da1/tutorial_js_setup.html)
- Esistono tutorial ufficiali OpenCV.js per «Image Segmentation with Watershed Algorithm» e «Foreground Extraction using GrabCut Algorithm» nell'indice dei tutorial di imgproc [seconda mano: visto nei risultati di ricerca, pagina non aperta] — [OpenCV.js, indice tutorial imgproc](https://docs.opencv.org/4.8.0/d2/df0/tutorial_js_table_of_contents_imgproc.html)

### Inferences
- [dedotto] Scaricare 6–8 MB su rete mobile in cava (spesso debole) per un riempimento è sproporzionato; ha senso solo se servono grabCut o watershed. GrabCut in particolare è iterativo (modelli di colore + taglio di grafo) e su 1 Mpx in WASM su telefono richiede verosimilmente centinaia di ms o secondi: **non misurato**.
- [dedotto] Il tempo di caricamento di OpenCV.js su telefono (compilazione del WASM) non l'ho trovato misurato: va misurato se si sceglie questa strada.

### Gaps
- Peso **attuale** (4.10/4.13) di opencv.js completo e del `.wasm` separato: nessuna fonte recente trovata, le cifre sono del 2018–2020.
- Tempo di caricamento/compilazione su telefono: nessuna fonte.
- Conferma che grabCut, watershed e IntelligentScissors sono **nella build predefinita** distribuita: non verificata (docs.opencv.org 403).

## 5. Modelli SAM nel browser (MobileSAM, SlimSAM, EfficientSAM, SAM, SAM2)

### Takeaway
Il collo di bottiglia è l'**encoder dell'immagine**, che gira una volta per foto; il **decoder** gira a ogni clic ed è leggero. La variante più piccola già pronta per il browser è **SlimSAM-77** di Xenova per transformers.js: encoder **8,9 MB** quantizzato (12,2 MB fp16), decoder **4,9 MB** quantizzato. **Non ho trovato nessun tempo misurato nel browser su telefono**: è il buco più importante di questa ricerca.

### Cited Findings
- **MobileSAM** (su una GPU, hardware non nominato nella tabella): encoder 5M parametri, **8 ms**, contro SAM ViT-H 611M e 452 ms; decoder identico a SAM, **3,876M** parametri, **4 ms**; totale **9,66M** parametri, ~12 ms per immagine. L'introduzione dà il ViT-H come 632M, diverso dai 611M della tabella [letto] — [ChaoningZhang/MobileSAM](https://github.com/ChaoningZhang/MobileSAM)
- MobileSAM: esportazione ONNX con `scripts/export_onnx_model.py --model-type vit_t`; versioni testate `onnx==1.12.0`, `onnxruntime==1.13.1`; la demo su Hugging Face gira su CPU e gli autori riportano **circa 3 s su un Mac i5**; esiste la demo comunitaria «MobileSAM-in-the-Browser» (akbartus) per PC o telefono, senza tempi dichiarati [letto] — [ChaoningZhang/MobileSAM](https://github.com/ChaoningZhang/MobileSAM)
- **SlimSAM** riduce il modello «over 100x (637M → 5.5M params)»; transformers.js ha aggiunto SAM nella **v2.14**; il post dice che calcolare gli embedding interamente lato client con il modello originale sarebbe stato «completely impractical: taking minutes per image» [letto] — [Xenova, post su Hugging Face](https://huggingface.co/posts/Xenova/240458016943176)
- **File ONNX di `Xenova/slimsam-77-uniform`**: `vision_encoder.onnx` 23,3 MB, `vision_encoder_fp16.onnx` 12,2 MB, `vision_encoder_quantized.onnx` **8,88 MB**; `prompt_encoder_mask_decoder.onnx` 16,6 MB, `_fp16` 8,55 MB, `_quantized` **4,9 MB** [letto] — [Hugging Face, slimsam-77-uniform/onnx](https://huggingface.co/Xenova/slimsam-77-uniform/tree/main/onnx)
- La demo «segment-anything-webgpu» carica `Xenova/slimsam-77-uniform` con `dtype: "fp16"` e `device: "webgpu"` [seconda mano] — [Space HF, index.js](https://huggingface.co/spaces/AhmedMagdy7/segment-anything-webgpu/blob/main/index.js)
- Un progetto terzo (WebSAM) dichiara una build SlimSAM-77 INT8 da **14 MB** che gira in WASM per i browser senza WebGPU, e calcola l'encoder una volta per immagine mettendo in cache il risultato [seconda mano] — [WebSAM](https://xevion.dev/projects/websam)
- **ONNX Runtime Web + WebGPU**: su un portatile con RTX 3060 e Core i9, WebGPU accelera l'encoder di Segment Anything di **19 volte** e il decoder di **3,8 volte** rispetto a WASM; **nessun tempo assoluto** e variante del modello non dichiarata [letto] — [Microsoft Open Source Blog, 29/02/2024](https://opensource.microsoft.com/blog/2024/02/29/onnx-runtime-web-unleashes-generative-ai-in-the-browser-using-webgpu/)
- **Tempi su telefono, non nel browser** (runtime nativi): encoder MobileSAM ONNX float ~**96,9 ms** su Snapdragon 8 Elite e ~**120,9 ms** su Snapdragon 8 Gen 3, sulla NPU (Qualcomm AI Hub); un altro profilo TFLite su 8 Elite riporta ~273 ms [seconda mano] — [qualcomm/MobileSam](https://huggingface.co/qualcomm/MobileSam); [Qualcomm AI Hub, profile job](https://aihub.qualcomm.com/jobs/j5w392y4p)
- ⚠️ Un risultato di ricerca attribuiva a MobileSAM «~22 secondi» su vivo X300 con ExecuTorch: la pagina è di un altro modello (`sa2va-1b`), quindi **lo scarto** come dato su MobileSAM [seconda mano, scartato] — [Arm AI Portal](https://developer.arm.com/ai/models/hugging-face/Arm/sa2va-1b-int8-mlas-onnx-vivo-x300/sa2va-1b-int8-onnx)
- **EfficientSAM**: varianti EfficientSAM-S (`efficient_sam_vits.pt`, zippato) ed EfficientSAM-Ti (`efficient_sam_vitt.pt`); versione ONNX con encoder e decoder separati annunciata il 12/01/2024; il README **non** dà parametri, pesi dei file, risoluzione né tempi [letto] — [yformer/EfficientSAM](https://github.com/yformer/EfficientSAM)

### Inferences
- [dedotto, da conoscenza pregressa sull'articolo SAM, **non riaperto**] Tutta la famiglia SAM ridimensiona l'immagine con il **lato lungo a 1024** e riempie fino a 1024×1024; l'encoder produce un embedding 64×64×256; il decoder prende punti (positivi/negativi) in coordinate dell'immagine ridimensionata e restituisce maschere a bassa risoluzione (256×256) da riportare alla dimensione originale. Va verificato sul codice della libreria scelta.
- [dedotto] Peso minimo realistico di una soluzione SAM nel browser: ~14 MB di modelli (SlimSAM quantizzato) + il runtime (onnxruntime-web/transformers.js, i cui file `.wasm` sono anch'essi di diversi MB — **cifra non trovata**). Contro un flood fill scritto a mano, sono due ordini di grandezza di download in più.
- [dedotto] Il rapporto 19× fra WebGPU e WASM per l'encoder dice che **senza WebGPU** (ancora non garantito su tutti i telefoni, e in particolare su iOS Safari a seconda della versione) l'encoder cade su WASM e i tempi salgono di un ordine di grandezza. Con 3 s su un Mac i5 in CPU per MobileSAM (demo Python), un telefono di fascia media in WASM può stare su più secondi per foto: **plausibile, non misurato**.
- [dedotto] SAM è addestrato su immagini generali: su blocchi di roccia contro roccia può tagliare per tessitura o ombre in modo imprevedibile; il punto di forza è il clic positivo/negativo per correggere, che il riempimento a soglia non ha.

### Gaps
- **Nessun tempo misurato nel browser su telefono** (né WebGPU né WASM) per MobileSAM, SlimSAM, EfficientSAM o SAM2-tiny: non trovato. È il dato da misurare se si considera questa strada.
- SAM2 / SAM2-tiny nel browser: non ricercato per esaurimento del budget di chiamate.
- Memoria occupata durante l'inferenza nel browser: non trovata.
- Peso dei file `.wasm` di onnxruntime-web e di transformers.js: non trovato.

## 6. Foto da 12 megapixel nel canvas: limiti di memoria su iOS Safari e riduzione

### Takeaway
Su iOS Safari un singolo canvas non può superare **16.777.216 pixel** (4096×4096 come **area**, non come lato), e la memoria totale dei canvas ha un tetto separato (224–384 MB a seconda della versione, fonti non ufficiali). Una foto da 12 Mpx ci sta per area, ma ogni copia RGBA costa ~48 MB: l'analisi va fatta su una copia ridotta e le coordinate riportate moltiplicando per il fattore di scala [dedotto].

### Cited Findings
- «The limit is set at 16.777.216 pixels»; superato il limite, iOS Safari scrive in console «Canvas area exceeds the maximum limit (width * height > 16777216)» appena si usa il contesto 2D; su macOS Safari un `getImageData` troppo grande invalida il canvas con `InvalidStateError`. Rimedio: se l'area supera il limite, moltiplicare larghezza e altezza per √(massimo ÷ richiesto) e arrotondare per difetto; i lati possono superare 4096 se l'area resta sotto (es. 5120×3072). Post del 12/01/2022 [letto] — [PQINA, Canvas area exceeds the maximum limit](https://pqina.nl/blog/canvas-area-exceeds-the-maximum-limit/)
- Il limite su iOS è 4096×4096 dal 2015 (bug WebKit 145998); il sorgente WebKit restituisce `4096 * 4096` per iOS e `16384 * 16384` per le altre piattaforme, e il limite è applicato **per area** [seconda mano] — [WebKit Bugzilla 230855](https://bugs.webkit.org/show_bug.cgi?id=230855); [WebKit Bugzilla 145998](https://bugs.webkit.org/show_bug.cgi?id=145998)
- Nel 2024 una segnalazione WebKit propone di alzare il limite iOS a 8192×8192; **non ho trovato conferma** che sia stato fatto [seconda mano] — [WebKit Bugzilla 271002](https://bugs.webkit.org/show_bug.cgi?id=271002)
- Memoria totale dei canvas: ~384 MB su iOS 15 (più bassa prima, probabilmente dipende dal dispositivo); 224 MB riportati su iOS 12 [seconda mano] — [PQINA, Total canvas memory use exceeds the maximum limit](https://www.pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/); [Apple Developer Forums 112218](https://developer.apple.com/forums/thread/112218)

### Inferences
- [dedotto] Conto: 4000×3000 = 12 Mpx < 16,78 Mpx, quindi una foto da 12 Mpx entra in un canvas iOS; ma RGBA a 4 byte fa **48 MB** per il canvas, altri 48 MB per l'`ImageData` restituito da `getImageData`, e ogni canvas di lavoro in più se ne aggiunge altri: con un tetto totale di 224–384 MB si arriva al limite in fretta, e una foto da 48 Mpx (sensori recenti) **supera** l'area.
- [dedotto] **Riduzione consigliata**: lato lungo ~1024 px per l'analisi (≈0,75 Mpx su 4:3, 3 MB RGBA). È la stessa risoluzione di lavoro di SAM, basta per un contorno di blocco e rende il flood fill istantaneo. Se serve più finezza sul bordo, si può rifinire il contorno in una seconda passata su un ritaglio a piena risoluzione attorno al poligono.
- [dedotto] **Ridurre senza passare dal canvas grande**: `createImageBitmap(file, {resizeWidth, resizeHeight, resizeQuality: 'high'})` decodifica e ridimensiona in un passo (supporto delle opzioni di ridimensionamento su Safari da verificare); in alternativa `drawImage` sul canvas piccolo. Ridurre di un fattore grande in un colpo solo con interpolazione bilineare produce aliasing: si riduce a metà più volte oppure si usa `imageSmoothingQuality = 'high'`.
- [dedotto] **Orientamento EXIF**: le foto da telefono portano la rotazione nei metadati; i browser moderni la applicano in `drawImage`/`createImageBitmap` (`image-orientation: from-image` è il predefinito), ma va verificato che le coordinate del contorno e quelle della foto originale si riferiscano allo **stesso** orientamento.
- [dedotto] **Riportare le coordinate**: `x_orig = x_analisi × (larghezza_orig / larghezza_analisi)`, idem per y, usando due fattori separati se l'arrotondamento dei lati ha cambiato leggermente il rapporto; con d3-contour attenzione alla convenzione del centro pixel a +0,5. Le misure di area si scalano con il **quadrato** del fattore.
- [dedotto] **Rilasciare la memoria**: su iOS i canvas non più usati vanno ridotti a 0×0 (o 1×1) prima di essere abbandonati, altrimenti restano contati nel tetto totale fino alla raccolta dei rifiuti — è il rimedio che circola nei post citati sopra, non l'ho verificato su testo primario Apple.

### Gaps
- Documentazione **ufficiale** Apple/WebKit sui limiti dei canvas: non trovata; i numeri vengono da bug report e blog.
- Valore attuale del limite su iOS 18/19: non verificato.
- Supporto di `createImageBitmap` con `resizeWidth/resizeHeight` su iOS Safari: non verificato in questa ricerca.
