// Parser di nuvole di punti / mesh per il visualizzatore Genesi (nuvola-poc.html).
// Estratti in un modulo a parte per: (a) essere testabili in CI (funzioni PURE,
// niente DOM: usano solo TextDecoder/DataView, disponibili anche in Node); (b)
// essere riusabili dal passo 3 (aggancio del fronte al motore volata di genesi.html).
// Contengono i 3 fix della revisione serale 22/07: downsample XYZ, precisione UTM
// (centraggio a valle, qui restano coordinate grezze), pre-shift OBJ.

import { numIt } from '../../shared/deepwork-id-client/dw-shell.js';
import { gnum } from './genesi-formato.js';

export const MAXPTS = 700000;   // cap punti resi: sopra, si fa downsample (browser)

/* ⛔ IL TESTO DI UN FILE, DA DOVUNQUE VENGA — una regola, un posto: la usano il visore dei rilievi (`nuvola-lettore.js`) e
   ogni importazione CSV di Genesi (`testoDelFile` in `genesi-data.js` è questa stessa funzione).
   · 18/12 — un CSV salvato da Excel o LibreOffice con la codifica di Windows (1252) arrivava coi nomi storpiati: si prova
     UTF-8 in modo RIGOROSO, e solo se fallisce si legge come Windows-1252.
   · 19/12 — e un file in UNICODE (UTF-16) non si leggeva affatto: è quello che scrive Excel con «Testo Unicode (*.txt)» e
     LibreOffice con la codifica «Unicode» (misurato: `FF FE` in testa, poi due byte per carattere). Letto come UTF-8 falliva,
     come 1252 diventava un testo con un carattere nullo fra ogni lettera: il visore diceva 0 punti, la legge di sito
     accettava colonne coi nomi pieni di caratteri nulli. La marca in testa (`FF FE` o `FE FF`) lo dice senza indovinare;
     senza marca non si indovina. La marca UTF-8 (`EF BB BF`) la toglie già il decodificatore. */
export function testoDaByte(buf) {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf || new ArrayBuffer(0));
  if (b.length >= 2 && b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b.subarray(2));
  if (b.length >= 2 && b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b.subarray(2));
  try { return new TextDecoder('utf-8', { fatal: true }).decode(b); }
  catch (e) { return new TextDecoder('windows-1252').decode(b); }
}

// ---- Parser XYZ / TXT: righe "x y z [r g b]" separate da spazio, virgola o ';' ----
/* ⛔ 19/12 — IL PASSO DEL FILE: quanto finemente un file SCRIVE le coordinate. Trovato aprendo nel visore file scritti da
   altri programmi: Open3D scrive il PLY in testo a SEI cifre significative, e a coordinate UTM «4.50005e+06» vuol dire
   passi di 10 m sul nord; un GLB coi vertici già in UTM li tiene in virgola mobile a 32 bit, e a cinque milioni di metri
   il passo è di mezzo metro (misurato: 5 valori diversi su 1.785 vertici). Il visore diceva «metri reali» lo stesso.
   Non si ripara (quello che il file non ha non si inventa): si DICHIARA, come ogni misura incerta in questa casa. */
/* il passo di UN numero scritto in testo: 10^(esponente − decimali). «5.01235e+06» → 10; «512346» → 1; «312.537» →
   0,001; la virgola decimale vale come il punto. Un token che non è un numero → null. */
export function passoDelNumero(t) {
  const m = /^[+-]?(\d*)(?:[.,](\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(t == null ? "" : t).trim());
  if (!m || (!m[1] && !m[2])) return null;
  return Math.pow(10, (m[3] ? +m[3] : 0) - (m[2] ? m[2].length : 0));
}
/* il passo di un numero tenuto in virgola mobile a 32 bit vicino a v (lo scarto fra v e il successivo rappresentabile) */
export function passoFloat32(v) {
  const a = Math.abs(v);
  if (!(a > 0) || !Number.isFinite(a)) return 0;
  return Math.pow(2, Math.floor(Math.log2(a)) - 23);
}
/* il passo più grosso fra i tre assi e il suo asse ({ passo, asse }), o null se nessun asse supera i 10 cm: è la soglia
   sotto la quale Genesi non dice niente, e la usano TUTTI — riquadro, volume, ritaglio esportato, Home (una soglia, un
   posto: fino al 19/12 sera era scritta tre volte).
   ⏱️ 19/12, sera — era 1 cm, ed era troppo bassa: il giro 52 l'ha presa in `genesi-visore-ritaglio`, dove una griglia di
   prova scritta con numeri corti («9.5», «0.2») riceveva «il rilievo d'origine distingue solo passi di 10 cm». Vero alla
   lettera, e rumore: un rilievo da drone non è più preciso di qualche centimetro, e un file di valori tondi non è un file
   troncato. Sopra i 10 cm il difetto conta davvero (i 10 m di Open3D e CloudCompare, il mezzo metro dei GLB in UTM);
   sui campioni scritti da altri programmi le due soglie danno lo stesso elenco (misurato). */
export function passoMassimo(passo) {
  if (!Array.isArray(passo)) return null;
  let p = 0, asse = -1;
  passo.forEach((v, i) => { if (Number.isFinite(v) && v > p) { p = v; asse = i; } });
  return p > 0.1 ? { passo: p, asse } : null;
}
/* un passo in metri scritto per chi legge: «10 m», «0,5 m», «3,1 cm» */
export function passoInMisura(p) {
  if (!Number.isFinite(p) || !(p > 0)) return null;
  return p >= 1 ? p.toLocaleString("it-IT", { maximumFractionDigits: 0, useGrouping: true }) + " m"
    : p >= 0.1 ? p.toLocaleString("it-IT", { maximumFractionDigits: 2, useGrouping: false }) + " m"
    : (p * 100).toLocaleString("it-IT", { maximumFractionDigits: 1, useGrouping: false }) + " cm";
}
/* il passo più grosso fra i tre assi, a parole — o null fino a 10 cm (`passoMassimo`). `passo` è [x, y, z] in metri, `come` dice perché: «testo» (cifre scritte), «float32» o «scala» (LAS). */
export function passoAParole(passo, come) {
  const pm = passoMassimo(passo);
  if (!pm) return null;
  const p = pm.passo, asse = pm.asse, quanto = passoInMisura(p);
  const perche = come === "float32" ? "le coordinate sono in precisione singola (32 bit), e a quella distanza dall’origine non si scende sotto quel passo"
    : come === "scala" ? "il file arrotonda le coordinate alla sua scala"
    : "le coordinate sono scritte con poche cifre";
  return "il file distingue solo passi di " + quanto + " (asse " + "XYZ"[asse] + " del file): " + perche + ". Forme e volumi più fini di così qui non si vedono — riesporta il rilievo con più cifre, o con lo spostamento a parte";
}
/* il passo dei vertici di un modello già caricato (three.js): le posizioni tenute a 32 bit, guardate PRIMA dei nodi — un
   GLB con lo spostamento nel nodo resta fine, uno coi vertici già in UTM no. Restituisce [x, y, z] o null se nessuna
   posizione è a 32 bit. `getX/getY/getZ` e non `array[i]`: un GLB può tenere le posizioni intrecciate con altri dati.
   La usano il visore e il «Fronte 3D»: una regola, un posto. */
export function passoDeiVertici(gruppo) {
  const m = [0, 0, 0]; let trovato = false;
  if (gruppo && typeof gruppo.traverse === "function") gruppo.traverse((o) => {
    const a = o && o.isMesh && o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    if (!a || !(a.array instanceof Float32Array)) return;
    trovato = true;
    for (let i = 0; i < a.count; i++) { const v = [Math.abs(a.getX(i)), Math.abs(a.getY(i)), Math.abs(a.getZ(i))]; for (let k = 0; k < 3; k++) if (v[k] > m[k]) m[k] = v[k]; }
  });
  return trovato ? m.map(passoFloat32) : null;
}
/* ⛔ 19/12 — UN MODELLO LUNGO DECINE DI CHILOMETRI È UN MODELLO IN MILLIMETRI. Trovato con la parete di trimesh esportata in
   millimetri (come la scrivono molti programmi di disegno): il visore diceva «42.000,0 × 2.034,1 × 11.500,0 m ·
   georeferenziate (UTM) → metri reali» — perché il suo centro sta oltre 10.000, come in UTM — e «Fronte 3D» dava la colpa
   all'asse. Nessun rilievo di cava arriva a 10 km; i file non dicono l'unità, quindi non si indovina: si dice, con le due
   letture più probabili. `lunghezza` è la dimensione più grande del modello, nelle unità del file. */
export function misuraDaControllare(lunghezza) {
  if (!(lunghezza > 10000)) return null;
  return "il modello è lungo " + gnum(lunghezza, 0) + " unità, e nessun rilievo di cava arriva a 10 km: se il file è in millimetri sono "
    + gnum(lunghezza / 1000, 1) + " m, se in centimetri " + gnum(lunghezza / 100, 0) + " m — riesportalo in metri";
}
/* ⛔ 19/12 — UNA TERZA COLONNA CHE NON PUÒ ESSERE UNA QUOTA. Un file di punti SENZA intestazione non dice l'ordine delle
   colonne: il PNEZD dei programmi di topografia (numero del punto, nord, est, quota, descrizione) letto come x, y, z mette
   il numero del punto in X e l'EST in Z — e si apre senza un errore, come una parete alta mezzo milione di metri. Non si
   indovina l'ordine; si dice quando la terza colonna vale più di 10.000 m (nessuna quota sulla Terra ci arriva), con il
   valore tipico (la mediana di un campione) e il rimedio. `pos` è [x, y, z, …] come lo restituiscono i lettori. */
export function ordineDaControllare(pos, { conNomi = false, gltf = false } = {}) {
  if (!pos || pos.length < 3) return null;
  const n = Math.floor(pos.length / 3), passo = Math.max(1, Math.floor(n / 500)), zs = [];
  for (let i = 0; i < n; i += passo) { const z = pos[i * 3 + 2]; if (Number.isFinite(z)) zs.push(Math.abs(z)); }
  if (!zs.length) return null;
  zs.sort((a, b) => a - b);
  const tipica = zs[Math.floor(zs.length / 2)];
  if (!(tipica > 10000)) return null;
  /* ⏱️ 19/12, sera — con gli assi NOMINATI (un PLY, un testo con la riga X/Y/Z) l'ordine non è in dubbio: una Z da milioni
     vuol dire che il file tiene l'alto su un altro asse (Y in alto, come i modelli 3D e il glTF). Trovato col PLY di
     CloudCompare costruito da una parete Y-in-alto: la frase sul PNEZD lì non c'entrava. */
  /* ⏱️ 19/12, mattina — e un glTF ha la regola opposta: la sua specifica vuole Y in alto, e il visore lo raddrizza. Una «quota»
     da milioni lì vuol dire un file scritto con Z in alto contro la regola (Open3D lo fa: `campioni/mesh-da-open3d/utm.glb`).
     In tutt'e due i casi il modello si vede coricato: lo si dice, perché a guardarlo una parete sdraiata sembra un piazzale. */
  if (gltf) return "la coordinata Y vale circa " + gnum(tipica, 0) + " m: non è una quota. Il glTF tiene l’alto su Y (lo vuole la "
    + "sua specifica) e questo file è scritto con Z in alto, quindi qui si vede coricato: riesportalo con Y in alto";
  if (conNomi) return "la coordinata Z vale circa " + gnum(tipica, 0) + " m: non è una quota. Il file tiene l’alto su un altro asse "
    + "(Y in alto, come i modelli 3D), e qui si vede coricato: riesportalo con Z in alto";
  return "la terza colonna vale circa " + gnum(tipica, 0) + " m: non è una quota. Se il file è nell’ordine punto, nord, est, quota "
    + "(il PNEZD dei programmi di topografia), aggiungigli in cima la riga dei nomi — Punto, Nord, Est, Quota — e Genesi lo legge giusto";
}
const _CAMPIONE_PASSO = 2000;
const _passoFinito = (p) => (p.every(Number.isFinite) ? p : null);   // righe guardate per il passo: con cifre di comodo un numero «pieno» compare subito

export function parseXYZ(txt, maxpts = MAXPTS, opz = {}) {
  /* ⛔ 16/12 — UNA NUVOLA DA DRONE NON DEVE CHIUDERE LA SCHEDA DEL TELEFONO. Fino a qui il testo si spezzava in un elenco
     di righe (`txt.split`) e i punti si accumulavano in liste generiche, e solo alla fine si sfoltiva a `maxpts`.
     Misurato su una nuvola da 5 milioni di punti (165 MB di testo, quello che esce da un rilievo con drone): servivano
     circa 700 MB di memoria — con un tetto di 600 MB, come su un telefono comune, la lettura MORIVA («heap out of
     memory»). Adesso le righe si leggono una alla volta senza elenco, e i numeri stanno in vettori compatti che
     raddoppiano quando serve: la stessa nuvola si legge con 300 MB, e un quarto più in fretta (6,6 s contro 8,6 sul
     computer del contenitore). Il risultato è IDENTICO, punto per punto e colore per colore: confrontato su 324
     combinazioni (intestazioni, punto e virgola di Excel, .pts di Leica, colori misti, righe rotte, a capo di Windows,
     tre tetti di punti). Le liste restituite restano liste normali, come prima. */
  let cap = 1 << 16, n = 0;
  let pos = new Float64Array(cap * 3), col = new Float64Array(cap * 3), colOk = new Uint8Array(cap);
  const cresci = () => { cap *= 2; const p2 = new Float64Array(cap * 3); p2.set(pos); pos = p2;
    const c2 = new Float64Array(cap * 3); c2.set(col); col = c2; const o2 = new Uint8Array(cap); o2.set(colOk); colOk = o2; };
  let hasCol = false;
  /* ⛔ 11/12 — LE NORMALI NON SONO UN COLORE. CloudCompare, con le impostazioni di partenza, scrive le colonne nell'ordine
     X Y Z, colori, campi scalari, normali, separate da uno spazio e SENZA intestazione (letto nel suo sorgente:
     `research_notes/Formati dei rilievi/cloudcompare_ascii.md`). Una nuvola senza colori ma con le normali arriva quindi
     come «x y z nx ny nz»: qui le tre normali (fra -1 e 1) diventavano il colore, diviso per 255 — una nuvola quasi
     nera, con la scala per quota spenta. Due difese:
     1. se il file ha un'intestazione (`//X,Y,Z,R,G,B,Nx,Ny,Nz` di CloudCompare, o «X;Y;Z» in prima riga) si legge
        DA LEI dove stanno le coordinate e il colore (R/RED…, o Rf/Gf/Bf in 0…1); senza nomi di colore, niente colore;
     2. senza intestazione il colore si accetta solo se TUTTI i valori di colore stanno fra 0 e 255 e almeno uno supera 1:
        un negativo, un'intensità fuori scala o tre numeri tutti sotto l'uno (normali che guardano in su sono
        indistinguibili da un colore in 0…1) non sono un colore sicuro, e allora vince la scala per quota. */
  let mappa = null, illeggibili = 0;
  const passo = [Infinity, Infinity, Infinity];   // il passo del file per asse (sopra, `passoDelNumero`)
  const celle = (s) => (/\s/.test(s) ? s.split(/\s+/) : s.includes(';') ? s.split(';') : s.split(/,+/));
  for (let a = 0, L = txt.length; a <= L; ) {
    let e = txt.indexOf('\n', a); if (e < 0) e = L;
    const s = txt.slice(a, e).trim(); a = e + 1; if (!s || s[0] === '#') continue;
    if (!mappa && !n) {
      /* ⛔ 19/12 — L'INTESTAZIONE SI SPEZZA SUL SUO SEPARATORE, e i nomi del TOPOGRAFO valgono quanto X/Y/Z. Un CSV di punti
         esportato da una stazione o da un programma di topografia scrive «Punto, Nord, Est, Quota, Descrizione» (il PNEZD
         di Civil 3D: numero del punto, nord, est, quota, descrizione — documentazione Autodesk, letta nei risultati di
         ricerca). Prima: l'intestazione si riconosceva solo con X/Y/Z, e «X, Y, Z» (con lo spazio dopo la virgola) nemmeno
         quella; i punti si leggevano per posizione, cioè il NUMERO del punto diventava la X — senza un errore. Adesso: X/Y/Z
         se ci sono; se no est/nord/quota coi loro nomi (italiani e inglesi); e il separatore dell'intestazione vale per
         tutte le righe, così una descrizione con gli spazi («Ciglio fronte») non spezza la riga. */
      const testa = s.replace(/^\/\//, '').trim();
      const sepTesta = testa.includes(';') ? ';' : testa.includes(',') ? ',' : null;
      const nomi = (sepTesta ? testa.split(sepTesta) : celle(testa)).map((t) => t.trim().toUpperCase());
      const norm = nomi.map((t) => t.replace(/\s*[([].*$/, '').replace(/[^A-Z0-9]/g, ''));
      if (nomi.length >= 3 && !isFinite(numIt(nomi[0]))) {
        const i = (...n) => nomi.findIndex((x) => n.includes(x));
        const j = (...n) => norm.findIndex((x) => n.includes(x));
        const m = { x: i('X'), y: i('Y'), z: i('Z'), r: i('R', 'RED'), g: i('G', 'GREEN'), b: i('B', 'BLUE'), fr: i('RF'), fg: i('GF'), fb: i('BF') };
        if (!(m.x >= 0 && m.y >= 0 && m.z >= 0)) {
          const e = j('E', 'EST', 'EAST', 'EASTING'), nn = j('N', 'NORD', 'NORTH', 'NORTHING'), q = j('Z', 'QUOTA', 'H', 'ELEVATION', 'ELEV', 'ELEVAZIONE', 'ALTITUDINE', 'ALTITUDE');
          if (e >= 0 && nn >= 0 && q >= 0) { m.x = e; m.y = nn; m.z = q; }
        }
        if (m.x >= 0 && m.y >= 0 && m.z >= 0) {
          m.sep = sepTesta;
          m.float = m.r < 0 && m.fr >= 0 && m.fg >= 0 && m.fb >= 0;
          if (m.float) { m.r = m.fr; m.g = m.fg; m.b = m.fb; }
          mappa = m; continue;
        }
      }
    }
    /* ⛔ 19/09, dal quarto giro di deep-pass QA: se la riga ha già spazi che
       separano i campi, la virgola DENTRO un token è un decimale italiano
       ("12,345" = 12,345 m, non "12" e "345"), non un separatore — trattarla
       come tale spaccava ogni coordinata in due e mescolava i pezzi con quelli
       del colore, senza un solo errore a schermo. Si spacca sullo spazio e si
       legge ogni token con `numIt` (che sa sia il punto sia la virgola). Solo
       quando la riga NON ha nessuno spazio (un CSV puro "12,34,56" o
       "12;34;56") la virgola/il punto e virgola tornano a fare da separatore
       di campo, com'era già provato dai test — lì i valori restano interi
       e `Number` non ambiguo. */
    /* ⛔ 11/12 — IL CSV DI EXCEL IN ITALIANO: «12,5;34,2;5,1». Excel con le impostazioni italiane separa le colonne col
       punto e virgola e scrive i decimali con la virgola; la riga non ha spazi, quindi finiva fra i «CSV puri» e
       veniva spaccata ANCHE sulle virgole: x=12, y=5, z=34 — una nuvola sbagliata, senza un errore. Quando c'è il
       punto e virgola è LUI il separatore, e ogni cella si legge con `numIt` (virgola o punto). Una cella vuota si
       legge NaN (`numIt`) e scarta la riga invece di far scorrere le colonne. Solo le righe con le sole virgole restano «12,34,56». */
    const conSpazi = /\s/.test(s);
    /* ⛔ 19/12 — UNA VIRGOLA SEGUITA DA UNO SPAZIO SEPARA, NON È UN DECIMALE. La regola qui sopra (con gli spazi la virgola
       è un decimale) leggeva «500070.748, 4500050.634, 309.153» — la forma «a virgola e spazio» di molti programmi — come
       X = 500.070.748: mille volte tanto, senza un avviso; «1.5, 2.5» diventava 15 e 25; e «1,5; 2,5; 3,5» dava zero
       punti. Un decimale italiano non ha MAI lo spazio dopo la virgola: «12,5 3,25» resta com'era. E il punto e virgola,
       se c'è, è lui il separatore anche con gli spazi intorno. */
    const virgolaSpazio = !(mappa && mappa.sep) && !s.includes(';') && /,\s/.test(s);
    const grezze = mappa && mappa.sep ? s.split(mappa.sep).map((t) => t.trim())
                 : s.includes(';') ? s.split(';').map((t) => t.trim())
                 : virgolaSpazio ? s.split(/\s*,\s*/)
                 : conSpazi ? s.split(/\s+/) : s.split(/,+/);
    const g = (mappa && mappa.sep === ',') || virgolaSpazio || (!conSpazi && !s.includes(';')) ? grezze.map(Number) : grezze.map(numIt);
    /* con l'intestazione le colonne si prendono per nome; senza, nell'ordine di sempre. Un colore che l'intestazione
       non nomina ha indice -1: la cella è `undefined`, e la riga resta senza colore */
    /* ⛔ 11/12 — IL .pts DI LEICA: prima riga il numero dei punti, poi «x y z intensità r g b» con l'intensità fra -2048
       e 2047 (letto nel lettore di PDAL, `research_notes/Formati dei rilievi/`). Senza saperlo il colore si prendeva
       da intensità, rosso e verde. Come PDAL, si decide dall'estensione (`opz.pts`) e dal numero dei campi: a 7 il
       colore sta in 5-7 (a 4 campi il colore non c'è comunque: ne servono sei). Una riga di CloudCompare a 7 campi (x y z r g b e un campo scalare) ha
       lo stesso numero di campi: è per questo che la regola vale solo per il .pts. */
    const p = mappa ? [g[mappa.x], g[mappa.y], g[mappa.z], g[mappa.r], g[mappa.g], g[mappa.b]]
            : opz.pts && g.length === 7 ? [g[0], g[1], g[2], g[4], g[5], g[6]]
            : g;
    /* ⛔ 16/12 — UNA RIGA CHE NON È UN PUNTO SI CONTA. Prima si saltava in silenzio: un file con due righe su tre
       rovinate (un separatore cambiato a metà, una colonna persa) si apriva come «1 punto» senza una parola. La sola
       riga che non si conta è il numero dei punti in cima (il .pts di Leica e alcuni XYZ lo scrivono): un intero da
       solo, prima di ogni punto. */
    if (p.length < 3 || !isFinite(p[0]) || !isFinite(p[1]) || !isFinite(p[2])) {
      if (!(n === 0 && g.length === 1 && Number.isInteger(g[0]))) illeggibili++;
      continue;
    }
    if (n < _CAMPIONE_PASSO) { const ix = mappa ? [mappa.x, mappa.y, mappa.z] : [0, 1, 2];
      for (let k = 0; k < 3; k++) { const q = passoDelNumero(grezze[ix[k]]); if (q !== null && q < passo[k]) passo[k] = q; } }
    if (n === cap) cresci();
    pos[n * 3] = p[0]; pos[n * 3 + 1] = p[1]; pos[n * 3 + 2] = p[2];
    // un punto è colorato SOLO se le tre celle r/g/b sono leggibili: a
    // differenza del PLY (dove `hasCol` lo decide l'header, una volta sola
    // per tutto il file), qui non c'è un header — quindi un file MISTO (righe
    // con RGB e righe senza, tipico di un rilievo riassemblato con bordi o
    // occlusioni) è un caso reale, non un errore di formato.
    const puntoColorato = p.length >= 6 && isFinite(p[3]) && isFinite(p[4]) && isFinite(p[5]);
    if (puntoColorato) { hasCol = true; col[n * 3] = p[3]; col[n * 3 + 1] = p[4]; col[n * 3 + 2] = p[5]; }   // grezzo: la scala si decide alla fine
    colOk[n] = puntoColorato ? 1 : 0; n++;   // senza colore resta 0, 0, 0: sistemato sotto SOLO se il file è colorato
  }
  /* ⛔ 18/09, dal deep-pass QA su Genesi: qui `col` restava più corto di
     `pos` ogni volta che un file mescolava righe con e senza RGB — `col`
     cresceva solo sulle righe colorate, quindi dal primo "buco" in poi il
     colore del punto N finiva sul punto N-1: un disallineamento silenzioso,
     nessun errore, nessun NaN a schermo, solo colori sbagliati sui fronti
     resi. `nuvola-poc.html` passa `pos`/`col` come due `BufferAttribute` di
     `count` diverso sulla stessa geometria. Ora `col` ha sempre una terna
     per punto (mai più corto di `pos`); qui si riempiono di un grigio
     neutro solo i punti che non l'avevano, SOLO se il file nel complesso è
     colorato — un file interamente senza colore resta `col:null` come
     prima, e usa la scala per quota di `nuvola-poc.html`. */
  if (hasCol) {
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < n; i++) if (colOk[i]) for (let k = 0; k < 3; k++) { const v = col[i * 3 + k]; if (v < min) min = v; if (v > max) max = v; }
    /* ⛔ 18/12 — IL .xyzrgb DI OPEN3D: «x y z r g b» senza intestazione, col colore fra 0 e 1. Letto da un file scritto
       da Open3D (`tests/campioni/xyz-da-open3d/`): la regola qui sotto lo scartava — tre numeri tutti sotto l'uno non
       si distinguono dalle normali — e la nuvola usciva per quota, col colore vero perso in silenzio. Come per il .pts,
       a dirlo è l'estensione: un .xyzrgb con tutti i valori fra 0 e 1 è colore in 0…1 (se qualcuno lo scrive in 0…255
       vale la regola di sempre). E un .xyzn porta le NORMALI: lì il colore non c'è mai, qualunque numero sia. */
    const unoSolo = !mappa && opz.xyzrgb && min >= 0 && max <= 1;
    const tetto = mappa ? (mappa.float ? 1 : 255) : unoSolo ? 1 : 255;
    /* con l'intestazione il colore è dichiarato e si fida; senza, deve SEMBRARE un colore 0…255 (vedi sopra) */
    if (!mappa && (opz.xyzn || !(unoSolo || (min >= 0 && max <= 255 && max > 1)))) hasCol = false;
    else for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) col[i * 3 + k] = colOk[i] ? Math.min(1, Math.max(0, col[i * 3 + k] / tetto)) : 0.6;
  }
  const total = n;
  if (total > maxpts) {   // nuvola grande (tipico da ODM): downsample come per il PLY
    const step = Math.ceil(total / maxpts), dp = [], dc = [];
    for (let i = 0; i < total; i++) {
      if (i % step === 0) { dp.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); if (hasCol) dc.push(col[i * 3], col[i * 3 + 1], col[i * 3 + 2]); }
    }
    return { count: dp.length / 3, pos: dp, col: hasCol ? dc : null, total, step, illeggibili, passo: _passoFinito(passo), passoCome: 'testo', conNomi: !!mappa };
  }
  return { count: total, pos: Array.from(pos.subarray(0, n * 3)), col: hasCol ? Array.from(col.subarray(0, n * 3)) : null, illeggibili, passo: _passoFinito(passo), passoCome: 'testo', conNomi: !!mappa };
}

// ---- Parser PLY (ascii + binary_little/big_endian) ----
const PLY_SZ = { char: 1, uchar: 1, int8: 1, uint8: 1, short: 2, ushort: 2, int16: 2, uint16: 2, int: 4, uint: 4, int32: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 };
const PLY_RD = {
  char: (d, o) => d.getInt8(o), uchar: (d, o) => d.getUint8(o), int8: (d, o) => d.getInt8(o), uint8: (d, o) => d.getUint8(o),
  short: (d, o, l) => d.getInt16(o, l), ushort: (d, o, l) => d.getUint16(o, l), int16: (d, o, l) => d.getInt16(o, l), uint16: (d, o, l) => d.getUint16(o, l),
  int: (d, o, l) => d.getInt32(o, l), uint: (d, o, l) => d.getUint32(o, l), int32: (d, o, l) => d.getInt32(o, l), uint32: (d, o, l) => d.getUint32(o, l),
  float: (d, o, l) => d.getFloat32(o, l), float32: (d, o, l) => d.getFloat32(o, l), double: (d, o, l) => d.getFloat64(o, l), float64: (d, o, l) => d.getFloat64(o, l)
};
/* ⛔ 27/11 — IL LETTORE PLY CONTRO FILE SCRITTI DA UN ALTRO PROGRAMMA (`plyfile`,
   campioni in `tests/campioni/ply-da-plyfile/`). Fin lì era provato con buffer
   costruiti da chi aveva scritto il lettore, e su 15 file veri 3 si leggevano
   MALE, tutti in silenzio:
   1. UN ALTRO ELEMENTO PRIMA DEI VERTICI (il PLY lo permette: una telecamera,
      le facce scritte per prime). Il lettore partiva a leggere i vertici
      subito dopo l'intestazione, cioè DENTRO i byte dell'altro elemento:
      coordinate come −1,7·10²⁹, e nessun errore. Ora l'intestazione si legge
      elemento per elemento e i vertici si cercano dove stanno (saltando anche
      gli elementi a lunghezza variabile, lista per lista);
   2. I COLORI A 16 BIT si dividevano per 255: valori fino a 257 dove il
      colore va da 0 a 1. Il tetto ora è quello del TIPO scritto nel file;
   3. I COLORI IN VIRGOLA MOBILE (già fra 0 e 1) si dividevano per 255 anche
      loro: nuvola quasi nera. Ora restano com'è scritto — e se il file li
      porta in virgola mobile ma fra 0 e 255 (succede), lo dice il massimo
      letto: sopra 1 si divide per 255. È l'unica cosa che qui si DEDUCE dai
      dati invece che dal formato, ed è dichiarata.
   E due cose che prima finivano male senza dire perché: un tipo di dato che
   non si conosce (valeva zero byte: tutto ciò che seguiva si leggeva
   spostato) e un file più corto di quanto l'intestazione dichiara (in testo
   tornavano meno punti senza dirlo — una nuvola a metà dà un volume a metà).
   Adesso sono due errori col loro nome. */
const PLY_COL_MAX = { char: 255, uchar: 255, int8: 255, uint8: 255, short: 65535, ushort: 65535, int16: 65535, uint16: 65535, int: 255, uint: 255, int32: 255, uint32: 255 };
/* ⏱️ 17/12 — IL FILE TRONCATO, UNA FRASE SOLA PER PLY E LAS. Misurato dando ai lettori 1.600 file rovinati a caso: la
   frase del PLY diceva «l'intestazione dichiara 1 punti», non raggruppava le cifre e, a differenza di quella del LAS, non
   diceva il rimedio. Ora una sola, col singolare giusto («1 punto», «ce n'è 1», «non ce n'è nessuno»). */
function _troncato(fmt, dichiarati, letti) {
  return new Error(fmt + ' troncato: l\'intestazione dichiara ' + (dichiarati === 1 ? '1 punto' : gnum(dichiarati, 0) + ' punti')
    + ', nel file ' + (letti === 0 ? 'non ce n\'è nessuno' : letti === 1 ? 'ce n\'è 1' : 'ce ne sono ' + gnum(letti, 0))
    + ' — il file si è interrotto (un download o una copia a metà): rifallo');
}
const _plySz = (t) => { if (!(t in PLY_SZ)) throw new Error('nel file PLY c’è un tipo di dato che il visore non conosce («' + t + '»): riesportalo dal programma del rilievo come PLY standard, oppure in LAS o XYZ.'); return PLY_SZ[t]; };
export function parsePLY(buf, maxpts = MAXPTS) {
  const bytes = new Uint8Array(buf); let hdrEnd = -1; const tok = 'end_header';
  for (let i = 0; i < bytes.length - tok.length; i++) { let ok = true; for (let j = 0; j < tok.length; j++) { if (bytes[i + j] !== tok.charCodeAt(j)) { ok = false; break; } } if (ok) { hdrEnd = i + tok.length; break; } }
  if (hdrEnd < 0) throw new Error('il file PLY non ha l’intestazione (manca «end_header»): è rovinato, o non è un PLY. Riesportalo dal programma del rilievo.');
  while (hdrEnd < bytes.length && bytes[hdrEnd] !== 10) hdrEnd++; hdrEnd++;
  const lines = new TextDecoder().decode(bytes.subarray(0, hdrEnd)).split(/\r?\n/);
  let format = 'ascii', cur = null; const elementi = [];
  for (const ln of lines) {
    const t = ln.trim().split(/\s+/);
    if (t[0] === 'format') format = t[1];
    else if (t[0] === 'element') { cur = { nome: t[1], n: +t[2], props: [] }; elementi.push(cur); }
    else if (t[0] === 'property' && cur) { if (t[1] === 'list') cur.props.push({ list: true, tc: t[2], ti: t[3] }); else cur.props.push({ type: t[1], name: t[t.length - 1] }); }
  }
  const iv = elementi.findIndex((e) => e.nome === 'vertex');
  const vcount = iv >= 0 ? elementi[iv].n : 0;
  if (!vcount) throw new Error('il file PLY non dichiara nessun punto (nell’intestazione i vertici sono zero): riesporta la nuvola dal programma del rilievo.');
  const props = elementi[iv].props, prima = elementi.slice(0, iv);
  const idx = {}; props.forEach((p, i) => { if (p.name) idx[p.name] = i; });
  for (const n of ['x', 'y', 'z']) if (!(n in idx)) throw new Error('nel file PLY i punti non hanno la coordinata «' + n + '»: riesportalo con le coordinate x, y, z dei vertici.');
  const hasCol = ('red' in idx) && ('green' in idx) && ('blue' in idx);
  const troncato = (letti) => _troncato('PLY', vcount, letti);
  const step = Math.max(1, Math.ceil(vcount / maxpts)); const pos = [], col = [];
  /* ⛔ 16/12 — UN VERTICE SENZA COORDINATE NON È UN PUNTO. Gli scanner e la libreria PCL scrivono le nuvole «ordinate»
     con NaN dove il raggio non è tornato, e in testo può esserci una cella rovinata: quel vertice entrava lo stesso,
     con NaN dentro, contato fra i punti («3 punti» con uno vuoto) e passato alla scena. Ora resta fuori e si conta
     (fra i vertici LETTI: con una nuvola sfoltita, uno ogni `step`). */
  let illeggibili = 0;
  const passoT = [Infinity, Infinity, Infinity];   // in testo: dalle cifre scritte (`passoDelNumero`)
  const metti = (x, y, z, r, g, b) => {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) { illeggibili++; return; }
    pos.push(x, y, z); if (hasCol) col.push(r, g, b);
  };
  if (format === 'ascii') {
    /* 16/12 — come `parseXYZ`: una riga alla volta, senza l'elenco di tutte le righe del file (con 5 milioni di vertici
       l'elenco da solo pesava centinaia di MB), e ci si ferma appena letti i vertici. Stesso risultato. */
    const body = new TextDecoder().decode(bytes.subarray(hdrEnd)); let vi = 0;
    let salta = 0; for (const e of prima) salta += (e.n > 0 ? e.n : 0);
    for (let a = 0, L = body.length; a <= L; ) {
      let e = body.indexOf('\n', a); if (e < 0) e = L;
      const ln = body.slice(a, e); a = e + 1;
      if (vi >= vcount) break; const s = ln.trim(); if (!s) continue;
      if (salta > 0) { salta--; continue; }
      if (vi % step === 0) { const t = s.split(/\s+/), v = t.map(Number); metti(v[idx.x], v[idx.y], v[idx.z], v[idx.red], v[idx.green], v[idx.blue]);
        if (pos.length <= 3 * _CAMPIONE_PASSO) [idx.x, idx.y, idx.z].forEach((j, k) => { const q = passoDelNumero(t[j]); if (q !== null && q < passoT[k]) passoT[k] = q; }); }
      vi++;
    }
    if (vi < vcount) throw troncato(vi);
  } else {
    const le = (format !== 'binary_big_endian'); const dv = new DataView(buf, hdrEnd);
    let stride = 0; const off = [];
    for (const p of props) { if (p.list) throw new Error('nel file PLY ogni punto porta un elenco di valori («' + (p.ti ? 'list ' + p.tc + ' ' + p.ti : 'list') + '»), che il visore non sa leggere: riesportalo con le sole coordinate x, y, z (e il colore), oppure in LAS o XYZ. Un PLY con le facce, invece, si legge.'); off.push(stride); stride += _plySz(p.type); }
    /* dove cominciano i vertici: dopo gli elementi che l'intestazione dichiara PRIMA di loro */
    let base = 0;
    try {
      for (const e of prima) {
        if (e.props.every((p) => !p.list)) { let rec = 0; for (const p of e.props) rec += _plySz(p.type); base += (e.n > 0 ? e.n : 0) * rec; }
        else for (let k = 0; k < e.n; k++) for (const p of e.props) {
          if (p.list) { const n = PLY_RD[p.tc] ? PLY_RD[p.tc](dv, base, le) : NaN; base += _plySz(p.tc) + n * _plySz(p.ti); }
          else base += _plySz(p.type);
        }
      }
    } catch (e) { if (e instanceof RangeError) throw troncato(0); throw e; }
    if (!(base + vcount * stride <= dv.byteLength)) throw troncato(Math.max(0, Math.floor((dv.byteLength - base) / stride)));
    for (let i = 0; i < vcount; i++) {
      if (i % step === 0) {
        const b = base + i * stride;
        metti(PLY_RD[props[idx.x].type](dv, b + off[idx.x], le), PLY_RD[props[idx.y].type](dv, b + off[idx.y], le), PLY_RD[props[idx.z].type](dv, b + off[idx.z], le),
          hasCol ? PLY_RD[props[idx.red].type](dv, b + off[idx.red], le) : 0, hasCol ? PLY_RD[props[idx.green].type](dv, b + off[idx.green], le) : 0, hasCol ? PLY_RD[props[idx.blue].type](dv, b + off[idx.blue], le) : 0);
      }
    }
  }
  if (hasCol) {
    /* il colore in 0…1: il tetto è quello del TIPO; per la virgola mobile lo dice il massimo letto */
    const tetti = ['red', 'green', 'blue'].map((c) => PLY_COL_MAX[props[idx[c]].type] || 0);
    let mobile = 1;
    if (tetti.some((t) => !t)) { let m = 0; for (let i = 0; i < col.length; i++) if (!tetti[i % 3] && col[i] > m) m = col[i]; mobile = m > 1 ? 255 : 1; }
    for (let i = 0; i < col.length; i++) col[i] = col[i] / (tetti[i % 3] || mobile);
  }
  if (!pos.length && illeggibili) throw new Error('nel file PLY ' + (illeggibili === 1 ? 'l’unico punto non ha coordinate che si leggano (è vuoto o rovinato)' : 'nessuno dei ' + gnum(illeggibili, 0) + ' punti ha coordinate che si leggano (sono tutti vuoti o rovinati)') + ': riesportalo dal programma del rilievo.');
  /* ⏱️ 18/12 — UN PLY CON LE FACCE È UNA SUPERFICIE (ODM scrive la sua così, `odm_mesh.ply`; anche Open3D e MeshLab):
     il visore ne mostra i vertici come punti, e il riquadro diceva solo «nuvola di punti». Si conta quante facce
     dichiara l'intestazione, così la pagina lo può dire. Le facce non si leggono: si contano. */
  const ef = elementi.find((e) => e.nome === 'face'), facce = ef && ef.n > 0 ? ef.n : 0;
  /* il passo del file (vedi `passoDelNumero`): in testo dalle cifre; in binario dal TIPO — un `float` a 32 bit dal
     valore più lontano dall'origine, un intero vale 1, un `double` non perde niente che il visore misuri */
  let passo = null, passoCome = format === 'ascii' ? 'testo'
    : ['x', 'y', 'z'].some((n) => /^float(32)?$/.test(props[idx[n]].type)) ? 'float32' : 'tipo';
  if (format === 'ascii') passo = _passoFinito(passoT);
  else {
    passo = [0, 1, 2].map((k) => { const ty = props[idx['xyz'[k]]].type;
      if (ty === 'float' || ty === 'float32') { let m = 0; for (let i = k; i < pos.length; i += 3) { const a = Math.abs(pos[i]); if (a > m) m = a; } return passoFloat32(m); }
      return ty === 'double' || ty === 'float64' ? 0 : 1; });
  }
  return { count: pos.length / 3, pos, col: hasCol ? col : null, total: vcount, step, illeggibili, facce, passo, passoCome, conNomi: true };
}

// ---- Parser LAS (nuvola binaria): è il formato PREDEFINITO con cui ODM/WebODM
// esporta la nuvola (odm_georeferenced_model.las). Header pubblico a offset fissi
// (little-endian) + record di punto. Coordinata reale = intero * scala + offset,
// calcolata in DOPPIA precisione: le UTM stanno sui milioni e — come per OBJ/PLY —
// il centraggio a valle (placeCloud) evita la perdita di Float32. Il LAZ (LAS
// compresso) NON è gestito: richiede un decompressore pesante; va riesportato in
// LAS o PLY. La firma resta "LASF" anche per il LAZ, che si riconosce dal bit 7
// del formato-punto. ----
export const LAZ_NON_LETTO = 'questa è una nuvola LAZ, cioè LAS compresso: qui si legge il LAS non compresso. Riesportala in LAS o PLY — in WebODM, CloudCompare o nel programma del drone: «Salva con nome» / «Esporta nuvola» scegliendo LAS — e ricaricala.';
const LAS_RGB_OFF = { 2: 20, 3: 28, 5: 28, 7: 30, 8: 30, 10: 30 };  // offset RGB nel record, per formato-punto
export function parseLAS(buf, maxpts = MAXPTS) {
  const dv = new DataView(buf);
  if (buf.byteLength < 227 || dv.getUint8(0) !== 76 || dv.getUint8(1) !== 65 || dv.getUint8(2) !== 83 || dv.getUint8(3) !== 70)
    throw new Error('il file non è un LAS (non comincia con «LASF»): è rovinato, o è un altro formato con l’estensione cambiata.');
  const verMinor = dv.getUint8(25);
  const ptOffset = dv.getUint32(96, true);
  let ptFormat = dv.getUint8(104);
  /* ⛔ UN MESSAGGIO SOLO PER IL LAZ, QUI (26/11). Ce n'erano due: questo, corto,
     per il LAZ riconosciuto dal contenuto, e uno più utile nel visualizzatore
     per il file che si CHIAMA .laz — quindi lo stesso file diceva due cose a
     seconda del nome. Il visualizzatore adesso passa di qui anche il .laz.
     Misurato su nove LAZ veri scritti da laspy+lazrs (LAS 1.2, 1.3, 1.4;
     formati 0-3 e 6-8): tutti riconosciuti dal bit 7, nessuno letto come punti. */
  if (ptFormat & 0x80) throw new Error(LAZ_NON_LETTO);
  ptFormat &= 0x3f;
  const recLen = dv.getUint16(105, true);
  let count = dv.getUint32(107, true);
  if (!count && verMinor >= 4 && buf.byteLength >= 255) count = Number(dv.getBigUint64(247, true));
  if (!count) throw new Error('il file LAS non contiene nessun punto: riesporta la nuvola dal programma del rilievo.');
  if (recLen < 12) throw new Error('il file LAS ha l’intestazione rovinata (ogni punto dichiara meno di 12 byte): riesportalo dal programma del rilievo.');
  const sx = dv.getFloat64(131, true), sy = dv.getFloat64(139, true), sz = dv.getFloat64(147, true);
  const ox = dv.getFloat64(155, true), oy = dv.getFloat64(163, true), oz = dv.getFloat64(171, true);
  /* ⛔ 16/12 — L'INTESTAZIONE ROVINATA E IL FILE TRONCATO, come per il PLY (27/11). Misurato con un LAS da 60.000 punti
     scritto dalle prove: tagliato di un terzo si apriva con 39.998 punti e nessuna parola (il visore scriveva solo
     «39.998», e il volume di metà nuvola sembrava quello di tutta); con la scala della X a zero tutti i punti avevano la
     stessa X, con quella della Y non numerica tutte le Y erano NaN. Una scala deve essere un numero diverso da zero (negativa è
     strana ma lecita: specchia l'asse) e una posizione un numero; i punti dichiarati devono esserci. */
  const _assi = [['X', sx, ox], ['Y', sy, oy], ['Z', sz, oz]].filter(([, sc, of]) => !(Number.isFinite(sc) && sc !== 0) || !Number.isFinite(of));
  if (_assi.length) throw new Error('LAS con l\'intestazione rovinata: la scala o lo spostamento delle coordinate ' + _assi.map((a) => a[0]).join(', ') + ' non ' + (_assi.length === 1 ? 'è un numero valido' : 'sono numeri validi') + ': riesporta la nuvola dal programma che l\'ha scritta');
  if (ptOffset + count * recLen > buf.byteLength) {
    const ci = Math.max(0, Math.floor((buf.byteLength - ptOffset) / recLen));
    throw _troncato('LAS', count, ci);
  }
  const rgbOff = LAS_RGB_OFF[ptFormat];
  const hasCol = rgbOff != null && ptOffset + (count - 1) * recLen + rgbOff + 6 <= buf.byteLength;
  const step = Math.max(1, Math.ceil(count / maxpts));
  const pos = [], rawCol = []; let maxCol = 0;
  for (let i = 0; i < count; i++) {
    if (i % step !== 0) continue;
    const b = ptOffset + i * recLen;
    if (b + 12 > buf.byteLength) break;
    pos.push(dv.getInt32(b, true) * sx + ox, dv.getInt32(b + 4, true) * sy + oy, dv.getInt32(b + 8, true) * sz + oz);
    if (hasCol) {
      const r = dv.getUint16(b + rgbOff, true), g = dv.getUint16(b + rgbOff + 2, true), bl = dv.getUint16(b + rgbOff + 4, true);
      if (r > maxCol) maxCol = r; if (g > maxCol) maxCol = g; if (bl > maxCol) maxCol = bl;
      rawCol.push(r, g, bl);
    }
  }
  // LAS memorizza il colore in 16 bit, ma alcuni file (anche da ODM) ci mettono valori
  // a 8 bit (0-255): normalizzo sul divisore giusto per non renderli quasi neri.
  let col = null;
  if (hasCol && rawCol.length) { const d = maxCol > 255 ? 65535 : 255; col = rawCol.map(v => v / d); }
  /* il passo del LAS è la sua scala: le coordinate sono interi × scala (0,01 → un centimetro) */
  return { count: pos.length / 3, pos, col, total: count, step, passo: [sx, sy, sz].map((v) => Math.abs(v)), passoCome: 'scala', conNomi: true };
}

// ---- glTF / GLB che il visore non sa aprire (11/12). Misurato con file costruiti
// a mano e caricati nel visore: un GLB compresso con Draco rispondeva «Errore:
// THREE.GLTFLoader: No DRACOLoader instance provided.», uno compresso con meshopt
// (gltfpack) «GLB non letto: Error: THREE.GLTFLoader: setMeshoptDecoder must be
// called before loading compressed files», e un .gltf coi dati in un .bin a parte
// «… Failed to load buffer "scena.bin"». Inglese di libreria, e nessuna delle tre
// dice che cosa fare. Come per il LAZ, la decisione si prende dal CONTENUTO del
// file (le estensioni dichiarate nel suo JSON), non dal testo dell'errore, che
// cambia da una versione di three.js all'altra. Leggere Draco e meshopt vorrebbe
// dire portare i loro decodificatori: è la stessa scelta aperta del LAZ
// (decisione 34), quindi qui si dice soltanto come riesportare. ----
export const GLTF_DRACO = 'questo modello 3D è compresso con Draco: qui si legge il GLB non compresso. Riesportalo togliendo la compressione, oppure in OBJ o PLY, e ricaricalo.';
export const GLTF_MESHOPT = 'questo modello 3D è compresso con meshopt (gltfpack): qui si legge il GLB non compresso. Riesportalo togliendo la compressione, oppure in OBJ o PLY, e ricaricalo.';
/* ⏱️ 17/12 — IL MODELLO 3D CHE NON SI LEGGE, UNA FRASE SOLA. La pagina principale (il «Fronte 3D») lo diceva in italiano
   dal 30/11; il visore dei rilievi scriveva ancora «Modello 3D non letto:» seguito dal messaggio inglese di three.js
   («Unexpected token…», «Unsupported asset…»). La prima metà la usano tutt'e due; il visore aggiunge il rimedio. */
export const MODELLO_NON_LETTO = 'il file non è un modello 3D leggibile (OBJ, GLB o glTF)';
export const MODELLO_ROVINATO = MODELLO_NON_LETTO + ': è rovinato, o è di un altro formato con l’estensione cambiata. Riesportalo dal programma del rilievo come GLB, oppure in OBJ o PLY, e ricaricalo.';
export const GLTF_FILE_A_PARTE = 'questo .gltf tiene i dati in altri file accanto a lui, che da qui non si possono aprire insieme: esportalo come GLB, che è un file solo (in Blender: «glTF Binary (.glb)»), e ricaricalo.';
export function gltfNonLeggibile(buf) {
  let json = null;
  try {
    const dv = new DataView(buf);
    if (buf.byteLength >= 20 && dv.getUint32(0, true) === 0x46546C67) {      // «glTF»: GLB binario
      const lun = dv.getUint32(12, true);
      if (dv.getUint32(16, true) !== 0x4E4F534A || 20 + lun > buf.byteLength) return null;
      json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, lun)));
    } else json = JSON.parse(new TextDecoder().decode(buf));
  } catch (e) { return null; }    // illeggibile per altre ragioni: lo dice il lettore
  if (!json || typeof json !== 'object') return null;
  const est = [].concat(json.extensionsRequired || [], json.extensionsUsed || []);
  if (est.includes('KHR_draco_mesh_compression')) return GLTF_DRACO;
  if (est.includes('EXT_meshopt_compression') || est.includes('KHR_meshopt_compression')) return GLTF_MESHOPT;
  if ((json.buffers || []).some((b) => b && typeof b.uri === 'string' && !/^data:/i.test(b.uri))) return GLTF_FILE_A_PARTE;
  return null;
}

// ---- Volume del ritaglio (metodo a griglia, come i tool di volumetria drone):
// i punti (x,y,z con z=quota, convenzione ODM/LAS) vengono proiettati su una
// griglia XY di lato cellM; per ogni cella si prende la quota MASSIMA (superficie)
// e si integra sopra il piano di base z=minimo del ritaglio. Assunzione ONESTA:
// il ritaglio contiene un cumulo/rilievo sopra una base ~piana — è una STIMA
// (stessa famiglia del metodo standard dei tool commerciali), non una misura
// certificata. Funziona anche su coordinate centrate (contano solo le differenze). ----
/* ⏱️ 17/12 — UNA FRASE DEL CALCOLO DEL VOLUME CHE ARRIVA A CHI USA L'APP. Il visore, su qualunque errore di
   `volumeCumulo`, scriveva «il calcolo si è fermato su un errore»: anche quando la ragione era scritta qui, in italiano, e
   diceva che cosa fare. Misurato: un ritaglio di 600 × 600 m con la cella da 0,25 m (la prima voce della tendina) chiede
   5,8 milioni di celle e si ferma — e lo schermo non diceva di scegliere una cella più grande. Le frasi di questa funzione
   portano `daDire`, così la pagina le mostra; un errore che non viene da qui resta generico. */
const _detto = (msg) => Object.assign(new Error(msg), { daDire: true });
export const CELLE_MASSIME = 4e6;
export function volumeCumulo(pos, cellM = 0.5) {
  const n = Math.floor(pos.length / 3);
  if (n < 30) throw _detto('servono almeno 30 punti nel ritaglio per stimare un volume');
  if (!(cellM > 0)) throw _detto('il lato della cella non è un numero maggiore di zero');
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity;
  for (let i = 0; i < n; i++) {
    const x = pos[3*i], y = pos[3*i+1], z = pos[3*i+2];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z;
  }
  const W = Math.max(1, Math.ceil((maxX - minX) / cellM));
  const H = Math.max(1, Math.ceil((maxY - minY) / cellM));
  if (W * H > CELLE_MASSIME) throw _detto('il ritaglio è troppo esteso per celle da ' + gnum(cellM, 2) + ' m: servirebbero ' + gnum(W * H / 1e6, 1) + ' milioni di celle, il massimo è ' + gnum(CELLE_MASSIME / 1e6, 0) + ' milioni. Scegli un lato cella più grande, o stringi il ritaglio.');
  // base ROBUSTA: 2° percentile delle quote, non il minimo assoluto — un singolo
  // punto spurio sotto il piano (rumore tipico dei droni consumer) gonfierebbe il
  // volume di (errore × area). Percentile su campione a passo fisso (deterministico).
  const stride = Math.max(1, Math.floor(n / 50000));
  const zs = [];
  for (let i = 0; i < n; i += stride) zs.push(pos[3*i+2]);
  zs.sort((a, b) => a - b);
  const zBase = zs[Math.min(zs.length - 1, Math.floor(zs.length * 0.02))];
  const top = new Float64Array(W * H).fill(-Infinity);
  const cella = new Int32Array(n);
  const punti = new Int32Array(W * H);
  for (let i = 0; i < n; i++) {
    const cx = Math.min(W - 1, Math.floor((pos[3*i] - minX) / cellM));
    const cy = Math.min(H - 1, Math.floor((pos[3*i+1] - minY) / cellM));
    const k = cy * W + cx, z = pos[3*i+2];
    cella[i] = k; punti[k]++;
    if (z > top[k]) top[k] = z;
  }

  /* ⛔ LA CIMA ROBUSTA — e nasce da un difetto misurato, non da un'idea.
     La base qui sopra è difesa (2° percentile, non il minimo) perché «un
     singolo punto spurio sotto il piano gonfierebbe il volume». La cima no —
     e sopra il danno è molto più grosso, perché un punto volante non alza il
     piano di poco: si prende una cella INTERA per tutta la sua altezza.
     Ogni volo con drone ne produce: uccelli, polvere, riflessi, punti di
     ricostruzione sbagliata. Misurato il 02/08 su un fronte di cava
     sintetico di cui il volume vero si CALCOLA (14.880 m³):

       punti volanti   cella 0,5 m   cella 1 m   cella 2 m
       nessuno            +1,0%        +1,9%       +3,7%
       40 su 120.000      +2,7%        +8,5%      +29,9%
       200 su 120.000     +9,3%       +34,7%     +118,7%

     Quaranta punti su centoventimila — lo 0,03% — valevano il 30% del volume
     che consuma la concessione di una cava.

     La regola, in una riga: **una cima deve essere sostenuta**. Un punto solo
     lassù non è una superficie; una superficie ha altri punti vicini alla
     stessa quota. E il secondo controllo guarda i VICINI, perché una cresta
     vera supera i vicini a valle ma non la mediana degli otto (metà stanno
     sul ripiano), mentre un uccello supera tutti.
     Servono tutt'e due: da soli fanno falsi allarmi sulle nuvole rade.

     Misurato che NON taglia il vero: su un file LiDAR pubblico vero
     (110.000 punti) cambia il volume dello **0,00%** a 1 m e dello 0,01% a
     2 m; su una guglia di roccia alta 10 m e larga 3, −0,003%. E con zero
     punti volanti il risultato è identico a prima, cifra per cifra. */
  const TOLL = Math.max(0.30, 0.5 * cellM);   // «alla stessa quota», con la pendenza dentro la cella
  const SALTO = Math.max(1.5, 2 * cellM);     // di quanto deve superare i vicini per essere sospetta
  const SOSTEGNO_MIN = 3;                     // punti che devono confermare la cima
  const PUNTI_MIN = 8;                        // sotto, la cella è troppo povera per giudicare
  let scartate = 0;
  for (let giro = 0; giro < 3; giro++) {
    const sostegno = new Int32Array(W * H);
    for (let i = 0; i < n; i++) { const k = cella[i]; if (pos[3*i+2] >= top[k] - TOLL) sostegno[k]++; }
    const abbassa = new Uint8Array(W * H); let quante = 0;
    for (let cy = 0; cy < H; cy++) for (let cx = 0; cx < W; cx++) {
      const k = cy * W + cx;
      if (top[k] === -Infinity || punti[k] < PUNTI_MIN || sostegno[k] >= SOSTEGNO_MIN) continue;
      const vic = [];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const t = top[y * W + x]; if (t > -Infinity) vic.push(t);
      }
      if (vic.length < 3) continue;           // senza vicini non si giudica
      vic.sort((a, b) => a - b);
      if (top[k] > vic[Math.floor(vic.length / 2)] + SALTO) { abbassa[k] = 1; quante++; }
    }
    if (!quante) break;
    scartate += quante;
    const nuovo = new Float64Array(W * H).fill(-Infinity);
    for (let i = 0; i < n; i++) {
      const k = cella[i], z = pos[3*i+2];
      if (abbassa[k] && z > top[k] - TOLL) continue;
      if (z > nuovo[k]) nuovo[k] = z;
    }
    for (let k = 0; k < W * H; k++) if (abbassa[k]) top[k] = nuovo[k];
  }

  let vol = 0, filled = 0;
  for (let k = 0; k < W * H; k++) if (top[k] > -Infinity) { filled++; vol += Math.max(0, top[k] - zBase) * cellM * cellM; }
  /* ⛔ L'AREA CHE NESSUNO HA VISTO SI DICHIARA. Le celle senza punti non
     entrano nel volume — giusto, non si inventa terreno che il drone non ha
     ripreso — ma il numero esce più basso e nessuno lo dice. Misurato: una
     sola occlusione di 50 m² su un ripiano alto 12 m vale 600 m³, il 4%.
     `celleVuote` sono le celle dentro l'impronta del ritaglio che sono
     rimaste senza nessun punto: è il principio del fondatore applicato al
     volume — l'assenza di un dato non è un dato favorevole. */
  return { volume: vol, areaCelle: filled * cellM * cellM, celle: filled, zBase, cella: cellM,
           celleVuote: W * H - filled, celleTotali: W * H, cimeScartate: scartate };
}

// ---- Pre-shift OBJ: trasla i vertici in DOPPIA precisione (primo vertice come
// origine) PRIMA di OBJLoader, che altrimenti li mette in Float32 perdendo
// precisione sulle coordinate georeferenziate (UTM ~5.000.000). ----
/* ⛔ 11/12 — IL FILE DEL RITAGLIO DICE CHE COSA CONTIENE. Il bottone «Esporta ritaglio» del visore scriveva i punti
   DISEGNATI: su un rilievo più grande del tetto (`MAXPTS`) sono un punto ogni N del file, e il file non lo diceva — chi lo
   riapriva altrove aveva un quarto della nuvola credendo di averla tutta. Il colore del file si perdeva, e per una
   superficie ogni vertice usciva tante volte quanti i triangoli che lo toccano (il lettore OBJ scioglie gli indici).
   Qui si compone il testo: coordinate reali (l'offset rimesso, tre decimali), il colore 0…255 SOLO se veniva dal file
   (non la scala per quota, che è un disegno), i vertici di una superficie una volta sola, e una nota che dice che cosa
   c'è — da mostrare accanto al bottone, perché nel file una riga di commento non la leggono tutti i programmi. */
export function testoRitaglio(pos, col, { offset = { x: 0, y: 0, z: 0 }, dentro = () => true, step = 1, total = null, superficie = false, passo = null, assi = null } = {}) {
  const righe = [], viste = superficie ? new Set() : null;
  for (let i = 0; i + 2 < pos.length; i += 3) {
    const x = pos[i], y = pos[i + 1], z = pos[i + 2];
    if (!dentro(x, y, z)) continue;
    let r = (x + offset.x).toFixed(3) + ' ' + (y + offset.y).toFixed(3) + ' ' + (z + offset.z).toFixed(3);
    if (col) r += ' ' + Math.round(col[i] * 255) + ' ' + Math.round(col[i + 1] * 255) + ' ' + Math.round(col[i + 2] * 255);
    if (viste) { if (viste.has(r)) continue; viste.add(r); }
    righe.push(r);
  }
  const n = righe.length;
  let nota = '';
  if (n && superficie) nota = (n === 1 ? 'Nel file c’è il vertice della superficie dentro il ritaglio' : 'Nel file ci sono i ' + gnum(n, 0) + ' vertici della superficie dentro il ritaglio, una volta sola ciascuno')
    + ': i triangoli non ci sono.';
  else if (n && step > 1) nota = (n === 1 ? 'Nel file c’è il punto mostrato' : 'Nel file ci sono i ' + gnum(n, 0) + ' punti mostrati') + ': 1 ogni ' + gnum(step, 0) + ' di quelli del rilievo'
    + (total ? ' (' + gnum(total, 0) + ' in tutto)' : '') + ', perché il visore ne disegna al massimo ' + gnum(MAXPTS, 0) + '. Il ritaglio a piena densità si fa nel programma del rilievo.';
  /* ⛔ 19/12 — I TRE DECIMALI NON SONO PIÙ FINI DEL RILIEVO. Il file del ritaglio scrive sempre tre decimali; se il
     rilievo d'origine distingue solo passi di 10 m (un PLY o un OBJ di Open3D o CloudCompare in UTM) quei decimali
     sembrano misurati e non lo sono — e chi riapre il file altrove non ha modo di saperlo. Lo dice la nota (nel file una
     riga di commento romperebbe i lettori, vedi sotto). `passo` è il passo più grosso in metri (`passoMassimo`). */
  if (n && passoMassimo([passo])) nota = (nota ? nota + ' ' : '') + 'Il rilievo d’origine distingue solo passi di ' + passoInMisura(passo) + ': i tre decimali delle coordinate nel file non sono misurati.';
  /* ⛔ 19/12 — E GLI ASSI. Se il visore ha detto che gli assi del file d'origine non sono quelli di un rilievo (la riga
     «Assi»: un modello coricato; «Colonne»: le colonne lette nell'ordine sbagliato), il file del ritaglio porta le stesse
     colonne: X Y Z che non sono est, nord e quota. `assi` è la frase di `ordineDaControllare`, o null. */
  if (n && assi) nota = (nota ? nota + ' ' : '') + 'Gli assi del file d’origine non sono quelli di un rilievo (riga «'
    + (/^la terza colonna/.test(String(assi)) ? 'Colonne' : 'Assi') + '» del visore): nelle colonne X Y Z non ci sono est, nord e quota.';
  /* ⛔ 18/12 — LA RIGA DEI NOMI IN CIMA. Il file usciva senza intestazione: Open3D e CloudCompare lo leggono lo stesso
     (provato: stessi punti e stessi colori con e senza), ma il lettore di testo di PDAL — quello che sta sotto a molti
     programmi di rilievo — «si aspetta una riga d'intestazione che dica le dimensioni» (documentazione di readers.text,
     letta il 18/12): senza, prende il primo punto per i nomi delle colonne. Con «X Y Z» (e «Red Green Blue» quando c'è il
     colore: i nomi delle dimensioni di PDAL) il file si apre anche lì. Il lettore di Genesi l'intestazione la sa leggere.
     `n` resta il numero dei punti: la riga dei nomi non è un punto. */
  const testa = col ? 'X Y Z Red Green Blue\n' : 'X Y Z\n';
  return { testo: n ? testa + righe.join('\n') + '\n' : '', n, nota };
}

/* ⛔ 11/12 — UN OBJ SENZA FACCE NON È UNA SUPERFICIE DA ZERO TRIANGOLI. Misurato nel visore: un OBJ con soli vertici
   (una nuvola salvata in OBJ) e un OBJ vuoto si aprivano tutt'e due come «mesh (superficie) · Triangoli 0», il vuoto con
   «Dimensioni 0,0 × 0,0 × 0,0», ed entravano nella Home come rilievi. Questa lettura dice quante facce ci sono e, se
   non ce n'è nessuna, dà i vertici come una nuvola (col colore, se la riga lo porta: «v x y z r g b»), così il visore
   la mostra e la misura come le altre. Le coordinate si leggono in doppia precisione: il centraggio è di chi disegna. */
/* ⏱️ 17/12 (sera) — «PLY con facce/liste: caricalo come OBJ» diceva una cosa FALSA: scatta solo quando sono i VERTICI a
   portare una proprietà a elenco (raro), mentre un PLY con le facce dopo i vertici si legge benissimo — provato con un PLY
   binario da tre vertici e una faccia: 3 punti. Riscritta, e con lei quella del tipo di dato sconosciuto. */
/* ⏱️ 17/12 — «NESSUN PUNTO LETTO» NON DICEVA PERCHÉ. Era la sola frase del visore senza il «che cosa fare», e copriva
   due casi diversi: il file vuoto (o con la sola intestazione) e il file con righe che non sono punti — un CSV con due
   colonne, un testo qualunque con l'estensione sbagliata. Il lettore le righe rovinate le conta già (`illeggibili`):
   qui si dice quante sono e come deve essere fatta una riga. Lo stesso giorno le frasi del lettore PLY e LAS («PLY
   senza vertici», «LAS senza firma LASF») sono diventate frasi dette a chi usa l'app, con il rimedio. */
export function nuvolaSenzaPunti(p) {
  const n = (p && p.illeggibili) || 0;
  if (!n) return 'nel file non c’è nessun punto da mostrare (è vuoto, o ha solo l’intestazione): controlla di aver esportato il rilievo giusto.';
  return 'nel file non c’è nessun punto: ' + (n === 1 ? 'l’unica riga scritta non ha' : 'nessuna delle ' + gnum(n, 0) + ' righe scritte ha')
    + ' tre numeri X Y Z. Una nuvola in testo vuole le tre coordinate su ogni riga, separate da spazi, virgole o punto e virgola.';
}
export const OBJ_VUOTO = 'nel file OBJ non c’è nessuna superficie e nessun punto da mostrare: controlla di aver esportato il modello giusto.';
/* ⛔ 17/12 — la frase sulle facce che chiamano un vertice che il file non ha (vedi `preShiftOBJ`): la dicono il visore
   e la pagina di Genesi (il «Fronte 3D»), quindi sta qui, una volta. «o che scrive dopo»: il lettore di three legge i
   vertici fino alla riga della faccia, e una faccia scritta prima dei suoi vertici per lui chiama il niente. */
/* `esito` falso dentro un errore, dove «resta fuori» è già detto da «non resta nessuna faccia». */
export function facceSenzaVerticeAParole(n, esito = true) {
  if (!(n >= 1)) return '';
  return n === 1 ? '1 faccia chiama un vertice che il file non ha, o che scrive dopo di lei' + (esito ? ': resta fuori' : '')
    : gnum(n, 0) + ' facce chiamano vertici che il file non ha, o che scrive dopo di loro' + (esito ? ': restano fuori' : '');
}
export const MESH_VUOTA = 'nel modello non c’è nessuna superficie da mostrare: controlla di aver esportato il modello giusto.';
/* ⏱️ 16/12 — una riga alla volta e i vertici in vettori compatti: prima ogni vertice era una lista a sé (un milione di
   piccole liste per una superficie da fotogrammetria) solo per sapere se il file ha facce. Su un OBJ da 78 MB (un
   milione di vertici, due milioni di triangoli): 1,6 s → 0,6 s, e da 300 a 200 MB di tetto. Risultato identico
   (confrontato su 125 casi). */
export function puntiOBJ(txt, maxpts = MAXPTS) {
  txt = String(txt || '');
  let facce = 0, total = 0, conColore = true, tetto = 1, illeggibili = 0;
  let cap = 1 << 16, pos3 = new Float64Array(cap * 3), col3 = new Float64Array(cap * 3);
  for (let a = 0, L = txt.length; a <= L; ) {
    let e = txt.indexOf('\n', a); if (e < 0) e = L;
    const t = txt.slice(a, e).trim(); a = e + 1;
    if (t[0] === 'f' && (t[1] === ' ' || t[1] === '\t')) facce++;
    else if (t[0] === 'v' && (t[1] === ' ' || t[1] === '\t')) {
      const p = t.split(/\s+/).slice(1).map(Number);
      if (!(p.length >= 3 && p.slice(0, 3).every(Number.isFinite))) illeggibili++;
      else {
        if (total === cap) { cap *= 2; const q = new Float64Array(cap * 3); q.set(pos3); pos3 = q; const c = new Float64Array(cap * 3); c.set(col3); col3 = c; }
        pos3[total * 3] = p[0]; pos3[total * 3 + 1] = p[1]; pos3[total * 3 + 2] = p[2];
        if (conColore && p.length >= 6 && p.slice(3, 6).every(Number.isFinite)) { col3[total * 3] = p[3]; col3[total * 3 + 1] = p[4]; col3[total * 3 + 2] = p[5]; for (let k = 3; k < 6; k++) if (p[k] > 1) tetto = 255; }
        else conColore = false;
        total++;
      }
    }
  }
  if (!total) conColore = false;
  const step = Math.max(1, Math.ceil(total / maxpts)); const pos = [], col = [];
  for (let i = 0; i < total; i += step) { pos.push(pos3[i * 3], pos3[i * 3 + 1], pos3[i * 3 + 2]); if (conColore) col.push(col3[i * 3] / tetto, col3[i * 3 + 1] / tetto, col3[i * 3 + 2] / tetto); }
  return { facce, count: pos.length / 3, pos, col: conColore ? col : null, total, step, illeggibili };
}
/* ⏱️ 16/12 — senza l'elenco di tutte le righe né un secondo elenco riscritto: si copiano i tratti che non cambiano
   (le facce) e si riscrivono solo i vertici. Stesso testo in uscita, a capo di Windows compresi (diventano «\n» come
   prima). Sul file da un milione di vertici 2,1 s → 1,6 s. */
/* ⛔ 16/12 — UN VERTICE ROVINATO NON DEVE ROVINARE TUTTA LA SUPERFICIE. Misurato nel visore: un OBJ da due triangoli con
   un solo «v 10 abc 2» si apriva come «Triangoli 2 · Dimensioni — × — × —», con la scatola del modello NaN e niente
   che dicesse perché (il NaN passava dentro il lettore di three). Il vertice non si può togliere — le facce lo
   chiamano per NUMERO, e togliendolo si sposterebbero tutti quelli dopo — quindi resta al suo posto come «v 0 0 0»,
   che nessuno usa più, e le facce (e le linee e i punti) che lo chiamano escono dal testo. Si contano tutt'e due:
   `verticiIlleggibili` e `facceTolte`. L'origine è il primo vertice che si LEGGE. Un file sano fa la strada di prima. */
const _objElemento = (riga) => { const t = riga.trimStart(); return (t[0] === 'f' || t[0] === 'l' || t[0] === 'p') && (t[1] === ' ' || t[1] === '\t'); };
/* il primo numero di ogni gruppo («7», «7/2», «7//3», «-1»): vale se cade fra i vertici scritti FIN LÌ (`nv`) */
function _chiamaUnVerticeCheNonCe(txt, a, e, nv) {
  let i = a; while (txt.charCodeAt(i) === 32 || txt.charCodeAt(i) === 9) i++;
  i += 2;
  while (i < e) {
    let c = txt.charCodeAt(i);
    if (c === 32 || c === 9 || c === 13) { i++; continue; }
    let neg = false, k = 0, cifre = 0;
    if (c === 45) { neg = true; i++; c = txt.charCodeAt(i); }
    while (c >= 48 && c <= 57) { k = k * 10 + (c - 48); cifre++; i++; c = txt.charCodeAt(i); }
    if (!cifre) return true;
    if (neg ? nv - k + 1 < 1 : (k < 1 || k > nv)) return true;
    while (i < e && c !== 32 && c !== 9 && c !== 13) { i++; c = txt.charCodeAt(i); }
  }
  return false;
}
export function preShiftOBJ(txt) {
  let ox = null, oy = 0, oz = 0;
  const passoT = [Infinity, Infinity, Infinity];
  const vNum = (p) => [+p[1], +p[2], +p[3]];
  for (let a = 0, L = txt.length; a <= L; ) {
    let e = txt.indexOf('\n', a); if (e < 0) e = L;
    if (txt[a] === 'v' && txt[a + 1] === ' ') { let f = e; if (f < L && txt[f - 1] === '\r') f--; const c = vNum(txt.slice(a, f).trim().split(/\s+/)); if (c.every(Number.isFinite)) { [ox, oy, oz] = c; break; } }
    a = e + 1;
  }
  /* ⏱️ 17/12 — senza nessun vertice che si legga non c'è niente da spostare, ma le facce vanno guardate lo stesso: prima
     si usciva qui col testo intatto, e un OBJ fatto di sole facce (o di vertici tutti rovinati) si apriva come «Triangoli 1
     · Dimensioni — × — × —». L'origine resta zero. */
  if (ox == null) { ox = 0; oy = 0; oz = 0; }
  const out = []; let dal = 0, nv = 0, facceSenzaVertice = 0; const rotti = new Set();
  for (let a = 0, L = txt.length; a <= L; ) {
    let e = txt.indexOf('\n', a); if (e < 0) e = L;
    /* ⛔ 17/12 — UNA FACCIA CHE CHIAMA UN VERTICE CHE NEL FILE NON C'È: lo zero, un numero oltre i vertici scritti fin lì,
       un negativo che va più indietro del primo. Il lettore di three lo legge come «indefinito», e la scatola del modello
       diventa NaN come col vertice rovinato. Si guarda qui, nella passata che legge già ogni riga (un file sano non ne fa
       una terza), e la riga esce subito. Si conta a parte da `facceTolte`: lì c'è un vertice da nominare, qui no. */
    const c0 = txt.charCodeAt(a);
    if (c0 !== 118 && c0 !== 35 && _objElemento(txt.slice(a, Math.min(e, a + 8))) && _chiamaUnVerticeCheNonCe(txt, a, e, nv)) {
      if (a > dal) out.push(txt.slice(dal, a).replace(/\r\n/g, '\n'));
      dal = e + 1; facceSenzaVertice++; a = e + 1; continue;
    }
    if (txt[a] === 'v' && txt[a + 1] === ' ') {
      let f = e; if (f < L && txt[f - 1] === '\r') f--;
      const p = txt.slice(a, f).trim().split(/\s+/), c = vNum(p); nv++;
      /* 19/12 — il passo del file (`passoDelNumero`): Open3D scrive l'OBJ a sei cifre significative, e in UTM
         «5.01235e+06» vuol dire passi di 10 m. Lo spostamento in doppia precisione qui sotto non ridà cifre che il file non ha. */
      if (nv <= _CAMPIONE_PASSO && c.every(Number.isFinite)) for (let k = 0; k < 3; k++) { const q = passoDelNumero(p[k + 1]); if (q !== null && q < passoT[k]) passoT[k] = q; }
      if (a > dal) out.push(txt.slice(dal, a).replace(/\r\n/g, '\n'));
      if (!c.every(Number.isFinite)) { rotti.add(nv); out.push('v 0 0 0' + (e < L ? '\n' : '')); }
      else out.push('v ' + (c[0] - ox) + ' ' + (c[1] - oy) + ' ' + (c[2] - oz) + (p.length > 4 ? ' ' + p.slice(4).join(' ') : '') + (e < L ? '\n' : ''));
      dal = e + 1;
    }
    a = e + 1;
  }
  if (dal < txt.length) out.push(txt.slice(dal).replace(/\r\n/g, '\n'));
  let shifted = out.join(''), facceTolte = 0;
  if (rotti.size) {
    /* seconda passata SOLO se c'è un vertice rovinato: le facce possono chiamarlo prima o dopo, e coi numeri negativi
       (relativi all'ultimo vertice letto fin lì) */
    /* a scorrimento, come la prima passata: niente elenco di tutte le righe (su un OBJ da un milione di vertici
       sarebbe di nuovo centinaia di MB, proprio sul file rovinato) — si copiano i tratti buoni e si svuotano le
       righe tolte, lasciando il loro a capo */
    const pezzi = []; let visti = 0, da = 0;
    for (let a = 0, L = shifted.length; a <= L; ) {
      let e = shifted.indexOf('\n', a); if (e < 0) e = L;
      if (shifted[a] === 'v' && shifted[a + 1] === ' ') visti++;
      else {
        const r = shifted.slice(a, e);
        if (_objElemento(r) && r.trim().split(/\s+/).slice(1).some((tok) => { const k = parseInt(tok, 10); return rotti.has(k < 0 ? visti + k + 1 : k); })) {
          if (a > da) pezzi.push(shifted.slice(da, a));
          da = e; facceTolte++;
        }
      }
      a = e + 1;
    }
    if (da < shifted.length) pezzi.push(shifted.slice(da));
    shifted = pezzi.join('');
  }
  return { shifted, off: { x: ox, y: oy, z: oz }, verticiIlleggibili: rotti.size, facceTolte, facceSenzaVertice, passo: _passoFinito(passoT), passoCome: 'testo' };
}
