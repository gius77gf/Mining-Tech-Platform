# Checkpoint — la banda d'incertezza della perforazione nel modulo, e la decisione 98

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `simulaPerforazione` (pagina, Monte Carlo del burden al piede) → `simulaPerforazioneDi(d, N, kpiDi)` nel modulo,
  parola per parola (stessi numeri in 12 casi su 12, misurati in scratchpad prima). La pagina tiene il legame in una
  riga e non importa più `_rngDa`, `_perc`, `fileDeiFori`, `distanzaDaSpezzata` (non li usa più). Il calcolo della
  pezzatura arriva come funzione ed è chiamato solo se serve.
- +7 prove in run-kpi (3408); aggiornate tre prove che contavano gli usi nella pagina (G24, G25, «le cinque sono
  uscite»: 10 → 8). Controprove 6/6 su worktree.
- ⚠️ Trovato e NON corretto: la deviazione sorteggiata ha media = 64% del valore del campo (fattore 0,7978 moltiplicato
  invece che diviso). Sbaglia in tutte e tre le letture che il mondo dà al «% della lunghezza» (media, scarto tipo,
  massimo). Ricerca in `research_notes/Deviazione dei fori come statistica/` (e75094d8). È la **decisione 98**.
- Unità committata DA UNA WORKTREE dello scratchpad (`simperf/wt`) perché il giro del browser stava girando: i file
  di prodotto della cartella viva non sono stati toccati. La cartella viva va portata avanti con `git merge --ff-only`.
- Numeri: 3.916 prove, 4791 asserzioni, condivisi 506/506, genesi-data 324/324. giro-node 47/0 sulla copia.

## Prossimo passo atomico
Applicare la seconda unità già pronta in scratchpad: `_fragCurveSVG` nel modulo (`simperf/applica2.py <radice>`,
prove in `simperf/test2.txt` da inserire prima di `test("Genesi · G7b \`spostamentoNelMondo\``, e la prova del
pannello 3D che legge il corpo dal modulo — stato completo in `simperf/pag.dopo2.html`, `mod.dopo2.js`,
`runkpi.dopo2.mjs`). Controprove già fatte 6/6. Poi numeri (+6 → 3.922) e commit.
Dopo: leggere il giro del browser `scratchpad/giro-genesi-6.log` con `leggi-giro.mjs`, riprendere con `--da=`.

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
