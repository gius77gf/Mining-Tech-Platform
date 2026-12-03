# Checkpoint — 2026-11-29T11:52:53Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
6743e89d

## Completato
**Estetica dello sparo, quinta parte: il cumulo rispetta il suo angolo di riposo.** In `buildSim` ogni sasso
posava il volume su 3×3 celle e poi tre passate fisse di travaso: a fine sparo il 19 / 22 / 30 % (Piena / Media /
Base) delle coppie di celle vicine restava oltre i 37° di `CAL.muckpile.angoloRiposoDeg`, fino a 74–79° (in Base,
sul telefono, punte di montagna). Ora ogni sasso VERSA il suo volume come un mucchio a cima tonda (D0 = 3 celle,
1,5 m) con fianchi che tendono ai 37° senza superarli; superficie = max(vecchia, mucchio), vertice dal riempimento a
livelli (con allargamento di Amax se il campionamento a 0,5 m o il bordo ne tagliano un pezzo). 0 coppie oltre in
tutte e tre le qualità, volume 3528 m³ invariato, stessi punti d'atterraggio. Eventi del cumulo: uno ogni 3 cm di
crescita per cella + l'ultimo velo, poi ordinati per tempo.

Provato e SCARTATO con la misura: ripetere il travaso finché converge (tetto 60: ≤0,9 % oltre ma 429 ms in Piena;
coda di lavoro: 13–18 milioni di visite, 0,6–0,9 s; a lotti di 8/32 sassi: 0,4–0,5 s). Un primo tentativo a coda
NON convergeva: `hgt` è Float32 e dopo un travaso la differenza resta sopra la soglia di un arrotondamento (le celle
si passano briciole per sempre) — e chi dà materiale si abbassa, quindi anche i suoi vicini vanno rimessi in coda.
Vincolo trovato da run-kpi (G23): nella pagina non si scrive `new Float64Array` — usato Float32Array.

Strumento `genesi-scatti-sparo.mjs`: opzione `--qualita=Piena|Media|Base`.
Banco `genesi-sparo-cumulo-polvere`: **15** prove, controprova **12** iniezioni, 11 righe mirate; il getter
`__genesi.scena3d` porta `cumulo.pendenzaMax / oltreRiposo / coppie`.

## Verifiche
- sul vero: sintassi-pagine 34/0, run-kpi 3305/0, giro-node 47 comandi a posto, 0 caduti;
- banco sano 15/0; controprova OK (12/12 iniezioni, 11/11 righe); l'iniezione del deposito vecchio DA SOLA ridà
  19 / 22,4 / 29,8 % e 73,9 / 75,1 / 79,4°: la prova nuova cade per il motivo giusto;
- scatti guardati: Base telefono a 16 s (prima punte, ora cumulo morbido), Piena da terra e laterale a 3,5 s / 16 s.

## Prossimo passo atomico
1. Dopo il push: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` (copia del committato, sane e
   controprove) e leggere l'USCITA delle controprove dei vicini del 3D.
2. Mostrare al fondatore prima/dopo: `<scratch>/est/p13/Base-tel-c0-t16000.png` (prima) contro
   `<scratch>/est/p16/Bd3-tel-c0-t16000.png` (dopo), e `p14/Piena-pc-c0-t16000.png` contro
   `p16/d3-pc-c0-t16000.png`.
3. Estetica, sesta parte da scegliere sugli scatti: ombra di contatto sotto il cumulo e i sassi a terra (misurare
   prima `castShadow/receiveShadow`); le ombre erano già state provate e scartate per costo — rileggere quel
   checkpoint prima di ripartire.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
