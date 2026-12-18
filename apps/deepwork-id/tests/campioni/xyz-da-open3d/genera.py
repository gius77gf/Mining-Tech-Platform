# Campioni di nuvole di punti per il lettore di Genesi, scritti da un ALTRO programma: Open3D.
# ────────────────────────────────────────────────────────
# Uso:  python3 genera.py <cartella di uscita>      (servono: pip install open3d-cpu==0.20.0 numpy)
#
# Perche' esistono. I lettori XYZ e PLY di Genesi (`parseXYZ` e `parsePLY` in apps/genesi/pointcloud.js) erano
# provati con testi costruiti a mano e, per il PLY, con file di `plyfile`. Open3D e' la libreria aperta piu' usata per
# le nuvole di punti, e scrive i formati di testo che arrivano davvero da chi elabora un rilievo: .xyz (solo
# coordinate), .xyzn (coordinate e normali), .xyzrgb (coordinate e colore fra 0 e 1, SENZA intestazione), .pts (il
# numero dei punti in cima, poi x y z intensita' r g b), e il PLY in testo e in binario.
# `verita.json` e' scritto da qui, RILEGGENDO i file con Open3D — non dalla suite.
# I punti sono pochi (60) di proposito: i file stanno nel repository.
import numpy as np, json, sys, os
import open3d as o3d
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); ver = {}
rng = np.random.default_rng(29)
o3d.utility.set_verbosity_level(o3d.utility.VerbosityLevel.Error)

def nuvola(N, utm, colore, normali):
    X = rng.random(N) * 120; Y = rng.random(N) * 80; Z = 300 + rng.random(N) * 25
    if utm: X = X + 500000; Y = Y + 4500000
    p = o3d.geometry.PointCloud(); p.points = o3d.utility.Vector3dVector(np.c_[X, Y, Z])
    if colore: p.colors = o3d.utility.Vector3dVector(rng.random((N, 3)))
    if normali: p.normals = o3d.utility.Vector3dVector(rng.random((N, 3)) * 2 - 1)
    return p

def scrivi(nome, ext, N=60, utm=False, colore=False, normali=False, ascii=True, nota=''):
    f = os.path.join(OUT, nome + '.' + ext)
    p = nuvola(N, utm, colore, normali)
    if ext == 'ply': o3d.io.write_point_cloud(f, p, write_ascii=ascii)
    else: o3d.io.write_point_cloud(f, p)
    r = o3d.io.read_point_cloud(f)            # la verita' e' quello che Open3D RILEGGE
    P = np.asarray(r.points); C = np.asarray(r.colors) if r.has_colors() else None
    idx = [0, N // 2, N - 1]
    ver[nome] = {'file': nome + '.' + ext, 'n': int(len(P)), 'idx': idx, 'xyz': [P[i].tolist() for i in idx],
                 'rgb': [C[i].tolist() for i in idx] if C is not None else None, 'nota': nota}

scrivi('xyz_piccole', 'xyz', nota='.xyz, solo coordinate, locali')
scrivi('xyz_utm', 'xyz', utm=True, nota='.xyz, coordinate UTM a dieci decimali')
scrivi('xyzn_normali', 'xyzn', normali=True, nota='.xyzn: le tre colonne dopo le coordinate sono NORMALI, non colore')
scrivi('xyzn_utm', 'xyzn', utm=True, normali=True, nota='.xyzn con coordinate UTM')
scrivi('xyzrgb_colore', 'xyzrgb', colore=True, nota='.xyzrgb: colore fra 0 e 1, senza intestazione')
scrivi('xyzrgb_utm', 'xyzrgb', utm=True, colore=True, nota='.xyzrgb con coordinate UTM')
scrivi('pts_colore', 'pts', colore=True, nota='.pts: numero dei punti in cima, poi x y z intensita r g b')
scrivi('pts_senza_colore', 'pts', nota='.pts senza colore')
scrivi('pts_utm', 'pts', utm=True, colore=True, nota='.pts con coordinate UTM')
scrivi('ply_testo', 'ply', colore=True, normali=True, nota='PLY in testo, coordinate double, normali e colore a 8 bit')
scrivi('ply_binario', 'ply', ascii=False, colore=True, normali=True, nota='PLY binario, coordinate double, normali e colore')
scrivi('ply_binario_utm', 'ply', ascii=False, utm=True, colore=True, nota='PLY binario con coordinate UTM')
scrivi('ply_testo_utm', 'ply', utm=True, colore=True, nota='PLY in testo con coordinate UTM: Open3D le scrive a SEI cifre significative')
with open(os.path.join(OUT, 'verita.json'), 'w') as fh: json.dump(ver, fh, indent=1)
print(len(ver), 'campioni')
