# Checkpoint — 2026-12-01T10:18:14Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 64b74c8c)

## Completato
- Passata sulla pagina d'accesso (`login.html`) a 390/320: niente fuori, bersagli a posto (i «piccoli»
  erano le etichette sopra i campi). Home di Genesi: 10 comandi, nessuno sotto i 44 px.
- **Regola ferrea del fondatore**: due frasi citavano l'origine della taratura — «v0.1 · calibrato su volate
  vere» sotto il logo dell'accesso, e nella finestra del consenso (la prima che ogni utente vede) «Tempi,
  fasi e polvere della simulazione seguono la dinamica osservata nelle volate reali», per giunta smentita
  dalla misura del 30/11–01/12 (decisione 47). Ora «v0.1 · simulatore di volate» e «…sono una
  rappresentazione approssimata dello sparo, non una misura». La regola 26 di `run-stile.mjs` ha due forme
  nuove (le frasi, non le parole del mestiere) e la sua controprova due esempi in più: 8 su 8; con la frase
  rimessa cade.
- Lettura (agente) delle proposte aperte di RICERCA_CONTINUA_GENESI: 15 voci, verificate sul codice.
  La n. 8 (un foro diverso dagli altri) era vecchia: chiusa da F1–F6, riga annotata. La n. 6 (due fori
  disegnati uno sull'altro) è un vuoto vero: la distanza dal vicino si calcola solo per il foro scelto.
- Giro node 47/47.

## Prossimo passo atomico
Voce 6: `foriCheSiToccano(holes, diametroMm)` nel modulo — coppie di fori la cui distanza fra i centri è minore
del diametro (fatto geometrico, nessuna soglia di sicurezza; diametro per foro con `valoreDiForo`). Prima
in scratchpad. Poi dove dirlo: una riga informativa (`sv-info`, fuori dai conti) nella scheda volata solo
quando ce n'è almeno una coppia, e la scheda del foro che lo dice del foro scelto. Le altre voci della lettura:
1 (promemoria normativo sul colpo cieco) e 3 (frase sulla produttività) hanno fonti da verificare;
2, 7, 9 toccano numeri di sicurezza (fondatore); 13 (ottimizzatore) è un cantiere di prodotto.

## Blocchi
Nessuno. Decisioni aperte 42–50.
