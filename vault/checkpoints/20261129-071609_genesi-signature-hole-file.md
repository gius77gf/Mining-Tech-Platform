# Checkpoint — 2026-11-29T07:16:09Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
837595d0

## Completato
**Genesi — Signature-hole: un'onda col tempo in secondi non entra come se fosse in millisecondi.**

Misurato dal percorso vero (progetto → «Signature-hole» → «Importa onda foro singolo», file veri passati al campo):
- la stessa onda di 200 campioni: in ms → «dt 0,50 ms», composito 4,22 mm/s ×1,07; in **secondi** → entrava muta
  come «dt 0,05 ms», composito 3,94 mm/s ×1,00 (il lettore portava a 0,05 ms ogni passo più fitto);
- «Esporta composito» senza onda → «Importa prima un&rsquo;onda», col codice HTML a vista.

Cura: `ondaDaCsv` (genesi-data.js) rifiuta un passo sotto 0,05 ms (con tolleranza 1e-6: 9,95/199 fa 0,04999…),
`ondaPercheNo` dice passo letto, Hz equivalenti, limite e «se è in secondi moltiplica per 1000» senza indovinare;
pagina: apostrofo vero nel toast. `sommaRitardata` NON toccata. La prova che blindava il comportamento vecchio
(«il passo non scende sotto 0,05 ms») è diventata più giusta; conto di run-kpi invariato (3303).

⚠️ Il banco ha bocciato la prima stesura della cura (0,05 ms esatti su 200 campioni rifiutati): la prova a tre
campioni non lo vedeva. Tolleranza + prova a 200 campioni.

Banco nuovo `genesi-signature-hole-file.mjs` (porta 9017): 7 prove; sul vero non curato 5 su 7; controprova
2 iniezioni su 2 (una nel MODULO, una nella PAGINA: il banco applica per file), 2 righe mirate su 2.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-kpi 3303/0 (con la guardia tolta: 3302/1), run-stile 330/0;
- vicini sul vero (tutti i banchi che toccano la finestra o il lettore): colonna-progetto 71/0,
  documenti-che-escono 101/0, finestre-piede 36/0, frase-sopra-le-finestre 6/0;
- numeri-nei-documenti 43/0 (526 banchi), iniezioni-fresche 984/984, giro node 47 comandi a posto (4596).

## Numeri
3.805 prove senza rete (invariato) · giro 4596 · 526 esecuzioni nel browser da 242 file.

## Dichiarato, non fatto
- un file a più di 20.000 Hz in ms è rifiutato con la sua frase (prima: deformato in silenzio); leggerlo = ricampionare;
- nella finestra c'è scritto «il metodo dei big (Orica AVM)»: nominare un concorrente è scelta del fondatore
  (scritto in roadmap, NON aperta una decisione numerata).

## Prossimo passo atomico
1. Leggere il giro `wt80` su `af112c8a`: `<scratch>/wt80-esito.txt` (sani: a 77 su 80 nessuno caduto) e
   soprattutto `<scratch>/wt80-contro.txt` — le CONTROPROVE di tutti i banchi di Genesi, mai lanciate tutte
   insieme: ogni riga con uscita diversa da 0 è una controprova cieca o un banco che non gira il verdetto
   (`genesi-input-relativo --controprova` esce 1: da guardare per prima). Curarle una per una.
2. Poi: la stessa domanda «chi si dipinge sopra?» per le frasi dette sulla schermata d'ACCESSO e sul CONSENSO
   (da 127.0.0.2, tocco vero): ora il toast è sopra, ma non è mai stato guardato che cosa dicono quei due.
3. Poi B3 (`genesi-estraibili.mjs --dimmi`; `chi-cita.mjs` prima).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
