# Checkpoint — 2026-11-28T18:31:01Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
1. **Decisione 38 per il fondatore** (`docs/DECISIONI_WEEKEND.md`, sezione e riga d'indice): una sottoperforazione
   illeggibile vale zero o ferma i conti? Due regole scritte in casa si contraddicono — l'avviso all'apertura
   (`volataSenzaValori`) promette «non calcolabile», la carica automatica (`caricaForoDaGeometria`, G31) la conta
   zero di proposito, con una prova che lo pretende (52 kg invece di 58, misurato). NON toccata la carica: è una
   scelta. La voce di roadmap «la carica automatica conta zero…» lo dichiara.
2. **Le prove dei documenti usano i KPI veri**: `documenti-dimostrazione.mjs` componeva scheda e foglio di Genesi
   con KPI scritti a mano, uguali per tutte le vesti. Ora li conta `kpiVolata` col catalogo vero; aggiunti i tre casi
   dell'indice di uniformità. 190 → 196 documenti (54 di Genesi), nessun «undefined»/«NaN»/«null» a testo.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (4554).
- ⏳ i 59 banchi di Genesi sulla copia di `082f58e9` (worktree `scratchpad/wt61`, esiti in
  `scratchpad/giro61-banchi.txt`): 35 fatti, 35 a uscita zero al momento di questo checkpoint.

## Hash
Il commit di questa unità è quello che contiene questo file. Precedenti: `4c83ab47` (canarino delle 15:45, letto
alle 18:20), `082f58e9`.

## Prossimo passo atomico
1. Leggere `scratchpad/giro61-banchi.txt` quando arriva a 59: attesi tutti a uscita zero. Se ne cade uno:
   rilanciarlo da solo sulla stessa copia, poi bisezione fra `6363e85a`, `c9ee59c8`, `0aefcff4`, `082f58e9`.
2. «Un prezzo non scritto costa zero» (voce aperta): misurare NEL BROWSER — campo del prezzo della perforazione
   svuotato → che cosa dice la scheda dei costi, il CSV, il foglio — e scriverla come decisione 39 se è una scelta
   (zero è anche un prezzo legittimo), senza implementarla.
3. La ragione sbagliata della carica automatica: con diametro o borraggio illeggibili e `kgAuto` acceso i lettori
   dicono «la carica per foro non è un numero leggibile… Reimposta la carica» — ma la carica è automatica, e a
   mancare è un altro campo. Partire da `caricaSenzaConto`/`fragSenzaConto`/`micSenzaConto` e da dove la pagina
   chiama `deriveCharge`.
4. B3: il prossimo corpo grosso della pagina (`chi-cita.mjs` prima di spostare).

## Blocchi
Nessuno nuovo. Ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37 e ora 38.
