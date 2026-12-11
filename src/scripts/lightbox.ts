// Kính lúp cho ảnh sản phẩm: bấm ảnh lớn mở toàn màn hình, bấm/nhấp đúp để phóng to và kéo xem cận cảnh.
const box = document.createElement('div');
box.className = 'lb'; box.hidden = true;
box.innerHTML = '<button type="button" class="lb-x" aria-label="Đóng">×</button><button type="button" class="lb-nav lb-p" aria-label="Ảnh trước">‹</button><div class="lb-stage"><img alt="" /></div><button type="button" class="lb-nav lb-n" aria-label="Ảnh sau">›</button><span class="lb-c"></span><span class="lb-h">Chạm vào ảnh để phóng to</span>';
document.body.append(box);
const img = box.querySelector('img')!, stage = box.querySelector<HTMLElement>('.lb-stage')!, cnt = box.querySelector('.lb-c')!;
let list: string[] = [], cur = 0, zoom = false;
const set = (i: number) => { cur = (i + list.length) % list.length; img.src = list[cur]; unzoom(); cnt.textContent = list.length > 1 ? `${cur + 1} / ${list.length}` : ''; };
const unzoom = () => { zoom = false; img.style.transform = ''; stage.classList.remove('z'); };
const pan = (x: number, y: number) => { const r = stage.getBoundingClientRect(); img.style.transformOrigin = `${((x - r.left) / r.width) * 100}% ${((y - r.top) / r.height) * 100}%`; };
const open = (srcs: string[], i: number) => { list = srcs; box.hidden = false; document.body.style.overflow = 'hidden'; set(i); };
const close = () => { box.hidden = true; document.body.style.overflow = ''; };
stage.addEventListener('click', (e) => { zoom = !zoom; stage.classList.toggle('z', zoom); pan(e.clientX, e.clientY); img.style.transform = zoom ? 'scale(2.4)' : ''; });
stage.addEventListener('mousemove', (e) => { if (zoom) pan(e.clientX, e.clientY); });
stage.addEventListener('touchmove', (e) => { if (zoom) { e.preventDefault(); pan(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });
let x0 = 0; stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', (e) => { if (zoom) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) set(cur + (dx < 0 ? 1 : -1)); });
box.querySelector('.lb-x')!.addEventListener('click', close);
box.querySelector('.lb-p')!.addEventListener('click', () => set(cur - 1));
box.querySelector('.lb-n')!.addEventListener('click', () => set(cur + 1));
document.addEventListener('keydown', (e) => { if (box.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') set(cur + 1); if (e.key === 'ArrowLeft') set(cur - 1); });

// Gắn vào mọi khung ảnh lớn có class .shot.main
document.querySelectorAll<HTMLElement>('.shot.main').forEach((m) => {
  const im = m.querySelector('img'); if (!im) return;
  const z = document.createElement('button'); z.type = 'button'; z.className = 'zoom-btn'; z.setAttribute('aria-label', 'Phóng to ảnh'); z.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/></svg>';
  m.append(z); im.style.cursor = 'zoom-in';
  const go = () => {
    const thumbs = [...(m.parentElement?.querySelectorAll<HTMLElement>('.thumbs [data-src]') ?? [])].map((t) => t.dataset.src!);
    const srcs = thumbs.length ? thumbs : [im.src];
    const i = Math.max(0, srcs.findIndex((s) => im.src.endsWith(s)));
    open(srcs, i);
  };
  z.addEventListener('click', go); im.addEventListener('click', go);
});
