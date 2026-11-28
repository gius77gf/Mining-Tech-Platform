# Ultimo ciclo

- **Quando**: 2026-11-28T21:48:00Z (letta da `date -u`, non predetta)
- **Commit di partenza**: e9160e53 (Genesi: «Simula questa volata» non parte
  se un foro non ha il suo tempo)
- **Cosa sto per fare**: ciclo automatico del 28/11 delle 21:45, solo Genesi.
  Il commit di partenza ha il giro `node` verde (47 comandi, 4562
  asserzioni); i 61 banchi del browser di Genesi sono stati rifatti da soli
  sulla copia di `282b906e` (61 su 61 a uscita zero), e dopo quel commit è
  cambiata la guardia sulla simulazione, verificata con nove banchi
  sull'albero di lavoro.
  Sull'albero di lavoro c'è un'unità GIÀ PROVATA e non ancora committata
  (la classe di brillabilità decisa in un posto solo, «Ø null mm» fuori dallo
  schermo, il banco nuovo `genesi-parole-del-codice`): il giro `node` ha
  preso un'iniezione scaduta di un altro banco, da riancorare prima del commit.
  Adesso, nell'ordine:
  1. riancorare l'iniezione, rifare il giro, committare quell'unità;
  2. passata di conferma dei banchi di Genesi su una copia del commit;
  3. la voce aperta «nel 3D la correzione dell'uniformità divide per un
     ritardo che può mancare» (da misurare prima);
  4. la prossima fetta di B3 (`chi-cita.mjs` prima).
- **Canarino del ciclo precedente**: `54c6345b` (28/11, ciclo delle 18:45).
