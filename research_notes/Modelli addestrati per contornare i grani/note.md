# Modelli addestrati per contornare i grani — la metà sul mondo

*Ricerca del 19/12/2026. Solo il mondo, con le fonti: nessun confronto col nostro codice (il delta lo fa chi ha il codice in mano).*
*Strumenti: WebSearch + WebFetch. Marcatura: **[letto]** = numero letto sulla fonte primaria aperta con WebFetch; **[seconda mano]** = da risultato di ricerca o fonte che cita un'altra; **[dedotto]** = mio ragionamento.*

## Riassunto (5 righe)

1. **ImageGrains 2.0** (Mair et al., *Earth Surf. Dynam.* 14, 527–551, 2026) usa **Cellpose‑SAM riaddestrato** su 243 riquadri di ghiaia/sedimento: AP@0,5 mediana **0,72** e mAP(0,5–0,9) **0,55**, contro **0,44/0,31** di SAM ViT‑H senza addestramento e **0,33/0,26** di segmenteverygrain di serie [letto]. Pesi **1,2 GB**, CC BY 4.0; codice BSD‑3; Python + GPU «fortemente raccomandata»; nessuna versione browser/ONNX [letto].
2. **segmenteverygrain** (Sylvester et al., JOSS 2025): U‑Net che produce i prompt per SAM 2.1; il suo articolo **non riporta nessuna accuratezza**; i soli numeri sono quelli misurati da ImageGrains 2.0 (sopra); Apache‑2.0; checkpoint SAM ~860 MB; ~2′40″ per un'immagine da 3 MP su M2 Max o A100 [letto].
3. Su pietre/frammenti SAM **senza addestramento** dà risultati molto diversi a seconda di come si misura: 94% di IoU **a pixel** (frammento/sfondo, non per sasso) sui cumuli di volata [letto]; ma per oggetto, su particelle dense e sovrapposte, mIoU **9–61%** [letto]. OrthoSAM (multi‑scala, SAM v1) dà precisione 0,93 / richiamo 0,94 su ciottoli reali, sotto ~30 px di diametro non li vede [letto].
4. Nessun lavoro trovato confronta SAM con **watershed** a numeri sulla stessa immagine; nessun lavoro trovato misura SAM **nel browser su un telefono**. Le sole cifre su telefono sono **native** (EdgeSAM 38,7 FPS, MobileSAM 4,9 FPS su iPhone 14 [letto]; SAM ViT‑B su NPU Snapdragon ≈ 0,8–2 s di codificatore [dedotto dalla somma di cifre lette]).
5. Avvertenza di metodo: la nostra misura (quota di grani con IoU ≥ 0,8) **non coincide** con nessuna metrica pubblicata; la più vicina è AP a soglia alta, che ImageGrains 2.0 pubblica solo mediata su 0,5–0,9 [dedotto].

## Tabella

| Lavoro | Modello | Dati di prova | Accuratezza | Licenza | Peso del modello | Gira nel browser? | Fonte | Marcatura |
|---|---|---|---|---|---|---|---|---|
| ImageGrains 2.0 (Mair et al. 2026) | Cellpose‑SAM (codificatore SAM ViT‑L + decodificatore a flussi Cellpose), riaddestrato su IG2 | IG2: 243 riquadri (203 addestramento, 40 prova), >29.000 grani annotati, foto da drone, a mano, TC | AP@0,5 mediana 0,72 (tutti i riquadri), 0,71 sui 40 di prova; mAP 0,5–0,9 = 0,55; 93% grani ritrovati; curva granulometrica statisticamente uguale al vero (KS) 88% asse a, 82% asse b | Pesi e dati CC BY 4.0; codice BSD‑3‑Clause | 1,2 GB (Cellpose‑SAM); 26,6 MB i modelli Cellpose 2 | No (Python/PyTorch; GPU fortemente raccomandata; Colab; plugin napari) | esurf.copernicus.org/articles/14/527/2026 (Tab. 2, Sez. 3.2–3.3); zenodo 15309323; github dmair1989/imagegrains | [letto] |
| ImageGrains 1.0 (Mair et al. 2024) | Cellpose 2 | stessa IG2 (come termine di paragone in IG 2.0) | AP@0,5 0,50, mAP 0,37 | CC BY 4.0 (pesi su Zenodo) | 26,6 MB | No | Tab. 2 di IG 2.0 | [letto] |
| segmenteverygrain (Sylvester et al. 2025) | U‑Net (TensorFlow/Keras) → prompt → SAM 2.1 | nell'articolo: nessuna prova quantitativa; in IG 2.0: IG2 | Articolo: nessun numero. Misurato da IG 2.0: di serie AP@0,5 0,33, mAP 0,26; riaddestrato su IG2 0,51 / 0,38 | Apache‑2.0 | SAM 2.1 ~860 MB (+ U‑Net, peso non dichiarato) | No | github zsylvester/segmenteverygrain; JOSS 10(112) 7953; Tab. 2 di IG 2.0 | [letto] |
| SAM ViT‑H senza addestramento (in IG 2.0) | SAM v1 ViT‑H | IG2 | AP@0,5 0,44, mAP 0,31 | Apache‑2.0 (SAM) | ~2,5 GB | No (così com'è) | Tab. 2 di IG 2.0 | [letto]; peso [seconda mano] |
| OrthoSAM (Chan, Rheinwalt, Bookhagen 2026) | SAM v1 (ViT‑H/L/B scaricabili), griglia di punti migliorata + multi‑scala | sintetico (cerchi) + 3 ortomosaici reali, fiume Ravi, 0,2 mm/px | Reale: precisione 0,93, richiamo 0,94, AP 0,97; sintetico con ombre: mIoU 0,91; limite ~30 px di diametro | Codice Apache‑2.0; articolo CC BY 4.0 | checkpoint SAM (non dichiarato in pagina) | No (GPU, RTX 5000 16 GB; 2048² px ≈ 5 min) | esurf.copernicus.org/articles/14/391/2026; github UP-RS-ESP/OrthoSAM | [letto] |
| Zhao, Li, Yu 2024 (*Minerals* 14, 654) | SAM ViT‑H, senza addestramento, automatico | 83 foto di cumulo di volata in miniera (53 buone, 30 scarse) | PA 94,5%, IoU 94,4%, Dice 95,4% **a pixel, 2 classi** (non per frammento); R² X50 0,970, X80 0,991 | articolo CC BY 4.0 | non dichiarato | No | mdpi.com/2075-163X/14/7/654 (Tab. 1, 3, 4) | [letto]; R² [seconda mano] |
| ParticleSAM (2025, arXiv 2508.03490) | SAM ViT‑B, generatore automatico ritoccato | inerti da demolizione su nastro, 4–63 mm, immagini 4096² sintetiche | SAM di serie mIoU 8,7–61,1%, mAP50 30–73%; ParticleSAM 34,8–85,5% | non verificata | non dichiarato | No | arxiv.org/html/2508.03490v1 (Tab. III) | [letto] |
| Nichols et al. 2024 (arXiv 2408.12732) | SAM ViT‑H, generatore automatico | 5 immagini SEM, 783 grani di film d'oro | mIoU 0,49 (griglia 18×18), 0,56 (punti iterativi); per grano 0,62–0,63 | non verificata | ~2,5 GB | No | arxiv.org/html/2408.12732 (Tab. 1, 3) | [letto] |
| MobileSAM (Zhang et al. 2023) | codificatore TinyViT 5M + decodificatore SAM | — | allineamento con SAM mIoU 0,71–0,74 (punti) | Apache‑2.0 | 9,66 M parametri | Esistono porting di terzi; tempi su telefono nel browser: non trovati | github ChaoningZhang/MobileSAM | [letto] |
| SlimSAM‑77 (Xenova, transformers.js) | SAM potato/distillato | — | non trovata sui grani | Apache‑2.0 | ONNX quantizzato 8,88 + 4,9 MB (fp16 12,2 + 8,55 MB) | Sì (transformers.js, WebGPU/WASM); tempi: non trovati | huggingface.co/Xenova/slimsam-77-uniform | [letto] |
| EdgeSAM (Zhou et al., IJCV 2025) | codificatore CNN distillato | SA‑1K, COCO | mIoU a 1 punto: SA‑1K 67,5 (SAM 76,5, MobileSAM 64,6) | non verificata | 9,6 M parametri | Nativo iPhone 14: 38,7 FPS (MobileSAM 4,9) | arxiv.org/html/2312.06660v3 (Tab. 1, 3) | [letto] |

## Note per lavoro

### 1. ImageGrains 2.0 — Mair et al., *Earth Surface Dynamics* 14, 527–551 (2026)

Fonte primaria aperta: pagina HTML e XML dell'articolo (https://esurf.copernicus.org/articles/14/527/2026/ e …/esurf-14-527-2026.xml). Il PDF supera i 10 MB e non si è aperto.

**Modello.** Cellpose‑SAM: codificatore transformer di SAM inizializzato coi pesi **ViT‑L**, decodificatore a flussi di Cellpose; ingresso ridotto a 256×256 px, patch 8×8; **>304 milioni** di parametri contro >6,6 milioni del vecchio U‑Net di Cellpose 2 (Sez. 2.3) [letto]. Riaddestrato su 203 riquadri per 500 epoche, AdamW, lr 1e‑5 (Sez. 2.3) [letto]. Inferenza coi parametri predefiniti: riquadri da 256, sovrapposizione 0,1, soglia di probabilità 0,0, errore di flusso 0,4 [letto].

**Dati.** IG2: >29.000 maschere di grani, 243 riquadri (203 addestramento, 40 prova), da drone, a mano, TC a raggi X (Tab. 1) [letto]. Sono esclusi dalla valutazione i grani con asse minore < 8 px (Sez. 2.5) [letto]. Raccolta su Zenodo DOI 10.5281/zenodo.17866827: «ImageGrains 2.0 dataset», v2, 15/12/2025, **CC BY 4.0**, un file IG2_data.zip da 955,9 MB [letto].

**Metrica — attenzione.** L'«AP» di questo articolo è **TP/(TP+FN+FP)** a una soglia di IoU (Sez. 2.5) [letto]: è la convenzione di Cellpose/StarDist, non l'AP di COCO. A IoU > 0,5 conta un grano «preso» solo se la maschera prevista e quella a mano si sovrappongono per più di metà, e penalizza anche i falsi positivi. La mAP è la media sulle soglie da 0,5 a 0,9 [letto].

**Tabella 2 (letta dall'XML; colonna «IG2 tutti» = mediana sui riquadri, colonne per sottoinsieme = medie)** [letto]:

| Modello | AP@0,5 | mAP 0,5–0,9 |
|---|---|---|
| Cellpose‑SAM (IG2) — il loro | **0,72** | **0,55** |
| Cellpose 2 (IG2) | 0,52 | 0,38 |
| Cellpose 2 (IG1, cioè ImageGrains 1.0) | 0,50 | 0,37 |
| SEG‑SAM (IG2) = segmenteverygrain riaddestrato | 0,51 | 0,38 |
| SAM ViT‑H senza addestramento | 0,44 | 0,31 |
| SEG‑SAM di serie = segmenteverygrain | 0,33 | 0,26 |
| Cellpose‑SAM di serie (non riaddestrato) | 0,17 | 0,12 |

Per sottoinsieme, il loro modello va da AP@0,5 **0,58** (NZ1) a **0,84** (DV_4); mAP da 0,42 a 0,74 [letto].

**Errore sulla curva granulometrica (Sez. 3.3, Fig. 6)** [letto]: 93% dei grani ritrovati; differenza della dimensione media ≈ 3% o meno, deviazione < 12%; curve statisticamente indistinguibili dal vero (KS, p ≥ 0,05) nell'**88%** dei casi per l'asse a e **82%** per l'asse b, contro 54% e 57% del secondo modello; differenza media dei percentili **0 px** (asse b) e **2,5 px** (asse a); differenze di forma < 2%. La curva coincide al 100% solo sopra AP@0,5 ≈ 0,68 (Sez. 4.3). D50 e D84 **non** sono riportati come valori numerici nel testo letto (non trovato).

**Soglie alte (0,75 / 0,8 / 0,9).** Non riportate singolarmente nel testo letto; solo la media 0,5–0,9 (non trovato). Il fatto che la mAP (0,55) sia sotto l'AP@0,5 (0,72) dice che la quota di grani presi cala salendo con la soglia, ma di quanto a 0,8 non si sa [dedotto].

**Confronto con metodi classici.** Nell'articolo letto non c'è un confronto numerico con watershed o soglie; le conclusioni parlano di «fino al 20%» di miglioramento in AP/mAP rispetto a «flussi di lavoro di riferimento selezionati», che sono i modelli della tabella sopra [letto]. Non trovato.

**Licenza, peso, piattaforma.**
- Pesi su Zenodo DOI 10.5281/zenodo.15309323, «ImageGrains 2.0 models», v2 (24/06/2025), **CC BY 4.0**; file `IG2_full_set_cp_SAM` **1,2 GB**; cinque modelli Cellpose 2 da **26,6 MB** ciascuno; totale 1,4 GB [letto].
- Codice: GitHub dmair1989/imagegrains, **BSD‑3‑Clause**; Python 3.12 negli esempi; Cellpose ≥ 4.0.9; gira anche su CPU ma la GPU è «fortemente raccomandata» per il transformer; GPU Apple supportate; nessuna versione ONNX né browser; interfaccia = plugin napari; esiste un taccuino Colab [letto].
- Articolo: inferenza su immagini > 1000×1000 «in pochi secondi» con una GPU dedicata da almeno 3 GB; addestramento < 1,5 h su A100, > 40 h su RTX 3070 (Sez. 2.3, 4.4.2) [letto]. Tempi su CPU: non trovati.
- ⚠️ Incoerenza nella fonte: la sezione «Code availability» dà Zenodo 10.5281/zenodo.21236403, la bibliografia 10.5281/zenodo.21236405 [letto]. Non verificato quale sia giusto.

**Lettura per chi decide [dedotto].** Il modello pubblicato più accurato sulla ghiaia pesa 1,2 GB ed è un ViT‑L da 304 M di parametri: così com'è non è un candidato da browser su telefono. La sua accuratezza «a metà sovrapposizione» è 0,72 mediana; a soglie come la nostra (0,8) sarà sensibilmente più bassa, ma il valore non è pubblicato.

### 2. segmenteverygrain — Sylvester et al., *JOSS* 10(112), 7953 (2025)

Fonti aperte: README GitHub (https://github.com/zsylvester/segmenteverygrain) e il PDF dell'articolo JOSS (letto per intero, 6 pagine).

**Come combina i due modelli** [letto]:
1. Un U‑Net a riquadri (TensorFlow/Keras), addestrato su **66 immagini** di grani tagliate in **44.533 riquadri 256×256** (JOSS p. 2), dà una prima segmentazione grano/bordo/sfondo; i riquadri si sovrappongono con pesi a finestra di Hann.
2. Dal risultato dell'U‑Net si ricavano i **prompt** (punti) per SAM.
3. SAM produce i contorni finali; il codice garantisce maschere senza doppioni né sovrapposizioni. Motivo dichiarato: SAM in modo «everything» è lento e dà maschere sovrapposte e oggetti di sfondo.
4. Correzione interattiva (cancella, unisci, aggiungi), e le maschere corrette servono a riaddestrare l'U‑Net.

**Accuratezza.** L'articolo JOSS e il README **non riportano numeri** di accuratezza (né IoU, né AP, né errori di D50/D84): solo figure qualitative e la frase che SAM «è in generale più robusto e accurato» dell'U‑Net [letto]. Le sole cifre trovate sono quelle misurate da terzi in ImageGrains 2.0 (Tab. 2): **AP@0,5 0,33 / mAP 0,26** di serie, **0,51 / 0,38** riaddestrato su IG2 [letto].

**Licenza, peso, tempi** [letto]: Apache‑2.0; SAM **2.1**, scaricamento del checkpoint **~860 MB**; peso dell'U‑Net non dichiarato; Python ≥ 3.10; CUDA, Apple MPS o CPU. Tempi: **~2 min 40 s** per un'immagine da 3 MP (1500×2000) su Apple M2 Max 96 GB **e** su Colab A100; **~20 min** per l'immagine d'esempio da ~20 MP; cresce circa linearmente con la superficie.

### 3. Altri lavori su SAM / varianti leggere con grani, ghiaia, frammenti

**3a. OrthoSAM — Chan, Rheinwalt, Bookhagen, *ESurf* 14, 391–416 (2026)** (https://esurf.copernicus.org/articles/14/391/2026/) [letto]
- SAM v1 (SAM 2 non provato); riquadri 1024×1024 con sovrapposizione; griglia di punti in ingresso, per ogni punto tre maschere e si tiene quella col miglior IoU previsto; passate a più risoluzioni per i massi grandi.
- Sintetico B/N (n = 1.872): richiamo 0,87, precisione 1,0, mIoU 0,98. Sintetico a colori con ombre (n = 27.528): richiamo 0,94, precisione 0,98, AP 0,87, **mIoU 0,91**. Curve granulometriche: KS p medio 0,34, minimo 0,27 (nessuna differenza significativa).
- Ortomosaici reali (Ravi, 0,2 mm/px; verità semimanuale): **precisione 0,93, richiamo 0,94**, AP 0,97, 6.087 ciottoli. ⚠️ Nella fonte le conclusioni dicono 0,92/0,95 e i conteggi per sito sommano a 6.084.
- Limite: richiamo > 0,9 solo sopra **~30 px** di diametro; IoU > 0,9 sopra ~20 px.
- Tempi: RTX 5000 16 GB; 2048×2048 ≈ **5 min**; 10.000×10.000 ≈ **4 h**. Codice Apache‑2.0 (README del repository UP-RS-ESP/OrthoSAM); il checkpoint predefinito fra ViT‑H/L/B non è dichiarato in pagina.
- Confronto numerico con ImageGrains, segmenteverygrain o watershed: **non presente** (solo qualitativo su tre immagini IG1).

**3b. Cumuli di volata — Zhao, Li, Yu, *Minerals* 14(7), 654 (2024)** (https://www.mdpi.com/2075-163X/14/7/654) [letto salvo dove indicato]
- SAM ViT‑H **senza addestramento**, descritto come «completamente automatico» (modo dei prompt non dichiarato).
- 83 foto di miniera (53 di buona qualità, 30 scarse). PA 94,5%, IoU 94,4%, Dice 95,4%; sulle buone 0,955 / 0,953 / 0,960; PA sulle scarse 0,936 (Tab. 1 e 3).
- ⚠️ **L'IoU è a pixel su due classi (frammento/sfondo), non per frammento**: dice quanta superficie di roccia è riconosciuta come roccia, non quanti sassi hanno il contorno giusto. Non è confrontabile col nostro 2% [dedotto].
- Tabella 4, X50/X80 in mm su 4 immagini (vero → SAM → Split‑Desktop): 26,64/44,89 → 25,89/44,57 → 24,81/39,14; 33,81/51,23 → 33,26/49,92 → 30,00/50,00; 24,44/38,07 → 23,00/35,02 → 22,18/37,84; 24,41/37,45 → 22,77/35,46 → 22,21/35,84 [letto].
- R² X50 = 0,970, X80 = 0,991 [seconda mano: dal risultato di ricerca; la frase non è comparsa nelle parti lette]. MAE 0,936 (SAM) contro 6,154 (Split‑Desktop): [seconda mano] e **sospetto**, perché 0,936 nella Tab. 3 è la PA delle immagini scarse.
- Confronto con watershed migliorato (Guo et al.) e FRRSnet+: **solo visivo**, nessun numero [letto]. Tempi: non riportati.

**3c. ParticleSAM — arXiv 2508.03490 (2025)** (https://arxiv.org/html/2508.03490v1, Tab. III) [letto]
- Inerti da demolizione 4–63 mm su nastro, immagini 4096² **sintetiche** composte da particelle isolate; SAM ViT‑B col generatore automatico come unico termine di paragone (nessun watershed).
- SAM di serie, mIoU per livello: L1 55,80; L2‑l 61,09; L2‑h 27,35; L3‑0 18,26; L3‑m 18,95; L3‑h **8,70**. mAP50: 53,60; 73,16; 38,82; 34,23; 55,23; 30,06.
- ParticleSAM (griglia 64×64, filtri ritoccati): mIoU 68,17; 85,53; 45,15; 44,13; 69,25; 34,79.
- Lettura [dedotto]: con particelle dense e sovrapposte, SAM automatico senza addestramento perde la maggior parte dei contorni; la sovrapposizione è la variabile che conta di più.

**3d. Grani metallici al SEM — Nichols et al., arXiv 2408.12732 (CVPR‑W 2024)** (https://arxiv.org/html/2408.12732) [letto]
- SAM ViT‑H, generatore automatico predefinito; 5 immagini, 783 grani annotati a mano.
- mIoU 0,4901 con griglia 18×18, 0,5609 con ~300 punti iterativi (Tab. 1); per grano 0,6195 → 0,6309 con allineamento ai bordi (Tab. 3).
- «A soglia IoU 0,7, il 27,34% dei grani potrebbe essere recuperato senza cambiare i pesi» — è un **limite superiore** ottenuto con prompt a scatola presi dalla verità, non una prestazione ottenuta. Con un punto ottimale si trovano in più il 2–8% dei grani.
- Nessun confronto con metodi classici.

**3e. Altri trovati ma non letti** [seconda mano]
- FragSAM (*Int. J. Mining Sci. Technol.* 2026, DOI 10.1016/j.ijmst.2026.03.017): SAM + prompt «consapevoli del contesto» + architettura leggera per frammenti di roccia, «quasi tempo reale»; pagina della rivista in errore 503 → numeri **non trovati**.
- YOLO12l‑seg su volate (arXiv 2507.20126): mask mAP@0,5 ≈ 0,800, ≈ 15 FPS — non è SAM.
- FragAdaptixAI (*Rock Mech. Rock Eng.*, Springer): SAM usato per **annotare** i dati, poi RTMDet addestrato.
- RIT, progetto con SAM2 senza addestramento su frammenti di cava confrontato con 3GSM: nessun numero pubblicato.

**3f. Watershed contro SAM a numeri.** Non trovato. Query provate: «Segment Anything gravel grain size evaluation IoU watershed comparison», «SAM zero-shot ore particle size conveyor belt segmentation compared watershed mIoU», «Segment Anything rock fragmentation blast muckpile segmentation accuracy». Gli unici confronti con un metodo classico trovati sono qualitativi (3b) o contro un software commerciale (Split‑Desktop, 3b).

### 4. SAM leggero nel browser e su telefono

**Tempi misurati di SAM nel browser su un telefono: non trovati.** Query provate: «MobileSAM browser ONNX Runtime Web WebGPU latency mobile phone», «transformers.js Segment Anything WebGPU SlimSAM demo encoder time», «segment anything in the browser smartphone latency measured MobileSAM ONNX Runtime Web Android iPhone» (ricerca estesa), «arXiv in-browser Segment Anything WebGPU benchmark mobile devices». Quello che c'è:

- **SlimSAM‑77 per transformers.js** (Xenova): Apache‑2.0; ONNX codificatore 23,3 MB (fp16 12,2; quantizzato **8,88 MB**), decodificatore 16,6 MB (fp16 8,55; quantizzato **4,9 MB**) [letto]. È il modello della dimostrazione ufficiale «Segment Anything WebGPU» di transformers.js [seconda mano]. Tempi: non dichiarati.
- **WebSAM** (xevion.dev): SAM 2/2.1 da 145 a 878 MB via WebGPU, SlimSAM‑77 14 MB via WASM; codificatore una volta per immagine, solo il decodificatore a ogni clic; **nessun tempo misurato** [letto].
- **MobileSAM**: 9,66 M parametri; su una GPU non nominata 8 ms codificatore + 4 ms decodificatore (SAM: 452 + 4); su CPU i5 Mac «circa 3 s»; esportazione ONNX supportata; Apache‑2.0 [letto]. Esiste un porting di terzi «MobileSAM‑in‑the‑Browser» citato nel README, senza tempi [letto].
- **EdgeSAM** (arXiv 2312.06660v3, Tab. 1): iPhone 14 **nativo** (CoreML) 38,7 FPS contro 4,9 di MobileSAM; SAM originale non entra in memoria [letto; ⚠️ la tabella era appiattita nell'HTML e le colonne sono state ricostruite]. mIoU con un punto al centro su SA‑1K: SAM 76,5, MobileSAM 64,6, EdgeSAM 67,5 (Tab. 3) [letto].
- **Qualcomm AI Hub, SAM ViT‑B** (huggingface.co/qualcomm/Segment-Anything-Model): nativo su NPU, non browser. Decodificatore 2,6–9 ms. Codificatore spezzato in sei parti: su Snapdragon 8 Elite TFLite 81+164+164+80+163+163 ms [letto] ≈ **0,82 s** in tutto, ONNX ≈ 1,17 s, Snapdragon 8 Gen 1 TFLite ≈ 1,95 s [dedotto: somma delle sei parti lette].
- **Divario browser/nativo sui telefoni** (Wang et al., arXiv 2402.05981v2, 20 telefoni Snapdragon/Kirin, Chrome): il browser è in media **15,8×** più lento su CPU e **7,8×** su GPU (WebGL); WebGPU non provato; nessun modello di segmentazione fra i nove [letto]. Esempio: ResNet50 ~93 ms nativo TFLite contro 456 ms ORT.js WebGL e 3.371 ms TF.js WASM (Tab. 8–11) [letto].
- Microsoft: con ONNX Runtime Web su WebGPU il codificatore di SAM accelera di 19× e il decodificatore di 3,8× rispetto a WASM, **su un portatile con RTX 3060** [seconda mano].
- Stima [dedotto]: se il codificatore ViT‑B costa ~0,8–2 s su NPU nativa, nel browser senza NPU sarà più lento; un modello da ~5 M parametri (MobileSAM/SlimSAM) è l'ordine di grandezza che ha senso nel browser, e paga in accuratezza (64,6 contro 76,5 a un punto su SA‑1K). Nessuno di questi modelli leggeri è stato misurato su grani in quanto trovato.

## Fonti

**Aperte con WebFetch (lettura primaria):**
- https://esurf.copernicus.org/articles/14/527/2026/ (ImageGrains 2.0, HTML, due blocchi)
- https://esurf.copernicus.org/articles/14/527/2026/esurf-14-527-2026.xml (Tab. 2)
- https://zenodo.org/records/15309323 (pesi ImageGrains 2.0)
- https://zenodo.org/records/17866827 (dataset ImageGrains 2.0)
- https://github.com/dmair1989/imagegrains
- https://github.com/zsylvester/segmenteverygrain
- https://www.theoj.org/joss-papers/joss.07953/10.21105.joss.07953.pdf (letto dal PDF salvato, 6 pagine)
- https://esurf.copernicus.org/articles/14/391/2026/ (OrthoSAM)
- https://github.com/UP-RS-ESP/OrthoSAM
- https://www.mdpi.com/2075-163X/14/7/654 (tre blocchi; Conclusioni non raggiunte)
- https://arxiv.org/html/2508.03490v1 (ParticleSAM)
- https://arxiv.org/abs/2408.12732 e https://arxiv.org/html/2408.12732
- https://arxiv.org/html/2312.06660v3 (EdgeSAM)
- https://arxiv.org/html/2402.05981v2 (inferenza nel browser)
- https://github.com/ChaoningZhang/MobileSAM
- https://huggingface.co/Xenova/slimsam-77-uniform e …/tree/main/onnx
- https://xevion.dev/projects/websam
- https://huggingface.co/qualcomm/Segment-Anything-Model
- https://esurf.copernicus.org/articles/10/953/2022/ (Mair et al. 2022, PebbleCounts: contesto sui metodi classici, nessuna metrica di segmentazione)

**Rifiutate o non utili:**
- https://esurf.copernicus.org/articles/14/527/2026/esurf-14-527-2026.pdf — oltre 10 MB, rifiutato dallo strumento (ripiegato sull'XML).
- https://onlinelibrary.wiley.com/doi/full/10.1002/esp.5755 (ImageGrains 1.0, ESPL 2024) — 403 dal sito.
- https://boris.unibe.ch/191048/… → reindirizza a boris-portal.unibe.ch, pagina vuota per lo strumento.
- https://journal.hep.com.cn/ijmst/EN/10.1016/j.ijmst.2026.03.017 (FragSAM) — 503 dal sito.
- Springer (FragAdaptixAI, 10.1007/s00603-024-04360-0) — non tentato a fondo; noto rifiuto 403 di Springer.

## Conto delle marcature

Contate con `grep -o` sul file, tolta la riga della legenda: **[letto] 53 · [seconda mano] 7 · [dedotto] 8**; «non trovato/i» compare **9** volte (escluse le intestazioni). Una marcatura copre a volte più numeri della stessa frase.
