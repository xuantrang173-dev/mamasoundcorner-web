"""Ảnh cho 3 thẻ "Hành trình của mẹ" ở trang chủ (khóa học, học liệu, kho sách).

Ghép ảnh thật của từng sản phẩm thành một cảnh 4:3 cùng một kiểu: nền màu riêng
cho mỗi loại, 3 món xếp xòe có bóng đổ. Chữ nhãn đặt bằng HTML trên ảnh.

Chạy: python3 tools/anh-hanh-trinh.py   (ghi vào public/img/home/)
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / 'public/img'
OUT = IMG / 'home'
W, H = 960, 720


def bg(c1, c2, dots):
    """Nền dọc chuyển màu nhẹ + vài chấm tròn mờ."""
    im = Image.new('RGB', (W, H), c1)
    top, bot = Image.new('RGB', (W, H), c1), Image.new('RGB', (W, H), c2)
    mask = Image.linear_gradient('L').resize((W, H))
    im = Image.composite(bot, top, mask)
    d = ImageDraw.Draw(im, 'RGBA')
    for x, y, r, col in dots:
        d.ellipse((x - r, y - r, x + r, y + r), fill=col)
    return im


def cutout(path, crop_bg=None):
    """Mở ảnh; với ảnh chụp sách nền kem thì tách nền thành trong suốt."""
    im = Image.open(path).convert('RGBA')
    if crop_bg:
        r, g, b = crop_bg
        a = np.asarray(im.convert('RGB')).astype('int16')
        # pixel khác màu nền quá ngưỡng thì giữ
        dist = abs(a[..., 0] - r) + abs(a[..., 1] - g) + abs(a[..., 2] - b)
        m = Image.fromarray(((dist > 34) * 255).astype('uint8'))
        m = m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
        bbox = m.getbbox()
        im.putalpha(m.filter(ImageFilter.GaussianBlur(.8)))
        im = im.crop(bbox)
    return im


def card(im, w, radius=10, border=0):
    """Thu về rộng w, bo góc, viền trắng tùy chọn."""
    h = round(im.height * w / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    if border:
        frame = Image.new('RGBA', (w + 2 * border, h + 2 * border), (255, 255, 255, 255))
        frame.alpha_composite(im, (border, border))
        im = frame
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius, fill=255)
    if im.mode == 'RGBA':
        m = ImageChops.multiply(m, im.getchannel('A'))
    im.putalpha(m)
    return im


def place(base, im, cx, cy, angle):
    im = im.rotate(angle, resample=Image.BICUBIC, expand=True)
    x, y = round(cx - im.width / 2), round(cy - im.height / 2)
    sh = Image.new('RGBA', base.size, (0, 0, 0, 0))
    a = im.getchannel('A').point(lambda v: v * 0.32)
    blk = Image.new('RGBA', im.size, (58, 36, 48, 255))
    blk.putalpha(a)
    sh.alpha_composite(blk, (x + 6, y + 16))
    base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    base.alpha_composite(im, (x, y))


def save(base, name):
    OUT.mkdir(parents=True, exist_ok=True)
    base.convert('RGB').save(OUT / name, 'WEBP', quality=84, method=6)
    print('->', OUT / name)


# 1. Khóa học phát âm: sổ tracker 30 ngày + sách hướng dẫn + trang bài âm IPA.
# Bản 4:3 cho thẻ, bản vuông làm ảnh đầu trong trang sản phẩm.
def khoa_hoc(name, h):
    global H
    H, dy = h, (h - 720) // 2
    b = bg((236, 228, 244), (222, 211, 236), [(120, 110 + dy, 150, (255, 255, 255, 90)), (860, 620 + dy, 190, (255, 255, 255, 70))]).convert('RGBA')
    place(b, card(cutout(IMG / 'sp/eb-3.webp'), 300), 250, 400 + dy, 9)
    place(b, card(cutout(IMG / 'sp/eb-1.webp'), 310), 710, 400 + dy, -8)
    place(b, card(cutout(IMG / 'sp/dt-1.webp'), 340), 480, 390 + dy, 0)
    save(b, name)
    H = 720


khoa_hoc('khoa-hoc.webp', 720)
khoa_hoc('khoa-hoc-vuong.webp', 960)

# 2. Tài liệu thực hành: truyện cảm xúc + truyện bài hát + worksheet
b = bg((253, 236, 224), (248, 222, 208), [(840, 120, 170, (255, 255, 255, 90)), (110, 640, 160, (255, 255, 255, 70))]).convert('RGBA')
place(b, card(cutout(IMG / 'sp/ws-1.webp'), 270, border=0), 740, 360, 8)
place(b, card(cutout(IMG / 'bia/lv-twinkle-twinkle-little-star.webp'), 520, border=8), 400, 285, -5)
place(b, card(cutout(IMG / 'bia/lf-benny-the-little-bunny-loves-mama.webp'), 540, border=8), 460, 515, 3)
save(b, 'tai-lieu.webp')

# 3. Kho sách cho con: ảnh chụp sách thật trong Mama's Library
cream = (248, 238, 230)
b = bg((226, 238, 226), (208, 226, 210), [(150, 130, 170, (255, 255, 255, 90)), (850, 610, 180, (255, 255, 255, 70))]).convert('RGBA')
place(b, card(cutout(IMG / 'library/ML-0005/1.webp', crop_bg=cream), 300, radius=4), 230, 380, -9)
place(b, card(cutout(IMG / 'library/ML-0022/1.webp', crop_bg=cream), 300, radius=4), 730, 380, 8)
place(b, card(cutout(IMG / 'library/ML-0012/1.webp', crop_bg=cream), 350, radius=4), 480, 375, 0)
save(b, 'kho-sach.webp')
