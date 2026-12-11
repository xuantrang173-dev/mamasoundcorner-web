import numpy as np
from PIL import Image
from scipy import ndimage
def holes(rgb, alpha):
    """Bỏ các lỗ (quai xách) để lộ nền gỗ: vùng bên trong sách có màu giống nền viền ảnh."""
    a=np.asarray(rgb.convert('RGB')).astype(float); al=np.asarray(alpha)>128
    H,W=al.shape; b=np.concatenate([a[:20].reshape(-1,3),a[-20:].reshape(-1,3),a[:,:20].reshape(-1,3),a[:,-20:].reshape(-1,3)])
    mu=b.mean(0); cov=np.cov(b.T)+np.eye(3)*20; inv=np.linalg.inv(cov)
    d=a-mu; m=np.einsum('ijk,kl,ijl->ij',d,inv,d)
    bg=(m<20)&al
    bg=ndimage.binary_opening(bg,iterations=3)
    lab,n=ndimage.label(bg); out=al.copy()
    for i in range(1,n+1):
        comp=lab==i; area=comp.sum()
        if area<0.004*H*W: continue
        # vùng gỗ có vân: độ lệch chuẩn độ sáng thấp-vừa, ưu tiên vùng gọn (lỗ quai)
        comp=ndimage.binary_fill_holes(ndimage.binary_closing(comp,iterations=8)); out[ndimage.binary_dilation(comp,iterations=5)]=False
    return Image.fromarray((out*255).astype('uint8'))
