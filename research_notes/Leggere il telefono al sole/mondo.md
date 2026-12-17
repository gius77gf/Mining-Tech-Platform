# Leggere il telefono al sole — la metà sul mondo

*Ricerca del 17/12/2026. Solo il mondo: questo file non dice niente del nostro codice
(il delta lo fa chi ha il codice in mano, come da CLAUDE.md).*

**Domanda.** Su uno smartphone usato all'aperto in pieno sole (un tecnico in cava), si legge
meglio un'interfaccia a fondo CHIARO con testo scuro (polarità positiva) o a fondo SCURO con
testo chiaro (polarità negativa)? Quanto pesa la differenza? Che cosa dicono le guide?

**Marcature.** [letto] = pagina primaria aperta e passaggio letto · [seconda mano] = solo
snippet di ricerca, abstract riportato da altri, o pagina non aperta per intero ·
[dedotto] = inferenza mia.

**Strumenti.** WebSearch e WebFetch. Il PDF della norma IHO S-52 e l'articolo di Eaton
(IHR 2001) sono stati scaricati con WebFetch e letti (testo estratto / pagine viste).

---

## 1. Studi e misure

| Fonte | Che cosa dice | Marcatura | URL |
|---|---|---|---|
| Buchner & Baumgartner 2007, *Ergonomics* 50(7):1036-1063, «Text–background polarity affects performance irrespective of ambient illumination and colour contrast» | Correzione di bozze migliore con testo scuro su chiaro; il vantaggio **non dipende dall'illuminazione ambiente** (buio contro ufficio normale) né dal colore; il **contrasto di colore** (rosso su verde) **non compensa** la mancanza di contrasto di luminanza. Secondo NN/g la sua condizione «luminosa» era **meno luminosa** del «giorno simulato» di Dobres 2017. | [seconda mano] (abstract non aperto: Semantic Scholar lo dà nullo, PubMed e T&F bloccano; riassunto da risultati di ricerca + NN/g) | https://doi.org/10.1080/00140130701306413 |
| Buchner, Mayr & Brandt 2009, *Ergonomics* 52(7):882-886, «The advantage of positive text-background polarity is due to high display luminance» | Il vantaggio della polarità positiva viene dalla **luminanza complessiva** dello schermo, non dalla polarità in sé. | [seconda mano] (solo titolo e scheda bibliografica letti sul repository di Mannheim; abstract non disponibile) | https://madoc.bib.uni-mannheim.de/26118/ |
| Piepenbrock, Mayr, Mund & Buchner 2013, *Ergonomics* 56(7), «Positive display polarity is advantageous for both younger and older adults» (PMID 23654206) | Acuità e correzione di bozze: vantaggio della polarità positiva **sia nei giovani sia negli anziani**. | [seconda mano] (snippet dell'elenco PubMed + NN/g) | https://pubmed.ncbi.nlm.nih.gov/23654206/ |
| Piepenbrock, Mayr & Buchner 2014, *Human Factors*, «Positive display polarity is particularly advantageous for small character sizes» (PMID 25141597) | Il vantaggio **cresce linearmente al calare del corpo del testo** (citato da NN/g). | [seconda mano] | https://pubmed.ncbi.nlm.nih.gov/25141597/ |
| Piepenbrock, Mayr & Buchner 2014, *Ergonomics*, «Smaller pupil size and better proofreading performance with positive than with negative polarity displays» (PMID 25135324) | Pupille più piccole e prestazioni migliori col fondo chiaro: meccanismo proposto = pupilla stretta → meno aberrazioni, immagine retinica più nitida. | [seconda mano] | https://pubmed.ncbi.nlm.nih.gov/25135324/ |
| Dobres, Chahine & Reimer 2017, *Applied Ergonomics* 60:68-73, «Effects of ambient illumination, contrast polarity, and letter size on text legibility under glance-like reading» (MIT AgeLab) | Lettura «a colpo d'occhio» (tempo per leggere una parola). Le soglie peggiori sono **polarità negativa al buio**; con **luce ambiente forte (giorno simulato) tutte le condizioni migliorano e la differenza fra polarità non è significativa**. Meccanismo: la luce ambiente stessa stringe la pupilla. Valori in lux **non trovati**. | [seconda mano] per l'articolo (abstract riportato da risultati e da MDPI; ScienceDirect 403); [letto] il resoconto NN/g: «during daytime, there was no significant effect of contrast polarity» / «during nighttime, light mode led to better performance» | https://doi.org/10.1016/j.apergo.2016.11.001 · https://www.nngroup.com/articles/dark-mode/ |
| Dobres et al. 2016, *Ergonomics* 59(10):1377-1391 (PMC5213401) | In **stanza in penombra (~23 lux)**: polarità positiva con soglie **del 38,6% più basse** (85,3 ms contro 119,4 ms), F(1,46)=55,3, η²g=0,13. Gli autori avvertono che vale per la penombra di laboratorio. | [letto] | https://pmc.ncbi.nlm.nih.gov/articles/PMC5213401 |
| Huang, Wei, Li & Ou 2021, *Applied Sciences* 11(18):8679, «Visual Comfort of Tablet Devices under a Wide Range of Ambient Light Levels» | **Comfort** (non velocità) su tablet a 150 / 1.500 / 15.000 lx (+ dati precedenti a buio, 300, 3.000 lx). **Fino a 1.500 lx** preferiti i fondi **neri**; **a 3.000 e 15.000 lx** più comodi i fondi **bianchi**; a tutti i livelli preferito il **testo nero**. Il più comodo: testo nero su grigio medio a 150-1.500 lx, testo nero su **grigio chiaro** a 15.000 lx. | [letto] | https://www.mdpi.com/2076-3417/11/18/8679 |
| NN/g, «Dark Mode vs. Light Mode: Which Is Better?» | Per chi ha vista normale «light mode leads to better performance most of the time»; la modalità scura può aiutare alcuni ipovedenti (cataratta). Non consiglia lo scuro come predefinito per il pubblico generale, consiglia di **lasciarlo scegliere**. | [letto] | https://www.nngroup.com/articles/dark-mode/ |
| Mathôt (cogsci.nl), «Is bright text on a dark background a good idea?» | Sintesi di un ricercatore della pupilla: il vantaggio è «really a small-pupil advantage»; conta **quanto è luminoso il fondo**. Non parla di sole. | [letto] | https://cogsci.nl/blog/is-bright-text-on-a-dark-background-a-good-idea |
| IHO S-52 ed. 6.1(.1) 2014/2015 — norma internazionale sui colori delle carte nautiche elettroniche (ECDIS) | §4.2.5: la tabella **«Day» usa il fondo bianco** «as a result of a comparative test outdoors in bright sunlight which showed that a display background of **maximum luminance gives the best contrast achievable under near-washout conditions**. This conclusion has been confirmed by subsequent sea experience.» §3.x: si passa «from a light background with dark foreground details, which has been found to give the best contrast under bright sun, to a dark background … by night». §4.2.2: «"Day" for bright sunlight; "Day" or "Dusk" for general daylight; "Dusk" for twilight; "Night" for the night-darkened bridge». §2.1: «Design for the worst case … setting up the display for bright sunlight, when **all but the starkest contrast will disappear**». §2.2.6: il sole diffuso «tends to wash out the colours … so that they tend to look grey»; lo schermo fa da **specchio** (camicie bianche). §4.2.2: riflesso del vetro + luce che entra direttamente nell'occhio → «washed out»; sole diretto sullo schermo → «no information at all will be visible»; rimedi: visiera, filtro (attenua il sole due volte e l'immagine una). | [letto] (PDF scaricato, testo estratto) | https://iho.int/uploads/user/pubs/standards/s-52/S-52%20Edition%206.1.1%20-%20June%202015.pdf |
| Eaton 2001, «The IHO ECDIS Colours & Symbols», *International Hydrographic Review* 2(3) | Racconto di chi ha scritto quei colori: con TNO (Walraven) e un test sul campo «that demonstrated that **in bright sun the important information is more distinguishable on a white background display than on a black background display**». Colori: fondi **slavati (poco saturi)**, primo piano **saturo**; codifica ridondante (colore + spessore + forma) per vedere le cose importanti «in bright sun or at night». | [letto] (pagine del PDF viste) | https://journals.lib.unb.ca/index.php/ihr/article/download/20562/23724 |
| Brevetto USA 7853288 «Sunlight illuminated and sunlight readable mobile phone» | ~1.000 lx in interni contro ~100.000 lx al sole; riflessione del vetro ~4%; schermi tipici 300-1.000 cd/m²: al sole la luce riflessa **supera** quella emessa, quindi il contrasto crolla. | [seconda mano] (solo snippet) | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7853288 |
| DisplayMate, «Smartphone Displays Under Bright Ambient Lighting Shoot-Out» | Prova da 0 a **40.000 lux**. «The higher the Brightness and the lower the screen Reflectance the easier it is to see the screen.» Indice CR HAL = luminanza di picco / riflettanza %; ≥47 visibilità migliore, valori nei 10-30 molto peggiori. | [letto] | https://displaymate.com/Smartphone_Brightness_ShootOut_1.htm |
| DisplayMate (via MacRumors) | Riflettanza misurata iPhone 7 **4,4%**, iPhone XS Max **4,7%**. | [seconda mano] | https://www.macrumors.com/2016/09/19/iphone-7-best-lcd-display-ever-displaymate/ |
| Stampa tecnica su OLED (PhoneArena, Digit) | I «nit» dichiarati si misurano su una **finestra piccola (1-5% dello schermo)**; a schermo **tutto bianco** sono molto meno (OnePlus 12: 4.500 dichiarati, ~1.630 a pieno bianco); con molto bianco il telefono può anche **abbassarsi per calore**. | [seconda mano] | https://www.phonearena.com/news/OnePlus-12-record-4500-nits-screen-brightness-specs-scam_id154687 · https://www.digit.in/features/mobile-phones/brightness-ratings-for-smartphones-explained-hbm-peak-brightness-hdr-brightness-and-more.html |
| Kelley, Lindfors & Penczek 2005, *J. SID*, «Display daylight ambient contrast measurement methods and daylight readability» (NIST) | Metodo: misure in laboratorio ricombinate e scalate a luce diurna/sole, con la riflettanza direzionale per l'uso a mano. Valori non nell'abstract. | [letto] (solo abstract) | https://www.nist.gov/node/756926 |
| ISO 9241-303:2011 | Ha sezioni su illuminamento, luminanza, contrasto di luminanza per la leggibilità; i numeri sono a pagamento. | [seconda mano] (indice/anteprima) | https://webstore.ansi.org/preview-pages/ISO/preview_ISO+9241-303-2011.pdf |
| FAA Human Factors guidance, cap. 2 sez. 1 (cita McAnulty 1995, TSO-C113a/SAE AS8034B) | Leggibile «from bright sunlight to total darkness»; illuminamento fino a **86.100 lx**; contrasto minimo 3:1 se la luminosità non è regolabile; «**A contrast ratio of 30:1 may be needed in bright sunlight conditions**». | [letto] | https://hfcc.dot.gov/publications/docs/GeneralGuidance/zz_FAA_GeneralGuidanceDoc_Chapter_02_Section_01.html |
| MIL-STD-1472 | Una valutazione USAF riporta che lo standard (rev. B) raccomanda un contrasto di luminanza del **50%**; OCR rovinato, clausola non vista. | [seconda mano], non verificato | https://apps.dtic.mil/sti/tr/pdf/ADA067668.pdf |

## 2. Linee guida

| Fonte | Che cosa dice | Marcatura | URL |
|---|---|---|---|
| Apple HIG — Dark Mode | «uses a dark color palette to provide a comfortable viewing experience **tailored for low-light environments**». «**Avoid offering an app-specific appearance setting**» (la persona deve regolare più impostazioni e può credere l'app rotta). Contrasto «no lower than **4.5:1**»; per colori personalizzati «strive for **7:1**, especially in small text». | [letto] | https://developer.apple.com/design/human-interface-guidelines/dark-mode |
| Apple HIG — Color | «Test your app's color scheme under a variety of lighting conditions. Colors can look different when you view your app outside on a sunny day … **In bright surroundings, colors look darker and more muted.**» Non affidarsi al solo colore per dare un'informazione; fornire varianti a contrasto aumentato. | [letto] | https://developer.apple.com/design/human-interface-guidelines/color |
| Android Developers — Dark theme | Benefici: meno consumo (a seconda dello schermo), visibilità per ipovedenti e fotosensibili, «easier to use a device in a **low-light environment**». Opzioni consigliate in app: Chiaro / Scuro / **Predefinito di sistema** (predefinito). Nessuna parola sul sole. | [letto] | https://developer.android.com/develop/ui/views/theming/darktheme |
| Material Design 2 — Dark theme | Superficie #121212; contrasto bianco/superficie ≥15,8:1 perché il testo sulla superficie più alta resti ≥4,5:1; colori saturi «vibrano» sul fondo scuro → desaturare. Tema scuro pensato per ambienti bui. | [seconda mano] (pagina resa via JS, non leggibile; dal codelab Google [letto]: «reduced luminance provides safety in dark environments and can minimize eye strain»; «More saturated colors tend to visually "vibrate" against darker backgrounds») | https://m2.material.io/design/color/dark-theme · https://codelabs.developers.google.com/codelabs/design-material-darktheme/index.html |
| Microsoft (Windows / Fluent) | Due temi, testare l'app in entrambi «to ensure that your app will be legible in all conditions». **Nessuna** indicazione per ambienti luminosi. | [seconda mano] (snippet) | https://learn.microsoft.com/windows/apps/design/style/color |
| WCAG 2.1 — Understanding 1.4.3 | Il «+0,05» della formula è un **bagliore di visione tipico fisso** (IEC 61966-2-1); ANSI/HFS 100 chiederebbe di includere la luce ambiente nel calcolo; il rapporto può passare «but has a much lower contrast in practice». Cioè **4,5:1 non è un margine per il sole**. | [letto] | https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum |
| Esri ArcGIS Field Maps — novità dic. 2020 | Riportato: «Dark Mode provides additional contrast in sunlight conditions as well», da abbinare a basemap Imagery Hybrid o Streets (Night). **Unica fonte trovata che sostiene lo scuro al sole**, senza dati. Altrove Esri presenta lo scuro come pensato per poca luce. Segnalazioni di bug: elementi poco visibili col tema scuro su certe mappe. | [seconda mano] (pagina 403) | https://www.esri.com/arcgis-blog/products/field-maps/field-mobility/whats-new-in-arcgis-field-maps-december-2020 |
| Garmin — Map Themes (manuale quatix 7) | «**High Contrast**: … higher contrast, for better visibility in challenging environments»; «**Dark**: … a dark background, for better visibility **at night**». | [letto] | https://www8.garmin.com/manuals/webhelp/GUID-6D76A13F-2195-4287-9B0C-2124AECF9717/EN-US/GUID-5DB621DA-5580-4D92-B95A-B8BED3DA36B8.html |
| Raymarine LightHouse — Layers settings | «When enabled, **Bright sun** provides a **darker color palette** in the Chart app which is more easily readable in bright sunlight» (sotto «Day color palette»). Probabilmente colori di primo piano più scuri/saturi, non fondo scuro. | [letto]; l'interpretazione è [dedotto] | https://docs.raymarine.com/81406/en-US/latest/LayersSettingsMenu-5E1C902E.html |
| Google Maps (navigazione) | Schema colori **Automatico** (giorno di giorno, notte al tramonto) / Giorno / Notte; l'SDK calcola il modo consigliato da **ora e posizione**, non dalla luce misurata. | [seconda mano] | https://support.google.com/maps/answer/10189433 · https://developers.google.com/maps/documentation/navigation/ios-sdk/lighting-modes |
| IHO S-52 (vedi sopra) | È la guida più vicina a «app da campo al sole» con una prova all'aperto dietro: **giorno = fondo bianco**, notte = fondo nero, «Dusk» scuro facoltativo di giorno. | [letto] | (sopra) |
| Blog di pratica (Sympli, SAP, Glance, Kittl, iVolve) | Alzare il contrasto è il rimedio principale; blu e verdi chiari «quasi invisibili» al sole; evitare palette a toni medi, gradienti e ombre sotto il testo; grandi aree bianche possono abbagliare; testare sul telefono vero al sole; offrire un modo «sole» scelto dall'utente. | [seconda mano], pratica non misurata | https://sympli.io/blog/product_design_for_mobile_workforce · https://blogs.sap.com/2017/03/01/inside-a-fridge-or-out-on-a-tennis-court-how-the-environment-affects-user-experience/ |
| Penn State Accessibility, «Beware light weight fonts» | I tratti ultrasottili «blend in with the background»; l'antialiasing schiarisce parti della lettera sotto la soglia; pesi leggeri usabili solo da ~18 pt in su. | [letto] | https://accessibility.psu.edu/2021/10/beware-light-weight-fonts |

## 3. Oltre la polarità — conti e grandezze

- **Il conto fisico del sole** [dedotto, coi numeri delle fonti]: con 100.000 lx e un vetro che
  riflette ~4,5% (diffuso), la luce riflessa vale ≈ 0,045 × 100.000 / π ≈ **1.430 cd/m²**, cioè
  quanto o più della luminanza di un telefono (1.000-2.000 cd/m² a pieno schermo). Il
  contrasto effettivo bianco/nero diventa ≈ (L + 1.430) / 1.430 ≈ **2:1**. Quella luce si somma
  **allo stesso modo** a testo e fondo: se si usano bianco pieno e nero pieno, il rapporto è
  **identico nelle due polarità**. Le differenze vere vengono da altro (vedi conclusioni).
- **Corpo del testo**: S-52: «symbols and characters subtend **20 arc minutes**» (4 mm a 70 cm)
  [letto]; a 35 cm (telefono in mano) fanno ≈ **2,0 mm** di altezza del carattere [dedotto].
  Il vantaggio della polarità positiva **cresce coi caratteri piccoli** (Piepenbrock 2014)
  [seconda mano].
- **Contrasto**: WCAG 4,5:1 / 7:1 sono calcolati con un bagliore fisso, non col sole [letto];
  aviazione: fino a **30:1** può servire al sole (misurato con la luce ambiente dentro) [letto];
  S-52: progettare per il caso peggiore, «only the starkest contrast» sopravvive [letto].
- **Colori**: al sole i colori «look darker and more muted» (Apple) / «tend to look grey»
  (S-52) [letto]; fondi poco saturi + primo piano saturo e **codifica ridondante** (colore +
  forma + spessore) (S-52/Eaton) [letto]; il colore non compensa la luminanza (Buchner 2007)
  [seconda mano]; blu/verdi chiari spariscono (blog) [seconda mano].
- **Hardware**: luminanza alta e riflettanza bassa sono ciò che conta di più (DisplayMate)
  [letto]; sugli OLED il pieno bianco rende meno nit della finestra piccola e scalda
  [seconda mano].

## Conclusioni

1. **Nessuna fonte misurata trova lo scuro migliore al sole.** Gli studi di laboratorio danno
   un vantaggio netto al fondo chiaro (in penombra: −38,6% sul tempo di lettura, Dobres 2016);
   la norma nautica S-52, l'unica con una **prova all'aperto in pieno sole**, sceglie il **fondo
   bianco di giorno** «best contrast under near-washout», confermato in mare. L'unica voce
   contraria (Esri, «dark mode adds contrast in sunlight») non porta dati.
2. **Quanto pesa al sole: poco sul tempo di lettura, ma sempre nella stessa direzione.** Con
   luce ambiente forte la differenza fra polarità **non è significativa** (Dobres 2017, giorno
   simulato); la polarità pesa molto al **buio** (lì vince il chiaro per leggere, lo scuro per
   comfort fino a ~1.500 lx). Sul **comfort** il fondo bianco diventa preferito da **≥3.000 lx**
   (Huang 2021). In cava (decine di migliaia di lx) si è oltre quella soglia [dedotto].
3. **Perché il chiaro regge meglio, se il rapporto fisico è simmetrico** [dedotto dalle fonti]:
   (a) un fondo luminoso stringe la pupilla e somiglia alla luce intorno, quindi l'occhio non
   deve adattarsi a un «buco nero»; (b) su fondo scuro lo schermo fa **da specchio** (cielo,
   viso, camicia: S-52) mentre il bianco maschera i riflessi; (c) i temi scuri non usano bianco
   pieno né nero pieno (#121212, testo desaturato), quindi partono con meno contrasto da
   perdere; (d) tratti chiari sottili su fondo scuro si «mangiano» per primi.
4. **Il contro-argomento serio** [seconda mano + dedotto]: sugli **OLED** uno schermo tutto
   bianco rende meno nit di poco testo bianco su nero e scalda di più, quindi può abbassarsi da
   solo; è la sola ragione fisica a favore dello scuro al sole, e nessuno studio trovato la
   misura sulla leggibilità.
5. **La polarità conta meno di tre cose**: luminosità massima dello schermo e riflettanza bassa
   (hardware), **contrasto di luminanza estremo** (non i 4,5:1 WCAG, che hanno un bagliore fisso:
   al sole si ragiona su 7:1 come minimo e oltre — l'aviazione cita fino a 30:1 compresa la luce
   ambiente), e **corpo/peso del testo** (≥20 arcmin ≈ 2 mm a 35 cm; niente pesi leggeri).
6. **Colori**: al sole si spengono e si ingrigiscono; vanno usati **pochi colori saturi e scuri
   sul primo piano**, fondi poco saturi, mai il solo colore per dire uno stato (forma, testo,
   spessore insieme). Blu e verdi chiari e i toni medi sono i primi a sparire.
7. **Le guide di piattaforma descrivono lo scuro come cosa da poca luce** (Apple: «tailored for
   low-light environments»; Android: «low-light environment»; Garmin: «Dark … at night») e
   chiedono di **seguire l'impostazione di sistema** (Apple sconsiglia l'impostazione di
   aspetto propria dell'app). Gli strumenti professionali da esterno invece offrono **modi
   espliciti** giorno/sole/notte (S-52 obbligatori, Garmin High Contrast, Raymarine Bright sun,
   Google Maps automatico per ora): c'è una tensione fra le due prassi [dedotto].
8. **Raccomandazione che regge sulle fonti** [dedotto]: per un'app da cava in pieno giorno il
   default leggibile è **testo scuro su fondo chiaro ad alto contrasto**, con lo scuro lasciato
   per la sera/l'interno; qualunque scelta va **provata al sole sul telefono vero** (Apple, S-52,
   blog: tutti lo chiedono), perché nessuna formula di contrasto statica include il sole.

## Non trovato

- **Testo primario di Buchner & Baumgartner 2007, Buchner et al. 2009, Piepenbrock 2013/2014,
  Dobres 2017**: abstract non aperti (PubMed chiede cookie, ScienceDirect e T&F 403, Europe PMC
  503, docserv Düsseldorf bloccato da Anubis, Semantic Scholar con abstract nullo). Quindi i
  **lux** di Dobres 2017 e di Buchner 2007 non sono noti qui.
  Query: «Buchner Baumgartner 2007 text background polarity …», «Dobres Chahine Reimer 2017
  ambient illumination contrast polarity …», «"Effects of ambient illumination, contrast
  polarity, and letter size" Dobres abstract».
- **Numeri di ISO 9241-303** (a pagamento) e **clausola esatta di MIL-STD-1472** (le copie DTIC
  sono indici o OCR rovinato). Query: «ISO 9241-303 outdoor display ambient illuminance contrast
  requirement», «MIL-STD-1472 sunlight readable display contrast ratio requirement».
- **Pagina Material Design 2 «Dark theme»** (resa via JavaScript, vuota per WebFetch) e il **blog
  Esri** (403): citati solo di seconda mano.
- **Nessuna guida Microsoft** per ambienti luminosi. Query: «Microsoft Windows app design
  guidelines dark mode light mode "bright" environment».
- **Nessuno studio controllato su smartphone in pieno sole (≥30.000 lx) che confronti le due
  polarità**: il più vicino è Huang 2021 (tablet, fino a 15.000 lx, comfort). Uno studio
  «Hazadi & Kamaruzaman» su Galaxy S23 (50 contro 500 lux) è citato da un sito divulgativo
  (gadgethacks) ma la fonte primaria **non è stata trovata**: non usarlo.
- **Nessuno studio sul peso del font al sole** misurato; solo guida di accessibilità e blog.
  Query: «thin font weight sunlight readability display washout stroke width».
- **Navionics**: nessuna modalità «sole» documentata trovata.
