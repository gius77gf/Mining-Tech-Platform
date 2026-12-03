# Checkpoint — 20261129-051747 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
183d5c1b (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — nel pannello del 3D «✓ Volata generata» non si dice su un valore rifiutato.**
- Digitando davvero: «50» fori / «40» m / «900» kg → «✓ Volata generata» con
  la scena ferma a 12 / 10 / 60 e i valori rifiutati rimasti nei campi; vento
  fuori limite o illeggibile → zero in silenzio; inclinazione «60» → 30 col
  campo a 60.
- Cura: i campi del pannello passano da `guardiaVuoto`/`guardiaDecimale`
  (ora con un secondo argomento: chi rimette i campi); funzione nuova
  `rimettiParametri3D` al posto di due blocchi di righe uguali
  (`simulaVolata2D` e l'importazione); `nomeCampoD2` legge anche l'etichetta
  che sta accanto al campo; il tocco che fa scattare il rifiuto non genera.
- ⚠️ Un passo falso mio: non avevo lanciato `run-kpi` sulla copia, e una
  prova di ieri (le «tre scritture del ritardo») è caduta sul giro. Aggiornata
  alla forma nuova e provata contro tre difetti rimessi (3 su 3).
- Banco nuovo `genesi-pannello-3d-limiti` (9 asserzioni; controprova 3/3
  iniezioni, 2/2 righe mirate). Giro `node`: 47 comandi, 4589 asserzioni.
  Vicini: 10 su 10. Sulla copia: `interi-superfici --solo=genesi` 31/31.
- Numeri: 514 esecuzioni del browser da 236 file; prove senza rete 3.804;
  pagina 162 funzioni (tabella del cantiere aggiornata: 25/47/24/21/45,
  estraibili 56).
- Spazzata sul commit 183d5c1b: 75 banchi su 75 a zero.

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–40.

## Prossimo passo atomico
1. Spazzata dei banchi `genesi-*` sul commit di questa unità (`wt78`, 76 banchi).
2. La «Legge di sito» (`#sitoModal`) usata davvero: tre referti a mano
   (distanza, carica, PPV — con la virgola, fuori limite, vuoti), poi
   «Esporta referti» e file aperto.
3. La «Signature-hole» (`#sigModal`): che cosa dice senza un file, e con un
   CSV di tre righe scritto a mano (leggere PRIMA la destrutturazione del suo
   lettore, per non indovinare le colonne).
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
