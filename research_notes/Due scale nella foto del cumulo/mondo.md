# Due scale nella foto del cumulo: cosa succede fuori dalla fascia fra le due scale

Ricerca sul mondo (fonti esterne). Nessun codice del repository è stato aperto.
Legenda: [letto] = testo primario letto (PDF aperto e letto pagina per pagina);
[seconda mano] = solo da risultato di ricerca o copia di terzi; [dedotto] = mia inferenza.

## Sintesi

- Nessuna fonte che ho potuto leggere dice che cosa fanno WipFrag, Split-Desktop, PowerSieve, FragScan o FRAGTrack con i frammenti fuori dalla fascia fra due scale (estrapolare, bloccare sulla scala più vicina, o segnalare). Non l'ho trovato. Questa è la prima cosa da dire.
- Unico indizio sul comportamento di Split-Desktop: un articolo accademico (autori e titolo non identificati) che dice che la scala «può essere impostata uniforme o ai bordi superiore e inferiore dell'immagine, assumendo che la scala cambi linearmente dall'alto al basso». [seconda mano, da snippet]. Non dice nulla su cosa accade oltre i riferimenti.
- Il manuale Split-Desktop (copia su Scribd, v3.1) dice: da 1 a 3 scale per immagine, «almeno due» per tenere conto della pendenza del cumulo, fino a tre per definire il piano medio. [seconda mano, il sito non si è aperto].
- Maerz (1996) è il primo testo letto che parla di due riferimenti: per raddrizzare una foto obliqua per rotazione servono «due barre di scala perpendicolari, posizionate in modo appropriato». Non è un'interpolazione lineare, e non dà nessuna soglia di distanza. [letto]
- Sulla posizione: Bamford et al. (2017) scrivono che la posizione dell'oggetto di scala nell'immagine ha effetto sull'accuratezza, perché il cumulo è assunto piano. Nessun numero. [letto]
- Sulle cifre di errore prospettico: nei testi letti non ho trovato una cifra di errore di scala o di prospettiva in funzione dell'inclinazione o della posizione della scala. Le cifre che ci sono riguardano altri errori (delineazione, frammenti sovrapposti, fini). [letto]
- Quindi: la domanda sulla fascia fra le scale non ha una risposta documentata. Ciò che segue è la lista di ciò che ho letto, e di ciò che resta da chiedere direttamente ai fornitori.

## 1. Estrapolazione, bloccaggio o segnalazione fuori dalle due scale

### Che cosa ho trovato

**a) Split-Desktop, manuale (copia su Scribd, v3.1, 2011)** [seconda mano]
- Fonte: https://www.scribd.com/doc/285742292/Split-Desktop-Manual
- Dal risultato di ricerca: serve almeno un oggetto di dimensione nota in ogni immagine; «la maggior parte delle immagini dovrebbe avere almeno due oggetti di scala per tenere conto della pendenza del cumulo»; si possono inserire da una a tre scale in qualunque punto dell'immagine dove c'è un oggetto di lunghezza nota.
- Non ho potuto aprire la pagina (il sito ha risposto «a required part of this site couldn't load»). Il testo è quindi ricavato da snippet e va riletto sul manuale vero.
- Non dice nulla su cosa accada fuori dalle scale.

**b) Articolo accademico che descrive Split-Desktop** [seconda mano, fonte non identificata]
- Dal risultato di ricerca: l'oggetto di scala (una sfera) viene tracciato graficamente per fissare la scala assumendo che giaccia sulla superficie del cumulo e che la superficie sia piana. La scala «può essere impostata uniforme o ai bordi superiore e inferiore dell'immagine senza input grafico, assumendo che la scala cambi linearmente dall'alto al basso».
- Questo è il solo passaggio che descrive l'interpolazione lineare. Non dice se la scala viene estesa oltre i bordi di riferimento. Non ho identificato l'articolo: va cercato per autore (non l'ho trovato in questa sessione).

**c) Split-Net, manuale (Scribd)** [seconda mano]
- Fonte: https://www.scribd.com/document/448919231/Split-Net-Manual-pdf (la pagina non si è aperta; ricavato da snippet).
- Dal risultato: il «Two-Known Object Method» usa due oggetti di dimensione nota, preferibilmente sfere. Con un solo oggetto, se distanza e angolo non sono misurati, la correzione della pendenza è delicata.

**d) Bamford, Esmaeili, Schoellig (2016), arXiv:1607.04243** [letto]
- Fonte: https://arxiv.org/pdf/1607.04243 (letto da PDF, pagine 1-4).
- Dice che Split-Desktop è stato usato, che «per determinare la dimensione dei frammenti, gli oggetti di scala erano necessari all'interno dell'immagine come riferimento», che la dimensione dell'oggetto di scala era impostata a 60 mm, e che il parametro «fines factor» era zero.
- Nella stessa pagina, in un elenco di limiti attribuito a una fonte numerata [9] (non identificata), è scritto che un oggetto di scala «deve essere visibile nell'immagine» e che «ripetere la stessa prospettiva più volte distorce i risultati».
- Non dice nulla sull'estrapolazione.

**e) Maerz (1996), «Image sampling techniques...», FRAGBLAST 5** [letto]
- Fonte: https://web.mst.edu/norbert/pdf/FRAGBL2.pdf (pagine 1-5 lette).
- Testo: «La superficie dovrebbe essere perpendicolare alla direzione in cui punta la camera, perché così si elimina l'errore prospettico... può essere ridotto con lenti a lunga focale. In alternativa l'immagine può essere ruotata (inclinata) per compensare gli angoli obliqui. Questo richiede due barre di scala perpendicolari, posizionate in modo appropriato nell'immagine.»
- Testo sulla rotazione: WipFrag offre una rotazione geometrica per le immagini oblique con obiettivi a corta focale; «in realtà un lato dell'immagine, prima della rotazione, sarà a una scala diversa dall'altro lato, e la risoluzione di quel lato può essere troppo bassa».
- Questo è il passaggio più vicino alla domanda: dice che con due scale a inclinazione diversa la scala non è uniforme sull'immagine. Non dice come va trattato ciò che sta fuori dalle barre.

**f) Maerz e Zhou (1998), «Optical digital fragmentation measuring systems – inherent sources of error», FRAGBLAST 2(4)** [letto]
- Fonte: https://web.mst.edu/norbert/pdf/wiperr.pdf (pagine 1-7 lette).
- Sezione «Perspective»: «un'immagine libera da distorsione prospettica va presa con l'asse della camera perpendicolare a una superficie di frammenti più o meno piana... Gli errori prospettici si verificano quando la superficie è ripresa con un angolo obliquo, o quando la superficie dei frammenti si discosta molto dal piano.» Il consiglio è l'ortogonalità, e le lenti telefoto «riducono drasticamente» l'errore (rimando a Maerz 1996b). Nessuna cifra.
- Nella stessa sezione: «WipFrag offre un'opzione di rotazione geometrica...» (vedi sopra).
- Nessuna regola su estrapolazione o soglia.

**g) Sanchidrián, Segarra, López (2006), «A practical procedure for the measurement of fragmentation by blasting by image analysis», RMRE 39(4)** [letto, pagine 1-3]
- Fonte: pdf dal repository https://repository.geologyscience.ru/bitstreams/ee70fc51-83fb-4e50-b7f7-e5fe72942a2c/download
- Il testo letto riguarda una telecamera su un frantoio primario (El Alto), non il cumulo. Non parla di scale. Lo cito come riferimento di metodo (calibrazione dei parametri del software su dati di vaglio), non come fonte sulla scala.

**h) Bamford et al. (2021), IJRMMS 145:104839** [letto, pagina 1-2]
- Fonte: https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-ijrmms21.pdf
- Elenca quattro fonti di errore per l'analisi d'immagine (campionamento della superficie, qualità dell'immagine, delineazione dei frammenti, stima dei fini), attribuite a Sanchidrián et al. e a Sanchidrián & Singh. Non tocca la scala.

### Risposta alla domanda 1

- Estrapolare? Non documentato. Il solo indizio è la frase «scala lineare dall'alto al basso» di (b), che però non dice cosa accade oltre i bordi. [seconda mano]
- Bloccare alla scala più vicina? Non documentato. [non trovato]
- Segnalare o rifiutare i frammenti fuori fascia? Non documentato in nessun testo letto. [non trovato]
- Limite documentato sul numero di scale: «almeno due» per la pendenza, fino a tre per il piano medio (Split-Desktop, manuale su Scribd). [seconda mano]
- Limite documentato sulla posizione: «in qualunque punto dell'immagine dove c'è un oggetto di lunghezza nota» (stesso manuale). [seconda mano]. Il «sopra e sotto» come posizione raccomandata compare solo nella frase (b), come opzione del software. [seconda mano]
- Limite sulla distanza di ripresa: Bamford et al. (2016) scrivono, citando una fonte numerata [5], che con una camera fissa alla base del cumulo le foto vanno scattate a meno di 20 m dal cumulo. [letto, arXiv:1607.04243, sezione I]. Non è un limite del software: è un limite pratico di sicurezza e risoluzione.

## 2. Separazione verticale minima fra le due scale

- Nessuna fonte letta dà una distanza minima fra le due scale, né una regola del tipo «coprire almeno X% dell'altezza».
- Nessuna fonte letta dice che cosa succede all'errore quando le due scale sono vicine. [non trovato]
- Il fatto che la scala sia interpolata linearmente dà un limite ragionevole, ma è una mia inferenza: [dedotto] se la scala è stimata come pendenza fra due misure, una base corta (scale vicine fra loro) amplifica l'errore di misura di ciascuna scala sulla pendenza, e quindi su tutti i frammenti estrapolati. Il peso dell'errore cresce con la distanza dalla fascia fra le scale.
- Bamford et al. (2017) dicono che l'oggetto di scala deve stare sul piano del cumulo e che la sua posizione conta per l'accuratezza. [letto, arXiv:1703.01945, Introduzione]. Non danno una cifra.
- Il manuale Split-Desktop chiede almeno due scale per la pendenza; dice quindi implicitamente che una sola non basta. [seconda mano]

## 3. Cifre di errore per scala o prospettiva

Cifre trovate, con il loro significato (nessuna è un errore di scala in funzione di inclinazione o posizione):

- Maerz & Zhou (1998), Tabella 1 (simulazione su blocchi ellittici idealizzati): errore medio di imaging +26% sul diametro medio, da -67% a +67% per singolo blocco per il vaglio. [letto]. È un errore di forma, non di prospettiva.
- Maerz & Zhou (1998), §2.3 (delineazione su pietrisco di 3/8" con WipFrag): errore sul D50 fino a +33% e sulla pendenza fino a -34% con reti di bordo automatiche; con giudizio, 17% e 9%. [letto]. Non è prospettiva.
- Maerz & Zhou (1998), §2.4 (frammenti sovrapposti): sottostima di circa 28% (e circa +6% dopo la correzione). [letto]
- Maerz & Zhou (1998), §2.5 (finestra di campionamento): errore fino a circa 50% sul D50 per una distribuzione tipica di brillamento con N = 1,0. [letto]
- Maerz & Zhou (1998), §2.5 (variabilità CCD): ±0,38% (95%) su pieno, ±0,54% sul D50. [letto]
- Sanchidrián et al. (citati in Bamford 2016): errore inferiore al 30% nella regione grossa; inferiore all'85-100% nella regione dei fini. [letto nel testo di Bamford 2016, citazione di seconda mano]
- Bamford et al. (2017): la misura con nuvola di punti è «entro il 10% della verità» rispetto al metodo manuale con oggetti di scala. [letto, arXiv:1703.01945, abstract]. Non è un errore di scala in funzione di posizione.
- Bamford et al. (2021, IJRMMS): errore percentuale medio assoluto di 59% e 33% per una dimensione caratteristica, calcolato dagli autori sui dati di Schenk et al. (metodo a scala singola e a scala multipla, rispettivamente). [letto, pagina 2; il pedice della dimensione nel render non è leggibile con certezza, va riletto]. Non riguarda la prospettiva.
- Maerz (1996), FRAGBLAST 5: errore dovuto alla ripresa obliqua rimosso con trasformazione geometrica, provato su carta a quadretti (nessuna cifra riportata nel testo letto). [letto]

Quindi: non ho trovato nessuna cifra di errore prospettico o di scala in funzione dell'angolo di ripresa o della posizione della scala. Le uniche cifre sul tema sono qualitative.

- Orthophoto: un articolo del 2024 (Springer, Rock Mech Rock Eng, doi 10.1007/s00603-024-03765-1) dice che le ortofoto riducono gli errori di scala e di distorsione prospettica rispetto alle foto 2D. [seconda mano, da snippet]. Il sito non si è aperto (reindirizzamento a login).

## Cosa non ho trovato

- Il manuale ufficiale di Split-Desktop o di Split-Net (Split Engineering). Solo copie su Scribd; la pagina non si apre. Il sito split-engineering.com non è emerso nelle ricerche.
- Il manuale di WipFrag (WipWare) e la sua gestione della scala.
- Documentazione di PowerSieve, FragScan, Orica FRAGTrack: la ricerca non ha restituito nulla di pertinente. Per FRAGTrack c'è solo una menzione (coordinate con ±1 m) che non riguarda la scala.
- Il testo completo di Sanchidrián et al. (2009, Rock Mech Rock Eng 42, 95-116, doi 10.1007/s00603-007-0161-8): il link Springer porta a login. Dal risultato: l'errore massimo a una data dimensione dipende soprattutto dal suo rapporto con il cut-off dei fini. [seconda mano]
- Ouchterlony (2003), revisione dell'analisi d'immagine: citato ma non letto.
- Schenk et al. (2019, ISPRS) sulla scala nelle immagini UAS: non letto il testo sulla scala.
- Maerz 1996b (telefoto, citato ma non letto).
- L'articolo accademico che descrive la scala lineare «dall'alto al basso» in Split-Desktop: non identificato.
- Un articolo o manuale che dica un valore minimo di copertura verticale della fascia fra le scale (es. «almeno X% dell'altezza»): non trovato.
- Un articolo che quantifichi l'errore in x50 in funzione dell'inclinazione della camera o della posizione della scala: non trovato. Ho cercato «tilt error x50» senza esito utile.

## Prossimi passi consigliati (per chi ha il codice in mano)

- Chiedere a Split Engineering e a WipWare, per iscritto, il comportamento fuori dalla fascia fra le scale (estrapolazione, blocco, o rifiuto), e se esiste una soglia minima.
- Cercare per autore l'articolo accademico che descrive Split-Desktop con la scala lineare (il passaggio «top and bottom edge»).
- Leggere il testo di Ouchterlony (2003) e Sanchidrián et al. (2009) con accesso istituzionale.
- Se si vuole una risposta propria: misurare l'effetto su foto di prova con due scale a distanze diverse, come fanno i banchi di prova della casa. Questo è lavoro del delta, non della ricerca.
