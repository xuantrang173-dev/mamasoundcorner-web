import sys
from rembg import new_session, remove
from PIL import Image, ImageOps, ImageFilter, ImageEnhance
s=new_session('isnet-general-use')
BG=(246,239,230)
def proc(src,dst,W=1200,H=1500,pad=0.1,cover=True):
    im=ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((1800,1800))
    im=ImageEnhance.Brightness(im).enhance(1.04); im=ImageEnhance.Contrast(im).enhance(1.03)
    o=remove(im,session=s,post_process_mask=True)
    from hole import holes
    a=(holes(im,o.split()[3]) if cover else o.split()[3].point(lambda v:255 if v>128 else 0)).filter(ImageFilter.GaussianBlur(1))
    o.putalpha(a); o=o.crop(a.getbbox())
    sc=min(W*(1-2*pad)/o.width,H*(1-2*pad)/o.height); o=o.resize((int(o.width*sc),int(o.height*sc)),Image.LANCZOS)
    c=Image.new('RGB',(W,H),BG)
    sh=Image.new('L',(W,H),0); x=(W-o.width)//2; y=(H-o.height)//2
    sh.paste(o.split()[3].point(lambda v:90 if v else 0),(x+14,y+22)); sh=sh.filter(ImageFilter.GaussianBlur(22))
    c.paste(Image.new('RGB',(W,H),(120,95,80)),(0,0),sh)
    c.paste(o,(x,y),o); c.save(dst,quality=82)
for a,b in zip(sys.argv[1::2],sys.argv[2::2]):
    cv=not a.endswith(':inside'); proc(a.replace(':inside',''),b,cover=cv); print(b)
