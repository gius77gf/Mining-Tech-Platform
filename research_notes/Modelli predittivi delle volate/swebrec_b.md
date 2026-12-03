# Parametro b della funzione Swebrec e modello KCO — fonti primarie

Nota di metodo. Strumenti usati: WebSearch e WebFetch, niente curl. Esito della lettura delle fonti primarie: **nessuna** delle fonti primarie di Ouchterlony è stata aperta. Questi i tentativi, tutti falliti:
- Ouchterlony 2005, Mining Technology 114: copia Scribd, risposta «page failed to load»;
- Ouchterlony & Sanchidrián 2019, JRMGE (doi 10.1016/j.jrmge.2019.03.001): ScienceDirect, pagina e pdfft, **403**;
- Sanchidrián & Ouchterlony 2017 (RMRE, s00603-016-1094-x e -1131-9): Springer rimanda al login idp; la copia CORE dà **403**;
- Ouchterlony, Sanchidrián & Moser 2017: oa.upm.es e CORE, **403**;
- Ouchterlony, Sanchidrián & Genç 2021, MDPI Minerals 11:1262: **timeout**, provato due volte.

L'unico testo che riporta le equazioni KCO e che ho **letto per intero** è una fonte secondaria, un articolo accademico serbo del 2021. Il PDF è stato scaricato ed estratto con pdftotext. Le marcature usate qui sotto: [letto] = ho aperto il testo; [seconda mano] = estratto dei risultati di ricerca; [dedotto] = mio ragionamento o calcolo; [memoria, non verificato] = ricordo, non confermato da nessuna fonte aperta in questa ricerca.

## 1. Fonte primaria per b (Ouchterlony 2005 / SveBeFo 2003 / FRAGBLAST 8)

### Takeaway
Non sono riuscito ad aprire né Ouchterlony 2005 né il rapporto SveBeFo 2003, per i blocchi dei siti (403, login, errore Scribd). La forma della funzione Swebrec e il ruolo di b sono confermati da una fonte secondaria [letto], che a sua volta cita Ouchterlony 2005.

### Cited Findings
- [letto] Fonseca de Castro D. (2021), «Comparative analysis of fragmentation models for underground blasting», *Underground Mining Engineering* 39: 29–42 (Univ. Belgrado). La funzione Swebrec è riportata come eq. (4):
  P(x) = 1 / {1 + [ln(xmax/x) / ln(xmax/x50)]^b}.
  Le legende, citate testualmente:
  - «P(x) - the percentage of passing material in the x-size sieve (%)»
  - «X – mesh size corresponds to sieve (mm)»
  - «X50 - opening of the sieve where 50% of the fragmented material is passing (mm)»
  - «b – ripple parameter»
  - «Xmax - maximum value of the block that will be generated»
  Sul terzo parametro, testuale: «The third parameter b is a calculated parameter that defines the ripple of the curve (Ouchterlony, 2005).» Il riferimento in bibliografia è «OUCHTERLONY, F. (2005) The Swebrec© function: Linking fragmentation by…» — [PDF](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143)
- [seconda mano] Da un estratto di ricerca: b viene chiamato «undulation exponent or sometimes the natural breakage characteristics (NBC) exponent». Lo stesso estratto riporta un esempio di adattamento con x50 = 459 mm, xmax = 1497 mm, b = 2,238. Fonte: risultati di ricerca sulla rassegna [Ouchterlony & Sanchidrián 2019, JRMGE](https://www.researchgate.net/publication/333523578_A_review_of_development_of_better_prediction_equations_for_blast_fragmentation) e sul lavoro [Percentile fragment size predictions…](https://core.ac.uk/download/pdf/159465954.pdf). Non ho potuto aprire nessuno dei due.
- [seconda mano] Un estratto di ricerca sul testo di Ouchterlony 2005 dice che l'eq. (3) «appears to contain the form b = 2 ln 2 / ln(xmax/x50)». L'estrazione era confusa, e questa forma (una divisione) non torna con la relazione KCO del punto 3, che è un prodotto. **Non va usata.** Fonte: risultato di ricerca su [Springer s00603-016-1094-x](https://link.springer.com/article/10.1007/s00603-016-1094-x).
- [letto] Arxiv 2511.17174. Nel quadro del «fragmentation-energy fan», b si ricava dai coefficienti dei percentili: «b = ln 4 / ln((α20 − α50)/(α50 − α80))». Con α20 = 1,3452, α50 = 0,8817, α80 = 0,6643 dà «b=1.83». Il valore è attribuito a Ouchterlony, Sanchidrián & Genç (2021), *Minerals* 11:1262. È un'altra via per ottenere b: fissa b dai rapporti fra percentili, senza passare da n — [arXiv](https://arxiv.org/html/2511.17174)
- [seconda mano] Più fonti dicono che, perché valga il fragmentation-energy fan, b deve essere costante. Un lavoro su RMRE del 2016 aggiunge che la calibrazione del KCO sulle «blast design curves» ha portato a trattare b come costante in certe situazioni di sparo — risultati di ricerca su [Springer s00603-016-1094-x](https://link.springer.com/article/10.1007/s00603-016-1094-x)

### Inferences
- [dedotto] Le fonti aperte non mostrano un valore di b «universale». Nella versione «fan» b è una costante del materiale e dello sparo, che si adatta ai dati; nel KCO invece si calcola da n (vedi il punto 3).

### Gaps
- Non ho letto il testo primario di Ouchterlony 2005 (Mining Technology 114: A29–A44), né del rapporto SveBeFo 2003, né dell'articolo FRAGBLAST 8. Mancano quindi numeri di equazione e pagine primarie.

## 2. Relazione approssimata b ≈ 0,5·x50^0,25·ln(xmax/x50)

### Takeaway
**Non confermata da nessuna fonte aperta.** Una ricerca mirata («0.5x50», «0.25», ln(xmax/x50)) non ha dato alcun risultato con questa formula. Le unità di x50 (cm o mm) restano **ignote**.

### Cited Findings
- [seconda mano] Il riepilogo della ricerca dice testualmente che non c'è nulla «on the "0.5x50" or "0.25" terms… so I can't confirm a b-approximation formula that uses them». Il riscontro più vicino è un articolo turco: la relazione fra b, la dimensione caratteristica Xc e l'indice n di Rosin-Rammler sarebbe «power form», ma la formula esplicita non c'è — [IJMGE, Univ. Tehran](https://ijmge.ut.ac.ir/article_86271_9aabd09b3bc0fbc337d5ad97d101b46c.pdf) (503 al tentativo di apertura).

### Inferences
- [memoria, non verificato] Ricordo che Ouchterlony 2005 riporta una relazione empirica del tipo b ≈ 0,5·x50^0,25·ln(xmax/x50), ricavata da dati di sparo in scala ridotta e in vera grandezza del programma SveBeFo. Non sono sicuro dell'unità di x50, del numero d'equazione né della pagina. **Non va usata come fonte** finché qualcuno non apre il PDF.
- [dedotto] Il risultato cambia di molto con l'unità: x50^0,25 vale circa 1,78 volte di più in mm che in cm (10^0,25 ≈ 1,78). Usarla con l'unità sbagliata sposta b di quasi un fattore 2.

### Gaps
- La fonte, la pagina e l'unità di x50 di questa relazione. Per chiudere servono il PDF di Ouchterlony 2005 o la rassegna JRMGE 2019, che è ad accesso aperto ma ha dato 403 dal contenitore.

## 3. KCO: b ricavato dall'indice di uniformità n di Kuz-Ram

### Takeaway
La relazione b = [2·ln2·ln(xmax/x50)]·n è **riportata testualmente** da una fonte secondaria letta. Inoltre l'ho **verificata con un calcolo**: è esattamente la condizione per cui Swebrec e Rosin-Rammler hanno la stessa pendenza nel punto x50.

### Cited Findings
- [letto] Fonseca de Castro (2021), eq. (6), citata testualmente: «Parameter b, called the ripple exponent or sometimes the exponent of natural breaking characteristic (Ouchterlony, 2009).» e
  **b = [2ln2 · ln(Xmax/X50)] · n   (6)**
  Subito dopo, testuale: «it is necessary to obtain the n (uniformity index) by the following equation». Segue l'eq. (7), l'indice n di Cunningham:
  n = (2,2 − 0,014B/∅h)·(1 − SD/B)·√[(1 + S/B)/2]·[|Lb − Lc|/Ltot + 0,1]^0,1·(Ltot/H)
  — [PDF](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143)
- [letto] Stessa fonte, sulla struttura del modello: «Ouchterlony suggested a new approach… calling its model KCO. In this model, the average fragment size and uniformity index are calculated by the equation proposed by Cunningham (1987). The function that was previously presented by Rosin-Ramler… is now replaced by Swebrec.» Per x50 si usa l'eq. (5) di Kuz-Ram/Cunningham: X50 = g(n)·A·Q^(1/6)·(115/SANFO)^… / q^0,8. Nell'estratto il layout è confuso; la forma letta è g(n)·A·Q^(1/6)·(115/SANFO) fra parentesi quadre, divisa per q^0,8 — [PDF](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143)
- [seconda mano] Ouchterlony (2005) propose di sostituire la funzione RR del Kuz-Ram con la Swebrec, e il modello risultante si chiama KCO (Kuznetsov–Cunningham–Ouchterlony) — risultati di ricerca su [Springer s00603-016-1094-x](https://link.springer.com/article/10.1007/s00603-016-1094-x)

### Inferences
- [dedotto, calcolo verificabile] Derivazione della (6), con le pendenze rispetto a ln x nel punto x = x50.
  - Swebrec: P = 1/(1+f^b), con f = ln(xmax/x)/ln(xmax/x50). In x50 si ha f = 1, df/d(ln x) = −1/ln(xmax/x50) e dP/df = −b/4. Quindi dP/d(ln x) = **b / [4·ln(xmax/x50)]**.
  - Rosin-Rammler nella forma di Kuz-Ram: P = 1 − exp[−ln2·(x/x50)^n]. In x50, dP/d(ln x) = n·ln2·e^(−ln2) = **n·ln2/2**.
  - Uguagliando le due pendenze: b = 2·ln2·ln(xmax/x50)·n. Questo coincide esattamente con l'eq. (6). La relazione quindi non è empirica: è il raccordo delle pendenze in x50.
- [dedotto] La fonte secondaria attribuisce il nome di b a «Ouchterlony, 2009», mentre il modello KCO è del 2005. Il numero d'equazione **nella fonte primaria** resta ignoto.

### Gaps
- La conferma testuale nella fonte primaria (Ouchterlony 2005 o JRMGE 2019), con numero d'equazione e pagina.

## 4. Come si sceglie xmax nel KCO

### Takeaway
Secondo la fonte secondaria letta, xmax è il blocco più grande che si può generare, ed è «di solito» il minimo fra spaziatura e burden, oppure la loro media. Che la forma primaria di Ouchterlony faccia riferimento alla dimensione del blocco in situ non è verificato.

### Cited Findings
- [letto] Fonseca de Castro (2021), legenda dell'eq. (4), testuale: «Xmax - maximum value of the block that will be generated. It is usually mín. (S, B ou (S+B)/2) the (mm).» La «ou» portoghese nel testo inglese significa «oppure»; S è la spaziatura e B il burden — [PDF](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143)
- [letto] Sempre lì, testuale: Swebrec «uses the value of 50% of past X50 as the center parameter but adds a maximum limit value for the Xmax» — [PDF](https://ume.rgf.bg.ac.rs/index.php/ume/article/download/164/143)
- [letto] In un altro contesto, la frantumazione a caduta di peso (drop weight), xmax coincide con la dimensione originale della particella prima della frantumazione. Testuale: «D is the original particle size before crushing, equivalent to» xmax — [arXiv 2511.17174](https://arxiv.org/html/2511.17174)

### Inferences
- [memoria, non verificato] Ricordo che in Ouchterlony 2005 il KCO pone xmax = min(dimensione del blocco in situ, spaziatura S o burden B), cioè «xmax ≤ min(in situ block size, S, B)». La formula letta in Fonseca de Castro sarebbe una semplificazione che lascia fuori il blocco in situ. Da confermare sul primario.
- [dedotto] Il comportamento di xmax nella (6): b dipende dal logaritmo di xmax/x50, quindi raddoppiare xmax con x50 fisso fa salire b di 2·ln2·ln2·n ≈ 0,96·n.

### Gaps
- La formulazione primaria della scelta di xmax, in particolare se compare la dimensione del blocco in situ e se sia «min(S,B)» oppure «min(S,B, blocco in situ)».
- Un tentativo successivo dovrebbe partire da: PDF della rassegna JRMGE 2019 (ad accesso aperto, ma 403 da qui), MDPI Minerals 11:1262 (timeout), oppure una tesi su diva-portal.org che riporti Ouchterlony 2005.
