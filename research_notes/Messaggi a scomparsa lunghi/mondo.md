# Messaggi a scomparsa lunghi: la metà sul mondo

*Ricerca del 17/12/2026, solo sul mondo: il codice di questo repository non l'ho aperto e non l'ho cercato. Il confronto con la nostra app (il delta) lo fa chi ha il codice in mano.*

**La domanda.** Un messaggio a scomparsa (toast o snackbar) di circa 200-340 caratteri contiene avvisi che l'utente **deve** leggere. Per esempio: «ho importato il file, ma la spalla e il borraggio non si leggevano e ho usato i valori di prima; un foro non aveva posizione ed è stato tolto». Quanto deve restare a schermo un messaggio così? E quando il toast è la forma sbagliata, e serve invece un riquadro che resta finché non lo si chiude, oppure il messaggio scritto nel pannello?

**Strumenti usati.** WebSearch e WebFetch, niente curl. Ho letto le pagine primarie quando si aprivano. Il PDF di Brysbaert (2019) l'ho scaricato con WebFetch e convertito in testo con `pdftotext`. Non si sono aperti, perché la pagina arriva vuota senza JavaScript: m3.material.io, m2.material.io e developer.apple.com nella versione HTML (la versione `.md` invece si apre). Ha risposto 403 l'articolo di Sheri Byrne-Haber su Medium. Ha risposto 503 il manuale di accessibilità della DWP.

**Marcature usate per ogni affermazione:**
- **[letto]**: ho aperto la pagina e letto il passaggio. Lo strumento di lettura restituisce citazioni brevi, quindi alcune frasi sono parafrasi fedeli del passaggio letto.
- **[seconda mano]**: viene da uno snippet di ricerca, da una copia non ufficiale o da una pagina che non ho aperto per intero.
- **[dedotto]**: è una mia inferenza.

---

## 1. Regole d'accessibilità (W3C / WCAG 2.2 / ARIA)

| Fonte | Cosa dice | Marcatura | URL |
|---|---|---|---|
| WCAG 2.2, Understanding SC 2.2.1 *Timing Adjustable* (A) | **Testo normativo.** Per ogni limite di tempo fissato dal contenuto deve valere almeno una di queste condizioni:<br>• l'utente può spegnerlo;<br>• può regolarlo su un intervallo «almeno dieci volte» il valore predefinito;<br>• viene avvisato e ha «almeno 20 secondi» per estenderlo con un gesto semplice, almeno dieci volte.<br>Le eccezioni sono tre: un evento in tempo reale, un limite essenziale, un limite oltre le **20 ore**. | [letto] | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |
| idem, sezione *Intent* | «Any process that happens without user initiation after a set time … is a time limit». Lo stesso vale per il contenuto che si aggiorna più in fretta di quanto l'utente riesca a leggerlo.<br>**Esempio esplicito del toast:** un client di posta mostra un messaggio temporaneo che sparisce dopo 5 secondi. Non è un limite di tempo, perché la stessa informazione si ritrova nella casella. *Se l'utente non ha altro modo di scoprire la stessa informazione*, ogni messaggio deve soddisfare il criterio. | [letto] | idem |
| WCAG 2.2, Understanding SC 2.2.3 *No Timing* (AAA) | «Timing is not an essential part of the event or activity…». Scopo: ridurre al minimo il contenuto che richiede un'interazione a tempo. Il testo dice: «People who have cognitive or language limitations need more time to read and to understand». | [letto] | https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html |
| WCAG 2.2, Understanding SC 2.2.4 *Interruptions* (AAA) | Le interruzioni devono poter essere rimandate o soppresse dall'utente, tranne le emergenze. «Updates distract and disrupt assistive technology users and people with attention deficits». | [letto] | https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html |
| WCAG 2.2, Understanding SC 4.1.3 *Status Messages* (AA) | Un messaggio di stato deve essere annunciabile dalle tecnologie assistive **senza ricevere il fuoco**.<br>Il criterio **non dice nulla sulla durata**: non chiede che il messaggio resti a schermo. Elenca fra i fallimenti l'uso di `role="alert"` / `aria-live="assertive"` su contenuto non importante e non urgente. | [letto] | https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html |
| W3C ARIA APG, *Alert pattern* | «It is also important to avoid designing alerts that disappear automatically». E ancora: un alert che sparisce troppo presto può far mancare il SC **2.2.3**. Un alert è «a brief, important message» e non prende il fuoco. | [letto] | https://www.w3.org/WAI/ARIA/apg/patterns/alert/ |
| Sara Soueidan, *Accessible notifications with ARIA live regions*, parte 1 | Un annuncio di una live region è transitorio: «Once an announcement is made, it disappears forever». Se esiste un modo più persistente, «you almost definitely should» usarlo.<br>`status` è cortese (aspetta che l'utente sia inattivo); `alert` è assertivo e interrompe, va tenuto per errori e casi critici. | [letto] | https://www.sarasoueidan.com/blog/accessible-notifications-with-aria-live-regions-part-1/ |
| Sara Soueidan, parte 2 | Le live region non vanno usate per messaggi che contengono elementi interattivi. Una notifica che si chiude da sola è difficile da raggiungere. Per gli avvisi interattivi servono dialoghi e una gestione del fuoco. | [letto] | https://www.sarasoueidan.com/blog/accessible-notifications-with-aria-live-regions-part-2/ |
| Adrian Roselli, *Defining 'Toast' Messages* (2020) | «Do not use toasts, at least not the animated timed version». Se il toast sparisce dopo qualche secondo, viola il 2.2.1. Fra i rimedi elenca l'«estendere a 20 ore».<br>Propone una regione di messaggi statica in cima allo schermo, che ciascuno chiude quando vuole. Altrimenti un «contenitore» che conserva i messaggi.<br>Elenca anche 1.4.13, 1.3.2, 1.4.4, 1.4.10, 2.1.1, 2.4.3, 3.2.4 e 4.1.2. | [letto] | https://adrianroselli.com/2020/01/defining-toast-messages.html |
| GitHub Primer, *Toasts* (accessibilità) | «Toasts pose significant accessibility concerns and are not recommended for use». Criterio primario: 2.2.1, perché serve un modo di tenerlo a schermo finché l'utente non lo chiude.<br>Alternative: **banner** («when the error information needs to be passively available»), dialoghi e messaggi in linea. Banner e dialoghi «do not auto-dismiss».<br>Un toast con informazioni importanti che sparisce lascia l'utente senza modo di tornare a rileggerle. | [letto] | https://primer.style/accessibility/toasts/ |
| UK Home Office, *Notifications* | Le notifiche vanno tenute visibili abbastanza a lungo perché si possano trovare e leggere. Dove non si chiudono da sole servono il tasto Esc o un bottone di chiusura.<br>Usa `role="status" aria-live="polite"`. Non usa la modalità assertiva se il messaggio non è critico o urgente. Se serve un'azione, servono un dialogo modale. | [letto] | https://design.homeoffice.gov.uk/accessibility/interactivity/notifications |
| Android, `AccessibilityManager.getRecommendedTimeoutMillis` | «Controls should remain on the screen for at least this long… Some users may need extra time to review the controls». Tre bandiere: `FLAG_CONTENT_TEXT`, `ICONS`, `CONTROLS`. | [letto] | https://developer.android.com/reference/android/view/accessibility/AccessibilityManager |
| Google, *Change time to take action* | Su Android 10 e successivi l'utente sceglie la durata dei messaggi temporanei: predefinita, 10 s, 30 s, 1 min o 2 min. Non tutte le app la rispettano. | [seconda mano] (snippet) | https://support.google.com/accessibility/android/answer/9426889 |

## 2. Sistemi di design

| Fonte | Cosa dice | Marcatura | URL |
|---|---|---|---|
| Material Design (copia della pagina M2 *Snackbars*) | Le snackbar spariscono «after a minimum of four seconds, and a maximum of ten seconds».<br>Lunghezza: su mobile al massimo **due righe**, su desktop una. Se ne mostra una sola alla volta.<br>«Snackbars shouldn't be the only way to access a core use case». | [seconda mano]: copia non ufficiale letta per intero, l'originale non si apre senza JS | https://zyun.gitbook.io/temporary-views/official/material-design/original/snackbars |
| Material Design M1 (archivio) | «Snackbars contain a single line of text». Non devono essere persistenti.<br>Se il contenuto è abbastanza importante da bloccare lo schermo, va in un **dialogo**. Con due o più azioni si usa un dialogo. | [letto] | https://m1.material.io/components/snackbars-toasts.html |
| Material 3: codice di Jetpack Compose (`SnackbarHost.kt`) | `Short → 4000L`, `Long → 10000L`, `Indefinite → Long.MAX_VALUE`.<br>La durata passa da `calculateRecommendedTimeoutMillis`, quindi l'impostazione d'accessibilità dell'utente la allunga.<br>Con un'azione la durata predefinita è **Indefinite**. | [letto] | https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SnackbarHost.kt |
| Material 3: pagina ufficiale m3.material.io | Non leggibile senza JavaScript. Il «4-10 s» per M3 si trova solo in README di terzi. | non letto | https://m3.material.io/components/snackbar/guidelines |
| Flutter 3.38, *SnackBar with action behavior update* | Una snackbar con un'azione non si chiude più da sola: «ensuring that critical notifications remain on the screen until they are acknowledged». La pagina dice di allinearsi alla specifica Material 3. | [letto] | https://docs.flutter.dev/release/breaking-changes/snackbar-with-action-behavior-update |
| Material Components Android, *Snackbar.md* | Durate `LENGTH_SHORT`, `LENGTH_LONG` e `LENGTH_INDEFINITE` («until it's either dismissed or another snackbar is shown»). Nessun numero, nessun limite di testo. | [letto] | https://github.com/material-components/material-components-android/blob/master/docs/components/Snackbar.md |
| Microsoft Fluent 2, *Toast* | «If there is no action to take, toast will time out after **seven seconds**». Il passaggio del mouse mette in pausa.<br>Corpo del testo al massimo **60 caratteri**. «For critical messages, try a modal Dialog, Field error, or Message bar instead». «Don't use toasts for necessary actions».<br>Un toast si può chiudere solo se il contenuto si ritrova altrove, per esempio in un centro notifiche. Esiste anche il toast «condizionale», che resta finché una condizione non è soddisfatta. | [letto] | https://fluent2.microsoft.design/components/web/react/core/toast/usage |
| Microsoft Fluent 2, *MessageBar* | Riguarda lo stato della superficie in cui compare. Si mette in cima al contenitore o sotto il titolo della scheda o della card. Ha sempre un bottone di chiusura.<br>Un avviso o un errore chiuso senza risolverlo **riappare** alla sessione dopo.<br>Testo: «one or two short sentences», al massimo «2 lines of about 100 characters each»; per il resto un link. Ordine se ce ne sono più di una: errore, avviso, successo, informazione. | [letto] | https://fluent2.microsoft.design/components/web/react/core/messagebar/usage |
| IBM Carbon, *Notification: usage* | Quattro forme:<br>• **inline**: dentro il flusso, accanto all'oggetto, non a tempo, resta finché non la si chiude o il problema non è risolto;<br>• **toast**: a tempo; resta per default, oppure si chiude dopo **5 s**; l'informazione deve ritrovarsi altrove;<br>• **actionable**: resta finché non la si chiude;<br>• **callout**: arriva col contenuto e non si chiude.<br>Testo: «one or two short sentences», toast al massimo **due righe**; per un testo più lungo una notifica *actionable* con «View more». | [letto] | https://carbondesignsystem.com/components/notification/usage/ |
| IBM Carbon, *Notification: accessibility* | Usa `alert`, `log` o `status` per le notifiche senza azione e `alertdialog` per quelle con azione. Le notifiche devono rispettare le preferenze di timeout dell'utente.<br>Suggerisce un'area persistente in cui raccogliere le notifiche. | [letto] | https://carbondesignsystem.com/components/notification/accessibility/ |
| Atlassian, *Flag* | «Never use auto dismiss flags for any critical warning or error messages». Un testo di più di 5 righe scorre.<br>Per la perdita di dati o di funzioni si usa un **banner**; per un'informazione importante o un'azione richiesta, un **inline message**; per un'azione immediata, un dialogo modale. | [letto] | https://atlassian.design/components/flag/usage |
| GOV.UK Design System, *Notification banner* | Si mette prima dell'`h1` e ha `role="region"`; per il banner verde di successo si usa `role="alert"`. Va usato «sparingly».<br>Se l'informazione riguarda il compito in corso, va nel contenuto principale. **Non va usato per gli errori**: per quelli servono *Error message* ed *Error summary*.<br>Non esiste un componente toast. | [letto] | https://design-system.service.gov.uk/components/notification-banner/ |
| Apple HIG, *Feedback* | Lo stato va integrato vicino all'oggetto che descrive («passive way so that people can view it when they need it»). Gli alert servono per informazioni critiche e possibilmente azionabili. | [letto] | https://developer.apple.com/design/human-interface-guidelines/feedback.md |
| Apple HIG, *Alerts* | «Avoid using an alert merely to provide information»: meglio comunicarlo nel contesto. Titolo al massimo su due righe; evitare gli alert che scorrono.<br>L'HIG **non ha un componente toast**. | [letto] | https://developer.apple.com/design/human-interface-guidelines/alerts.md |
| GNOME HIG, *Toasts* | I toast servono per eventi singoli, non per stati che durano: quelli vanno nei **banner**. | [letto] | https://developer.gnome.org/hig/patterns/feedback/toasts.html |
| Shopify, *Alerts* | «Make toast messages three words or fewer». «Avoid toasts for error messages». Gli errori vanno «as close to the problem as possible». | [letto] | https://shopify.dev/docs/apps/design/user-experience/alerts |
| Nielsen Norman Group, *Error-message guidelines* | Il messaggio d'errore va vicino alla sua fonte e deve essere ben visibile. Toast e banner vanno bene per problemi che richiedono un'interazione minima; i dialoghi modali per gli errori gravi. | [letto] | https://www.nngroup.com/articles/error-message-guidelines/ |

## 3. Velocità di lettura e regole pratiche

| Fonte | Cosa dice | Marcatura | URL |
|---|---|---|---|
| Brysbaert (2019), *How many words do we read per minute?*, J. Memory and Language 109, 104047 | Meta-analisi di 190 studi. Lettura silenziosa di un adulto in inglese: **238 parole/min** (saggistica), 260 (narrativa), a voce 183. Per la saggistica la maggior parte degli adulti sta fra **175 e 300**.<br>Correzione per la lunghezza delle parole: 238 × 4,6 / lunghezza media della parola. La formula è specifica per lingua. Un testo italiano usato in uno studio aveva parole di 5,7 lettere. | [letto] (PDF convertito in testo) | https://www.gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf (doi:10.1016/j.jml.2019.104047) |
| BPS Research Digest (sintesi di Brysbaert) | 238 wpm su tutti gli studi; spagnolo 278 su soli 5 studi, campione troppo piccolo per concludere. | [letto] | https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower |
| IReST (Trauzettel-Klosinski & Dietz 2012) | Lettura **a voce** su 17 lingue: circa 184 parole/min e **circa 863 caratteri/min** in media. Il valore per l'italiano non l'ho trovato. | [seconda mano] (abstract riassunto) | https://avesis.kocaeli.edu.tr/yayin/23e6bda7-d1eb-4148-9188-ab34aa4fc2be/standardized-assessment-of-reading-performance-the-new-international-reading-speed-texts-irest |
| WebAIM, lista di discussione (2017) | Un'implementazione reale usa «3 seconds plus 60 milliseconds per character». È una prassi, non una norma. | [letto] | https://webaim.org/discussion/mail_message?id=36238 |
| Access\*Ability (newsletter, sintesi dell'articolo di Byrne-Haber) | «5 seconds plus one extra second for every 120 words», minimo pratico 6 s, calibrato sul «lettore americano medio».<br>Suggerisce anche una durata scelta dall'utente e un «toast rack», cioè l'elenco dei messaggi passati. | [letto]. L'originale su Medium ha risposto 403. | https://buttondown.com/access-ability/archive/designing-toast-messages-for-accessibility-5277 |
| Dialpad, Wix (sistemi di terzi) | Durata minima di 6 s (Dialpad) e mai sotto i 5 s (Wix). | [seconda mano] | https://dialtone.dialpad.com/components/toast.html · https://wix.github.io/react-native-ui-lib/docs/components/incubator/Toast |

**I conti sul nostro caso** [dedotto]:
- 238 parole/min con parole di 4,6 lettere fanno circa 1.100 lettere/min, cioè circa 1.330 caratteri/min contando gli spazi: **circa 22 caratteri/s** per un lettore medio, su testo inglese facile.
- A 175 parole/min, il fondo della fascia normale, sono **circa 16 caratteri/s**.
- Il testo del caso è italiano e tecnico. Contiene termini come «spalla» e «borraggio» e richiede di capire *che cosa è stato sostituito*. Quindi bisogna stimare in basso: **12-16 caratteri/s**.
- In più servono **1-2 s** per accorgersi del messaggio e spostarci lo sguardo.

| Lunghezza | Lettore medio | Lettore lento o testo tecnico | Regola WebAIM (3 s + 60 ms/carattere) |
|---|---|---|---|
| 200 caratteri | 10-11 s | 14-18 s | 15 s |
| 340 caratteri | 16-17 s | 23-30 s | 23,4 s |

La regola WebAIM corrisponde a circa 16,7 caratteri/s, cioè a un lettore lento-normale, e cade dentro la mia fascia.

⚠️ La regola «5 s + 1 s ogni 120 parole» di Access\*Ability dà circa 6 s per 340 caratteri (circa 55 parole). È **incoerente** con qualunque velocità misurata: 120 parole richiedono circa 30 s a 238 wpm. È probabilmente un refuso o una semplificazione della fonte, e non va usata [dedotto].

---

## Conclusioni (max 8)

1. **Un toast di 200-340 caratteri non sta nei limiti di nessun sistema di design.**
   - Fluent: 60 caratteri.
   - Carbon e Material: due righe.
   - Fluent MessageBar: circa 2×100 caratteri.
   - Shopify: tre parole.

   Superata questa lunghezza, Carbon e Fluent indicano un'altra forma: la notifica *actionable* con «View more», la MessageBar o un link [letto].
2. **Anche il tempo massimo dei sistemi è troppo corto per un messaggio così.** Material arriva a 10 s, Fluent a 7 s, Carbon a 5 s. Un lettore lento ha bisogno di circa 23-30 s per 340 caratteri, e anche la stima più ottimistica supera i 16 s [dedotto da Brysbaert, letto]. Allungare il toast non risolve: lo trasforma in un riquadro a tempo che copre lo schermo.
3. **La regola di accessibilità decisiva è WCAG 2.2.1, e la sua Understanding usa proprio l'esempio del toast.** Un messaggio che sparisce da solo è un limite di tempo, **a meno che la stessa informazione si ritrovi altrove**. Se l'avviso «ho usato i valori di prima, un foro è stato tolto» esiste **solo** nel toast, il messaggio deve:
   - poter essere tenuto a schermo, oppure
   - poter essere esteso (almeno 20 s, con un gesto), oppure
   - durare oltre 20 ore [letto].

   Il 4.1.3 riguarda solo l'annuncio alle tecnologie assistive e non salva la durata [letto].
4. **Gli avvisi e gli errori che l'utente deve leggere non vanno in un toast che si chiude da solo.** Lo dicono, ciascuno in modo esplicito:
   - Atlassian: «never auto dismiss… critical warning or error»;
   - ARIA APG: «avoid designing alerts that disappear automatically»;
   - Fluent: per i messaggi critici usare dialogo, errore sul campo o MessageBar;
   - Shopify: niente toast per gli errori;
   - GOV.UK: per gli errori l'error summary, non un banner;
   - Primer: niente toast affatto [letto].
5. **La forma giusta per un avviso legato al contenuto è persistente e vicina all'oggetto.**
   - Carbon: *inline*, che resta finché non lo si chiude o il problema non è risolto.
   - Fluent: MessageBar in cima alla scheda o alla card, chiudibile, e che **riappare** se il problema non è risolto.
   - GOV.UK: il contenuto del compito va nel contenuto principale.
   - Apple: lo stato va vicino all'oggetto che descrive.
   - NN/g: il messaggio va vicino alla sua fonte [letto].

   **Nel nostro caso** [dedotto]: l'avviso «la spalla e il borraggio non si leggevano, ho usato i valori di prima» descrive uno **stato dei dati che dura** (quei valori non vengono dal file). Il suo posto naturale è il pannello dove si guardano quei valori, accanto ai campi interessati. GNOME lo dice in astratto: gli eventi vanno nei toast, gli stati che durano nei banner [letto].
6. **Uno schema a due livelli è compatibile con tutte le fonti** [dedotto]:
   - un toast corto (≤ 60-100 caratteri, 5-7 s) che dice l'evento e rimanda all'avviso. Per esempio: «File importato, con 2 avvisi: vedi il pannello»;
   - il dettaglio in un riquadro persistente con bottone di chiusura: inline o MessageBar.

   È l'idea della WCAG («l'informazione si ritrova altrove»), di Carbon («must be found elsewhere») e di Fluent (un toast si può chiudere solo se il contenuto è recuperabile).
7. **Se proprio resta un toast lungo, il minimo difendibile è questo** [dedotto dalle fonti]:
   - non sparisce finché l'utente non lo chiude (come la snackbar con azione di Material 3 e di Flutter, *Indefinite*), oppure dura almeno **3 s + 60 ms per carattere** (circa 15 s per 200 caratteri, circa 23 s per 340);
   - il passaggio del mouse e il fuoco mettono in pausa il timer (Fluent);
   - ha un bottone di chiusura raggiungibile da tastiera;
   - rispetta le preferenze di timeout del sistema: Android offre fino a 2 min, e Material 3 su Compose lo fa da sé [letto].
8. **Ruolo ARIA** [letto]:
   - avviso non urgente: `role="status"` (cortese);
   - `role="alert"` solo per ciò che è critico e urgente, perché usarlo per contenuto non importante è un fallimento censito del 4.1.3;
   - un messaggio con bottoni non è una live region: serve un dialogo con il fuoco, oppure un riquadro statico (Soueidan, Roselli).

## Non trovato

- **Il testo ufficiale di Material 3 su durata e limiti della snackbar.** m3.material.io e m2.material.io non rendono senza JavaScript, e il numero «4-10 s» risulta solo dalla copia M2 e da README di terzi. Query usate:
  - «Material Design 3 snackbar guidelines "4 to 10 seconds" accessibility snackbar should persist until dismissed»
  - «m3.material.io snackbar "Snackbars can contain up to two lines"…»
- **Una velocità di lettura silenziosa in caratteri/min per l'italiano adulto.** IReST la misura a voce, e il valore italiano non è emerso. Brysbaert dichiara che la correzione per la lunghezza delle parole dipende dalla lingua. Query usata: «Trauzettel-Klosinski Dietz 2012 IReST … characters per minute Italian».
- **L'articolo originale di Sheri Byrne-Haber** (Medium: 403). Ho letto solo la sintesi su buttondown, che contiene la regola incoerente segnalata sopra.
- **Una pagina NN/g specifica sui toast.** Le attribuzioni «NN/g sconsiglia i toast per gli errori» trovate in giro sono [seconda mano] e non le ho confermate. Query usata: «Nielsen Norman Group toast notifications snackbar disappear errors should not use article».
- **Un componente toast in GOV.UK Design System.** Non esiste. Non ho trovato voci di backlog GOV.UK sul toast. Query usata: «GOV.UK Design System toast notification backlog "toast" accessibility problems disappear».
- **Una formula di durata in funzione della lunghezza scritta in una norma o in un sistema di design maggiore.** Nessuno la dà. Esistono solo prassi (WebAIM 2017) e minimi fissi.
