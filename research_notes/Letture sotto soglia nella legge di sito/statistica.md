# Statistica della retta in log-log con letture sotto soglia (dati censurati a sinistra)

Contesto del mondo: legge di sito log(PPV) = a + b·log(SD) + e, con poche decine di punti, alcuni dei
quali registrati solo come «sotto la soglia di trigger del sismografo» (valore vero < c_i). Queste note
coprono SOLO la metà sul mondo (metodi statistici, fonti). Nessun riferimento al codice del repository.

Marcatura: **[letto]** = testo primario aperto e letto in questa sessione; **[seconda mano]** = da
riassunto di risultati di ricerca o da fonte secondaria che cita la primaria; **[dedotto]** = ragionamento
mio a partire da quanto letto (algebra, derivazioni standard), da verificare.

Fonti primarie effettivamente lette per intero o per estratti testuali (pdftotext sul PDF scaricato):
- Helsel D.R. (2006), «Fabricating data: How substituting values for nondetects can ruin results, and what
  can be done about it», Chemosphere 65:2434–2439, doi:10.1016/j.chemosphere.2006.04.051 —
  [PDF](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- US EPA, ProUCL 5.1 Technical Guide (2015/2016) —
  [PDF](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- Helsel & Lee, «NADA for R» (abstract useR! 2008) —
  [PDF](https://r-project.org/nosvn/conferences/useR-2008/abstracts/Helsel+Lee.pdf)
- Greene W., «Censoring and Truncation» (slide, NYU Stern, 2014) —
  [PDF](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- Brunner J., «Log-normal Regression with R» (dispensa, U. Toronto) —
  [PDF](https://utstat.utoronto.ca/~brunner/oldclass/312f23/lectures/312f23LogNormalRegressionWithR.pdf)
- Documentazione R: [NADA2::ATS](https://search.r-project.org/CRAN/refmans/NADA2/html/ATS.html),
  [NADA2::cencorreg](https://search.r-project.org/CRAN/refmans/NADA2/html/cencorreg.html),
  [NADA::cenreg](https://search.r-project.org/CRAN/refmans/NADA/html/cenreg.html),
  [ciTools::add_pi.survreg](https://search.r-project.org/CRAN/refmans/ciTools/html/add_pi.survreg.html)

NON letti (rifiutati o irraggiungibili): il libro di Helsel 2012 (server 503), la pagina USGS della
pubblicazione 2006 (403), Schmee & Hahn 1979 (solo abstract/indici), Odeh & Owen, Mee–Eberhardt–Reeve
1989, Paarsch 1984. Tutto ciò che li riguarda è [seconda mano].

---

## 1. Che cosa dicono Helsel, EPA ProUCL e USGS su sostituzione vs. MLE, con n piccolo e censura 10–50%

### Takeaway
Helsel (USGS) e ProUCL (EPA) concordano senza ambiguità: la sostituzione (0, DL/2, DL/√2, DL) è da
evitare anche con poca censura (ProUCL: anche al 5–10%), e per la REGRESSIONE il danno è peggiore che
per media e deviazione standard. Ma sul rimedio con n piccolo divergono: Helsel raccomanda il censored
MLE (Tobit) per la regressione e avverte che l'MLE «non funziona bene» sotto 30–50 valori rilevati,
indicando come ripiego i metodi non parametrici (Kendall/ATS); ProUCL ha tolto MLE/RMLE dal software per
«scarse prestazioni», non ha nessuna regressione censurata, e nel modulo trend suggerisce perfino DL/2.

### Cited Findings
- [letto] Helsel 2006, abstract: «Substituting values for nondetects should be used rarely, and should
  generally be considered unacceptable in scientific research.» e: i lavori con sostituzione «may conclude
  that significant differences, correlations, and regression relationships do not exist, when in fact they
  do. The reverse may also be true.» — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Helsel 2006, prassi: in chimica delle acque si sostituisce DL/2; in chimica dell'aria
  «one over the square root of two, or about 0.7 times the detection limit». — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Helsel 2006, simulazione (unico caso, non Monte Carlo ripetuto): 50 coppie (X,Y), X uniforme
  0–100, retta vera pendenza 1,5 e intercetta 120, rumore «mixed normal» (80% sd piccola, 20% sd grande
  per generare outlier), due limiti di rilevabilità (150 e 300), **66% di censura** (33 su 50). Tabella 1:
  pendenza prima della censura **1,46**; con sostituzione di una frazione qualunque fra 0 e 1 del DL
  **0,62–1,12**; con il metodo per dati censurati (MLE) **1,46**. Correlazione: 0,77 vera; 0,29–0,54 con
  sostituzione; 0,55 con MLE («likelihood r»). Media 198,1 → 72–258 con sostituzione, 191,3 con MLE;
  sd 52,4 → 41–106, 54,0 con MLE. — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Helsel 2006: «Substitution results in poor estimates of correlation coefficients … and regression
  slopes …, much further away from their respective uncensored values than was true for descriptive
  statistics. The closest match for the correlation coefficient appears to be near 0.7, while for the
  regression slope, substituting 0 would be best!» — cioè la frazione «migliore» cambia da statistica a
  statistica e da dataset a dataset. — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Helsel 2006 sulla soglia di censura tollerabile: «The short answer is "who knows?"». L'EPA (1998)
  raccomandava DL/2 sotto il 15% di censura, ma «This appears to be based on opinion rather than any
  published article». Per dataset grandi con meno del 60% di non rilevati le conseguenze sarebbero «less
  severe»; ma i dati regolatori raramente arrivano a 50 osservazioni, «sizes near 20 are much more
  common». — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Helsel 2006 sui limiti dell'MLE: «Maximum likelihood methods generally do not work well for small
  data sets (fewer than 30–50 detected values), in which one or two outliers throw off the estimation, or
  where there is insufficient evidence to know whether the assumed distribution fits the data well (Singh
  and Nocerino, 2002; Shumway et al., 2002). For these cases, nonparametric methods … would be preferred»,
  con riferimento alla tau di Kendall per dati censurati. — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Helsel & Lee (USGS) 2008: «The typical solution of substituting one-half the detection limit and
  proceeding with regression, t-tests, etc., has repeatedly been shown to be inaccurate.» Metodi del
  pacchetto NADA: censored MLE, Kaplan–Meier, «and the Akritas version of Kendall's robust line that is
  applicable (unlike ML) to doubly-censored data». — [Helsel & Lee 2008](https://r-project.org/nosvn/conferences/useR-2008/abstracts/Helsel+Lee.pdf)
- [letto] ProUCL 5.1 §1.11: Singh, Maichle e Lee (2006) trovano che gli UCL con sostituzione, DL/2
  compreso, «do not perform well even when the percentage of ND observations is low, such as less than 5%
  to 10%»; §1.11.1: evitare DL/2 nei test di adattamento, nelle statistiche e nei limiti superiori «(e.g.,
  UCL, UPL, UTLs)»; «NERL-EPA, Las Vegas strongly recommends avoiding the use of this method even when the
  percentage of NDs is as low as 5% to 10%.» — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] ProUCL 5.1 §4.2.3: DL/2(t) accettabile solo se «only a small fraction of NDs (<5%) and the data
  are mildly skewed»; non dà copertura adeguata «even for censoring levels as low as 10% or 15%. This is
  contrary to statements (EPA 2006b) made that the DL/2 UCL method can be used for lower (≤ 20%)
  censoring levels.» — cioè la stessa EPA ha avuto in tempi diversi soglie 15% (1998), ≤20% (2006b) e
  <5% (ProUCL). — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] ProUCL 5.1 §4.1 circa: MLE e RMLE parametrici, ROS normale e winsorizzazione «are no longer
  available in ProUCL version 5.0/5.1» «Due to the poor performances and/or failure to correctly verify
  probability distributions for data sets with multiple DLs»; restano KM, ROS lognormale e ROS gamma.
  Più avanti (sezione sul GROS): «the developers are not sure if parametric methods such as the MLE method
  and the EM method perform better than the GROS method»; «parametric methods (MLE and EM) for data sets
  with multiple censoring points are not well-researched.» — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] ProUCL 5.1 §1.7: messaggi d'avviso se i rilevati sono <4–5; regola pratica «a minimum of 10
  observations»; §1.7.1: sotto 8–10 osservazioni i valori critici (t, K) «are large and unstable» e i limiti
  superiori «are mainly driven by those critical values»; §4.2.4: almeno ~10 osservazioni, 15–20 se si usa
  il bootstrap; i KM UCL sono calcolabili con almeno 3 rilevati ma «The accuracy of the decisions based upon
  statistics computed using such small data sets remains questionable.» — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] ProUCL 5.1 cap. 10: la regressione è SOLO OLS (con intervalli di confidenza e di previsione) più
  Mann-Kendall e Theil-Sen; il modulo trend «does not recognize a nondetect column»; per ND con limiti
  variabili «one can replace all NDs with half of the lowest DL (DL/2)…», ma «When multiple DLs are present
  in a data set, the use of substitution methods should be avoided.» — contraddizione interna col §1.11. —
  [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] NADA::cenreg (Helsel): «Computes regression equations for singly censored data using maximum
  likelihood estimation … A lognormal distribution is fit by default, with a normal distribution being an
  option.» NADA2::cencorreg: regressione censurata via `survival::survreg`, y in logaritmo per default,
  restituisce coefficienti, test chi-quadro sulle pendenze, AIC/BIC, Q-Q plot dei residui con
  Shapiro–Francia; nessuna soglia minima di n dichiarata. — [cenreg](https://search.r-project.org/CRAN/refmans/NADA/html/cenreg.html); [cencorreg](https://search.r-project.org/CRAN/refmans/NADA2/html/cencorreg.html)
- [seconda mano] Evidenza mista con n piccolo: alcune simulazioni (univariate, stima della media) trovano
  che con ≥2 rilevati l'MLE ha bias e rMSE minimi seguito da DL/2, altre che l'MLE «do not appear to be
  superior in terms of bias for these small sample sizes»; una tesi (Shoari, ÉTS) segnala limiti dell'MLE
  con pochi dati e censura alta e che il β-substitution regge quanto l'MLE in alcuni scenari. — [riassunto
  di ricerca su EAS Inc. TR](https://www.easinc.co/wp-content/uploads/2018/01/TR-Analysis-of-Censored-Datasets.pdf); [Shoari, tesi ÉTS](https://espace.etsmtl.ca/id/eprint/1836/1/SHOARI_Niloofar.pdf)
- [seconda mano] Florida DEP su ProUCL: la sostituzione riduce la deviazione standard e i percentili alti. —
  [FDEP](https://floridadep.gov/sites/default/files/One-half_RL_ProUCL_Non-detects.pdf)

### Inferences
- [dedotto] Per una legge di sito con 10–40 punti e 10–50% di letture sotto soglia, il consenso «di mondo»
  è: no sostituzione; regressione censurata MLE (Tobit) come stima principale; ATS come controllo robusto
  non parametrico. La raccomandazione «30–50 rilevati» di Helsel non è rispettabile in questo dominio, e
  va dichiarato che con n<20 i risultati sono instabili qualunque metodo si usi — ProUCL lo dice per i
  limiti superiori (sotto 8–10 punti dominano i valori critici).
- [dedotto] In spazio logaritmico DL/2 e DL/√2 sono semplicemente spostamenti costanti del valore
  sostituito: log(c/2) = log c − 0,693 (ln) e log(c/√2) = log c − 0,347. Quindi la scelta della frazione
  sposta rigidamente i punti censurati verso il basso, e l'effetto sulla pendenza dipende da DOVE stanno
  quei punti lungo x — che è esattamente il caso «censura correlata col predittore» della sezione 2.
- [dedotto] La simulazione di Helsel 2006 è un singolo dataset con 66% di censura e n=50: mostra la
  direzione (la sostituzione appiattisce/sposta la pendenza in modo imprevedibile, l'MLE la recupera) ma
  non quantifica bias medio né varianza a n=20.

### Gaps
- Non ho potuto leggere il libro di Helsel (2012, 2ª ed.; server 503) né «Nondetects and Data Analysis»
  (2005): mancano le sue tabelle e le sue soglie per la REGRESSIONE censurata (n minimo, % massima).
- Nessuna fonte letta dà numeri Monte Carlo di bias della pendenza per n<20 con 10–50% di censura in
  regressione (le simulazioni trovate sono univariate o a n grande).
- Linee guida USGS specifiche oltre a Helsel (es. TWRI «Statistical Methods in Water Resources», Helsel &
  Hirsch / Helsel et al. 2020, capitolo sui dati censurati) non lette in questa sessione.

---

## 2. Direzione e ampiezza del bias quando i censurati vengono cancellati (o sostituiti), specie se la censura è correlata con x

### Takeaway
Cancellare le letture sotto soglia trasforma il campione in un campione TRONCATO in y: la regressione OLS
sui soli rilevati è inconsistente e la pendenza è attenuata verso zero (risultato generale, Greene); il
bias è più forte proprio dove la media vera è vicina o sotto la soglia — cioè, in una legge di
attenuazione, alle grandi distanze scalate. Conseguenze: pendenza (in modulo) sottostimata, linea troppo
alta in campo lontano, deviazione standard dei residui sottostimata, quindi anche la linea al 95%
sottostimata nella sua componente k·s. Non ho trovato una formula di ampiezza chiusa per il caso
regressione con n piccolo; c'è un'approssimazione di Greene per il caso medio.

### Cited Findings
- [letto] Helsel 2006: «The worst practice when dealing with nondetects is to exclude or delete them. This
  produces a strong upward bias in all subsequent measures of location such as means and medians.» E toglie
  «the primary signal» cioè la proporzione di dati sopra soglia. — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] Greene, «Discarding the Limit Data»: se y è osservato solo quando y* > 0, la densità dei dati
  osservati è la normale troncata, «ML is not OLS». Media condizionata: E[y_i | x_i, y_i>0] = x_i'β +
  σ·φ(x_i'β/σ)/Φ(x_i'β/σ) = x_i'β + σλ_i; «OLS will be inconsistent … A left out variable problem»
  (la variabile omessa è λ_i). Approssimazione: plim b ≈ β·(1 − aλ − λ²), con a = media di x_i'β/σ e
  λ = λ(a). «General result: Attenuation». — [Greene 2014](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- [letto] Greene, caso censurato con il valore limite tenuto (equivalente a «sostituire il limite»):
  E[y|x] = Φ(x'β/σ)·x'β + σφ(x'β/σ), non lineare; le pendenze OLS ≈ derivata ∂E[y|x]/∂x = Φ(x'β/σ)·β,
  «Note the attenuation; 0 < Φ(x'β/σ) < 1». — [Greene 2014](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- [seconda mano] Cameron & Trivedi (slide): l'OLS su dati troncati è inconsistente perché manca il
  regressore «inverse Mills ratio» (punto di Heckman). — [Cameron, ct16_tobit](https://cameron.econ.ucdavis.edu/mmabook/transparencies/ct16_tobit.pdf)
- [letto] Helsel 2006: con la sostituzione la pendenza (vera 1,46) è finita fra 0,62 e 1,12 — sempre
  attenuata in quel dataset, qualunque frazione del DL. — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)

### Inferences
- [dedotto] Traduzione per y = log PPV, x = log SD, b < 0 (attenuazione con la distanza), censura a
  sinistra y < c_i. Sui soli rilevati: E[y | x, y > c] = μ(x) + σ·φ(α)/(1 − Φ(α)), con μ(x) = a + b·x e
  α = (c − μ(x))/σ. Il termine aggiunto è ≈ 0 dove μ(x) ≫ c (vicino) e cresce dove μ(x) si avvicina a c
  (lontano). Quindi i rilevati lontani stanno sistematicamente SOPRA la retta vera e la retta OLS ruota:
  |b| sottostimato (legge più «piatta»), e poiché x = log SD = 0 (SD=1) di solito sta a sinistra dei dati,
  l'intercetta estrapolata a sinistra di una retta più piatta risulta più BASSA del vero. In campo lontano
  la previsione è troppo alta (prudente lì), ma la pendenza sbagliata pesa su ogni estrapolazione.
- [dedotto] La varianza del normale troncato è σ²·[1 + αλ − λ²] < σ² (λ = φ(α)/(1−Φ(α))): la s
  calcolata sui soli rilevati è sottostimata, quindi anche la linea «media + k·s» perde copertura. Bias
  sulla pendenza e bias su s vanno in direzioni che, per la linea al 95% in campo vicino, sono entrambe
  NON prudenti.
- [dedotto] Se i punti censurati vengono sostituiti col limite c (o c − costante) e si trovano tutti a x
  grande, si introducono valori allineati vicino a una costante: anche questo appiattisce la pendenza
  (attenuazione Φ·β di Greene); DL/2 o 0 possono invece ripristinarla per caso — è il «substituting 0
  would be best» di Helsel, che non è generalizzabile.
- [dedotto] Ampiezza: con l'approssimazione di Greene il fattore (1 − aλ − λ²) è vicino a 1 quando la
  censura è rara e scende quando la frazione censurata cresce; per una legge di sito con 10–50% sotto
  soglia concentrato in campo lontano l'attenuazione non è trascurabile, ma il numero esatto dipende dalla
  geometria (quanti punti a x grande) e va misurato con una simulazione sul caso concreto.

### Gaps
- Nessuna fonte letta quantifica il bias su b e a per n = 10–40 con censura correlata a x; le formule
  di Greene sono asintotiche e per il caso troncamento a zero con x medio.
- Non trovata letteratura specifica su leggi di propagazione delle vibrazioni (PPV–distanza scalata)
  con letture sotto trigger: da cercare in una ricerca separata (ambito diverso da queste note).

---

## 3. Verosimiglianza Tobit con soglia c_i per punto, e algoritmi semplici (Newton / EM) implementabili senza librerie

### Takeaway
La verosimiglianza è la somma di log-densità normali per i rilevati e di log-CDF normali per i censurati.
Con la riparametrizzazione di Olsen (θ = 1/σ, γ = −β/σ) la log-verosimiglianza è globalmente concava e
gradiente ed Hessiana sono in forma chiusa (Greene li scrive per soglia 0; l'estensione a c_i è
algebrica): un Newton 3×3 con passo dimezzato converge in poche iterazioni ed è la via più robusta. In
alternativa l'EM ha E-step in forma chiusa (momenti della normale troncata) e M-step = minimi quadrati
ordinari: più lento ma banale da scrivere. Serve solo una Φ numerica (es. erfc) calcolata in modo stabile
nelle code.

### Cited Findings
- [letto] Greene, log-verosimiglianza Tobit (censura a 0, d_i = 1 se y_i > 0):
  logL = Σ (1 − d_i)·log Φ(−x_i'β/σ) + d_i·log[(1/σ)·φ((y_i − x_i'β)/σ)]. «Derivatives are very
  complicated, Hessian is nightmarish. Consider the Olsen transformation: θ = 1/σ, γ = −β/σ»:
  logL = Σ (1 − d_i)·log Φ(x_i'γ) + d_i·[log θ − ½ log 2π − ½(θ y_i + x_i'γ)²].
  Gradiente: ∂logL/∂γ = Σ [(1 − d_i)·φ(x_i'γ)/Φ(x_i'γ) − d_i e_i]·x_i, con e_i = θ y_i + x_i'γ;
  ∂logL/∂θ = Σ d_i·(1/θ − e_i y_i).
  Hessiana: con a_i = x_i'γ, λ_i = φ(a_i)/Φ(a_i), δ_i = −λ_i(a_i + λ_i):
  ∂²/∂γ∂γ' = Σ [(1 − d_i)δ_i − d_i]·x_i x_i'; ∂²/∂γ∂θ = Σ −d_i x_i y_i;
  ∂²/∂θ² = Σ −d_i(1/θ² + y_i²). Ritorno ai parametri strutturali β = −γ/θ, σ = 1/θ, varianza col
  metodo delta. Riferimento: Olsen, «Note on the Uniqueness of the MLE in the Tobit Model», Econometrica
  1978. — [Greene 2014](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- [letto] Greene: la log-verosimiglianza Tobit = logL della regressione troncata + logL di un probit
  (modello per «rilevato o no»). — [Greene 2014](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- [letto] Greene: Fair (Econometrica 1977, «A Note on Estimation of the Tobit Model») «Discovered the EM
  method». — [Greene 2014](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- [seconda mano] Unicità/concavità globale nella parametrizzazione di Olsen — riportata da Greene (che cita
  Olsen 1978) e dal riassunto di ricerca su Cameron; il testo di Olsen non è stato letto.
- [seconda mano] Schmee & Hahn (1979), «A Simple Method for Regression Analysis With Censored Data»,
  Technometrics 21(4), doi:10.2307/1268280: metodo iterativo ai minimi quadrati che parte trattando i
  censurati come osservati e poi li sostituisce con il loro valore atteso condizionato; la simulazione degli
  autori lo trova simile all'MLE. — [indice Scilit](https://scilit.com/publications/1595fdad612d3f6265ced92813408fe1)
- [seconda mano] Momenti della normale troncata da un lato (problem set Berkeley Stat 243): per X > τ*
  media μ + σρ(τ*), varianza σ²(1 + τ*ρ(τ*) − ρ(τ*)²), ρ = φ/(1 − Φ). — [Berkeley ps8](https://stat243.berkeley.edu/stat243-fall-2023/ps/ps8.pdf)
- [letto] NADA2::cencorreg converte i censurati a sinistra in censurati a destra cambiando segno a y
  (y → −y) perché `survreg` lavora a destra. — [cencorreg](https://search.r-project.org/CRAN/refmans/NADA2/html/cencorreg.html)

### Inferences — le formule per il nostro modello [dedotto, da verificare con un caso noto]
Modello: y_i = a + b·x_i + e_i, e_i ~ N(0, σ²); D = insieme dei rilevati (y_i noto), C = insieme dei
censurati (si sa solo y_i < c_i). μ_i = a + b·x_i, z_i = (y_i − μ_i)/σ, α_i = (c_i − μ_i)/σ.

**Log-verosimiglianza**
  logL(a,b,σ) = Σ_D [ −log σ − ½ log(2π) − ½ z_i² ] + Σ_C log Φ(α_i)

(se un punto ha soglia diversa dagli altri basta il suo c_i: il termine è lo stesso; è la forma che
NADA/survreg usano per i limiti multipli.)

**Newton nella parametrizzazione di Olsen (estensione di Greene a c_i ≠ 0)**
Parametri: θ = 1/σ, g0 = −a/σ, g1 = −b/σ; vettore w_i = (1, x_i).
  - censurato: u_i = θ·c_i + g0 + g1·x_i (= α_i); contributo log Φ(u_i)
  - rilevato: e_i = θ·y_i + g0 + g1·x_i (= −z_i); contributo log θ − ½ e_i² (costante esclusa)
  Con λ_i = φ(u_i)/Φ(u_i) e δ_i = −λ_i·(u_i + λ_i) (sempre fra −1 e 0):
  gradiente
    ∂/∂g  = Σ_C λ_i·w_i − Σ_D e_i·w_i
    ∂/∂θ  = Σ_C λ_i·c_i + Σ_D (1/θ − e_i·y_i)
  Hessiana (simmetrica 3×3)
    ∂²/∂g∂g' = Σ_C δ_i·w_i w_i' − Σ_D w_i w_i'
    ∂²/∂g∂θ  = Σ_C δ_i·c_i·w_i − Σ_D y_i·w_i
    ∂²/∂θ²   = Σ_C δ_i·c_i² − Σ_D (1/θ² + y_i²)
  Il termine λ_i·c_i e i termini δ_i·c_i compaiono solo perché la soglia non è zero: nelle slide di
  Greene (soglia 0) mancano. Poiché u_i ed e_i sono lineari nei parametri e log Φ è concava, la
  concavità globale di Olsen resta valida con c_i variabili.
  Iterazione: Δ = −H⁻¹·grad (sistema 3×3 risolto a mano o con Cramer), passo dimezzato finché logL sale e
  θ > 0; partenza da OLS sui rilevati (o con i censurati posti a c_i). Fine: |Δ| < 1e-10.
  Ritorno: σ = 1/θ, a = −g0/θ, b = −g1/θ. Covarianza di (g0,g1,θ) = (−H)⁻¹ all'ottimo; per (a,b,σ) metodo
  delta con lo Jacobiano di (−g0/θ, −g1/θ, 1/θ).
  Nota numerica: log Φ(u) e φ(u)/Φ(u) vanno calcolati stabilmente per u molto negativo (quando Φ(u)
  sottoflussa, λ ≈ −u + 1/(−u) per u → −∞, asintotica di Mills).

**EM (alternativa senza Hessiana)**
  E-step, per ogni censurato con i parametri correnti: r_i = φ(α_i)/Φ(α_i),
    m_i = E[y_i | y_i < c_i] = μ_i − σ·r_i
    v_i = Var[y_i | y_i < c_i] = σ²·(1 − α_i·r_i − r_i²)
  (specchio a sinistra della formula Berkeley a destra.)
  M-step: OLS di ỹ su x con ỹ_i = y_i (rilevati) o m_i (censurati) → nuovi a, b; poi
    σ² = (1/n)·[ Σ_D (y_i − μ_i)² + Σ_C ((m_i − μ_i)² + v_i) ] con i nuovi μ_i.
  Il termine v_i è ciò che distingue l'EM vero da una «sostituzione col valore atteso»: senza v_i la σ
  esce sistematicamente piccola. L'EM converge monotòno ma lentamente quando la censura è alta (la
  velocità è circa la frazione di informazione mancante); il Newton di Olsen converge in 5–10 passi.
  Entrambi stanno comodamente in ~50 righe di JavaScript; l'unica funzione speciale è Φ (es. erfc con
  l'approssimazione di Abramowitz–Stegun 7.1.26 o meglio una frazione continua nelle code).
- [dedotto] Caso degenere: se tutti i censurati stanno al di là di tutti i rilevati e la nuvola non vincola
  σ, la verosimiglianza può essere piatta; con n piccolo conviene sempre stampare l'Hessiana/varianze e
  segnalare quando la frazione censurata è alta.
- [dedotto] L'MLE di σ divide per n (non n − 2): con n ~ 10–20 è distorto in basso di un fattore ≈
  √((n−2)/n) anche senza censura; con censura la letteratura parla di bias in piccoli campioni (vedi Gaps).

### Gaps
- Testo originale di Olsen 1978, Fair 1977 e Schmee & Hahn 1979 non letto: la forma esatta del metodo
  Schmee–Hahn (se include la correzione di varianza) resta [seconda mano].
- [seconda mano] Paarsch (1984) e altre simulazioni Monte Carlo segnalano bias dell'MLE Tobit in piccoli
  campioni e con censura alta (specie con errori non normali), ma non ho letto numeri per n ≈ 20 e 50% di
  censura. — [riassunto di ricerca; es. Zuehlke 2003](https://Www.Gwern.net/doc/statistics/2003-zuehlke.pdf); [Wilson, Loughran, Brame](https://ccjs.umd.edu/sites/ccjs.umd.edu/files/pubs/Substantial%20Bias%20in%20the%20Tobit%20Estimator%20Making%20a%20Case%20for%20Alternatives.pdf)
- Non trovata una fonte letta con l'E-step scritto esattamente per censura a sinistra a soglia variabile;
  le formule sopra sono la mia derivazione dalla forma a destra.

---

## 4. Akritas–Theil–Sen e ROS: che cosa sono e che cosa danno (e non danno) per una retta

### Takeaway
ATS è la versione per dati censurati della retta di Theil–Sen (pendenza che annulla la tau di Kendall
censurata), non parametrica, robusta agli outlier, ammessa anche con x censurato; NADA2 la calcola in log
per default. Non fornisce una σ dei residui né un intervallo di previsione «chiuso»: va bene come
controllo della pendenza Tobit, non come base diretta della linea al 95%. ROS è un metodo per STATISTICHE
UNIVARIATE (imputa i non rilevati da una regressione sui quantili normali): non è un metodo di
regressione y–x e in ProUCL resta solo come imputazione esplorativa.

### Cited Findings
- [letto] NADA2::ATS: «Computes Kendall's tau and the Akritas-Theil-Sen (ATS) line for censored data»,
  test che pendenza e tau siano zero, una sola variabile x, `LOG = TRUE` per default (retta sui logaritmi
  di y), x può essere censurato (`x.cen`); riferimenti Akritas, Murphy & LaValley (1995) e Helsel (2011).
  La pagina non descrive il calcolo dell'intercetta. — [ATS](https://search.r-project.org/CRAN/refmans/NADA2/html/ATS.html)
- [seconda mano] NADA::cenken: calcola la tau di Kendall e la retta ATS, con l'intercetta da una stima di
  Turnbull; un utente segnala che non restituisce le incertezze di pendenza e intercetta. —
  [cenken](https://search.r-project.org/CRAN/refmans/NADA/html/cenken.html); [forum ASAIP](https://asaip.psu.edu/doubly-censored-data-regression)
- [seconda mano] Akritas, Murphy & LaValley (1995, JASA) estendono Theil–Sen a dati doppiamente censurati
  invertendo una versione della tau di Kendall, con varianza asintotica disponibile. —
  [PSU Pure](https://pure.psu.edu/en/publications/the-theil-sen-estimator-with-doubly-censored-data-and-application/)
- [letto] Helsel 2006: per meno di 30–50 rilevati preferire i metodi non parametrici (tau di Kendall per
  dati censurati) all'MLE. — [Helsel 2006](https://bpb-ap-se2.wpmucdn.com/blogs.unimelb.edu.au/dist/6/402/files/2022/04/FabricatingData-1.pdf)
- [letto] ProUCL: ROS = «A regression line is fit to the normal scores of the order statistics» dei
  rilevati, poi si imputano i ND; il ROS normale è rimasto «only under the Stats/Sample Sizes module … to
  impute NDs» per usi esplorativi; ROS lognormale e gamma restano per UCL/UTL. — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [seconda mano] Una tabella riassuntiva (PMC) dice sia che il ROS va meglio dell'MLE con campioni
  piccoli sia che richiede n > 50: affermazioni in conflitto, non verificate sulla fonte originale. —
  [PMC5318663 tbl2](https://pmc.ncbi.nlm.nih.gov/articles/PMC5318663/table/tbl2)

### Inferences
- [dedotto] ROS non si applica direttamente alla regressione: imputa i ND come se venissero tutti dalla
  stessa distribuzione, ignorando che la media dipende da x; usarlo prima di una OLS ripropone (in forma
  più elegante) la sostituzione. L'analogo corretto in regressione è proprio l'E-step dell'EM, dove il
  valore atteso del censurato dipende da μ(x_i).
- [dedotto] Una banda al 95% su base ATS richiederebbe di stimare la distribuzione dei residui censurati
  (es. Kaplan–Meier sui residui, censurati a c_i − retta) e prenderne il 95° percentile: possibile, ma non
  ho trovato una procedura pubblicata letta in questa sessione.

### Gaps
- Comportamento di ATS con n < 15 e censura alta (potenza, intervallo della pendenza) non trovato.
- Il metodo per l'intercetta (Turnbull sui residui) solo [seconda mano].

---

## 5. Limiti superiori di previsione / tolleranza (linea al 95%) con un fit censurato

### Takeaway
Nella pratica delle fonti lette il limite superiore si ottiene «a spina»: si stimano media e σ con un
metodo per dati censurati (KM in ProUCL, MLE in survreg) e si inseriscono nella formula normale del caso
non censurato. Per un fit censurato di regressione la previsione puntuale in log è
ŷ0 = â + b̂·x0 e l'errore standard di previsione è √(σ̂² + Var(ŷ0)), con Var(ŷ0) dalla matrice di
covarianza (inversa dell'Hessiana); il limite unilaterale al 95% è ŷ0 + z·SE (o un fattore di
tolleranza se si vuole «il 95% dei casi con confidenza 95%»). Le garanzie di copertura sono asintotiche:
verificate a n = 200, non a n = 20.

### Cited Findings
- [letto] ProUCL 5.1 §5.3.3.1: UTL con stime KM se i rilevati sono circa normali: UTL = μ̂_KM +
  K(n, α, p)·σ̂_KM, con K «based upon the non-central t-distribution» tabulati (Hahn & Meeker 1991); per n >
  30 l'approssimazione di Natrella. §5.3.3.2 per i lognormali: UTL = exp(ȳ + K·s_y) con media e sd KM
  dei logaritmi e lo stesso K. — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] ProUCL §5.3.2.4: con ROS, dopo l'imputazione si applica qualunque metodo per dati completi. —
  [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] ProUCL §10.1.2 (OLS, dati non censurati): banda di confidenza ŷ_i ± t((1−α/2), n−2)·sd(ŷ_i),
  sd(ŷ_i) = √(MSE·(1/n + (t_i − t̄)²/S_tt)); la banda di previsione è più larga perché aggiunge la
  varianza del singolo valore futuro. — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [letto] Brunner (Toronto), regressione lognormale censurata con `survreg`: se = sqrt(sigmahat^2 +
  x' Cn x) (oppure sqrt(sigmahat^2 + pred$se^2) da `predict(..., type='linear', se=TRUE)`), limiti
  yhat ± 1.96·se in log e poi exp. Simulazione: n = 200, censura casuale (tempo di censura |Cauchy|),
  10.000 repliche, copertura stimata **0,9467** per nominale 0,95 (verificata sui soli non censurati). —
  [Brunner](https://utstat.utoronto.ca/~brunner/oldclass/312f23/lectures/312f23LogNormalRegressionWithR.pdf)
- [letto] ciTools::add_pi.survreg: metodo di default «naive» che «calculates quantiles of the fitted
  survival time distribution»; «Poor maximum likelihood estimates will result in poor prediction
  intervals»; rimanda a Meeker & Escobar, «Statistical Methods for Reliability Data», cap. 8. —
  [ciTools](https://search.r-project.org/CRAN/refmans/ciTools/html/add_pi.survreg.html)
- [letto] Greene: varianza asintotica dei parametri strutturali (β, σ) dalla parametrizzazione di Olsen
  con il metodo delta. — [Greene 2014](https://pages.stern.nyu.edu/wgreene/DiscreteChoice/2014/DC2014-10-Censoring&Truncation.pdf)
- [letto] ProUCL §1.7.1: sotto 8–10 osservazioni i valori critici (t, K) sono grandi e instabili e
  dominano il limite. — [ProUCL 5.1 TG](https://19january2021snapshot.epa.gov/sites/static/files/2016-05/documents/proucl_5.1_tech-guide.pdf)
- [seconda mano] Per n piccolo il fattore di tolleranza unilaterale va dalla t non centrale (k1 =
  t_{α,N−1,δ}/√N nel caso di un campione, Dataplot/NIST); omettere la non centralità sottostima K
  (Link 1985). Per la regressione i riferimenti sono Odeh & Owen (1980) e Mee, Eberhardt & Reeve (1989),
  non letti. — [NIST Dataplot](https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/tolelimi.htm)

### Inferences
- [dedotto] Tre cose diverse spesso chiamate «linea al 95%», da non confondere:
  1. linea di **quantile stimato**: ŷ0 + 1,645·σ̂ (la «media + k·s» con k = z_0,95) — ignora l'incertezza
     di â, b̂, σ̂; con n piccolo copre meno del 95%;
  2. **limite di previsione** unilaterale per una nuova volata: ŷ0 + q·√(σ̂² + Var(ŷ0)), con q = z_0,95
     nel fit censurato (asintotico) o t_{n−2;0,95} nel caso OLS completo, dove Var(ŷ0) =
     w0'·Cov(â,b̂)·w0, w0 = (1, x0); cresce allontanandosi da x̄ (estrapolazione);
  3. **limite di tolleranza** (95% dei valori con confidenza 95%): ŷ0 + K·σ̂ con K da t non centrale che
     dipende da n e da x0; è il più alto dei tre.
- [dedotto] Per il fit censurato, la ricetta coerente con le fonti lette è: Newton di Olsen → (−H)⁻¹ →
  metodo delta → Cov(â, b̂, σ̂) → SE di previsione = √(σ̂² + w0'Cov(â,b̂)w0) (se invece si vuole un
  limite di confidenza sul quantile ŷ0 + z·σ̂, la sua varianza col metodo delta è
  w0'Cov(â,b̂)w0 + z²·Var(σ̂) + 2z·Cov(ŷ0, σ̂))
  → limite = ŷ0 + 1,645·SE in log → in PPV con exp/10^. Con n < 20 la copertura nominale non è garantita
  (σ̂ MLE distorta in basso, distribuzione non t): la calibrazione onesta è un bootstrap parametrico
  (simulare dal modello stimato con le stesse x_i e c_i, rifittare, misurare la copertura) e dichiarare
  il fattore effettivo.
- [dedotto] Un'alternativa conservativa e semplice per n piccolo: usare t_{n_eff−2;0,95} al posto di z con
  n_eff = numero di rilevati (le letture censurate portano meno informazione di un punto misurato).
  Non ho trovato una fonte che la giustifichi: va marcata come convenzione, non come risultato.
- [dedotto] Se si usa la deviazione σ̂ dei soli rilevati (cancellazione), la banda è stretta due volte:
  σ troncata (sezione 2) e pendenza attenuata.

### Gaps
- Nessuna fonte letta sui limiti di TOLLERANZA in regressione con dati censurati (solo univariati KM in
  ProUCL e previsione in survreg).
- Coperture di prediction interval da survreg/Tobit verificate solo a n = 200 (Brunner); nulla di letto a
  n = 10–30.
- Meeker & Escobar cap. 8 (intervalli di previsione per modelli AFT, anche con calibrazione/bootstrap)
  non letto.
