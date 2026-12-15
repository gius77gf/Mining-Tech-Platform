# Durata dei toast (notifiche temporanee): che cosa dice il mondo

Solo metà «mondo»: nessun codice dell'app è stato letto o modificato.

Legenda marcature:
- [letto] = pagina aperta e passaggio letto (testo citato tra virgolette)
- [seconda mano] = dato da snippet di ricerca o da pagina secondaria, non aperta
- [dedotto] = mia inferenza o calcolo
- [non letto] = pagina non leggibile dal fetch (solo titolo o 403/redirect); niente di quanto segue su quella pagina è affermato

Nota di metodo: più pagine dei design system risultano [non letto] perché il fetch ha restituito solo il titolo. Non le ho usate come fonte.

---

## 1. Design system

### Material Design (Google)
- [letto] Android, `SnackbarDuration`: "Indefinite: Show the Snackbar indefinitely until explicitly dismissed or action is clicked"; "Long: Show the Snackbar for a long period of time"; "Short: Show the Snackbar for a short period of time". Nessun valore in secondi.
  https://developer.android.com/reference/kotlin/androidx/compose/material3/SnackbarDuration
- [seconda mano] Compose: con `Indefinite` si raccomanda un controllo di chiusura esplicito oltre all'azione. Fonte: snippet di ricerca, non aperta.
- [letto] Flutter, breaking change: "A SnackBar with an action button won't auto-dismiss; it remains on screen until dismissed by the user." Il cambiamento è dichiarato allineato alla specifica Material 3. Nessun numero di durata.
  https://docs.flutter.dev/release/breaking-changes/snackbar-with-action-behavior-update
- [non letto] m3.material.io/components/snackbar/guidelines e /overview: il fetch ha restituito solo il titolo. La specifica M3 (durate, regole su messaggi lunghi) NON è stata letta.
  https://m3.material.io/components/snackbar/guidelines
- [non letto] m2.material.io/components/snackbars: solo titolo.

### Microsoft Fluent 2
- [letto] "Toasts with no action to take time out after seven seconds." Con il mouse il timer si ferma all'hover; i toast senza azione non ricevono il focus da tastiera.
- [letto] Persistenza: "Timed" (scompare da solo), "Conditional" (resta finché una condizione non è soddisfatta), "Express" (chiusura solo se il contenuto è ritrovabile altrove).
- [letto] "Toasts are not the right surface for critical messages." Per messaggi critici: "try a modal Dialog, Field error, or Message bar instead." Non usare toast per "necessary actions".
- [letto] Lunghezza: corpo "no more than 60 characters"; testo del pulsante "one or two words and no more than 36 characters".
  https://fluent2.microsoft.design/components/web/react/core/toast/usage

### Carbon (IBM)
- [letto] "Toasts without actions can disappear automatically or be dismissed by the user." "Toasts with actions persist until the user dismisses them."
- [letto] Accessibilità: "Don't use notifications that dismiss on a timer for critical or emergency messages."
- [letto] Lunghezza: "at-a-glance messages ... should not exceed three lines."
- [letto] Nessun valore in secondi nella pagina.
  https://carbondesignsystem.com/patterns/notification-pattern/

### GOV.UK Design System
- [letto] Uso: "Use a notification banner to tell the user about something they need to know about."
- [letto] Sulla chiusura: la pagina non dice se il banner deve chiudersi da solo. Lo elenca come domanda aperta: "whether it's sometimes helpful to allow users to dismiss notifications, and how to do this."
- [letto] "There's evidence that people often miss them." Consiglio: "Use notification banners sparingly."
  https://design-system.service.gov.uk/components/notification-banner/
- [dedotto] La pagina GOV.UK non fornisce una durata. Non ho trovato nel fetch alcuna regola sul timeout automatico.

### Atlassian (flag, equivalente del toast)
- [letto] "Never use auto dismiss flags for any critical warning or error messages."
- [letto] Flag persistenti (bold): "They can't be dismissed until the issue is resolved or the message has expired (in the case of a success message)." Flag default: "general, event-driven messages that are dismissible".
- [letto] Nessun numero di secondi. Lunghezza: "Text longer than 5 lines will scroll. Try to make text as short as possible."
  https://atlassian.design/components/flag/usage

### Salesforce Lightning
- [seconda mano] Guideline: tutti i toast dovrebbero restare finché l'utente non li chiude, tranne il toast di successo senza link che può chiudersi in 3-5 secondi.
  https://lightningdesignsystem.com/guidelines/messaging/components/toasts (pagina aperta: solo titolo; dato dallo snippet)
- [seconda mano] Componente `lightning-toast`: 4,8 secondi senza link, 9,6 secondi con link (durata per toast chiudibili).
  https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-toast (fetch: HTTP 403, non letto)
- [dedotto] Il dato interessante è la doppia durata a seconda che ci sia un link: la durata cresce con il tipo di contenuto (un link da usare), non con il conteggio dei caratteri. Le due cifre dicono anche che i valori fissi di Salesforce non coincidono con la guideline.

### Shopify (Polaris / POS)
- [letto] Shopify POS toast API: "automatically dismisses after the specified duration"; "Keep content brief since toasts disappear automatically." Nessun valore di default in secondi nella pagina letta.
  https://shopify.dev/docs/api/pos-ui-extensions/latest/apis/toast-api
- [non letto] Polaris (polaris.shopify.com/components/feedback-indicators/toast) redirige a shopify.dev/docs/api/polaris; la pagina non è stata letta.
- [seconda mano] Uno snippet attribuisce a Shopify "5-7 secondi per messaggi multi-frase": NON confermato dal fetch della pagina POS. Non usarlo senza rileggere la fonte.

### Apple HIG
- [non letto] Le pagine developer.apple.com (alerts, notifications) hanno restituito solo il titolo. Non ho una citazione verificata.
- [seconda mano] Forum e discussioni Apple riportano banner visibili circa 5-7 secondi, e la persistenza come impostazione. Sono segnalazioni di utenti su versioni vecchie di iOS, non specifiche.
- [seconda mano] Lo snippet riporta che Apple riserva l'alert modale agli errori. Non confermato.

### Microsoft Windows (Win32, accessibilità)
- [letto] "Because users with visual impairments or cognitive conditions might need more time to read notification pop-ups, applications should not hard code the duration." La durata va letta dal parametro di sistema `SPI_GETMESSAGEDURATION`, impostabile dagli assistive technology.
  https://learn.microsoft.com/en-us/windows/win32/winauto/message-duration
- [dedotto] Nessun numero. È la fonte più chiara che la durata sia una preferenza dell'utente, non una costante.

---

## 2. Accessibilità (WCAG e WAI)

### WCAG 2.2.1 Timing Adjustable (Livello A)
- [letto] Tre modi per soddisfare il criterio: disattivare il limite, regolarlo su un intervallo ampio, o estenderlo.
- [letto] Regolazione: "that is at least ten times the length of the default setting".
- [letto] Eccezioni: limite "essential" ("extending it would invalidate the activity") e limiti "longer than 20 hours".
- [letto] Esempio con toast: la notifica di una email in forma di toast "disappears after 5 seconds". Il documento dice che la scomparsa "does not set a time limit on the ability to determine if new mail has arrived". La condizione: "If the user has no other means of discovering the same information (or performing the same function), then each message would need to meet this success criterion."
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
- [seconda mano] Nella versione search, l'opzione «extend» richiede un avviso con almeno 20 secondi per rispondere. Non verificato sulla pagina.
- [dedotto] Il criterio non dice che un toast è vietato. Dice che se il toast è l'unico posto dove l'informazione compare, il suo tempo è un limite da regolare.

### WCAG 2.2.4 Interruptions (AAA)
- [letto] "Interruptions can be postponed or suppressed by the user, except interruptions involving an emergency."
- [letto] La pagina non contiene una frase esplicita su aggiornamenti o notifiche non richiesti dall'utente. Cita il postporre come tecnica (G75).
  https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html

### WCAG 4.1.3 Status Messages (AA)
- [letto] Definizione: i messaggi di stato "can be presented to the user by assistive technologies without receiving focus." Lo scopo: "to make users aware of important changes in content that are not given focus."
- [letto] La pagina non dice per quanto tempo un messaggio di stato resta visibile. Dice che il messaggio può essere ritardato o soppresso dall'assistive technology.
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- [dedotto] Il criterio riguarda l'annuncio allo screen reader, non la durata visiva. Un toast che sparisce dopo 4,2 secondi può essere annunciato o no a seconda dell'implementazione; il WCAG non fissa la durata.

### Opinioni di esperti (non normative)
- [letto] Adrian Roselli: "If you follow the pattern where they go away after a few seconds, then you are in violation." Propone: durata regolabile in anticipo, estensione caso per caso, messaggi che non scompaiono finché l'utente non chiude; "Almost no matter how long you display them, some users will miss them."
  https://adrianroselli.com/2020/01/defining-toast-messages.html
- [dedotto] Roselli è un'opinione. Il suo "violation" è una lettura, non il testo del criterio.

---

## 3. Formule di lettura e velocità

### Lettura silenziosa per adulti (inglese)
- [seconda mano] Brysbaert (2019), meta-analisi sulla velocità di lettura: 238 parole/minuto per saggistica, 260 per narrativa; intervallo "most adults" 175-300 per saggistica, 200-320 per narrativa. Lo snippet riporta 190 studi e 18.573 partecipanti.
  Pagina BPS aperta (sotto): riporta 238 wpm come media unica, 190 studi, 17.887 partecipanti, e la definisce preprint su PsyArXiv.
- [letto] BPS Research Digest: "238 words per minute (wpm), across all studies"; "190 suitable studies, conducted between 1901 and 2019"; "17,887"; autore Marc Brysbaert, Ghent University. Preprint PsyArXiv. Il conteggio dei partecipanti differisce tra le fonti (17.887 contro 18.573).
  https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower
- [non letto] Articolo in Journal of Memory and Language 2019, DOI 10.1016/j.jml.2019.104047: il redirect non è stato seguito.
  https://doi.org/10.1016/j.jml.2019.104047
- [dedotto] Il dato è per adulti di lingua inglese, lettura per piacere o comprensione, schermo e carta non separati. Non è un dato per schermo su mobile, per l'italiano o per lettura in ambiente esterno. Non applicarlo come se fosse una costante.

### Sottotitoli video (Netflix), per l'italiano
- [letto] Italiano, sottotitoli: "Up to 17 characters per second" per programmi per adulti; "Up to 13 characters per second" per programmi per bambini; "42 characters per line".
- [letto] Italiano SDH: "Up to 20 characters per second" per adulti; "Up to 17" per bambini.
- [letto] Il documento dice che le parole al minuto non sono più un riferimento (changelog 2018 segnala la rimozione).
  https://partnerhelp.netflixstudios.com/hc/en-us/articles/215349898
- [letto] Netflix, regole generali: "Minimum duration: 5/6 (five-sixths) of a second per subtitle event"; "Maximum duration: 7 seconds per subtitle event".
  https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617
- [dedotto] I sottotitoli sono un contenuto che il lettore non può fermare nel tempo: il limite di 7 secondi e quello di 17 caratteri/secondo sono regole di contenuto video, non di toast. Sono un riferimento di ordine di grandezza.

### Italiano, dato secondario debole
- [seconda mano] Un forum di traduttori (ProZ) riporta che un'azienda londinese indicava 180 parole/minuto per il pubblico italiano, con la precisazione che dipende dall'azienda. Forum, aneddotico.
  https://sve.proz.com/topic/170722

### Formule pubblicate per la durata dei toast
- [letto/assenza] Nessuna delle pagine di design system lette (Fluent, Carbon, Atlassian, GOV.UK, Shopify POS, Microsoft, Android) dà una formula del tipo «durata = base + caratteri × k».
- [dedotto] Non ho trovato una formula pubblicata da una fonte primaria. Il ragionamento «base più per carattere» è quindi una costruzione nostra, non un dato di mercato.

### Calcolo di confronto (dedotto, non fonte)
- [dedotto] Un messaggio di 200 caratteri a 17 caratteri/secondo (cifra Netflix italiana, adulti) richiede circa 12 secondi. Un messaggio di 60 caratteri (limite Fluent sul corpo) ne richiede circa 3,5.
- [dedotto] Con 238 parole/minuto e circa 6 caratteri per parola (assunzione mia, non misurata per l'italiano), 200 caratteri richiedono circa 8-9 secondi. La forbice fra le due stime dipende dall'assunzione sui caratteri per parola e dal fatto che le due cifre misurano cose diverse.
- [dedotto] Il toast attuale di 4,2 secondi corrisponde a circa 70 caratteri alla cifra Netflix. Questo è un confronto, non una prova che il messaggio sia illeggibile.

---

## 4. Ricerca su usabilità

### Nielsen Norman Group
- [letto] Il toast è definito come "a small nonmodal popup that disappears after a few seconds."
- [letto] "while appropriate for passive notifications, would be a bad way to implement an error message, be it validation or otherwise."
- [letto] Esempio: un utente mobile ha atteso circa 5 minuti senza accorgersi del messaggio di errore, che "quickly faded away after 5 seconds".
- [letto] Notifiche passive: "typically not urgent and should be less intrusive."
  https://www.nngroup.com/articles/indicators-validations-notifications/
- [seconda mano] Un articolo NN/g sugli errori (error-message guidelines) dice che toast o banner vanno bene per problemi che richiedono poca interazione, mentre gli errori gravi vanno in modale. Snippet, non aperto.
  https://www.nngroup.com/articles/error-message-guidelines/
- [dedotto] NN/g non pubblica una durata ottimale. Il suo caso è un singolo episodio narrato, non uno studio controllato.

### Ricerca sperimentale su durata e messaggi persi
- [dedotto, da due ricerche generiche] Le ricerche su toast, notifiche transitorie e messaggi persi non hanno trovato uno studio controllato che misuri la durata del toast contro il tempo di lettura o i messaggi persi. È un'assenza nelle fonti trovate, non la prova che lo studio non esista. Una ricerca su ACM CHI o UIST con «transient alerts» o «glanceable» non è stata fatta.
- [dedotto] Nessuna fonte letta misura il tasso di toast persi in funzione della durata o della lunghezza del testo.

---

## Che cosa dice il mondo sulle tre opzioni (a) (b) (c)

Questa sezione riporta solo ciò che le fonti sostengono. Non decide.

### (a) Durata che cresce con la lunghezza (con tetto)
- Sostegno diretto a una durata che dipende dal contenuto: NESSUNA fonte primaria letta propone una formula per carattere. [letto/assenza]
- Sostegno indiretto: Windows dice di non fissare la durata e di leggerla dalle impostazioni dell'utente, perché alcuni utenti hanno bisogno di più tempo. [letto]
- Precedenti di tetto: Fluent fissa 7 secondi per i toast senza azione. [letto]. Netflix fissa un massimo di 7 secondi per evento di sottotitolo. [letto]. Salesforce raddoppia la durata quando il toast ha un link. [seconda mano]
- Sostegno a una regola per parole/caratteri: sui sottotitoli Netflix il tempo è vincolato dalla velocità di lettura (cps) [letto]; non esiste una regola equivalente per i toast nelle fonti lette.
- Limite: il criterio WCAG 2.2.1 chiede di poter regolare il tempo fino a 10 volte il default [letto]. Una durata calcolata sulla lunghezza non sostituisce la possibilità di regolazione dell'utente, secondo quanto scrive il criterio.

### (b) Messaggio che resta finché non viene chiuso, se è un avviso
- Sostegno forte e concorde: Atlassian ("Never use auto dismiss flags for any critical warning or error messages") [letto]; Carbon ("Don't use notifications that dismiss on a timer for critical or emergency messages") [letto]; Fluent (i messaggi critici non vanno nel toast) [letto]; NN/g (il toast è cattivo per gli errori) [letto].
- Sostegno per la persistenza dei toast con azione: Carbon (con azione restano finché l'utente chiude) [letto]; Flutter/Material (la snackbar con azione non si chiude da sola) [letto]; Salesforce (tutti sticky tranne il successo) [seconda mano].
- Sostegno WCAG: la via più diretta per l'accessibilità è non far sparire il messaggio o darne il controllo all'utente. Roselli lo propone esplicitamente [letto]. WCAG non lo impone in forma generale: lo lascia all'eccezione descritta.
- Limite: GOV.UK avverte che i banner si perdono e va usato "sparingly" [letto]. Un messaggio persistente che si accumula può coprire l'interfaccia. Le fonti lette non danno regole per il numero di messaggi persistenti. [dedotto]
- Limite: Windows e Material parlano di durata e di messaggi con azione, non di messaggi con avviso di testo lungo. La combinazione «avviso lungo e persistente» non è trattata in modo diretto da nessuna fonte letta. [dedotto]

### (c) Durata fissa, messaggi più corti
- Sostegno diretto a messaggi corti: Fluent (corpo fino a 60 caratteri) [letto]; Carbon (massimo tre righe, «at-a-glance») [letto]; Atlassian (massimo 5 righe con scorrimento) [letto]; Shopify POS (contenuto breve perché i toast scompaiono) [letto].
- Limite: nessuna fonte letta dice che la durata fissa vada bene per messaggi lunghi, né il contrario. Non esiste un valore minimo di leggibilità in secondi per un testo di data lunghezza.
- Limite: la posizione dell'informazione importante (in fondo al messaggio) non è trattata da nessuna fonte letta. Le fonti dicono di scrivere in breve, non di mettere l'avviso in testa. [dedotto]
- Limite: accorciare non risolve il caso di un utente che non legge in tempo, né l'esigenza di regolazione del tempo di WCAG 2.2.1 [letto].

### Riassunto dei punti più forti (solo letti)
1. Gli avvisi critici non vanno in un toast che si chiude da solo: quattro fonti concordi (Atlassian, Carbon, Fluent, NN/g).
2. Nessun design system letto dà una formula per carattere. La durata variabile è una scelta di prodotto, non una regola di mercato.
3. WCAG 2.2.1 riguarda il caso in cui il toast è l'unico posto dell'informazione; chiede regolazione o estensione del tempo.
4. Il dato di lettura più solido per adulti è 238 parole al minuto, ma per testo in inglese, per lettura in pausa, non per schermo mobile o in cava.

### Lacune (da chiudere se serve)
- Specifica Material 3 (durate reali, regole) non letta: m3.material.io ha restituito solo il titolo.
- Polaris e Apple HIG non letti.
- Salesforce non letto in forma diretta (403 sul componente).
- Nessuna fonte italiana sulla lettura in schermo per adulti letta in forma primaria.
- Il testo originale di Brysbaert (2019) non è stato aperto; il dato è da BPS.

---

## Riverifica di chi ha il codice (15/12)

Rilette alla fonte, una per una, le due cifre su cui poggia la decisione:
- Fluent 2 [letto]: «If there is no action to take, toast will time out after seven seconds.» · «Try to limit body content
  to no more than 60 characters.» · «For critical messages, try a modal Dialog, Field error, or Message bar instead.»
- Netflix, guida italiana [letto]: «Adult programs: Up to 17 characters per second» · «42 characters per line».

## Il delta sul nostro codice (scritto da chi ha il codice, non dalla ricerca)

- La durata vive in `shared/dw-app-ui.js` (`toast`): **2,8 s fino a 70 caratteri, 4,2 s oltre**. Vale per tutte le app che
  caricano la struttura condivisa, Genesi compresa. Il core ha la sua: 2,5 s (4 s col tema del sole).
- Nessun messaggio si può tenere fermo, chiudere col tocco o rileggere: non c'è uno storico dei messaggi.
- I messaggi di Genesi misurati il 10/12 arrivano a 181–198 caratteri; alla cifra Netflix (17 car/s) ne servirebbero
  ~11–12 s [dedotto]. 4,2 s coprono ~70 caratteri.
- Ci sono già messaggi con l'avviso in coda e tipo `'err'` (es. il rifiuto di un file): sono quelli che quattro fonti
  concordi (Atlassian, Carbon, Fluent, NN/g) dicono di NON mettere in un toast che sparisce da solo.
