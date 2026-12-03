# Sovrappressione aerea (airblast) delle volate a gradino in cava/miniera a cielo aperto — come si PREVEDE e come si PRESENTA (solo la metà sul mondo)

Note di ricerca del 03/12/2026. Solo il mondo: nessun file del repository aperto, nessuna proposta sulle app.
Marcatura: **[letto]** = testo primario aperto e letto (anche via estrazione testo del PDF); **[seconda mano]** = da risultati di ricerca o da fonte secondaria; **[dedotto]** = inferenza mia, compresi tutti i calcoli di conversione.

Convenzioni usate in tutto il documento:
- SD3 = R / W^(1/3) (distanza scalata alla radice cubica). In unità SI m/kg^(1/3); in unità USA ft/lb^(1/3). Fattore: 1 m/kg^(1/3) = **2,5208 ft/lb^(1/3)** [dedotto: 3,28084 / 2,20462^(1/3)].
- Livello lineare di picco: L [dB(L)] = 20·log10(P / 20 µPa). Riferimenti numerici utili [dedotto, conversione]: 115 dB = 11,2 Pa; 120 dB = 20,0 Pa; 134 dB = 100 Pa. Una legge a potenza P = H·SD^(−β) diventa L = 20·log10(H/20 µPa) − **20·β**·log10(SD): la pendenza in dB per decade è 20·β, e per raddoppio di distanza è 6,02·β.
- La conversione dB→psi pubblicata dal Pennsylvania DEP è psi = 10^((dB − 170,75)/20) [seconda mano, snippet del rapporto PA DEP 2004](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/State%20Reports/2004%20Seismic%20Research.pdf) — coerente con 20 µPa (20·log10(6894,76/20e-6) = 170,75) [dedotto].

---

## 1. Equazioni predittive pubblicate e loro costanti per categoria di confinamento

### Takeaway
La forma di riferimento è la legge a potenza in distanza scalata alla radice cubica, P = H·(R/W^(1/3))^(−β). Le costanti "ufficiali" più citate vengono dalla Tabella B-1 dell'USBM RI 8485 (Siskind et al., 1980), che però sono in psi e ft/lb^(1/3), separate per tipo di sorgente (coal highwall, coal parting, metal mine, quarry per direzione) e per frequenza di taglio del microfono. In SI, AS 2187.2-2006 propone β = 1,45 con K_a = 516 kPa per cariche non confinate e K_a "comunemente 10–100" kPa per fori confinati. Le pendenze reali spaziano da ~10 a ~36 dB/decade: la pendenza dipende fortemente dalla categoria.

### Cited Findings

**USBM RI 8485 (Siskind, Stachura, Stagg, Kopp, 1980), Tabella B-1 "Equations and statistics for airblast propagation"** — AB in lb/in² (psi), D in ft, W in lb (peso di carica per ritardo), forma AB = H·(D/W^(1/3))^(−β) [letto, testo OCR del PDF](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf). Righe (H; β; coeff. di correlazione; errore standard %; n misure):
- Coal highwall, 0,1 Hz: 0,162; ≈0,79 (esponente illeggibile nell'OCR, "- o ;n> 4"); r 0,739; 88,2 %; 115 misure [letto; esponente **incerto**]
- Coal highwall, 2 Hz: 0,146; 0,823; 0,774; 75,0 %; 83 [letto]
- Coal highwall, 5 Hz: 0,087; 0,726; 0,839; 61,2 %; 41 [letto]
- Coal highwall, C-slow: 0,015; 0,885; 0,792; 83,2 %; 89 [letto]
- Coal parting, 0,1 Hz: 169; 1,623; 0,587; 120 %; 19 [letto]
- Coal parting, 2 Hz: 49,6; 1,477; 0,500; 159 %; 16 [letto]
- Coal parting, 5 Hz: 194; 1,565 (nel testo dell'appendice C riscritto 1,666); 0,657; 105 %; 16 [letto — due valori diversi nello stesso documento]
- Coal parting, C-slow: 41,6; 1,785; 0,603; 122 %; 22 [letto]
- Metal mine, highwall, 0,1 Hz: 0,401; 0,713; 0,679; 138 %; 14 [letto]
- Quarry (nella direzione di innesco, nota 1), 0,1 Hz: 0,246; 0,711; 0,580; 165 %; 73 [letto]
- Quarry dietro la parete (nota 2), 0,1 Hz: 0,979; 1,120; 0,757; 120 %; 10 [letto]
- Quarry opposto all'innesco (nota 3), 0,1 Hz: 0,056; 0,515; 0,571; 145 %; 28 [letto]
- Quarry davanti alla parete (nota 4, "front of face"), 0,1 Hz: 1,317; 0,966; 0,793; 103 %; 22 [letto]
- Una riga "Quarry" 0,1 Hz con H 0,028, esponente illeggibile, r 0,050, 193 %, 11 misure — correlazione praticamente nulla [letto, OCR guasto].
- La colonna "transformed standard error" vale 4,1–9,3 (dB, [dedotto] dall'ordine di grandezza): cioè lo scarto tipo attorno alla retta è di **~5–9 dB** [letto per i numeri, unità dedotta].

**Le stesse righe convertite in SI e in dB** [dedotto, conversione mia con 1 psi = 6894,76 Pa e il fattore 2,5208]: forma L = a − b·log10(SD3 in m/kg^(1/3)).
- Coal highwall 0,1 Hz: L ≈ 148,6 − 15,9·log SD (H ≈ 536 Pa)
- Coal highwall 2 Hz: L ≈ 147,4 − 16,5·log SD
- Coal parting 0,1 Hz: L ≈ 202,3 − 32,5·log SD (H ≈ 260 kPa)
- Coal parting 2 Hz: L ≈ 192,8 − 29,5·log SD
- Metal mine highwall 0,1 Hz: L ≈ 157,1 − 14,3·log SD
- Quarry (direzione innesco): L ≈ 152,9 − 14,2·log SD
- Quarry dietro la parete: L ≈ 161,6 − 22,4·log SD
- Quarry opposto all'innesco: L ≈ 141,6 − 10,3·log SD
- Quarry davanti alla parete: L ≈ 165,4 − 19,3·log SD (a SD 10/30/100 m/kg^(1/3): 146 / 137 / 127 dB)
- Le stesse in forma "imperiale" (SD in ft/lb^(1/3)): quarry front of face ≈ 173,1 − 19,3·log SD_ft; quarry behind face ≈ 170,6 − 22,4·log SD_ft.

**RI 8485, componenti dell'airblast** [letto](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf): quattro cause — APP (spostamento della roccia alla parete o rigonfiamento al colletto), RPP (vibrazione del terreno: RPP = 0,0015·Vv, psi con Vv in in/s; 1 in/s → 0,0015 psi ≈ 114 dB), GRP (gas che sfugge dalla roccia fratturata), SRP (gas dal borraggio espulso). GRP e SRP sono "le parti più indesiderate e teoricamente controllabili" perché dipendono da borraggio, spaziatura, burden e velocità di detonazione.

**RI 8485, il caso "non confinato" come inviluppo peggiore** [letto]: "The worst case can be determined from the 'unconfined' line in the propagation summary (fig. B-5)". La retta stessa è solo in figura (non estratta). Nella stessa figura combinata tutti i siti, la differenza fra i livelli 0,1 Hz e C-slow è "a remarkably constant 41 ± 5 dB" [letto].

**AS 2187.2-2006 (Australia)** — forma P = K_a·(R/Q^(1/3))^a, P in kPa, R in m, Q in kg; per cariche superficiali non confinate e senza effetti meteorologici a = −1,45, K_a = 516; per cariche confinate in foro, con a = −1,45, K_a "commonly in the range 10 to 100" [seconda mano, riportato dall'help di Arup Strutt che cita AS 2187.2-2006; norma non aperta](https://strutt.arup.com/help/Vibration/BlastOverpressure.htm).
- In dB [dedotto]: non confinato L ≈ 208,2 − 29,0·log SD; confinato K_a=10 → L ≈ 174,0 − 29,0·log SD; K_a=100 → L ≈ 194,0 − 29,0·log SD. Pendenza 29 dB/decade = 8,7 dB per raddoppio.
- Il software Maptek BlastLogic dichiara di implementare proprio AS 2187.2 (2006) con radice cubica, conversione in dB rispetto a 20 µPa [letto, pagina help](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-overpressure-modelling.htm).

**McKenzie (1990)** — L = 165 − 24·log10(D/Q^(1/3)) dB, D in m, Q in kg [letto nella tabella 7 di Ragam & Divya, Arch. Min. Sci. 70(3), 2025, che la riporta come predittore di McKenzie; testo originale di McKenzie non aperto](https://journals.pan.pl/Content/136688/Archiwum-70-3-06-Prashanth%20Ragam.pdf?handler=pdf). Su un dataset indiano il predittore McKenzie ha dato R² = 0,1386 [letto, stesso articolo].

**Altri predittori riportati nella stessa rassegna** [letto in Ragam & Divya 2025, primari non aperti](https://journals.pan.pl/Content/136688/Archiwum-70-3-06-Prashanth%20Ragam.pdf?handler=pdf):
- NAASRA: P = 140·(Q/200)^(1/3)/d, kPa → in dB [dedotto] L ≈ 181,6 − 20·log SD (β = 1);
- Ollofsson / Persson et al.: P = 0,7·(Q^(1/3)/D) mbar → [dedotto] L ≈ 130,9 − 20·log SD;
- Holmberg–Persson: P = K·0,7·(Q^(1/3)/D) mbar (K correttivo);
- "Generalised equation": AOp = K·(D/Q_max^(1/3))^(−b) con fattori di sito.
- R² su quel dataset: USBM 0,44; NAASRA 0,3692; Ollofsson 0,2093; Holmberg-Persson 0,4325; McKenzie 0,1386 [letto, abstract].
- Kuzmenko e le tabelle dell'ISEE Blasters' Handbook: **non trovati** in testo leggibile (vedi Gaps).

**Pendenze riportate in letteratura (RI 8485, appendice C, che riassume altri autori)** [letto](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf): Vortman R^(−1,1) (−6,6 dB per raddoppio) per cariche in fila vicine; Schomer −6,6 dB/raddoppio; Kamperman −20 dB/decade (−6 dB/raddoppio) in cava; Oltmans R^(−1,2) (**−7,2 dB/raddoppio = −24 dB/decade**); Wiss −7,7 dB/raddoppio nominale per tiri in miniera di carbone.

**Pratica australiana di consulenza (Terrock, ENVIB)** [letto, relazione Terrock 2009 per Raeburn Quarry, Tasmania](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf): invece di un livello a distanza, il modello dà la **distanza alla curva di 120 dBL davanti alla volata**: D120 = (k_a·d/B)^2,5 · m^(1/3), con d diametro foro (mm), B burden (mm), m carica (kg; "per foro" nell'appendice), k_a = 250 "usuale per le cave". Attenuazione usata: **9 dBL per raddoppio** di distanza ("from experience"). Esempio: 45,5 kg, burden frontale 3,5 m → D120 = 365 m, quindi 115 dBL a 540 m.
- La forma esatta è ricostruita da un'estrazione di testo impaginata male; la verifica numerica torna: con d = 89 mm, B = 3500 mm, m = 45,5 kg si ottiene 364 m [dedotto, il diametro non è dichiarato nel passo letto].
- 9 dB per raddoppio ⇔ β ≈ 1,49, cioè ≈ 30 dB/decade, vicinissimo al β = 1,45 di AS 2187.2 [dedotto].

**Esempio di legge di sito calibrata (OSMRE BIVDEP, esempio "Pittsburgh Mine")** [letto, documentazione OSMRE BIVDEP 2.0](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf): AB = A·SD3^(−B) in Pa con SD3 in m/kg^(1/3): retta di miglior adattamento A = 669,73, retta superiore (95 %) A = 1.458,97, pendenza B = 0,88; R² = 0,854.
- In dB [dedotto]: miglior adattamento L ≈ 150,5 − 17,6·log SD; superiore 95 % L ≈ 157,3 − 17,6·log SD: lo scarto fra media e 95 % è **≈ 6,8 dB**.

### Inferences
- **Sulla forma "172 − 24·log10(SD3)" (dB(L), SD3 in m/kg^(1/3))**: non l'ho trovata pubblicata con quell'intercetta. Il parente pubblicato più vicino è **McKenzie (1990): 165 − 24·log10(SD3)**, stessa pendenza (24 dB/decade ⇔ β = 1,2, la stessa di Oltmans R^(−1,2)), intercetta **7 dB più bassa** [dedotto]. Un +7 dB sopra una legge media è dell'ordine dello scarto media→95 % misurato nell'esempio BIVDEP (≈ 6,8 dB) e dell'errore standard trasformato di RI 8485 (4–9 dB): un "172" potrebbe essere una versione "prudente/percentile alto" di una retta tipo McKenzie, ma **non ho trovato una fonte che lo dica** [dedotto].
- Confronto [dedotto, con le conversioni sopra]: a SD3 = 10 / 30 / 100 m/kg^(1/3) la forma 172−24log dà 148 / 136,5 / 124 dB; McKenzie 141 / 129,5 / 117; AS 2187.2 confinato K_a=10 dà 145 / 131 / 116, K_a=100 dà 165 / 151 / 136; RI 8485 "quarry front of face" 146 / 137 / 127. Quindi "172 − 24 log" sta **dentro la banda confinata di AS 2187.2 nel campo vicino** e **sopra** di essa oltre ~SD 30, perché la sua pendenza (24) è più dolce di 29; si comporta numericamente come la retta RI 8485 "davanti alla parete" di cava fino a SD ≈ 30–50.
- Il confinamento cambia soprattutto la **pendenza** oltre che l'intercetta: tiri poco confinati (parting, non confinato) 29–36 dB/decade e intercette > 190 dB; tiri ben confinati (coal highwall) 14–18 dB/decade e intercette ~145–150 dB. Usare una pendenza unica per tutte le categorie è una semplificazione [dedotto dalla tabella B-1].
- La banda di confinamento di AS 2187.2 (K_a 10→100) vale **20 dB** a qualunque distanza: è un'incertezza a priori enorme, ed è il motivo per cui tutte le fonti spingono a calibrare sul sito [dedotto].

### Gaps
- Testo primario dell'**ISEE Blasters' Handbook** (tabella delle equazioni airblast per categoria, forse con "open air", "construction", "quarry average/worst case"): non aperto; un foglio Excel su Scribd che cita RI 8485 con righe "Coal, Construction or Quarry Average / Quarry Worst Case" e "highwall/parting/open-air" esiste ma non è leggibile [seconda mano](https://www.scribd.com/doc/184089605/1-Airblast-Prediction-4-4-8-2-xls).
- **AS 2187.2 Appendice J** non letta: i valori 516/−1,45/10–100 sono di seconda mano (Arup). Eventuali sottocategorie (es. borraggio buono/scarso) non verificate.
- **Kuzmenko**: nessuna fonte leggibile trovata.
- Distanze scalate minime raccomandate da RI 8485 "in assenza di monitoraggio" (coal highwall, parting, quarries and mines, construction, unconfined): l'elenco c'è nel testo ma i **numeri non sono stati estratti** dall'OCR.
- La retta "unconfined" della figura B-5 di RI 8485 non è leggibile in testo.

---

## 2. Fattori che cambiano l'airblast (e di quanto)

### Takeaway
Le fonti concordano su: carica per ritardo, distanza, **direzione rispetto alla parete libera** (davanti alla parete 5–10 dB in più), **confinamento** (borraggio e burden frontale), cordone detonante in superficie, intervalli di ritardo (rinforzo), **vento verso il ricettore** (+10–15 dB, fino a oltre +20 dB) e **inversioni termiche** (fino a +10 dB e oltre a 2–5 km). Topografia e schermatura riducono i livelli fuori dal perimetro di cava.

### Cited Findings
- RI 8485 elenca le condizioni che danno livelli anomalamente alti (HL) o alte frequenze (HF, 5–25 Hz): grande carica per ritardo (HL); ritardo effettivo troppo corto, rinforzo (HL); ritardo effettivo > 25 ms (HF); **parete rivolta al ricettore (HL, HF)**; confinamento insufficiente (HL, HF); vento verso il ricettore (HL); inversioni severe (HL) [letto](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf).
- **Parete/direzione**: Kamperman e Taylor hanno osservato **5–10 dB** di differenza fra davanti e dietro la parete; il davanti è più grave per livelli e per airblast di "tipo 1" ad alta frequenza [letto, RI 8485 app. B]. Terrock: livelli davanti alla volata **8–10 dBL** più alti che dietro (relazione), "6–8 dBL più alti davanti alla parete" (appendice), e le curve di progetto applicano −10 dBL ai lati/dietro [letto](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf).
- **Borraggio**: la Bulletin 656 del USBM (Nichols et al.) ricava una regola di progetto di **2,6 ft di borraggio per pollice di diametro** del foro (≈ 31 diametri [dedotto]), sviluppata su fori di ~3", giudicata da RI 8485 "unnecessarily restrictive", soprattutto per fori grandi [letto, RI 8485]. Terrock: per volate più vicine di 220 m il borraggio va portato da 3,5 a 3,6 m per stare sotto 115 dBL [letto].
- **Burden frontale**: nel modello Terrock la distanza della curva 120 dBL scala come (d/B)^2,5, quindi il burden del fronte è la leva di progetto; nell'esempio passare da burden 3,5 m a 3,0 m (con 48 kg invece di 45,5) porta D120 da 365 a 544 m [letto](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf).
- **Esplosivo e foro**: SRP più frequente con ANFO (detonazione lenta), fori di piccolo diametro, fori bagnati, colonne lunghe → "SRP would be more of a potential problem for quarries than coal strip mines" [letto, RI 8485].
- **Decking**: i livelli da volate a cariche separate e non separate "essentially the same at small distances"; il ponte superiore domina [letto, RI 8485].
- **Cordone detonante in superficie**: trattato come esplosivo non confinato peso per peso; secondo Wiss **3 pollici di sabbia riducono il cordone da 50 grani di 20 dB (fattore 10)** e 12 pollici danno confinamento quasi totale; misure entro 1.000 ft [letto, RI 8485].
- **Tiri piccoli/poco confinati** (costruzione, parting): livelli alti e frequenze 5–25 Hz contro 0,5–1,5 Hz usuali; "obtaining sufficient confinement is the usual problem" [letto, RI 8485].
- **Vento**: Kamperman, in cava a breve distanza, **10–15 dB** in più sottovento che con vento trasversale o assente; RI 8485 conclude che venti forti dalla sorgente al ricettore possono aumentare il livello di **oltre 20 dB** rispetto alla propagazione scalata [letto]. Correzione di Wiss: pendenza per raddoppio = −(7,7 − 0,16·V_mph·cos θ) dB; con 15 mph diretti verso il ricettore −5,3 dB/raddoppio, controvento −10,1; correzione dell'esponente ±0,0265·U·cos θ (U in mph) [letto].
- **Inversioni**: secondarie rispetto al vento per RI 8485 [letto]. Terrock: un'inversione a 60–200 m può aumentare il livello di "up to 10 or more decibels" a 2–5 km dalla volata; il modello ENVIB non considera il vento ("not found to significantly effect the basic emission") [letto]. Barometro: nessun effetto; umidità: effetto minore (Poulter, in RI 8485) [letto].
- **Tiri pilota**: alcune miniere li usano per saggiare la propagazione, ma la correlazione col tiro di produzione può essere scarsa perché le frequenze più alte del pilota rifrangono diversamente [letto, RI 8485].
- **Topografia**: la schermatura dipende dall'altezza efficace della barriera e dall'angolo d'incidenza; agisce solo fuori dal perimetro di cava, dentro lo scavo i livelli non cambiano [letto, Terrock]. Una parete alta dall'altra parte del cratere può riflettere e restituire un airblast "di tipo 1" fantasma (Stachura) [letto, RI 8485].
- Moore & Richards (EXPLO 2004) elencano come fattori: carica, distanza e direzione, burden, spaziatura, altezza e materiale del borraggio, diametro e profondità del foro, sequenza e direzione d'innesco, e notano che le deviazioni nell'esecuzione cambiano molto il risultato previsto [seconda mano, snippet AusIMM](https://www.ausimm.com/publications/conference-proceedings/explo-2004/environmental-blast-design-and-effective-implementation/).
- Uno studio sulle volate a gradino citato nella ricerca nota che le isolinee di uguale sovrappressione non sono circolari [seconda mano, PMC9709102](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9709102/); un modello di cava spagnolo (Segarra et al., Applied Acoustics 2010) è "il prodotto di una funzione classica della distanza scalata per un fattore correttivo direzionale" [seconda mano, abstract ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0003682X10001726) — testo non aperto (403 sull'ateneo UPM).

### Inferences
- In un modello pratico i fattori si dividono in due famiglie [dedotto]: (a) quelli che cambiano **l'emissione** (confinamento: borraggio, burden frontale, cordone, ritardi) → spostano l'intercetta/K_a; (b) quelli che cambiano **la propagazione** (direzione rispetto alla parete, vento, inversione, topografia) → si esprimono come correzioni in dB (+/−) sul livello previsto. La direzione della parete (±5–10 dB) e il vento (fino a +10–20 dB) sono della stessa grandezza dell'intera banda di confinamento.

### Gaps
- Non ho trovato una quantificazione pubblicata leggibile "dB per metro di borraggio" o "dB per foro/numero di ritardi"; esistono le relazioni Richards & Moore (2002) e Moore et al. (1993) che lo fanno, ma non sono state aperte.
- Fattore direzionale di Segarra et al. (2010): valori non letti.

---

## 3. Calibrazione di sito dai dati di monitoraggio

### Takeaway
La pratica è la stessa della legge di sito per la PPV: si mettono in grafico log-log i picchi misurati contro SD3 (radice cubica, a differenza della PPV che usa la radice quadrata), si fa la regressione ai minimi quadrati e si traccia una retta parallela superiore al 95 % che diventa la legge di progetto. L'OSMRE fornisce uno strumento ufficiale (BIVDEP) che fa esattamente questo.

### Cited Findings
- OSMRE BIVDEP: dati minimi per evento = distanza, carica massima per ritardo, PPV, airblast; distanza scalata alla radice quadrata per la vibrazione e **alla radice cubica per l'airblast**; regressione ai minimi quadrati su grafico log-log; **retta superiore con intervallo di confidenza di almeno il 95 %**, parallela alla retta media (stessa pendenza B, intercetta A diversa); fino a **220 eventi**; i risultati servono anche a sviluppare un fattore di distanza scalata modificato per la miniera o la regione [letto](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- BIVDEP, gestione dei non-trigger: se il sismografo non è scattato si può togliere l'evento o inserire la soglia di trigger (es. AB = 120 dB); per non distorcere i risultati i non-trigger devono essere **meno del 5 %** del dataset [letto]. La regressione è fatta sulla pressione (psi o Pa), non sui dB; il grafico mostra anche le rette RI 8485 coal "parting" e "highwall" come riferimento [letto].
- Il metodo BIVDEP è basato su ISEE Blasters' Handbook, 18ª ed., cap. 26 "Vibration", pp. 551–630 [letto, citato da OSMRE].
- RI 8485: "it would be an advantage to monitor enough blasts to determine typical site values, particularly for the highly variable parting shots"; un'analisi più rigorosa usa **0,76 deviazioni standard** per il caso più sfavorevole (probabilità del 5 %) [letto](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf).
- AS 2187.2 / BlastLogic: K_a ("site variable") ed esponente ("site exponent") si impostano per sito e si possono salvare come default della località; i dati osservati (stazioni, date, raggio) si filtrano per il confronto [letto, help Maptek](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-overpressure-modelling.htm).
- Terrock: la relazione D120–carica–burden è stata stabilita da "analysis of blasting data from this and other quarries" e il modello è stato accettato dalle autorità in Victoria, NSW e Queensland [letto](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf).
- Le valutazioni ambientali in NSW riportano livelli previsti "al 5 % di superamento" ai ricettori più vicini (es. Bogo Quarry, 2009) [seconda mano, snippet di ricerca](https://www.nepc.gov.au/sites/default/files/2022-09/anzec-gl-technical-basis-guidelines-minimise-annoyance-due-blasting-overpressure-and-ground.pdf).
- West Virginia DEP (2011): regressione con la distanza scalata cubica sui registri di volata dei permessi; la correlazione della linea di tendenza è risultata "too poor to use the equation for predictive analysis" [seconda mano, snippet; PDF 404 al momento della lettura](https://dep.wv.gov/dmr/blasting/Documents/2011%20Airblast%20Research%20Final.pdf).
- Qualità tipica dei predittori generici su un dataset reale: R² 0,14–0,44 [letto, Ragam & Divya 2025](https://journals.pan.pl/Content/136688/Archiwum-70-3-06-Prashanth%20Ragam.pdf?handler=pdf); RI 8485: coefficienti di correlazione 0,05–0,84 ed errori standard trasformati 4–9 [letto].
- In uno studio britannico su cave l'attenuazione per raddoppio variava fra siti, **da 3,06 a 5,67 dB** [seconda mano, snippet IOA, PDF 404](https://www.ioa.org.uk/system/files/publications/G%20KERRY%20C%20WAITES%20INVESTIGATIONS%20INTO%20LOW%20FREQUENCY%20BLAST%20NOISE%20PROPAGATION.pdf).

### Inferences
- Una legge di sito si esprime indifferentemente come P = A·SD^(−B) o L = a − 20B·log SD; la retta al 95 % è la media + k·σ in log, che nell'esempio BIVDEP vale ≈ +6,8 dB [dedotto].
- Lo scarto attorno alla retta è grande (σ ≈ 4–9 dB) e il meteo ne è una causa importante non modellata; una legge con pochi eventi o con eventi tutti alla stessa distanza dà pendenze instabili [dedotto da RI 8485 e WV DEP].

### Gaps
- Numero minimo di eventi raccomandato per una legge airblast: nessuna fonte letta lo fissa (BIVDEP fissa solo il massimo di 220 e il limite del 5 % di non-trigger).
- Metodo esatto del "95 % confidence" in BIVDEP (intervallo di previsione vs. confidenza sulla media): non specificato nel testo letto.

---

## 4. Limiti normativi comunemente citati (solo contesto)

### Takeaway
USA: limiti strutturali per tipo di microfono (134/133/129/105 dB); Australia: limiti di disturbo 115 dB(L) con 5 % di tolleranza e 120 dB(L) assoluto; per i danni 133 dBL.

### Cited Findings
- RI 8485 (USBM): livelli sicuri per le strutture **134 dB (sistema passa-alto 0,1 Hz), 133 dB (2 Hz), 129 dB (5 o 6 Hz), 105 dB C-slow** (eventi ≤ 2 s); il descrittore migliore è il 2 Hz; oltre 120 dB fastidio da vibrazione degli infissi; al massimo di 134 dBL il 5–10 % delle case mostra disturbi [letto](https://www.resolutionmineeis.us/sites/default/files/references/siskind-et-al-1980.pdf).
- ANZEC (1990): 115 dB (Lin Peak), superabile nel 5 % delle volate su 12 mesi, mai oltre 120 dB (Lin Peak) [seconda mano, snippet ANZEC](https://www.nepc.gov.au/sites/default/files/2022-09/anzec-gl-technical-basis-guidelines-minimise-annoyance-due-blasting-overpressure-and-ground.pdf); stesse condizioni nella licenza EPL 1879 della Brandy Hill Quarry (NSW) [seconda mano](https://www.hanson.com.au/media/8449/brandy-hill-quarry-epl-1879-monitoring-data-2.pdf). Queensland: 9 su 10 volate consecutive; Victoria: 95 % per 115 dB e 100 % per 120 dB [seconda mano](https://resources.vic.gov.au/legislation-and-regulations/guidelines-and-codes-of-practice/ground-vibration-and-airblast-limits).
- Terrock cita AS 2187: «A limit of 133 dBL is recommended as a safe level that will prevent structural/architectural damage from airblast»; sotto 100 dBL l'airblast è appena percepito [letto](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf).

### Gaps
- Riferimenti italiani/europei specifici per la sovrappressione aerea da volata (UNI 9614 riguarda le vibrazioni negli edifici, non l'airblast): **nessuna fonte trovata** in questa tornata.

---

## 5. Come lo mostra il software

### Takeaway
L'unico software di cui ho letto la documentazione primaria è **Maptek BlastLogic**: mappa a colori su griglia attorno alla volata, isolinee a passi di 5 dB, lettura puntuale cliccando, tabella dei ricettori con superamenti evidenziati in rosso; nessuna banda d'incertezza. Gli strumenti regolatori (OSMRE BIVDEP) mostrano invece il grafico log-log con dati, retta media e retta superiore al 95 % più le rette di riferimento RI 8485. I consulenti australiani presentano isolinee peggiori ("worst-case contours") spostate lungo il perimetro di scavo e tabelle di distanze ai livelli 120/115/110/105 dBL davanti e dietro.

### Cited Findings
- **Maptek BlastLogic — Overpressure Modelling** [letto, help 2026](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/analysis/Modelling/modelling-overpressure-modelling.htm):
  - formula AS 2187.2 (2006), radice cubica della carica, conversione in dB rispetto a 20 µPa;
  - approccio **conservativo** (distanza minima detonazione–punto, caso peggiore) o **non conservativo** (calcolo pesato per massa su tutte le detonazioni che contribuiscono, con distanza efficace e massa totale);
  - input: K_a ed esponente di sito (dalla località, modificabili), **velocità e direzione del vento** (aggiunte come componente di velocità all'onda; "only strong winds materially affect results"), velocità di propagazione (≈ 340 m/s), finestra temporale (di solito 8 ms) per raggruppare le detonazioni nella carica massima istantanea, estensione del calcolo;
  - output: mappa a colori sulla griglia; salvataggio di griglia e **isolinee a 5 dB**; controllo puntuale (coordinate o clic); tabella delle località entro portata con la sovrappressione calcolata, righe sopra il limite **in rosso**, esportabile in CSV;
  - **nessuna** opzione di intervallo di confidenza o incertezza descritta.
- **OSMRE BIVDEP**: grafico "Peak Airblast (AB) vs. Cube Root Scaled Distance (SD3)" log-log, in psi/ft/lb^(1/3) e in Pa/m/kg^(1/3), con serie "Blast Event Data", "USBM RI 8485 Coal Mines (Parting)", "USBM RI 8485 Coal Mines (Highwall)", "Upper Bound Line (95% Confidence)", "Best Fit Line", valore R² e le costanti A (media e 95 %) e B scritte sotto il grafico [letto](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- **Terrock/ENVIB**: "basic emission contours" peggiori per una volata tipo (con +8 dBL davanti), modificati per schermatura topografica, poi **mossi lungo il limite di scavo** registrando l'estensione massima di ogni intervallo; tabella delle distanze alle curve 120/115/110/105 dBL davanti e ai lati/dietro (−10 dBL) [letto](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_2/Terrock%20Consulting%20Engineers%202009.pdf).
- **Orica SHOTPlus / BlastIQ**: le pagine pubbliche parlano di previsione, misura e riconciliazione di vibrazione, sovrappressione e flyrock, e Next Gen SHOTPlus include modelli di movimento, danno e **vibrazione**; l'airblast non è nominato fra le funzioni di previsione [seconda mano, snippet Orica e IM Mining](https://www.orica.com/en/industries-and-solutions/surface-metal/vibration-and-airblast-control).

### Inferences
- Il formato dominante è "mappa di isolinee + valore al ricettore + semaforo sul limite"; l'incertezza, quando c'è, è nella scelta della retta (media vs. 95 %) o dell'approccio (conservativo vs. no), non in una banda disegnata [dedotto da BlastLogic, BIVDEP, Terrock].
- Le isolinee non circolari (davanti/dietro la parete, vento) richiedono un modello direzionale; BlastLogic gestisce il vento, Terrock la direzione della parete con un correttivo fisso [dedotto].

### Gaps
- **O-Pitblast, Orica SHOTPlus/BlastIQ, Datamine, Instantel (Blastware/THOR), Syscom**: nessuna documentazione primaria trovata/leggibile sulla presentazione della previsione airblast. Per i rapporti di monitoraggio (Instantel/Syscom) è noto che riportano il picco in dB(L) e Pa con frequenza, ma **non l'ho verificato** in questa tornata.
- Siti non raggiungibili: dep.wv.gov e ioa.org.uk (404), oa.upm.es, yadda.icm.edu.pl ed environment.des.qld.gov.au (403) — rifiuti dei siti, non del contenitore (WebFetch ha letto PDF primari su osmre.gov, resolutionmineeis.us, leg.mn.gov, journals.pan.pl, help.maptek.com).
