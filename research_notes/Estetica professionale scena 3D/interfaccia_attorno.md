# Interfaccia attorno a una scena 3D tecnica/GIS: che cosa la rende sobria e professionale invece che «da videogioco»

Solo la metà sul mondo. Nessun codice di Genesi è stato aperto o giudicato.
Marcatura: **[letto]** = pagina o file primario aperto con WebFetch in questa sessione (01/12/2026); **[seconda mano]** = da risultati/riassunti di WebSearch, testo primario non aperto; **[dedotto]** = mia inferenza.
Nessuno screenshot è stato salvato: tutte le misure qui vengono da token e file CSS letti, non da immagini.

---

## 1. Come i programmi professionali dispongono scena, pannelli, toolbar, legende e tempo

### Takeaway
Lo schema ricorrente è: **la scena occupa il centro e resta quasi pulita**; gli oggetti e le loro proprietà stanno in **pannelli agganciati ai bordi** (lato o sotto), gli strumenti in **toolbar compatte sopra o a lato**, il tempo in una **barra dedicata fuori o al bordo della scena**, e sulla scena compaiono solo poche letture piccole negli angoli (angolo di vista, scala, legenda).

### Cited Findings
- **Bentley iTwin (AppUI)** [seconda mano]: lo schermo è diviso in un'area di contenuto (di solito il viewport) circondata da pannelli che contengono widget, toolbar e barra di stato; le proprietà degli elementi e le gerarchie stanno nei widget; fino a **quattro pannelli** sui lati della pagina; i widget si possono agganciare o rendere flottanti — [itwinjs.org AppUI](https://www.itwinjs.org/learning/ui/appui/); [Configure Frontstage](https://www.itwinjs.org/ui/appui/configure-frontstage)
- **iTwin** [seconda mano]: widget degli strumenti in **alto a sinistra**, widget di navigazione della vista (zoom, pan, rotazione) separato; le impostazioni dello strumento in una barra **in alto**; barra di stato **in basso** — [itwinjs.org v3 AppUI](https://itwinjs.org/v3/learning/ui/appui); [Glossario UI iTwin.js](https://itwinjs.org/ui/uiglossary)
- **Seequent Leapfrog Geo** [seconda mano]: l'aspetto degli oggetti in scena si controlla con la **shape list** (opacità e pulsanti proprietà per oggetto) e il **pannello proprietà** (controlli fini per l'oggetto selezionato, diversi per tipo, es. sondaggi); i due pannelli possono stare **sotto la scena o a destra** (clic destro sulla shape list); la **legenda** si accende dal pulsante legenda nella shape list e si chiude col pulsante o con la «X rossa» nella finestra di scena; l'ordine delle voci si cambia dalla finestra Legend — [Leapfrog Geo 2025.3 – Visualising Data](https://help.seequent.com/Geo/2025.3/en-GB/Content/basics/visualise-data.htm)
- **Leapfrog Geo** [letto]: «The current viewing angle and scale are displayed in the lower right-hand corner of the scene window», configurabile dalla scheda **Overlays** delle impostazioni; il pannello Scene Details si può **agganciare in basso a sinistra** della scena o lasciarlo flottante, e trascinandolo diventa trasparente prima di agganciarsi; il menu **Look** sta *sopra* la scena, con viste standard da tastiera (U, D, E, W, N, S); la posizione del cursore è mostrata **in fondo alla finestra dell'applicazione**, non sulla scena; righello: misure «in the scene and in the shape properties panel» — [Leapfrog Geo 2022.1 – The 3D Scene](https://help.seequent.com/Geo/2022.1/en-GB/Content/basics/scene.htm)
- **Leapfrog Geo** [letto]: le viste divise (Plan View / Zoomed Out) hanno ciascuna una propria toolbar e impostazioni per «the screen grid, axis lines and scale bar» — stessa pagina.
- **ParaView** [letto]: il tempo si controlla dal **Time Manager** (menu View), la cui testata ha una casella `Time` con il tempo corrente e una seconda casella con l'**indice del timestep**, entrambe modificabili; un marcatore verticale spesso nella timeline indica il tempo corrente ed è trascinabile; toolbar separate «VCR Controls» e «Current Time Controls» — [ParaView User's Guide – Animation](https://docs.paraview.org/en/latest/UsersGuide/animation.html)
- **Ansys Rocky DEM** [letto]: una **Time toolbar** sceglie l'uscita analizzata (lista Time, slider, pulsanti di navigazione, riproduzione in loop di tutte le uscite); l'esempio in didascalia è «the output time at 0.06s (3rd Output file)», cioè **tempo in secondi + indice del file d'uscita**; un **Time Filter** limita il tratto (Initial time / Final time); prima del calcolo lo slider è **evidenziato in giallo** perché pilota solo l'anteprima del moto — [Rocky 2026 R1 – Time Toolbar](https://ansyshelp.ansys.com/public/views/secured/corp/v261/en/dem_ug/change-the-current-output-by-using-the-time-toolbar.html)
- **Rocky** [seconda mano]: le animazioni si fanno con **key frame** di vista 3D a uscite scelte, con interpolazione; c'è un Play di anteprima nel pannello Animation — [Rocky – Create and Save an Animation](https://ansyshelp.ansys.com/public/views/secured/corp/v261/en/dem_ug/create-and-save-an-animation.html)
- **Esri Calcite – Shell Panel** [letto]: il pannello laterale standard ha modalità `dock` (predefinita: «displays at full height adjacent to center content»), `overlay` (a piena altezza sopra il contenuto), `float-content` e `float-all`; `resizable` è falso per default; si consiglia un solo Panel con Blocks dentro e un **Action Bar** (colonna di icone) nello slot dedicato — [Calcite Shell Panel](https://developers.arcgis.com/calcite-design-system/components/shell-panel/)
- **Autodesk APS Viewer** [seconda mano]: due temi UI documentati, `dark-theme` (predefinito) e `light-theme`, cambiabili a runtime con `setTheme()` — [Changelog v4](https://aps.autodesk.com/en/docs/viewer/v5/change_history/changelog_v4); [Viewer3D v7](https://aps.autodesk.com/en/docs/viewer/v7/reference/Viewing/Viewer3D)

### Inferences
- [dedotto] Il tratto comune è una **gerarchia spaziale fissa**: oggetti/proprietà ai lati, strumenti in alto, stato e coordinate in basso, tempo in una barra propria. La scena non ospita pannelli di lavoro: ospita **letture** (angolo, scala, legenda) agli angoli.
- [dedotto] Nei post-processori di simulazione (ParaView, Rocky) il tempo è sempre mostrato **con due coordinate**: il valore fisico (s) e l'indice discreto (timestep / file d'uscita). È un segnale di «strumento di misura», contro il «livello/round» di un gioco.
- [dedotto] Anche dove compare un colore acceso (giallo in Rocky) ha un **significato di stato** (anteprima non calcolata), non decorativo.

### Gaps
- Layout esatto di ArcGIS Pro (riquadro Contents / Catalog / Symbology) e di Potree non letto alla fonte primaria in questa sessione.
- EDEM: nessuna fonte aperta.
- Posizione e stile della legenda colori in Rocky: non trovato.
- Larghezze in pixel dei pannelli Calcite (`--calcite-shell-panel-width` per s/m/l): la pagina non le dichiara.

---

## 2. I design system dietro: token esatti (tipografia, spaziatura, grigi scuri, raggi, ombre)

### Takeaway
I tre sistemi professionali convergono su: **testo base 14 px**, scala piccola **12/10 px** per etichette, **raggio 4 px** (Calcite anche 0 di default), sfondi scuri **grigi neutri o leggermente bluastri tra #212121 e #404040**, accento **un solo blu** medio, ombre **morbide e nere a bassa opacità**, durata animazioni **0,2 s**.

### Cited Findings
**Esri Calcite**
- Carattere principale **Avenir Next**, ripiego sui sans-serif di sistema [letto] — [Calcite Typography](https://developers.arcgis.com/calcite-design-system/foundations/typography/)
- Dimensioni [letto]: `--calcite-font-size-xs: 10px`, `-sm: 12px`, `--calcite-font-size: 14px`, `-md: 16px`, `-lg: 18px`, `-xl: 20px`, `-xxl: 24px`; pesi 300/400/500/600 (semibold e bold entrambi **600**); interlinea relativa `tight 1.25`, `snug 1.375`, `normal 1.5`; interlinee fisse 12/16/20/24 px — [calcite-design-tokens global.css](https://cdn.jsdelivr.net/npm/@esri/calcite-design-tokens/dist/css/global.css)
- Spaziatura [letto]: `base 2px`, `2xs 0.25rem`, `xs 0.375rem`, `sm 0.5rem`, `sm-plus 0.625rem`, `md 0.75rem`, `md-plus 0.875rem`, `lg 1rem`, `xl 1.25rem`, `2xl 1.5rem`, `3xl 2rem`, `4xl 2.75rem` — stesso file.
- Raggi [letto]: `none 0`, `xs 2px`, `sm 4px`, `pill 9999px`, e **`--calcite-corner-radius: var(--calcite-corner-radius-none)`** cioè il predefinito è **spigolo vivo** — stesso file.
- Ombre [letto]: `--calcite-shadow-sm: 0 2px 8px 0 rgba(0,0,0,0.1), 0 2px 8px 0 rgba(0,0,0,0.04)`; `--calcite-shadow-md: 0 6px 20px -4px rgba(0,0,0,0.1), 0 4px 12px -2px rgba(0,0,0,0.08)` — stesso file.
- Opacità [letto]: `disabled 0.5`, `light 0.4`, `half 0.5`, `dark 0.85` — stesso file.
- Colori tema **scuro** [letto]: superfici `surface-1 #212121`, `surface-2 #2B2B2B`, `surface-3 #363636`, `surface-4 #404040`; testo `text-1 #FFFFFF`, `text-2 #BFBFBF`, `text-3 #9E9E9E`; bordi `border-1 #545454`, `border-2 #4A4A4A`, `border-3 #404040`, `border-input #757575`; brand `#009AF2` (hover `#40B9FF`, press `#80D1FF`), link `#00A0FF` — [Calcite Colors](https://developers.arcgis.com/calcite-design-system/foundations/colors/)
- Colori tema **chiaro** [letto]: superfici `#F7F7F7 / #FFFFFF / #F2F2F2 / #EBEBEB`; testo `#141414 / #4A4A4A / #6B6B6B`; bordi `#D4D4D4 / #DEDEDE / #EBEBEB`; brand `#007AC2` — stessa pagina.

**Bentley iTwinUI**
- Carattere **Noto Sans**, monospazio **Noto Sans Mono**; pesi light/normal/semibold/bold [letto] — [iTwinUI Variables](https://itwinui.bentley.com/docs/variables)
- Dimensioni [letto]: `--iui-font-size-0: 0.75rem` (12 px), `-1: 0.875rem` (14 px, corpo base), `-2: 1rem`, `-3: 1.125rem`, `-4: 1.5rem`, `-5: 2rem` — [@itwin/itwinui-variables index.css](https://cdn.jsdelivr.net/npm/@itwin/itwinui-variables/index.css)
- Spaziatura [letto]: `3xs 0.125rem`, `2xs 0.25rem`, `xs 0.5rem`, `s 0.75rem`, `m 1rem`, `l 1.5rem`, `xl 2rem`, `2xl 4rem`, `3xl 6rem`; altezze componenti = `s×2` (**24 px**), `s×3` (**36 px**), `s×4` (**48 px**) — stesso file.
- Raggio [letto]: `--iui-border-radius-1: 4px` (più un `round` per le pillole) — stesso file e [Variables](https://itwinui.bentley.com/docs/variables).
- Tema **scuro** [letto]: `--iui-color-background: #333c41`, `--iui-color-background-backdrop: #242b2e`, testo `#dbdbdb`, testo attenuato `#b8b8b8`, bordo `#58666f`, bordo tenue `#49555d`, accento = informativo `hsl(213deg 91% 73%)`; tema chiaro: sfondo `white` — [index.css](https://cdn.jsdelivr.net/npm/@itwin/itwinui-variables/index.css)
- Ombre [letto]: colore `hsl(0 0% 0% / 0.45)`; `shadow-1: 0 1px 5px`, `-2: 0 1px 10px`, `-3: 0 3px 14px`, `-4: 0 6px 30px`, `-5: 0 9px 46px` — stesso file.
- Opacità [letto]: 1 / 0.85 / 0.65 / 0.45 / 0.25 / 0.1; durate [letto]: 0.2 s / 0.4 s / 0.8 s — stesso file.

### Inferences
- [dedotto] Corpo **14 px** è il denominatore comune (Calcite `font-size`, iTwinUI `font-size-1`); 12 px per etichette secondarie, 10 px solo per micro-etichette (Calcite `xs`).
- [dedotto] I grigi scuri «professionali» stanno in una banda stretta: neutri (Calcite #212121→#404040, gradini di ~+10 in luminosità per livello) o leggermente freddi (iTwin #242b2e/#333c41, tinta blu-ardesia). Nessuno usa nero puro né blu saturo come fondo.
- [dedotto] Il testo principale su scuro **non è sempre bianco pieno**: iTwin usa #dbdbdb, Calcite riserva #FFFFFF al livello 1 e scende a #BFBFBF/#9E9E9E per secondario/terziario. La gerarchia si fa col **grigio**, non col colore.
- [dedotto] L'accento è **uno** e di tono medio-chiaro su scuro (Calcite #009AF2, iTwin hsl 213/91/73): serve a selezione/link/azione primaria, non a decorare.
- [dedotto] Ombre: sempre **nere**, offset verticale, opacità 0,04–0,45; mai colorate, mai alone centrato (offset 0 0). Questo è il discrimine più netto rispetto al «glow».

### Gaps
- Autodesk Weave/HIG: nessun token letto in questa sessione (la ricerca non ha trovato la pagina pubblica dei token); non riporto valori.
- Pixel delle `widthScale` dei pannelli Calcite non dichiarati nella pagina letta.

---

## 3. Controlli di tempo/riproduzione nei visualizzatori di simulazione

### Takeaway
I controlli professionali mostrano **tempo fisico + indice di passo**, precisione configurabile, modalità di riproduzione esplicite e velocità in unità chiare; l'unico widget «storico» vistoso (l'Animation di Cesium, con anello e bagliori) è proprio l'esempio di stile da *non* imitare se si cerca sobrietà.

### Cited Findings
- **ParaView** [letto]: casella `Time` + casella indice timestep; impostazione **«Animation Time Precision»** (Settings › General) per il numero di cifre significative dell'orologio; modalità **Sequence** («Times are evenly spaced between Start and End time», frame da `No. Frames`) e **Snap To Timesteps** (frame = tempi del dataset, non modificabili); parametro **Stride** per saltare timestep; «the frames are rendered as fast as possible» — [ParaView – Animation](https://docs.paraview.org/en/latest/UsersGuide/animation.html)
- **Rocky** [letto]: tempo in **secondi** affiancato al **numero del file d'uscita**; loop di tutte le uscite; filtro intervallo; slider giallo = anteprima non calcolata; anteprima limitata a **30.000** passi — [Rocky – Time Toolbar](https://ansyshelp.ansys.com/public/views/secured/corp/v261/en/dem_ug/change-the-current-output-by-using-the-time-toolbar.html)
- **ArcGIS Maps SDK – Time Slider** [seconda mano]: `layout` = `auto` | `compact` | `wide`; in `auto` passa a **compatto sotto gli 858 px** di larghezza (elementi impilati in verticale), altrimenti largo (orizzontale); `playRate` in millisecondi fra un passo e l'altro, predefinito **1000**; c'è `loop` — [arcgis-time-slider](https://developers.arcgis.com/javascript/latest/references/map-components/arcgis-time-slider); [TimeSlider (webdoc)](https://developers.arcgis.com/javascript/latest/references/core/webdoc/widgets/TimeSlider/)
- **Cesium Timeline** [letto]: «a widget for displaying and controlling the current scene time», costruito su un `Clock`, con `zoomTo(start, stop)` su `JulianDate` — [Cesium Timeline](https://cesium.com/learn/cesiumjs/ref-doc/Timeline.html)
- **Cesium Animation (anello a navetta)** [letto] — stile *di partenza*: testo SVG `Sans-Serif 15px` colore `#edffff`; tema normale `#222`, hover `#4488b0`, **puntatore `#2e2` (verde acceso)**, «swoosh» `#8ac`/hover `#aef`; i pulsanti hanno un **«glow»** (`fill #fff`, `display:block` su hover; verde `#2e2` quando attivi) sfocato da un filtro `#animation_blurred`; gradienti aggiunti a runtime (`#animation_buttonNormal`, `#animation_knobOuter`, `#animation_shuttleRingPointerGradient`) — [Cesium Animation.css](https://raw.githubusercontent.com/CesiumGS/cesium/main/packages/widgets/Source/Animation/Animation.css)
- **Cesium pulsanti generici** [letto]: `.cesium-button` sfondo `#303336`, bordo `1px solid #444`, raggio `4px`, testo `#edffff`, padding `5px 12px`; **hover: sfondo `#48b`, bordo `#aef`, `box-shadow: 0 0 8px #fff`** (alone bianco); active: sfondo `#adf` + stesso alone; focus: bordo arancio `#ea4`; pulsanti toolbar **32×32 px**, raggio `14%` — [Cesium shared.css](https://raw.githubusercontent.com/CesiumGS/cesium/main/packages/widgets/Source/shared.css)

### Inferences
- [dedotto] Ciò che rende «strumento» un controllo di tempo: (1) **valore con unità** (s) e precisione dichiarata/configurabile; (2) **indice discreto** accanto (frame, timestep, file); (3) **modalità** esplicite (passo uniforme vs aggancio ai dati); (4) velocità in unità comprensibili (ms per passo, o fattore); (5) loop e intervallo come opzioni, non come effetto.
- [dedotto] Il widget Animation di Cesium è utile come **controesempio documentato**: anello circolare, gradienti, alone bianco/verde all'hover, puntatore verde saturo sono esattamente i segnali da «game UI». È notevole che lo abbia proprio una libreria professionale: l'aspetto predefinito non è garanzia di sobrietà, e molte applicazioni su Cesium lo nascondono o lo sostituiscono (quest'ultima parte non verificata con fonte).
- [dedotto] Un controllo professionale preferisce una **barra lineare** con tacche e casella numerica editabile a un comando rotante/analogico.

### Gaps
- Formato esatto del tempo nel Current Time toolbar di ParaView (numero di decimali predefinito) e il filtro «Annotate Time» non letti.
- Nessuna fonte su come EDEM mostra il tempo.
- Non verificato quante app Cesium professionali disattivino `animation:false, timeline:false`.

---

## 4. Sovrapposizioni sulla scena e segnali «da videogioco» da evitare

### Takeaway
Sulla scena va **il minimo indispensabile** (angolo di vista, scala, legenda, misure in corso), agganciato agli angoli e chiudibile; le fonti di visualizzazione dati indicano di togliere **effetti 3D decorativi, gradienti, ombre, texture, colori «funky»**, mentre NN/g avverte che togliere *tutti* i segnali rende i comandi non riconoscibili: la sobrietà sta nel mezzo.

### Cited Findings
- **Leapfrog** [letto]: sulla scena solo angolo di vista + scala in basso a destra (configurabili da «Overlays»), pannello dettagli agganciato in basso a sinistra che diventa trasparente al trascinamento; coordinate del cursore **fuori** dalla scena, nella barra in fondo — [Leapfrog – The 3D Scene](https://help.seequent.com/Geo/2022.1/en-GB/Content/basics/scene.htm)
- **Leapfrog** [seconda mano]: la legenda si apre per oggetto e si chiude con una X nella scena — [Leapfrog – Visualising Data](https://help.seequent.com/Geo/2025.3/en-GB/Content/basics/visualise-data.htm)
- **ArcGIS SDK** [letto]: nell'esempio ufficiale, sotto i **500 px** di larghezza la Legend viene spostata dentro un componente **Expand** (si apre a richiesta) e titolo e legenda fissa vengono nascosti — [view breakpoints css](https://developers.arcgis.com/javascript/latest/sample-code/view-breakpoints-css/)
- **Tufte / data-ink** [seconda mano]: rapporto «data-ink» = inchiostro che mostra dati / inchiostro totale; il resto è «chartjunk»; elenchi pratici di cose da togliere: colori e caratteri «funky», **effetti 3D, gradienti, ombre, texture**, griglie pesanti, colore non necessario; regola pratica: se togliere un elemento non peggiora la comprensione, va tolto — [data.europa.eu – chart junk and data ink](https://data.europa.eu/apps/data-visualisation-guide/chart-junk-and-data-ink-origins); [data.europa.eu – minimalistic vs rich](https://data.europa.eu/apps/data-visualisation-guide/chart-junk-and-data-ink-minimalistic-vs-rich-design); [NN/g – clutter charts](https://www.nngroup.com/articles/clutter-charts/)
- **Controparte** [seconda mano]: Bateman et al. «Useful Junk?» trovano effetti di memorizzazione dagli abbellimenti: il minimalismo stretto non è assoluto — [Bateman 2010 (PDF)](https://webspace.science.uu.nl/~telea001/uploads/VACourse/Baterman10.pdf)
- **NN/g – design piatto** [seconda mano]: il problema non è il piatto ma i **segnali deboli o assenti**; con segnali deboli gli utenti guardano più a lungo e più elementi; raccomandazione: distinguere chiaramente cliccabile da non cliccabile; Nielsen parla di una «via di mezzo» fra scheumorfismo e assenza di segnali — [NN/g – Flat UI less attention](https://nngroup.com/articles/flat-ui-less-attention-cause-uncertainty); [NN/g – Flat design (video)](https://www.nngroup.com/videos/flat-design/)
- **Calcite** [letto]: raggio predefinito **0** (spigolo vivo), «pill 9999px» esiste come token ma non è il predefinito; ombre al massimo `rgba(0,0,0,0.1)` — [calcite global.css](https://cdn.jsdelivr.net/npm/@esri/calcite-design-tokens/dist/css/global.css)
- **iTwinUI** [letto]: raggio 4 px; opacità di sovrapposizione disponibili 0.85 / 0.65 / 0.45 / 0.25 / 0.1 — [itwinui-variables index.css](https://cdn.jsdelivr.net/npm/@itwin/itwinui-variables/index.css)
- **Cesium** [letto] — esempio di segnali «da gioco» presenti di default: alone bianco `box-shadow: 0 0 8px #fff` all'hover dei pulsanti, verde saturo `#2e2` per stati attivi, filtro di sfocatura per il «glow», gradienti sull'anello — [shared.css](https://raw.githubusercontent.com/CesiumGS/cesium/main/packages/widgets/Source/shared.css); [Animation.css](https://raw.githubusercontent.com/CesiumGS/cesium/main/packages/widgets/Source/Animation/Animation.css)

### Inferences
- [dedotto] Elenco operativo dei segnali «da gioco», ricavato confrontando i design system professionali (che **non** li hanno) col widget Cesium e con le fonti sul chartjunk (che li **condannano**):
  1. **alone centrato** (`box-shadow 0 0 Npx` chiaro o colorato) — nei sistemi professionali l'ombra è nera, con offset verticale;
  2. **colori saturi/neon come stato** (verde #2e2, ciano #aef) — i professionali usano un solo accento medio;
  3. **gradienti e smussi** su pulsanti e comandi — assenti nei token Calcite/iTwin;
  4. **pillole grandi e raggi ampi** — predefinito 0–4 px;
  5. **comandi analogici/rotanti** (anelli, manopole) al posto di barre e caselle numeriche;
  6. **testo grande o in maiuscolo sopra la scena**, animato.
- [dedotto] Opacità dei pannelli sopra la scena: i valori disponibili nei sistemi letti (0,85 iTwin/Calcite «dark») indicano pannelli **quasi opachi**, non vetri molto trasparenti; un pannello semitrasparente sopra una scena 3D in movimento riduce la leggibilità del testo (non trovata fonte specifica: da verificare).
- [dedotto] La sobrietà non è «togliere tutto»: per NN/g i comandi devono restare riconoscibili (bordo, cambio di sfondo all'hover, stato selezionato con l'accento), solo senza effetti luminosi.

### Gaps
- Nessuna fonte autorevole trovata che elenchi esplicitamente «segnali di game UI da evitare in software di ingegneria»: l'elenco sopra è dedotto dal confronto, non citato.
- Nessuna misura di opacità/blur raccomandata per pannelli flottanti sopra viste 3D.
- Quanto testo sopra la vista sia accettabile: nessun numero trovato.

---

## 5. Adattamento al telefono dei visualizzatori 3D professionali

### Takeaway
Su schermo stretto i visualizzatori professionali **non rimpiccioliscono tutto**: spostano pannelli e legende **dentro contenitori che si aprono a richiesta** (Expand, overlay, cassetto), compattano la barra del tempo in verticale sotto una soglia, nascondono comandi ridondanti (zoom: c'è il gesto), abbassano la qualità di rendering, e tengono i bersagli di tocco a circa **1 cm**.

### Cited Findings
- **Calcite Shell Panel** [letto]: «At smaller viewport sizes, it may be useful to change `displayMode` from "dock" to "overlay"»; suggerisce anche di chiudere da programma i pannelli non in uso — [Calcite Shell Panel](https://developers.arcgis.com/calcite-design-system/components/shell-panel/)
- **ArcGIS SDK** [letto]: sotto 500 px la legenda entra in un Expand e si nascondono legenda fissa e titolo — [view breakpoints css](https://developers.arcgis.com/javascript/latest/sample-code/view-breakpoints-css/)
- **ArcGIS SDK** [seconda mano]: nella versione beta dell'esempio, a misura telefono si nascondono anche i pulsanti di zoom; i popup sotto una soglia vengono **agganciati in basso** e ridimensionati; la SceneView ha `widthBreakpoint`/`heightBreakpoint` per decidere quali widget mostrare; sui browser mobili si usa per default un **profilo di qualità bassa** — [Responsive widgets](https://developers.arcgis.com/javascript/latest/sample-code/view-breakpoints); [view breakpoints css (beta)](https://developers.arcgis.com/javascript/beta/sample-code/view-breakpoints-css/)
- **ArcGIS SDK** [seconda mano]: l'Expand su mobile usa per default la modalità **«drawer»** (cassetto); un post di comunità del 2026 riporta che in layout responsive gli strumenti di misura bloccavano l'input della SceneView, con suggerimento di passare a `mode: "floating"`; bug iOS 4.32 (Expand non chiudibile se più alto dello schermo), corretto in 4.34 — [Esri community](https://community.esri.com/t5/arcgis-javascript-maps-sdk-questions/bug-map-components-measurement-tools-block-map/m-p/1684321/highlight/true); [BUG-000178706](https://support.esri.com/en-us/bug/unable-to-close-the-expand-widget-in-arcgis-maps-sdk-fo-bug-000178706)
- **ArcGIS Time Slider** [seconda mano]: in `auto` diventa compatto (verticale) sotto **858 px** — [arcgis-time-slider](https://developers.arcgis.com/javascript/latest/references/map-components/arcgis-time-slider)
- **iTwinUI** [letto]: altezze componente 24 / 36 / **48 px** (la grande è la misura adatta al tocco) — [itwinui-variables](https://cdn.jsdelivr.net/npm/@itwin/itwinui-variables/index.css)
- **NN/g bersagli di tocco** [letto]: «minimum size should be 1cm × 1cm (0.4in x 0.4in)»; l'articolo rifiuta di darlo in pixel; ~**2 mm** di spazio fra bersagli citati come minimo spesso raccomandato — [NN/g – Touch Target Size](https://www.nngroup.com/articles/touch-target-size/)
- **Potree** [seconda mano]: la barra laterale si può nascondere da codice (`toggleSidebar()`); il **point budget** è uno slider nella sezione Appearance e viene ricordato; una guida dichiara che Potree funziona su tablet/telefono ma senza dettagli su gesti o layout — [Potree templates – getting started](https://potree-templates.readthedocs.io/en/latest/pages/getting-started.html); [Potree guide (Scribd)](https://www.scribd.com/document/721722540/potree-EN); limiti di punti regolabili rendono la nuvola interattiva anche su hardware mobile/basso — [Schütz 2015](https://www.old.cescg.org/CESCG-2015/papers/Schutz-Rendering_Large_Point_Clouds_in_Web_Browsers.pdf)

### Inferences
- [dedotto] Schema mobile ricorrente: scena a tutto schermo → comandi in una **fila compatta** → contenuti (legenda, proprietà, tempo esteso) in **pannelli a richiesta** che coprono la scena (overlay/cassetto dal basso) e si chiudono; non pannelli fissi affiancati.
- [dedotto] Le soglie documentate (500 px per la legenda, 858 px per la barra del tempo) mostrano che i professionali decidono il cambio di forma **sulla larghezza del contenitore**, non sul tipo di dispositivo.
- [dedotto] Su telefono il carico grafico si abbassa di proposito (profilo qualità bassa ArcGIS, point budget Potree): la sobrietà include non pretendere effetti costosi.

### Gaps
- Cesium su mobile, ArcGIS Field Maps 3D, Autodesk mobile viewer: nessuna fonte primaria aperta (l'articolo ArcUser sulle app 3D mobili ha risposto 403).
- Valori pixel dei breakpoint standard della SceneView (xsmall/small/...) non letti.
- Linee guida Apple (44 pt) e Material (48 dp) non lette in questa sessione: non le riporto come citate.
