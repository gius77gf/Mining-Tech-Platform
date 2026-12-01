# Luce, materiali, occlusione, linee: come una scena three.js si legge come dato tecnico e non come videogioco

Legenda: **[letto]** = testo primario aperto con WebFetch in questa ricerca; **[seconda mano]** = da risultati di ricerca o da sintesi di forum, non dal testo primario; **[dedotto]** = mia deduzione o conoscenza generale non verificata qui (va rimisurata prima di diventare una scelta).
Perimetro: solo la metà sul mondo. Nessun codice di Genesi è stato aperto o giudicato.
Strumenti: WebSearch + WebFetch (22 chiamate). Pagine non raggiungibili: wiki EDL di CloudCompare (404), blog ESRI sull'EDL (403), manuale three.js «Color management» (404 su tre URL). Le note su quei temi sono quindi di seconda mano o dedotte.

## 1. Opaco contro lucido: materiali e luce dei visualizzatori scientifici

### Takeaway
I visualizzatori tecnici non illuminano «la scena» come un set: o usano una **luce attaccata alla camera** (headlight, spesso dentro un «light kit» a 4 luci in ParaView), o tolgono del tutto la luce e danno la profondità con uno **shading in spazio schermo** (Eye-Dome Lighting di Potree/CloudCompare/ArcGIS), o usano la **hillshade cartografica** (sole a 315° di azimut, 45° di altezza). Il materiale coerente con questo è opaco/diffuso, senza riflessi speculari.

### Cited Findings
- **Hillshade ESRI, formula** [letto]: `Hillshade = 255.0 * ((cos(Zenith_rad) * cos(Slope_rad)) + (sin(Zenith_rad) * sin(Slope_rad) * cos(Azimuth_rad - Aspect_rad)))`; un risultato negativo viene scritto 0. `Zenith_deg = 90 - Altitude`. Pendenza: `Slope_rad = ATAN(z_factor * √([dz/dx]² + [dz/dy]²))`. — [ESRI, How Hillshade works](https://desktop.arcgis.com/en/arcmap/latest/tools/spatial-analyst-toolbox/how-hillshade-works.htm)
- **Valori predefiniti ESRI** [letto]: azimut **315°** (NW, misurato in senso orario dal nord), altitudine **45°** (0–90 sopra l'orizzonte). La pagina **non spiega perché** 315°. — [ESRI](https://desktop.arcgis.com/en/arcmap/latest/tools/spatial-analyst-toolbox/how-hillshade-works.htm)
- **ParaView Light Kit** [letto]: quattro luci direzionali — Key «The primary light source, typically bright and overhead»; Fill «Positioned opposite the key light to reduce harsh shadows»; due Back «weaker lights from behind to improve edge definition»; Headlight «Aligned with the camera to reduce contrast and ensure visibility». Il kit è «enabled by default». Rapporti consigliati: K:F **2–10**, K:B **2–10**, K:H **2–15** (più alto = luci secondarie più deboli). Valori dell'esempio Python (dichiarati come esempio, non come predefiniti): KeyLightIntensity 0.75, warmth key 0.6 / fill 0.4 / back 0.5 / head 0.5 (0.5 = bianco neutro), K:F 2.5, K:B 3.5, K:H 2.0, key elev 50° azi 10°, fill elev −75° azi −10°, back elev 0° azi 110°. La pagina **non elenca** i valori di fabbrica. — [ParaView Light Inspector](https://docs.paraview.org/en/latest/ReferenceManual/lightInspector.html)
- **Eye-Dome Lighting, principio** [seconda mano]: tecnica in spazio schermo che **non richiede normali** (le nuvole di punti di solito non le hanno); prende in ingresso l'immagine di profondità e scurisce un pixel quanto più i vicini sono più vicini alla camera. In ArcGIS Pro: raggio 1–5 px (predefinito **2**; più grande = più lento), forza 0–100 % (predefinito **50**, 0 = spento). Una pagina Potree di TU Wien mostrava Radius **1.4**, Strength **0.4** (scale diverse da ArcGIS). — [ArcGIS Blog EDL](https://www.esri.com/arcgis-blog/products/arcgis-pro/3d-gis/eye-dome-lighting/) (non aperto: 403), [ArcGIS Pro API](https://pro.arcgis.com/en/pro-app/3.6/sdk/api-reference/topic18610.html)
- **EDL di Potree, shader** [letto, sintesi del sorgente]: la profondità è in **log2** nel canale alfa; per `NEIGHBOUR_COUNT` vicini a distanza `radius` **in pixel** (convertito in UV dividendo per larghezza/altezza dello schermo) somma `max(0, depth − neighbourDepth)` (solo i vicini più vicini alla camera contano; se il pixel centrale è sfondo aggiunge 100); media; poi `shade = exp(-res * 300.0 * edlStrength)` e il colore è `rgb * shade`. Il sorgente dichiara di essere adattato dallo shader EDL di CloudCompare. — [potree/src/materials/shaders/edl.fs](https://raw.githubusercontent.com/potree/potree/develop/src/materials/shaders/edl.fs)
- **Materiali three.js** [dedotto, non aperti i documenti in questa ricerca]: `MeshLambertMaterial` (diffuso puro, nessun riflesso speculare, calcolo per-vertice nelle versioni vecchie e per-frammento dalle recenti), `MeshStandardMaterial` con `roughness: 1, metalness: 0` (diffuso PBR, senza riflesso visibile se non c'è envMap), `MeshMatcapMaterial` (illuminazione «cotta» in una texture, non reagisce alle luci: è il look da CAD/scultura, costa pochissimo), `flatShading: true` (una normale per triangolo, faccette visibili: legge come «mesh misurata»). Da verificare sulla documentazione prima di scrivere parametri.

### Inferences
- [dedotto] Per terreno e fronte di cava, la combinazione più «da strumento» è: materiale diffuso opaco (Lambert o Standard roughness 1 / metalness 0) + **una DirectionalLight a azimut 315°, elevazione 45°** (la convenzione cartografica che un tecnico riconosce) + una luce ambientale/emisfera debole, oppure una **headlight** legata alla camera quando l'utente ruota liberamente la vista (così nessuna faccia resta al buio, che è la ragione dichiarata da ParaView).
- [dedotto] Il rapporto K:H di ParaView (2–15) dà un modo misurabile di dosare: la luce principale da 2 a 15 volte più forte di quella in camera.
- [dedotto] Per nuvole di punti e particelle (detriti, frammenti) senza normali, l'EDL è lo strumento «scientifico» per eccellenza: un solo passaggio a schermo intero con pochi campioni, quindi molto più economico di un'occlusione ambientale completa.
- [dedotto] Una hillshade «vera» su una mesh three.js equivale a un Lambert con luce direzionale a (315°, 45°) **senza** luce ambientale aggiunta; la formula ESRI è esattamente `N·L` riscalato a 0–255 con il negativo tagliato a 0.

### Gaps
- Valori di fabbrica del Light Kit di ParaView (servirebbe il sorgente `vtkLightKit`).
- Pagina EDL di CloudCompare (404) e blog ESRI (403): non letti; la tesi di Boucheny (origine dell'EDL) non trovata.
- Che cosa usa Cesium per l'illuminazione del terreno: non cercato per limite di chiamate.
- Documentazione three.js dei materiali non aperta: le righe sui materiali sono dedotte.

## 2. Occlusione ambientale in three.js: SSAOPass, SAOPass, GTAOPass, N8AO

### Takeaway
N8AO è l'unico dei quattro che dichiara **modalità per il telefono** (Performance: 8 campioni AO + 4 di denoise) e una modalità a mezza risoluzione che rende 2–4×; GTAOPass ha predefiniti noti (16 campioni, raggio 0.25 in unità di mondo) ma nessuna cifra di costo; SAOPass è riportato come costoso (fps al 35–45 % a schermo intero) e con documentazione assente.

### Cited Findings
- **N8AO, parametri** [letto]: `aoRadius` in unità di mondo (nessun predefinito dichiarato; l'esempio usa 5.0); `distanceFalloff` predefinito **1**; `intensity` predefinito **5**; `color` nero; `screenSpaceRadius: true` rende `aoRadius` in pixel, consigliato **16–64**; `aoTones` 0 = continuo; `denoiseIterations` 2 in tutte le modalità (0 = denoise spento); `depthAwareUpsampling` «always on»; `gammaCorrection` true; `neuralDenoise` spento «because it adds some GPU cost». — [N8AO README](https://github.com/N8python/n8ao)
- **N8AO, modalità di qualità** [letto]: Performance 8/4/12 «Mobile, Low-end iGPUs and laptops»; Low 16/4/12 «High-End Mobile, iGPUs, laptops»; Medium (predefinita) 16/8/12; High 64/8/6; Ultra 64/16/6 (campioni AO / campioni denoise / raggio denoise in px). Neural-Performance 8/4/12 «High-End Mobile». — [N8AO README](https://github.com/N8python/n8ao)
- **N8AO, costo** [letto]: `halfRes` dà «generally 2x-4x»; Ultra a mezza risoluzione è «slightly slower than full-res mode at 'Performance' quality»; upsampling ~0.1 ms a 1080p su Apple M5 Max; a 1080p su M5 Max Medium ~0.70 ms, Ultra ~2.0 ms. Gli oggetti trasparenti vengono **disegnati due volte** («significant performance hit»). Cambiare qualità o campioni **ricompila tutti gli shader**: va fatto una volta all'avvio. Nessuna cifra misurata su telefono. — [N8AO README](https://github.com/N8python/n8ao)
- **GTAOPass** [letto]: `new GTAOPass(scene, camera, width, height, parameters, aoParameters, pdParameters)`; `blendIntensity` 1; `output` 0 (enum: Off −1, Default 0, Diffuse 1, Depth 2, Normal 3, AO 4, Denoise 5). Predefiniti dello shader: `SAMPLES: 16`, `SCREEN_SPACE_RADIUS: 0`, `SCREEN_SPACE_RADIUS_SCALE: 100.0`, `radius: 0.25`, `distanceExponent: 1`, `thickness: 1`, `distanceFallOff: 1`, `scale: 1`. Denoise di Poisson: `lumaPhi 10`, `depthPhi 2`, `normalPhi 3`, `radius 8`, `radiusExponent 2`, `rings 2`, `samples 16`. — [GTAOPass docs](https://threejs.org/docs/pages/GTAOPass.html), [GTAOPass.js](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/postprocessing/GTAOPass.js), [GTAOShader.js](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/shaders/GTAOShader.js)
- **SAOPass** [seconda mano, thread di forum aperto]: a schermo intero gli fps scendono a «about 35-45%» dell'originale (desktop, GPU non dichiarata) con `saoIntensity 1, saoScale 50, saoKernelRadius 16, saoMinResolution 0.00001`; un manutentore (mjurczyk, 2021) risponde che SAO «is expensive, especially fullscreen on high-resolution displays», suggerisce di ridurre/spegnere il blur, e che il core non ha documentazione oltre l'esempio; consiglia la libreria `postprocessing` di vanruesc. Un altro thread segnala resa sbagliata solo su iOS. — [SAOPass Fps drop](https://discourse.threejs.org/t/saopass-fps-drop-other-questions/28109), [ricerca forum](https://discourse.threejs.org/t/strange-results-with-saopass/25585)
- **Mitigazioni sul telefono** [seconda mano]: rendere l'AO a risoluzione ridotta (0.5–0.75), soglie di fps che abbassano o spengono l'effetto, spegnere il post-processing sul mobile; su Safari `powerPreference: "high-performance"` e antialias pesano. — [threepipe SSAOPlugin](https://unpkg.com/threepipe@0.5.0/src/plugins/pipeline/SSAOPlugin.ts), [forum mobile](https://discourse.threejs.org/t/threejs-is-dropping-frame-when-scrolling-on-mobile/54444.md), [WebKit bug 276959](https://bugs.webkit.org/show_bug.cgi?id=276959)

### Inferences
- [dedotto] Su un telefono l'ordine di preferenza è: niente AO dinamica (l'occlusione la dà già la hillshade/EDL) → N8AO «Performance» + `halfRes: true` → GTAOPass a risoluzione ridotta. SSAOPass/SAOPass sono i peggiori candidati: costosi e poco documentati.
- [dedotto] Per una scena tecnica l'intensità va tenuta **bassa** (N8AO parte da 5, che è un look «artistico»): l'AO serve a far leggere concavità e gradini, non a fare atmosfera. Un AO forte annerisce le pieghe e cambia il valore percepito di una mappa a colori — lo stesso difetto che si rimprovera al tone mapping (§6).
- [dedotto] Il terreno di una cava è statico: un'occlusione **cotta nei vertici** una volta sola (attributo colore) costa zero a ogni fotogramma ed è la scelta migliore su mobile; l'AO in spazio schermo ha senso solo per ciò che si muove.

### Gaps
- Nessuna misura pubblicata di N8AO/GTAO/SAO su GPU mobili (Adreno/Mali/Apple A-series): le cifre del README sono tutte su Apple M5 Max a 1080p.
- SSAOPass: parametri predefiniti non aperti.

## 3. Spigoli e silhouette: EdgesGeometry, OutlinePass, linee condizionali, rilevamento in post-process

### Takeaway
`EdgesGeometry` disegna solo gli spigoli il cui angolo fra normali supera `thresholdAngle` (predefinito 1°): è geometria fissa, costo per fotogramma minimo, costo di costruzione alto su mesh grandi. Le «linee condizionali» (LDraw) aggiungono le silhouette che dipendono dalla vista calcolandole nel vertex shader, senza post-process. OutlinePass è un post-process a più passaggi, con molti thread sul suo costo.

### Cited Findings
- **thresholdAngle** [seconda mano, dalla documentazione citata nei risultati]: uno spigolo è disegnato solo se l'angolo (in gradi) fra le normali delle facce adiacenti supera il valore; predefinito **1°**. — [EdgesGeometry.d.ts](https://cdn.jsdelivr.net/npm/@types/three@0.184.1/src/geometries/EdgesGeometry.d.ts)
- **Costo di costruzione** [seconda mano]: un utente individua in `mergeVertices` il ritardo nel creare `EdgesGeometry`; un porting WebAssembly dichiara «close to 10x faster» fino a >1M triangoli (affermazione dell'autore, non verificata). — [forum mergeVertices](https://discourse.threejs.org/t/edgegeometry-mergevertices/16697.md), [foxglove/wasm-edgesgeometry](https://github.com/foxglove/wasm-edgesgeometry)
- **Linee condizionali** [seconda mano]: le linee condizionali LDraw usano dati extra per vertice elaborati nello shader (una linea si disegna solo se i due punti di controllo cadono dalla stessa parte rispetto alla linea vista a schermo); prisoner849 ha unito «Conditional Edges + thresholdAngle» in un solo shader di fat lines (r145); l'approccio è poi finito in drei «does not require postprocessing». — [LDraw-like edges](https://discourse.threejs.org/t/ldraw-like-edges/17100), [codepen prisoner849](https://codepen.io/prisoner849/pen/wvMEQzm)
- **OutlinePass** [seconda mano]: il tag del forum raccoglie thread come «Way to fix Performance/Lag using EffectComposer» e «How can I improve the performance of PostProcessing Outline?» (non aperti). Esiste un tutorial sui contorni completi in post-process basato su normali/profondità. — [tag outlinepass](https://discourse.threejs.org/tag/outlinepass), [How to render full outlines as a post process](https://discourse.threejs.org/t/how-to-render-full-outlines-as-a-post-process-tutorial/22674)
- **Spigoli visibili su modelli BIM** [seconda mano]: esiste un thread «Best practice for visible-only IFC edge overlays with LineSegments2», cioè l'industria AEC usa proprio `EdgesGeometry` + linee spesse per i contorni. — [forum IFC edges](https://discourse.threejs.org/t/best-practice-for-visible-only-ifc-edge-overlays-with-linesegments2/91617)

### Inferences
- [dedotto] Sul telefono il più economico per fotogramma è `EdgesGeometry` (o linee condizionali) **costruito una volta**: zero passaggi a schermo intero. OutlinePass richiede più render target e un rendering aggiuntivo degli oggetti selezionati: va usato solo per evidenziare una selezione, non come stile della scena.
- [dedotto] Su un terreno da rilievo (migliaia di triangoli quasi complanari) `thresholdAngle` a 1° produce una ragnatela; per i soli cigli di gradone servono soglie alte (indicativamente 30–60°) da tarare sui dati veri. Per un piano di sparo il contorno del gradone è più leggibile come **polilinea esplicita** (ciglio/piede) che come spigolo ricavato.
- [dedotto] Il rilevamento di bordi in post-process su normali+profondità è l'equivalente «CAD» dell'EDL: un solo passaggio, ma richiede un render delle normali (un secondo passaggio di geometria) → costo simile a un AO leggero.

### Gaps
- Nessun benchmark trovato di OutlinePass o linee condizionali su mobile.
- Il codice del pacchetto `three-conditional-lines` non è stato aperto.

## 4. Curve di livello e hillshade in shader

### Takeaway
La tecnica standard è `fract(altezza / intervallo)` con lo spessore controllato da `fwidth`, che rende le curve **di larghezza costante in pixel** e antialiasate a qualunque zoom; `fwidth(p) = abs(dFdx(p)) + abs(dFdy(p))` costa una sottrazione perché il frammento è valutato a blocchi 2×2.

### Cited Findings
- **fwidth** [letto]: «uses screen-space partial derivatives to automatically compute the correct line width and falloff»; «The `fwidth()` function used above is equivalent to `abs(dFdx(p)) + abs(dFdy(p))`»; «Fragment shader evaluation is always done in 2x2 blocks of pixels», quindi la derivata è «a single subtraction». — [Evan Wallace, Anti-Aliased Grid Shader](https://www.madebyevan.com/shaders/grid/)
- **Schema del contour** [seconda mano, sintesi di più fonti]: `f = abs(fract(h / I) - 0.5)`, `df = fwidth(h) / I`, linea = `clamp((f - df*mi) / (df*(ma-mi)), 0, 1)` con `mi`/`ma` dal numero di pixel voluto; con `fwidth` sull'altezza grezza le linee restano nitide a ogni zoom, e sui pendii ripidi diventano più sottili in metri (atteso). — [Stack Overflow via kiwix](https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/47165661/artifacts-when-computing-contours-of-a-zoomed-in-texture), [gamedev.net](https://gamedev.net/forums/topic/529926/), [three.js forum contour lines](https://discourse.threejs.org/t/how-to-add-contour-lines-to-terrain/58484)
- **Contorni adattivi** [seconda mano]: esiste un notebook di Ricky Reusser sul contouring adattivo in fragment shader (intervallo che cambia con lo zoom). — [rreusser, adaptive contouring](https://rreusser.github.io/notebooks/adaptive-contouring-in-fragment-shaders)
- **Isolinee a larghezza costante in TSL** (per WebGPURenderer) [seconda mano]: thread del forum three.js. — [Isolines of constant width (TSL)](https://discourse.threejs.org/t/isolines-of-constant-width-tsl/88867)
- **Hillshade**: formula in §1 [letto].

### Inferences
- [dedotto] In three.js si fa con `onBeforeCompile` su `MeshLambertMaterial`/`MeshStandardMaterial` (passando la quota mondo in un varying) o con un `ShaderMaterial`; in WebGL2 `fwidth` è nativo, in WebGL1 serve `OES_standard_derivatives` (la pagina di Wallace non lo dice).
- [dedotto] Convenzione cartografica: curve ordinarie sottili (~1 px) e **direttrici** ogni 5 più spesse (~2 px) — si ottiene con due chiamate della stessa funzione su intervalli `I` e `5I`. Costo: poche istruzioni per frammento, trascurabile anche su mobile; è di gran lunga la cosa più «da rilievo» che si possa aggiungere a un terreno.
- [dedotto] La hillshade in shader è `max(0, dot(N, L))` con L da (az 315°, alt 45°) convertito in coordinate scena (attenzione al nord: in three.js di solito −Z); con `flatShading` o normali per vertice cambia la grana.

### Gaps
- Il codice GLSL del sito di Wallace non è stato restituito dal fetch; il notebook di Reusser non è stato aperto.

## 5. Linee sottili a larghezza costante: Line2 / LineMaterial / LineSegments2 contro TubeGeometry

### Takeaway
`LineMaterial` misura `linewidth` in **pixel CSS** quando `worldUnits` è false (predefinito), quindi una linea resta dello stesso spessore a ogni distanza; `resolution` va tenuta uguale al viewport (lo fa `LineSegments2.onBeforeRender`); `alphaToCoverage` migliora l'antialias dei bordi con MSAA. `THREE.Line` nativo resta a 1 px su quasi tutte le piattaforme.

### Cited Findings
- **LineMaterial** [letto]: import `three/addons/lines/LineMaterial.js`; solo `WebGLRenderer` (per `WebGPURenderer` si usa `Line2NodeMaterial`); `linewidth` predefinito 1, «in CSS pixel units when `worldUnits` is `false` (default), or in world units when `worldUnits` is `true`»; `resolution` «must be kept updated … The `LineSegments2.onBeforeRender` callback performs the update for visible objects»; `alphaToCoverage` «can improve the anti-aliasing of line edges when using MSAA»; `dashed` false, `dashSize` 1, `gapSize` 0, `dashScale` 1. — [LineMaterial docs](https://threejs.org/docs/pages/LineMaterial.html)

### Inferences
- [dedotto] Su un telefono con `devicePixelRatio` 3, «1 px CSS» sono 3 px fisici: `linewidth: 1` con `worldUnits: false` dà già una linea nitida e visibile; `linewidth: 1.5–2` per le linee importanti. Il punto delicato è `resolution`: se si limita `setPixelRatio` (pratica comune per il costo), la resolution va aggiornata coerentemente o lo spessore sbaglia.
- [dedotto] `TubeGeometry` scala con la distanza (spessore in metri), costa molti triangoli e si assottiglia fino a sparire o a sfarfallare da lontano: adatta a oggetti fisici (un detonatore, una miccia), non a linee di disegno (ciglio, contorni, quote).
- [dedotto] Per le curve di livello conviene lo shader del §4 (nessuna geometria); `LineSegments2` per polilinee esplicite (cigli, assi dei fori, quote).

### Gaps
- Nessuna misura del costo di `LineSegments2` con migliaia di segmenti su mobile.

## 6. Tone mapping e gestione del colore

### Takeaway
ACES Filmic **cambia i colori, non solo l'intensità** (arancio verso il giallo, contrasto alzato, immagine più scura): per dati a colori (mappe di quota, di pendenza, di velocità) sposta i valori percepiti. Khronos PBR Neutral (`THREE.NeutralToneMapping`) è progettato per riprodurre fedelmente i colori; AgX è più neutro e a basso contrasto. Se la luce non satura mai, `NoToneMapping` è legittimo.

### Cited Findings
- **ACES** [seconda mano, post del forum three.js aperto]: «ACES changes your colors, not just the intensities»; arancio verso giallo, alte intensità dominate da gialli/ciani/rosa; «boosts contrast and tends to darken your image»; resta un «safe default» con un look riconoscibile. — [Tone Mapping Overview](https://discourse.threejs.org/t/tone-mapping-overview/75204)
- **AgX** [seconda mano]: «more neutral and preserve colors better», basso contrasto di proposito («not dramatic like ACES»); un thread Blender sostiene che sposta comunque le tinte fuori dalle alte luci. — [Tone Mapping Overview](https://discourse.threejs.org/t/tone-mapping-overview/75204), [blenderartists AgX changes hue](https://blenderartists.org/t/agx-changes-hue/1527123)
- **Khronos PBR Neutral / NeutralToneMapping** [seconda mano]: «will faithfully reproduce colors», consigliato per visualizzatori di prodotto e 3D dentro pagine 2D dove la palette deve essere esatta; supporta solo uscita sRGB; un commentatore lo trova «a bit over saturated». — [Tone Mapping Overview](https://discourse.threejs.org/t/tone-mapping-overview/75204)
- **NoToneMapping** [seconda mano]: il colore «blows out and clips without mapping»; accettabile se la luce non va mai oltre 1. — [Tone Mapping Overview](https://discourse.threejs.org/t/tone-mapping-overview/75204)
- **Limite** [seconda mano]: tutti i tone mapping di three.js supportano solo schermi LDR (PR di AgX). — [three.js PR #27413](https://github.com/mrdoob/three.js/pull/27413)
- **ACES e testure a basso contrasto** [seconda mano]: thread dedicato. — [ACESFilmicToneMapping leading to low-contrast textures](https://discourse.threejs.org/t/acesfilmictonemapping-leading-to-low-contrast-textures/15484)

### Inferences
- [dedotto] Per una scena da ingegneria: `renderer.toneMapping = THREE.NoToneMapping` con luci tarate perché il diffuso massimo non superi 1 (key + ambient ≤ 1), oppure `NeutralToneMapping` se c'è il rischio di saturare. ACES va evitato dove un colore è un **dato** (una scala di quote o di proiezione), perché il colore stampato a schermo non corrisponderebbe più alla legenda.
- [dedotto] `renderer.outputColorSpace = THREE.SRGBColorSpace` (predefinito dalle versioni r152 circa) con colori dei materiali dichiarati in sRGB e convertiti nello spazio lineare di lavoro; le texture di colore con `colorSpace = SRGBColorSpace`, quelle di dato (normali, quote codificate) lasciate lineari. **Non verificato qui**: il manuale three.js sul color management ha dato 404 su tre indirizzi.
- [dedotto] Le legende colore vanno generate nello stesso spazio in cui lo shader produce il colore finale, altrimenti la barra della legenda e il terreno non coincidono anche senza tone mapping.

### Gaps
- Versione di three.js in cui sono comparsi AgX (r160 circa) e NeutralToneMapping (r162 circa): solo memoria, non verificato.
- Manuale three.js «Color management» non letto (404).

## 7. Ombre: dure, morbide, o niente

### Takeaway
Nelle fonti lette, i visualizzatori tecnici dosano la luce per **togliere** il buio, non per crearlo: ParaView mette una headlight «to reduce contrast and ensure visibility» e luci di riempimento «to reduce harsh shadows»; l'EDL dà la profondità senza ombre proiettate. Nessuna fonte letta descrive ombre proiettate come scelta dei visualizzatori scientifici.

### Cited Findings
- Headlight «Aligned with the camera to reduce contrast and ensure visibility»; Fill «to reduce harsh shadows». — [ParaView Light Inspector](https://docs.paraview.org/en/latest/ReferenceManual/lightInspector.html) [letto]
- EDL «does not require normal data» e scurisce in base alle differenze di profondità: è profondità percepita senza ombra proiettata. — [ArcGIS Pro API](https://pro.arcgis.com/en/pro-app/3.6/sdk/api-reference/topic18610.html) [seconda mano]

### Inferences
- [dedotto] Un'ombra proiettata **nasconde dato** (la parte in ombra del fronte non si legge) e su mobile costa uno shadow map (un render in più dalla luce + filtro PCF/VSM). La scelta coerente con gli strumenti tecnici è: nessuna ombra proiettata sul terreno, la forma letta da hillshade/Lambert + eventuale EDL/AO leggera; se serve un'ombra (per esempio sotto i frammenti in volo, per capire la quota da terra), meglio un'ombra **finta** a disco sotto l'oggetto, dura e poco opaca, che costa un quad.
- [dedotto] Le ombre morbide (PCFSoft, VSM) sono il segnale più forte di «look da gioco/render»; quelle dure da una luce a 315°/45° sono invece la convenzione delle tavole di rilievo ombreggiate.

### Gaps
- Nessuna fonte primaria letta su come Cesium, Potree o software minerari (Deswik, Vulcan, Surpac) gestiscono le ombre proiettate: va cercata.
- Costo misurato di uno shadow map su GPU mobili: non trovato.
