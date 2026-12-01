# Riferimenti di misura in una scena 3D: che cosa la fa sembrare uno strumento d'ingegneria, e come si costruisce in three.js

Note di ricerca (01/12/2026). Solo la metà sul mondo: nessun codice di Genesi è stato aperto o giudicato.
Marcatura: **[letto]** = pagina primaria aperta con WebFetch; **[seconda mano]** = riportato da un risultato di ricerca o da un forum/terzo, non dal testo primario; **[dedotto]** = ragionamento mio o conoscenza non verificata in questa sessione.
Nessuno scatto salvato: nessuna pagina aperta conteneva immagini utili leggibili con gli strumenti disponibili.

## 1. Quali elementi di riferimento mostrano gli strumenti professionali, dove e come

### Takeaway
Il nucleo comune è piccolo e stabile: **un indicatore d'orientamento in un angolo** (assi colorati, bussola o ViewCube), **una scala o una griglia quotata legata ai dati**, **viste standard da tasti/menu con commutazione prospettica/ortografica**, e **un piano di sezione** con la sua posizione scritta a schermo. Gli strumenti minerari/geologici (Leapfrog) raggruppano tutto nell'angolo in basso a destra e scrivono in chiaro angolo di vista e posizione della sezione.

### Cited Findings
**ParaView**
- [letto] ParaView ha due griglie quotate: la **Axes Grid di vista** (sezione View, «renders a 3D grid with labels around the rendered scene») e la **Data Axes Grid** (sezione Display), la cui origine e i cui limiti vengono dalla sorgente attiva invece che dall'intera scena — [ParaView Reference Manual, Axes Grid (6.1.0)](https://docs.paraview.org/en/v6.1.0/_sources/ReferenceManual/axesGrid.rst.txt)
- [letto] Proprietà: titoli X/Y/Z, font di titoli ed etichette separati per asse, **Grid Color**, **Show Grid** (griglia allineata a tacche ed etichette sui piani degli assi), **Faces To Render**, **Cull Frontfaces** (attivo di default: nasconde una faccia quando viene più vicina alla camera dei dati), **Axes To Label** (es. solo Min-X, Min-Y), **X Axis Use Custom Labels** (tabella di valori; in pvpython `XAxisLabels`), colori per asse (`XTitleColor`), **DataPosition** per mostrare i limiti originali di dati traslati — stessa fonte.
- [letto] Default: la griglia è spenta; le facce quotate sono **le più lontane** e cambiano mentre si ruota; ParaView **sceglie da sé dove mettere etichette e tacche e le aggiorna con lo zoom**; la pagina non dà un numero fisso di tacche — stessa fonte.
- [seconda mano] Problemi noti: le etichette possono intersecare le tacche e i «custom bounds» non risolvono; la «Data Transform» cambia le etichette ma non sposta gli assi — [forum ParaView, padding etichette](https://discourse.paraview.org/t/how-does-one-add-padding-to-the-data-axes-labels-or-maybe-even-some-offset/17026); [Kitware, Axes Grid Annotation](https://www.kitware.com/new-in-paraview-axes-grid-annotation/)
- [letto] Annotazioni di testo: font Arial/Courier/Times o .ttf, dimensione, colore, opacità, grassetto, corsivo, **ombra**; posizione in uno dei quattro angoli o al centro in alto/basso (`Use Window Location`), oppure coordinate frazionarie [0,1] — [ParaView, Annotations](https://docs.paraview.org/en/latest/ReferenceManual/annotations.html)
- [letto] **Etichetta del tempo**: sorgente/filtro *Annotate Time* con `Format` predefinito **`"Time: {time:f}"`** (sintassi `fmt`, `:f` = sei decimali), più `Shift` e `Scale` (tempo mostrato = tempo × Scale + Shift). Il *Python Annotation* espone `time_value`, `time_index`, `time_steps`, `time_range` e i segnaposto `{timevalue}`, `{timeindex}` — stessa fonte.
- [dedotto] Orientation Axes di ParaView (terna in basso a sinistra, X rosso/Y giallo/Z verde nella versione classica): non verificato in questa sessione, la pagina aperta non ne parla.

**Leapfrog Geo (Seequent)**
- [letto] «The current viewing angle and scale are displayed in the lower right-hand corner of the scene window»; si configurano nella scheda Overlays delle impostazioni — [Leapfrog Geo 2025.2, The 3D Scene](https://help.seequent.com/Geo/2025.2/en-GB/Content/basics/scene.htm)
- [seconda mano] Le versioni precedenti nominano esplicitamente **scale bar, compass ball e viewing angle text** come «navigation aids» nell'angolo in basso a destra; l'opzione **«Show whole box»** disegna le linee degli assi come una scatola che racchiude i dati — [Leapfrog Geo 2023.1, The 3D Scene](https://help.seequent.com/Geo/2023.1/en-GB/Content/basics/scene.htm) (riassunto del motore di ricerca)
- [letto] Viste standard da tastiera: **U, D, E, W, N, S** = guarda Su, Giù, Est, Ovest, Nord, Sud; Home = mostra tutti gli oggetti visibili; **P** = prospettica, **O** = ortografica; menu «Look» sopra la scena — [Leapfrog 2025.2](https://help.seequent.com/Geo/2025.2/en-GB/Content/basics/scene.htm)
- [letto] Slicer: Ctrl+/ lo aggiunge o toglie; «moving plane» con l'asse principale **in verde**, allineabile agli assi o alla camera; M guarda il piano, Shift+M il retro, Ctrl+M giù lungo la pendenza — stessa fonte.
- [seconda mano] Lo slicer è «una forma di sezione dinamica»; si può tracciare una linea di taglio trascinando; la **posizione dello slicer è scritta in basso a sinistra** (opzione «Slicer position text») — [Leapfrog 2023.1](https://help.seequent.com/Geo/2023.1/en-GB/Content/basics/scene.htm)

**Autodesk (ViewCube, condiviso fra prodotti)**
- [seconda mano] Icona Home sopra il ViewCube, «Set current view as Home»; il menu del ViewCube commuta fra **perspective, orthographic e «perspective with orthographic faces»**; clic su spigolo o vertice = vista assonometrica predefinita; bussola attorno al cubo **nascosta per default** («Show the Compass»); in alcune versioni «Go to orthographic view on ViewCube faces» è attivo per default — [Autodesk Showcase, ViewCube](https://download.autodesk.com/global/docs/showcase2012/en_us/files/Help_ViewCube.htm); [Revit 2023, ViewCube](https://help.autodesk.com/cloudhelp/2023/ENU/Revit-DocumentPresent/files/GUID-70CCCB83-EE47-4108-A6B1-E583377A4F59.htm). Nessuna pagina specifica di Navisworks/Civil 3D trovata.

**Cesium**
- [seconda mano] **CesiumJS non ha di serie né bussola né scala**: le fornisce il plugin comunitario `cesium-navigation` (derivato da TerriaJS), con `enableDistanceLegend` (default true, classe CSS `distance-legend`) e bussola che riporta a nord — [npm @bwyss/cesium-navigation](https://npmjs.com/package/%40bwyss%2Fcesium-navigation); [npm cesium-navigation-es6](https://npmjs.com/package/cesium-navigation-es6)
- [seconda mano] La scala di TerriaJS misura la distanza geodetica fra due pixel e **sceglie un valore tondo** che stia nella barra — [Cesium community, 2d scale legend](https://community.cesium.com/t/2d-scale-implementation-for-legend/1918)

**Potree**
- [letto] Il README elenca esempi «Measurements», «Elevation Profile», «Clipping Volume», «Annotations» — [GitHub potree](https://github.com/potree/potree)
- [letto] La barra laterale ha opzioni di clipping `NONE / HIGHLIGHT / SHOW_INSIDE / SHOW_OUTSIDE` e `INSIDE_ANY / INSIDE_ALL`, e mostra/nascondi misure; i bottoni degli strumenti sono generati a runtime — [potree sidebar.html](https://raw.githubusercontent.com/potree/potree/develop/src/viewer/sidebar.html)
- [dedotto] Gli strumenti di misura di Potree (punto, distanza, angolo, altezza, cerchio, azimut, area, volume, profilo) e la bussola/proiezione ortografica: noti da memoria, **non verificati** qui.

**Esri ArcGIS Pro**
- Pagina del navigatore a schermo non raggiungibile (404 dopo il redirect a doc.esri.com): vedi Gaps.

### Inferences
- [dedotto] Il canone professionale è: orientamento in un angolo (piccolo, non invadente), scala/angolo di vista scritti in chiaro, griglia quotata sulle **facce lontane** della scatola dei dati (così non copre il soggetto), viste standard con scorciatoie e passaggio a ortografica sulle viste di faccia.
- [dedotto] Per una cava, l'equivalente di «N/S/E/W/Su» di Leapfrog è più parlante di X/Y/Z: le viste standard andrebbero nominate col vocabolario del sito (pianta, fronte, fianco).

### Gaps
- Maptek Vulcan/PointStudio e Deswik CAD: nessuna fonte cercata per limite di chiamate; nulla da riportare.
- ArcGIS Pro: pagina del navigatore 404; non ho la descrizione primaria di navigator e scala nelle scene 3D.
- Colori, corpi di carattere e densità di tacche dei prodotti commerciali: le pagine non li dichiarano (ParaView dice solo che sono scelti automaticamente).

## 2. Etichette nitide in three.js: CSS2DRenderer, sprite, troika-three-text; decluttering e costo su telefono

### Takeaway
Per poche decine di etichette (tacche, scale, didascalie) il DOM (CSS2DRenderer) è il più nitido e semplice; oltre ~50 elementi DOM i forum riportano cali forti; troika-three-text (SDF, generazione in worker) è la scelta dentro la scena con test di profondità. Nessun benchmark mobile trovato.

### Cited Findings
- [letto] troika-three-text: testo SDF con antialiasing via derivate; **analizza direttamente il file del font** e genera l'atlante dei glifi man mano; parsing, SDF e layout **in un web worker** (`useWorker:false` lo porta sul thread principale); font .ttf/.otf/.woff (**non .woff2**), default Roboto da CDN Google; `preloadFont()`; `sdfGlyphSize` default **64**, potenza di due (più alto = angoli più netti, più memoria); `outlineWidth/outlineColor/outlineOpacity/outlineBlur` per l'alone, `outlineOffsetX/Y` per l'ombra, `strokeWidth`; `gpuAccelerateSDF` default true («still somewhat experimental»); `sync()` dopo ogni cambio di layout, eventi `synccomplete` — [troika-three-text docs](https://protectwise.github.io/troika/troika-three-text/)
- [seconda mano] Con elementi HTML (drei `Html`, stessa tecnica DOM del CSS2DRenderer) un utente riporta **<5 fps in Chrome oltre ~50 elementi**, nessun problema in Firefox — [three.js forum](https://discourse.threejs.org/t/many-html-elements-from-three-js-fiber-drei-causes-low-framerate-in-chrome/28540)
- [seconda mano] Troika indicato come opzione «corretta» con test di profondità; ma 50k etichette senza ottimizzazione uccidono le prestazioni: si consiglia **pool di etichette** e punti per quelle lontane — [forum, ~10000 etichette](https://discourse.threejs.org/t/performant-approach-for-displaying-text-labels-10000/21863/2); [forum, lots of 2D labels](https://discourse.threejs.org/t/how-to-create-lots-of-optimized-2d-text-labels/66927)
- [seconda mano] Esiste una discussione su 100+ etichette troika aggiornate ogni secondo e su etichette troika istanziate — [forum 100+ troika](https://discourse.threejs.org/t/100-dynamic-troika-three-text-labels-with-1s-updates/90287); [forum instanced troika](https://discourse.threejs.org/t/instanced-labels-with-troika-three-text/72117)
- [seconda mano] Più CSS2DRenderer non funzionano su viste a scissor della stessa scena (rilevante se si fanno viste multiple) — [forum](https://discourse.threejs.org/t/multiple-css2drenderers-doesnt-work-on-scissored-views-of-a-single-scene/78645)
- [letto] Il ViewHelper ufficiale disegna le lettere degli assi come **sprite da canvas** (`setLabelStyle('24px Arial', '#000000', 14)`) — [three.js ViewHelper](https://threejs.org/docs/pages/ViewHelper.html)

### Inferences
- [dedotto] Etichette di tacca e leader: CSS2DRenderer (testo del browser, nitido a ogni DPR, stile CSS dell'app) finché sono poche decine; decluttering facile in 2D: proiettare, ordinare per priorità, scartare i rettangoli che si sovrappongono (`getBoundingClientRect`), e nascondere quelle dietro al soggetto con un raycast o confronto di profondità.
- [dedotto] Etichette che devono essere occluse dalla roccia o vivere nello spazio 3D (quote su un piano di sezione): troika, con `outlineWidth` scuro per la leggibilità su fondo variabile.
- [dedotto] Sprite da canvas: economici ma sfocati sotto ingrandimento e da ridisegnare a ogni cambio di testo; vanno bene per lettere fisse (X/Y/Z, N).

### Gaps
- Nessun benchmark su telefono per CSS2DRenderer vs troika; va misurato sul dispositivo.
- Non letta la pagina primaria di CSS2DRenderer né di `BatchedText` di troika.

## 3. Camera ortografica, viste standard, transizione prospettica↔ortografica, gizmo

### Takeaway
three.js fornisce `ViewHelper` (addon, 128×128 px, clic = animazione verso l'asse); `three-viewport-gizmo` (MIT) è la versione autonoma e personalizzabile con OrbitControls/camera-controls. La transizione morbida si fa conservando l'altezza del frustum al bersaglio: `h = 2·d·tan(fov/2)`.

### Cited Findings
- [letto] `ViewHelper(camera, domElement)`, import da `three/addons/helpers/ViewHelper.js`; metodi `render(renderer)`, `handleClick(event)` (true se ha colpito l'aiuto), `update(delta)`, `setLabels(x,y,z)` (assi senza etichette di default), `setLabelStyle(font,color,radius)`, `dispose()`; proprietà `location` {top,bottom,left,right}, `center`, `animating`; funziona con WebGLRenderer e WebGPURenderer — [three.js docs ViewHelper](https://threejs.org/docs/pages/ViewHelper.html)
- [letto] Sorgente: area fissa `_dim = 128`; colori `#ff4466` (X), `#88ff44` (Y), `#4488ff` (Z), negativi `#000000` a opacità 0,2; camera interna `OrthographicCamera(-2,2,2,-2,0,4)`; `_turnRate = 2*Math.PI` rad/s; `render()` chiama `clearDepth()`, salva il viewport, `setViewport(x,y,128,128)`, poi lo ripristina (niente scissor né autoClear) — [ViewHelper.js](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/helpers/ViewHelper.js)
- [letto] three-viewport-gizmo: «highly customizable standalone interactive version of the official three.js viewport helper»; `new ViewportGizmo(camera, renderer)`, `gizmo.attachControls(controls)`, `render()` nel ciclo, `update()` al ridimensionamento; compatibile con OrbitControls e @yomotsu/camera-controls; **MIT**; 305 stelle — [GitHub three-viewport-gizmo](https://github.com/Fennec-hub/three-viewport-gizmo)
- [seconda mano] Relazione del frustum: mezza altezza / distanza = `tan(fov/2)` (fov in radianti); altezza visibile = `2·tan(fov/2)·d` — [gist AnweshGangula](https://gist.github.com/AnweshGangula/ebc11e45234cf7b1720597feb78eb6b0); [forum, switch con «zoom» simile](https://discourse.threejs.org/t/how-to-switch-camera-between-perspective-and-orthographic-with-similar-zoom/10444)
- [seconda mano] Transizione «alla Maya/Blender»: mentre la camera arretra si regola il fov con `fov = 2·atan(larghezza/distanza)` per tenere fissa l'inquadratura al bersaglio; portato il fov a ~0,001 si passa alla `OrthographicCamera` copiando posizione/rotazione e impostando i piani del frustum dall'altezza calcolata — [forum, animation switch](https://discourse.threejs.org/t/how-to-animation-switch-camera-from-perspective-to-orthographic-like-3d-program-maya-blender-unity-etc-in-three-js/9470); [forum, viewport size consistente con OrbitControls](https://discourse.threejs.org/t/how-to-maintaining-consistent-viewport-size-when-switching-between-perspective-and-orthographic-cameras-using-orbitcontrols/66176)
- [letto] Leapfrog: P/O per prospettica/ortografica, U/D/N/S/E/W per le viste — [Leapfrog 2025.2](https://help.seequent.com/Geo/2025.2/en-GB/Content/basics/scene.htm); [seconda mano] Autodesk: proiezione «perspective with orthographic faces» — [Showcase ViewCube](https://download.autodesk.com/global/docs/showcase2012/en_us/files/Help_ViewCube.htm)

### Inferences
- [dedotto] Le viste di misura (pianta, sezione) vanno in **ortografica**: solo lì una scala in metri vale ovunque nello schermo. In prospettica una scala vale solo a una profondità e andrebbe dichiarata («scala al bersaglio»).
- [dedotto] Con OrbitControls la camera ortografica zooma con `camera.zoom`, non con la distanza: all'aggancio va ricalcolato `zoom` dall'altezza del frustum per evitare il «salto».
- [dedotto] Costo su telefono del ViewHelper: un secondo passaggio di render di pochi oggetti in un viewport 128 px, trascurabile; attenzione al DPR (128 è in pixel del renderer).

### Gaps
- Le opzioni complete di three-viewport-gizmo (cubo vs sfera, animazioni, eventi) stanno nel sito di documentazione, non aperto.
- Nessun esempio ufficiale three.js per la transizione prospettica↔ortografica.

## 4. Piani di sezione e scatola dei dati in three.js; uso nelle miniere/geologia

### Takeaway
Il taglio si fa con `renderer.clippingPlanes` (globale) o `material.clippingPlanes` (con `renderer.localClippingEnabled = true`); il **tappo pieno** della sezione si ottiene col trucco dello stencil dell'esempio ufficiale `webgl_clipping_stencil`. In geologia la sezione è uno strumento di lettura primario (Leapfrog: slicer, moving plane, posizione scritta a schermo).

### Cited Findings
- [letto] Esempio ufficiale: `renderer.localClippingEnabled = true`; per ogni piano un gruppo di due mesh invisibili (`depthWrite=false`, `depthTest=false`, `colorWrite=false`, `stencilWrite=true`, `stencilFunc=AlwaysStencilFunc`) — **facce posteriori** con `IncrementWrapStencilOp` e **anteriori** con `DecrementWrapStencilOp` su fail/zfail/zpass, entrambe con `clippingPlanes=[plane]` e `renderOrder = i+1`; poi il **piano tappo** `MeshStandardMaterial` con `clippingPlanes` = gli altri piani, `stencilRef:0`, `stencilFunc: NotEqualStencilFunc`, op `ReplaceStencilOp`, `renderOrder = i+1.1`, e `onAfterRender = r => r.clearStencil()` — [three.js webgl_clipping_stencil.html](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_clipping_stencil.html)
- [letto] Leapfrog: slicer (Ctrl+/), piano mobile con asse principale verde, viste «guarda il piano/il retro/giù lungo la pendenza» — [Leapfrog 2025.2](https://help.seequent.com/Geo/2025.2/en-GB/Content/basics/scene.htm); [seconda mano] posizione dello slicer scritta in basso a sinistra, «Show whole box» per la scatola — [Leapfrog 2023.1](https://help.seequent.com/Geo/2023.1/en-GB/Content/basics/scene.htm)
- [letto] Potree: clipping con modalità evidenzia / mostra dentro / mostra fuori — [potree sidebar.html](https://raw.githubusercontent.com/potree/potree/develop/src/viewer/sidebar.html)
- [letto] ParaView: la griglia quotata è legata ai **limiti dei dati** (Data Axes Grid) e mostra le facce lontane — [ParaView Axes Grid](https://docs.paraview.org/en/v6.1.0/_sources/ReferenceManual/axesGrid.rst.txt)

### Inferences
- [dedotto] Il tappo a stencil richiede geometria **chiusa (watertight)**: su una mesh aperta (un fronte di cava come superficie, una nuvola di punti) il conto entrata/uscita non torna e il tappo esce sbagliato. Per particelle/frammenti la «sezione» è più semplicemente un clip + un piano semitrasparente che marca il taglio.
- [dedotto] Costo: ogni piano con tappo aggiunge due passaggi della geometria tagliata + il piano; su telefono uno o due piani al massimo. Il contesto WebGL va creato con `stencil: true` (default in three.js, da verificare se modificato).
- [dedotto] Scatola dei dati: `Box3().setFromObject()` + `Box3Helper` (o `LineSegments` di `EdgesGeometry` di un box) danno la «whole box» alla Leapfrog; le quote sulle facce lontane si scelgono confrontando la normale di ogni faccia con la direzione di vista (stesso principio del Cull Frontfaces di ParaView).

### Gaps
- Non aperte le pagine dedicate di Leapfrog «Slicing Through Data in the Scene» (spessore, blocco alla camera).
- Nessuna fonte su come Vulcan/Deswik presentano le sezioni.

## 5. Scala dinamica, passo adattivo della griglia (1-2-5), griglia quotata, sfumatura con la profondità

### Takeaway
Il principio dei professionisti è «valore tondo che sta nello spazio disponibile» (TerriaJS/Cesium) e «tacche che si aggiornano con lo zoom» (ParaView). La regola dei «nice numbers» 1-2-5 e la sfumatura della griglia non sono state verificate su fonte primaria in questa sessione.

### Cited Findings
- [seconda mano] La scala di TerriaJS/cesium-navigation calcola la distanza reale fra due punti dello schermo e sceglie una distanza tonda che stia nella barra — [Cesium community](https://community.cesium.com/t/2d-scale-implementation-for-legend/1918)
- [letto] ParaView aggiorna etichette e tacche mentre si zooma, scegliendone la posizione da sé — [ParaView Axes Grid](https://docs.paraview.org/en/v6.1.0/_sources/ReferenceManual/axesGrid.rst.txt)

### Inferences
- [dedotto] Algoritmo «nice number» (Heckbert, *Graphics Gems*, 1990 — citato a memoria, non riletto): passo grezzo = intervallo/numero di tacche desiderato; esponente = `floor(log10(passo))`; frazione = passo/10^esp; si arrotonda la frazione a 1, 2 o 5 (o 10) e si rimoltiplica.
- [dedotto] Scala in ortografica: metri per pixel = `(top-bottom)/zoom / altezzaCanvasPx`; si sceglie il valore 1-2-5 la cui lunghezza in pixel cade fra ~60 e ~150 px e si disegna la barra di quella lunghezza esatta.
- [dedotto] Griglia adattiva: due livelli (passo N e 10·N) con opacità incrociata in funzione del passo in pixel, così le linee non spariscono a scatti; sfumatura con la distanza dalla camera nel fragment shader (alfa che scende verso il bordo) per non creare moiré all'orizzonte. `GridHelper` di three.js è statico (non adattivo).
- [dedotto] Le quote sulla griglia (CSS2D) vanno ricalcolate solo quando cambia il passo o la camera, non a ogni frame, per contenere il costo.

### Gaps
- Nessuna fonte primaria letta per l'algoritmo 1-2-5, per una griglia infinita/adattiva in three.js, o per la sfumatura in profondità.

## 6. Annotazioni di tempo e scala nei visualizzatori di simulazione (ParaView, Rocky, EDEM)

### Takeaway
L'unica convenzione verificata è quella di ParaView: «Time: » seguito dal valore con sei decimali di default, formattabile, con scala e scostamento; posizione in un angolo dello schermo.

### Cited Findings
- [letto] ParaView Annotate Time: `Format` default `"Time: {time:f}"` (sei decimali), `Shift`, `Scale`; il Python Annotation dà anche indice e numero di passi (`time_index`, `time_steps`) per un contatore di fotogrammi; posizione in un angolo o centrata in alto/basso — [ParaView Annotations](https://docs.paraview.org/en/latest/ReferenceManual/annotations.html)

### Inferences
- [dedotto] Forma consigliata per uno strumento: `t = 0,350 s` con decimali fissi (cifre tabellari, così non «balla»), più `fotogramma 42 / 120` se serve, in un angolo fisso; il formato predefinito di ParaView a sei decimali è un default tecnico, non una scelta di leggibilità.

### Gaps
- Rocky DEM ed EDEM: nessuna fonte cercata per limite di chiamate; le loro convenzioni d'etichetta del tempo restano sconosciute.
