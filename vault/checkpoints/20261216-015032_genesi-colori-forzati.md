# Checkpoint — Genesi: coi colori forzati si vede che cosa è acceso

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- Prima: il giro ufficiale (`tutti.mjs --solo=genesi-trascina-grande`) sul commit af7c4832: 2 banchi a posto.
- Misurato il 3D con 180 fori: si apre nello stesso tempo che con 12 (il costo è la grafica, non i fori). Niente da fare.
- Famiglia nuova: **colori forzati** (contrasto elevato di Windows; `forced-colors` mai comparso nel repository).
  Sette famiglie di comandi di Genesi accese e spente identiche al pixel (0 pixel diversi): barra in basso, strumenti
  della pianta, livelli, camere 3D, «Modella fronte», modi della misura dalla foto, riga scelta della tabella fori.
  Corretto con un blocco `@media (forced-colors:active)` (contorno `Highlight`) che fuori da quella modalità non cambia
  niente; e stati dichiarati a chi non vede: `aria-current` sulla barra, `aria-pressed` su strumenti, livelli, camere,
  «Modella fronte», anche nel markup d'avvio.
- Banco nuovo `genesi-colori-forzati.mjs` (porta 9404; 14 prove; controprova: cadono tutti e 6 i confronti di pixel),
  registrato in `tutti.mjs`. Prova node sul sorgente (3464). Aggiornata la regex di una prova vecchia sul bottone MIC
  (ora pretende anche `aria-pressed="false"`).
- Verdi: iniezioni-fresche (1234/1234), sintassi-pagine, nomi-liberi, classi-orfane, e sette banchi vicini
  (camere-3d, strati, indietro, modella-fronte-3d, nomi-comandi, niente-sotto-la-barra, tasti-3d). Giro node 47/47,
  4856 asserzioni; contatori 3.972 prove, 674 esecuzioni, 310 file di banco.
- Visto e non toccato: il core e le altre app non hanno regole per i colori forzati (contato; il difetto lì NON è
  misurato), e `.es-card.sel` non la usa nessuno.

## Prossimo passo atomico
Lanciare dopo il commit `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` in background (sulla copia del
committato, porta 8823) e leggerlo con `leggi-giro.mjs`: copre i 58 banchi che toccano i comandi cambiati. Intanto,
coi colori forzati, guardare gli scatti delle cinque finestre e della scheda 2D (stati sv-ok/warn/bad, badge, legende
fatte di soli colori) con la sonda `$S/forzati/scatti.mjs` estesa.

## Blocchi
Nessuno. Decisioni aperte del fondatore invariate.
