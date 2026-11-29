# Checkpoint — 2026-11-29T07:01:39Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
af112c8a

## Completato
**Genesi — una frase detta con una finestra aperta si legge (il toast stava SOTTO le finestre).**

Trovato da uno scatto della Signature-hole: la frase del rifiuto era un rettangolo rosso sfocato dietro la
finestra. `#toast` era a `z-index:40`; sopra di lui undici piani fissi (`.gmodal` 220 ×5, `.modal-ov` 300,
accesso 150, consenso 90, barra 70…). Misurato con l'hit-test (frase resa toccabile per la sola misura) in tre
finestre col gesto vero: Legge di sito («Aggiungi» a campi vuoti), Riconciliazione (oversize «abc» + «Salva»),
Signature-hole («Esporta» senza onda) → sopra la frase c'era sempre la finestra. Nello scatto: niente.

⚠️ Le frasi consegnate nelle unità «Legge di sito: referto a mano», «oversize 125 %» e simili NON si potevano
leggere: i loro banchi leggevano il testo dal DOM. Lezione: «il testo c'è» non è «si vede» — per ogni frase
detta dentro una finestra la domanda è *chi si dipinge sopra?*, e la risposta la dà l'hit-test, non il DOM.

Cura in `apps/genesi/genesi.html` (solo CSS di `#toast`): le dichiarazioni del core — `z-index:999`,
`width:max-content;max-width:90vw;text-align:center;line-height:1.35;overflow-wrap:break-word`
(larghezza su 390 px: da 195 a 351 px).

Banco nuovo `genesi-frase-sopra-le-finestre.mjs` (porta 9016): 6 prove (3 finestre, 22 piani fissi contati,
larghezza, errori); sul vero non curato 1 su 6; controprova 2 iniezioni su 2, 3 righe mirate su 3.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-stile 330/0, classi-orfane 2/0;
- vicini sul vero: finestre-piede 36/0, legge-sito-referto 8/0, riconciliazione-oversize 10/0, primo-avvio 25/0,
  campi-fuori-limite 9/0, niente-sotto-la-barra 13/0, pianta-schermo 148/0, locale 32/0, scheda-foro-numeri 12/0,
  struttura 18/0;
- numeri-nei-documenti 43/0 (524 banchi), iniezioni-fresche 982/982, giro node 47 comandi a posto (4595).

## Numeri
3.805 prove senza rete (invariato) · giro 4595 · 524 esecuzioni nel browser da 241 file.

## Prossimo passo atomico
1. **«Signature-hole»: il file in secondi e la frase con l'entità** — GIÀ MISURATO E PROVATO SU UNA COPIA, da
   applicare: patch `<scratch>/k40/patchK40.py <radice>` (modulo: `ondaDaCsv` rifiuta un passo < 0,05 ms invece
   di allargarlo, `ondaPercheNo` dice che cosa ha letto e che cosa fare; pagina: `toast('Importa prima un’onda')`;
   run-kpi: la prova «il passo non scende sotto 0,05 ms» diventa più giusta, conto invariato 3303) e banco
   `<scratch>/k40/genesi-signature-hole-file.mjs` (porta 9017, 7 prove, non ancora lanciato). Misura: la stessa
   onda in ms → composito 4,22 mm/s ×1,07; in secondi → entrava come «dt 0,05 ms», 3,94 mm/s ×1,00.
   Passi: copia pulita + patch, sintassi/kpi/stile, banco sano + controprova, vero non curato, applica, registra
   (browser 524→526, file 241→242, giro 4595→4596), roadmap, checkpoint, commit.
2. Leggere il giro `wt80` (sani + CONTROPROVE dei banchi di Genesi: `<scratch>/wt80-esito.txt` e
   `<scratch>/wt80-contro.txt`) e curare le controprove cieche che elenca.
3. Poi B3 (`genesi-estraibili.mjs --dimmi`; `chi-cita.mjs` prima).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
