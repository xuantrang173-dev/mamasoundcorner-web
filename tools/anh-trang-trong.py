import sys, numpy as np
from PIL import Image, ImageOps, ImageEnhance, ImageFilter
from scipy import ndimage
from rembg import new_session, remove
s=new_session('isnet-general-use'); BG=(246,239,230)
def run(src,dst,W=1200,H=1500,pad=0.08):
    im=ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((1800,1800))
    im=ImageEnhance.Brightness(im).enhance(1.04)
    m=np.asarray(remove(im,session=s).split()[3])>128
    lab,n=ndimage.label(m); m=lab==(np.bincount(lab.ravel())[1:].argmax()+1)   # khối lớn nhất = cuốn sách
    m=ndimage.binary_fill_holes(m)                                               # lấp vết khuyết trên trang
    a=np.asarray(im).astype(float); Hh,Ww=m.shape
    b=np.concatenate([a[:25].reshape(-1,3),a[-25:].reshape(-1,3),a[:,:25].reshape(-1,3),a[:,-25:].reshape(-1,3)])
    mu=b.mean(0); inv=np.linalg.inv(np.cov(b.T)+np.eye(3)*20); d=a-mu
    wood=(np.einsum('ijk,kl,ijl->ij',d,inv,d)<12)&m
    ys,xs=np.where(m); x0,x1=xs.min(),xs.max(); bw=x1-x0
    zone=np.zeros_like(m); zone[:,x0:int(x0+0.22*bw)]=True; zone[:,int(x1-0.22*bw):x1+1]=True   # chỉ vùng quai hai bên
    wood=ndimage.binary_opening(wood&zone,iterations=2)
    lab,n=ndimage.label(wood)
    for i in range(1,n+1):
        c=lab==i
        if c.sum()>0.002*Hh*Ww: m[ndimage.binary_dilation(ndimage.binary_fill_holes(ndimage.binary_closing(c,iterations=6)),iterations=4)]=False
    al=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
    o=im.copy(); o.putalpha(al); o=o.crop(al.getbbox())
    sc=min(W*(1-2*pad)/o.width,H*(1-2*pad)/o.height); o=o.resize((int(o.width*sc),int(o.height*sc)),Image.LANCZOS)
    cv=Image.new('RGB',(W,H),BG); x=(W-o.width)//2; y=(H-o.height)//2
    sh=Image.new('L',(W,H),0); sh.paste(o.split()[3].point(lambda v:90 if v else 0),(x+12,y+20)); sh=sh.filter(ImageFilter.GaussianBlur(20))
    cv.paste(Image.new('RGB',(W,H),(120,95,80)),(0,0),sh); cv.paste(o,(x,y),o); cv.save(dst,quality=82)
for a,b in zip(sys.argv[1::2],sys.argv[2::2]): run(a,b)
