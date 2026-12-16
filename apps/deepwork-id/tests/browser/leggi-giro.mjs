/* ⚠️ NON VA IN npm test: non prova niente, LEGGE il registro di un giro del
   browser già fatto. È uno strumento di lettura, non un controllo.

   ⛔ PERCHÉ ESISTE, ED È UNA STORIA GIÀ PAGATA DUE VOLTE IN DUE ORE (07/08).
   Un giro completo produce cinquemila righe, e dentro ci sono **due specie di
   rosso** che nel registro si scrivono uguali: il rosso di un banco che ha
   trovato un difetto, e il rosso **voluto** di una controprova, dove un KO è
   il banco che funziona. Quel giorno:
   1. ho letto «26 passati, 10 falliti» e ho aperto un cantiere su **dieci
      difetti che non esistevano** — era una controprova, e centosessanta righe
      più su la passata sana diceva «36 passati, 0 falliti» con la stessa
      identica frase;
   2. il setaccio scritto per non rifarlo ha sbagliato **due volte di seguito**:
      cercava le intestazioni con `^════`, che combacia anche con le
      **sotto**intestazioni a sei uguali (`══════ core ══════`), e riconosceva
      la controprova dalla **parola**, mentre due passate su quattro di
      `contrasto` si chiamano «non accusa chi pulsa» e «le classi mai comparse».
   La cura, già applicata a `tutti.mjs`, è che **il registro lo dica**: il
   runner sa quale passata è una controprova — è il quarto posto della tupla in
   `BANCHI` — e adesso lo scrive nell'intestazione. Questo file **legge quella
   dichiarazione**, non le parole: è la stessa regola, «un dato che il
   programma ha in mano non si indovina dal testo».

   ⛔ E L'ORDINE NON SI NEGOZIA: prima le righe «NON HO GUARDATO», poi i KO.
   Un rosso lo si vede; un «0 su 68» in fondo a una pagina di verde no — e per
   mesi il banco delle modali ha dichiarato di non aver aperto nessuna modale
   del core senza che nessuno lo leggesse. Un conteggio basso di violazioni va
   diviso per i soggetti che il banco ha **potuto** vedere.

   Uso:  node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro.txt>
         node apps/deepwork-id/tests/browser/leggi-giro.mjs --controprova     */

import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

/* L'intestazione di una passata: OTTO uguali, non sei. La differenza è la
   ragione per cui il primo setaccio lasciò passare sessanta KO voluti. */
const INTESTAZIONE = /^════════ (.+?) ════════\s*$/;
const DICHIARA_CONTROPROVA = /CONTROPROVA: qui sotto il rosso è quello VOLUTO/;
/* ⛔ E LA CHIUSURA, che è la metà che mancava — misurata l'08/08 su un registro
   vero. La dichiarazione era un'etichetta su UNA riga, e un banco che stampa
   una PROPRIA intestazione a otto uguali apriva qui una sezione nuova, non
   coperta: i suoi KO **voluti** tornavano a leggersi come difetti veri.
   Successo su `struttura di Genesi · controprova`, che dichiarava, e poi il
   banco apriva «Genesi: la struttura è quella del core? · controprova» —
   quattordici KO voluti finiti fra i veri, cioè esattamente il cantiere-fantasma
   che questo file esiste per impedire. La cura del 07/08 valeva solo per i
   banchi che non si intestano da sé.
   Adesso `tutti.mjs` chiude la dichiarazione, e qui la si legge come un
   INTERVALLO: ogni sezione aperta fra l'apertura e la chiusura eredita il
   flag. ⚠️ Si eredita solo DENTRO l'intervallo: fuori, una sezione nuova
   riparte da zero — se no la prima controprova del giro dipingerebbe di
   «voluto» tutto quello che viene dopo, che è il difetto opposto e peggiore. */
const FINE_CONTROPROVA = /FINE CONTROPROVA/;
/* ⛔ IL RIEPILOGO FINALE È UNA RIPETIZIONE, E CONTARLO GONFIA I DIFETTI DI
   QUATTRO VOLTE. Misurato l'08/08 su un registro vero: «KO veri: 47», di cui
   **37** erano le righe del riepilogo di `tutti.mjs` — un rigo per passata, cioè
   lo stesso rosso già stampato più su. E fra quelle 37 c'erano le controprove,
   il cui rosso è VOLUTO: la loro dichiarazione vale nell'intervallo della
   passata, non in fondo al registro, quindi qui rientravano tutte dalla
   finestra. Il numero che questo file esiste per rendere leggibile era il più
   sbagliato di tutti.
   Si legge la DICHIARAZIONE che il runner stampa, non la parola «RIEPILOGO»:
   è la lezione già pagata due volte (la controprova riconosciuta dal nome, le
   sotto-intestazioni a sei uguali). ⚠️ Il ripiego sul nome resta, dichiarato,
   perché i registri scritti PRIMA di questa riga non hanno la dichiarazione e
   sono esattamente quelli che si riaprono per capire com'è andata: senza
   ripiego, un giro vecchio continuerebbe a contare 47 dove sono 10. */
const DICHIARA_RIPETIZIONE = /RIPETIZIONE: qui sotto NON ci sono difetti nuovi/;
const NOME_RIEPILOGO = /^RIEPILOGO$/;
/* «non ho guardato», in tutte le forme che i banchi usano davvero */
const NON_GUARDATO = /NON RAGGIUNTE|non ho guardato|\b0 su \d+|mai comparse|solo elencate|non misurat|salt(at|o)\b|dichiarat[oe] fuori/i;
/* ⛔ 15/12 — «0 scene NON raggiunte» è un conto a ZERO, non una dichiarazione di cecità: `frasi-da-uno-flotta-sentinella`
   lo stampa in fondo a ogni passata sana, e la frase veniva elencata fra «quello che il giro non ha guardato» — cioè
   la sezione che si legge per prima segnalava un banco che aveva guardato tutto. Lo zero si toglie prima di chiedere. */
const ZERO_NON = /(^|[^\d.,])0 [^\d·|]{0,40}?(NON RAGGIUNTE|non misurat\w*)/gi;
const nonGuardato = (r) => NON_GUARDATO.test(String(r).replace(ZERO_NON, '$1'));
const KO = /^\s*(✗|KO\b)/;
/* ⛔ E LA RIPETIZIONE ESISTE ANCHE UN PIANO PIÙ SOTTO. Il lettore già toglie il
   `RIEPILOGO` del runner, perché ricapitola rosso già stampato. Ma **anche i
   banchi ricapitolano**: chiudono con `✗ 65 verifiche passate, 4 fallite`, che
   comincia con una crocetta e quindi finiva fra i difetti — un quindicesimo KO
   che erano i quattro di due righe più su, ricontati.
   ⚠️ È la stessa lezione già pagata quattro volte su questo registro, e la
   parte che vale è la domanda: **quando si scrive uno strumento per non farsi
   ingannare da un registro, si chiede subito CHI ALTRO scrive in quel
   registro.** Qui la risposta mancante non era il runner: erano i banchi. */
const CONTO_DEL_BANCO = /^\s*✗\s*\d+\s+verifiche passate,\s*\d+\s+fallite/;
/* ⛔ 09/12 — UNA PASSATA CHE MUORE ALL'AVVIO NON HA KO E NON DICE «NON HO GUARDATO»: DICE UN ERRORE DI NODE.
   Misurato su un giro breve: due passate del «Tocco» si sono fermate a `listen EADDRINUSE` (la porta del banco era
   presa da un lancio a mano dello stesso banco) e il lettore rispondeva «nessuna riga: nessun banco ha dichiarato di
   non aver guardato qualcosa» e «nessun KO nelle passate sane» — vero alla lettera, e quelle due passate NON AVEVANO
   GUARDATO NIENTE. Il runner le contava «da guardare»; il lettore non diceva perché. Si riconosce l'errore che Node
   stampa a colonna zero (`Error: …`, `TypeError: …`), non dentro le righe dei banchi, che sono rientrate. */
/* ⛔ 15/12 — UNA CONTROPROVA CHE NON SA FALLIRE NON È ROSSO VOLUTO: È UN BANCO NON PROVATO. Il lettore metteva tutto il
   rosso dentro una controprova fra i «voluti», compreso il VERDETTO della controprova stessa. Misurato sui tre giri del
   14-15/12: tre controprove dicevano «non distingue» o «non ha trovato il suo pezzo» (iniezioni rimaste nella pagina
   dopo che il codice era salito nel modulo, e una scaduta dal 10/12), e il lettore rispondeva «0 KO veri, 0 righe
   "non ho guardato"». Le forme sono quelle che i banchi stampano davvero (contate su tutti i file del banco); sui tre
   registri veri questa riga prende le quattro righe vere e nessun'altra. */
const CONTROPROVA_CIECA = /^\s*(?:✗|⛔)\s*(?:LA )?CONTROPROVA (?:FALLITA|NON VALIDA|NON RIUSCITA|INERTE|A VUOTO|MUTA|NON CADE)|^\s*✗ coi difetti rimessi il banco non distingue|non hanno trovato il loro pezzo|non ha trovato il suo pezzo/;
const ERRORE_DI_NODE = /^(?:[A-Z][A-Za-z]*)?Error(?: \[[A-Z_]+\])?: /;
/* Il commit che il giro ATTESTA: `tutti.mjs` lo scrive nella prima riga, perché
   serve una copia immobile del committato per misurare. */
const ATTESTA = /gira(?:ndo)? su una COPIA di ([0-9a-f]{7,40})\b/;

export function leggiGiro(testo) {
  const righe = testo.split("\n");
  const sezioni = [];
  let corrente = null;
  let dentroControprova = false;   // l'intervallo fra la dichiarazione e la sua chiusura
  for (const r of righe) {
    const m = INTESTAZIONE.exec(r);
    if (m) {
      corrente = { nome: m[1], controprova: dentroControprova, ripetizione: NOME_RIEPILOGO.test(m[1]), ko: [], ciechi: [], errore: null };
      sezioni.push(corrente); continue;
    }
    /* la chiusura si legge ANCHE senza una sezione aperta: è il runner a
       stamparla, e vale comunque da qui in giù */
    if (FINE_CONTROPROVA.test(r)) { dentroControprova = false; continue; }
    if (!corrente) continue;
    /* la dichiarazione arriva SUBITO dopo l'intestazione */
    if (DICHIARA_CONTROPROVA.test(r)) { corrente.controprova = true; dentroControprova = true; continue; }
    if (DICHIARA_RIPETIZIONE.test(r)) { corrente.ripetizione = true; continue; }
    if (CONTROPROVA_CIECA.test(r)) (corrente.cieche = corrente.cieche || []).push(r.trim());
    if (CONTO_DEL_BANCO.test(r)) { (corrente.conti = corrente.conti || []).push(r.trim()); continue; }
    if (ERRORE_DI_NODE.test(r)) { if (!corrente.errore) corrente.errore = r.trim(); continue; }
    if (KO.test(r)) corrente.ko.push(r.trim());
    else if (nonGuardato(r)) corrente.ciechi.push(r.trim());
  }
  const uscita = /USCITA (\d+)/.exec(testo);
  /* ⛔ E QUESTO NASCE DA UN ALLARME CHE SUONAVA SEMPRE. Il lettore diceva «il
     registro è tronco, il giro non è arrivato in fondo» ogni volta che non
     trovava una riga `USCITA N` — e `tutti.mjs` quella riga **non l'ha mai
     stampata**, in nessuna versione. Cioè il controllo cercava una cosa che
     non esiste, e rispondeva con la frase più allarmante che sa dire, in
     fondo a un giro finito benissimo.
     ⚠️ Un allarme che scatta sempre insegna a non guardarlo, e questo scattava
     nel verso che fa buttare via un giro da cinque ore.
     La riga di fine che il runner stampa DAVVERO è il suo conto finale
     (`N banchi a posto, M da guardare`), e da lì si sa anche se qualche
     passata è stata fermata dal limite. Il vecchio `USCITA` resta letto,
     perché se un giorno qualcuno lo stampasse è un dato più preciso: si
     preferisce quando c'è, non si pretende. */
  const fine = /^(\d+) banchi a posto, (\d+) da guardare(?:, (\d+) NON MISURATE)?/m.exec(testo);
  return {
    sezioni,
    /* «sane» = le passate i cui KO sono difetti VERI e NUOVI: né le controprove
       (rosso voluto) né il riepilogo finale (rosso già contato più su) */
    sane: sezioni.filter((s) => !s.controprova && !s.ripetizione),
    controprove: sezioni.filter((s) => s.controprova),
    ripetizioni: sezioni.filter((s) => s.ripetizione),
    uscita: uscita ? +uscita[1] : null,
    fine: fine ? { aPosto: +fine[1], daGuardare: +fine[2], nonMisurate: +(fine[3] || 0) } : null,
    nonValido: /NON VALIDO/.test(testo),
    commit: (ATTESTA.exec(testo) || [])[1] || null,
  };
}

/* ⛔ QUANTO È VECCHIO QUESTO GIRO — E PERCHÉ SENZA QUESTA RIGA SI APRE UN
   CANTIERE SU DIFETTI CHE NON ESISTONO PIÙ.
   Misurato l'08/08, e mi è successo di persona: un giro lungo cinque ore e
   mezza dichiarava cinque contrasti sotto soglia nel core e in Flotta. Erano
   VERI — al commit che il giro attesta. Ma erano stati chiusi da `5d57cbc`
   **trentotto minuti dopo** quel commit, cioè quasi cinque ore prima che io
   leggessi il registro. Stavo per riaprirli.
   Il dato c'era già: `tutti.mjs` scrive nella prima riga il commit su cui gira,
   ed è la stessa disciplina di `documenti-invecchiati.mjs` — un arretrato
   **dichiarato e misurato**. Quello che mancava era la sottrazione, che costa
   un `git rev-list`. E non basta contare i commit: contano quelli che hanno
   toccato le SUPERFICI che il giro misura (il core, le app, `shared/`) —
   altrimenti un pomeriggio di documenti fa sembrare vecchio un giro fresco.
   ⚠️ Se il commit non è nella storia (registro di un'altra macchina, o branch
   riscritto) si dichiara che non si sa, invece di stampare uno zero
   tranquillizzante: l'assenza di un dato non è un dato favorevole. */
export function etaDelGiro(commit) {
  if (!commit) return { noto: false, perche: "il registro non dichiara su quale commit ha girato" };
  const git = (c) => execSync(c, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  try { git(`git cat-file -e ${commit}^{commit}`); }
  catch { return { noto: false, perche: `il commit ${commit} non è in questa storia di git` }; }
  try {
    const tutti = git(`git rev-list --count ${commit}..HEAD`);
    /* ⛔ 16/12 — I PERCORSI SI ANCORANO ALLA RADICE (`:(top)`). Scritti nudi (`apps`, `shared`) git li legge rispetto alla
       cartella da cui si lancia il lettore: dalla cartella dei banchi — cioè da dove lo si lancia di solito — `apps` non
       esiste, il conto veniva **0**, e il lettore stampava «nessuno tocca le superfici misurate: i KO valgono ancora» su
       un giro superato da un commit che aveva cambiato proprio la pagina misurata. Misurato: 0 dalla cartella dei
       banchi, 1 dalla radice, sullo stesso commit. */
    const superfici = git(`git rev-list --count ${commit}..HEAD -- ':(top)index.html' ':(top)apps' ':(top)shared'`);
    return { noto: true, commit, dopo: +tutti, sulleSuperfici: +superfici };
  } catch (e) {
    return { noto: false, perche: "git non risponde: " + String(e.message || e).slice(0, 80) };
  }
}

if (process.argv.includes("--controprova")) {
  /* ⚠️ Le due trappole vere, non inventate: una sotto-intestazione a SEI
     uguali dentro una sezione non deve aprirne una nuova, e un KO dentro una
     controprova non deve finire fra i difetti. */
  const finto = [
    "════════ pagine vive ════════",
    "  ✓ tutto bene",
    "  ⚠️  0 su 68 modali aperte",
    "══════ core ══════",
    "  ✗ un difetto VERO dopo una sotto-intestazione",
    "════════ pagine vive · controprova ════════",
    "   ⚠️  CONTROPROVA: qui sotto il rosso è quello VOLUTO. Un KO qui è il banco che funziona.",
    "  ✗ questo rosso è voluto",
    /* ⛔ IL CASO CHE HA MORSO DAVVERO: il banco stampa una PROPRIA intestazione
       a otto uguali dentro la controprova. Prima apriva una sezione nuova non
       coperta, e i suoi KO voluti finivano fra i difetti veri. */
    "════════ pagine vive: la sua intestazione ════════",
    "  ✗ anche questo è voluto, ma sta sotto un'intestazione del BANCO",
    "   ⚠️  FINE CONTROPROVA — da qui in giù il rosso torna a essere quello VERO.",
    "════════ un banco sano dopo la controprova ════════",
    "  ✗ e QUESTO è un difetto vero",
    /* ⛔ E IL RIEPILOGO FINALE, che è una RIPETIZIONE: le sue righe sono lo
       stesso rosso già stampato sopra, controprove comprese. Contarle porta il
       conto dei difetti da 2 a 5 — sul registro vero, da 10 a 47. */
    "════════ RIEPILOGO ════════",
    "   ⚠️  RIPETIZIONE: qui sotto NON ci sono difetti nuovi — è il conto delle passate già stampate sopra.",
    "  KO  pagine vive · controprova",
    "  KO  un banco sano dopo la controprova",
    "  KO  pagine vive: la sua intestazione",
    "USCITA 0",
  ].join("\n");
  const r = leggiGiro(finto);
  const male = [];
  /* ⛔ la controprova che non sa fallire, nei due versi: il suo verdetto si raccoglie anche DENTRO l'intervallo della
     controprova (dove il resto del rosso è voluto), e una controprova riuscita non si accusa */
  const cieca = leggiGiro(["════════ un banco · controprova ════════", "   ⚠️  CONTROPROVA: qui sotto il rosso è quello VOLUTO.",
    "  KO  il difetto rimesso fa cadere questo", "  ⚠️ 1 non hanno trovato il loro pezzo: la controprova vale meno di quello che sembra",
    "✗ CONTROPROVA FALLITA: un'iniezione non ha trovato il suo pezzo", "   ⚠️  FINE CONTROPROVA — da qui in giù il rosso torna a essere quello VERO.",
    "════════ un altro · controprova ════════", "   ⚠️  CONTROPROVA: qui sotto il rosso è quello VOLUTO.", "  KO  voluto", "✔ CONTROPROVA OK: il banco cade"].join("\n"));
  if (!cieca.sezioni[0] || (cieca.sezioni[0].cieche || []).length !== 2) male.push(`controprova cieca: ${(cieca.sezioni[0] && cieca.sezioni[0].cieche || []).length} righe raccolte invece di 2`);
  if (cieca.sezioni[1] && cieca.sezioni[1].cieche) male.push("una controprova RIUSCITA è stata accusata di non saper fallire");
  if (r.sezioni.some((x) => x.cieche)) male.push("il registro finto non ha controprove cieche, e il lettore ne ha trovate");
  /* e il verdetto stampato sotto il RIEPILOGO di un banco (genesi-esito-detonazione lo fa): si raccoglie lo stesso */
  const sottoRiep = leggiGiro(["════════ esito · controprova ════════", "   ⚠️  CONTROPROVA: qui sotto il rosso è quello VOLUTO.", "  KO  l'iniezione (0/1)",
    "════════ RIEPILOGO ════════", "  8 passati, 1 falliti · 9 prove", "✗ CONTROPROVA FALLITA: un'iniezione non ha trovato il suo pezzo"].join("\n"));
  if (!sottoRiep.sezioni[1] || (sottoRiep.sezioni[1].cieche || []).length !== 1) male.push("il verdetto sotto il RIEPILOGO di un banco non è stato raccolto");
  /* ⛔ la passata morta all'avvio: niente KO, niente «non ho guardato», solo l'errore di Node a colonna zero */
  const morta = leggiGiro(["════════ il contorno assistito ════════", "node:net:1941", "Error: listen EADDRINUSE: address already in use 0.0.0.0:9788",
    "    at Server.setupListenHandle", "════════ un altro ════════", "  ok  tutto bene", "  KO  frase con Error: dentro, ma rientrata"].join("\n"));
  if (!morta.sezioni[0] || !/EADDRINUSE/.test(morta.sezioni[0].errore || "")) male.push("una passata morta all'avvio non viene riconosciuta: il suo errore non è stato raccolto");
  if (morta.sezioni[1] && morta.sezioni[1].errore) male.push("un «Error:» dentro una riga RIENTRATA di un banco è stato preso per un errore di Node");
  if (morta.sezioni[1] && morta.sezioni[1].ko.length !== 1) male.push("la riga KO rientrata che contiene «Error:» deve restare un KO");
  /* ⛔ GLI ORARI, nei TRE stati — e il terzo è quello che conta: senza le righe
     nuove il lettore deve dire «non lo so», non inventare un'ora. È il difetto
     del 09/08 (sei checkpoint con «dalle 07:55Z» invece di 06:56Z) messo sotto
     prova invece che raccontato. */
  const conFine = "Partito alle 2026-08-09T06:56:09Z (UTC).\nGiro partito alle 2026-08-09T06:56:09Z, finito alle 2026-08-09T12:30:00Z — 5h33 (UTC).";
  if (!/partito 2026-08-09T06:56:09Z, finito 2026-08-09T12:30:00Z — durato 5h33/.test(oreDelGiro(conFine)))
    male.push(`orari: il caso completo non viene letto — ${oreDelGiro(conFine)}`);
  if (!/nessuna riga di fine/.test(oreDelGiro("Partito alle 2026-08-09T06:56:09Z (UTC).")))
    male.push("orari: un giro senza riga di fine deve dirsi TRONCO, non finito");
  if (!/non lo si indovina/.test(oreDelGiro("un registro vecchio, senza orari")))
    male.push("orari: un registro senza orari deve dire «non lo so», mai inventarne uno");
  if (r.sezioni.length !== 5) male.push(`sezioni: ${r.sezioni.length} invece di 5 — la sotto-intestazione a sei uguali ne ha aperta una in più`);
  if (r.sane.length !== 2) male.push(`passate sane: ${r.sane.length} invece di 2 — il riepilogo finale è stato contato fra le sane`);
  if (r.ripetizioni.length !== 1) male.push(`riepiloghi: ${r.ripetizioni.length} invece di 1`);
  if (r.ripetizioni[0] && r.ripetizioni[0].ko.length !== 3)
    male.push(`righe del riepilogo raccolte: ${r.ripetizioni[0].ko.length} invece di 3 — vanno tenute per poterle DICHIARARE, non buttate`);
  /* ⚠️ E il ripiego sul NOME, per i registri scritti prima che la
     dichiarazione esistesse: sono quelli che si riaprono per capire com'è
     andata, e senza ripiego continuerebbero a contare 47 dove sono 10. */
  const vecchio = leggiGiro(["════════ RIEPILOGO ════════", "  KO  un banco qualunque", "USCITA 0"].join("\n"));
  if (vecchio.sane.length !== 0 || vecchio.ripetizioni.length !== 1)
    male.push("un registro SENZA la dichiarazione (scritto prima) non viene riconosciuto dal nome del riepilogo");
  if (r.controprove.length !== 2) male.push(`controprove: ${r.controprove.length} invece di 2 — l'intestazione del BANCO dentro la controprova non ha ereditato il flag`);
  /* ⛔ È ARRIVATO IN FONDO? — nei tre stati, e nasce da un allarme che suonava
     SEMPRE: il lettore pretendeva una riga `USCITA N` che `tutti.mjs` non ha
     mai stampato, quindi dichiarava «tronco» anche un giro perfettamente
     finito. Un allarme che scatta sempre insegna a non guardarlo, e questo
     scattava nel verso che fa buttare via un giro da cinque ore. */
  const finito = leggiGiro("  ok  un banco\n\n143 banchi a posto, 16 da guardare\n");
  if (!finito.fine || finito.fine.aPosto !== 143 || finito.fine.daGuardare !== 16)
    male.push(`fine: il conto finale del runner non viene letto — ${JSON.stringify(finito.fine)}`);
  const fermate = leggiGiro("143 banchi a posto, 16 da guardare, 2 NON MISURATE\n");
  if (!fermate.fine || fermate.fine.nonMisurate !== 2)
    male.push("fine: le passate fermate dal limite devono restare visibili, non sparire nel conto");
  if (leggiGiro("  ok  un banco\n  KO  un altro\n").fine !== null)
    male.push("fine: un registro TRONCO non deve dichiararsi arrivato in fondo");
  /* ⛔ e il conto FINALE DEL BANCO non è un difetto in più: è la ricapitolazione
     dei suoi, che stanno già due righe più su */
  const conConto = leggiGiro(["════════ un banco ════════",
    "  KO  primo difetto", "  KO  secondo difetto", "✗ 65 verifiche passate, 2 fallite"].join("\n"));
  if (conConto.sane[0].ko.length !== 2)
    male.push(`il conto finale del banco è stato contato fra i difetti: ${conConto.sane[0].ko.length} invece di 2`);
  if (!conConto.sane[0].conti || conConto.sane[0].conti.length !== 1)
    male.push("il conto finale del banco va TENUTO per poterlo dichiarare, non buttato via in silenzio");
  const koSani = r.sane.flatMap((s) => s.ko);
  if (koSani.length !== 2) male.push(`KO veri: ${koSani.length} invece di 2 — i voluti sono stati contati, o quello dopo la FINE è stato perso`);
  /* ⛔ e il verso opposto, che è il difetto peggiore: dopo la chiusura il rosso
     torna VERO. Ereditare per sempre dipingerebbe di «voluto» tutto il resto
     del giro, cioè nasconderebbe i difetti invece di mostrarli. */
  if (!r.sane.some((x) => x.nome === "un banco sano dopo la controprova"))
    male.push("dopo la FINE CONTROPROVA una sezione nuova deve tornare SANA");
  if (r.sane[0] && r.sane[0].ciechi.length !== 1) male.push("la riga «0 su 68» non è stata raccolta");
  /* (15/12) e un conto a zero non è cecità — ma un conto vero sì, nella stessa forma */
  const zeroNon = leggiGiro(["════════ frasi ════════", "──── 33 ok · 0 KO · 33 prove · 0 scene NON raggiunte"].join("\n"));
  if (zeroNon.sane[0].ciechi.length !== 0) male.push("«0 scene NON raggiunte» è un conto a zero, non una riga «non ho guardato»");
  const dueNon = leggiGiro(["════════ frasi ════════", "──── 31 ok · 0 KO · 31 prove · 2 scene NON raggiunte"].join("\n"));
  if (dueNon.sane[0].ciechi.length !== 1) male.push("«2 scene NON raggiunte» dev'essere raccolta fra le righe «non ho guardato»");
  if (r.uscita !== 0) male.push(`uscita: ${r.uscita}`);
  /* ⛔ E LA CONTROPROVA DELL'ETÀ, NEI TRE VERSI CHE CONTANO. Una guardia che
     dice sempre «vecchio» sarebbe rumore; una che dice sempre «fresco»
     sarebbe la cosa che è appena costata un cantiere sfiorato. */
  const conCommit = (c) => leggiGiro(`▶ Il giro sta girando su una COPIA di ${c} (il committato), non sulla cartella viva.\nUSCITA 0`).commit;
  if (conCommit("c3888fe") !== "c3888fe") male.push("il commit attestato non viene letto dalla prima riga");
  if (leggiGiro("nessuna intestazione\nUSCITA 0").commit !== null) male.push("un registro senza dichiarazione dovrebbe dare null");
  const inventato = etaDelGiro("0000000000000000000000000000000000000000");
  if (inventato.noto) male.push("un commit che non esiste dovrebbe dare «non lo so», non un numero");
  const senza = etaDelGiro(null);
  if (senza.noto) male.push("senza commit dichiarato dovrebbe dire che non lo sa");
  const testa = etaDelGiro("HEAD");
  if (!testa.noto) male.push("su HEAD dovrebbe saperlo");
  else if (testa.dopo !== 0 || testa.sulleSuperfici !== 0) male.push(`su HEAD dovrebbe dare 0 e 0, dà ${testa.dopo} e ${testa.sulleSuperfici}`);
  /* ⛔ IL VERSO CHE CONTA: un commit vecchio DEVE risultare più vecchio di uno
     recente. E la forma dell'asserzione è stata PAGATA, l'08/08, con una CI
     rossa: la prima stesura pretendeva che `HEAD~5` desse esattamente **5**, e
     in casa era vero. In CI no — **1407** — perché GitHub non prova il branch,
     prova il MERGE del branch col ramo di destinazione: da un commit di fusione
     `HEAD~5..HEAD` raccoglie anche tutto il secondo genitore. È la variante
     dell'ambiente che misura sé stesso invece del prodotto, e vale la regola di
     casa: *sotto un ambiente diverso, prima di scrivere un'asserzione su uno
     stato, si chiede che FORMA ha quello stato lì.*
     Quello che si prova adesso è una proprietà vera dappertutto, e non
     tautologica: il conto **cresce** andando indietro, e non è mai zero per un
     commit che non è HEAD. Sul numero esatto non si può dire niente di
     portatile, e dirlo lo stesso è come scriverlo a mano in un banco. */
  let uno = null, cinque = null;
  try {
    uno = etaDelGiro(execSync("git rev-parse HEAD~1", { encoding: "utf8" }).trim());
    cinque = etaDelGiro(execSync("git rev-parse HEAD~5", { encoding: "utf8" }).trim());
  } catch (e) { /* storia corta o clone superficiale: si salta, dichiarandolo */ }
  if (uno && !uno.noto) male.push("un commit vero della storia dovrebbe essere noto");
  if (uno && uno.noto && uno.dopo < 1) male.push(`un commit che non è HEAD dovrebbe dare almeno 1, dà ${uno.dopo}`);
  if (uno && cinque && uno.noto && cinque.noto && !(cinque.dopo > uno.dopo))
    male.push(`andando indietro il conto deve CRESCERE: HEAD~1 dà ${uno.dopo}, HEAD~5 dà ${cinque.dopo}`);
  if (!uno) console.log("  ⚠️  storia troppo corta (o clone superficiale): il verso «vecchio» non è stato provato");
  /* ⛔ 16/12 — E IL CONTO DELLE SUPERFICI NON DIPENDE DA DOVE SI È: il genitore dell'ultimo commit che ha toccato
     `apps/` deve risultare superato da ALMENO un commit sulle superfici, lanciato dalla cartella di questo file (dove
     `apps` relativo non c'è: è lì che il conto diceva zero). */
  try {
    const radice = execSync("git rev-parse --show-toplevel", { encoding: "utf8" }).trim();
    const ultimo = execSync("git log -1 --format=%H -- apps", { encoding: "utf8", cwd: radice }).trim();
    const prima = ultimo ? execSync(`git rev-parse ${ultimo}~1`, { encoding: "utf8", cwd: radice }).trim() : "";
    const dove = process.cwd(); process.chdir(fileURLToPath(new URL(".", import.meta.url)));
    const da = prima ? etaDelGiro(prima) : null; process.chdir(dove);
    if (da && da.noto && !(da.sulleSuperfici >= 1)) male.push(`il commit prima dell'ultimo che ha toccato apps/ dovrebbe risultare superato sulle superfici anche lanciato da qui, dà ${da.sulleSuperfici}`);
    if (!da) console.log("  ⚠️  nessun commit che tocca apps/ nella storia: il conto delle superfici non è stato provato");
  } catch (e) { console.log("  ⚠️  il conto delle superfici non è stato provato: " + String(e.message || e).slice(0, 80)); }

  console.log(male.length ? "⛔ NON DISTINGUE:\n  " + male.join("\n  ") : "controprova: il lettore separa il rosso VOLUTO da quello VERO, la sotto-intestazione non lo inganna, e l'ETÀ del giro sa dire «vecchio», «fresco» e «non lo so»");
  process.exit(male.length ? 1 : 0);
}

const file = process.argv[2];
if (!file) { console.error("uso: node leggi-giro.mjs <registro.txt>"); process.exit(2); }
const TESTO = readFileSync(file, "utf8");
const r = leggiGiro(TESTO);

/* ⛔ GLI ORARI DEL GIRO, letti dal registro e MAI indovinati. Presa dal testo e
   non dal file, così la controprova non ha bisogno di inventare un registro su
   disco — è la stessa forma di `datateNelFuturo` e di `addendiTornano`. */
export function oreDelGiro(testo) {
  const partito = /^Partito alle (\S+) \(UTC\)/m.exec(testo || "");
  const finito = /^Giro partito alle \S+, finito alle (\S+) — (\S+) \(UTC\)/m.exec(testo || "");
  if (partito && finito) return `⏱️  partito ${partito[1]}, finito ${finito[1]} — durato ${finito[2]}`;
  if (partito) return `⏱️  partito ${partito[1]} · ⚠️ nessuna riga di fine: il giro NON è arrivato in fondo, o il registro è tronco`;
  return "⏱️  ⚠️ il registro non dice quando è partito (è di prima del 09/08): non lo si indovina";
}

/* ⛔ SEZIONE 0, E VIENE PRIMA DI TUTTO: un KO vecchio si legge esattamente come
   uno nuovo, e costa un cantiere. */
const eta = etaDelGiro(r.commit);
console.log(`\n══ 0. QUANTO È VECCHIO QUESTO GIRO ══`);
/* ⛔ E L'ETÀ IN TEMPO, non solo in commit — dal 09/08. Il giro adesso stampa
   `Partito alle …` e `Giro partito … finito … Xh` (`tutti.mjs`), perché prima
   quell'ora non c'era e chi leggeva il registro la **stimava**: il 09/08 sei
   checkpoint hanno riportato «il giro è vivo dalle 07:55Z» quando era partito
   alle **06:56Z**. Un'ora di errore su un dato che il programma aveva in mano.
   ⚠️ Se le due righe non ci sono, il registro è di prima della modifica e lo si
   dice: **non si inventa un orario**, che è esattamente il difetto da cui
   nasce questa riga. */
console.log("  " + oreDelGiro(TESTO));
if (!eta.noto) {
  console.log(`  ⚠️  non lo so: ${eta.perche}.`);
  console.log("      I KO qui sotto vanno riverificati sul codice di adesso prima di toccare qualcosa.");
} else if (eta.sulleSuperfici === 0) {
  console.log(`  ✓ attesta \`${eta.commit}\` · il branch è avanti di ${eta.dopo} commit, `
    + `ma NESSUNO tocca le superfici misurate: i KO valgono ancora.`);
} else {
  console.log(`  ⛔ attesta \`${eta.commit}\` · il branch è avanti di ${eta.dopo} commit, `
    + `${eta.dopo === 1 ? "e tocca" : "di cui " + (eta.sulleSuperfici === 1 ? "uno tocca" : eta.sulleSuperfici + " toccano")} le superfici misurate (core, app, shared).`);
  console.log("      Ogni KO qui sotto è vero A QUEL COMMIT, non adesso: si riverifica prima di aprire un cantiere.");
}

console.log(`\n══ 1. QUELLO CHE IL GIRO NON HA GUARDATO — si legge PRIMA dei KO ══`);
let ciechiTot = 0;
for (const s of r.sane) for (const c of s.ciechi) { ciechiTot++; console.log(`  [${s.nome}] ${c}`); }
/* le passate morte con un errore, controprove comprese: una controprova che non è partita non ha provato niente */
for (const s of r.sezioni) if (s.errore && !s.ripetizione) { ciechiTot++; console.log(`  [${s.nome}] ⛔ si è fermata con un errore PRIMA di guardare: ${s.errore.slice(0, 160)}`); }
/* le controprove che non sanno fallire: il loro banco, in questo giro, non ha dimostrato niente */
/* ⚠️ anche dentro una sezione «RIEPILOGO»: molti banchi stampano un loro riepilogo con quel nome, e il verdetto della
   controprova sta proprio lì sotto. Il riepilogo del RUNNER non stampa verdetti di controprova (stampa «KO nome»),
   quindi qui non c'è niente da ricontare due volte; il nome mostrato è quello del banco, la sezione prima. */
r.sezioni.forEach((s, i) => { if (!s.cieche) return; const nome = NOME_RIEPILOGO.test(s.nome) && i > 0 ? r.sezioni[i - 1].nome : s.nome;
  for (const c of s.cieche) { ciechiTot++; console.log(`  [${nome}] ⛔ la controprova non sa fallire: ${c.slice(0, 160)}`); } });
if (!ciechiTot) console.log("  (nessuna riga: nessun banco ha dichiarato di non aver guardato qualcosa)");

console.log(`\n══ 2. I KO VERI — fuori le controprove (rosso voluto) e il riepilogo finale (già contato) ══`);
let koTot = 0;
for (const s of r.sane) for (const k of s.ko) { koTot++; console.log(`  [${s.nome}] ${k}`); }
if (!koTot) console.log("  (nessun KO nelle passate sane)");

console.log(`\n══ 3. IL DENOMINATORE ══`);
console.log(`  passate lette: ${r.sezioni.length} — di cui ${r.controprove.length} controprove (il loro rosso è VOLUTO), `
  + `${r.ripetizioni.length} riepiloghi finali (ripetizione) e ${r.sane.length} sane`);
console.log(`  KO veri: ${koTot} · righe «non ho guardato»: ${ciechiTot}`);
const koVoluti = r.controprove.reduce((t, s) => t + s.ko.length, 0);
console.log(`  KO voluti, tenuti fuori: ${koVoluti}`);
/* si stampa invece di sparire: un numero tolto in silenzio è un numero che
   qualcuno rimetterà, e queste righe dicono comunque QUALI passate sono cadute */
const koRipetuti = r.ripetizioni.reduce((t, s) => t + s.ko.length, 0);
if (koRipetuti) console.log(`  passate cadute, ripetute nel riepilogo finale: ${koRipetuti}`
  + `  (non sono difetti in più: sono quelli di sopra, ricontati)`);
if (r.uscita !== null) console.log(`  uscita del giro: ${r.uscita}${r.uscita === 2 ? "  ⛔ il giro si è dichiarato NON VALIDO: va rifatto" : ""}`);
else if (r.fine) console.log(`  il giro è ARRIVATO IN FONDO: ${r.fine.aPosto} banchi a posto, ${r.fine.daGuardare} da guardare`
  + (r.fine.nonMisurate ? `  ⛔ e ${r.fine.nonMisurate} NON MISURATE (fermate dal limite): un soggetto non misurato non è un soggetto a posto` : ""));
else console.log("  ⚠️  il registro non ha né una riga «USCITA» né il conto finale del runner:"
  + " il giro NON è arrivato in fondo, o il file è tronco");
if (r.nonValido) console.log("  ⛔ il registro contiene «NON VALIDO»: qualcuno ha cambiato il codice sotto al giro");
