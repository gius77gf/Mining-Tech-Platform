# Costanti di ritardo di Konya (TH foro-foro, TR fila-fila) per le volate a gradino

Legenda: **[letto]** = testo aperto da me (PDF estratto con `pdftotext` e letto riga per riga, oppure pagina HTML letta tramite WebFetch); **[letto-riassunto]** = pagina aperta con WebFetch, ma il testo mi è arrivato attraverso il modello che riassume (rifiuta le citazioni lunghe), quindi i valori sono letti e le parole esatte no; **[seconda mano]** = snippet di motore di ricerca o citazione altrui; **[dedotto]** = conversione o ragionamento mio.

Fonti che NON si sono aperte (perché nessuno ci riprovi alla cieca): FHWA-HI-92-001 su Scribd e epdf.pub (403 / pagina di verifica); Konya "Blast Design Formulas" su pdfcoffee e dokumen.tips (403) e su Scribd (pagina di verifica); capitolo 27 di Jimeno su tsst.mn (503, due tentativi); OSMRE Module 3 (oltre 10 MB); articolo Sadhana su ias.ac.in, rapporto CMPDI MT-164 (403); idoc.pub (dominio in vendita); corso PDHonline (PDF cifrato, le tabelle sono immagini e mancano dal testo).

## 1. TH: ritardo foro-foro per unità di SPAZIATURA, per tipo di roccia

### Takeaway
La tabella TH che ho potuto aprire (Austin Powder Blaster's Guide, che riproduce la tabella di Konya senza citarlo) è in **ms per piede di spaziatura**, formula t_H = TH × S (S in ft): 1,8–2,1 / 1,5–1,8 / 1,2–1,5 / 0,9–1,2 ms/ft, dalla roccia più tenera alla più dura. Convertita fa circa **6–7 / 5–6 / 4–5 / 3–4 ms/m di spaziatura**, che è esattamente la tabella metrica che Jimeno riporta.

### Cited Findings
- **[letto-riassunto]** Austin Powder, *Blaster's Guide → Formulas & Calculations → Timing*, sezione «Hole-to-Hole Delay Time». Formula: «Dhth = (0 → 5 ms/ft) × S», con Dhth = ritardo fra i fori di una fila (ms) e S = spaziatura fra i fori della fila (**ft**); «Default Constant = 2.5», «Choose between 0.0 - 5.0». Sotto-tabella «Hole-To-Hole Delay Times To Improve Fragmentation» — [Austin Powder Blaster's Guide](https://austinpowder.com/unitedstates/blasters-guide/?language=English):

  | Tipo di roccia | TH (ms/ft di spaziatura) |
  |---|---|
  | Sands, loams, marls, coals | 1,8 – 2,1 |
  | Some limestones, rock salt (il riassunto ha scritto «rock shale»), some shales | 1,5 – 1,8 |
  | Compact limestones and marbles, some granites and basalts, quartzite rocks, some gneisses and gabbros | 1,2 – 1,5 |
  | Diabase, diabase porphyrites, compact gneisses and mica schists, magnetites | 0,9 – 1,2 |

  ⚠️ Austin Powder **non attribuisce** la tabella a Konya. La stessa pagina dà per il fila-fila solo «Drtr = (2 → 15) × B», «Default Constant = 8.5», «Choose between 2.0 - 15.0», B = burden massimo davanti alla fila (ft) — **senza** la tabella per risultato.
  ⚠️ «rock shale» è quasi certamente un errore del riassunto per «rock salt» (lo snippet di ricerca della stessa pagina diceva «some limestones and shales», e Jimeno ha «shales, salts and some limestones» [seconda mano]).
- **[seconda mano]** Snippet di ricerca del capitolo 27 di Jimeno et al. (*Drilling and Blasting of Rocks*, 1995), «Initiation sequence and delay timing»: tabella in **ms per metro di spaziatura** — 6–7 (rocce più tenere), 5–6 («shales, salts and some limestones»), 4–5 («compact limestones and marbles, granites…»); lo snippet attribuisce la tabella a **Winzer e Ritter (1980)** e altrove il testo rimanda a «Konya and Walter, Table 27.1» per il calcolo dei tempi — [Jimeno cap. 27, tsst.mn (non apribile: 503)](https://tsst.mn/assets/uploads/techs/8af90-udaashruulah-hugatsaa-by-c.-l.-jimeno.pdf)
- **[seconda mano]** Documento indonesiano su Scribd «Teknik Peledakan»: TH 5,7–6,6 ms/m (arenaria, marna, carbone, argilla), 4,7–5,7 (calcare, sale, scisto), 3,8–4,7 (calcare compatto, marmo, granito, gneiss) — [Scribd 438389587](https://www.scribd.com/document/438389587/Teknik-Peledakan)
- **[letto]** USBR, *Engineering Geology Field Manual*, vol. II, cap. 19, pp. 235–236 (non è Konya, ma è una regola federale aperta): «The delay time between holes in a row should be between 1 and 5 ms per foot (0.3 m) of **burden**. Delay times less than 1 ms per foot of burden cause premature shearing between holes, resulting in coarse fragmentation.» … «A delay of 3 ms per foot (0.3 m) of burden gives good results in many types of rock.» … «Where airblast is a problem, the delay between holes in a row should be at least 2 ms per foot of **spacing**.» — [USBR EGFM cap. 19](https://www.usbr.gov/tsc/techreferences/mands/geologyfieldmanual-vol2/Chapter19.pdf)
- **[letto]** Teller, *Fundamentals of Blasting and Reclamation Workshop* (1994), Washington DNR, cap. 8 «Delay Systems», p. 41: «Principle 4: … there should be no less than 10 ms between holes» (il PDF OCR scrive «JO» per «10») — [WA DNR](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- **[letto-riassunto]** Petr Explosives Group (blog di un fornitore): «Hole delay ≈ 1–3 ms per foot of spacing», circa 2 ms/ft come punto di partenza — [Petr Explosives](https://petrexplosivesgroup.com/row-to-row-vs-hole-to-hole-timing-most-confused-concept-in-blast-design)

### Inferences
- **[dedotto] Conversione in ms/m.** 1 ft = 0,3048 m, quindi un valore in ms/ft si moltiplica per 1/0,3048 = **3,281** per avere ms/m. TH: 1,8–2,1 ms/ft → **5,9–6,9 ms/m**; 1,5–1,8 → **4,9–5,9**; 1,2–1,5 → **3,9–4,9**; 0,9–1,2 → **3,0–3,9** ms/m di spaziatura. Arrotondate sono 6–7 / 5–6 / 4–5 / 3–4 ms/m, cioè la tabella metrica di Jimeno: è la **stessa tabella**, in unità diverse. I valori indonesiani (5,7–6,6; 4,7–5,7; 3,8–4,7) sono la stessa tabella moltiplicata per un fattore di circa 3,15 invece di 3,28 — una conversione approssimata, non dati diversi. Esempio: S = 4 m in calcare compatto → t_H = 4 × (3,9–4,9) ≈ 16–20 ms.
- **[dedotto]** USBR dice «per piede di **burden**» (1–5, tipico 3 ms/ft ≈ 3,3–16, tipico ~10 ms/m), Konya/Austin Powder dice «per piede di **spaziatura**» (0,9–2,1 ms/ft ≈ 3–7 ms/m). Sono due regole diverse, e non vanno mescolate.

### Gaps
- Non ho potuto aprire la tabella **nella fonte primaria Konya** (FHWA-HI-92-001, *Surface Blast Design* 1990, foglio *Blast Design Formulas* di Precision Blasting Services): l'attribuzione a Konya della tabella TH qui sopra è **[seconda mano]** (snippet e citazioni), mentre i valori li ho letti in Austin Powder, che non cita la fonte. Numero di pagina della tabella nel manuale FHWA: non trovato.
- L'attribuzione di Jimeno (Winzer & Ritter 1980 contro Konya & Walter) non l'ho potuta verificare: il capitolo non si è aperto.

## 2. TR: ritardo fila-fila per unità di BURDEN, per risultato voluto

### Takeaway
La tabella TR di Konya è in **ms per piede di burden**, formula t_R = TR × B (B in ft): <2 (violento, molto airblast e backbreak), 2–3 (cumulo alto vicino al fronte), 3–4 (cumulo medio), 4–6 (cumulo sparpagliato, backbreak minimo), e secondo una fonte 7–14 (getto del burden). **Nessuna fonte che abbia aperto la riporta**: tutti i valori sono **[seconda mano]**, con due snippet indipendenti che concordano.

### Cited Findings
- **[seconda mano]** Snippet del foglio *Blast Design Formulas* di Calvin Konya (Precision Blasting Services, Montville), copia su Scribd/dokumen.tips: «Violent excessive air-blast and back-break **2** · High pile close to face, moderate air-blast and back-break **2 - 3** · Average pile height, average air-blast and back-break **3 - 4** · Scattered pile with minimum back-break **4 - 6**»; «Drtr = Delay time between consecutive rows [ms] B = Maximum burden in front of a row of holes [ft]» — [dokumen.tips (403)](https://dokumen.tips/documents/blast-design-formulas.html); [pdfcoffee (403)](https://pdfcoffee.com/blast-design-formulas-pdf-free.html)
- **[seconda mano]** Snippet di «Drilling and blasting practices in Nevada's open-pit mines» (ResearchGate), tabella attribuita a Konya & Walter (1990): <2 ms/ft violento/airblast/backbreak; 2–3 cumulo alto vicino al fronte, airblast moderato; 3–4 cumulo medio; 4–6 sparpagliato, backbreak minimo; **7–14 «burden cast»**. Esempio: burden medio 5,2 m (17 ft) × 3–4 ms/ft → 51–68 ms — [ResearchGate](https://www.researchgate.net/publication/285526864_Drilling_and_blasting_practices_in_Nevada's_openpit_mines)
- **[seconda mano]** Snippet di epdf.pub (FHWA-HI-92-001, testo OCR rovinato): la formula fila-fila t_R con B in ft «does not consider the rock types or explosive load»; per tiri a 6 o più file quando conta il controllo della parete, «row-to-row delays may be expanded to as much as 10-20 ms/ft» — [epdf.pub (403)](https://epdf.pub/rock-blasting-amp-overbreak-control.html)
- **[seconda mano]** Scribd indonesiano: TR in ms/m, con «Rockpile tersebar dengan backbreak minimum» (cumulo sparpagliato, backbreak minimo) = **12,5–18,8 ms/m** — [Scribd 438389587](https://www.scribd.com/document/438389587/Teknik-Peledakan)
- **[letto-riassunto]** Austin Powder: solo intervallo e valore di default per il fila-fila, 2,0–15,0 ms/ft di burden, default 8,5; nessuna tabella per risultato — [Austin Powder](https://austinpowder.com/unitedstates/blasters-guide/?language=English)
- **[letto]** USBR EGFM cap. 19, p. 236: «The delay time between rows should be two to three times the delay time between holes in a row … If the delay between rows is too short, movement in the back rows will be upward rather than outward» — [USBR](https://www.usbr.gov/tsc/techreferences/mands/geologyfieldmanual-vol2/Chapter19.pdf)
- **[letto]** Teller (WA DNR 1994), p. 41, scuola diversa e valori molto più lunghi: «Timing between rows should be no less than 10 millisecond per foot of burden»; dallo studio di due anni sulla Coquihalla Highway (B.C.) «a minimum of 10 milliseconds per foot of burden is required for good fragmentation … and as much as 15 milliseconds per foot of burden as an optimum»; profilo del cumulo regolabile limitando a tre file; «If a low profile is needed, an increase of timing between rows to as much as 25 milliseconds per foot of burden» — [WA DNR](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- **[seconda mano]** Articolo di Precision Blasting Services sulle miniere di carbone: la seconda fila oltre 8 ms/ft di burden «for a perfect scenario» — [coal.epubxp.com](https://coal.epubxp.com/i/1066352/27)

### Inferences
- **[dedotto] Conversione in ms/m** (×3,281): <2 ms/ft → **<6,6 ms/m**; 2–3 → **6,6–9,8**; 3–4 → **9,8–13,1**; 4–6 → **13,1–19,7**; 7–14 (getto) → **23–46 ms/m** di burden. Il «12,5–18,8 ms/m» indonesiano è 4–6 ms/ft moltiplicato per ~3,13: la stessa riga «sparpagliato», convertita in modo approssimato. Esempio: B = 3,5 m, cumulo medio → t_R = 3,5 × (9,8–13,1) ≈ 34–46 ms.
- **[dedotto]** Le scuole non sono d'accordo, e di un fattore 2–5: Konya 2–6 ms/ft (TR), Teller ≥10, ottimo 15, fino a 25 ms/ft; Austin Powder default 8,5; USBR «2–3 volte il foro-foro» (cioè 2–15 ms/ft di burden). Un valore TR «di Konya» va dichiarato come tale, non come consenso.

### Gaps
- Tabella TR non letta in nessuna fonte primaria: né la pagina FHWA, né *Surface Blast Design*, né il foglio di Precision Blasting. Le parole esatte delle righe vengono da uno snippet; la riga 7–14 «cast» compare in **una** sola fonte secondaria.

## 3. Il «6–7, 4–5, 3–4 ms/m di BURDEN» attribuito a Konya & Walter è una citazione sbagliata del TH per spaziatura?

### Takeaway
Quasi certamente sì **[dedotto]**: i numeri sono la tabella TH di Konya (ms/ft di **spaziatura**) convertita in ms/m, con la parola «burden» al posto di «spacing» e una delle quattro classi saltata. E lo stesso articolo di Onederra & Esen, poche pagine dopo, chiama la stessa regola «6-7 ms/m of **spacing**».

### Cited Findings
- **[letto]** Onederra & Esen (JKMRC), «Selection of inter-hole and inter-row timing for surface blasting – an approach based on burden relief analysis», §2, p. 1–2: «…the application of simple rules such as those documented by Jimeno et al. (1995). The list includes recommendations by Bauer who suggests delay times of 5-7 ms/m of burden in blasts with holes of 38 to 311 mm diameter; Bergman et al. and Fadeev et al. suggesting 3-6 ms/m and 4-8 ms/m, respectively and Konya & Walter proposing delay times of 6-7 ms/m, 4-5 ms/m and 3-4 ms/m of burden for low, medium and high strength rocks respectively.» — [Onederra & Esen, PDF](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf)
- **[letto]** Stesso articolo, caso di studio: «The design 1 configuration was based on the "rule of thumb" of 6-7 ms/m of **spacing** for low strength rock environments»; Tabella 1: burden 8 m, spaziatura 9 m; Tabella 2, Design 1: inter-hole **42 ms**, inter-row 65 ms — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf)
- **[seconda mano]** Jimeno cap. 27: la tabella metrica è «per metro di spaziatura» con quattro classi a 6–7 / 5–6 / 4–5 / (3–4) — [Jimeno, tsst.mn](https://tsst.mn/assets/uploads/techs/8af90-udaashruulah-hugatsaa-by-c.-l.-jimeno.pdf)

### Inferences
- **[dedotto]** Prova numerica: 1,8–2,1 / 1,2–1,5 / 0,9–1,2 ms/ft × 3,281 = 5,9–6,9 / 3,9–4,9 / 3,0–3,9 ms/m → «6–7, 4–5, 3–4». Sono la prima, la terza e la quarta classe della tabella TH; manca la seconda (5–6 ms/m, «some limestones, rock salt, shales»), probabilmente perché chi l'ha ridotta a «bassa/media/alta resistenza» ha tenuto tre righe su quattro. La grandezza è per **spaziatura**, non per burden: con burden < spaziatura, leggerla «per burden» accorcia leggermente i ritardi.
- **[dedotto]** Non è il TR: il TR di Konya per burden, convertito, vale 6,6–19,7 ms/m e cresce col risultato voluto, non con la durezza della roccia.
- **[dedotto]** Il caso di studio non segue nemmeno lui la propria regola: 42 ms su 9 m di spaziatura sono **4,7 ms/m** (su 8 m di burden 5,25 ms/m), non 6–7 ms/m (che darebbe 54–63 ms). Da segnalare come incoerenza interna della fonte, non da correggere.

### Gaps
- Non ho potuto aprire Jimeno (1995) per vedere se l'errore «di burden» nasce lì o in Onederra & Esen.
