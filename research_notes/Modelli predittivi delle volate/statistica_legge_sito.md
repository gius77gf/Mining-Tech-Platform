# Statistica della legge di sito PPV = K·SD^-β e la «linea al 95%» onesta

Note di ricerca (solo la metà sul mondo, nessun codice guardato). Ricerca del 01/12/2026.
Marcatura: **[letto]** = testo primario aperto e letto; **[seconda mano]** = snippet di ricerca
o citazione altrui non aperta; **[dedotto]** = inferenza o calcolo mio, con il conto mostrato.
I calcoli sono stati fatti con `scipy 1.17.1` (quantili t di Student, t non centrale, normale)
in una cartella di lavoro temporanea, non nel repository.

Notazione usata sotto: si regredisce y = ln PPV su x = ln SD, con n eventi.
ŷ(x) = lnK − β·x; s = sqrt(Σ residui² / (n−2)) (deviazione standard dei residui, **gradi di
libertà n−2**); x̄ = media degli x; Sxx = Σ(xᵢ − x̄)²; h(x₀) = 1/n + (x₀ − x̄)²/Sxx (leva).

---

## 1. Intervallo di confidenza della retta media vs intervallo di previsione di una nuova volata; quanto sottostima 1,645·s

### Takeaway
La «linea al 95%» che serve a progettare una volata è un **limite superiore di previsione
unilaterale** per una nuova osservazione: ŷ(x₀) + t₀,₉₅;ₙ₋₂ · s · √(1 + 1/n + (x₀−x̄)²/Sxx).
La formula `K95 = exp(lnK + 1,645·s)` è il caso limite per n → ∞ (σ noto, retta nota): con
n = 5 sottostima il margine logaritmico di 1,57× al centro e 1,81× ai bordi del campo
calibrato, e la sua copertura reale scende a circa **88% / 86%** invece di 95%; con n = 3 la
copertura è ~80% e il margine giusto è 4–5 volte più grande.

### Cited Findings
- Varianza della risposta media in x_d: σ²·(1/m + (x_d − x̄)²/Σ(xᵢ − x̄)²); varianza della
  risposta prevista (nuova osservazione): σ²·(1 + 1/m + (x_d − x̄)²/Σ(xᵢ − x̄)²), dove «m is the
  number of data points» e σ² «a fixed but unknown parameter that can be estimated»; le
  statistiche su pendenza e intercetta seguono una t con n − 2 gradi di libertà **[letto]** —
  [Wikipedia, Mean and predicted response](https://en.wikipedia.org/wiki/Mean_and_predicted_response).
  (La pagina non scrive esplicitamente l'intervallo di previsione con la t: la forma con t è
  quella standard dei testi di regressione; il tentativo di aprire NIST e-Handbook e Penn State
  STAT 501 è fallito per redirect/503, quindi la forma con t qui sotto è **[dedotto]** dalla
  varianza citata più la t con n−2 gdl.)
- Formule complete **[dedotto]** dalla riga sopra:
  - intervallo di confidenza (bilaterale 1−α) della **retta media** (cioè della mediana di PPV,
    perché si lavora sui logaritmi): ŷ(x₀) ± t₁₋α/₂;ₙ₋₂ · s · √(1/n + (x₀−x̄)²/Sxx);
  - limite superiore **unilaterale** di previsione al 95% per **una nuova volata**:
    ln PPV₉₅(x₀) = ŷ(x₀) + t₀,₉₅;ₙ₋₂ · s · √(1 + 1/n + (x₀−x̄)²/Sxx);
  - in forma «K equivalente» al punto x₀: K₉₅(x₀) = exp( lnK + t₀,₉₅;ₙ₋₂·s·√(1+h(x₀)) ).
    Non è una retta parallela: il margine **si allarga allontanandosi da x̄** (iperbole in
    log–log). Una retta parallela unica è prudente solo se il margine si prende al punto di
    leva massima che verrà usato.
- Tabella dei fattori **[dedotto]** (calcolo: t = `stats.t.ppf(0.95, n−2)`; «centro» = x₀ = x̄,
  h = 1/n; «bordo» = estremo di n punti equispaziati in x, h = 1/n + 3(n−1)/(n(n+1));
  copertura reale della formula 1,645·s = `t.cdf(1.645/√(1+h), n−2)`, perché
  (y_nuovo − ŷ)/(s√(1+h)) ~ t con n−2 gdl):

  | n | gdl | t₀,₉₅ | fattore PI centro | fattore PI bordo | PI centro / 1,645 | PI bordo / 1,645 | copertura reale di 1,645·s (centro / bordo) |
  |---|---|---|---|---|---|---|---|
  | 3 | 1 | 6,314 | 7,290 | 8,549 | 4,43 | 5,20 | 80,5% / 78,1% |
  | 5 | 3 | 2,353 | 2,578 | 2,977 | 1,57 | 1,81 | 88,5% / 85,8% |
  | 8 | 6 | 1,943 | 2,061 | 2,313 | 1,25 | 1,41 | 91,4% / 89,2% |
  | 15 | 13 | 1,771 | 1,829 | 1,973 | 1,11 | 1,20 | 93,2% / 91,8% |
  | 30 | 28 | 1,701 | 1,729 | 1,806 | 1,05 | 1,10 | 94,2% / 93,4% |
  | 50 | 48 | 1,677 | 1,694 | 1,741 | 1,03 | 1,06 | 94,5% / 94,0% |

- Effetto sul moltiplicatore di K **[dedotto]**, con s(ln) = 0,554 (è la dispersione del
  dataset d'esempio di BIVDEP, vedi §2: s(log10) = 0,2405 × ln10): exp(1,645·s) = **2,49** in
  ogni caso; il moltiplicatore onesto è 4,17 (centro) / 5,20 (bordo) con n = 5; 3,13 / 3,60 con
  n = 8; 2,75 / 2,98 con n = 15; 2,61 / 2,72 con n = 30. Cioè con 5 volate la formula 1,645·s
  promette un PPV al 95% che in realtà è **circa il 60% (2,49/4,17) del valore che dovrebbe
  dichiarare** al centro del campo.

### Inferences
- **[dedotto]** Tre trappole indipendenti da controllare in un'implementazione che usa
  `exp(lnK + 1,645·s)`, oltre alla mancanza di t e leva:
  1. **Divisore di s**: se s è calcolata con n invece di n−2 (deviazione «di popolazione»),
     si sottostima ancora di √(n/(n−2)): 1,73× con n=3, 1,29× con n=5, 1,15× con n=8, 1,07× con
     n=15, 1,04× con n=30.
  2. **Base del logaritmo**: `exp(...)` è coerente solo se lnK e s sono in logaritmi naturali.
     Se s viene da log10 e si fa exp, il margine è sottostimato di ln10 = 2,30 volte (o, nel
     verso opposto, 10^(1,645·s_ln) lo sovrastima).
  3. **Mediana, non media**: la retta di regressione in log–log è la **mediana** del PPV
     (50% sopra, 50% sotto), come dice anche la pratica UK («50% confidence line», vedi §2).
     Chiamarla «PPV medio» è improprio: la media lognormale è exp(ŷ + s²/2).
- **[dedotto]** Un «95%» con n = 3 non ha senso pratico: t₀,₉₅;₁ = 6,31 rende la banda larga
  un fattore exp(7,29·s) (con s = 0,55 → ×55). La cosa onesta è dichiarare «non calcolabile
  con questi dati» o passare a un prior regionale (§3), non stampare un numero.
- **[dedotto]** Esiste una terza nozione, più severa: il **limite di tolleranza superiore
  95/95** (con confidenza 95%, sta sopra al 95% di tutte le volate future in x₀, non solo «una
  nuova volata in media»). Fattore k = √h · t′₀,₉₅(gdl = n−2, non centralità = z₀,₉₅/√h)
  (t non centrale, risultato classico per un punto fisso x₀). Calcolato al centro / al bordo:
  n=3: 26,2 / 26,4; n=5: 5,08 / 5,55; n=8: 3,37 / 3,77; n=15: 2,60 / 2,91; n=30: 2,23 / 2,46;
  n=184: 1,85 / 1,94. È quello che serve se la condizione è «il 95% di **tutte** le volate
  sotto il limite» e si vuole una garanzia sulla stima stessa.

### Gaps
- Non ho aperto un testo di statistica che scriva per esteso l'intervallo di previsione con la
  t (NIST e-Handbook → redirect, Penn State STAT 501 → 503). La formula è standard ma qui è
  ricostruita dalla varianza della risposta prevista letta su Wikipedia.
- La formula del fattore di tolleranza con t non centrale è da letteratura classica (es. Odeh /
  Owen); non ho aperto la fonte primaria in questa sessione → **[dedotto]**, da verificare.

---

## 2. Che cosa usano davvero OSMRE BIVDEP 2.0, ISEE, la pratica UK/australiana e la letteratura per la «linea al 95%»

### Takeaway
Nessuna delle fonti di pratica aperte usa la t di Student né la leva. **OSMRE BIVDEP 2.0**
traccia una **retta parallela** alla retta di miglior adattamento, a **media + 2·s** in log10
(ricavato da me rifacendo la regressione sul suo esempio: combacia a 4 cifre). La pratica UK
parla di «95% confidence line» costruita «via classic statistics» senza dare formula; le
condizioni urbanistiche UK sono a percentile sulle volate («6 mm/s nel 95% delle volate su 6
mesi»), cioè chiedono di fatto una garanzia sulla popolazione delle volate.

### Cited Findings
- BIVDEP «generates a best-fit line for both graphs using a least squares regression
  analysis… An upper bound line is also generated for both graphs using a confidence interval
  of at least ninety-five (95) percent. Up to two-hundred and twenty (220) monitored blast
  events… can be evaluated» **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- BIVDEP: la retta superiore ha la **stessa pendenza**: «A = 37.18, y-intercept for Best Fit
  Line at SD2 = 1.0 … A = 112.57, y-intercept for Upper Bound Line (95% Confidence) at SD2 =
  1.0 and B = −1.16, slope of the Best Fit Line and Upper Bound Line»; R² = 0,8328; il calcolo
  è protetto («The user must not edit these data cells/calculations under any circumstances»)
  e la documentazione **non scrive la formula** della retta superiore **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- BIVDEP dichiara di basarsi su «ISEE, Blaster's Handbook, 18th Edition, Chapter 26 —
  Vibration, Pages 551 through 630» **[letto]** (la citazione è nel documento OSMRE; il
  capitolo ISEE **non** l'ho aperto → il suo contenuto è **[seconda mano]** / ignoto) —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- **Ricostruzione della formula BIVDEP [dedotto]**: ho estratto le 184 righe d'esempio della
  documentazione (D in ft, CW in lb, PPV in in/s), ricalcolato SD2 = D/√CW e rifatto la
  regressione log10 PPV su log10 SD2: pendenza −1,1591, intercetta 10^a = **37,184**,
  R² = 0,8328 (identici al documento), s(log10) = 0,24054. Il rapporto delle due intercette
  log10(112,57/37,18) = 0,48111 = **2,0001·s**. Rifatto anche sulla tabella metrica (mm/s, m,
  kg): 1,9988·s. Quindi BIVDEP usa **upper = best fit + 2·s (log10)**, retta parallela, senza t
  e senza leva. Con σ noto 2σ è il 97,7% unilaterale (95,4% bilaterale, cioè «≈95%» nel senso
  di ±2σ); con n = 184 la copertura reale di +2s per una nuova volata al centro è **97,6%**
  (`t.cdf(2/√(1+1/184), 182)`). La stessa regola con n piccolo darebbe: n=5 → 91,7%; n=8 →
  94,6%; n=15 → 96,3%; n=30 → 97,0% [dedotto].
- Nel grafico d'esempio BIVDEP compaiono anche «USBM RI 8507 Mean Line» e «USBM RI 8507 Upper
  Bound Line» come riferimento regionale **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- Pratica UK (perizia per una cava gallese, EPC-UK): «The regression line itself represents
  the best fit relationship… also known as the 50% confidence line as half of the data will be
  above the line and half below… This scatter about the regression line can be used via
  classic statistics to generate additional lines with higher levels of confidence… the
  confidence level to match the current ROMP planning condition would be 95%»; la MIC
  ammessa si ricava dalla distanza scalata limite letta sulla linea 95% («planning to
  comply») **[letto]** — [Farnfield, Proof of Evidence, Craig yr Hesg (2022)](https://communities.heidelbergmaterials.co.uk/sites/default/files/2024-08/APP9.1%20-%20Proof%20of%20Evidence%20of%20Dr%20Robert%20Farnfield_194919653_1.pdf).
- Pratica UK (studio d'impatto Cemex Halkyn, agosto 2025): «The analysis uses statistical
  methods to determine 95% and 99.9% confidence lines from which the permissible MICs can be
  calculated»; dataset di **34 volate** (luglio 2024–maggio 2025); tabella «Predicted MIC @ 95%
  < 6 mm/s» e «@ 99% < 10 mm/s»; nessuna formula esplicita **[letto]** —
  [Cemex, Halkyn NW extension, ES Chapter 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true).
- Condizione modello UK: «ground vibration… shall not exceed a peak particle velocity of [6
  mm/sec][10 mm/sec] in 95% of all blasts measured over any period of [6 months] and no
  individual blast shall exceed… [12 mm/sec]»; nota: il periodo di monitoraggio deve essere
  tale da «ensure that the 95% confidence level is being met» **[letto]** —
  [UK Government, Annex M: Illustrative guide to conditions (2007)](https://assets.publishing.service.gov.uk/media/5a78ec34ed915d042206667f/325943.pdf).
- Una relazione australiana di consulenza presenta linee al 50% e 90% nella forma
  V = k(R/√Q)^−b, con i dati **separati per postazione** **[seconda mano]** —
  [George Boucher Consulting, App. M Vibration & Overpressure (Super Pit)](https://www.superpit.com.au/wp-content/uploads/2024/03/App-M-Vibration-Overpressure.pdf).
- Limiti dello Stato di Victoria per cave e miniere (pagina trovata, non aperta) **[seconda
  mano]** — [Resources Victoria, Ground vibration and airblast limits](https://resources.vic.gov.au/legislation-and-regulations/guidelines-and-codes-of-practice/ground-vibration-and-airblast-limits).

### Inferences
- **[dedotto]** Nella pratica di settore «95% confidence line» è un'etichetta, non una
  definizione statistica: è quasi sempre una **parallela a media + k·s** con k fisso (2 in
  BIVDEP; 1,645 è l'altra scelta ovvia). Rispetto a 1,645·s, la scelta BIVDEP è **più prudente**
  (+22% di margine logaritmico) e per n ≳ 8 copre davvero ≥ 95% una nuova volata al centro —
  ma con n = 5 copre solo 91,7%, e ai bordi meno ancora. Chi audita una `exp(lnK + 1,645·s)`
  può quindi dire: è più permissiva dello strumento ufficiale OSMRE già a parità di dati.
- **[dedotto]** Le condizioni UK («95% delle volate sotto 6 mm/s») sono una richiesta sulla
  **popolazione** delle volate: lo strumento statistico coerente sarebbe il limite di
  tolleranza (§1) o, in subordine, il limite di previsione con t e leva; la parallela a +k·s è
  un'approssimazione per n grande.

### Gaps
- Il capitolo 26 del Blaster's Handbook ISEE (18ª ed.) e «Blast Vibration Monitoring and
  Control» di Dowding (1985) non sono accessibili in rete: non so che formula scrivano per la
  linea superiore. La ricostruzione «+2s» vale per BIVDEP, non per loro.
- Non ho trovato né aperto AS 2187.2 (Australia) né BS 5228-2 / BS 7385 sul trattamento
  statistico: non posso dire se prescrivano t/leva. Nessuna fonte UK aperta scrive la formula.
- Non ho trovato gli articoli suggeriti (Yang et al. Sensors 2024; Kumar et al.; Ak & Konuk)
  in forma leggibile: la ricerca non ha restituito un articolo Sensors 2024 su intervalli di
  previsione del PPV.

---

## 3. Numero minimo di eventi e che cosa fare con poche volate (aggiornamento bayesiano)

### Takeaway
OSMRE raccomanda **almeno 30 volate** e R² ≥ 0,70 come indicazione di buona relazione. Con
poche volate la via sensata è un **prior regionale** (una legge già nota, es. una linea
USBM/regionale o le volate di cave simili) aggiornato con le misure locali: la letteratura
sismologica lo fa per le leggi di attenuazione del moto del suolo, e c'è almeno un lavoro sul
PPV con selezione bayesiana del modello; non ho trovato una procedura standard del settore
esplosivi.

### Cited Findings
- «Important Guidance: It is recommended the user enter a minimum of thirty (30) monitored
  blast events to ensure the evaluation are statistically valid. Generally, a large data set
  will provide more reliable approximations.» **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- «…the coefficient of determination… (R2) for the blast-induced data set should be no less
  than 0.70… However, this does not suggest the data set is not valid if the R2 is less than
  0.70. The lower the R2, the greater the amount of data scatter.» **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- Cemex Halkyn: modello costruito su 34 volate, aggiornato **trimestralmente** aggiungendo le
  nuove registrazioni **[letto]** —
  [Cemex, Halkyn NW extension, ES Chapter 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true).
- Selezione bayesiana del modello di regressione per stimare il PPV da SD, poi caratterizzazione
  probabilistica del PPV (Acta Geophysica, 2022) **[seconda mano]** (redirect al login
  Springer, non aperto) — [Springer s11600-022-00727-5](https://link.springer.com/article/10.1007/s11600-022-00727-5).
- In sismologia: un modello di moto del suolo esistente definisce la distribuzione a priori
  dei parametri, poi aggiornata con le registrazioni locali del sito **[seconda mano]** —
  [J. Seismology, s10950-018-9792-3](https://link.springer.com/content/pdf/10.1007/s10950-018-9792-3.pdf).
- Regressione lineare bayesiana su dati di vibrazione e sonici per il danno da volata (Baihetan,
  Sensors 2021) **[seconda mano]** —
  [PMC8038205](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8038205/).
- Nota generale: «many of the linear regression estimates coincide with Bayesian estimates if
  a certain prior distribution is assumed» (tutorial bayesiano, altro dominio) **[seconda
  mano]** — [arXiv 2603.05961](https://arxiv.org/abs/2603.05961).

### Inferences
- **[dedotto]** Forma pratica del prior (regressione bayesiana coniugata normale–gamma
  inversa): parametri θ = (lnK, β) con prior N(m₀, σ²·V₀) e σ² ~ IG(a₀, b₀) presi da una legge
  regionale (m₀ = sua intercetta e pendenza; V₀ dalla loro incertezza; a₀, b₀ tali che σ
  a priori ≈ dispersione regionale). Con X = [1, −x]: Vₙ = (V₀⁻¹ + XᵀX)⁻¹,
  mₙ = Vₙ(V₀⁻¹m₀ + Xᵀy), aₙ = a₀ + n/2, bₙ = b₀ + ½(yᵀy + m₀ᵀV₀⁻¹m₀ − mₙᵀVₙ⁻¹mₙ). La
  predittiva per una nuova volata in x₀ è una **t di Student con 2aₙ gdl**, centro x₀ᵀmₙ e
  scala √(bₙ/aₙ · (1 + x₀ᵀVₙx₀)). Il limite al 95% è quindi della stessa forma di §1, con gdl e
  leva «gonfiati» dal prior: con poche volate pesa il prior, con molte i dati.
- **[dedotto]** Con prior piatto (V₀⁻¹ → 0, a₀ = −1, b₀ = 0) si ritrova esattamente il limite
  di previsione classico t₀,₉₅;ₙ₋₂·s·√(1+h): la versione bayesiana non è un'alternativa
  esotica, è la generalizzazione che serve sotto le ~8 volate.
- **[dedotto]** Soglie pratiche ricavate dalla tabella di §1: con n ≤ 4 la t ha 1–2 gdl e il
  limite è inutilizzabile senza prior; da n ≈ 8 il fattore t·√(1+h) è entro 1,25–1,41 volte
  1,645 e il limite classico è usabile se dichiarato; da n ≈ 30 (la soglia OSMRE) la differenza
  con 1,645·s è del 5–10%.

### Gaps
- Non ho trovato un documento di settore (ISEE, OSMRE, AS 2187) che prescriva un prior
  regionale o un metodo bayesiano: è pratica di ricerca, non di norma.
- Non ho letto il testo dell'articolo Acta Geophysica 2022: non so che prior usi né quanti dati.

---

## 4. Distanza scalata a radice quadrata o cubica; campo vicino (Holmberg–Persson)

### Takeaway
La convenzione di BIVDEP/OSMRE è **radice quadrata per le vibrazioni del terreno, radice
cubica per l'airblast**; la giustificazione classica della radice quadrata è la carica
cilindrica (Dowding 1985). La scelta su dati propri si fa confrontando i residui dei due
modelli (stessa y, quindi s e R² sono confrontabili) o lasciando libero l'esponente della
carica. Sul campo vicino (Holmberg–Persson) non ho trovato fonti leggibili.

### Cited Findings
- «The most common way of combining distance and charge-weight per delay is to divide the
  distance by the square root (for ground vibration) or the cube root (for airblast) of the
  maximum charge-weight per delay» **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- BIVDEP: «An SD2 value of fifty-five (55 ft/lb½) for distances between 301 to 1,000 feet
  provides a high level of confidence that damage to structures will not occur» **[letto]** —
  [OSMRE BIVDEP 2.0 Documentation](https://www.osmre.gov/sites/default/files/inline-files/OSMRE_BIVDEP%202.0%20Documentation.pdf).
- «The application of the square root to the charge is derived from the fact that a borehole
  represents a cylindrical charge and its diameter is proportional to the square root of the
  charge (Dowding, 1985)» **[letto]** —
  [Miranda et al., O-Pitblast, A New Blast Vibrations Analysis Methodology](https://downloads.o-pitblast.com/files/technical/A%20New%20Blast%20Vibrations%20Analysis%20Methodology.pdf).
- Uno studio sulle volate vicino a speleotemi usa D/√MIC e sceglie l'esponente b = 1,8 «as
  best fit on the experimental data» **[seconda mano]** —
  [arXiv 2611.02873](https://arxiv.org/pdf/2611.02873).
- Esiste un confronto pubblicato fra le principali equazioni predittive (radice quadrata,
  cubica, Langefors–Kihlström, Ambraseys–Hendron…) **[seconda mano]**, non aperto (ResearchGate)
  — [The comparison of most widely used ground vibration predictor equations](https://www.researchgate.net/publication/291816146_The_comparison_of_most_widely_used_ground_vibration_predictor_equations_and_suggestions_for_the_new_attenuation_formulas).

### Inferences
- **[dedotto]** Criterio di scelta verificabile: i due modelli hanno la stessa variabile
  risposta (ln PPV) e lo stesso numero di parametri, quindi si confrontano direttamente s (o
  R², o AIC). Più informativo: stimare il modello libero ln PPV = a − b·ln D + c·ln W; il
  rapporto c/b stimato dice quale scala è sostenuta dai dati (0,5 → radice quadrata; 0,33 →
  cubica), con il suo intervallo di confidenza. Se l'intervallo contiene entrambi i valori,
  i dati non sanno scegliere (tipico con poche volate o cariche per ritardo poco variabili).
- **[dedotto]** Se la carica per ritardo varia poco nel dataset, W e D sono quasi confusi e la
  scelta fra radici non cambia la qualità dell'adattamento ma cambia molto la previsione per
  cariche diverse: è un'altra forma di estrapolazione (§5).

### Gaps
- **Holmberg–Persson (1979) per il campo vicino**: nessuna fonte leggibile trovata. Dalla
  letteratura generale (non verificato qui) il modello integra il contributo di elementi di
  carica lungo il foro e serve a distanze comparabili alla lunghezza della carica, dove la
  distanza scalata con carica puntiforme non vale; da verificare su fonte primaria prima di
  usarlo come argomento.
- Non ho trovato una regola quantitativa pubblicata («sotto X m/kg^½ non usare la legge»).

---

## 5. Estrapolazione fuori dal campo di SD calibrato

### Takeaway
Il limite di previsione cresce con la leva (x₀ − x̄)²/Sxx, quindi fuori dal campo calibrato
una retta parallela a +k·s è sempre più ottimista. Le fonti di pratica mettono in guardia sul
cambio di geologia/esplosivo/metodo, ma nessuna di quelle aperte dà un limite numerico.

### Cited Findings
- «The scaled distance regression model is calibrated to the site, explosive product used,
  and the method of implementation… It implicitly assumes the same, or similar, geology,
  explosive characteristics and application will continue to be used. A significant change…
  may cause under or over prediction… additional regression monitoring, and if needed, a
  refreshed regression model would be required before relying on the predictor for compliance
  design.» **[letto]** —
  [Cemex, Halkyn NW extension, ES Chapter 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true).
- Cemex: «While this provides a good range of values on which to base future predictions, any
  vibration recordings outside of these dates are not accounted for.» **[letto]** — stessa fonte.
- Varianza della previsione proporzionale a 1 + 1/m + (x_d − x̄)²/Σ(xᵢ − x̄)² **[letto]** —
  [Wikipedia, Mean and predicted response](https://en.wikipedia.org/wiki/Mean_and_predicted_response).

### Inferences
- **[dedotto]** Quanto cresce il fattore (ln SD calibrato su ampiezza 1, punti equispaziati,
  x₀ = 1,0 è il bordo, 1,5 e 2,0 sono mezza e un'intera ampiezza oltre il bordo; rapporto con
  1,645):
  | n | bordo | +½ ampiezza | +1 ampiezza |
  |---|---|---|---|
  | 5 | 2,98 (×1,81) | 3,94 (×2,39) | 5,16 (×3,13) |
  | 8 | 2,31 (×1,41) | 2,94 (×1,79) | 3,76 (×2,29) |
  | 15 | 1,97 (×1,20) | 2,35 (×1,43) | 2,88 (×1,75) |
  | 30 | 1,81 (×1,10) | 2,02 (×1,23) | 2,33 (×1,42) |
- **[dedotto]** Guardie consigliabili per un'implementazione: (a) memorizzare SD_min e SD_max
  del dataset e marcare ogni previsione fuori campo come estrapolazione; (b) usare il margine
  con leva al SD richiesto, non quello al centro; (c) rifiutare o dichiarare «non calcolabile»
  oltre una soglia di leva (es. h > 1) o oltre un fattore fissato sul campo in SD; (d) in
  verso piccole distanze (campo vicino) la legge di potenza non vale comunque (§4).

### Gaps
- Nessuna fonte aperta dà una soglia numerica d'estrapolazione ammessa; quella sopra è una
  proposta [dedotto].

---

## 6. Pesi, valori anomali, accorpamento di postazioni e direzioni

### Takeaway
I minimi quadrati sui logaritmi sono lo standard (BIVDEP), ma un singolo valore anomalo sposta
molto la retta: c'è chi usa la regressione a **minimo residuo assoluto** (L1). Sull'accorpamento,
la pratica tende a **separare** per postazione/regione quando l'attenuazione differisce; il
PPV da usare è il massimo delle tre componenti ortogonali (condizione UK).

### Cited Findings
- «the least square method (LSM) is normally used with a logarithmic data. However, in this
  case, one single outlier has a huge negative effect on the definition of the regression line
  (Hamming R. W., 1973, p. 431). To bypass this issue, the present analysis used the least
  absolute residue method (LARM)» **[letto]** —
  [Miranda et al., O-Pitblast](https://downloads.o-pitblast.com/files/technical/A%20New%20Blast%20Vibrations%20Analysis%20Methodology.pdf).
- Stessa fonte: leggi d'attenuazione separate per regioni del terreno (diagrammi di Voronoi
  sui gruppi di sismografi) invece di una legge generale; validazione su 1/3 dei dati (30
  misure), con esempi 7,33 mm/s reale contro 9,56 (legge unica) e 7,55 (per regione)
  **[letto]** — [Miranda et al., O-Pitblast](https://downloads.o-pitblast.com/files/technical/A%20New%20Blast%20Vibrations%20Analysis%20Methodology.pdf).
  (Lavoro di un'azienda di software, non peer-reviewed in questa forma; tre soli esempi
  numerici mostrati.)
- Condizione modello UK: «The measurement to be the maximum of three mutually perpendicular
  directions taken at the ground surface» **[letto]** —
  [UK Government, Annex M](https://assets.publishing.service.gov.uk/media/5a78ec34ed915d042206667f/325943.pdf).
- Cemex distingue componente longitudinale (radiale), trasversale e risultante («the peak value
  recorded in any direction») **[letto]** —
  [Cemex, Halkyn NW extension, ES Chapter 8](https://www.cemex.co.uk/documents/1863241/5951076/ES+Chapter+8+-+Blast+Vibration.pdf/6298781f-ceec-5ed3-a626-c5911a3bce46?version=1.0&t=1760016163792&download=true).
- Consulente australiano: dati separati per postazione per stabilire i coefficienti
  d'attenuazione **[seconda mano]** —
  [George Boucher Consulting](https://www.superpit.com.au/wp-content/uploads/2024/03/App-M-Vibration-Overpressure.pdf).

### Inferences
- **[dedotto]** Accorpare postazioni con attenuazione diversa gonfia s (il che è prudente per
  la linea superiore) ma può spostare la pendenza; più grave è che più sismografi della
  **stessa volata** non sono osservazioni indipendenti (condividono la carica, la sequenza,
  la geologia vicino alla sorgente): contarli come n eventi indipendenti fa sembrare piccola la
  leva e grande n. Con molti sensori per volata il numero di volate, non di registrazioni, è il
  denominatore onesto (modello a effetti misti con effetto volata, o almeno dichiararlo).
- **[dedotto]** Togliere i valori anomali riduce s e quindi abbassa la linea al 95%, cioè
  rende il risultato meno prudente: un'esclusione va motivata con una causa fisica (sensore
  mal accoppiato, trigger errato) e dichiarata, non decisa dal residuo. La L1 limita
  l'influenza senza buttare il dato, ma non ha la teoria t semplice per il limite di
  previsione (servirebbe bootstrap).
- **[dedotto]** Pesi: se la dispersione dipende da SD (eteroschedasticità in log), una s unica
  sottostima la banda dove la dispersione è maggiore; controllo minimo = grafico dei residui
  contro ln SD.

### Gaps
- Non ho trovato una fonte di norma che dica esplicitamente se accorpare o separare postazioni
  e direzioni ai fini della regressione; né una sulla dipendenza fra sensori della stessa
  volata.
