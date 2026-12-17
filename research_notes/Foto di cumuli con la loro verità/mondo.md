# Foto di cumuli con la loro verità — la metà sul mondo

*Ricerca del 17/12/2026. Solo il mondo: nessun file di nessun repository è stato aperto.
Strumenti: `WebSearch` e `WebFetch` (più `pdftotext` in locale sui PDF scaricati da `WebFetch`).*

**Domanda.** Esistono insiemi di dati PUBBLICI e scaricabili di foto di cumuli di roccia
abbattuta con esplosivo, accompagnate dalla VERITÀ di misura — curva granulometrica da
vagliatura, oppure contorni dei blocchi tracciati a mano — utili per tarare e provare una
misura della pezzatura da foto?

**Marcature.** [letto] = pagina primaria aperta e letta · [seconda mano] = solo da risultati
di ricerca o da citazioni · [dedotto] = ragionamento mio. Le licenze sono riportate solo se
[letto]; dove non si è potuta aprire la pagina, è scritto.

---

## La risposta in tre righe

1. **Foto di cava vera + curva da VAGLIO, pubbliche: ZERO trovate.** Chi ha le due cose
   insieme (Bamford/Toronto, Sanchidrián/UPM su El Aljibe, Latham/Lu) non le ha pubblicate.
2. **Foto di cava vera + contorni tracciati a mano, pubbliche e con licenza che permette anche
   l'uso commerciale: DUE** — entrambe dello stesso gruppo (Ural Federal University,
   Ronkin e Reshetnikov), entrambe **CC BY 4.0**, entrambe senza scala misurata né vaglio.
3. **Foto + vaglio vero, pubbliche, esistono solo per materiali NON di cava** (aggregati da
   calcestruzzo 0–32 mm, terreni), e la più vicina è **non commerciale** (CC BY-NC 3.0).

---

## Tabella riassuntiva

| # | Nome | Chi | Che cosa è fotografato | Verità | Immagini · risoluzione | Licenza | Uso commerciale | Come si scarica |
|---|---|---|---|---|---|---|---|---|
| 1 | **benchmark for rock blasting** (v2) | Ronkin, Reshetnikov — Ural Federal University | cava vera: cumulo, carico, camion/vagoni, nastro (Russia; calcare, granito frantumato 40–70 mm, roccia asbestifera) | **maschere poligonali** (COCO); a mano solo in 2 sottoinsiemi su 7, il resto SAM o Mask R-CNN ripulito | conteggio non dichiarato; 7 zip, ~7,5 GB; camera 5 MP in grigio | **CC BY 4.0** [letto] | sì, con citazione [dedotto dalla licenza] | diretto, Mendeley Data |
| 2 | **openpits asbestos** (v3) | Ronkin, Reshetnikov, Zyuzin — Ural Federal University | cava vera a cielo aperto, roccia abbattuta (Bazhenovskoye, Asbest, Russia) | **maschere di istanza tracciate a mano** (CVAT, COCO), 20–80 blocchi per foto | **220** · 2592×2048, grigio NIR | **CC BY 4.0** [letto] | sì, con citazione [dedotto dalla licenza] | diretto, Mendeley Data |
| 3 | **Asbest veins in the open pit conditions** | stesso gruppo (6 autori) | blocchi in cava a cielo aperto, con vene d'amianto | maschere di istanza a mano (CVAT, COCO) — pensate per le **vene**, non per la pezzatura | **1.660** · 2592×2048 | **CC BY 4.0** [letto] | sì [dedotto] | diretto, Mendeley Data |
| 4 | **fragmented rocks by blasting** | H. Yaghoobi — Shahid Bahonar Univ. (Iran) | cava vera: volate della miniera di ferro Gole-Gohar | **nessuna nei file**; nell'articolo la verità era **Split-Desktop in modo manuale** (F10…F100) [seconda mano] | **226** · ~0,2–1,6 MB l'una, risoluzione non dichiarata | **CC BY 4.0** [letto] | sì [dedotto] | diretto, Mendeley Data |
| 5 | **Dataset for gradation evaluation of rock fragments** | C.-G. Liu (S.-H. Liu resp.) — Zenodo | frammenti di roccia per dighe in pietrame, da drone ravvicinato [letto dalla descrizione] | **nessuna**: lo zip contiene **solo 660 JPG**, nessun file di etichette [letto, elenco dello zip] | 660 ritagli da 47–74 kB | **CC BY 4.0** [letto] | sì [dedotto] | diretto, Zenodo |
| 6 | **Visual Granulometry** | M. Coenen — Leibniz Univ. Hannover | **laboratorio**: aggregato da calcestruzzo 0,1–32 mm | **curva granulometrica di progetto**, ottenuta vagliando e ricomponendo le frazioni a peso (9 curve DIN 1045) | **900** · 8 px/mm | **CC BY-NC 3.0** [letto] | **no** | diretto, data.uni-hannover.de (~2 GB) |
| 7 | **Deep Granulometry** | M. Coenen — Hannover | **laboratorio**: aggregato grosso 0,1–32 mm e fine 0–2 mm | curve granulometriche per immagine (quelle grosse **interpolate** fra due curve, non vagliate una per una) | ~**3.350** · 0,125 mm/px (grosso) | **CC BY-NC 3.0** [letto] | **no** | diretto, data.uni-hannover.de |
| 8 | **Dataset of close-range soil images and PSD** | E. Soranzo — BOKU Vienna (Data in Brief 2025) | **laboratorio**: terreni, da limo a ghiaia (d50 fino a 5,9 mm) | **vaglio vero** ISO + aerometria | 136 JPG · fino a 6936×9248 | articolo CC BY; **licenza del dato non letta** (Zenodo 14725633 non aperto) | da verificare | diretto, Zenodo |
| 9 | **ImageGrains 2.0** | D. Mair e altri | **natura**: ghiaia fluviale, depositi proglaciali | contorni dei grani **a mano** (>29.000 grani [seconda mano]) | 243 [seconda mano] · zip da 956 MB | **CC BY 4.0** [letto] | sì [dedotto] | diretto, Zenodo |

**Non pubblici ma da conoscere** (in fondo, sezione C): Bamford et al. 2021 (Toronto: 443 foto
di cava etichettate + 8 foto di cumuli vagliati), Schenk et al. 2019 (El Aljibe: cumuli di
laboratorio a curva nota), Latham/Lu 1996 (72 foto di cumuli artificiali vagliati), Sanchidrián
et al. 2022 (12 volate vagliate in cava), MPBRD1.0 (Ansteel), U-CARFnet, Zhao-Li-Yu 2024.

---

## A. Cava vera, con contorni (nessuno ha il vaglio)

### 1. «benchmark for rock blasting» — Mendeley Data, DOI 10.17632/v9grvgsrh9

- **Chi:** Mikhail Ronkin (ORCID 0000-0001-5522-988X) e Kirill Reshetnikov, Ural Federal
  University. Versione 1 del 05/06/2026, versione 2 del 28/08/2026 [letto, API pubblica Mendeley].
- **Licenza:** «Creative Commons Attribution 4.0 International», CC BY 4.0 [letto, sia sulla
  pagina sia nel campo `licence` dell'API]. Permette l'uso commerciale con l'obbligo di
  citare [dedotto dal testo standard della licenza, non riletto qui].
- **Che cosa contiene** [letto, descrizione della versione 1 e 2]: sette sottoinsiemi.
  | Sottoinsieme | Scena | Etichette | Peso dello zip |
  |---|---|---|---|
  | open pits | piazzali di cava a cielo aperto, piattaforma girevole motorizzata su treppiede, camera Dalsa Genie Nano M2590NIR (5 MP, grigio, 1"), zoom 12×; 10 campagne in 4 stagioni | **a mano**, poligoni COCO | 1,90 GB |
  | rocks asbest | campioni raccolti da un geologo a Bazhenovskoye (Asbest); i pezzi fuori misura fotografati in più scatti e cuciti | **SAM automatico** | 3,83 GB |
  | Rocks UAV | drone DJI nadirale a 15–20 m, **inverno con neve sul cumulo** | **SAM automatico** | 195 MB |
  | Bucket excavation | camera in cabina durante il carico nei vagoni, un fotogramma ogni 500 ms | Mask R-CNN pre-addestrata + **revisione manuale** dei falsi positivi | 1,25 GB |
  | 40 70mm | camera fissa obliqua alla pesa della cava di granito di Seversky, pietrisco 40–70 mm nei cassoni | SAM2.1 assistito + pulizia a mano | 178 MB |
  | Unloading a wagon | video a mano dello scarico di **calcare** da vagoni in tramoggia | Auto SAM, in media 190 blocchi per foto | 93 MB |
  | Transport | nastro da 400 mm in un impianto di trattamento dell'amianto, camera a 900 mm | **a mano** | 73 MB |
- **Numero di immagini e risoluzione per foto:** NON dichiarati [letto: la pagina e l'API non li
  danno]. Si sanno solo i pesi dei file (elenco letto dall'API) e la camera.
- **Verità di pezzatura:** **nessun vaglio**. L'API e la pagina non nominano alcuna
  vagliatura; l'unica misura «fisica» è la classe commerciale 40–70 mm del pietrisco [letto].
- **Scala:** non descritta [letto].
- **Attenzione** [dedotto]: in 4 sottoinsiemi su 7 le maschere le ha prodotte **SAM o Mask
  R-CNN**, non una persona. Usarle come «verità» per tarare un segmentatore vuol dire misurare
  quanto il nostro somiglia a SAM, non quanto somiglia al cumulo. Per una prova seria si usano
  solo **open pits** e **Transport** (a mano), e forse **Bucket excavation** (revisionate).
- **Nessun articolo collegato** sulla pagina [letto].

### 2. «openpits asbestos» — Mendeley Data, DOI 10.17632/pfdbfpfygh.3

- **Chi:** Ronkin, Reshetnikov, Zyuzin — Ural Federal University; finanziato dalla Russian
  Science Foundation, grant 22-21-20051. Versione 3 del 27/11/2023 [letto].
- **Licenza:** CC BY 4.0 [letto].
- **Contenuto** [letto]: **220 immagini** da 10 campagne (primavera, estate, autunno, inverno;
  sole, nuvole, neve), 3–5 piazzali per campagna nella cava di Bazhenovskoye; **2592×2048**,
  grigio con illuminazione infrarossa a 850 nm, distanza di lavoro 5–10 m; risoluzione
  dichiarata ~4 px/mm a 5 m.
- **Verità:** segmentazione di istanza **tracciata a mano** in CVAT, formato COCO; 20–80
  blocchi per immagine [letto]. **Nessun vaglio, nessun oggetto di scala** descritto [letto].
- **Che cosa sono i blocchi:** l'articolo collegato (Zyuzin et al., *Applied Sciences* 11(22)
  10532, 2021) dice che le immagini mostrano soprattutto **blocchi dopo la volata, fotografati
  sul posto in cava** [letto]. È quindi roccia abbattuta vera — ma lo scopo era contare le vene
  d'amianto, non la pezzatura [letto]. La dichiarazione di disponibilità dell'articolo diceva
  «could be provided by request» [letto]: il deposito pubblico è venuto dopo.
- **Limite** [dedotto]: 20–80 blocchi per foto sono pochi per una curva granulometrica; e
  l'immagine è in **grigio NIR**, non a colori come un telefono di cantiere.

### 3. «Asbest veins in the open pit conditions» — Mendeley Data, DOI 10.17632/y2jfk63tpd.1

- Stesso gruppo, 12/12/2022, **CC BY 4.0**, **1.660 immagini** 2592×2048, istanze a mano in
  CVAT/COCO [letto]. La pagina parla di «blocchi con vene d'amianto» nei piazzali di cava e
  **non dice** se siano frammenti di volata [letto]. Probabilmente sono la stessa famiglia di
  foto del n. 2 [dedotto]. Utile come **volume** di blocchi contornati, non come cumulo.

### 4. «fragmented rocks by blasting» — Mendeley Data, DOI 10.17632/z78ghz96bn.1

- **Chi:** Hadi Yaghoobi, Shahid Bahonar University (Kerman); 15/11/2018 [letto].
- **Licenza:** CC BY 4.0 [letto, campo licenza dell'API].
- **Contenuto:** **226 foto** di volate nella miniera di ferro di **Gole-Gohar** (Iran):
  ematite 75, ematite+magnetite 4, magnetite 56, anfibolo 13, quarzoscisto 52, gneiss 18,
  sabbia e ghiaia 8 [letto]. File JPG e alcuni TIF, da circa 0,2 a 1,6 MB [letto, elenco API].
  **Nessun file di etichette o di misure** nell'elenco [letto].
- **Verità:** nei file **niente**. Nell'articolo che le usa (Yaghoobi et al., *Powder
  Technology* 342, 2019) la «verità» era **Split-Desktop in modo manuale**, F10…F100
  [seconda mano] — cioè un altro programma di analisi d'immagine, non un vaglio.
- **Uso pratico** [dedotto]: foto di cava vera, varie litologie, libere anche
  commercialmente; vanno contornate da noi.

---

## B. Laboratorio o materiali non di cava, ma con VAGLIO vero o quasi

### 6. «Visual Granulometry» — Leibniz Universität Hannover, DOI 10.25835/etbkk0pb

- **Chi:** Max Coenen, Institut für Baustoffe; articolo Coenen, Beyer, Heipke, Haist,
  «Learning to Sieve», *ISPRS Annals* V-2-2022, 227–235 [letto].
- **Licenza:** **Creative Commons Attribution-NonCommercial 3.0** [letto, sia sul portale
  TIB sia sulla pagina sorgente data.uni-hannover.de]. **Non permette l'uso commerciale.**
- **Contenuto** [letto]: **900 immagini** = 9 curve granulometriche × 2 campioni × 50 scatti,
  raddrizzate a **8 px/mm**; aggregato da calcestruzzo 0,1–32 mm, campioni da 5 kg; zip ~2 GB.
- **Verità** [letto]: ogni campione è stato **costruito vagliando il materiale in frazioni e
  ricomponendolo a peso** secondo le curve DIN 1045 (massimo 8/16/32 mm, classi A/B/C). La
  pagina **non dice** se il campione finito sia stato rivagliato: la verità è la **curva di
  progetto**, molto vicina a un vaglio ma non identica.
- **Distanza dalla cava** [dedotto]: grani da 0,1 a 32 mm su un piano, fotografati dall'alto
  in luce controllata. Utile per provare **la conversione da contorni a curva in massa**, non
  per provare il segmentatore su un cumulo vero.

### 7. «Deep Granulometry» — stesso istituto, DOI 10.25835/61y9peiq

- **CC BY-NC 3.0** [letto]; ~3.350 immagini (grosso: 33 curve × 50; fine: 1.700 immagini di
  34 curve) [letto]; GSD 0,125 mm (grosso) e 28,5 µm (fine) [letto]. La pagina dice che le
  curve del grosso sono **interpolate** fra una fine e una grossa [letto]: verità di progetto,
  non vaglio di ogni campione.

### 8. «Dataset of close-range soil images and corresponding particle size distributions»

- E. Soranzo, BOKU Vienna, *Data in Brief* 60 (2025) 111631; dati su Zenodo 14725633 [letto,
  articolo su PMC]. 136 foto da due telefoni (fino a 6936×9248) e 26 CSV; granulometria con
  **vagli ISO 565/3310 da 125 a 0,063 mm** più aerometria, norma ISO 17892-4 [letto].
- **Licenza del dato: NON LETTA** — l'articolo è CC BY [letto], ma la pagina Zenodo del dato
  non l'ho aperta. Materiale: **terreni** (d50 da 0,005 a 5,9 mm) [letto]. Lontano dalla cava.
- Della stessa famiglia, solo [seconda mano]: il dataset «Photogranulometry» (ÉTS Montréal,
  FRDR, 2025): 321 terreni, 12.714 foto 8192×5464, vaglio + aerometria; licenza non trovata.

### 9. ImageGrains 2.0 — Zenodo, DOI 10.5281/zenodo.17866827

- Mair e altri 12 autori, v2 del 15/12/2025, **CC BY 4.0** [letto]; un solo zip da 956 MB
  [letto]. «Immagini e annotazioni dei grani di sedimenti» [letto]; ghiaia fluviale, depositi
  proglaciali e TAC, 243 immagini e >29.000 grani a mano [seconda mano]. Natura, non volata.

---

## C. Chi ha foto di cava + vaglio, e NON le ha pubblicate

Questa è la parte che conta di più, perché dice dove la verità **esiste** ma non si scarica.

- **Bamford, Esmaeili, Schoellig — Univ. of Toronto, *IJRMMS* 145 (2021) 104839** [letto,
  PDF dell'autore]. 443 foto sorgente di cumuli in miniere a cielo aperto e cave, terrestri e
  aeree, **etichettate con Split-Desktop** (roccia / bordo / fini / sfondo), da cui 3.301
  ritagli 512×512; i «61.853» sono ritagli aumentati. **Verifica sul vaglio: 8 foto di cumuli
  vagliati** costruiti con materiale di volata (1 sotto 4", 4 fra 4" e 8", 3 sopra 8"). I
  ringraziamenti dicono che i dati etichettati li ha forniti **Split Engineering** e che le
  miniere hanno ospitato la raccolta [letto]. **Nessuna dichiarazione di disponibilità dei
  dati** nel testo [letto]. → non pubblico.
- **Schenk, Tscharf, Mayer, Fraundorfer — *ISPRS Annals* IV-2/W5 (2019) 163–170** [letto,
  PDF]. Scrivono: «per quanto ne sappiamo, per la caratterizzazione dei cumuli non è
  disponibile alcun dataset annotato» [letto]. Hanno costruito: 23 voli di drone (~400 foto a
  volo, Sony 42 MP, 16 e 30 m) sulla cava **El Aljibe** (Spagna) e cumuli di **laboratorio in
  scala 1:25 con roccia di volata vera** e **curva nota** (4 distribuzioni, ciascuna disposta
  in almeno 4 modi), ~1.000 blocchi contornati a mano con VIA [letto]. Nessun link di
  scaricamento [letto]. → non pubblico.
- **Sanchidrián, Segarra, Gómez — *Rock Mech. Rock Eng.* 55 (2022) 4209–4236** [seconda mano;
  Springer non apribile da qui]: 12 volate in fila singola a **El Aljibe** (milonite, Toledo,
  progetto UE SLIM), **vagliata una grande parte del cumulo** — oltre mille tonnellate. È il
  vaglio di cava vera più grande di cui ho notizia; non ho trovato un deposito pubblico dei
  dati vagliati.
  Su Zenodo c'è invece **«Fragmentation from 3D drone image analysis in El Aljibe quarry»**
  (Segarra, Sanchidrián, Pötsch, Iglesias, Gaich, Bernardini; 15/02/2024; **CC BY 4.0**;
  DOI 10.5281/zenodo.10666378) [letto]: **12 file di testo** con le curve **da analisi
  d'immagine 3D** (3GSM Fragmenter 2.0.0), **nessuna foto, nessun modello, nessun vaglio**
  [letto]. È la metà «immagine» di un confronto la cui metà «vaglio» non è pubblica.
- **Latham, Kemeny, Maerz, Noy, Schleifer, Tose — *Fragblast* 7(2) (2003) 105–132** [letto,
  .doc del Missouri S&T]: libreria di **72 foto** di cumuli artificiali di **calcare
  frantumato < 150 mm**, vagliato in 12 frazioni (1–125 mm) e ricomposto secondo curve di
  Rosin-Rammler (Lu e Latham 1996); per la prova cieca ne usarono 10, ristampate e rifotografate
  a **640×480** (~118 px/cm). Il testo **non dice** che la libreria sia stata pubblicata né chi
  la custodisca [letto].
- **Zhao, Li, Yu — «Identification of Rock Fragments after Blasting by Using Deep
  Learning-Based Segment Anything Model», *Minerals* 14(7) 654 (2024)** [letto]: 83 foto di
  test (53 buone, 30 cattive), miniera non nominata, parte in sotterraneo e parte a cielo
  aperto; verità = **contorni a mano**; nessun vaglio. Disponibilità: «Data will be made
  available upon request» [letto].
- **Jin et al., «U-CARFnet», *PLoS One* 18(9) e0291115 (2023)** [letto]: miniera di
  rame-molibdeno di Wushan (Mongolia Interna), soprattutto granito; contorni a mano con
  Labelme; 23.168 immagini **dopo** aumento ×64. La dichiarazione rimanda a un GitHub di
  **solo codice** (U-CARFnet-Y/code1), senza licenza visibile e senza dati confermati [letto].
- **Zhang et al., «LODM», *Scientific Reports* 15 (2025) 34759** [letto]: dataset MPBRD1.0
  di cumuli di volata (alcune centinaia di foto, maschere Labelme): dati di **Ansteel Group**,
  condivisibili solo su richiesta e col suo permesso [letto].
- **Liu et al., *RSC Advances* 10 (2020) 9396** [letto]: 27 foto di cumulo + 39 di nastro,
  miniera di ferro di Yanqianshan, contorni a mano in Photoshop; nessun vaglio, nessuna
  dichiarazione di disponibilità.
- **Guo et al., *Scientific Reports* 12 (2022) 7143** [letto]: foto da drone di cave di
  calcare e granito a Huizhou; «available from the corresponding author upon request» [letto].
- **Yang, arXiv 2507.20126 (2025)** [letto]: 400+100 immagini da «Roboflow public dataset» non
  nominato più immagini proprie; nessun vaglio, nessuna dichiarazione di disponibilità.
- **Vu et al., Nui Phao (Vietnam), *Mining Technology* 130(4) (2021)** [seconda mano]: Mask
  R-CNN; immagini fornite dalla miniera; nessun rilascio pubblico trovato.
- **jdiazi/RockFragmentationUsingCNN** (GitHub) [letto]: 48+12 foto di cumuli **scaricate da
  Google**, etichettate con VIA; senza licenza e senza scala («istogramma solo in pixel»).
  Inutilizzabile: i diritti delle foto non sono di chi le ha messe lì [dedotto].

---

## D. Posti cercati senza trovare niente di pertinente

| Dove | Ricerca | Esito |
|---|---|---|
| Kaggle | `rock fragmentation`, `muckpile`, `blasted rock` (limitato a kaggle.com) | solo classificazione di rocce, micro-CT, paesaggi lunari [seconda mano] |
| IEEE DataPort | `rock fragmentation muckpile blast images` (limitato al dominio) | «rock images» (196 foto generiche, in abbonamento), Marte [seconda mano] |
| Figshare | `rock fragments blasting images` (limitato al dominio) | un record USP sulla frantumazione (pagina **403**, non letta: probabilmente figure dell'articolo [dedotto]) |
| Hugging Face | `rock fragmentation`, `muckpile` | massi lunari/marziani, nessun cumulo [seconda mano] |
| Roboflow Universe | `rock fragmentation`, `muckpile` | progetti «Rock frag» (290 immagini), «SAM fragment», «Challenge coding»: **tutte le pagine rispondono 403** a `WebFetch`, licenze **non lette**. Licenze messe da chi carica, contenuto ignoto [seconda mano] |
| Zenodo | `rock fragment sieving ground truth` | n. 5, n. 9, El Aljibe; il resto è Marte, Luna, sezioni sottili |
| «FragNet» | nome esatto | nessun dataset con quel nome [seconda mano] |
| Rodare (HZDR) | iron ore particle size primary crusher (Souza et al. 2024) | **CC BY 4.0** [letto] ma un solo zip da 907 kB di **risultati**, non le foto [letto] |
| Mendeley «Data for: distributed spherical air gap blasting» (10.17632/473846zr4y) | — | CC BY-NC 3.0 [letto]; «analisi di frammentazione di ogni volata», nessuna foto nominata [letto] |
| Mendeley «Pre-blast joint descriptors…» (10.17632/bk2gvyvdb6) | — | CC BY 4.0 [letto]; 71 righe di tabella, D50 misurato con **Split-Desktop**; niente foto [letto] |

---

## E. Limiti di questa ricerca

- **Roboflow, Springer e Nature non si sono lasciati leggere** (403 o reindirizzamento al
  login). Le licenze Roboflow restano quindi non lette; per Sanchidrián 2022 e 2024 la
  dichiarazione di disponibilità dei dati non l'ho vista.
- **Il conteggio delle immagini del n. 1** non è scritto da nessuna parte: si saprebbe solo
  aprendo gli zip (7,5 GB), cosa che non ho fatto.
- **Non ho riletto il testo integrale delle licenze CC**: «uso commerciale permesso» è dedotto
  dal nome della licenza (CC BY 4.0 lo permette, CC BY-NC no).
- Il «zero» della riga 1 della risposta vale **per quello che motori e repository indicizzano**:
  un dataset caricato senza le parole «rock», «fragment», «blast», «muckpile» o «sieve» nel
  titolo non lo avrei trovato. Ho cercato anche partendo dagli **articoli** (dichiarazioni di
  disponibilità dei dati), che è il modo che non dipende dalle parole del titolo.

---

## Fonti

- Mendeley, benchmark for rock blasting: https://data.mendeley.com/datasets/v9grvgsrh9/2 ·
  https://data.mendeley.com/datasets/v9grvgsrh9/1 · API: https://data.mendeley.com/public-api/datasets/v9grvgsrh9?version=2
- Mendeley, openpits asbestos: https://data.mendeley.com/datasets/pfdbfpfygh/3
- Mendeley, Asbest veins: https://data.mendeley.com/datasets/y2jfk63tpd
- Zyuzin et al. 2021: https://www.mdpi.com/2076-3417/11/22/10532
- Mendeley, fragmented rocks by blasting: https://data.mendeley.com/datasets/z78ghz96bn/1 ·
  API: https://data.mendeley.com/public-api/datasets/z78ghz96bn
- Yaghoobi et al. 2019 (seconda mano): https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2167006230
- Zenodo, gradation of rock fragments: https://zenodo.org/records/15595524 (elenco dello zip:
  https://zenodo.org/records/15595524/preview/Rock%20Fragment%20Dataset.zip)
- Zenodo, El Aljibe 3D: https://zenodo.org/records/10666378
- Zenodo, ImageGrains 2.0: https://zenodo.org/records/17866827
- Hannover, Visual Granulometry: https://data.uni-hannover.de/dataset/visual-granulometry ·
  https://service.tib.eu/ldmservice/dataset/luh-visual-granulometry
- Hannover, Deep Granulometry: https://service.tib.eu/ldmservice/dataset/luh-deep-granulometry
- Hannover, Concrete Aggregate Benchmark (sezioni di calcestruzzo, CC BY-NC 3.0, non pertinente):
  https://service.tib.eu/ldmservice/dataset/luh-concrete-aggregate-benchmark
- Coenen et al. 2022, Learning to Sieve: https://arxiv.org/abs/2204.03333
- Soranzo 2025, Data in Brief: https://pmc.ncbi.nlm.nih.gov/articles/PMC12152572/
- Photogranulometry ÉTS (seconda mano): https://pure.etsmtl.ca/en/datasets/photogranulometry-dataset-of-soil-images-with-corresponding-parti/
- Bamford et al. 2021: https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijrmms21.pdf
- Schenk et al. 2019: https://isprs-annals.copernicus.org/articles/IV-2-W5/163/2019/isprs-annals-IV-2-W5-163-2019.pdf
- Latham et al. 2003: https://web.mst.edu/norbert/pdf/Systems%20paper%20final.doc
- Sanchidrián et al. 2022 (seconda mano): https://link.springer.com/10.1007/s00603-022-02856-1 ·
  https://portalcientifico.upm.es/en/ipublic/item/9914522
- Zhao, Li, Yu 2024: https://www.mdpi.com/2075-163X/14/7/654
- Jin et al. 2023 (U-CARFnet): https://pmc.ncbi.nlm.nih.gov/articles/PMC10501675/ · https://github.com/U-CARFnet-Y/code1
- Zhang et al. 2025 (LODM): https://pmc.ncbi.nlm.nih.gov/articles/PMC12501208/
- Liu et al. 2020 (RSC Adv.): https://pmc.ncbi.nlm.nih.gov/articles/PMC9050132
- Guo et al. 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC9065013
- Yang 2025: https://arxiv.org/abs/2507.20126 · https://arxiv.org/html/2507.20126v1
- Liu et al. 2024 (segregazione nei cumuli, UAV): https://arxiv.org/abs/2406.04149
- Artan, Magnusson, Marshall 2026 (cumuli vagliati in cava, senza dati pubblici): https://arxiv.org/abs/2602.11082
- Rodare, iron ore primary crusher: https://rodare.hzdr.de/record/3218
- Mendeley, air gap blasting: https://data.mendeley.com/datasets/473846zr4y
- Mendeley, pre-blast joint descriptors: https://data.mendeley.com/datasets/bk2gvyvdb6/1
- GitHub, jdiazi/RockFragmentationUsingCNN: https://github.com/jdiazi/RockFragmentationUsingCNN
- Vu et al. 2021 (seconda mano): https://www.tandfonline.com/doi/abs/10.1080/25726668.2021.1944458
- Roboflow (pagine non leggibili, 403): https://universe.roboflow.com/rock-frag ·
  https://universe.roboflow.com/venkatrockfragmentation/sam-fragment-zawlx
