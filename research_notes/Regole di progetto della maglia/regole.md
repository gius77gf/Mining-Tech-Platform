# Regole empiriche di progetto della maglia di volata in cava (solo la metà sul mondo)

Note di ricerca, 01/12/2026. Legenda: **[letto]** = ho aperto il testo primario (pagina o PDF estratto con `pdftotext`); **[seconda mano]** = solo snippet di ricerca o citazione dentro un altro testo; **[dedotto]** = conto o inferenza mia. Conversioni usate: 1 ms/ft = 3,281 ms/m; 1 lb/yd³ = 0,5933 kg/m³; 0,3048 m/ft ÷ 25,4 mm/in = 0,012.

⚠️ **Limite dichiarato all'inizio**: il testo primario più importante, **FHWA-HI-92-001 «Rock Blasting and Overbreak Control» (dicembre 1991, Konya & Walter, NHI)**, **non l'ho potuto aprire**. La copia su vulcanhammer.net e quella su rosap.ntl.bts.gov superano il limite di 10 MB di WebFetch (`maxContentLength size of 10485760 exceeded`); lo stesso per il modulo OSMRE «Blaster's Training Modules – Module 3 – Surface Blast Design». Non era un blocco del contenitore: altri PDF si aprivano. Quindi le tabelle di Konya qui sotto vengono da **una riproduzione didattica** (Peurifoy/Assakkaf, che riporta la «Table 13-3» del libro di testo) e, per i ritardi, solo da **citazioni**. Chi deve chiudere i dubbi sui ritardi deve aprire il PDF FHWA in locale (vedi Gaps).

---

## 1. Spaziatura/burden (S/B) — lo strumento segna «buono» 1,0–1,4, avviso fuori da 0,85–1,6

### Takeaway
Nessuna fonte letta dà una «fascia buona» unica: Ash/PSU dice KS 1–1,3; Konya (via Peurifoy) dà formule che dipendono da **rigidezza H/B e da istantaneo/ritardato** (S = 1,4B per ritardati con H/B ≥ 4, con tolleranza ±15%); un manuale di workshop statale vuole S/B **≥ 1,2 (6:5)** quando si usano ritardi e cita S = 2B come «ottimo» della letteratura. La fascia 1,0–1,4 dello strumento è dentro l'insieme delle fonti, ma il limite basso 1,0 (maglia quadrata) è esplicitamente **sconsigliato con i ritardi** da una delle fonti.

### Cited Findings
- [letto] Ash, come riportato nel corso Penn State MNG 230 (Lesson 8.3.1 Bench Blasting): «KS = 1 to 1.3», con S = KS × B; ipotesi esplicite: **ANFO standard** e roccia di densità **circa 2,5 g/cm³**; per altri esplosivi KBx = KB × (BSx)^½ — [PSU MNG230 8.3.1](https://courses.ems.psu.edu/mng230/node/869)
- [letto] Lo stesso corso, in un esempio, usa un rapporto S:B «handbook-style» di **1,25** e ricava B = (0,56 × Mc / PF)^½; avverte che 0,56 vale solo per quell'esempio — [PSU MNG230 8.3.1](https://courses.ems.psu.edu/mng230/node/869)
- [seconda mano] Una presentazione sul metodo di Ash riporta KS = **1,2–1,5** per fori di grande diametro sparati in sequenza e **1,5–1,8** per fori di piccolo diametro; e che con S/B troppo alto le cariche adiacenti non interagiscono — [slideshare «Surface blast design»](https://www.slideshare.net/slideshow/surface-blast-design082519pdf/262331705)
- [letto] Konya, nella riproduzione di Peurifoy «Construction Planning, Equipment and Methods», 6ª ed., cap. 13 (lezione di I. Assakkaf, Univ. of Maryland, ENCE 420, 2003): la spaziatura «è controllata dalla temporizzazione d'innesco e dal rapporto di rigidezza»; banco basso se L/B < 4, alto se ≥ 4; quattro casi: istantaneo 1 < L/B < 4 → **S = (L + 2B)/3**; istantaneo L/B ≥ 4 → (nella fonte la formula è illeggibile; vedi Gaps); ritardato 1 < L/B < 4 → **S = (L + 7B)/8** (nel PDF la formula esce «L+/B», ricostruita [dedotto] dal testo di riferimento «equations 13-8 and 13-9, p. 388»); ritardato L/B ≥ 4 → **S = 1,4B**. «Lo spaziamento in campo dovrebbe essere entro ±15% del valore calcolato» — [Assakkaf/Peurifoy, EPA SDMS 550567](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] Esempio numerico della stessa fonte: foro 4 in, ANFO sfuso, banco 35 ft, B = 8 ft, ogni foro su ritardo proprio: L/B = 4,4 → S = 1,4 × 8 = 11,2 ft, campo ammesso **9,5–12,9 ft** (±15%); la maglia 8 × 8 proposta dall'impresa «non è OK» — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] Manuale del workshop «Fundamentals of Blasting and Reclamation Blasting» (Washington DNR, Division of Geology and Earth Resources, 28–30 giugno 1994; autore non nominato, con disclaimer «should not be cited»), cap. 8, Principle 1: «quando si usano i ritardi, la maglia dovrebbe essere rettangolare, con spaziatura/burden di **almeno 6:5**, cioè B = S × 0,833». Motiva: con S = B i fori fessurano verso i vicini e all'indietro; a 6:5 «poca o nessuna fessurazione» verso i fori adiacenti — [WA DNR blasting workshop 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [letto] Stesso manuale: «quando la spaziatura è il doppio del burden, S = 2 e B = 1, si ottiene la frammentazione ottima… spesso citato in letteratura», ma avverte che si intende il burden **effettivo** (dopo lo sparo del foro precedente), e che un 2:1 **progettato** produce un fronte «a dente di sega» con blocchi fra i fori — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [letto] Stesso manuale, cap. 7 «Rule One»: «la spaziatura fra i fori non dovrebbe superare **metà della profondità del foro**» (profondità totale, sottoperforazione compresa), per evitare crateri, lancio e rottura irregolare al piede — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [seconda mano] Una fonte su Konya & Walter riporta che «di solito S/B è fra 1 e 2» e che con fori nella fila sparati istantaneamente invece che con breve ritardo S/B deve crescere — snippet senza testo primario, [ricerca su Konya & Walter, ResearchGate](https://www.researchgate.net/publication/236009622_An_empirical_relation_to_calculate_the_proper_burden_in_blast_design_of_open_pit_mines_based_on_modification_of_the_Konya_relation)

### Inferences
- [dedotto] Nelle formule di Konya per il caso **ritardato**, S/B non è una costante: con S = (L + 7B)/8 → S/B = (L/B + 7)/8, che per L/B = 1, 2, 3 vale **1,0 / 1,125 / 1,25**, e per L/B ≥ 4 vale **1,4** (con ±15% → 1,19–1,61). Quindi una fascia «buona» 1,0–1,4 fissa ignora la dipendenza da H/B: su banco alto (H/B ≥ 4) Konya vorrebbe ~1,4 (e 1,19 sarebbe il minimo ammesso), su banco basso (H/B = 2) ~1,1.
- [dedotto] Il limite superiore d'avviso 1,6 combacia quasi esattamente con 1,4 × 1,15 = 1,61 di Konya; il limite inferiore 0,85 invece non ha riscontro: nessuna fonte letta raccomanda S < B in produzione.
- [dedotto] Le formule per l'**istantaneo** (S = (L+2B)/3 → S/B = 1,0–2,0 per L/B 1–4; S = 2B per banco alto, valore da confermare) danno S/B più alti: uno strumento che usa la stessa fascia per istantaneo e ritardato contraddice Konya.

### Gaps
- La formula di Konya per «istantaneo, L/B ≥ 4» nel PDF letto è illeggibile; a memoria è S = 2B, **non verificato** (va letta nel FHWA-HI-92-001).
- Non ho trovato in testo primario Jimeno, Hustrulid, né le guide Dyno Nobel / Orica / Atlas Copco su S/B.

---

## 2. Rapporto di rigidezza H/B — lo strumento: buono ≥ 3, avviso sotto 2

### Takeaway
La tabella di Konya è confermata (letta in riproduzione): H/B = 1 «poor/severe», 2 «fair», 3 «good», ≥ 4 «excellent», e **oltre 4 nessun beneficio**. La soglia «buono ≥ 3» dello strumento coincide con la classe «good»; l'avviso sotto 2 coincide con il passaggio da «fair» a «severe». Konya usa 4 anche come confine fra banco «basso» e «alto» per le formule della spaziatura.

### Cited Findings
- [letto] «Table 3. Stiffness Ratio's Effect on Blasting Factors (Table 13-3, Text)»: SR 1 / 2 / 3 / >4 → Fragmentation **Poor / Fair / Good / Excellent**; Air Blast, Flyrock, Ground Vibration **Severe / Fair / Good / Excellent**; «Stiffness Ratios above 4 yield no increase in benefit». SR = altezza del banco L diviso burden B — [Assakkaf/Peurifoy, EPA SDMS 550567](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] Stessa fonte: «un SR minore di 4 è considerato banco basso, un banco alto ha SR di 4 o più»; in un esempio si sceglie il diametro per avere «un rapporto di rigidezza minimo di 3» (SR = 3,06 > 3 OK) — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)
- [seconda mano] Il manuale Ohio DOT (Item 208 Rock Blasting) riproduce la stessa tabella e alla riga L/B = 1 aggiunge il commento «do not shoot, redesign» e «severe backbreak and toe problems» — [Ohio DOT MOP 208](https://www.dot.state.oh.us/Divisions/ConstructionMgt/OnlineDocs/2009MOP/200%20Earthwork/208/208%20Rock%20Blasting.htm)
- [seconda mano] La tabella è attribuita a Konya, che avrebbe «sviluppato pienamente» il termine come rapporto altezza banco/burden — [Pit & Quarry, «Blasting mechanics revisited»](https://www.pitandquarry.com/blasting-mechanics-revisited-the-mechanics-of-rock-breakage/)
- [letto] Vincolo affine ma espresso su S: «la spaziatura non dovrebbe superare metà della profondità del foro» (H_foro/S ≥ 2) — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)

### Inferences
- [dedotto] La tabella è **qualitativa e a gradini interi**: non c'è un valore fra 2 e 3 né una «fascia» continua. Trattare 2,9 come «avviso» e 3,0 come «buono» è una discretizzazione dello strumento, non della fonte.
- [dedotto] Konya usa L = **altezza del banco** (non lunghezza del foro). Uno strumento che usa la profondità del foro (con sottoperforazione) sovrastima H/B di circa J/B ≈ 0,3.

### Gaps
- Non ho letto la pagina originale FHWA della tabella, né la sua versione nel libro «Blast Design» (Konya & Walter 1990/Konya 1995).

---

## 3. Burden/diametro (B/Ø) — lo strumento: 23–28 ANFO (≤ 1,0 g/cc), 27–33 esplosivi densi (emulsione)

### Takeaway
La formula di Konya **B = (2·SGe/SGr + 1,5)·De** (B in ft, De in pollici) è confermata in lettura; in metrico B[m] = 0,012·(2·SGe/SGr + 1,5)·De[mm] è la stessa formula (0,3048/25,4 = 0,012). Applicata con SGr 2,2–3,2 dà B/De ≈ **24–27 per ANFO 0,85** e **27–31 per emulsione 1,2**: le fasce dello strumento sono di fatto **la formula di Konya spalmata sulle densità di roccia**, non una tolleranza attorno a un ottimo. Ash: KB = 25 in superficie con ANFO e roccia ~2,5 g/cm³.

### Cited Findings
- [letto] «An empirical formula for approximating a burden distance to be used on a first trial shot»: B = (2SGe/SGr + 1,5) De, con «B = burden, ft; SGe = specific gravity of the explosive; SGr = specific gravity of the rock; De = diameter of the explosive, in.»; esempio: esplosivo SG 1,3 in granito, De 2,75 in → **B = 6,7 ft** — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] Stessa fonte, forma «a energia»: B = 0,67·De·(Stv/SGr)^(1/3) (nel PDF «B≈0.67De∛…» è parzialmente illeggibile; nell'esempio 0,67·5·∛(…/2,6) = 12,65 ft), con Stv = «relative bulk strength compared to ANFO»; correzioni geologiche B_corretto = B × Kd × Ks, con Kd: strati fortemente inclinati verso lo scavo **1,18**, verso il fronte **0,95**, altri casi **1,00**; Ks: roccia molto fratturata/giunti deboli **1,30**, strati sottili ben cementati **1,10**, roccia massiva intatta **0,95** — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] Ash (via PSU): «KB = 20 for underground application and 25 for surface», con ANFO standard e roccia ≈ 2,5 g/cm³; «se la densità è molto più alta o più bassa» KB va riesaminato (eccezioni: carbone 1,1–1,4, peridotite 3,1–3,4); per un altro esplosivo KBx = KB·(BSx)^½ — [PSU MNG230 8.3.1](https://courses.ems.psu.edu/mng230/node/869)
- [seconda mano] Una presentazione (metodo di Ash) dà KB **23–28** per una famiglia di esplosivi al variare della densità della roccia (roccia leggera SG 2,2 → KB 28; densa SG 3,2 → KB 23) e **27–33** per emulsioni a 1,20 g/cm³ — lo snippet è troncato e non l'ho potuto aprire (la pagina slideshare non si carica in WebFetch) — [slideshare «Surface blast design»](https://www.slideshare.net/slideshow/surface-blast-design082519pdf/262331705)
- [seconda mano] Il ricercatore di ricerca ha suggerito la forma con radice quadrata «B = 0,012·De·√(2SGe/SGr + 1,5)»: **è smentita** dalla fonte letta, che scrive la formula lineare senza radice — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)

### Inferences
- [dedotto] Conti con la formula di Konya (B/De = 12·(2·SGe/SGr + 1,5)): ANFO 0,85 → SGr 2,2: **27,3**; 2,6: **25,8**; 3,2: **24,4**. Emulsione 1,2 → 2,2: **31,1**; 2,6: **29,1**; 3,2: **27,0**. Le fasce 23–28 e 27–33 dello strumento coprono questo campo con un po' di margine.
- [dedotto] Conseguenza per l'audit: nella fonte il rapporto è **una funzione della densità della roccia** (e dell'esplosivo); per una roccia nota c'è un valore, non una fascia. Una maglia su calcare 2,6 con ANFO e B/Ø = 23 sta nella fascia «buona» dello strumento ma è ~11% sotto il valore di Konya per quella roccia.
- [dedotto] Le correzioni Kd·Ks spostano B di −5%…+30%: una fascia fissa non le vede.

### Gaps
- Non ho letto la tabella originale di Ash (1963) dei KB per densità di esplosivo × densità di roccia (a memoria 20–40, non verificato); né le tabelle di Jimeno e di Atlas Copco per B/D.

---

## 4. Borraggio/burden (T/B) — lo strumento: buono 0,7–1,0, avviso fuori 0,5–1,2

### Takeaway
Konya (via Peurifoy): **T = 0,7B** «in condizioni normali», con materiale angolare di diametro medio **0,05 × diametro del foro** (1/20). Ash (via PSU): **KT = 0,7**. Il manuale WA DNR: T «il più vicino possibile al burden» (T ≈ B), e nel questionario «almeno 0,7 del burden». Una fonte NPS dà 24 diametri. La fascia 0,7–1,0 dello strumento è il campo fra le due scuole.

### Cited Findings
- [letto] «Under normal conditions, properly designed burden and explosive, and good stemming material, a stemming distance, T, of 0.7 times the burden distance, B, will be satisfactory. T = 0.7 × B»; «the stemming material should have an average diameter 0.05 times the diameter of the hole and should be angular»; troppo borraggio → scarsa rottura in sommità e più backbreak; troppo poco → i gas escono prematuramente — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] Ash (via PSU): «KT = 0.7», T = KT × B — [PSU MNG230 8.3.1](https://courses.ems.psu.edu/mng230/node/869)
- [letto] WA DNR 1994, Rule Three: «Stemming should be as near equal to the burden as possible»: se T > B blocchi in sommità («the greater the amount of stemming, the greater the amount of bouldering»), se T < B «definite possibility» di lancio; nelle formule del cap. 6 «Ts = B»; nella lista di controllo «Is the stemming equal to or greater than .7 of the planned burden?» — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [seconda mano] Manuale NPS sugli esplosivi, cap. 8: borraggio = **24 × diametro del foro** (convertito in piedi), sottoperforazione = 1/3 del borraggio — [NPS Explosives ch. 8](https://www.nps.gov/parkhistory/online_books/npsg/explosives/Chapter8.pdf) (la pagina rimanda alla home NPS; non letto)

### Inferences
- [dedotto] Con B/Ø ≈ 25, T = 0,7B ≈ 17–18 diametri; T = B ≈ 25 diametri; la regola «24 diametri» NPS cade vicino a T ≈ B. Quindi «20–30 diametri» citato nel mandato corrisponde a T/B ≈ 0,8–1,2 su maglie ANFO, non a 0,7.
- [dedotto] La dimensione del materiale di borraggio (1/20 del diametro) non è un rapporto geometrico della maglia: uno strumento che giudica solo T/B non la controlla.

### Gaps
- Non ho trovato in testo primario la fonte della «1/10–1/20» del diametro come intervallo; la fonte letta dà un valore solo, 0,05.
- Nessun limite d'avviso (0,5 / 1,2) trovato in una fonte: sono scelte dello strumento.

---

## 5. Sottoperforazione/burden (J/B) — lo strumento: buono 0,2–0,4, avviso fuori 0,1–0,55

### Takeaway
Konya (via Peurifoy): **J = 0,3B** (usato nell'esempio, «la sottoperforazione è la profondità necessaria per la carica, non la profondità di perforazione in campo»). **Contraddizione forte**: il manuale WA DNR vuole J = **0,3–0,5 della SPAZIATURA**, «sottolineato» proprio contro chi la calcola sul burden. Il NPS la lega al borraggio (1/3 di T).

### Cited Findings
- [letto] «The subdrilling distance, J, required can be approximated by the following formula» (formula illeggibile nell'estratto) — nell'esempio svolto: «The subdrilling (J) = 0.3 × B = 0.3(6) = 1.8 ft. Use 2 ft»; «Subdrilling represents the depth required for explosive placement, not a field drilling depth»; in campo si fora un po' di più per errori, franamenti, materiale caduto — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)
- [letto] WA DNR 1994, Rule Two: «Sub-drill should be from .3 to .5 of **spacing**. The word spacing is underlined to underscore the fact that some blasters insist that sub-drill should be determined from the burden»; figura con esempi «SD = .37 S» e «SD = .25 S» — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [seconda mano] NPS: sottoperforazione = 1/3 × borraggio — [NPS Explosives ch. 8](https://www.nps.gov/parkhistory/online_books/npsg/explosives/Chapter8.pdf)
- [seconda mano] Un capitolo di Hustrulid (estratto su Scribd, testo corrotto) indica una sottoperforazione «dell'ordine di 2D» — [Scribd Hustrulid ch. 4](https://www.scribd.com/doc/248995248/Hustralid-Ch-4)

### Inferences
- [dedotto] Convertita sul burden con S/B = 1,2–1,4, la regola WA DNR (0,3–0,5 S) dà J/B ≈ **0,36–0,70**: il limite alto supera l'avviso 0,55 dello strumento. Con la regola NPS (T = 24 Ø, J = 8 Ø) e B ≈ 25 Ø, J/B ≈ **0,32**. Con «2D» di Hustrulid, J/B ≈ **0,08**: sotto l'avviso 0,1 dello strumento. Le fonti coprono quindi 0,08–0,70; la fascia 0,2–0,4 sta intorno al valore di Konya.

### Gaps
- Non trovata in testo primario la dipendenza della sottoperforazione dalla stratificazione (piano di strato al piede) né da Jimeno/Atlas Copco.

---

## 6. Carica specifica (powder factor) — lo strumento: buono 0,30–0,55 kg/m³, avviso fuori 0,22–0,70

### Takeaway
L'unico valore numerico letto è del manuale WA DNR: volata con fronte libero **0,75–1 lb/yd³ = 0,445–0,593 kg/m³**; volata senza fronte (sinking cut) **≥ 1 lb/yd³ (0,593 kg/m³)** in roccia non consolidata e **1,25 lb/yd³ (0,742 kg/m³)** in roccia massiva. Le altre fonti lette danno solo la definizione. La fascia dello strumento è più bassa di quella fonte nel limite inferiore.

### Cited Findings
- [letto] WA DNR 1994, Rule Four: «The powder factor for a "free face" blast should be between .75 pounds per cubic yard, and 1 pound per cubic yard»; «0,75 lb/yd³ dovrebbe bastare per la roccia più dura e competente, purché tutto il resto del sistema sia progettato per quella formazione»; oltre 1 lb/yd³ «non aumenta la rottura, getta la roccia più lontano»; senza fronte libero «no less than 1 pound per cubic yard» (non consolidata) e «1.25 pounds per cubic yard for more massive formations» — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [letto] PSU: PF = (Mc × Lc)/(B × S × L) in lb/ton, lb/yd³, kg/t o kg/m³; ipotesi di progetto Lc = 70% di L — [PSU MNG230 8.3.1](https://courses.ems.psu.edu/mng230/node/869)
- [letto] Peurifoy/Assakkaf definisce PF come peso dell'esplosivo nella colonna diviso il volume abbattuto, colonna = L + J − T; nessun intervallo raccomandato — [Assakkaf/Peurifoy](https://semspub.epa.gov/work/01/550567.pdf)

### Inferences
- [dedotto] Con le regole geometriche dei punti 1–5 la carica specifica **non è un parametro indipendente**, e non dipende nemmeno dal diametro: PF = ρe·(π/4)·(1 + J/H − T/H) / ((B/Ø)²·(S/B)). Conto mio (script, colonna piena a fondo foro, ANFO 850 kg/m³, B/Ø = 25, H/B = 4, J/B = 0,3): S/B 1,0 → **0,96 / 0,88** kg/m³ (T/B 0,7 / 1,0); S/B 1,2 → **0,80 / 0,73**; S/B 1,4 → **0,69 / 0,63**. Cioè una maglia con tutti i rapporti dentro le fasce «buone» dello strumento dà con ANFO a colonna piena **0,63–0,96 kg/m³**, sopra la fascia buona 0,30–0,55 e in gran parte sopra l'avviso 0,70. Le due regole dello strumento sono quindi **in tensione fra loro** a meno di colonne ridotte (cariche frazionate, borraggio intermedio) o B/Ø al limite alto (con B/Ø = 28, S/B 1,4, T/B 1,0 → ≈ 0,50). Da notare che la fascia WA DNR (0,45–0,59 kg/m³) è anch'essa sotto questi valori.

### Gaps
- Non ho trovato in testo primario intervalli di carica specifica per tipo di roccia (Jimeno, Atlas Copco, Dyno Nobel, Orica, ICI). I numeri tipici «0,3–0,6 kg/m³ per il calcare» circolano ma **non li ho letti**: da non usare senza fonte.

---

## 7. Ritardi fra fori (inter-hole) e fra file (inter-row) — e la questione «per metro di SPAZIATURA o di BURDEN?»

### Takeaway
Questo è il punto più fragile, e la risposta onesta è che **le fonti non sono d'accordo né sui valori né sull'unità**. Ciò che ho letto:
- **Konya & Walter citati da Onederra & Esen (JKMRC)**: 6–7 / 4–5 / 3–4 **ms/m di burden** per rocce di resistenza bassa / media / alta, ripresi dall'elenco di Jimeno et al. (1995); nello stesso articolo, la «regola del pollice» **6–7 ms/m di SPAZIATURA** per roccia tenera. Stesso numero, due unità diverse, nello stesso testo.
- **Stagg (USBM, 1987)**: ritardi **fra fori di una sola fila**, espressi **per piede di BURDEN**: frammentazione più fine fra **1 e 17 ms/ft** (3,3–56 ms/m), grossolana sotto 1 ms/ft e sopra 17 ms/ft.
- **WA DNR 1994**: fra file **≥ 10 ms/ft di burden** (≈ 33 ms/m), ottimo **15 ms/ft** (≈ 49 ms/m), fino a **25 ms/ft** (≈ 82 ms/m) per un cumulo basso; fra fori **≥ 10 ms** assoluti.
- **Onederra & Esen**: fra fori ≤ Tmin (tempo minimo di risposta), fra file **1,5–3,0 × Tmin**.

Il ritardo fra fori dello strumento (3–7 ms/m di spaziatura) coincide **numericamente** con i valori «Konya & Walter» del ramo Jimeno/JKMRC — ma quelli sono dichiarati **per metro di burden**. Il ritardo fra file dello strumento (8–15 ms/m di burden) è **molto più corto** di tutte le fonti lette sugli intervalli fra file (≥ 33 ms/m WA DNR; > 8 ms/ft ≈ 26 ms/m Konya per il cast blasting, seconda mano).

### Cited Findings
- [letto] Onederra I. & Esen S., «Selection of inter-hole and inter-row timing for surface blasting – an approach based on burden relief analysis», JKMRC, University of Queensland: «Preliminary design guidelines… such as those documented by Jimeno et al. (1995). The list includes recommendations by **Bauer** who suggests delay times of **5-7 ms/m of burden** in blasts with holes of 38 to 311 mm diameter; **Bergman et al.** and **Fadeev et al.** suggesting **3-6 ms/m and 4-8 ms/m**, respectively and **Konya & Walter** proposing delay times of **6-7 ms/m, 4-5 ms/m and 3-4 ms/m of burden for low, medium and high strength rocks** respectively» — [Onederra & Esen (PDF)](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf)
- [letto] Stesso articolo: (Chiappetta 1998) «the delay time between holes in a row should be less or equal to the minimum response time… the delay time between rows should be of the order of **1.5 to 3.0 times the minimum response time** to maximise material displacement and/or create a loose muckpile» — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf)
- [letto] Stesso articolo, caso di dimostrazione (B 8 m, S 9 m, Ø 241 mm, WRANFO 0,99 g/cm³, roccia tenera, Tmin stimato 57–86 ms, più probabile 71 ms): «Design 1 configuration was based on the "rule of thumb" of **6-7 ms/m of spacing** for low strength rock environments» con inter-hole **42 ms** e inter-row **65 ms**; Design 2 (0,9 e 2 × Tmin): inter-hole **65 ms**, inter-row **150 ms** — [Onederra & Esen](https://miningandblasting.wordpress.com/wp-content/uploads/2009/09/selection-of-inter-hole-and-inter-row-timing-based-on-burden-relief-analysis.pdf)
- [letto] Stagg M.S. (1987), «Influence of blast delay time on rock fragmentation: One-tenth scale tests», Int. J. of Surface Mining 1:215–222 (US Bureau of Mines, Twin Cities): banco di dolomia alto 45 in, **18 volate a fila singola**, burden 15 in, spaziature 21 e 30 in (S/B 1,4 e 2,0), ritardi 0–45 ms «equivalent to 0 to 36 ms/ft of burden». «The finest fragmentation occurred at blasthole delay intervals of **1 to 17 ms/ft of burden**… Coarse fragmentation resulted from short delays (<1 ms/ft), where breakage approached presplit conditions… Coarse fragmentation also resulted from long delays (>17 ms/ft), with explosive charges acting independently»; i ritardi > 24 ms/ft sono peggiori; confronto con Winzer: «substantial improvement… as delays increase to 1 ms/ft, slightly coarser fragmentation between 6 and 7 ms/ft, and continued improvement to 10 ms/ft» — [Stagg 1987, CDC stacks](https://stacks.cdc.gov/view/cdc/219777/cdc_219777_DS1.pdf)
- [letto] WA DNR 1994, Principle 3: «Timing between rows should be no less than 10 millisecond per foot of burden»; dallo studio di due anni sulla Coquihalla Highway (British Columbia): «a minimum of **10 milliseconds per foot of burden** is required for good fragmentation with the lowest powder factor… and as much as **15 milliseconds per foot of burden** as an optimum»; limitando le file a tre, il profilo del cumulo si regola: «If a high profile is wanted, a decrease in timing between rows… If a low profile is needed, an increase of timing between rows to as much as **25 milliseconds per foot of burden**». Principle 4: «there should be no less than 10 ms between holes» (valore assoluto). Principle 2: nessuna coppia di fori adiacenti sullo stesso ritardo — [WA DNR 1994](https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf)
- [seconda mano] Konya, Worsey & Konya (Precision Blasting Services) su Coal Age, cast blasting: il tempo fra file «will vary, but in almost all cases will be **more than 8 ms/ft of burden** for a perfect scenario — with many situations requiring much more time» — [Coal Age](https://coal.epubxp.com/i/1066352/27)
- [seconda mano] A. Konya su Pit & Quarry: con tempi fra file troppo brevi il burden «vero» cresce: un burden di 10 ft con 25 ms fra file si comporta come un burden di **20 ft**; tempi sbagliati → espulsione del borraggio, sollevamento, backbreak, vibrazioni — [Pit & Quarry, «Rhythmic timing practices»](https://www.pitandquarry.com/rhythmic-timing-practices-in-drilling-and-blasting-applications/)
- [seconda mano] Modulo OSMRE per fochini (Module 3): una regola «2 milliseconds per foot of burden» per i ritardi di massima frammentazione, senza attribuzione a Konya — [OSMRE Module 3](https://www.osmre.gov/sites/default/files/inline-files/Module3_0.pdf) (PDF > 10 MB, non letto)
- [seconda mano] Uno studio su arenaria (2020) trova la frammentazione migliore con ritardi fra file di **15–25 ms/m di burden effettivo**, e **10–17,85 ms/m** per l'arenaria più resistente; ritardi fra file più corti → cumulo alto e stretto vicino al fronte, poca proiezione — [core.ac.uk 326041563](https://core.ac.uk/download/326041563.pdf) (403, non letto)

### Inferences
- [dedotto] **Spaziatura o burden?** Nessuna fonte letta esprime il ritardo **fra fori** per metro di **spaziatura**, tranne la «rule of thumb» senza autore in Onederra & Esen; Stagg e la lista Jimeno/JKMRC lo esprimono **per burden**. Nel caso demo, 42 ms su S = 9 m fa 4,7 ms/m di spaziatura (5,25 ms/m di burden): nessuna delle due letture riproduce «6–7» — cioè anche l'esempio è incoerente con la regola che dichiara di applicare.
- [dedotto, da memoria, NON verificato] Nella mia memoria della tabella FHWA di Konya & Walter le costanti fra fori (TH) sono **in ms per piede di spaziatura** (6–7 sabbie/marne/carbone, 5–6 alcuni calcari, 4–5 calcari compatti/marmi/graniti, 3–4 diabasi/gneiss compatti) e quelle fra file (TR) **in ms per piede di burden** (2–3 violenza/airblast/backbreak, 3–4 cumulo alto vicino al fronte, 4–5 cumulo medio, 6–14 cumulo sparso con minimo backbreak). Se fosse così: (a) i «3–4…6–7 ms/m» della lista Jimeno/JKMRC sarebbero una **conversione persa** (ms/ft riscritto ms/m: il valore vero sarebbe ≈ 10–23 ms/m), e lo strumento la erediterebbe; (b) 8–15 ms/m fra file = 2,4–4,6 ms/ft cadrebbe nella fascia «violenza/cumulo alto» di Konya, non in quella «buona». **Questa ipotesi va verificata aprendo il PDF FHWA prima di qualunque modifica**: è esattamente il genere di numero che non si scrive sulla parola.
- [dedotto] Le fonti lette sugli intervalli **fra file** (WA DNR ≥ 33 ms/m; Konya cast > 26 ms/m; Onederra 1,5–3 × Tmin, nel demo 65–150 ms su 8 m = 8–19 ms/m) danno valori che vanno da ~8 a ~80 ms/m: la fascia 8–15 dello strumento coincide solo con la parte bassa del caso JKMRC (roccia tenera, foro da 241 mm).
- [dedotto] Il rapporto fra-file/fra-fori conta più dei valori assoluti: tutte le fonti vogliono il ritardo fra file **più lungo** di quello fra fori (Onederra: 1,5–3 × contro ≤ 1 × Tmin).

### Gaps
- **La tabella originale di Konya & Walter (FHWA-HI-92-001, capitolo sui ritardi)**: valori, unità (ft o m; spaziatura o burden) ed effetti. Non letta: il PDF supera 10 MB su tutte e due le copie trovate ([vulcanhammer](https://vulcanhammer.net/wp-content/uploads/2017/01/fhwa-hi-92-001.pdf), [ROSA P](https://rosap.ntl.bts.gov/view/dot/743)). Verifica consigliata: scaricare il PDF nel contenitore e cercare «TH» / «TR» con `pdftotext`.
- Jimeno et al. (1995) «Drilling and Blasting of Rocks»: non letto; la sua lista è nota solo tramite Onederra & Esen.
- Guide Dyno Nobel / Orica / Atlas Copco «Surface Drilling»: nessun testo primario trovato in questa sessione.

---

## Contraddizioni fra fonti da tenere presenti (riepilogo)
- **Sottoperforazione**: 0,3 **B** (Konya/Peurifoy) contro 0,3–0,5 **S** (WA DNR, che lo sottolinea apposta) contro 1/3 del borraggio (NPS) contro ~2 Ø (Hustrulid, seconda mano).
- **Borraggio**: 0,7 B (Konya, Ash) contro ≈ B (WA DNR) — ma WA DNR accetta ≥ 0,7 B nella sua lista di controllo.
- **S/B**: 1–1,3 (Ash/PSU), 1,2–1,8 (Ash, presentazione), ≥ 1,2 con ritardi (WA DNR), 1,4 ± 15% su banco alto ritardato (Konya), S = 2B «ottimo» solo sul burden effettivo (WA DNR).
- **Ritardi**: stessi numeri 3–7 dichiarati «per metro di burden» (Jimeno/JKMRC) e «per metro di spaziatura» (rule of thumb nello stesso articolo); fra file, ordini di grandezza diversi fra fonti (8 → 80 ms/m).
- **Burden**: la forma con radice quadrata proposta in un riassunto di ricerca è **sbagliata**; la fonte letta usa la forma lineare.
