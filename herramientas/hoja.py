import sys,glob,os
from PIL import Image,ImageDraw
f=sorted(glob.glob('public/muestra/*.webp'));f=[x for x in f if (len(os.path.basename(x))==8)==(sys.argv[1]=='b')]
n=7;o=Image.new('RGB',(n*230,-(-len(f)//n)*307));d=ImageDraw.Draw(o)
for i,x in enumerate(f):
    p=(i%n*230,i//n*307);o.paste(Image.open(x).convert('RGB').resize((230,307)),p);d.text((p[0]+4,p[1]+4),os.path.basename(x)[:3],fill='red')
o.save('rutas/salida/_%s.jpg'%sys.argv[1])
