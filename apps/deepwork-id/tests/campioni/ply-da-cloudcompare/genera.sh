#!/bin/sh
# Campioni di una NUVOLA scritti DA UN ALTRO: CloudCompare, non il nostro codice (metodo del 26/11).
# Uso:  sh genera.sh <cartella di uscita>     (serve CloudCompare: apt-get install cloudcompare; qui la 2.11.3)
#
# 19/12 — la nuvola in coordinate UTM di `../xyz-da-open3d/xyz_utm.xyz` (dieci decimali), aperta e risalvata in PLY:
#   binario.ply — PLY binario: CloudCompare scrive le coordinate in DOPPIA precisione, niente si perde;
#   testo.ply   — PLY in testo: le scrive a SEI cifre significative, quindi in UTM «4.50005e+06» = passi di 10 m sul
#                 nord e di 1 m sull'est. Con «-GLOBAL_SHIFT AUTO» CloudCompare sposta per lavorare e rimette le
#                 coordinate vere quando salva: il difetto è nel formato con cui le scrive, non nello spostamento.
#   mesh.obj, mesh_testo.ply — (19/12, sera) una SUPERFICIE: la parete di `../mesh-da-trimesh/fronte.obj` portata in UTM
#                 (est 512.345,678, quota +312,5, nord −5.012.345,678 sull'asse Z, come la scrive trimesh), risalvata da
#                 CloudCompare in OBJ (dodici decimali: niente si perde) e in PLY testo (sei cifre: 10 m sul nord).
set -e
OUT=$(cd "${1:-.}" && pwd)
QUI=$(cd "$(dirname "$0")" && pwd)
TMP=$(mktemp -d)
cp "$QUI/../xyz-da-open3d/xyz_utm.xyz" "$TMP/in.xyz"
awk '/^v /{printf "v %.6f %.6f %.6f\n", $2+512345.678, $3+312.5, $4-5012345.678; next} {print}' "$QUI/../mesh-da-trimesh/fronte.obj" > "$TMP/parete.obj"
cd "$TMP"
QT_QPA_PLATFORM=offscreen CloudCompare -SILENT -AUTO_SAVE OFF -O -GLOBAL_SHIFT AUTO in.xyz -C_EXPORT_FMT PLY -SAVE_CLOUDS FILE binario.ply > /dev/null 2>&1
QT_QPA_PLATFORM=offscreen CloudCompare -SILENT -AUTO_SAVE OFF -O -GLOBAL_SHIFT AUTO in.xyz -C_EXPORT_FMT PLY -PLY_EXPORT_FMT ASCII -SAVE_CLOUDS FILE testo.ply > /dev/null 2>&1
QT_QPA_PLATFORM=offscreen CloudCompare -SILENT -AUTO_SAVE OFF -O -GLOBAL_SHIFT AUTO parete.obj -M_EXPORT_FMT OBJ -SAVE_MESHES FILE mesh.obj > /dev/null 2>&1
QT_QPA_PLATFORM=offscreen CloudCompare -SILENT -AUTO_SAVE OFF -O -GLOBAL_SHIFT AUTO parete.obj -M_EXPORT_FMT PLY -PLY_EXPORT_FMT ASCII -SAVE_MESHES FILE mesh_testo.ply > /dev/null 2>&1
# la data che CloudCompare scrive nell'intestazione cambia a ogni giro: si toglie, così il file è lo stesso
for f in binario.ply testo.ply mesh_testo.ply; do grep -av '^comment Created [0-9]' "$f" > "$OUT/$f"; done
grep -av '^# Created [0-9]' mesh.obj > "$OUT/mesh.obj"
cat > "$OUT/verita.json" <<'J'
{
 "generatore": "CloudCompare 2.11.3",
 "binario.ply": { "tipo": "double", "passo": null },
 "testo.ply": { "tipo": "testo, sei cifre significative", "passo_m": [1, 10, 0.001] },
 "mesh.obj": { "tipo": "OBJ, dodici decimali", "passo": null },
 "mesh_testo.ply": { "tipo": "PLY testo, sei cifre significative", "passo_m": [1, 0.001, 10], "facce": 3360 },
 "nota": "la nuvola di ../xyz-da-open3d/xyz_utm.xyz (60 punti, est ~500.000, nord ~4.500.000)"
}
J
rm -rf "$TMP"
echo "scritti binario.ply, testo.ply, mesh.obj, mesh_testo.ply, verita.json"
