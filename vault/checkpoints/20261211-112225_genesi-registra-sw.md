# Checkpoint — 2026-12-11T11:22:25Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
9d9be60e

## Completato
1. **Giro dei banchi di Genesi sul commit del service worker nuovo: 293 passate su 293, 0 KO veri** (la prima corsa
   fermata al limite delle 2 h alla passata 261, ripresa con `--da=261`). L'unica riga «non ho guardato» era il banco
   `genesi-aggiornamento`.
2. **⛔ Difetto vero trovato da quella riga: a pagina veloce Genesi non registrava MAI la copia per lavorare senza
   rete.** `navigator.serviceWorker.register` aspettava `load`, che passava prima che il modulo ci arrivasse.
   Misurato 3/3 da un browser pulito senza le variabili del proxy (come lancia il giro); col proxy (font lenti) era
   nascosto. Corretto in `apps/genesi/genesi.html` (`_registraSw`: subito se `readyState==='complete'`).
3. Banco `genesi-aggiornamento`: riga nuova «da un browser pulito» (7 prove), controprova `registra` (1 KO), la fase
   «file vecchi» registra il worker vecchio a mano; font bloccati a livello di rete del browser (`--no-proxy-server`
   e `--host-resolver-rules`), NON con `route` (che rallenta e nascondeva il difetto); niente `waitForFunction(async)`
   (passava sempre: una promessa vale vero). Censimento: nessun altro banco usa quella forma.
   Le cinque controprove (registra, rete, ricarica, attesa, corsa) a 1 KO ciascuna; sana 7/7 con e senza proxy.
Contatori: 650 esecuzioni. giro-node 47/0, vicini 3/3.

## Prossimo passo atomico
Accorciare le frasi nuove di oggi, troppo lunghe per i 4,2 s del messaggio: `GENESI_NON_SCRITTO` in
`apps/genesi/genesi-data.js` → «spazio pieno su questo dispositivo: non è stato salvato niente. Elimina dalla Home
quello che non serve e riprova»; l'avviso all'avvio in `maybeConsent` e il suffisso di `_soloInMemoria` in
`genesi.html`; poi le regex in `run-kpi.mjs` (test «spazio del dispositivo pieno») e in `genesi-spazio-pieno.mjs`
(`NON`, «non lascia salvare niente», «solo finché questa pagina resta aperta»). Scatto a 390 da guardare. Restano in
attesa del fondatore: permesso per `numeroScritto` in shared/, decisioni 96 e 97, il file `/ca-contro.log`.

## Blocchi
Nessuno nuovo.
