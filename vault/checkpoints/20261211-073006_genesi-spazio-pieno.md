# Checkpoint — 2026-12-11T07:30:06Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
8514c4ef

## Completato
**Lo spazio del dispositivo pieno, in Genesi.** Misurato riempiendo lo spazio del browser fino all'ultimo carattere:
«Salva» diceva «✓ Volata salvata» e la Home restava a una volata (la porta sapeva che la scrittura era fallita e non
lo diceva a nessuno). Corretto:
- `apps/genesi/genesi-data.js`: `GENESI_NON_SCRITTO` (la frase) e `scrivi` dentro `genesiData`, che solleva quando
  `_scriviJson` risponde false — per gli elenchi, lo scatto del confronto e la legge di sito;
- `apps/genesi/genesi.html`: `_salvataggioFallito` e i sei salvataggi che la usano (volata, copia, eliminazione,
  scatto A/B, riconciliazione — col bottone che torna libero — e legge di sito).
Prove: run-kpi 3388 (+1, controprova su worktree: cade), banco `genesi-spazio-pieno.mjs` (porta 9933, 5 prove,
controprova: 3 KO). Riancorata l'iniezione di `genesi-scritture-occupato` (il blocco della riconciliazione è cambiato).
Vicini: 19 banchi sani 0 KO, 7 controprove OK. Contatori: 644 esecuzioni, 297 file di banco, giro node 4758,
nove suite 3.890, condivisi 484/484 (genesi-data 310), pagina di Genesi 186 funzioni / 108 estraibili.
giro-node 47/0, numeri-nei-documenti 45/0.
Ricerca in sottofondo sulle mappe di energia: magra (una fonte primaria letta), nessuna proposta; note in
`research_notes/Mappe di energia della volata/`.

## Prossimo passo atomico
Altre seconde passate su Genesi, stessa famiglia «una cosa che non riesce detta come riuscita»: guardare le scritture
che NON passano dalla porta (`_sentSave` in genesi.html ingoia l'errore con `catch(e){}`: la bozza per Sentinella
si perde in silenzio con lo spazio pieno?) e il visore nuvola (`nuvola-poc.html`, che salva le nuvole). Misurare prima,
come oggi: riempire lo spazio e premere. Restano in attesa del fondatore: permesso per `numeroScritto` in shared/,
decisione 96, il file `/ca-contro.log` alla radice del disco.

## Blocchi
Nessuno nuovo.
