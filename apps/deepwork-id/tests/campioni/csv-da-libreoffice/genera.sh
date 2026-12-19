#!/bin/sh
# Un CSV della legge di sito salvato da un FOGLIO DI CALCOLO nella codifica di Windows (1252), come lo salva Excel in
# italiano con «CSV (separato da punto e virgola)». Lo scrive LibreOffice (headless) partendo da sito_origine_utf8.csv.
# Uso, dalla cartella:  sh genera.sh        (serve LibreOffice: soffice)
# Filtri: lettura UTF-8 (76) in italiano (1040); scrittura col punto e virgola (59), virgolette (34), Windows-1252 (1).
set -e
T=$(mktemp -d)
soffice --headless --infilter="CSV:59,34,76,1,,1040" --convert-to ods --outdir "$T" sito_origine_utf8.csv
soffice --headless --convert-to 'csv:Text - txt - csv (StarCalc):59,34,1,1,,1040' --outdir "$T" "$T/sito_origine_utf8.ods"
cp "$T/sito_origine_utf8.csv" sito_windows1252.csv
# 19/12 — I PUNTI DEL TOPOGRAFO salvati da LibreOffice in italiano: «Punto, Est, Nord, Quota, Descrizione», una descrizione
# con lo spazio. Col punto e virgola (59) e con la virgola (44): LibreOffice scrive il punto decimale in tutt'e due.
soffice --headless --infilter="CSV:59,34,76,1,,1040" --convert-to ods --outdir "$T" punti_origine_utf8.csv
soffice --headless --convert-to 'csv:Text - txt - csv (StarCalc):59,34,76,1,,1040' --outdir "$T/pv" "$T/punti_origine_utf8.ods"
soffice --headless --convert-to 'csv:Text - txt - csv (StarCalc):44,34,76,1,,1040' --outdir "$T/virg" "$T/punti_origine_utf8.ods"
cp "$T/pv/punti_origine_utf8.csv" punti_puntoevirgola.csv
cp "$T/virg/punti_origine_utf8.csv" punti_virgola.csv
rm -rf "$T"
# 19/12 — gli stessi due fogli in UNICODE (UTF-16 con la marca `FF FE`), come Excel con «Testo Unicode (*.txt)» e
# LibreOffice con la codifica 65535: separati da tabulazione (9), testo fra virgolette (34). Genesi li leggeva come
# 0 punti (visore) o con un carattere nullo fra ogni lettera (legge di sito).
T=$(mktemp -d)
soffice --headless --infilter="CSV:59,34,76,1,,1040" --convert-to 'txt:Text - txt - csv (StarCalc):9,34,65535,1' --outdir "$T" punti_origine_utf8.csv
soffice --headless --infilter="CSV:59,34,76,1,,1040" --convert-to 'txt:Text - txt - csv (StarCalc):9,34,65535,1' --outdir "$T" sito_origine_utf8.csv
cp "$T/punti_origine_utf8.txt" punti_unicode.txt
cp "$T/sito_origine_utf8.txt" sito_unicode.txt
rm -rf "$T"
