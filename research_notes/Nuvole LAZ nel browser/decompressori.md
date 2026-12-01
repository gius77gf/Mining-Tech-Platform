# Decompressori LAZ nel browser (ES module, niente bundler, niente backend)

Legenda: **[letto]** = pagina/file aperto davvero con WebFetch; **[seconda mano]** = da snippet o riassunto di ricerca, pagina non aperta; **[dedotto]** = inferenza mia.
Data ricerca: 01/12/2026. npmjs.com risponde 403 a WebFetch: versioni e dimensioni dei file sono state prese da data.jsdelivr.com e cdn.jsdelivr.net, che rispecchiano il registro npm.

## laz-perf (hobuinc/laz-perf): versione, licenza, pacchetto npm, file, API, formati, COPC

### Takeaway
Il pacchetto npm `laz-perf@0.0.7` è l'ultima versione (tag `latest`). La licenza è Apache-2.0. Pubblica tre build Emscripten (web, worker, node), ognuna con un `.js` da circa 87 KB e lo stesso `.wasm` da 214.351 byte. Sono UMD/CommonJS, **non** ES module. L'API è minima: `LASZip` legge un file intero, `ChunkDecoder` un chunk. Il chiamante gestisce a mano l'heap (`_malloc`/`HEAPU8`/`_free`). Il codice C++ decodifica i formati **0, 1, 2, 3, 6, 7, 8**. **Non** decodifica i formati 4, 5, 9, 10 (quelli con forme d'onda): restano esclusi in silenzio, senza nessun messaggio di errore.

### Cited Findings
- **Licenza e npm.** Licenza Apache-2.0, nome npm `laz-perf`, installazione con `npm install laz-perf`. Compila in WASM con Emscripten. [letto] — [GitHub hobuinc/laz-perf](https://github.com/hobuinc/laz-perf)
- **Versioni npm.** Sono `0.0.2 … 0.0.7`, con tag `latest: 0.0.7`. [letto] — [jsdelivr API laz-perf](https://data.jsdelivr.com/v1/package/npm/laz-perf)
- **package.json di 0.0.7.** Contiene `license: Apache-2.0`, `main: lib/node/index.js` e nessun campo `module`, `exports`, `type` o `types`. Non ha dipendenze di runtime (solo devDependencies). [letto] — [package.json 0.0.7](https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/package.json)
- **File pubblicati in 0.0.7, 22 in tutto.** [letto] — [jsdelivr listing 0.0.7](https://data.jsdelivr.com/v1/package/npm/laz-perf@0.0.7)
  - `lib/web/laz-perf.js` pesa **87.228 B** e `lib/web/laz-perf.wasm` **214.351 B**;
  - `lib/worker/laz-perf.js` pesa 87.219 B, con lo stesso `.wasm` da 214.351 B;
  - `lib/node/laz-perf.js` pesa 87.622 B, con lo stesso `.wasm`;
  - `lib/laz-perf.js` (generico) pesa 89.055 B, con lo stesso `.wasm`;
  - ogni cartella ha in più `index.js` (488 B), `index.d.ts` (371 B) e `laz-perf.d.ts` (659 B).
  - Il «default» che jsdelivr indica (`lib/web/index.min.js`) **non esiste** fra i file.
- **Formato di `lib/web/laz-perf.js`.** [letto] — [lib/web/laz-perf.js](https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/lib/web/laz-perf.js)
  - È UMD/CommonJS e non usa `import.meta` né `export default`. In fondo sceglie fra `module.exports`, AMD `define` ed `exports["createLazPerf"]`.
  - È compilato per il solo web: `ENVIRONMENT_IS_WEB=true`, mentre worker e node sono `false` e disattivati con un'asserzione.
  - Usa `locateFile` (chiama `Module["locateFile"]` se lo si passa) e `wasmBinaryFile="laz-perf.wasm"`.
  - Usa `WebAssembly.instantiateStreaming` se esiste e, se fallisce, ripiega sull'istanziazione da ArrayBuffer.
  - Accetta `Module["wasmBinary"]` per passare i byte del wasm già caricati.
  - Non contiene nessun riferimento a `SharedArrayBuffer` né a pthread.
  - La memoria iniziale (`INITIAL_MEMORY`) è 262.144 (256 KiB). Lo heap cresce con `_emscripten_resize_heap` e `getHeapMax()` vale 2 GiB.
  - La factory `createLazPerf(Module)` restituisce una Promise che si risolve col modulo pronto, quindi l'avvio è **asincrono**.
- **`lib/web/index.js`** è CommonJS e fa `require("./laz-perf.js")`. Riesporta la factory come `createLazPerf`, `create` e `LazPerf`. [letto] — [lib/web/index.js](https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/lib/web/index.js)
- **API tipizzata** (`laz-perf.d.ts`). [letto] — [laz-perf.d.ts](https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/lib/web/laz-perf.d.ts)
  - `LASZip` ha i metodi `open(data: Pointer, length)`, `getPoint(dest: Pointer)`, `getCount()`, `getPointLength()`, `getPointFormat()` e `delete()`.
  - `ChunkDecoder` ha i metodi `open(pointDataRecordFormat, pointDataRecordLength, pointer)`, `getPoint(pointer)` e `delete()`.
  - `LazPerf extends EmscriptenModule`, da cui vengono `_malloc`, `_free` e `HEAPU8` (i tipi Emscripten). Il file d'esempio non dichiara esplicitamente `_malloc`/`HEAPU8`.
- **Uso dal README.** Il README mostra questo esempio [letto] — [GitHub hobuinc/laz-perf](https://github.com/hobuinc/laz-perf):
  ```
  const LazPerf = await createLazPerf()
  const laszip = new LazPerf.LASZip()
  laszip.open(filePointer, fileByteLength)
  for (...) laszip.getPoint(dataPointer)
  ```
  Il README rimanda ai test in `js/src/test` per l'uso dell'heap.
- **Il test `file.test.ts`.** [letto, in riassunto: il fetch non permette citazioni lunghe] — [file.test.ts](https://raw.githubusercontent.com/hobuinc/laz-perf/master/js/src/test/file.test.ts)
  - Copia il file intero nell'heap Emscripten e alloca i buffer con `_malloc`.
  - Legge `autzen_trim.laz`: formato 3, record da 34 byte, 110.000 punti.
  - Chiama `getPoint()` per ogni punto e converte X/Y/Z con scala e offset.
  - Libera la memoria e fa `delete()` nel `finally`.
  - Un secondo test verifica che `getCount()` legga il conteggio a 64 bit di LAS 1.4 anche quando il conteggio legacy vale 0.
- **Lo schema heap completo** si vede in copc.js (`src/las/point-data.ts`). [letto] — [copc.js point-data.ts](https://raw.githubusercontent.com/connormanning/copc.js/master/src/las/point-data.ts)
  - Usa `_malloc(file.byteLength)` e copia i byte in `HEAPU8` a quell'indirizzo.
  - Usa `_malloc(pointDataRecordLength)` per un solo punto.
  - Per ogni punto chiama `getPoint(dataPointer)` e copia da una vista `Uint8Array` su `HEAPU8.buffer` nell'output, all'offset `i*recordLength`.
  - Alla fine chiama `_free` su entrambi e `delete()`.
- **Formati supportati in C++.** `build_las_decompressor`/`build_las_compressor` gestiscono i casi **0, 1, 2, 3, 6, 7, 8**. Per 4, 5, 9 e 10 non c'è nessun `case` né `default`: restituisce un puntatore vuoto, senza messaggio di errore. [letto] — [lazperf.cpp](https://raw.githubusercontent.com/hobuinc/laz-perf/master/cpp/lazperf/lazperf.cpp)
- **Release C++.** [letto] — [laz-perf releases](https://github.com/hobuinc/laz-perf/releases)
  - 3.4.0 aggiunge la lettura di LAS/LAZ 1.0 e 1.1 e usa `pointCount()` corretto per Emscripten.
  - 3.3.0 aggiunge il supporto JS di connormanning (#136) e i bundle JS per ambiente (#137).
  - 3.1.0 rilicenzia laz-perf e LASzip in Apache-2.0.
  - 3.0.0 allinea la VLR `info` di COPC alla specifica.
  - 2.1.0 aggiunge i chunk a dimensione variabile, la decodifica di chunk senza file LAZ, il binding `ChunkDecompressor` e l'header LAS 1.4 nell'API.
  - La pagina mostra solo giorno e mese, senza anno.
- **COPC.** laz-perf non «legge COPC» come formato. Fornisce `ChunkDecoder`, cioè la decodifica di un singolo chunk dati dati formato e lunghezza del record, ed è il pezzo che copc.js usa per i nodi COPC. [letto] — [copc.js point-data.ts](https://raw.githubusercontent.com/connormanning/copc.js/master/src/las/point-data.ts); [laz-perf releases](https://github.com/hobuinc/laz-perf/releases)
- **Notizia contraddittoria e vecchia.** Una issue di loaders.gl e la doc PDAL dicono che laz-perf non supporta LAS 1.4. [seconda mano] — [loaders.gl issue #591](https://github.com/visgl/loaders.gl/issues/591); [PDAL readers.las](https://github.com/PDAL/PDAL/blob/bfd479c7e0ed461b9b465af28b3d37f0be25a652/doc/stages/readers.las.rst). Il sorgente attuale invece decodifica 6, 7 e 8 [letto] — [lazperf.cpp](https://raw.githubusercontent.com/hobuinc/laz-perf/master/cpp/lazperf/lazperf.cpp). Quelle fonti vanno quindi considerate scadute.

### Inferences
- [dedotto] Senza bundler, `lib/web/laz-perf.js` non si può `import`are come ES module, perché non ha export ESM. Le strade sono tre:
  - (a) caricarlo con un `<script>` classico, dove l'IIFE Emscripten dichiara di norma un `var createLazPerf` globale (questo non l'ho verificato riga per riga);
  - (b) dentro un Worker classico, con `importScripts`;
  - (c) incartarlo a mano aggiungendo in fondo `export default createLazPerf` (una riga, ma è una modifica al file vendorizzato).
  - In tutti i casi si passa `locateFile: f => '/percorso/vendor/' + f`, oppure `wasmBinary`, per trovare il `.wasm`.
- [dedotto] Il build `lib/web` dichiara `ENVIRONMENT_IS_WORKER=false`. Per un Worker conviene `lib/worker/laz-perf.js`, che esiste apposta.
- [dedotto] Vendorizzare costa circa 87 KB di JS più 214 KB di WASM, cioè circa 300 KB non compressi.
- [dedotto] `LASZip.open` vuole il file **intero** dentro l'heap WASM. Con l'heap massimo a 2 GiB, il file LAZ più il buffer d'uscita devono starci: un LAZ da centinaia di MB va bene, uno vicino a 1 GB è al limite.
- [dedotto] I formati 4, 5, 9 e 10 (forme d'onda) sono rari nei rilievi da drone o laser scanner. Un loader deve comunque controllare `getPointFormat()` e rifiutare con un messaggio chiaro, perché laz-perf non lo fa.

### Gaps
- Non ho trovato la data esatta di pubblicazione npm di 0.0.7, perché npmjs.com risponde 403.
- Non ho trovato quale versione C++ corrisponde al pacchetto npm 0.0.7.
- Non ho verificato riga per riga che il build UMD, caricato come `<script>`, lasci `createLazPerf` globale.
- Il supporto ai LAZ «point-wise» di LAS 1.2/1.3 (compressore v2) è implicito nei formati 0-3 e nel test su `autzen_trim.laz` (formato 3). Non ho però trovato una frase esplicita che dica «LAZ 1.2 v1 compressor non supportato». PDAL lo dice di seconda mano per «version 1 LAZ».

## copc.js (connormanning/copc.js): licenza, versione, cosa aggiunge, se legge LAZ non COPC

### Takeaway
Il pacchetto npm è `copc@0.0.9`, con licenza MIT, `"type": "module"` e dipendenze `laz-perf ^0.0.7` e `cross-fetch ^4.1.0`. Aggiunge sopra laz-perf il parsing di header e VLR LAS, la gerarchia COPC, le letture a intervalli (range) e una `View` con `getter` per dimensione. Ha anche `Las.PointData.decompressFile(file, lazPerf?)`, che decomprime un **LAZ normale non COPC** intero con `LASZip`.

### Cited Findings
- **Licenza, nome npm e API.** Licenza MIT, nome npm `copc`. È descritto come «A TypeScript library for reading and parsing COPC data». [letto] — [GitHub copc.js](https://github.com/connormanning/copc.js)
  - L'API del README comprende `Copc.create(filename|getter)`, `Copc.loadHierarchyPage(...)` e `Copc.loadPointDataView(...)`.
  - Le dimensioni si leggono con `view.getter('X')`.
- **Versioni npm.** Esistono `0.0.2 … 0.0.9`, con `latest: 0.0.9`. [letto] — [jsdelivr API copc](https://data.jsdelivr.com/v1/package/npm/copc)
- **package.json di 0.0.9.** Contiene `type: module`, `main: lib/index.js`, `license: MIT` e le dipendenze `cross-fetch ^4.1.0` e `laz-perf ^0.0.7`. [letto] — [copc package.json](https://cdn.jsdelivr.net/npm/copc@0.0.9/package.json)
- **`src/las/point-data.ts`.** [letto] — [point-data.ts](https://raw.githubusercontent.com/connormanning/copc.js/master/src/las/point-data.ts)
  - Esporta `PointData = { createLazPerf, decompressChunk, decompressFile }`.
  - `decompressFile(file, suppliedLazPerf?)` chiama `Header.parse(file)` e poi `LASZip.open` sul file intero.
  - `decompressChunk(compressed, {pointCount, pointDataRecordFormat, pointDataRecordLength}, lazPerf?)` usa `ChunkDecoder`.
  - Se non gli si passa un'istanza LazPerf, ne crea una con `createLazPerf()` **senza `locateFile`**.
  - Non gestisce in modo esplicito i LAS non compressi.
- **Moduli in `src/las/`.** Ci sono `header`, `vlr`, `extra-bytes`, `dimensions`, `extractor`, `view` e `point-data`. [letto] — [copc.js src/las](https://github.com/connormanning/copc.js/tree/master/src/las)
- **Uso in Giro3D per LAS/LAZ non COPC.** Giro3D usa `Las.PointData.decompressFile(data, lazPerf)` di copc.js per file LAS/LAZ normali, con supporto dichiarato a LAS 1.2 e 1.4. [letto] — [Giro3D LASSource.ts](https://unpkg.com/@giro3d/giro3d@0.43.1/src/sources/LASSource.ts)

### Inferences
- [dedotto] copc.js è un ES module ma importa `laz-perf`, che è CommonJS, e `cross-fetch`. Nel browser senza bundler servirebbe un import map che punti `laz-perf` a un incarto ESM. Per un'app statica è più semplice **copiare solo l'idea** di `decompressFile` (circa 30 righe) e parlare direttamente con laz-perf.
- [dedotto] Il valore aggiunto di copc.js per un LAZ normale è il parser dell'header LAS (scala, offset, bounding box, VLR, extra bytes) e il `getter` per dimensione. Non decomprime più velocemente.
- [dedotto] Quando si passa un'istanza LazPerf propria (secondo argomento), il `locateFile` si controlla da fuori.

### Gaps
- Non ho aperto i file `lib/` pubblicati di copc 0.0.9 per vedere le loro dimensioni e se gli import sono risolvibili nel browser.
- Non ho aperto `header.ts` per confermare quali versioni dell'header (1.0-1.4) accetta.

## lazrs (Rust) compilato in WASM

### Takeaway
Su npm non ho trovato un pacchetto standalone ufficiale. Una build browser **esiste**, ma dentro `@loaders.gl/las@4.4.1`, in `src/libs/laz-rs-wasm/`. È un pacchetto interno `laz-rs-wasm@0.1.0` generato da wasm-bindgen, ES module, con un `.wasm` da **142.709 B** e una glue JS da circa 14 KB. Espone `WasmLasZipDecompressor(buf)` con `decompress_many(out)` e `header`. laz-rs (Rust) ha licenza Apache-2.0.

### Cited Findings
- **Repository laz-rs.** Il repo laz-rs/laz-rs è una «translation of LAZ (laszip compression) format in Rust». GitHub mostra «Apache-2.0 licenses found» (ci sono i file COPYING e LICENSE.txt). Il README non dice niente di WASM. [letto] — [GitHub laz-rs](https://github.com/laz-rs/laz-rs)
- **Ricerca su npm.** La ricerca non ha trovato un pacchetto npm `laz-rs-wasm` standalone. [seconda mano] — ricerca WebSearch, nessun risultato utile
- **package.json interno.** In `@loaders.gl/las@4.4.1/src/libs/laz-rs-wasm/package.json` ci sono [letto] — [package.json laz-rs-wasm](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/src/libs/laz-rs-wasm/package.json):
  - `name: laz-rs-wasm`, `version: 0.1.0`;
  - collaboratori «tmontaigu» e «Chris Lee»;
  - `type: module`;
  - i file `laz_rs_wasm_bg.wasm`, `laz_rs_wasm.js` e `laz_rs_wasm.d.ts`;
  - **nessun campo `license`**.
- **Dimensioni dei file.** [letto] — [jsdelivr listing @loaders.gl/las 4.4.1](https://data.jsdelivr.com/v1/package/npm/@loaders.gl/las@4.4.1)
  - `laz_rs_wasm_bg.wasm` pesa **142.709 B**;
  - `laz_rs_wasm.js` pesa 14.005 B in `src` e 14.134 B in `dist`.
- **API wasm-bindgen.** [letto] — [laz_rs_wasm.d.ts](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/src/libs/laz-rs-wasm/laz_rs_wasm.d.ts)
  - L'export di default `__wbg_init(module_or_path?)` è asincrono e restituisce una Promise.
  - `initSync(module)` è sincrono, se si passano già i byte o un `WebAssembly.Module`.
  - La classe `WasmLasZipDecompressor` ha `constructor(buf: Uint8Array)`, `decompress_many(out: Uint8Array)`, `header: WasmQuickHeader` e `free()`.
  - `WasmQuickHeader` ha i campi `major`, `minor`, `point_format_id`, `point_size`, `num_points: bigint`, `offset_to_points`, `num_vlrs` e `header_size`.
- **Uso in loaders.gl** (`src/lib/laz-rs-wasm/laslaz-decoder.ts`). [letto] — [laslaz-decoder.ts laz-rs](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/src/lib/laz-rs-wasm/laslaz-decoder.ts)
  - Costruisce `new WasmLasZipDecompressor(abInt)` sul file intero.
  - Chiama `decompress_many(buf)` **un punto alla volta**, su un buffer riusato.
  - Accetta versioni ≤ 1.4.
  - Ha lettori di formato per **0-10**.

### Inferences
- [dedotto] È la sola build WASM di laz-rs pronta che ho trovato. È ESM nativo, quindi funziona con `import init, {WasmLasZipDecompressor} from './laz_rs_wasm.js'` senza bundler, ed è più piccola di laz-perf (143 KB contro 214 KB).
- [dedotto] Il rischio è la **provenienza**: è un pacchetto interno a loaders.gl, versione 0.1.0, senza campo licenza. Per vendorizzarlo andrebbero verificati il sorgente Rust da cui è generato e la licenza di loaders.gl (MIT, ma questo non l'ho verificato qui).
- [dedotto] laz-rs in Rust gestisce i formati LAS 1.4, ma che decodifichi i formati 6-10 non è dimostrato da una fonte letta. Lo indica solo il fatto che loaders.gl lo usa per i file 1.4.

### Gaps
- Non ho trovato il repository sorgente di `laz-rs-wasm`, né la sua licenza esplicita.
- Non ho confermato il supporto di laz-rs ai formati 6-10 da una fonte primaria.
- Non ho trovato altre build WASM di lazrs (ad esempio un crate `laz-wasm`) pubblicate su npm.

## loaders.gl LASLoader

### Takeaway
`@loaders.gl/las@4.4.1` contiene **due** decoder:
- uno **laz-perf**, con una vecchia build Emscripten incorporata in un file JS da circa 673 KB, wasm compreso;
- uno **laz-rs-wasm** nuovo, con LAS fino a 1.4 e lettori per i formati 0-10.

C'è anche un worker `dist/las-worker.js` da 626 KB. La documentazione storica dice «solo fino a LAS 1.3», ma va presa come vecchia.

### Cited Findings
- **File del pacchetto.** [letto] — [jsdelivr listing @loaders.gl/las 4.4.1](https://data.jsdelivr.com/v1/package/npm/@loaders.gl/las@4.4.1)
  - `dist/lazperf-loader.js` e `dist/laz-rs-loader.js` sono due loader distinti.
  - `dist/libs/laz-perf/laz-perf.js` pesa **672.991 B**, wasm incorporato nel JS (dedotto dall'assenza di un `.wasm` separato).
  - Ci sono `dist/libs/laz-rs-wasm/laz_rs_wasm_bg.wasm` (142.709 B) e `dist/las-worker.js` (626.346 B). Il pacchetto contiene 89 file.
- **Doc storica.** «The @loaders.gl/las module only supports LAS/lAZ files up to LAS v1.3. It does not support LAS v1.4 files». [seconda mano, da un mirror della doc] — [loaders.gl las-loader (mirror)](https://loadershtbprolgl-s.evpn.library.nenu.edu.cn/docs/modules/las/api-reference/las-loader)
  - La pagina ufficiale loaders.gl/docs, aperta con WebFetch, è risultata vuota (renderizzata in JS).
- **Issue #591.** Un maintainer spiegava che il supporto 1.4 richiedeva di portare il nuovo codificatore in laz-perf. [seconda mano] — [loaders.gl issue #591](https://github.com/visgl/loaders.gl/issues/591)
- **README del pacchetto.** Dice solo «loaders and writers for the LAS and LAZ formats». [letto] — [README @loaders.gl/las](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/README.md)
- **Decoder laz-rs.** Accetta versioni ≤ 1.4 e ha lettori per i formati 0-10. Il parametro `skip` riduce la memoria ma non la CPU, perché i punti saltati vengono comunque decompressi. [letto] — [laslaz-decoder.ts laz-rs](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/src/lib/laz-rs-wasm/laslaz-decoder.ts)

### Inferences
- [dedotto] Il decoder laz-perf di loaders.gl è una copia vecchia e pesante (673 KB). La strada laz-rs è quella moderna.
- [dedotto] Per vendorizzare senza bundler, loaders.gl intero è sproporzionato. Conviene prendere i soli tre file `laz_rs_wasm*`.

### Gaps
- Non ho potuto leggere la documentazione ufficiale aggiornata del LASLoader (pagina vuota a WebFetch, `.md` su GitHub in 404 ai percorsi provati).
- Non so quale dei due decoder sia il default nella 4.4.1.

## Come decodificano LAZ Potree, plas.io e altri viewer

### Takeaway
Tutti usano laz-perf in WASM e decodificano **in Web Worker**:
- **Potree** dalla PR #1381 (dicembre 2023), tramite copc.js;
- **plas.io** con laz-perf vendorizzato nella cartella `workers`;
- **Giro3D** con copc.js + laz-perf in un pool di worker, attivo per default, e `locateFile` verso una cartella configurabile.

### Cited Findings
- **Potree, PR #1381.** Titolo «Add initial COPC and LAS 1.4 support», di connormanning, aperta il 29/11/2023 e unita il 12/12/2023 in `develop`. [letto] — [Potree PR #1381](https://github.com/potree/potree/pull/1381)
  - Il LaszipLoader è aggiornato a «the most recent laz-perf/WASM (via copc.js)» e impacchettato UMD con copc-umd.
  - La decompressione avviene in `EptLaszipDecoderWorker`, dove «laszip data is decompressed and extracted into buffers».
- **Potree, file dei worker.** Le build Potree contengono `LASLAZWorker.js`, `LASDecoderWorker.js`, `EptLaszipDecoderWorker.js` e `BinaryDecoderWorker.js`. [seconda mano, da elenchi di directory] — [3d.wlu.edu v21 workers](https://3d.wlu.edu/v21/build/potree/workers)
- **plas.io.** Usa una build WASM di laz-perf vendorizzata nella cartella dei worker, aggiornata copiando i nuovi `.js` e `.wasm`. Un mirror elenca `laz-perf.js` accanto a `laz-loader-worker.js`. [seconda mano] — [uav4geo/plasio](https://github.com/uav4geo/plasio); [mirror UCLA plasio workers](https://www.pointcloud.ucla.edu/libs/plasio/workers/?C=S&O=D)
- **Giro3D, LASSource.** [letto] — [Giro3D LASSource.ts](https://unpkg.com/@giro3d/giro3d@0.43.1/src/sources/LASSource.ts)
  - Usa `Las.PointData.decompressFile(data, lazPerf)`.
  - Usa un pool di worker (`enableWorkers ?? true`); senza worker la doc parla di «noticeable cost in performance».
  - Scarica il file intero in memoria.
- **Giro3D, configurazione.** [letto] — [Giro3D config.ts](https://app.unpkg.com/@giro3d/giro3d@2.0.3/files/src/sources/las/config.ts)
  - `DEFAULT_LAZPERF_PATH = 'https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/lib'` si cambia con `setLazPerfPath()`.
  - L'avvio usa `LazPerf.create({ locateFile: (file) => `${wasmPath}/${file}` })`.
  - In alternativa si passa `wasmBinary`.

### Inferences
- [dedotto] Lo schema condiviso è: worker con un'istanza LazPerf, `ArrayBuffer` trasferito al worker, decodifica e restituzione di Float32Array/TypedArray trasferibili.
- [dedotto] Il default di Giro3D punta a un CDN. Per un'app senza CDN si replica `locateFile` verso la cartella vendorizzata.

### Gaps
- Non ho letto il sorgente di `LASLAZWorker.js` di Potree né il worker di plas.io.

## Numeri pratici: velocità, memoria per 10-50 milioni di punti, necessità del Worker

### Takeaway
Non ho trovato **nessun benchmark pubblicato e affidabile** in punti al secondo per laz-perf o laz-rs WASM nel browser, quindi la velocità va misurata. La memoria invece si calcola dalla dimensione del record:
- con il formato 3 (34 B) o 7 (36 B), i punti decompressi «grezzi» pesano circa 340-360 MB per 10 milioni di punti e 1,7-1,8 GB per 50 milioni;
- in più va contato il file compresso copiato nell'heap.

Il Worker non è obbligatorio tecnicamente, ma i viewer citati lo usano tutti.

### Cited Findings
- **Velocità.** La ricerca non ha trovato benchmark di decodifica LAZ in WASM nel browser in punti al secondo. L'unico README con benchmark (il fork SharperShape) era irraggiungibile, perché il dominio è fuori dalla rete consentita. [seconda mano] — ricerca WebSearch
- **Dimensioni dei record usate nei calcoli.** Il formato 3 ha record da 34 byte (test laz-perf). [letto] — [file.test.ts](https://raw.githubusercontent.com/hobuinc/laz-perf/master/js/src/test/file.test.ts)
- **Limiti di memoria.** L'heap laz-perf parte da 256 KiB, cresce e ha massimo 2 GiB. [letto] — [lib/web/laz-perf.js](https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/lib/web/laz-perf.js)
- **Worker in Giro3D.** Giro3D usa i worker per default e documenta un costo di prestazioni senza worker. [letto] — [Giro3D LASSource.ts](https://unpkg.com/@giro3d/giro3d@0.43.1/src/sources/LASSource.ts)
- **Decodifica punto per punto.** Il decoder laz-rs di loaders.gl decomprime un punto per chiamata, e i punti saltati costano CPU comunque. [letto] — [laslaz-decoder.ts laz-rs](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/src/lib/laz-rs-wasm/laslaz-decoder.ts)

### Inferences
- [dedotto] Per 50 milioni di punti **non** si deve tenere in memoria il record grezzo. Si decodifica a blocchi e si convertono subito i punti in `Float32Array` (XYZ) più eventuale colore `Uint8Array`, oppure si decima.
  - Con XYZ float32 + RGB uint8 si spendono 15 B/punto, cioè circa 150 MB per 10 milioni di punti e circa 750 MB per 50 milioni, oltre al file LAZ.
- [dedotto] Il LAZ compresso deve stare tutto nell'heap WASM, che ha un limite di 2 GiB, e anche il buffer di uscita conta.
- [dedotto] Un ciclo di 10-50 milioni di chiamate `getPoint` sul thread principale blocca l'interfaccia per secondi. Il Worker serve per la reattività, non per la correttezza.
- [dedotto] La decodifica LAZ è sequenziale dentro un chunk, ma i chunk (tipicamente 50.000 punti) sono indipendenti. Con la tabella dei chunk e `ChunkDecoder` si può parallelizzare su più worker; questo è un raffinamento, non un requisito.

### Gaps
- Mancano numeri misurati di punti al secondo, in Chrome o Firefox, per laz-perf e laz-rs WASM: serve un banco proprio.
- Manca il rapporto di compressione tipico LAZ/LAS da una fonte primaria.

## Insidie: MIME application/wasm, locateFile, avvio sincrono o asincrono, SharedArrayBuffer

### Takeaway
- **SharedArrayBuffer:** non serve per nessuno dei due, perché nessuna build usa thread. Quindi non servono COOP/COEP.
- **Il `.wasm`:** va trovato con `locateFile` (laz-perf) o con il path/URL passato a `init` (laz-rs).
- **MIME:** con il MIME sbagliato `instantiateStreaming` fallisce, ma laz-perf ripiega da solo sull'ArrayBuffer.
- **Avvio:** asincrono per entrambi. laz-rs offre anche `initSync` se i byte sono già in mano.

### Cited Findings
- **laz-perf.** [letto] — [lib/web/laz-perf.js](https://cdn.jsdelivr.net/npm/laz-perf@0.0.7/lib/web/laz-perf.js)
  - Nel codice non c'è nessun riferimento a `SharedArrayBuffer` né a pthread.
  - Usa `instantiateStreaming` con ripiego su ArrayBuffer se fallisce.
  - Accetta `locateFile` e `wasmBinary`.
  - La factory restituisce una Promise.
- **laz-rs-wasm.** [letto] — [laz_rs_wasm.d.ts](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/src/libs/laz-rs-wasm/laz_rs_wasm.d.ts)
  - Ha `__wbg_init(module_or_path)` asincrono, che accetta `RequestInfo | URL | Response | BufferSource | WebAssembly.Module`, e `initSync(BufferSource | WebAssembly.Module)` sincrono.
- **Esempio di `locateFile` verso una cartella.** Giro3D usa `LazPerf.create({ locateFile: (file) => `${wasmPath}/${file}` })`. [letto] — [Giro3D config.ts](https://app.unpkg.com/@giro3d/giro3d@2.0.3/files/src/sources/las/config.ts)

### Inferences
- [dedotto] Netlify serve già i `.wasm` come `application/wasm`. In ogni caso c'è il ripiego, oppure si può fare `fetch` e passare `wasmBinary`/`initSync`, che rende il MIME irrilevante.
- [dedotto] `locateFile` di default risolve rispetto allo script corrente (`scriptDirectory`). Con un caricamento non standard (incarto ESM, Blob worker) va passato esplicitamente.
- [dedotto] Insidia sui formati: laz-perf non segnala i formati 4, 5, 9 e 10. Il chiamante deve leggere `getPointFormat()`/l'header e rifiutare con un messaggio.
- [dedotto] Insidia LAS 1.4: il conteggio dei punti va preso dal campo a 64 bit. laz-perf `getCount()` lo fa già (test «not legacy point count»). laz-rs restituisce `num_points` come `bigint` e va convertito con `Number()`.
- [dedotto] `HEAPU8` può cambiare buffer quando lo heap cresce. Le viste `Uint8Array` su `HEAPU8.buffer` vanno ricreate dopo ogni `_malloc`, ed è questo che fa copc.js ricreando la vista a ogni punto.

### Gaps
- Non ho letto la glue JS di laz-rs-wasm per confermare il suo comportamento quando il MIME è sbagliato (wasm-bindgen di solito avvisa e ripiega, ma qui non è verificato).
