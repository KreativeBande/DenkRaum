# -*- coding: utf-8 -*-
"""PowerPoint-Fotoprotokoll aus Skizzenfotos in Michaelas Vorlage.
Aufruf: python3 -I build_pptx.py ARBEITSORDNER "26. – 27. Januar 2026" "Remote" [Trainerin] [Kontakt]
ARBEITSORDNER/img/s1.jpg … sN.jpg (s1 = Titelbild, s2.. = je eine Folie). Ausgabe: ARBEITSORDNER/Fotoprotokoll.pptx"""
import sys, os, io, glob, re
from PIL import Image
from pptx import Presentation
from pptx.util import Emu
HERE=os.path.dirname(os.path.abspath(__file__)); SKILL=os.path.dirname(HERE)
W=sys.argv[1]; termin=sys.argv[2]; ort=sys.argv[3]
trainerin=sys.argv[4] if len(sys.argv)>4 else 'Michaela Kühn'
kontakt=sys.argv[5] if len(sys.argv)>5 else None
out=os.path.join(W,'Fotoprotokoll.pptx')
files=sorted(glob.glob(os.path.join(W,'img','s*.jpg')), key=lambda f:int(re.search(r's(\d+)\.jpg',f).group(1)))
assert files, 'keine Bilder in img/'
def prep(f, maxw=2400):
    im=Image.open(f).convert('RGB')
    if im.width>maxw: im=im.resize((maxw, round(im.height*maxw/im.width)), Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=86,optimize=True); b.seek(0); return b, im.width/im.height
def fit(box, ar):
    l,t,w,h=box
    if w/h>ar: nw=int(h*ar); return (l+(w-nw)//2, t, nw, h)
    nh=int(w/ar); return (l, t+(h-nh)//2, w, nh)
p=Presentation(os.path.join(SKILL,'assets','template.pptx'))
# Titelfolie: Bild in den Rahmen der Vorlage, Textfeld anpassen
s1=p.slides[0]
b,ar=prep(files[0]); l,t,w,h=fit((191344,800708,7759700,5486400),ar)
s1.shapes.add_picture(b,l,t,w,h)
for sh in s1.shapes:
    if sh.has_text_frame and 'Termin' in sh.text_frame.text:
        for para in sh.text_frame.paragraphs:
            runs=para.runs; label=runs[0].text if runs else ''
            if label=='Trainerin' and len(runs)>1: runs[1].text=': '+trainerin
            if label=='Termin' and len(runs)>1: runs[1].text=': '+termin
            if label=='Ort' and len(runs)>1: runs[1].text=': '+ort
            if label=='Kontakt' and kontakt:
                for r in runs[1:]:
                    if '@' in r.text: r.text=kontakt
                    if r.hyperlink.address: r.hyperlink.address='mailto:'+kontakt
leer=[x for x in p.slide_layouts if x.name=='LEER'][0]
BOX=(600000,700000,10992000,5800000)
for f in files[1:]:
    s=p.slides.add_slide(leer)
    for ph in list(s.placeholders): ph._element.getparent().remove(ph._element)
    b,ar=prep(f); s.shapes.add_picture(b,*fit(BOX,ar))
p.save(out); print('OK',out,len(p.slides),'Folien',os.path.getsize(out)//1024,'KB')
