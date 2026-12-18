# Checkpoint — tono d'errore sui numeri rifiutati, visore che non disegna a scheda persa, giro 41

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
il commit che contiene questo file (base fe26508c)

## Completato
1. **Tono d'errore** su tutti e nove i `toast(messaggioNumero(…))` di Genesi e sul campo lasciato vuoto; «Non si
   può: …» e «Non so su quanti fori…» col tono d'errore, «File letto, ma la carica reale…» in ambra. `run-kpi`:
   prova senza vocabolario sulle chiamate a `messaggioNumero` (9 guardate), vocabolario dei rifiuti allargato
   (20 guardati). Tre iniezioni di `genesi-scheda-foro-numeri` riancorate.
2. **Visore del rilievo**: il ciclo di disegno salta il fotogramma se `renderer.getContext().isContextLost()`.
   Causa dell'unico KO vero del giro 41 («Cannot read properties of null (reading 'trim')» al telefono, una volta
   su due): three compila i materiali nuovi nella finestra fra la scheda tolta e l'evento che lo annuncia.
   `genesi-scheda-grafica-tolta` ha un caso nuovo che tiene la finestra aperta (annuncio fermato in cattura) e apre
   un secondo file: senza guardia centinaia di errori, con la guardia zero. Controprova `--difetto=8` registrata a
   parte in `tutti.mjs` (723 esecuzioni). La pagina di Genesi provata allo stesso modo: pulita, non toccata.
3. **Giro 41** (su b2ad4e90): 365 banchi a posto, 1 da guardare (quello del punto 2); la riga «non ho guardato» era la frase «sbagliati: 0 su 54» del banco delle pagine del report, riscritta.

## Prossimo passo atomico
Leggere il giro 42 quando finisce (`node apps/deepwork-id/tests/browser/leggi-giro.mjs <log>`), scrivere la sua
riga in roadmap. Poi seconde passate su Genesi: righe aperte di docs/RICERCA_CONTINUA_GENESI.md (strato bloccato:
già verificato neutro), banchi del browser sulle interazioni senza copertura (i 15 comandi con id senza banco sono
già provati dalla guardia generica dei campi).

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 restano al fondatore. Fuori da Genesi: solo i numeri dei documenti.
