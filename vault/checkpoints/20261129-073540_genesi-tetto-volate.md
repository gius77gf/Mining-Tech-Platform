# Checkpoint — 2026-11-29T07:35:40Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
8b8921d7

## Completato
**Genesi — al tetto delle 50 volate si dice quale esce dall'elenco, prima di farla uscire.**

Misurato dal percorso vero con 0, 49 e 50 volate salvate (Home → «Salva volata» / «Duplica»): a 50 la 51ª faceva
sparire la più vecchia; finestra «Restano le ultime 50: adesso ce ne sono 50», conferma «✓ Volata salvata»;
«Duplica» con un tocco solo. Mai detto quale.

Cura: `chiEsceDalTetto(nome, elenco, modo)` pura in genesi-data.js (stessa regola di `scriviElenco`; `tetto:null`
in modalità live); `salvaVolata` dice nome e data di chi esce e la conferma lo ripete; «Duplica» al tetto chiede
prima (`chiedi`, bottone rosso «Duplica lo stesso»). Sotto il tetto niente cambia. Il tetto (50) non è toccato.

Prove: run-kpi +2 (3305; la seconda scrive davvero nella porta e pretende che esca chi era stato annunciato).
Banco nuovo `genesi-tetto-volate.mjs` (porta 9018): 9 prove; sul vero non curato 4 su 9; controprova 1 su 1, 3 righe
su 3. Iniezione di `genesi-scritture-occupato` riancorata sulla riga che fa la guardia (8/0; controprova 2 cadute).

## Verifiche
- giro di conferma **wt80 su `af112c8a`: 80 banchi sani su 80**;
- copia pulita: sintassi-pagine 34/0, run-kpi 3305/0, run-stile 330/0, censimento pagina invariato (162);
- vicini sul vero: home-volate 12/0, home-rilievi 12/0, home-ponti-frasi 6/0, home-ponti-tagliati 3/0, locale 32/0,
  autore-volata 6/0, frase-sopra-le-finestre 6/0;
- numeri-nei-documenti 43/0 (528 banchi), iniezioni-fresche 985/985, giro node 47 comandi a posto (4599).

## Numeri
3.807 prove senza rete (3305 + 330 + 83 + 40 + 9 + 8 + 7 + 3 + 22) · giro 4599 · 528 esecuzioni nel browser da 243
file · `genesi-data.js` 254/254 · condivisi 428 su 428.

## ⛔ Trovato e NON ancora curato (è il prossimo passo)
Il giro sulle CONTROPROVE dei banchi di Genesi (`<scratch>/wt80-contro.txt`, in corso: 34 su 80) dice che **una
famiglia di banchi di Genesi esce 1 quando la controprova RIESCE** (un KO c'è, quindi `process.exitCode = ko > 0 ?
1 : 0`): finora 10 — burden-per-foro, campi-assenti, colonna-progetto, d2-undo, drag-annulla, dxf-import,
esito-detonazione, foro-per-foro, guida-allineamento, input-relativo. Il runner giudica `codice === 0`
(«una controprova riuscita esce con 0: il banco stesso gira il verdetto»). Verificato chiedendolo al runner:
`node tutti.mjs "--solo=input relativo/polare"` → «1 banchi a posto, 1 da guardare», uscita 1. Cioè ogni giro che
passa di lì è rosso per costruzione — il rosso cronico che insegna a non guardare — e, al contrario, se una di
quelle controprove diventasse cieca uscirebbe 0, «a posto».

## Prossimo passo atomico
1. Aspettare la fine di `<scratch>/wt80-contro.txt` (riga «FINE … 80 controprove in elenco») e contare: uscita 1
   col «N falliti» (verdetto non girato), uscita 3 (cieche davvero), uscita 2 (non misurate).
2. Per ogni banco della famiglia (grep `process.exitCode = ko > 0 ? 1 : 0` in `tests/browser/genesi-*.mjs`: 26 file):
   in modalità controprova uscire 0 se e solo se TUTTE le iniezioni hanno trovato il pezzo E almeno una prova di
   prodotto è caduta, altrimenti 3; stampare «✔ CONTROPROVA OK» / «✗ CONTROPROVA FALLITA». Provare i due versi su
   uno (iniezione tolta → 3). Poi rilanciare `spazza-contro.sh`: tutte a 0. È lavoro sui banchi, non sul prodotto.
3. Poi B3.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
