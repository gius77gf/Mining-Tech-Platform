#!/bin/sh
# Campioni di una NUVOLA scritti DA UN ALTRO: CloudCompare, non il nostro codice (metodo del 26/11).
# Uso:  sh genera.sh <cartella di uscita>     (serve CloudCompare: apt-get install cloudcompare; qui la 2.11.3)
#
# 19/12 — la nuvola in coordinate UTM di `../xyz-da-open3d/xyz_utm.xyz` (dieci decimali), aperta e risalvata in PLY:
#   binario.ply — PLY binario: CloudCompare scrive le coordinate in DOPPIA precisione, niente si perde;
#   testo.ply   — PLY in testo: le scrive a SEI cifre significative, quindi in UTM «4.50005e+06» = passi di 10 m sul
#                 nord e di 1 m sull'est. Con «-GLOBAL_SHIFT AUTO» CloudCompare sposta per lavorare e rimette le
#                 coordinate vere quando salva: il difetto è nel formato con cui le scrive, non nello spostamento.
set -e
OUT=$(cd "${1:-.}" && pwd)
QUI=$(cd "$(dirname "$0")" && pwd)
TMP=$(mktemp -d)
cp "$QUI/../xyz-da-open3d/xyz_utm.xyz" "$TMP/in.xyz"
cd "$TMP"
QT_QPA_PLATFORM=offscreen CloudCompare -SILENT -AUTO_SAVE OFF -O -GLOBAL_SHIFT AUTO in.xyz -C_EXPORT_FMT PLY -SAVE_CLOUDS FILE binario.ply > /dev/null 2>&1
QT_QPA_PLATFORM=offscreen CloudCompare -SILENT -AUTO_SAVE OFF -O -GLOBAL_SHIFT AUTO in.xyz -C_EXPORT_FMT PLY -PLY_EXPORT_FMT ASCII -SAVE_CLOUDS FILE testo.ply > /dev/null 2>&1
# la data che CloudCompare scrive nell'intestazione cambia a ogni giro: si toglie, così il file è lo stesso
for f in binario.ply testo.ply; do grep -av '^comment Created [0-9]' "$f" > "$OUT/$f"; done
cat > "$OUT/verita.json" <<'J'
{
 "generatore": "CloudCompare 2.11.3",
 "binario.ply": { "tipo": "double", "passo": null },
 "testo.ply": { "tipo": "testo, sei cifre significative", "passo_m": [1, 10, 0.001] },
 "nota": "la nuvola di ../xyz-da-open3d/xyz_utm.xyz (60 punti, est ~500.000, nord ~4.500.000)"
}
J
rm -rf "$TMP"
echo "scritti binario.ply, testo.ply, verita.json"
