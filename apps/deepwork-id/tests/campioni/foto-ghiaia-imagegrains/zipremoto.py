# Legge un file dentro uno zip remoto senza scaricarlo tutto (richieste HTTP a intervalli). Uso in prepara.mjs.
import sys, io, zipfile, urllib.request, os
URL=sys.argv[1]; OUT=sys.argv[2]; azione=sys.argv[3]; nomi=sys.argv[4:]
class Remoto(io.RawIOBase):
    def __init__(s,url):
        s.url=url; s.pos=0
        r=urllib.request.urlopen(urllib.request.Request(url,method='HEAD'),timeout=60)
        s.size=int(r.headers['Content-Length']); s.letti=0
    def seekable(s): return True
    def readable(s): return True
    def tell(s): return s.pos
    def seek(s,o,w=0):
        s.pos = o if w==0 else (s.pos+o if w==1 else s.size+o); return s.pos
    def readinto(s,b):
        n=len(b)
        if n==0 or s.pos>=s.size: return 0
        fine=min(s.pos+n,s.size)-1
        r=urllib.request.urlopen(urllib.request.Request(s.url,headers={'Range':f'bytes={s.pos}-{fine}'}),timeout=120)
        d=r.read(); b[:len(d)]=d; s.pos+=len(d); s.letti+=len(d); return len(d)
f=io.BufferedReader(Remoto(URL),buffer_size=1<<20)
z=zipfile.ZipFile(f)
if azione=='elenco':
    for i in z.infolist(): print(i.filename, i.file_size)
else:
    for n in nomi:
        dst=os.path.join(OUT,os.path.basename(n)); open(dst,'wb').write(z.read(n)); print('scritto',dst,os.path.getsize(dst))
print('byte scaricati:',f.raw.letti, file=sys.stderr)
