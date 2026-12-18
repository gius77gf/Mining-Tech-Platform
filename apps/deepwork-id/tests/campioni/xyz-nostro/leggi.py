# Fa leggere i ritagli .xyz scritti da Genesi a due programmi di ALTRI e scrive quello che hanno letto in
# `letto-da-altri.json`. Uso:  python3 leggi.py   (dalla cartella; servono open3d-cpu==0.20.0 e CloudCompare 2.11,
# `apt-get install cloudcompare`, lanciato senza schermo con QT_QPA_PLATFORM=offscreen).
# CloudCompare si apre con -GLOBAL_SHIFT AUTO: senza, in modalita' silenziosa tiene le coordinate UTM a 32 bit e le
# arrotonda di qualche centimetro (difetto suo, non del file).
import json, os, subprocess, glob, tempfile
import numpy as np, open3d as o3d
QUI = os.path.dirname(os.path.abspath(__file__)); fuori = {}
for f in sorted(glob.glob(os.path.join(QUI, '*.xyz'))):
    nome = os.path.basename(f)[:-4]
    p = o3d.io.read_point_cloud(f, format='xyz')
    r = {'open3d': {'xyz': np.asarray(p.points).tolist()}}
    with tempfile.TemporaryDirectory() as t:
        out = os.path.join(t, 'cc.asc')
        subprocess.run(['CloudCompare', '-SILENT', '-AUTO_SAVE', 'OFF', '-O', '-GLOBAL_SHIFT', 'AUTO', f, '-C_EXPORT_FMT', 'ASC',
                        '-PREC', '6', '-ADD_HEADER', '-SAVE_CLOUDS', 'FILE', out], env={**os.environ, 'QT_QPA_PLATFORM': 'offscreen'},
                       check=True, capture_output=True, timeout=120)
        righe = open(out).read().split('\n'); testa = righe[0].lstrip('/').split()
        val = [list(map(float, x.split())) for x in righe[1:] if x.strip()]
        r['cloudcompare'] = {'colonne': testa, 'xyz': [v[:3] for v in val],
                             'rgb': [v[3:6] for v in val] if 'R' in testa else None}
    fuori[nome] = r
json.dump(fuori, open(os.path.join(QUI, 'letto-da-altri.json'), 'w'), indent=1)
print(len(fuori), 'ritagli letti da Open3D e CloudCompare')
