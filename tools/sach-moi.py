"""Xử lý sách Trang vừa nhập qua /admin (Trạng thái: Chờ viết bài).

Chạy: python3 tools/sach-moi.py            -> liệt kê sách chờ viết
      python3 tools/sach-moi.py <slug>     -> cấp mã ML-xxxx, tách nền ảnh, ghi vào images
Sau đó Claude viết phần 2 trong src/content/books/<slug>.json, chuyển status sang cho-duyet, rồi push.
Ảnh dọc (bìa, trang lẻ) dùng anh-bia.py; ảnh ngang (sách mở 2 trang) dùng anh-trang-trong.py.
"""
import json, glob, os, re, subprocess, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOKS = os.path.join(ROOT, 'src/content/books')
TOOLS = os.path.join(ROOT, 'tools')

def load():
    out = {}
    for f in sorted(glob.glob(f'{BOOKS}/*.json')):
        out[os.path.basename(f)[:-5]] = json.load(open(f))
    return out

def next_sku(books):
    n = [int(m.group(1)) for b in books.values() if (m := re.match(r'ML-(\d+)', b.get('sku') or ''))]
    return f'ML-{(max(n) if n else 0) + 1:04d}'

books = load()
if len(sys.argv) < 2:
    for slug, b in books.items():
        if b.get('status') == 'cho-viet':
            print(slug, '|', b.get('title'), '|', len(b.get('photos') or []), 'ảnh |', b.get('note') or '')
    sys.exit()

slug = sys.argv[1]; b = books[slug]
b['sku'] = b.get('sku') or next_sku(books)
out_dir = os.path.join(ROOT, 'public/img/library', b['sku']); os.makedirs(out_dir, exist_ok=True)
imgs = []
for i, p in enumerate(b.get('photos') or [], 1):
    src = os.path.join(ROOT, 'public', p.lstrip('/')); dst = os.path.join(out_dir, f'{i}.webp')
    w, h = ImageOps.exif_transpose(Image.open(src)).size
    tool = 'anh-trang-trong.py' if w / h > 1.15 else 'anh-bia.py'
    subprocess.run([sys.executable, tool, src, dst], cwd=TOOLS, check=True)
    imgs.append(f"/img/library/{b['sku']}/{i}.webp")
b['images'] = imgs
json.dump(b, open(f'{BOOKS}/{slug}.json', 'w'), ensure_ascii=False, indent=2)
print(b['sku'], imgs)
