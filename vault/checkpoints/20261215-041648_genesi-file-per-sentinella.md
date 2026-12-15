# Checkpoint — 2026-12-15T04:16:48Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 25fb6bb6)

## Completato
1. **Il file per Sentinella sale nel modulo.** `CSV_SENT_HEAD` e `csvVolataPerSentinella(d, data, fronte)` in
   `apps/genesi/genesi-data.js`, parola per parola dalla pagina; la pagina chiama quello e non importa più
   `_sentNum`/`_sentCell`. +2 prove in `run-kpi` con l'andata e ritorno nel lettore di Sentinella
   (`parseVolateCsv`); la prova statica sui traslochi riscritta da «la importa» a «se la chiama, la importa» più
   «nessuna intestazione né riga in casa». `documenti-dimostrazione`: 302 → **327** documenti (Genesi 185); il
   foglio della pianta resta il primo di Genesi perché la controprova sporca il primo.
2. **Giro completo `giro-genesi-11`** su 54dd7299: **308 a posto, 0 da guardare**, 0 KO veri, 0 «non ho guardato»,
   0 controprove cieche.

Contatori: 9 suite **3.954** (3446 + 330 + 83 + 46 + 9 + 8 + 7 + 3 + 22); giro-node **4831** su 47 comandi, 47/0;
condivisi **525/525**, `genesi-data.js` **343/343**.

## Osservazione (fuori mandato, non toccata)
Sentinella, importando la riga, mette `esito: "regolare"` anche su una volata `prevista`: il suo campo esito è a due
valori (regolare / contestazione) e il vuoto diventa «regolare». È il modello di Sentinella, non un difetto di Genesi.

## Prossimo passo atomico
1. Rilanciare il giro del browser solo sui banchi che toccano il file per Sentinella, sulla copia del nuovo commit,
   CON le controprove: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=sentinella` (guardare il conto).
2. Poi l'altro file composto nella pagina: il CSV dell'onda composita (`sigExport`, `genesi.html`) — valutare se
   salirlo (`csvOndaComposita(c)`) e metterlo in `documenti-dimostrazione` con un'onda piccola.

## Blocchi
Decisioni del fondatore ancora aperte: 98, 81, 65/49/50/46/87/43, 34.
