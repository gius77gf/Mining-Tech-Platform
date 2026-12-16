# Checkpoint — 2026-12-16T18:08:14Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
356fbb5b

## Completato
Genesi, import volata JSON: carica_kg e profondita_m di `default` aggiunte all'elenco campiIllegibili della pagina.
Banco genesi-import-rovinato esteso a 9 prove (controprova 5/5, uscita 0 nei due versi). run-kpi 3477 con guardia
e controprova. Prove 3.990, asserzioni 4.885.

## Stato
giro-genesi-29 ancora in corso su 055e86e5 (pid 17990).

## Prossimo passo atomico
Leggere giro-genesi-29 con leggi-giro.mjs appena finisce; poi giro-genesi-30 su HEAD con --solo=genesi- per misurare
i banchi nuovi (fronte-obj-utm, xml-campi-illeggibili) e quello esteso (import-rovinato) sul committato.
