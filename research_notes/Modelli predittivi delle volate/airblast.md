# Previsione della sovrappressione aerea (airblast) da volate in cava

Legenda marcature: **[letto]** = fonte aperta e letta (testo o immagine della pagina); **[seconda mano]** = da snippet di ricerca o da citazione in altra fonte, testo primario NON aperto; **[dedotto]** = calcolo o inferenza mia.

Nota sul metodo: il PDF di USBM RI 8485 (copia ospitata dal sito EIS di Resolution Copper, 118 pagine) è stato scaricato e letto con `pdftotext`; la Tabella B-1 e l'elenco delle distanze scalate minime sono stati **verificati sull'immagine della pagina renderizzata** (pag. 84 e pag. 66-67 del rapporto), perché l'OCR storpiava gli esponenti. Molti siti governativi australiani (EPA WA, DES Qld, planning.vic, leg.mn.gov) hanno risposto 403/503 al fetch: è un rifiuto dei **siti**, non del contenitore.

## 1. USBM RI 8485 (Siskind, Stachura, Stagg, Kopp 1980): equazioni per tipo di volata

### Takeaway
RI 8485 non dà UNA legge: la Tabella B-1 (pag. 84) dà 14 regressioni di potenza AB = K·(D/W^(1/3))^(−b), con AB in **psi**, D in **piedi**, W in **libbre**, separate per tipo di volata (coal highwall, coal parting, metal mine highwall, quarry e quarry per direzione rispetto al fronte) e per filtro passa-alto dello strumento (0,1 / 2 / 5 Hz / C-slow). Sono **regressioni medie**, non linee al 95%: la dispersione dichiarata (errore standard trasformato) è di **4,1–9,3 dB** a 1σ. Le linee "95%"/"worst case" NON sono in Tabella B-1; il rapporto dà invece distanze scalate minime da rispettare senza monitoraggio.

### Cited Findings
- **Tabella B-1 "Equations and statistics for airblast propagation", trascritta dall'immagine della pag. 84** [letto] — [USBM RI 8485, copia PDF](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf). Legenda testuale della tabella: «AB Airblast, lb/in². D Distance, ft. W Charge weight, lbs. ¹Direction of initiation. ²Behind face. ³Opposite initiation. ⁴Front of face.»

| Tipo | Filtro | Equazione (psi; ft; lb) | r | Err. std, % | Err. std trasformato, % | N |
|---|---|---|---|---|---|---|
| Coal highwall | 0,1 Hz | AB = 0.162 (D/W^1/3)^−0.794 | 0.739 | 88.2 | 5.5 | 115 |
| Coal highwall | 2 Hz | AB = 0.146 (D/W^1/3)^−0.823 | 0.774 | 75.0 | 4.9 | 83 |
| Coal highwall | 5 Hz | AB = 0.087 (D/W^1/3)^−0.725 | 0.839 | 61.2 | 4.1 | 41 |
| Coal highwall | C-slow | AB = 0.015 (D/W^1/3)^−0.885 | 0.792 | 83.2 | 5.7 | 89 |
| Coal parting | 0,1 Hz | AB = 169 (D/W^1/3)^−1.623 | 0.587 | 120 | 6.8 | 19 |
| Coal parting | 2 Hz | AB = 49.6 (D/W^1/3)^−1.477 | 0.500 | 159 | 8.3 | 16 |
| Coal parting | 5 Hz | AB = 194 (D/W^1/3)^−1.666 (terza cifra poco leggibile sulla scansione: 1.666 o 1.686) | 0.657 | 105 | 6.2 | 16 |
| Coal parting | C-slow | AB = 41.6 (D/W^1/3)^−1.785 | 0.603 | 122 | 6.9 | 22 |
| Metal mine, highwall | 0,1 Hz | AB = 0.401 (D/W^1/3)^−0.713 | 0.679 | 138 | 7.5 | 14 |
| Quarry (tutte) | 0,1 Hz | AB = 0.246 (D/W^1/3)^−0.711 | 0.580 | 165 | 8.4 | 73 |
| Quarry¹ (direzione d'innesco) | 0,1 Hz | AB = 0.979 (D/W^1/3)^−1.120 | 0.757 | 120 | 6.9 | 10 |
| Quarry² (dietro il fronte) | 0,1 Hz | AB = 0.056 (D/W^1/3)^−0.515 | 0.571 | 145 | 7.8 | 28 |
| Quarry³ (opposto all'innesco) | 0,1 Hz | AB = 0.028 (D/W^1/3)^−0.098 | 0.050 | 193 | 9.3 | 11 |
| Quarry⁴ (davanti al fronte) | 0,1 Hz | AB = 1.317 (D/W^1/3)^−0.966 | 0.793 | 103 | 6.1 | 22 |

- Nella tabella **non compare** una riga «confined/buried» né una riga «construction»; non compaiono le linee al 95% [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf). La curva «Unconfined» (caso peggiore) esiste solo come linea grafica in Fig. B-1/B-5: «The worst case can be determined from the "unconfined" line in the propagation summary (fig. B-5)» (pag. 67) [letto].
- Distanze scalate minime «in the absence of monitoring» (pag. 66, verificato su immagine) [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf): Coal highwall **180 ft/lb^1/3**; Coal parting **500**; Quarries and mines **250**; Construction and excavation **500**; Unconfined blasting **800**. Seguito da: «Because these are necessarily restrictive, it would be an advantage to monitor enough blasts to determine typical site values, particularly for the highly variable parting shots.»
- Sulle volate di parting (App. B, pag. 77-78): «These airblasts are 10 to 15 dB higher in level than the highwall shots, although still approximately 10 dB lower than the free air levels (unconfined).» e «These data have a moderate amount of scatter, as they represent few measurements from each of many sites, with varying weather conditions, geology, and blast designs.» [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- Confinamento (App. B, da Wiss): SRP (stemming release pulse) = K·e^(−1.0·Bs) con Bs profondità scalata di seppellimento in ft/lb^1/3; riduzioni misurate «2.3 ft/lb^1/3 … 20 dB reduction (1/10); 4.6 … 40 dB (1/100); 6.8 … 60 dB (1/1000)» per fori da 9-12 pollici fino a 120 ft; per cariche sferiche 0.75 → 20 dB, 1.50 → 40 dB. Inoltre «a confined SRP being approximately one-tenth of the APP, and unconfined SRP, about two and one-half times the APP». La riga di errata in testa al PDF corregge l'equazione: «APP + SRP = K2 e-1.0 Bs». [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- Direzione rispetto al fronte: «Both Kamperman (18) and Taylor (64) observed a 5- to 10-dB difference between levels at the front and back of the pit face» e «the front direction is potentially more serious because of both the higher levels and the tendency to produce high-frequency, type 1 airblasts». Convenzione angoli: 0° = direzione d'innesco lungo il fronte, 180° opposto, 270° davanti al fronte, 90° dietro. [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- Attenuazioni citate in App. C: Vortman R^−1.1 (−6,6 dB per raddoppio); Schomer −6,6 dB/raddoppio; Kamperman (cave) −20 dB/decade (−6 dB/raddoppio); Oltmans R^−1.2 (−7,2 dB/raddoppio). Per cave Nichols, Johnson e Duval «do not plot an overall regression because of scatter between sites and tests». [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- Intervallo fra fori per non avere rinforzo: per la miniera si raccomanda una successione «highly subsonic», e «1-3 msec per foot of burden between rows of holes». [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)

### Inferences
- [dedotto] La colonna «Transformed standard error, pct» è in realtà la dispersione in **dB**: 20·log10(1 + 0,882) = 5,5; 20·log10(2,65) = 8,5 ≈ 8,4; 20·log10(2,20) = 6,8. Quindi la dispersione 1σ delle leggi USBM va da **±4,1 dB** (highwall, 5 Hz) a **±9,3 dB** (cava, opposto all'innesco); per la riga «Quarry, tutte» è **±8,4 dB**. Una linea «~95%» si otterrebbe aggiungendo circa 1,65–2σ, cioè **+14–17 dB** per la cava generica: è per questo che RI 8485 preferisce dare distanze scalate minime invece di una linea al 95%.
- [dedotto] Le stesse leggi riscritte in dB(L) con dB = 170,75 + 20·log10(psi) e SD in ft/lb^1/3 (e, a destra, SD in m/kg^1/3 sottraendo B·0,4015):

| Tipo | Forma dB = A − B·log10(SD), SD ft/lb^1/3 | stessa legge con SD in m/kg^1/3 | valore a SD = 250 ft/lb^1/3 |
|---|---|---|---|
| Coal highwall 0,1 Hz | 154,9 − 15,9·log SD | 148,6 − 15,9·log SD | 116,9 dB |
| Coal highwall 2 Hz | 154,0 − 16,5·log SD | 147,4 − 16,5·log SD | 114,6 dB |
| Coal parting 0,1 Hz | 215,3 − 32,5·log SD | 202,3 − 32,5·log SD | 137,5 dB |
| Coal parting 2 Hz | 204,7 − 29,5·log SD | 192,8 − 29,5·log SD | 133,8 dB |
| Metal mine 0,1 Hz | 162,8 − 14,3·log SD | 157,1 − 14,3·log SD | 128,6 dB |
| Quarry (tutte) 0,1 Hz | 158,6 − 14,2·log SD | 152,9 − 14,2·log SD | 124,5 dB |
| Quarry, dir. innesco | 170,6 − 22,4·log SD | 161,6 − 22,4·log SD | 116,9 dB |
| Quarry, dietro il fronte | 145,7 − 10,3·log SD | 141,6 − 10,3·log SD | 121,0 dB |
| Quarry, davanti al fronte | 173,1 − 19,3·log SD | 165,4 − 19,3·log SD | 126,8 dB |

  (Il fattore di conversione è 3,28084 ft/m ÷ 2,20462^(1/3) = 2,521, log10 = 0,4015.) La riga «opposto all'innesco» (r = 0,05, 11 misure) è praticamente piatta (B ≈ 2 dB/decade) e non va usata come legge.
- [dedotto] Le pendenze delle leggi di cava di RI 8485 (14–22 dB/decade) sono più dolci dei 24 dB/decade (esponente 1,2) delle forme «A − 24·log» circolanti e dei 29 dB/decade di AS 2187.2: con dati di poche cave e molta dispersione la regressione appiattisce la pendenza (attenuazione della regressione per errore sulla variabile). Fra siti diversi la pendenza è quindi un parametro da calibrare, non una costante.
- [dedotto] Le distanze minime 250 ft/lb^1/3 (cave) corrispondono a ≈ 99 m/kg^1/3; 180 → 71; 500 → 198; 800 → 317 m/kg^1/3.

### Gaps
- Le linee «95%» o «upper bound» per tipo di volata non sono nel testo di RI 8485 (né in Tabella B-1 né nei paragrafi letti); se esistono in letteratura derivata (es. Blasters' Handbook ISEE), non le ho trovate. La curva «Unconfined» di Fig. B-1/B-5 è solo grafica: non ho trovato la sua equazione.
- Il foglio Scribd «Airblast Prediction» che dichiara formule highwall/parting/quarry «average and worst case» non si è caricato; il suo esempio (522 lb a 4.000 ft → 0,007112 psi, 127,8 dBL) è [seconda mano] — [Scribd](https://www.scribd.com/doc/184089605/1-Airblast-Prediction-4-4-8-2-xls) — e non coincide con nessuna riga della Tabella B-1 calcolata a SD ≈ 496,8 (la highwall 0,1 Hz darebbe ≈ 0,0012 psi), quindi usa costanti diverse, forse «worst case», di origine non verificata.

## 2. Forme in dB(L): coppie (A, B) e AS 2187.2 Appendice J

### Takeaway
L'unica forma «di norma» che ho potuto leggere è quella di AS 2187.2-2006 (riportata da Arup): P[kPa] = K_a·(R/Q^(1/3))^a con a = −1,45, K_a = 516 per cariche superficiali non confinate e K_a «commonly 10–100» per cariche in foro confinate. Le coppie 164,4/24, 172/24 non sono state trovate in nessuna fonte aperta; 165/24 compare attribuita a McKenzie (1990) solo di seconda mano.

### Cited Findings
- AS 2187.2 tramite Arup: «P = K_a*(r/Q^(1/3))^a» con P in kPa, Q in kg, r in m; per cariche superficiali non confinate «a = -1.45 and K_a = 516» in situazioni non influenzate dalla meteorologia; per cariche in foro confinate, con a = −1,45, «K_a is commonly in the range 10 to 100». Unica fonte citata: AS2187.2-2006 [letto, ma la pagina Arup è una sintesi, non il testo della norma] — [Arup Oasys, Blast overpressure](https://strutt.arup.com/help/Vibration/BlastOverpressure.htm)
- L'Appendice J di AS 2187.2-2006 contiene «J7 Estimation of ground vibration and airblast levels», con «J7.2 Airblast overpressure» [seconda mano, indice del catalogo] — [Standards Australia store](https://store.standards.org.au/product/as-2187-2-2006)
- McKenzie (1990): dB(L) = 165 − 24·log10(D/W^x), D in m, W carica massima per ritardo in kg; lo snippet descrive lo scalare come «radice quadrata» e il testo estratto perde il segno meno [seconda mano] — [Dehghani & Ali Mohammad Nia 2021](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-9c9d9c76-9085-470b-9cc3-1f15d289bf60/c/06_Dehghani_Estimation_2021_28.pdf) (PDF: 403 al fetch). Lo stesso articolo segnala una formula **separata** per le cariche in foro confinate.
- Regno Unito, forme alternative: Saunders & Waites (IOA) propongono una previsione con costante 204,6 e un termine di vento, W carica in kg, D distanza in m [seconda mano] — [IOA, Saunders & Waites](https://www.ioa.org.uk/system/files/publications/DJ%20SAUNDERS%20C%20WAITES%20AN%20ATTEMPT%20TO%20PREDICT%20THE%20PROPAGATION%20OF%20SOUND%20LEVELS%20FROM%20BLASTING%20OPERATIONS.pdf) (404 al fetch); una regressione Salford sulle cave, solo distanza: «SPL = 216 — 28.7 log (D)» [seconda mano] — risultato di ricerca IOA (Slyper / Kerry & Waites), [IOA Slyper](https://www.ioa.org.uk/system/files/publications/HA%20SLYPER%20ASSESSMENT%20OF%20NOISE%20FROM%20PRIMARY%20BLASTING%20IN%20QUARRIES.pdf).
- Regressioni da cava USA pubblicate (RI 8485, Tabella B-1): vedi sezione 1 [letto].

### Inferences
- [dedotto] AS 2187.2 in dB(L): dB = 20·log10(P_kPa / 2·10⁻⁸) = 153,98 + 20·log10(K_a) − 29·log10(R/Q^1/3). Quindi:
  - non confinata, K_a = 516 → **dB = 208,2 − 29·log10(SD)**;
  - confinata, K_a = 100 → **194,0 − 29·log10(SD)**;
  - confinata, K_a = 10 → **174,0 − 29·log10(SD)** (SD in m/kg^1/3).
  Esempio: K_a = 10, SD = 100 m/kg^1/3 → 116 dB(L). K_a da 10 a 100 sono **20 dB** di ventaglio: è il peso del confinamento (borraggio, burden, fronte).
- [dedotto] Una pendenza di 24 dB/decade equivale a un esponente −1,2 sulla pressione. Per una legge cubica con B = 24, cambiare unità da ft/lb^1/3 a m/kg^1/3 sposta l'intercetta di 24 × 0,4015 = **9,6 dB**: «172 − 24·log» in unità imperiali e «≈162,4 − 24·log» in metriche sarebbero la stessa legge. Non posso dire a quale delle due appartenga il 172 né da quale fonte venga il 164,4: prima di usarle va controllata l'unità di SD.
- [dedotto] Se McKenzie scalasse davvero con la radice quadrata, la legge non sarebbe confrontabile con quelle cubiche: è un dettaglio da verificare sul testo primario prima di usarla.

### Gaps
- Coppie (A, B) = 164,4/24, 172/24, 165/24: nessuna fonte primaria trovata; 165/24 solo di seconda mano (McKenzie 1990). Ricerche esatte su «164.4» e «172 - 24 log» non hanno dato risultati pertinenti.
- Richards & Moore (modello di progetto airblast con burden/borraggio scalati, Explo 2004 / Fragblast 2005): non trovato il testo; nessuna costante riportabile.
- Hopler e ISEE Blasters' Handbook: non trovate pagine leggibili con le equazioni.
- Il testo di AS 2187.2 Appendice J (es. la frase sulla variazione dei livelli con meteo e direzione, eventuali valori di K_a con borraggio ridotto) non è accessibile (norma a pagamento); le relazioni di impatto australiane che lo riportano (Terrock, EPA WA App. H/M, planning.vic) hanno risposto 403.

## 3. Conversione dB(L) ↔ kPa/psi

### Takeaway
Livello di picco lineare: Lp = 20·log10(p/p0) con p0 = 20 µPa. In kPa: dB = 20·log10(P_kPa) + 153,98; in psi: dB = 20·log10(psi) + 170,75.

### Cited Findings
- RI 8485 (pag. 9): «Lp = 20 log10 P/P0, where P0 is the reference pressure of 20 × 10⁻⁶ N/m² or 2.9 × 10⁻⁹ lb/in²» [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- PA DEP: «psi = log⁻¹((dB – 170.75)/20)» [seconda mano] — [PA DEP 2004 Seismic Research](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/State%20Reports/2004%20Seismic%20Research.pdf)

### Inferences
- [dedotto] Valori di riferimento: 115 dB = 11,2 Pa = 0,0112 kPa; 120 dB = 20 Pa = 0,020 kPa; 133 dB = 89,3 Pa ≈ 0,013 psi; 134 dB = 100 Pa = 0,1 kPa ≈ 0,0145 psi; 140 dB = 200 Pa. Raddoppio di pressione = +6,02 dB.
- [dedotto] Per la forma «172 − 24·log10» vedi sezione 2: corrisponde a P = 10^((172−153,98)/20)·SD^−1,2 ≈ **7,96 kPa·SD^−1,2** se SD è in m/kg^1/3, oppure a **1,155 psi·SD^−1,2** se SD è in ft/lb^1/3 (10^((172−170,75)/20) = 1,155). Quale delle due sia quella originale non l'ho trovato.

### Gaps
- Nessuna.

## 4. Che cos'è W, e i fattori che fanno disperdere i dati

### Takeaway
Nelle leggi di propagazione W è la **carica per ritardo** (massima carica istantanea, MIC) e lo scalare è la **radice cubica**. Il livello è dominato da carica per ritardo, distanza, intervallo di ritardo, orientamento del fronte, confinamento e meteo; il vento verso il ricevitore può aggiungere **oltre 20 dB**.

### Cited Findings
- RI 8485, conclusioni: «Airblast character and level are dominated by factors of charge weight, distance, delay intervals, face orientation, explosive confinement, and weather.» Condizioni da trattare con cautela: «Large charge weight delay — HL; Effective delay too short (reinforcement) — HL; Effective delay too long (> 25 msec) — HF; Face toward receiver — HL, HF; Insufficient confinement — HL, HF; Wind toward receiver — HL; Severe temperature inversions — HL» (HL = livelli alti; HF = frequenze alte, nel campo di risposta delle strutture 5–25 Hz) [letto, verificato su immagine] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- RI 8485: «Wind direction and speed are most critical weather influences on airblast propagation; inversions are secondary. Strong winds blowing from the sound source toward the receiver can increase the sound level by over 20 dB from the normal cube-root-scaled propagation.» [letto] — stessa fonte
- RI 8485, App. C: «meteorological factors were not specifically analyzed although they contribute to the scatter among measurements»; «a practical prediction scheme has not been developed. Some mines use small pilot shots to assess…» [letto] — stessa fonte
- RI 8485: per l'airblast di tipo 1 (alta frequenza) «effective delays should be chosen outside the range of 25 to 250 msec»; «Where possible, a change in the face orientation may be helpful.» [letto] — stessa fonte
- Miccia detonante: «Cord on the ground surface can be treated as any other unconfined explosive on a per weight basis»; 3 pollici di sabbia riducono la miccia da 50 grani di 20 dB, 12 pollici danno confinamento quasi totale (Wiss) [letto] — stessa fonte
- OSMRE BIVDEP: la distanza scalata cubica è la distanza divisa per la radice cubica della «maximum charge-weight per delay» [seconda mano] — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- AS 2187.2 / Arup: K_a = 516 vale «for situations not affected by meteorological conditions» [letto, sintesi] — [Arup](https://strutt.arup.com/help/Vibration/BlastOverpressure.htm)
- Fattori elencati da AusIMM (Explo 2004): carica, distanza e direzione rispetto alla volata, burden, spaziatura, altezza e tipo di borraggio; schermature e meteo [seconda mano] — [AusIMM Explo 2004](https://www.ausimm.com/publications/conference-proceedings/explo-2004/environmental-blast-design-and-effective-implementation/)

### Inferences
- [dedotto] La dispersione tipica di una legge «di sito» USBM è ±5–9 dB a 1σ (sezione 1); a questa si sommano fino a +20 dB per vento sfavorevole e 5–10 dB fra fronte e retro. Una previsione senza direzione e meteo è quindi una previsione di **ordine di grandezza** sul livello medio.
- [dedotto] W «totale» invece che «per ritardo» è giustificato solo se gli intervalli sono così corti da avere rinforzo (vedi Vortman/Snell in RI 8485): in quel caso la pressione si somma e la carica per ritardo sottostima.

### Gaps
- Non ho trovato una regola quantitativa pubblicata (in dB) per l'effetto dell'inversione termica; RI 8485 la dichiara «secondaria» rispetto al vento senza numeri.
- Non ho trovato la forma Richards & Moore che corregge K_a in base a burden e borraggio scalati.

## 5. Limiti

### Takeaway
USA (OSM, 30 CFR 817.67 e RI 8485): 134 dB a 0,1 Hz, 133 dB a 2 Hz, 129 dB a 6 Hz, tutti **picco a risposta piatta (lineare)**, e 105 dBC slow. Australia (ANZECC 1990, usato da AS 2187.2 e dalle linee guida statali): **115 dB(L) picco** per 9 volate su 10 e mai più di **120 dB(L)**.

### Cited Findings
- 30 CFR 817.67(b)(1)(i): «0.1 Hz or lower—flat response: 134 peak»; «2 Hz or lower—flat response: 133 peak»; «6 Hz or lower—flat response: 129 peak»; «C-weighted—slow response: 105 peak dBC». Nota: 0,1 Hz e C-weighted «Only when approved by the regulatory authority». Il limite si applica «at the location of any dwelling, public building, school, church, or community or institutional building outside the permit area». Tolleranza del filtro ±3 dB [letto] — [30 CFR 817.67, LII Cornell](https://www.law.cornell.edu/cfr/text/30/817.67)
- RI 8485: «Safe levels of airblast were found to be 134 dBL (0.1 Hz), 133 dBL (2Hz), 129 dBL (6Hz), and 105 dB C-slow»; «The single best airblast descriptor is the 2Hz»; «Levels exceeding 120 dB will produce some annoyance from rattling and fright, with as much as 5 to 10 pct of homes exhibiting such disturbances at the maximum level of 134 dBL»; i livelli consigliati danno «95 to 99 pct nondamage probability and 90 to 95 pct annoyance acceptability»; il precedente limite era «140 dBL-peak» [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- Queensland: «115 dB (Linear) Peak for 9 out of 10 consecutive blasts initiated and not greater than 120 dB (Linear) Peak at any time» [seconda mano, snippet; PDF 403] — [DES Qld, Blasting noise and vibration](https://www.ehp.qld.gov.au/assets/documents/regulation/ts-gl-blasting-noise-and-vibration.pdf)
- ANZEC(C): «the recommended maximum level for airblast overpressure is 115 dB Linear (dBL)» [seconda mano] — [CEDD Hong Kong, GEO report](https://cedd.gov.hk/filemanager/eng/content_417/er232links.pdf)
- Il limite australiano di airblast è un limite di **risposta umana**, «not a limit to prevent possible damage» (rapporto Terrock 2009, cava di Raeburn) [seconda mano] — [Terrock 2009](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf)
- Danno: un'altra pubblicazione USBM riporta come soglia minima di danno impulsivo 0,75 psi (168 dB) e standard sicuro precedente 0,50 psi (165 dB), ritenuti dall'industria «unreasonably high» [seconda mano] — [CDC stacks 201766](https://stacks.cdc.gov/view/cdc/201766/cdc_201766_DS1.pdf)

### Inferences
- [dedotto] Tutti i limiti citati sono **picco lineare (non ponderato)** tranne il 105 dBC slow. La differenza 134 → 133 → 129 riflette quanto energia a bassa frequenza il filtro passa-alto taglia, non una tolleranza diversa.
- [dedotto] Il distacco fra limite USA (133 dB, danno) e australiano (115 dB, disturbo) è di 18 dB, cioè un fattore ~8 sulla pressione.

### Gaps
- Pratica UK: non ho trovato un limite numerico normativo per l'airblast da cava (BS 5228 / MPG / PAN 50 non aperti). Nessuna fonte letta.
- AS 2187.2 limite di danno (spesso citato come 133 dB(L)): non verificato.

## 6. Calibrazione di sito

### Takeaway
La prassi è una regressione log-log del picco misurato contro la distanza scalata cubica, che dà K e l'esponente del sito; RI 8485 raccomanda di monitorare «enough blasts» invece di usare le distanze minime prudenziali, ma non fissa un numero minimo di eventi. Le regressioni pubblicate hanno spesso correlazione bassa.

### Cited Findings
- RI 8485: le distanze scalate minime sono «necessarily restrictive, it would be an advantage to monitor enough blasts to determine typical site values» [letto] — [RI 8485](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf)
- Le regressioni di RI 8485 per cava usano da 10 a 73 misure, con r da 0,05 a 0,79 (Tabella B-1) [letto] — stessa fonte
- West Virginia DEP 2011: 71 volate di miniere di carbone del 2009, regressione sulla distanza scalata cubica; correlazione «too low for reliable predictive analysis» [seconda mano; PDF 404] — [WV DEP 2011 Airblast Research](https://dep.wv.gov/dmr/blasting/Documents/2011%20Airblast%20Research%20Final.pdf)
- OSMRE BIVDEP: foglio di calcolo che stima l'airblast futuro con regressione su distanza scalata cubica dai dati misurati [seconda mano] — [OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf)
- Le costanti di sito si ricavano «by regression analysis through conversion to linear form» [seconda mano] — risultato di ricerca su studi di cava malesi, [AJOL fuoyejet](https://ajol.info/index.php/fuoyejet/article/view/289981)

### Inferences
- [dedotto] La procedura che discende dalle fonti: (1) per ogni volata e ogni postazione registrare picco lineare (con filtro dichiarato), distanza, carica per ritardo, direzione rispetto al fronte e vento; (2) fare la regressione di log10(P) su log10(R/W^1/3) **separando le direzioni** (RI 8485 mostra K che varia di un fattore ~47 fra «davanti al fronte» e «opposto all'innesco»); (3) dichiarare l'errore standard in dB e usare la media + k·σ per il progetto; (4) le distanze minime USBM restano il ripiego finché non ci sono dati.
- [dedotto] Un numero minimo ragionevole: con le dispersioni di RI 8485 (6–9 dB), meno di ~10 eventi per direzione danno pendenze instabili (la riga con 11 misure ha r = 0,05). Non è una regola trovata in letteratura.

### Gaps
- Nessuna fonte letta fissa un numero minimo di volate per la calibrazione dell'airblast; non trovata nella norma AS 2187.2 (non accessibile) né in RI 8485.
- Le relazioni d'impatto australiane con regressioni di sito pubblicate (Terrock per Montrose e Yarra Valley, Boucher per Fimiston) esistono ma hanno risposto 403: [planning.vic Terrock 2024](https://planning.vic.gov.au/__data/assets/pdf_file/0019/725221/Attachment-E_Terrock_WA375_Blasting-IA_May-2024.pdf), [EPA WA App. H](https://epa.wa.gov.au/sites/default/files/PER_documentation2/Appendix%20H%20-%20Blast%20Impact%20Assessment.pdf).
