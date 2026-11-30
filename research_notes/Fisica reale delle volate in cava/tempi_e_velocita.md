# Fisica reale di una volata a gradone in cava: tempi e velocità, dalla detonazione alla roccia ferma

> **Legenda delle marcature.** «**letto**» = ho aperto e letto il testo primario (per i PDF: estratto con `pdftotext` dal file scaricato da WebFetch, e citato a riga). «**seconda mano**» = viene da risultati di ricerca / estratti (snippet) di WebSearch, oppure da un abstract, senza il testo completo sotto gli occhi. «**dedotto**» = un mio calcolo o una mia inferenza a partire da numeri citati, mai un dato misurato.
>
> **Stato degli strumenti (misurato in questa ricerca, 30/11/2026).** `WebSearch` funziona. `WebFetch` **funziona su alcuni domini** (stacks.cdc.gov, 911metallurgist.com, mdpi.com, osti.gov, jsm.gig.eu, miningandblasting.wordpress.com) e restituisce **403** su altri (ausimm.com, oa.upm.es); su pure.unileoben.ac.at il PDF supera i 10 MB e non si scarica. Quindi i fatti di Chiappetta, Herrero et al. (El Aljibe), Worsey e del libro di Persson/Holmberg/Lee **non li ho letti in originale**: sono marcati seconda mano. Il libro di Persson/Holmberg/Lee, il Blasters' Handbook dell'ISEE, Hustrulid e Konya **non li ho trovati accessibili**: nessun numero qui viene da lì.
>
> **Fonti primarie effettivamente lette (le colonne portanti di queste note):**
> 1. **Stagg, M.S. (1987)**, *Influence of blast delay time on rock fragmentation: One-tenth scale tests*, Int. J. Surface Mining 1:215-222 (US Bureau of Mines) — [PDF CDC](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
> 2. **Onederra, I. & Esen, S.**, *Selection of inter-hole and inter-row timing for surface blasting – an approach based on burden relief analysis*, JKMRC, Univ. of Queensland (anno non stampato nella copia letta; cita lavori fino al 2003) — [PDF](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
> 3. **Quarry Academy 2005 – Blast Management** (dispense del corso, con casi reali: Ampang Quarry granito, Mt. Coot-tha Quarry; autore/organizzazione non stampati nel testo estratto) — [PDF su 911metallurgist](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
> 4. **Roth, J. (1979)**, *A Model for the Determination of Flyrock Range as a Function of Shot Conditions*, BuMines OFR 77-81 (Management Science Associates per il US Bureau of Mines) — [PDF CDC](https://stacks.cdc.gov/view/cdc/206583/cdc_206583_DS1.pdf).
> 5. Pagina 911metallurgist che riassume il metodo di ripresa ad alta velocità del US Bureau of Mines — [link](https://www.911metallurgist.com/blog/high-speed-camera-rock-blasting/).
> 6. MDPI Applied Sciences 14(11):4657 (2024), sull'effetto dei ritardi; riporta Stagg e altri — [link](https://www.mdpi.com/2076-3417/14/11/4657).

---

## 1. Le fasi e i loro tempi: dalla detonazione nel foro alla roccia ferma

### Takeaway
La volata è una catena di fenomeni su **tre ordini di grandezza di tempo**: **microsecondi–1 ms** per la detonazione e per l'onda d'urto che attraversa il burden (≈0,2 ms per metro di roccia sana); **pochi ms–decine di ms** per la fessurazione radiale e la pressurizzazione dei gas; **≈3–18 ms per metro di burden** (tipico ≈5,5 ms/m) prima che la parete si stacchi e cominci a muoversi; **decine–centinaia di ms** per l'espansione della fila; **secondi** per il volo, l'impatto e l'assestamento. Una volata di produzione dura nel complesso **circa 1–2 s di innesco/movimento principale** e **qualche secondo** perché il cumulo si fermi.

### Cited Findings

**Fase 0 — Detonazione nel foro (VOD)**
- ANFO in foro: VOD misurata **3.660 m/s** (senza tappo) e **3.666 m/s** (con tappo Vari-Stem™) in una prova documentata; granito di Ampang, gradone **18 m**, fori **Ø89 mm**, maglia **3×3 m²**, **70 kg ANFO + 5 kg emulsione** per foro, consumo specifico **0,46 kg/m³ in banco** — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Nella stessa dispensa compaiono VOD misurate in fori diversi di **3.921–4.650 m/s**, e un foro a **670 m/s** (detonazione degradata) — **letto** (valori leggibili in figura, senza la didascalia completa) — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- WRANFO (ANFO con emulsione) in Ø241 mm: VOD ideale **5.829 m/s**, confinata **5.029 m/s**; emulsione pompata (densità 1,18 g/cm³): VOD ideale **5.438 m/s**, confinata stimata **4.916 m/s** — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Emulsione in foro Ø76 mm, 30 kg/foro: VOD nominale **5.200 m/s** — **letto** (riassunto della pagina) — [MDPI 2024](https://www.mdpi.com/2076-3417/14/11/4657).
- In scala ridotta (dolomite, fori piccoli) la detonazione dal fondo è stata presa a **8.000 ft/s (≈2.440 m/s)** e il tempo di detonazione della carica a **0,42 ms** — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).

**Fase 1 — Onda d'urto/onda P fino alla faccia libera**
- Dolomite della prova Stagg (Jefferson City Formation, Rolla, Missouri): velocità delle onde di compressione e di taglio **14.800 ft/s (≈4.510 m/s)** e **8.100 ft/s (≈2.470 m/s)**; nelle figure dei segnali compare anche un'onda P misurata a **10.300 ft/s (≈3.140 m/s)** — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- Esempio del Bureau of Mines: con velocità di propagazione **18.000 ft/s** e burden **10 ft**, la roccia alla faccia libera si rompe e comincia a muoversi in **≈0,7 ms** (calcolo di progetto della ripresa, non una misura) — **letto** — [911metallurgist / BuMines](https://www.911metallurgist.com/blog/high-speed-camera-rock-blasting/).
- Atlas Powder: l'onda di compressione impiega **≈1 ms per attraversare 4,6 m (15 ft)** di burden — **seconda mano** — [ricerca su Chiappetta/OneMine, risultato di WebSearch](https://onemine.org/documents/the-use-of-high-speed-motion-picture-photography-in-blast-evaluation-and-design).
- La fase dell'onda d'urto dura «da qualche centinaio di microsecondi» in su; la pressione nel foro raggiunge quasi il massimo «in un paio di millisecondi» — **seconda mano** (snippet, fonte esatta non identificata con certezza fra quelle elencate: [Springer RMRE 2020](https://link.springer.com/doi/10.1007/s00603-020-02300-2), [MDPI 13/1/85](https://www.mdpi.com/2076-3417/13/1/85), [Southampton](https://eprints.soton.ac.uk/460993/1/340804.pdf)).

**Fase 2 — Fessurazione radiale**
- Le fratture radiali si propagano a velocità **fino a scendere al 12% della velocità dell'onda P** (Holloway 1980, citato) — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- La zona frantumata attorno al foro si estende entro **≈40 raggi di carica** — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- Tempo di fessurazione «lungo la fila» (split-along-row): **t_split ≈ 1 + S/(0,38·Cp)** ms (S spaziatura in mm se Cp in m/s; nell'esempio S = 4,0 m, Cp = 5.000 m/s → **3,1 ms**, cioè **0,78 ms/m**) — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Stagg: perché la fessurazione attorno al foro sia completa prima che parta il foro vicino servono **≈0,9 ms, cioè 0,7 ms/ft (≈2,3 ms/m)** di burden (velocità di sviluppo delle fessure 1.800 ft/s nei primi 10 pollici + 0,42 ms di detonazione) — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).

**Fase 3 — Gas: pressurizzazione e sfogo**
- Velocità dei gas che penetrano nelle fratture vicino al foro: **1.800–2.700 ft/s (≈550–820 m/s)**, misurata con sensori di pressione; più lontano, **146 ft/s (≈45 m/s)** in una prova, e **50 ft/s (≈15 m/s)** assunti per gli ultimi 11 pollici — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- «La fessurazione potenziata dura finché il gas resta confinato»; le velocità dei gas nella roccia indicano che il processo dura **fino a ≈20 ms, cioè ≈16 ms/ft (≈52 ms/m)** di burden (con angolo di rottura 45°) — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- In prove su modello, velocità di penetrazione dei gas nelle fessure radiali **196–279 m/s** — **seconda mano** — [Springer RMRE 2020](https://link.springer.com/doi/10.1007/s00603-020-02300-2).
- Borraggio: tempo al primo movimento del borraggio **2,3 ms** senza tappo e **5,3 ms** con tappo Vari-Stem™; velocità del borraggio espulso **482 m/s** contro **281 m/s** — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Con un tappo di borraggio, «tempo di ritenzione dei gas» **12,75 ms**, il 216% in più del solo borraggio — **seconda mano** — [Rock Products 2011](https://rock.epubxp.com/i/43707/29).

**Fase 4 — Rigonfiamento e distacco della parete (tempo di risposta)**
- Definizione: tempo di risposta minimo (Tmin) = tempo fra la detonazione e il movimento della massa del burden; dipende da massa del burden, esplosivo e risposta dinamica del materiale. «In condizioni di superficie l'inizio del movimento può andare da **pochi millisecondi a centinaia di millisecondi** a seconda del materiale» — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Regola di dispensa: **t_wall ≈ 5,5·B ms** (B in m), con **intervallo 3–18 ms/m**. Esempio Mt. Coot-tha (B = 3,5 m): parete in movimento a **19,3 ms** — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Grafico «primo movimento del gradone dopo la detonazione» per sette ambienti (fosfato Ø165, copertura di carbone Ø270, antracite Ø102, ferro Ø381, granito Ø102, gneiss granitico Ø76 e Ø251): t_wall da **≈10 a ≈200 ms** per burden da **1 a 15 m**, più alto nelle rocce «meno rigide», e una zona «wall blowouts» (sfondamenti) ai valori bassi — **letto** (valori letti sugli assi del grafico, non tabulati) — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Misura: anelli in kimberlite (TKB), fori Ø102 mm, burden 3,6 m, emulsione: Tmin **≈30 ms** (Guest et al. 1995, Vassie 1991); il modello stima **22–33 ms** (più probabile **27 ms**) — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Caso di progetto: B = 8 m, S = 9 m, Ø241 mm, WRANFO, Vp roccia 2.902 m/s, rigidezza 3,2 GPa → Tmin stimato **57–86 ms**, più probabile **71 ms** — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- El Aljibe (Spagna), tre volate riprese a **2.000 fotogrammi/s**: tempi di risposta **0,7–21,7 ms**, velocità iniziali **4–17 m/s**; un modello analitico spiega ≈87% della variabilità — **seconda mano** (abstract) — [Herrero, Sanchidrián, Gómez, Segarra – OneMine](https://onemine.org/documents/modeling-of-rock-fragments-trajectories-ejected-from-blasting-based-on-high-speed-video-analysis).
- Tesi di Leoben sulla stessa cava: tempo di risposta della parete **23–25 ms** nella volata misurata, e relazione lineare **negativa** e significativa fra burden e tempo di risposta — **seconda mano** (snippet; il segno negativo contraddice tutte le altre fonti e non l'ho potuto verificare: PDF >10 MB) — [Franco García 2022, Montanuniversität Leoben](https://pure.unileoben.ac.at/ws/portalfiles/portal/8834015/AC16513053.pdf).
- Documento di provenienza incerta: rigonfiamento del piano del gradone **1–60 ms**, movimento dei burden **5–150 ms** dopo la detonazione — **seconda mano**, fonte debole — [Scribd «Uso do tampão – Open Pit»](https://www.scribd.com/document/574827560/Uso-Do-Tampao-Open-Pit).

**Fase 5 — Espansione della fila e volo**
- Tempo di espansione della fila (100% di sfogo del burden): **t_row_expansion ≈ 0,25·B·1000/v_wall** ms. Esempio Mt. Coot-tha: B = 3,5 m, v_wall = 15,7 m/s → **55,7 ms**; sfogo completo della prima fila a **19,3 + 55,7 = 75,0 ms** (= **21,4 ms/m**) — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).

**Fase 6 — Durata totale**
- Una volata di produzione dura «in media **1–2 secondi**»: da qualche centinaio di microsecondi (onde), a decine di millisecondi (detonazione dei singoli fori con i ritardi), a **qualche secondo** (distribuzione dei frammenti nel cumulo) — **seconda mano** (snippet di uno studio sul bacino di Jharia) — [Jharia, AMiner](https://www.aminer.cn/pub/56d8146cdabfae2eee67d758/blast-evaluation-using-high-speed-video-camera-a-case-study-in-jharia).
- Chiappetta: le volate di produzione durano «tipicamente meno di due secondi», il che richiede una base dei tempi estesa per la ripresa — **seconda mano** (abstract) — [Chiappetta, OneMine](https://onemine.org/documents/the-use-of-high-speed-motion-picture-photography-in-blast-evaluation-and-design).
- In una delle figure della Quarry Academy il profilo di spostamento della parete (granodiorite Ø251, fila per fila) porta etichette fino a **1.050 ms** — **letto** (lettura di un grafico, senza didascalia esplicita) — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).

### Inferences
- **dedotto** — Con onda P di 3.000–6.000 m/s (le misure di Stagg danno 3.140–4.510 m/s in dolomite), l'onda attraversa **1 m di burden in 0,17–0,33 ms**; un burden di 3–4 m in **≈0,5–1,3 ms**. Il primo movimento visibile della faccia arriva invece a **≈5,5 ms/m** (3–18): cioè **15–50 volte dopo** il passaggio dell'onda. Il movimento non è dato dall'onda: è dato dai gas che lavorano nelle fratture.
- **dedotto** — Una cronologia tipo per un foro in calcare, B = 3,5 m, Ø89–102 mm, gradone 15 m (ordini di grandezza, NON una misura unica):
  - 0 ms: innesco; la detonazione percorre la colonna a 3.500–5.500 m/s → 10 m di carica in **≈2–3 ms**;
  - 0,6–1,2 ms: l'onda P arriva alla faccia libera e si riflette in trazione (spalling superficiale);
  - 1–3 ms: fratture radiali (velocità ≤ ~0,12–0,4·Vp) e pressurizzazione dei gas; 2–5 ms: il borraggio comincia a muoversi;
  - ≈3 ms: frattura «lungo la fila» fra fori vicini (t_split);
  - **≈10–60 ms** (tipico ≈20 ms): la parete si stacca e parte (t_wall ≈ 5,5·B);
  - ≈20–75 ms: la fila accelera fino alla velocità di regime (10–25 m/s) e si espande; finisce lo sfogo del burden;
  - poi: il resto della volata scatta secondo la sequenza (con 25–42 ms fra fori e 65–150 ms fra file, una volata di decine di fori dura **centinaia di ms–≈1 s** solo di innesco);
  - **volo**: da metà gradone (7,5 m) un blocco che parte orizzontale cade in √(2·7,5/9,81) ≈ **1,2 s**, percorrendo ≈18–25 m a 15–20 m/s;
  - **impatto, rotolamento, assestamento**: altri ≈1–2 s (non misurato: vedi lacune).
  - Ultimo foro + volo + assestamento → roccia ferma **≈2–4 s dopo il primo foro**. Coerente con «1–2 s» per la parte principale e «qualche secondo» per il cumulo.

### Gaps
- Nessuna misura **letta** del tempo fra l'impatto al suolo e l'arresto completo del cumulo (rotolamento/assestamento). Il «qualche secondo» viene solo da uno snippet.
- Il tempo di picco della pressione nel foro e la durata della fase gassosa in produzione (non in scala ridotta) non li ho trovati in un testo primario.
- Non ho letto Chiappetta in originale (OneMine è a pagamento), né Persson/Holmberg/Lee, Hustrulid, Konya o il Blasters' Handbook.

---

## 2. Velocità della faccia: valori misurati e da che cosa dipendono

### Takeaway
La velocità media con cui la faccia del gradone parte è tipicamente **15–20 m/s, con un intervallo misurato di circa 4–25 m/s**. Le schegge proiettate (flyrock) vanno molto più veloci: **20–100+ m/s**. La velocità cresce con il rapporto fra carica e massa di roccia (consumo specifico): in un modello tipo Gurney, **il quadrato della velocità cresce linearmente con il rapporto carica/massa** oltre una soglia. Il borraggio e lo sfogo dei gas la riducono.

### Cited Findings
- Velocità media di partenza della parete **v_wall ≈ 15–20 m/s (intervallo 6–25 m/s)**; «influisce sia sulla frammentazione sia sul lancio» — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Due profili di spostamento misurati: **anortosite, Ø311 mm, Slurrit 110/116, sequenza a V → v_wall = 8 m/s**; **granodiorite, Ø251 mm, stesso esplosivo, fila per fila → v_wall = 23 m/s** — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- El Aljibe: velocità iniziali dei frammenti della faccia **4–17 m/s** — **seconda mano** — [Herrero et al., OneMine](https://onemine.org/documents/modeling-of-rock-fragments-trajectories-ejected-from-blasting-based-on-high-speed-video-analysis).
- Velocità del burden tipiche **≈2–40 m/s** (fonte legata ad Atlas Powder, scansione di cattiva qualità) — **seconda mano** — [Scribd «Uso do tampão»](https://www.scribd.com/document/574827560/Uso-Do-Tampao-Open-Pit).
- Bacino di Jharia (carbone): la frammentazione migliore si aveva con velocità del burden **intorno a 6 m/s** — **seconda mano** — [Jharia, AMiner](https://www.aminer.cn/pub/56d8146cdabfae2eee67d758/blast-evaluation-using-high-speed-video-camera-a-case-study-in-jharia).
- Flyrock da facce verticali, misure raccolte dal Bureau of Mines: **ANFO in calcare, velocità osservate 21–104 m/s** (fra cui 58–79, 38–47 e 98–109 m/s come intervalli misurati); granito con ANFO **45 m/s (37–52)**; TNT in basalto **≈100 m/s** — **letto** (tabelle del rapporto; sono velocità di schegge, non della massa della faccia) — [Roth 1979, BuMines OFR 77-81](https://stacks.cdc.gov/view/cdc/206583/cdc_206583_DS1.pdf).
- Modello tipo Gurney calibrato su quelle misure: **dolomite e calcare u₀² = 3·10⁶·(c/m) − 200 (m/s)²** (7 punti); **granito u₀² = 3,487·10⁶·(c/m) − 584 (m/s)²** (17 punti, r = 0,999), con c/m = rapporto massa di carica / massa di roccia rotta; per c/m molto bassi il modello predice velocità zero mentre si osservano piccole velocità, attribuite allo spalling — **letto** — [Roth 1979](https://stacks.cdc.gov/view/cdc/206583/cdc_206583_DS1.pdf).
- Spostamenti e velocità della faccia **maggiori di fronte alla parte carica** del foro che di fronte alla parte con camera d'aria/deck — **letto** (senza valori) — [911metallurgist / BuMines](https://www.911metallurgist.com/blog/high-speed-camera-rock-blasting/).
- Relazione **fortemente inversa fra espulsione del borraggio e movimento della faccia** (prove su piccolo gradone in dolomite, solo il borraggio variava) — **seconda mano** (abstract) — [Worsey 1990, ISEE, OneMine](https://onemine.org/documents/experimental-data-indicating-a-direct-link-between-the-rate-of-stemming-ejection-and-the-degree-of-rock-face-movement-in-bench-blasting).
- Regressioni sulla velocità del burden misurata con telecamera veloce: i fattori più influenti sono **rapporto di borraggio (STR), carica totale (TEC) e numero di fori (NH)**; tendenze: potenza per NH e TEC, esponenziale per la carica per foro, **logaritmica per il borraggio**, quadratica per il rapporto di rigidezza; modello non lineare R² = 0,959 — **letto** (solo abstract) — [Journal of Sustainable Mining vol. 25 n. 2](https://jsm.gig.eu/journal-of-sustainable-mining/vol25/iss2/6).
- Bureau of Mines, 14 siti filmati (fori 75 e 150 mm): fattori chiave per il flyrock **altezza del borraggio, sfogo del burden, geologia e sovrascavo** — **letto** (abstract) — [Kopp 1994, OSTI](https://www.osti.gov/biblio/433678).
- ANFO contro emulsione: miscela **60/40 emulsione/ANFO** con la maggiore energia di spinta (heave) e il lancio più lungo; larghezza del cumulo e lancio fortemente legati al consumo specifico e all'energia di spinta — **seconda mano** — [FragBlast 2015, Scribd](https://www.scribd.com/document/507609739/FragBlast-2015).
- In un brevetto sull'ANFO la velocità della faccia e del rigonfiamento del piano è misurata con mire su faccia, piano e fondo; riprese a **fino a 400 fotogrammi/s (uno ogni 2,5 ms)** — **seconda mano** — [US 5589660](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5589660).

### Inferences
- **dedotto** — Dalla formula di Roth per il calcare, la velocità ha una **soglia**: sotto c/m ≈ 200/3·10⁶ ≈ 6,7·10⁻⁵ (cioè ≈0,07 g di esplosivo per kg di roccia, ≈0,18 kg/m³ con densità 2,6 t/m³) non c'è lancio. A 0,46 kg/m³ (Ampang) c/m ≈ 1,8·10⁻⁴ → u₀ ≈ √(530 − 200) ≈ **18 m/s**: coerente con i 15–20 m/s della dispensa. Raddoppiando a 0,92 kg/m³ → ≈ **29 m/s**. ⚠️ In Roth la massa m è quella della roccia rotta davanti alla carica, calcolata con un angolo di rottura (45° se non noto): usarla come consumo specifico dell'intera volata è una mia semplificazione. Cioè la velocità **non** cresce in proporzione al consumo specifico: cresce come la radice dell'eccesso sopra la soglia. Attenzione: la formula è calibrata su **flyrock**, quindi sovrastima la velocità media della massa.
- **dedotto** — Gli 8 m/s contro 23 m/s della Quarry Academy mostrano che, a parità di esplosivo e diametro, roccia e sequenza (a V contro fila per fila) possono cambiare la velocità della faccia di un fattore **≈3**.
- **dedotto** — Il profilo lungo l'altezza: tutte le fonti lette dicono che la faccia va più veloce **davanti alla colonna carica** e più piano davanti al borraggio/deck. Dove il borraggio cede presto (2,3 ms senza tappo), i gas sfogano verso l'alto e la parte alta del gradone perde spinta. Non ho un valore numerico al piede contro la cresta.

### Gaps
- **Nessun profilo numerico letto piede/metà/cresta** della velocità della faccia. Il dettaglio sta probabilmente in Chiappetta, Worsey e Herrero (tutti a pagamento su OneMine).
- **Nessun confronto misurato ANFO contro emulsione a parità di geometria** trovato in un testo primario.
- Nessuna curva letta velocità della faccia contro burden, contro lunghezza del borraggio o contro tipo di roccia con numeri, a parte le tendenze dell'abstract JSM.
- La dipendenza dal consumo specifico (kg/m³) è stata ricavata solo dal modello di Roth, calibrato sul flyrock.

---

## 3. Storie temporali misurate: quando parte la faccia, quando ha il picco, come rallenta

### Takeaway
La faccia **parte dopo un tempo di risposta di ≈3–18 ms per metro di burden** (pochi ms per burden piccoli e rocce rigide; 50–100+ ms per burden grandi e materiali poco rigidi), raggiunge la velocità di regime in **qualche decina di ms** durante l'espansione della fila e poi è essenzialmente in **volo balistico**. Non ho trovato una curva velocità–tempo letta in originale con il picco e la decelerazione misurati.

### Cited Findings
- Tmin dipende fortemente dalla geometria (burden e diametro), dalla rigidezza della roccia e dall'interazione esplosivo/roccia. Modello empirico su **19 casi** a scala reale: **Tmin = (K_mass·ERI)^a · (B/d · 1/(K_mass·ERI))^b**, con **a = 2,408 e b = 1,465**, valido per **B/d = 12–45**, fori accoppiati e ben borrati; Tmin riferito al **centro della carica** — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- In generale (ma non sempre) Tmin si riduce con **burden più piccoli, esplosivi più energetici o tutt'e due** — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Il grafico di Chiappetta (1998) riprodotto nel paper: Tmin fra **≈0 e ≈120 ms** per B/d da **0 a 80**, con curve diverse per copertura, ferro, fosfato, granito e carbone — **letto** (lettura degli assi) — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- t_wall ≈ 5,5·B ms (3–18 ms/m); poi espansione della fila per ≈0,25·B·1000/v_wall ms — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- La risposta della faccia «dura solo pochi millisecondi» ed è così breve, alla frequenza di ripresa usata, da essere **difficile da vedere a occhio**; per questo è ricavata adattando le traiettorie — **seconda mano** — [Herrero et al., OneMine](https://onemine.org/documents/modeling-of-rock-fragments-trajectories-ejected-from-blasting-based-on-high-speed-video-analysis).
- Per vedere il movimento iniziale serve risoluzione: con obiettivo da 25 mm a 500 ft il tempo minimo risolvibile è **20 ms** (troppo grossolano), con 152 mm a 100 ft scende a **0,7 ms**; le cineprese del Bureau of Mines lavoravano a **1.000–3.200 fotogrammi/s** — **letto** — [911metallurgist / BuMines](https://www.911metallurgist.com/blog/high-speed-camera-rock-blasting/).
- La velocità del burden è definita come **velocità media della massa rocciosa dopo il distacco** dalla roccia in posto — **seconda mano** — [SlideShare](https://fr2.slideshare.net/romilmishra940/measurement-of-burden-velocity-by-high-speed-video-camerapptx).

### Inferences
- **dedotto** — Ms per metro di burden dai casi letti: TKB **30 ms / 3,6 m ≈ 8,3 ms/m**; caso WRANFO **71 ms / 8 m ≈ 8,9 ms/m**; Mt. Coot-tha **5,5 ms/m**. Sono tutti dentro i 3–18 ms/m della Quarry Academy.
- **dedotto** — Dopo l'espansione della fila (decine di ms) il moto è dominato dalla gravità: decelerazione orizzontale trascurabile fino all'impatto, poi collisioni fra blocchi. La «decelerazione» che si vede nei video è quindi soprattutto **impatto e collisione**, non resistenza dell'aria.

### Gaps
- Nessuna **curva spostamento–tempo** letta in originale con il tempo di picco della velocità. I profili della Quarry Academy hanno etichette numeriche (es. 158, 285, 454, 616, 886, 1286 e 433–867, 1050 ms) che sembrano tempi in ms lungo gli spostamenti, ma la didascalia non è leggibile nel testo estratto: **non le uso come misure**.

---

## 4. Ritardi fra fori e fra file (ms/m di burden): effetto sul movimento e sulla frammentazione

### Takeaway
I ritardi si progettano **in ms per metro di burden** confrontandoli con il tempo di risposta della faccia. **Fra fori della stessa fila: ≤ Tmin** (≈3–8 ms/m), così le cariche collaborano alla rottura. **Fra file: 1,5–3 volte Tmin** (≈12–36 ms/m), così la fila davanti ha il tempo di spostarsi e quella dietro trova sfogo. Con ritardi troppo corti (<≈1 ms/ft, ≈3 ms/m) le cariche fanno un pre-taglio e la frammentazione è grossa; con ritardi troppo lunghi (>≈17–24 ms/ft, ≈56–79 ms/m) ogni foro lavora da solo.

### Cited Findings
- Stagg, scala 1:10 in dolomite: gradone 45 pollici (≈1,14 m), burden **15 pollici (0,38 m)**, spaziature 21 e 30 pollici, 18 volate a fila singola, ritardi **0–45 ms = 0–36 ms/ft**. Frammentazione più fine fra **1 e 17 ms/ft (≈3,3–56 ms/m)**; grossa sotto **1 ms/ft** (condizioni vicine al pre-taglio) e oltre **17 ms/ft** (cariche indipendenti), con dimensione media cresciuta del **20–50%** oltre 17 ms/ft; oltre **24 ms/ft (≈79 ms/m)** i fori si comportano come colpi singoli — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- Nella finestra ottimale le deformazioni dell'onda d'urto di un foro **interagivano con le deformazioni più lunghe dovute ai gas** dei fori precedenti — **letto** — [Stagg 1987](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf).
- Regole della letteratura riportate: **Bauer 5–7 ms/m** (fori 38–311 mm); **Bergman et al. 3–6 ms/m**; **Fadeev et al. 4–8 ms/m**; **Konya & Walter 6–7, 4–5, 3–4 ms/m** per rocce di resistenza bassa, media, alta — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Criterio di Chiappetta (1998): ritardo fra fori **≤ Tmin** per migliorare rottura e frammentazione; ritardo fra file **1,5–3,0 volte Tmin** per massimizzare lo spostamento e/o avere un cumulo sciolto — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Caso di progetto (B = 8 m, Tmin = 71 ms): disegno 1 «regola del pollice» 6–7 ms/m di spaziatura → **42 ms fra fori, 65 ms fra file**; disegno 2 su Tmin → **65 ms fra fori (0,9·Tmin), 150 ms fra file (≈2·Tmin)**; ritardi in foro **500 ms**; dispersione dei ritardi simulata al **4%** — **letto** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf).
- Finestre della Quarry Academy: frammentazione **1–3 ms/m** (limite basso, t_split) → **4–16 ms/m** (limite alto, t_wall); sfogo fra file **4–16 ms/m** (limite basso) con tempo di espansione **12–20 ms/m** e limite alto **16–36 ms/m**; sfogo lungo la spaziatura da 4–16 ms/m in su, ma «ritardi di spaziatura crescenti danno più fuori misura e meno lancio» — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Esempio Mt. Coot-tha: per la frammentazione la seconda fila deve partire **prima di 19,3 ms (5,5 ms/m)**; per lo sfogo completo del burden **a circa 75 ms (21,4 ms/m)** — **letto** — [Quarry Academy 2005](https://www.911metallurgist.com/wp-content/uploads/2015/01/Blast-Management.pdf).
- Il tempo di movimento del burden è usato come guida per i ritardi; i ritardi fra fori dovrebbero essere più corti di quel tempo — **seconda mano** (abstract) — [Sellers et al., EXPLO 2007, AusIMM](https://www.ausimm.com/publications/conference-proceedings/explo-2007/burden-movement-experiments-using-the-hybrid-stress-blasting-model-hsbm/) (la pagina risponde 403).
- Lo sfogo «migliore» è considerato fra **5 e 40 ms/m** di burden — **seconda mano** — [Quarry Magazine 2012](https://www.quarrymagazine.com/2012/01/02/a-few-timing-concepts/).
- Una regola più vecchia, da brevetto: intervallo ottimo **≈1/3–1,5 ms per piede** di burden efficace (≈1–5 ms/m) — **seconda mano** — [US 5148176](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5148176).
- A scala reale (miniera sperimentale dell'Università di São Paulo, gradone ≈9 m, Ø76 mm, 30 kg di emulsione per foro, **42 ms fra fori**): aumentando i ritardi per tonnellata da 0,0025 a 0,008 il P80 scende di **≈25%** (≈450 → 360 mm); passando da 2 a 6 fori simultanei a 2 m di spaziatura i fini raddoppiano (≈10% → 20%) — **letto** (riassunto della pagina) — [MDPI 2024](https://www.mdpi.com/2076-3417/14/11/4657).
- Ritardi in **microsecondi** fra fori (modelli in granito): un ritardo «ottimo» di **0,2 ms** ha ridotto la dimensione mediana del **≈14,5%** rispetto alla detonazione simultanea; a scala reale con detonatori elettronici i ritardi corti hanno migliorato la dimensione media del **45,6%** — **letto** (come riportati dalla rassegna MDPI, non dalle fonti originali) — [MDPI 2024](https://www.mdpi.com/2076-3417/14/11/4657).
- Rossmanith ha studiato l'interazione delle onde fra due fori vicini (diagrammi di Lagrange) e sostenuto che sovrapporre le onde con ritardi brevissimi migliora la frammentazione; uno studio numerico successivo ha trovato l'interazione **non abbastanza significativa** — **seconda mano** — [Springer RMRE 2020](https://link.springer.com/doi/10.1007/s00603-020-02300-2).

### Inferences
- **dedotto** — Le fonti concordano su un quadro unico: **il movimento della faccia (t_wall ≈ 5,5 ms/m) separa i due regimi**. Sotto quel tempo il foro successivo spara su una roccia ancora ferma e pressurizzata (cooperazione nella rottura); sopra quel tempo spara su una faccia già in moto (sfogo, lancio). Le file si muovono **come un blocco** se il ritardo fra file è ≲ t_wall, **separate** se è ≳ t_wall + espansione (≈12–36 ms/m).
- **dedotto** — Per B = 3,5 m: fra fori ≈ 10–25 ms; fra file ≈ 40–125 ms. Per B = 8 m le stesse regole danno i 42–65 ms e i 65–150 ms del caso letto.
- **dedotto** — Il conflitto apparente fra «0,2 ms ottimi» (modelli, onde che si sovrappongono) e «3–56 ms/m ottimi» (Stagg, gas) è un conflitto di meccanismo, non di numeri: nei microsecondi si gioca sull'onda, nei millisecondi sui gas. Il dibattito (Rossmanith contro gli studi numerici) è aperto.

### Gaps
- Nessuna misura letta con video ad alta velocità che mostri **quantitativamente** due file che si muovono «a blocco» contro «separate» al variare del ritardo.
- Le misure di Stagg sono in **scala 1:10** (burden 0,38 m): la trasposizione a scala reale in ms/m è un'assunzione dichiarata dall'autore stesso (prove «geometricamente proporzionali»), non una misura a scala reale.
