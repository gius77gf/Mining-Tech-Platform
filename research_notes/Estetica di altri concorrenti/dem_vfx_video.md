# Come simulatori DEM, strumenti VFX e video pubblici disegnano la volata e la frammentazione della roccia

Ricerca solo sul MONDO (nessuna lettura del nostro codice). Data: 01/12/2026.
Legenda delle marcature: **[letto]** = pagina, PDF o immagine aperti e guardati da me;
**[seconda mano]** = ricavato da snippet/sintesi di risultati di ricerca, testo primario non
aperto; **[dedotto]** = mia inferenza, non affermata dalla fonte.

Immagini salvate (solo uso interno) in
`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/riferimenti-visivi/dem-vfx/`
(10 immagini + 2 PDF con figure). ⚠️ Lo scratchpad non è durevole: se servono, vanno copiate.

| # | file | fonte | che cosa mostra (guardato) |
|---|------|-------|-----------------------------|
| 01 | `01_geomechanica-femdem-multiforo_yt-9P8qF86v6Ug.jpg` | https://www.youtube.com/watch?v=9P8qF86v6Ug (miniatura https://i.ytimg.com/vi/9P8qF86v6Ug/hqdefault.jpg) | FEMDEM 2D di Geomechanica, 5 fori in fila (cerchi bianchi); da ognuno 8-10 fessure radiali nere sottili; campo «Major principal stress (Pa)» con scala nero→rosso→arancio→giallo→bianco; sfondo bianco; scritta «Time step: 10000». Nessun frammento che vola: è la fase di fessurazione. [letto] |
| 02 | `02_volata-reale-drone-120fps_yt-WqkIGiqx5Q.jpg` | https://www.youtube.com/watch?v=-WqkIGiqx5Q (maxres) | Volata reale da drone, 120 fps, McTigue Quarries. Ripresa obliqua dall'alto su gradone stratificato: la massa si solleva come **lastre/blocchi angolosi grigi di tutte le taglie**, gli strati ancora leggibili; dai colletti dei fori escono **getti verticali bianchi** (polvere/gas) e un pennacchio **giallo-ocra** distinto; polvere grigio-chiara bassa che lambisce la parete sinistra. Nessun volo di blocchi alto: la massa «gonfia» sul posto. [letto] |
| 03 | `03_animazione-3d-processo-volata_yt-Qv_ASNRAldc.jpg` | https://www.youtube.com/shorts/Qv_ASNRAldc (iMakerXR) | Animazione 3D divulgativa: vista aerea della cava, il pennacchio è una serie di **colonne scure verticali** grigio-brune che salgono dal piano del gradone; terreno rosato/viola. Bassa risoluzione. [letto] |
| 04 | `04_ansys-autodyn-its-a-blast-orica.pdf` | https://ansys.synopsys.com/content/dam/product/structures/ls-dyna/aa-v4-i1-its-a-blast.pdf | Articolo Orica/ANSYS AUTODYN (2009): blocco traslucido blu con **fronti d'urto rossi a goccia/bolla** che salgono da due fori (isosuperfici), e quattro sezioni del danno rosso/verde/blu a 0, 2, 8, 15 ms. Foto di apertura: volata reale vista di lato, colonna di polvere grigio-bruna che si alza dal ciglio. [letto] |
| 05 | `05_rocky-dem-breakage_yt-k9HSIZ3bYSY.jpg` | https://www.youtube.com/watch?v=k9HSIZ3bYSY | Rocky DEM «Breakage Simulation»: **poliedri convessi grigi a shading piatto**, angolosi, taglie molto varie (blocchi grandi + scaglie minute), cumulo su pavimento verde oliva, fondo nero con fascia gialla; nessuna ombra proiettata, nessuna polvere; triade degli assi in basso a destra. [letto] |
| 06 | `06_blender-rock-explosion-cellfracture_yt-Y4G9lrsGR5g.jpg` | https://www.youtube.com/watch?v=Y4G9lrsGR5g | Blender 2.8 / EEVEE + Cell Fracture: ~30 frammenti sospesi; **facce esterne con texture rugosa chiara e facce di taglio interne lisce, scure e lucide**; taglie abbastanza uniformi; stanza grigia, luce morbida, profondità di campo. [letto] |
| 07 | `07_houdini19-ground-destruction-dust_yt-0NcugXeNk24.jpg` | https://www.youtube.com/watch?v=0NcugXeNk24 | Houdini 19, RBD + debris + polvere: pilastro fratturato e **scie di schegge scure piccole dentro una nube di polvere grigio-bianca** che si allarga dal punto d'impatto; fondo nero. [letto] |
| 08 | `08_lsdyna-particle-blast-method_yt-GklntHIZT-g.jpg` | https://www.youtube.com/watch?v=GklntHIZT-g | LS-DYNA Particle Blast Method su un muro di calcestruzzo: lastra colorata per «Effective Plastic Strain» (rosso dominante, chiazze verdi/azzurre), **particelle discrete**: punti rosa piccolissimi (aria) e punti blu scuro (prodotti di detonazione) che si spargono; fondo bianco. [letto] |
| 09 | `09_houdini-wall-destruction-volumetrics_yt-paADxY_Ok9g.jpg` | https://www.youtube.com/watch?v=paADxY_Ok9g | Viewport Houdini: muro con **celle di Voronoi** visibili, buco, **fumo bianco volumetrico a sbuffi** davanti, punti rossi = particelle di detriti sorgente. [letto] |
| 10 | `10_ue53-chaos-niagara-dust-trails_yt-4pRl-3DLMHc.jpg` | https://www.youtube.com/watch?v=4pRl-3DLMHc | UE 5.3 Chaos + Niagara (RedefineFX), in tempo reale: canyon di arenaria arancio; esplosione con **scie di polvere verticali striate** grigio-brune, blocchi rosso-arancio dello stesso colore della roccia in volo, pioggia di schegge rossastre al suolo, personaggio per la scala. [letto] |
| 11 | `11_polviet2023-sph-lsdyna-flyrock-poster.pdf` | https://polviet.agh.edu.pl/home/polviet/Grafiki/Postery/ID200-POL-VIET-2023-poster.pdf | Poster SPH/LS-DYNA, cava di calcare Mong Sơn (Vietnam): sezione **2D**, massa rocciosa blu piena, frammenti come **puntini rossi/verdi/gialli** sparsi sulla gradonata, tre «punti di rilievo» etichettati; grafici velocità e distanza 0-1,5 s. [letto] |
| 12 | `12_volata-reale-cava-aggregati_yt-FVDV0Eo14xM.jpg` | https://www.youtube.com/watch?v=FVDV0Eo14xM | Volata reale vista di lato e da lontano, grandangolo: nube **bianco-crema bassa** che rotola orizzontalmente lungo il ciglio del gradone, alta poche volte l'altezza del gradone; cielo azzurro; nessun frammento leggibile a quella distanza. [letto] |

---

## 1. Come sono disegnati i frammenti e la polvere (DEM, FEM/SPH, VFX, video)

### Takeaway
I simulatori ingegneristici (Rocky, EDEM, LS-DYNA, AUTODYN, FEMDEM) disegnano la roccia come
**poliedri o sfere a shading piatto, colorati per una grandezza fisica** (sforzo, danno,
deformazione plastica, velocità) su fondo neutro, e **non disegnano la polvere**; i video reali e
gli strumenti VFX invece mostrano **blocchi angolosi del colore della roccia, di tutte le taglie,
immersi in polvere volumetrica** che esce dai colletti e dal fronte. La credibilità visiva sta
nella seconda famiglia; la leggibilità tecnica nella prima.

### Cited Findings
**Simulatori DEM**
- Rocky DEM: i modelli di rottura valgono **solo per particelle poliedriche convesse** (sfere,
  forme arrotondate e concave, fibre, gusci non si rompono); la rottura scatta per energia
  d'impatto e i frammenti sono generati **con l'algoritmo di frattura di Voronoi** secondo una
  distribuzione granulometrica data dall'utente, conservando massa e volume — [Ansys Rocky
  Technical Manual, 2.4 Breakage models](https://ansyshelp.ansys.com/public/Views/Secured/corp/v251/en/dem_tec/bm.html) [seconda mano: snippet di ricerca, pagina protetta]
- Rocky offre due modelli di probabilità di rottura, Ab-T10 (Vogel & Peukert, Shi & Kojovic) e
  Tavares (log-normale troncata dell'energia specifica di frattura) — stessa fonte [seconda mano]
- Una pubblicazione del gruppo Tavares nota che Rocky rappresenta la forma con **poliedri**,
  mentre EDEM privilegia **sfere e cluster di sfere** — [risultato di ricerca, ansyshelp/Tavares](https://ansyshelp.ansys.com/public/Views/Secured/corp/v242/en/dem_tec/bm.html) [seconda mano]
- Nel video Rocky «Breakage Simulation» i frammenti sono poliedri grigi, angolosi, a shading
  piatto, di taglie molto diverse, senza ombre né polvere, su fondo nero/giallo — [YouTube k9HSIZ3bYSY](https://www.youtube.com/watch?v=k9HSIZ3bYSY) (immagine 05) [letto]
- Gli esempi pubblici di rottura Rocky sono **frantoi e mulini** (HPGR, mascelle, cono, pillola),
  non volate — [YouTube UIPrjhRoDwI](https://www.youtube.com/watch?v=UIPrjhRoDwI), [Q39DvjWJDwQ](https://www.youtube.com/watch?v=Q39DvjWJDwQ), [Tdr0Ie6SnXs](https://www.youtube.com/watch?v=Tdr0Ie6SnXs) [seconda mano: titoli/descrizioni]
- Altair EDEM: la rottura è col modello **Tavares UFRJ**, esempi su frantoio a cono e mulino SAG;
  la roccia «legata» si fa con **BondingV2** (es. martello idraulico, roccia da STL impaccata al
  60%) — [Altair help Tavares](https://help.altair.com/EDEM/topics/creator_tree_physics/the_tavares_ufrj_breakage_model_r.htm), [Altair Community, martello idraulico](https://community.altair.com/discussion/63707/coupled-simulation-of-rock-breakage-by-hydraulic-hammer-using-edem-and-mbd-co-simulation) [seconda mano]
- Non ho trovato nessun video o figura **EDEM di una volata** in cava — ricerche su youtube.com e
  web generale (vedi Gaps).

**FEM/SPH/FEMDEM (LS-DYNA, AUTODYN, Geomechanica)**
- ANSYS AUTODYN per Orica: due fori adiacenti in 3D con ritardi 0/2/8/15 ms; «Translucent color
  representations show the predicted progression of shock waves… Shock waves shown in red emerge
  from the blast holes, progress upward… combine next to the bench face and ground surface at a
  tensile stress of at least 100 psi — the pressure shown in dark blue at which individual rock
  fragments form»; il danno è mostrato in **sezioni** rosso/verde/blu — [ANSYS Advantage, «It's a
  Blast», D. Preece/Orica, 2009](https://ansys.synopsys.com/content/dam/product/structures/ls-dyna/aa-v4-i1-its-a-blast.pdf) (immagine 04) [letto]
- Stessa fonte: «damage accumulation significantly lags behind the initial detonation and
  movement of the shock waves»; la velocità d'apice della fessura è circa **un quarto** della
  velocità sonica; oltre ~50 ms di ritardo i fori si comportano da soli — [stessa](https://ansys.synopsys.com/content/dam/product/structures/ls-dyna/aa-v4-i1-its-a-blast.pdf) [letto]
- LS-DYNA Particle Blast Method: il muro è un continuo colorato per deformazione plastica
  efficace, l'esplosivo e l'aria sono **nuvole di particelle puntiformi** di due colori — [YouTube GklntHIZT-g](https://www.youtube.com/watch?v=GklntHIZT-g) (immagine 08) [letto]
- SPH in LS-DYNA per il flyrock (cava di calcare Mong Sơn): modello **2D** della sezione, roccia
  blu, frammenti come puntini colorati, curve velocità/distanza su 0-1,5 s — [poster POL-VIET 2023](https://polviet.agh.edu.pl/home/polviet/Grafiki/Postery/ID200-POL-VIET-2023-poster.pdf) (immagine 11) [letto]
- Geomechanica FEMDEM: fessure radiali nere da 5 fori su campo di sforzo principale a mappa
  «calda» (nero-rosso-giallo-bianco), fondo bianco — [YouTube 9P8qF86v6Ug](https://www.youtube.com/watch?v=9P8qF86v6Ug) (immagine 01) [letto]

**VFX (Houdini, Blender, Unreal)**
- Houdini «Destruction FX in SOPs»: frattura **per materiale** (pietra, legno, vetro con pattern
  diversi), reti di vincoli dove i materiali si toccano; un **«blob» con vettori velocità** spinge
  i pezzi; poi una sorgente burst **trasferisce la velocità dell'esplosione Pyro** alla casa, così
  detriti e fumo restano coerenti; micro-solver gas disturb / gas blur per il fumo — [SideFX tutorial](https://www.sidefx.com/tutorials/destruction-fx-in-sops) [letto]
- Houdini: la frattura di Voronoi prende la geometria nel primo ingresso e una **nuvola di punti
  dei centri dei pezzi** nel secondo — [SideFX docs Voronoi Fracture](https://www.sidefx.com/ja/docs/houdini/dyno/voronoifracture.html) [seconda mano]
- Pipeline tipica nei breakdown Houdini: RBD fratturato e vincolato → rottura con trigger →
  **polvere generata da accelerazione o impatto** dei pezzi → simulazione pyro della nube — [Vimeo «Houdini Digital Destruction»](https://vimeo.com/421105914), [YouTube paADxY_Ok9g](https://www.youtube.com/watch?v=paADxY_Ok9g), [YouTube xfwdEN5yh_I](https://www.youtube.com/watch?v=xfwdEN5yh_I) [seconda mano]
- Un breakdown pyro elenca un **anello d'urto di polvere che corre sul terreno** e scie di fumo
  come passate separate — [Vimeo 122955173](https://vimeo.com/122955173) [seconda mano]
- Blender: Cell Fracture + corpi rigidi + campi di forza è la ricetta standard dei tutorial; il
  frammento ha **facce esterne testurizzate e facce di taglio interne di un altro materiale** — [YouTube Y4G9lrsGR5g](https://www.youtube.com/watch?v=Y4G9lrsGR5g) (immagine 06) [letto per l'immagine]; altri tutorial [seconda mano]: [pGTwJoNM_Zg](https://www.youtube.com/watch?v=pGTwJoNM_Zg), [gs9LGrqtHPY](https://www.youtube.com/watch?v=gs9LGrqtHPY)
- Unreal Chaos: Geometry Collection pre-fratturata in Fracture Mode; i pezzi sono corpi rigidi
  legati da un **grafo di connessione ai vicini più prossimi**, che si rompe quando un impulso
  (collisione o Field) supera la soglia; i **Physics Fields** possono abbassare la «strain»
  interna; Niagara si aggancia per far nascere particelle durante la simulazione — [Epic, Destruction overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/destruction-overview) [letto]
- Demo UE 5.3 in tempo reale: blocchi del **colore della roccia ospite** (arenaria arancio) +
  scie di polvere verticali striate + pioggia di schegge al suolo — [YouTube 4pRl-3DLMHc](https://www.youtube.com/watch?v=4pRl-3DLMHc) (immagine 10) [letto]

**Video reali (il riferimento di verità)**
- Drone a 120 fps: la massa si solleva **a lastre e blocchi angolosi** con gli strati del gradone
  ancora riconoscibili, getti bianchi verticali dai colletti, un pennacchio giallo-ocra distinto,
  polvere bassa grigio-chiara — [YouTube -WqkIGiqx5Q](https://www.youtube.com/watch?v=-WqkIGiqx5Q) (immagine 02) [letto]
- Vista di lato da lontano: nube **bianco-crema bassa che rotola orizzontalmente** lungo il ciglio — [YouTube FVDV0Eo14xM](https://www.youtube.com/watch?v=FVDV0Eo14xM) (immagine 12) [letto]
- Foto d'apertura Orica: colonna di polvere grigio-bruna che sale dal ciglio di un gradone di
  miniera a cielo aperto — [ANSYS Advantage 2009](https://ansys.synopsys.com/content/dam/product/structures/ls-dyna/aa-v4-i1-its-a-blast.pdf) [letto]

### Inferences
- [dedotto] Esistono due «grammatiche» visive incompatibili: quella **ingegneristica**
  (shading piatto, colore = grandezza fisica, fondo neutro, niente polvere, spesso 2D o sezioni) e
  quella **cinematografica** (colore = materiale, luce, polvere volumetrica). Nessuno dei
  simulatori commerciali di DEM visti mostra polvere: chi vuole credibilità deve prenderla dai VFX
  e dai video veri, chi vuole leggibilità tecnica può offrire la «colorazione per grandezza» come
  vista alternativa.
- [dedotto] Il dettaglio più ricorrente nei frammenti credibili (immagini 02, 06, 10) è la
  **differenza fra faccia esterna (alterata, testurizzata) e faccia di frattura (fresca, più chiara
  o più liscia)**: three-pinata la prevede con un `innerMaterial` apposito (vedi Q3).
- [dedotto] La distribuzione di taglie «tante piccole + poche grandi» di Rocky (immagine 05) è
  più credibile della quasi-uniformità del tutorial Blender (immagine 06).
- [dedotto] Nei video reali la polvere **non è un'esplosione sferica**: sono getti verticali
  stretti dai colletti + una nube bassa che si allarga sul ciglio e lungo il fronte.

### Gaps
- Nessuna figura/video **EDEM di volata** trovato; nessun video **Rocky** di volata (solo
  frantoi/mulini). Il numero di particelle usato nelle demo non è dichiarato nelle fonti trovate.
- Il manuale Rocky (ansyshelp) è protetto: il dettaglio Voronoi è solo da snippet.
- Non ho letto il testo del video FEMDEM né le impostazioni di render dei tutorial Houdini/Blender
  (solo miniature e descrizioni).
- Il pennacchio giallo-ocra dell'immagine 02: non ho una fonte che dica di che cosa sia fatto
  (polvere di terreno, fumi?) — non lo interpreto.

---

## 2. Quali tecniche VFX rendono reale una volata in cava

### Takeaway
Le leve ricorrenti sono: **frattura pilotata dal materiale e dalla struttura** (Voronoi con centri
non uniformi, pattern per materiale, vincoli che si rompono), **un solo campo di velocità che
spinge sia i pezzi sia il fumo**, **polvere generata dal moto dei pezzi** (accelerazione/impatto),
scie di polvere sui detriti, anello di polvere radente al suolo, e la **sequenza temporale**
(l'urto precede il danno, il danno precede il moto; i fori partono a ritardi). Le fonti trovate
non documentano camera shake né rallentatore specifici per le cave.

### Cited Findings
- Frattura per materiale + reti di vincoli + **velocità dello stesso blob trasferita a RBD e a
  Pyro** — [SideFX, Destruction FX in SOPs](https://www.sidefx.com/tutorials/destruction-fx-in-sops) [letto]
- Pre-frattura Voronoi + rete di vincoli nel Bullet solver per un **crollo controllato** — [SideFX, Controlling your fractures](https://www.sidefx.com/tutorials/controlling-your-fractures-in-houdini) [seconda mano]
- Polvere sorgente da **accelerazione** dei pezzi / da **impatto** — [Vimeo 421105914](https://vimeo.com/421105914), [YouTube paADxY_Ok9g](https://www.youtube.com/watch?v=paADxY_Ok9g) [seconda mano]
- Grandi esplosioni divise in cluster più piccoli, con «vorticles» modulate da una maschera
  dipendente dalla velocità — [Vimeo Houdini RnD Reel](https://vimeo.com/99998741) [seconda mano]
- Anello d'urto di polvere al suolo + scie di fumo come passate separate — [Vimeo 122955173](https://vimeo.com/122955173) [seconda mano]
- Chaos: i Fields indeboliscono le connessioni; il **clustering** fa muovere un gruppo come un
  corpo unico finché non si rompe — [Epic, Destruction overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/destruction-overview) [letto]
- Demo UE 5.3: «dust trails» sui detriti come effetto principale (immagine 10) — [YouTube 4pRl-3DLMHc](https://www.youtube.com/watch?v=4pRl-3DLMHc) [letto]
- Fisica utile alla regia: l'urto (rosso) sale dai fori e si somma al fronte; il danno arriva
  **dopo**; con ritardi crescenti fino a ~15 ms la frammentazione copre più massa; oltre ~50 ms i
  fori si comportano isolati — [ANSYS Advantage, Orica 2009](https://ansys.synopsys.com/content/dam/product/structures/ls-dyna/aa-v4-i1-its-a-blast.pdf) [letto]
- Video reale a 120 fps: la ripresa rallentata mostra **il rigonfiamento a lastre** e i getti dai
  colletti prima del distacco dei blocchi — [YouTube -WqkIGiqx5Q](https://www.youtube.com/watch?v=-WqkIGiqx5Q) [letto]
- Lo stemming conta energeticamente: la volata senza borraggio spreca almeno il 25% dell'energia
  nella frammentazione — [Springer s40948-023-00654-9](https://link.springer.com/content/pdf/10.1007/s40948-023-00654-9.pdf) [seconda mano]

### Inferences
- [dedotto] Per una volata credibile la regia in ordine sarebbe: (1) getti stretti dai colletti
  (stemming/gas) nei primi istanti, fori in sequenza secondo i ritardi; (2) rigonfiamento del
  fronte **a lastre che conservano gli strati** (immagine 02), non scoppio in coriandoli; (3)
  distacco e caduta dei blocchi con scie di polvere; (4) nube bassa che rotola sul ciglio e
  deriva (immagine 12).
- [dedotto] «Un solo campo di velocità per pezzi e fumo» (SideFX) è la regola che impedisce la
  scollatura più visibile: polvere che va per conto suo rispetto alla massa.
- [dedotto] Il rallentatore è credibile perché i video veri del settore sono girati a 120 fps
  (immagine 02); tempi reali in ms (Orica) suggeriscono di mostrare la sequenza dei fori
  rallentata e il volo a velocità quasi reale.

### Gaps
- Nessuna fonte trovata su **camera shake** o **onda d'urto visibile in aria** nelle volate di
  cava (solo esplosioni generiche).
- Nessun dato misurato su altezza/velocità di salita della nube nelle fonti di questo giro (il
  tema polvere generica è già coperto da altre ricerche).
- Tutorial Gnomon «Controlled building demolition» (polvere + detriti) è a pagamento: non letto — [Gnomon](https://accenture.thegnomonworkshop.com/workshops/controlled-building-demolition-fx-in-houdini).

---

## 3. Che cosa è fattibile in tempo reale nel browser (three.js)

### Takeaway
In tempo reale si regge **frattura Voronoi pre-calcolata con decine di pezzi per oggetto**
(three-pinata: 10-50 consigliati, oltre 100 «può rallentare») e, per quantità maggiori,
**frammenti animati sulla GPU senza fisica CPU** (approccio Niagara Destruction Driver: trasformazioni
in texture + spostamento nel vertex shader) oppure **riproduzione di una simulazione pre-registrata**
(Chaos Cache). Nessuna fonte dà benchmark in fps per volate.

### Cited Findings
- three-pinata (libreria three.js): frattura **Voronoi** 3D (più realistica, più lenta) o **2.5D**
  («significantly faster»), oppure a piani «simple»; `fragmentCount` predefinito 50, consigliati
  10-50, **oltre 100 «may cause lag on slower devices»**; `innerMaterial` per le facce di frattura
  (gruppo materiale 1) distinte da quelle esterne (gruppo 0); consiglia **pre-fratturare e tenere
  nascosti** i frammenti, eliminare quelli fermi, e permette rifrattura progressiva — [three-pinata README 2.0.1](https://cdn.jsdelivr.net/npm/@dgreenheck/three-pinata@2.0.1/README.md) [letto]
- three.js `ConvexObjectBreaker` accetta solo geometrie convesse e ha una taglia minima dei
  frammenti — [three.js docs](https://threejs.org/docs/pages/ConvexObjectBreaker.html), [forum three.js](https://discourse.threejs.org/t/how-can-i-create-breakable-text-like-in-ammo-js-break-https-threejs-org-examples-q-physics-physics-ammo-break/47908) [seconda mano]
- `InstancedRigidBodies` di react-three-rapier lega ogni istanza di un `InstancedMesh` a un
  corpo rigido — [react-three-rapier](https://github.com/pmndrs/react-three-rapier) [seconda mano]
- Unreal: il runtime Chaos «can be too expensive on the CPU to drive a lot of cosmetic
  destruction»; il plugin open source simula i frammenti **sulla GPU con Niagara**, scrive le
  trasformazioni in **render target** e muove i vertici con **World Position Offset**; limiti: un
  solo livello di pezzi, **nessuna collisione**, generazione solo in editor, uso «cosmetico» — [forum Unreal, Niagara Destruction Driver](https://forums.unrealengine.com/t/open-source-niagara-destruction-driver-turn-chaos-destructibles-geometry-collections-into-performant-gpu-niagara-particle-simulated-destructible-mesh/2447415) [letto]
- Chaos Cache: riproduzione fluida di distruzioni complesse «at runtime with minimal impact on
  performance» — [Epic, Destruction overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/destruction-overview) [letto]
- Il clustering migliora le prestazioni prima della rottura — [Intel, UE4 Chaos & Niagara](https://intel.com/content/www/us/en/developer/articles/technical/unreal-engine-4-optimizations-for-423-and-beyond-part-1-chaos-destruction-and-niagara.html) [seconda mano: la pagina ora reindirizza a un 404]
- Houdini: si parte da una solve pyro «minimal» interattiva e si raffina — [SideFX](https://www.sidefx.com/tutorials/destruction-fx-in-sops) [letto] (strumento offline, non tempo reale)

### Inferences
- [dedotto] La tecnica del Niagara Destruction Driver si traduce in WebGL/three.js così: un
  `InstancedMesh` (o una geometria unica con un indice di frammento per vertice) e le posizioni /
  rotazioni dei frammenti in una `DataTexture` lette nel vertex shader. Toglie la fisica dalla CPU
  ma anche le collisioni: adatto alla fase di volo, non al cumulo.
- [dedotto] L'analogo browser del Chaos Cache è **cuocere la traiettoria** (calcolata una volta,
  anche con un solutore più pesante) e riprodurla: costo per fotogramma = solo disegno.
- [dedotto] La regola «faccia esterna ≠ faccia di frattura» costa zero in tempo reale (due
  materiali o un attributo per faccia) e da sola alza molto la credibilità (immagini 02, 06).
- [dedotto] I limiti di three-pinata (10-50 pezzi per oggetto) suggeriscono di fratturare per
  **blocchi/strati** (centinaia di oggetti con pochi pezzi ciascuno, istanziati) invece di un
  oggetto unico con migliaia di pezzi.

### Gaps
- Nessun benchmark in fps/numero di frammenti per three.js, Rapier o WebGPU trovato in questo giro.
- Nessuna nota di prestazione specifica per polvere volumetrica in browser (tema già coperto da
  altre ricerche e qui volutamente non ripetuto).
- La pagina Intel sulle ottimizzazioni Chaos/Niagara non è più raggiungibile (404): i suoi numeri
  non sono verificabili.
