# Fisica e resa in tempo reale di una volata nel browser — tecnologie open source

Note di ricerca, 30/11/2026. Solo la metà sul mondo: nessuna valutazione del nostro codice.
Legenda: **«letto»** = ho aperto la pagina primaria (README, documentazione, PDF) e il fatto sta lì;
**«seconda mano»** = viene da un riassunto di risultati di ricerca, da un articolo di terzi o da una pagina che a sua volta riporta. Distinguo sempre **nativo** (C++/Rust compilato per CPU) da **browser** (WASM/WebGPU).
Strumenti: WebSearch + WebFetch. Alcune pagine (npm, codrops) hanno risposto 403 al fetch: i fatti relativi restano «seconda mano».

---

## 1. Motori a corpi rigidi usabili nel browser

### Takeaway
Per blocchi che volano, urtano e si ammucchiano, i candidati seri e mantenuti sono **Rapier** (Apache-2.0, Rust→WASM, build deterministica cross-platform ufficiale) e **Jolt** via JoltPhysics.js (MIT, build WASM multithread + SIMD); PhysX via WASM (MIT, binding) è possibile ma meno curato per il web. Nessun motore pubblica un benchmark ufficiale «N corpi a 60 fps nel browser»: le cifre disponibili sono di terzi e vanno rimisurate sulla scena vera. Havok per il web è gratuito (MIT sul pacchetto) ma **closed source**; cannon-es, Ammo.js e Oimo.js sono non più mantenuti.

### Cited Findings

**Rapier (rapier.js, Dimforge)**
- Licenza Apache-2.0, motore attivamente mantenuto (seconda mano) — [ricerca three.js forum / manuale](https://threejs.org/manual/en/physics.html); confermato indirettamente dal fork che dichiara «Apache-2.0, the same as Rapier» (letto) — [rapier-wasm-threads](https://github.com/jeevanandmaurya/rapier-wasm-threads)
- Determinismo, pagina ufficiale JS: «lo stesso simulatore con la stessa versione di Rapier produce esattamente gli stessi risultati su macchine diverse, compresi browser, sistemi operativi e processori diversi», a condizione di condizioni iniziali identiche (stessi corpi/collisori/giunti creati e aggiunti/rimossi nello stesso ordine); la verifica proposta è `world.takeSnapshot()` + hash MD5 dopo lo stesso numero di passi (letto) — [rapier.rs, determinism JS](https://rapier.rs/docs/user_guides/javascript/determinism)
- La stessa pagina avverte che `Math.sin`/`Math.cos` **non** sono deterministici fra piattaforme: i valori iniziali vanno ricavati da operazioni deterministiche (letto) — [rapier.rs](https://rapier.rs/docs/user_guides/javascript/determinism)
- Distinzione pacchetti: il README npm dice che `rapier3d` standard non garantisce il determinismo cross-platform (solo locale, stessa macchina) e che serve `rapier3d-deterministic`; il costo in prestazioni della build deterministica **non è dichiarato** da nessuna fonte trovata (seconda mano) — [README rapier3d-deterministic su jsDelivr](https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-deterministic@0.19.3/README.md); [rapier.rs determinism Rust](https://rapier.rs/docs/user_guides/rust/determinism/)
- In Rust il determinismo cross-platform richiede la feature `enhanced-determinism`, incompatibile con `simd8` (seconda mano) — [rapier.rs Rust](https://rapier.rs/docs/user_guides/rust/determinism/)
- Varianti SIMD: esistono pacchetti `*-simd` / `*-simd-compat` che richiedono browser con `simd128`; il changelog registra una correzione per build `-simd-compat` che **non emettevano davvero istruzioni SIMD** (seconda mano) — [README @dimforge/rapier3d 0.17.3](https://unpkg.com/@dimforge/rapier3d@0.17.3/README.md)
- rapier.js 0.19.0 (set. 2025) → Rapier 0.29 con miglioramenti per scene con molti vincoli di contatto; 0.19.1 (ott. 2025) storage sparso dei Voxels per restare sotto il limite di 4 GB della memoria WASM (seconda mano) — [risultati di ricerca sul changelog](https://awesome.ecosyste.ms/projects/github.com%2Fdimforge%2Frapier.js)
- **Misura browser, multithread non ufficiale**: build Rapier con thread WASM + SIMD + feature `parallel` (rayon su Web Worker): `world.step()` con **2.500 corpi** (eventi e hook JS inclusi) **10,2 ms** sul pacchetto ufficiale `-simd-compat` a 1 thread contro **4,8 ms a 6 thread**; risultati fisici dichiarati identici in A/B; serve COOP/COEP + Web Worker; browser e hardware **non dichiarati**; .wasm 3D da 4,92 a 3,55 MB con LTO + wasm-opt (letto) — [jeevanandmaurya/rapier-wasm-threads](https://github.com/jeevanandmaurya/rapier-wasm-threads)
- Misura su un progetto reale: passando alla build SIMD il .wasm cresce dell'8,7% (2.021.200 → 2.196.730 byte) e compare un picco una tantum di 6,5–7,7 ms circa 0,2–0,4 s dopo l'inizializzazione (seconda mano) — [PR sloppy-tanks #21](https://github.com/vladf1/sloppy-tanks/pull/21)
- Cifre circolanti tipo «Rapier ~58 fps contro cannon-es ~45 fps a 10k corpi» e «SIMD 2-5× più veloce» sono **senza fonte primaria** (pagine aggregatrici): non usarle (seconda mano, inaffidabile) — [mysimulator.uk](https://www.mysimulator.uk/content/references/physics-engines-comparison.html); [abratabia](https://www.abratabia.com/game-physics/best-web-physics-engine.php)
- Sotto ~80 corpi Rapier può essere più lento di motori JS puri per l'overhead delle chiamate JS↔WASM (seconda mano, test di terzi) — [rozgames](https://rozgames.com/article/physics-engines-browser-games-tested)

**Jolt Physics / JoltPhysics.js**
- JoltPhysics.js: licenza **MIT**; 7 varianti di build (`wasm-compat`, `wasm`, `asm`, `wasm-compat-multithread`, `wasm-multithread` + debug); SIMD con `-DENABLE_SIMD=ON`, attivo di default nelle build multithread, «Safari 16.4 è stato l'ultimo browser maggiore a supportarlo (marzo 2023)»; opzione `-DCROSS_PLATFORM_DETERMINISTIC=ON` che rende i risultati identici alla versione nativa; ~591 stelle; **nessun benchmark** nel README (letto) — [jrouwe/JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js/)
- Discussione architetturale (2023): nelle build multithread le callback JS possono riferire solo dati nel livello WASM o in uno SharedArrayBuffer (seconda mano) — [Discussion #41](https://github.com/jrouwe/JoltPhysics.js/discussions/41)
- **Misura nativa (non browser)**, documento dell'autore (22/01/2022, agg. 10/03/2023): scena 1 = 16 mucchi di 10 ragdoll = **3.680 corpi**; scena 2 = **484 convessi** su mesh da 2.000 triangoli. Su Xeon c6i (8 CPU + SMT) Jolt è **4,9× più veloce con 8 thread** che con 1, **5,7× con 16** (SMT); oltre ~16 core smette di scalare e peggiora (collo di bottiglia del bus di memoria e delle operazioni lock-free sulla cache dei contatti); su AMD con 4 CCX è **27% più lento** che con 1 CCX a parità di 8 thread. Ragdoll: ~45–60 passi/s a 1 thread, fino a ~360 passi/s a 16 thread (m6a). Scena convessi su i7-7700HK: Jolt ~200 passi/s a 1 thread → ~830 a 8; PhysX 4.1 ~240 → ~660; Bullet 3.21 ~55 → ~175; «Jolt scala meglio, ma a thread singolo è più lento di PhysX» (letto, valori letti dai grafici) — [Jolt Physics Multicore Scaling (PDF)](https://jrouwe.nl/jolt/JoltPhysicsMulticoreScaling.pdf)
- Nessun benchmark browser pubblicato di JoltPhysics.js mono vs multithread trovato (lacuna) — [ricerca](https://github.com/jrouwe/JoltPhysics.js/)

**PhysX via WASM**
- `physx-js-webidl`: binding JS/WASM di **PhysX 5.12.0**, licenza **MIT** per i binding (PhysX stesso è BSD-3, seconda mano — vedi §3); espone attori statici/dinamici, tutte le geometrie e giunti, articolazioni, veicoli, character controller, serializzazione; **niente GPU/CUDA** («not possible with WASM»); nessun numero di prestazioni; ~184 stelle; demo scritte in Kotlin (motore kool) (letto) — [fabmax/physx-js-webidl](https://github.com/fabmax/physx-js-webidl)

**Box2D v3 (solo 2D)**
- Post di rilascio di Box2D 3.0 (ago. 2024): «più del doppio più veloce di v2.4» a thread singolo; AVX2 nel solver dei contatti grazie al graph coloring; multithreading con enkiTS; scala bene col numero di core se condividono la cache L2/L3; nessuna cifra assoluta, nessun cenno a determinismo né a WASM nel post (letto, nativo) — [box2d.org, Releasing Box2D 3.0](https://box2d.org/posts/2024/08/releasing-box2d-3.0/)
- Port web: `box2d3-wasm` (Birch-san, v5.x) con demo a piramide, threading disponibile solo se gli asset sono serviti con le intestazioni giuste; nessun benchmark browser pubblicato (seconda mano) — [risultati di ricerca](https://www.pkgstats.com/pkg:box2d3-wasm); [Birch-san/box2d-wasm](https://github.com/Birch-san/box2d-wasm/releases/tag/v5.0.0)

**Havok (Babylon.js)**
- Arrivato in Babylon.js 6.0 come plugin WASM gratuito, dichiarato «fino a 20× più veloce» (cifra del vendor, non riprodotta indipendentemente) (seconda mano) — [Windows Blog, Babylon.js 6.0](https://blogs.windows.com/windowsdeveloper/2023/04/20/part-1-announcing-babylon-js-6-0/)
- Pacchetto npm `@babylonjs/havok` con licenza **MIT** sul pacchetto, ma motore **closed source**; il team Babylon non dà supporto fuori da Babylon.js (seconda mano; npm ha risposto 403 al fetch) — [forum Babylon](https://forum.babylonjs.com/t/havok-with-babylon-js-license-free-to/59637); [depscope](https://depscope.dev/pkg/npm/@babylonjs/havok); [three.js forum](https://discourse.threejs.org/t/anyone-used-the-havok-physics-engine-for-three/53205)

**cannon-es, Ammo.js, Oimo.js**
- Il manuale three.js li indica come non più mantenuti (cannon-es «apparentemente», ultimo commit oltre un paio d'anni fa; Ammo.js idem; Oimo.js: l'autore consiglia `phy`); licenze: cannon-es e Oimo MIT, Ammo.js permissiva tipo zlib/MIT (seconda mano) — [three.js manual, physics](https://threejs.org/manual/en/physics.html); [PlayCanvas, alternative ad ammo.js](https://developer.playcanvas.com/user-manual/physics/ammo-alternatives/)
- Ammo.js ha problemi noti di CCD (seconda mano) — [abratabia](https://abratabia.com/game-physics/havok.php)

### Inferences
- Per una volata (centinaia–poche migliaia di blocchi convessi attivi per pochi secondi, poi a riposo) l'ordine di grandezza credibile nel browser, su desktop, è **qualche migliaio di corpi entro il budget di un frame** solo con SIMD e forse thread: l'unica misura browser trovata (2.500 corpi ≈ 10 ms a 1 thread) dice che a 60 fps (16,7 ms) restano pochi millisecondi per il resto. Su telefono va presunto molto meno (nessuna misura trovata).
- Il **sonno** dei corpi (sleeping) è il moltiplicatore decisivo per un cumulo: i blocchi a riposo escono dal solver. Non ho trovato misure browser «con/senza sleeping»: è un numero da misurare in casa.
- Il determinismo cross-platform reale nel browser lo promettono per iscritto solo Rapier (pacchetto deterministico) e Jolt (flag di build): utile se si vuole che due utenti vedano la **stessa** volata dagli stessi dati, senza registrare traiettorie.
- I thread WASM richiedono COOP/COEP (cross-origin isolation): su un hosting statico va verificato che le intestazioni si possano impostare.

### Gaps
- Nessun benchmark ufficiale browser per Rapier, Jolt.js, PhysX-WASM, Box2D-v3-WASM con N corpi a 60 fps, né con/senza sleeping.
- Costo prestazionale della build deterministica di Rapier: non dichiarato.
- Dati mobile (Android/iOS) per qualunque motore WASM: non trovati.
- Licenza testuale del file LICENSE di `@babylonjs/havok`: non letta (403).

---

## 2. Simulazione GPU di particelle e continui (WebGPU/WebGL): MPM, SPH, PBD, DEM

### Takeaway
Il metodo che oggi funziona meglio nel browser è **MLS-MPM su WebGPU**: niente ricerca dei vicini, ~100.000 particelle in tempo reale su GPU integrata e centinaia di migliaia su GPU discrete (cifre di demo, non benchmark). Per **materiale granulare** (cumulo con angolo di riposo) il riferimento scientifico è MPM con plasticità di Drucker-Prager; in WebGPU esiste un'implementazione ufficiale open source di **PB-MPM di Electronic Arts** (BSD-3, SIGGRAPH 2024), mentre il Drucker-Prager «classico» in WebGPU è solo in lavori di terzi non maturi. Nessuna fonte misura un angolo di riposo in un solver da browser.

### Cited Findings
- **Splash** (matsuoka-601): MLS-MPM 3D in WebGPU, pressione con equazione di Tait con γ=1 e rigidezza k più alta; **un solo substep per frame** (i progetti precedenti ne usavano due); resa *screen-space fluid rendering* con Narrow-Range Filter (Truong & Yuksel 2018) e ombre a ray marching nella griglia di densità; ramo `million` con ~**1,6 milioni** di particelle «vicino al limite di dimensione dei buffer»; l'autore dichiara «non ho fatto misure di tempo serie»; licenza **MIT** (letto) — [matsuoka-601/Splash](https://github.com/matsuoka-601/Splash)
- **WebGPU-Ocean** (stesso autore, MIT): MLS-MPM scelto perché «completamente libero dalla ricerca dei vicini», che era il collo di bottiglia della versione SPH; ~**100.000 particelle in tempo reale su iGPU** (AMD Ryzen 7 5825U); fino a ~300.000 su GPU di fascia media; preset 40.000–200.000; **500.000 particelle** su RTX 3060 Laptop nel browser (seconda mano: Codrops, 80.lv, CGWorld; codrops ha dato 403) — [80.lv](https://80.lv/articles/check-out-this-real-time-3d-fluid-simulation-implemented-in-webgpu); [CGWorld](https://cgworld.jp/flashnews/202501-matsuoka-601-LiquidSim.html); [Codrops](https://tympanus.net/codrops/2025/02/26/webgpu-fluid-simulations-high-performance-real-time-rendering/)
- **flow** (holtsetio): MLS-MPM in tempo reale con il `WebGPURenderer` di three.js (calcolo in TSL) (seconda mano) — [holtsetio/flow](https://github.com/holtsetio/flow)
- Demo MLS-MPM 3D d'acqua: ~144 fps (tetto del monitor) a **24.000 particelle** in Edge headless su GPU reale; non misurato su iGPU/mobile (seconda mano) — [lawn-gnome-panic PR #216](https://github.com/cstabnick/lawn-gnome-panic/pull/216)
- **PB-MPM** di Electronic Arts: implementazione WebGPU del «Position Based Material Point Method» (Chris Lewin, **ACM SIGGRAPH 2024**), licenza **BSD-3-Clause**; Firefox desktop non funziona; non pensata per mobile; nessuna cifra di particelle/prestazioni nel README; 283 stelle (letto) — [electronicarts/pbmpm](https://github.com/electronicarts/pbmpm)
- PB-MPM è descritto come tecnica per continui «liquidi, solidi elastici, **sabbia** e materiali visco-plastici» (seconda mano) — [deepwiki electronicarts/pbmpm](https://deepwiki.com/electronicarts/pbmpm)
- Riferimento scientifico per la sabbia: Klár et al., «Drucker-Prager Elastoplasticity for Sand Animation» (SIGGRAPH 2016), MPM con snervamento Drucker-Prager, sabbia che scorre e si ammucchia (es. clessidra) (seconda mano sul contenuto) — [PDF UC Davis](https://math.ucdavis.edu/~jteran/papers/KGPSJT16.pdf)
- Una PR del motore `rubble` aggiunge MLS-MPM sabbia con Drucker-Prager e nota che il cono di Klár coincide con Mohr-Coulomb **solo sul lato di compressione** — rilevante per tarare angolo d'attrito ↔ angolo di riposo (seconda mano) — [Glavin001/rubble PR #85](https://github.com/Glavin001/rubble/pull/85)
- `grain-cuda-sand`: 131.072 grani in WebGPU con solver position-based, **senza** modello continuo MPM (seconda mano) — [SamG-Coder/grain-cuda-sand](https://github.com/SamG-Coder/grain-cuda-sand)
- Simulazione granulare interattiva ad alta risoluzione (articolo 2023, non browser) come riferimento di metodo (seconda mano) — [arXiv 2308.01629](https://arxiv.org/html/2308.01629.pdf)

### Inferences
- Per **frammenti fini e materiale sciolto** (il «muck pile» minuto, non i blocchi grossi) l'MPM su WebGPU è la sola via credibile nel browser a decine/centinaia di migliaia di elementi; i blocchi grandi restano meglio come corpi rigidi su CPU. Un ibrido «blocchi rigidi + particelle granulari» non l'ho trovato già fatto in open source per il browser.
- Le cifre di particelle sono di **fluidi**: un modello granulare con plasticità aggiunge lavoro per particella (decomposizione e proiezione di plasticità), quindi i numeri reali per sabbia/roccia vanno presunti **inferiori** (deduzione, non misura).
- WebGPU è richiesto: Firefox desktop è indicato come non funzionante per PB-MPM; su mobile il supporto c'è ma l'esperienza è dichiarata povera.

### Gaps
- Nessuna misura pubblicata di angolo di riposo ottenuto in un solver da browser.
- Nessun benchmark DEM su GPU nel browser (sfere/poliedri con contatto) trovato.
- Taichi.js e SPH/PBF WebGPU con cifre: non approfonditi in questa tornata (budget di chiamate).
- Numeri su GPU mobile per MPM: assenti in tutte le fonti.

---

## 3. Distruzione: pre-frattura Voronoi, frattura a runtime, colla/giunti, attivazione dei pezzi

### Takeaway
Nel browser la strada praticabile è la **pre-frattura Voronoi** (o la frattura a runtime di pochi pezzi) con frammenti affidati al motore rigido. Esistono due librerie three.js open source: l'addon ufficiale **ConvexObjectBreaker** (solo geometrie convesse, demo con Ammo.js) e **three-pinata** (MIT, Voronoi 3D/2.5D, frattura da impatto, demo con Rapier, ottimale 10–50 frammenti). **NVIDIA Blast** (grafo di supporto, danno, chunk) è open source ma solo C++ nativo, senza port web trovato.

### Cited Findings
- **ConvexObjectBreaker** (three.js addon, `examples/jsm/misc/ConvexObjectBreaker.js`): suddivide un oggetto convesso in pezzi; demo ufficiale `physics_ammo_break` con Ammo.js; non trasferisce i materiali ai frammenti; accetta solo geometrie convesse (seconda mano) — [three.js docs](https://threejs.org/docs/pages/ConvexObjectBreaker.html); [forum three.js](https://discourse.threejs.org/t/texture-disappears-on-block-fragments/60239)
- La licenza specifica del file non è dichiarata a parte; three.js nel complesso è MIT (seconda mano, da verificare sul file) — [three.js docs](https://threejs.org/docs/pages/ConvexObjectBreaker.html)
- **three-pinata** (dgreenheck): licenza **MIT**; frattura Voronoi 3D o 2.5D, frattura semplice a piani (più veloce, meno qualità), frattura **attorno a un punto d'impatto**, rifrattura, taglio a piano, doppio materiale (facce esterne/interne), semi personalizzati; richiede mesh **chiuse (manifold)**; consigli: **10–50 frammenti** ottimale, 100+ «può rallentare su dispositivi lenti», modalità 2.5D «significativamente più veloce», `useApproximation` sopra ~50 frammenti (con possibili sovrapposizioni); suggerisce di **pre-fratturare** e tenere i frammenti nascosti per distruzione istantanea; demo con **Rapier**; ~458 stelle (letto) — [dgreenheck/three-pinata](https://github.com/dgreenheck/three-pinata)
- **NVIDIA Blast**: SDK di distruzione modulare «che sostituisce APEX destruction»; repo pubblico (~461 stelle, 330 commit), build Windows (VS2019) e Linux, estensioni PhysX opzionali; nessuna menzione di WASM/web; la licenza non compariva nell'estratto della pagina (letto) — [NVIDIAGameWorks/Blast](https://github.com/NVIDIAGameWorks/Blast)
- Licenza Blast: NVIDIA ha annunciato (nov. 2022) di rilasciare Blast «sotto la stessa licenza open source» di PhysX 5.1 / Flow 2.0, che è **BSD-3-Clause**; non confermato su un file LICENSE di Blast (seconda mano) — [CG Channel](https://www.cgchannel.com/2022/11/nvidia-open-sources-physx-5); [GamingOnLinux](https://www.gamingonlinux.com/2022/11/nvidia-physx-51-sdk-goes-open-source/page=1)
- Documentazione Blast 1.1 (struttura low-level NvBlast: asset, attori, chunk, grafo di supporto) (seconda mano) — [NVIDIA Blast docs](https://docs.nvidia.com/gameworks/content/gameworkslibrary/blast/1.1/api_docs/files/pagellapi.html); [Omniverse Blast SDK](https://docs.omniverse.nvidia.com/kit/docs/blast-sdk/latest/index.html)
- **tetrafract**: distruzione su GPU in three.js/WebGPU (TSL): shape matching su mesh tetraedrica da voxel, lattice shape matching 4×4×4, solver Jacobi con accelerazione di Chebyshev; materiali legno/vetro/**pietra che si sbriciola in polvere**/acciaio; richiede Chrome/Edge 113+ o Safari 18+; nessuna cifra di prestazioni; licenza del progetto **non dichiarata** (crediti a codice MIT); 0 stelle, 4 commit (letto) — [sh1ftmaker/tetrafract](https://github.com/sh1ftmaker/tetrafract)

### Inferences
- Il modello «Blast» (chunk legati da un grafo di supporto che si rompe sotto danno) è riproducibile nel browser con **giunti fissi** del motore rigido o, più economicamente, tenendo i frammenti **fusi in un corpo unico** finché non vengono «attivati» (dal tempo di detonazione del foro, nel nostro dominio). Questa è una deduzione di progetto, non una fonte.
- Il limite pratico dichiarato (10–50 frammenti per oggetto con frattura a runtime) suggerisce che per una volata intera la frattura va fatta **prima** (offline o al caricamento), non nell'istante dell'esplosione.
- voro++ (tassellazione Voronoi 3D) e Blender Cell Fracture sono gli strumenti offline citati nella domanda: **non verificati** in questa tornata (vedi Gaps).

### Gaps
- Licenza e uso di voro++ e dell'addon Blender Cell Fracture (GPL come Blender, presumibilmente): non verificati.
- File LICENSE di NVIDIA Blast: non letto.
- Strategie di LOD/attivazione dei chunk documentate da GDC/SIGGRAPH (es. Frostbite, Teardown): non raccolte.

---

## 4. Polvere e fumo in WebGL/WebGPU

### Takeaway
Le tecniche open source disponibili sono due: **ray marching volumetrico** su texture di rumore 3D (esempi ufficiali three.js WebGPU) e **billboard/sprite** con rumore procedurale come ripiego per mobile. Nessuna fonte fornisce tempi misurati su GPU mobile: tutte raccomandano pochi passi di marcia, risoluzione ridotta e filtraggio temporale.

### Cited Findings
- Esempio ufficiale three.js `webgpu_volume_perlin`: ray marching su texture di rumore Perlin 3D (seconda mano) — [three.js volume perlin](https://threejs.org/examples/webgpu_volume_perlin.html)
- Esempio ufficiale `webgpu_volume_lighting` con controlli di risoluzione, numero di passi e intensità del denoise, le leve principali del costo (seconda mano) — [three.js volume lighting](https://threejs.org/examples/webgpu_volume_lighting)
- Forum three.js: il ray marching «è costoso, e lo fai per pixel del passaggio di post-processing»; TAA sui volumetrici stabile in movimento e riduce molto il rumore (seconda mano) — [discourse three.js, Volumetric lighting in WebGPU](https://discourse.threejs.org/t/volumetric-lighting-in-webgpu/87959)
- THREE.Fire (WebGPU/TSL, rumore Perlin): suggerisce **10–15 passi su mobile** contro 20 di default (seconda mano) — [typeWolffo/THREE.Fire](https://github.com/typeWolffo/THREE.Fire)
- procedural-clouds-threejs: ray marching pieno su desktop WebGPU (Chrome/Edge 121+), **billboard con rumore procedurale su mobile** (seconda mano) — [CK42BB/procedural-clouds-threejs](https://github.com/CK42BB/procedural-clouds-threejs)
- Esempio di fumo 3D simulato su griglia e marciato su GPU (più pesante di un rumore puro) (seconda mano) — [three.js blocks, smoke 3D](https://www.threejs-blocks.com/examples/static/webgpu_simulation_smoke_3d/index.html)
- Sistemi di particelle per three.js (es. three-nebula, WebGL) come base per sprite di polvere (seconda mano) — [three-nebula](https://github.com/creativelifeform/three-nebula)

### Inferences
- Per una nube di polvere di volata la combinazione ragionevole è: **sprite morbidi** (soft particles, che sfumano dove intersecano il terreno usando il depth buffer) emessi dai frammenti e dai fori, più eventualmente un volume a ray marching a bassa risoluzione su desktop WebGPU. «Soft particles» come tecnica non è stata verificata con una fonte in questa tornata.

### Gaps
- Nessun tempo di frame misurato su GPU mobile per volumetrici o per migliaia di sprite trasparenti (overdraw).
- Fonte primaria sulle soft particles in three.js: non raccolta.

---

## 5. Progetti open source che già mostrano volate/esplosioni nel browser

### Takeaway
Non esiste (nelle ricerche fatte) un progetto open source che unisca **fisica di frammentazione credibile** e **resa 3D nel browser** per le volate di cava. Ci sono pezzi separati: un visualizzatore di volata da gradone in React Three Fiber con **spostamento sintetico dichiarato non fisico**, e una libreria JS di ingegneria delle volate senza resa grafica.

### Cited Findings
- **blast-viewer** (VioletN22), licenza **MIT**: volata da gradone in React Three Fiber; terreno da quote reali (SRTM ~30 m, Super Pit di Kalgoorlie) o sintetico; fori che sparano secondo i ritardi con timeline; frammenti colorati per spostamento o ritardo; contorno del corpo minerario prima/dopo; import di nuvole di punti in web worker; ripiego video se manca WebGL. **Nessuna fisica**: campo di spostamento con seme («not a physical blast model», «should not be used to plan or assess a blast»). Prestazioni: default ~**2.880 rocce** (3.000 istanze); a scala 4 **28.800 rocce** (29.100 istanze); Chromium headless su MacBook Apple Silicon: **59,4–59,8 fps medi, minimo 54–58**, 8–10 draw call, 110k–~678k triangoli; l'autore li chiama «un minimo, non un benchmark»; JS iniziale ~340 kB gzip; 0 stelle (letto) — [VioletN22/blast-viewer](https://github.com/VioletN22/blast-viewer)
- **blast-physics-js** (brentbuffham), licenza **MIT**: libreria npm per vibrazioni, danno, simulazione della detonazione, analisi del flyrock e movimento del cumulo, in browser e Node.js; **nessuna dipendenza di resa** (seconda mano) — [brentbuffham/blast-physics-js](https://github.com/brentbuffham/blast-physics-js)
- **tetrafract**: pietra che si sbriciola in polvere in WebGPU, non orientato al minerario (letto, vedi §3) — [sh1ftmaker/tetrafract](https://github.com/sh1ftmaker/tetrafract)
- blastmap: livello three.js di effetti di esplosione su mappa urbana, non frammentazione di roccia (seconda mano) — [miladtavakoli/blastmap PR #1](https://github.com/miladtavakoli/blastmap/pull/1)

### Inferences
- L'esempio blast-viewer mostra che la **resa** di decine di migliaia di frammenti istanziati a ~60 fps su un portatile recente non è il collo di bottiglia: lo è la **fisica** (che lì manca). Questo sposta il problema sul budget del motore rigido e sulla scelta di quali pezzi simulare davvero.
- Il ripiego «video pre-renderizzato se manca WebGL» di blast-viewer è un precedente utile per i dispositivi deboli.

### Gaps
- Nessuna verifica del contenuto fisico di blast-physics-js (modelli usati, validazione): letto solo il riassunto.
- Commerciali (non open source) di visualizzazione di volata nel browser: fuori perimetro e non cercati.
