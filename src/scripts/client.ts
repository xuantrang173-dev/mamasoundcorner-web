// Dùng chung trên mọi trang: thông báo, giỏ hàng, form nhận quà.
const $ = (s: string, r: ParentNode = document) => r.querySelector(s) as HTMLElement | null;
const cfg = (window as any).__MSC__ as { fanpage: string; leadEndpoint: string };

export const toast = (t: string) => {
  const e = $('#toast'); if (!e) return;
  e.textContent = t; e.classList.add('on');
  clearTimeout((e as any)._t); (e as any)._t = setTimeout(() => e.classList.remove('on'), 2800);
};

// Nút Messenger khi chưa có tên Fanpage
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a[href="#messenger"]');
  if (a) { e.preventDefault(); toast('Chưa gắn link Fanpage. Tụi mình sẽ cập nhật sớm.'); }
});

// Giỏ hàng lưu trên máy của mẹ
type Item = { k: string; t: string; sub: string; p: number; col: string };
const KEY = 'msc-cart';
export const getCart = (): Item[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
export const setCart = (c: Item[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
  document.querySelectorAll('[data-cnt]').forEach((n) => (n.textContent = String(c.length)));
  document.dispatchEvent(new CustomEvent('cart'));
};
setCart(getCart());
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('[data-add]') as HTMLElement | null;
  if (!b) return;
  const it: Item = JSON.parse(b.dataset.add || '{}');
  const c = getCart();
  if (c.some((x) => x.k === it.k)) { toast('Món này đã có trong giỏ'); return; }
  c.push(it); setCart(c); toast(`Đã thêm vào giỏ (${c.length} món)`);
});

// Form nhận quà: số Zalo bắt buộc, email tùy chọn, ô đồng ý bắt buộc
document.querySelectorAll<HTMLFormElement>('form.lead').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const z = f.querySelector<HTMLInputElement>('[name=zalo]')!, m = f.querySelector<HTMLInputElement>('[name=email]')!, c = f.querySelector<HTMLInputElement>('[name=ok]')!;
    const er = f.querySelectorAll('.err');
    const zv = z.value.replace(/[\s.-]/g, ''), mv = m.value.trim();
    let ok = true;
    er[0].textContent = /^(0|\+84)\d{9}$/.test(zv) ? '' : ((ok = false), 'Mẹ nhập số Zalo 10 số, ví dụ 0901234567.');
    er[1].textContent = !mv || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mv) ? '' : ((ok = false), 'Email chưa đúng, mẹ kiểm tra lại giúp tụi mình.');
    er[2].textContent = c.checked ? '' : ((ok = false), 'Mẹ tick đồng ý để tụi mình gửi quà nhé.');
    if (!ok) return;
    const btn = f.querySelector<HTMLButtonElement>('[type=submit]')!; btn.disabled = true;
    if (f.dataset.trial) {
      // Form học thử: máy chủ lưu khách vào Sheet và cấp link học thử riêng
      try {
        const r = await fetch('/api/hoc-thu', { method: 'POST', body: new URLSearchParams({ zalo: zv, email: mv, source: f.dataset.src || '' }) });
        const { link } = await r.json();
        const done = f.nextElementSibling as HTMLElement;
        if (link) {
          done.querySelector<HTMLAnchorElement>('[data-trial-link]')!.href = link;
          done.querySelector<HTMLButtonElement>('[data-copy]')!.onclick = () => navigator.clipboard?.writeText(link).then(() => toast('Đã sao chép link học thử'), () => {});
        }
      } catch { /* vẫn hiện lời cảm ơn, tụi mình sẽ nhắn link qua Zalo */ }
    } else if (cfg.leadEndpoint) {
      try {
        await fetch(cfg.leadEndpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ time: new Date().toISOString(), zalo: zv, email: mv, source: f.dataset.src || '', book: f.dataset.book || '' }) });
      } catch { /* vẫn cho mẹ nhận quà */ }
    }
    f.hidden = true; (f.nextElementSibling as HTMLElement).hidden = false; btn.disabled = false; f.reset();
  });
});

// Nút nhắn Fanpage. Trên điện thoại, m.me mở thẳng app Messenger. Trên máy tính, m.me chuyển sang messenger.com
// và hay bắt đăng nhập lại, nên đổi sang hộp thư Facebook (dùng chung phiên đăng nhập facebook.com).
// Hộp thư Facebook không nhận tin soạn sẵn, nên sao chép sẵn tin nhắn để mẹ dán vào.
const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
document.addEventListener('click', (e) => {
  if (mobile) return;
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="https://m.me/"]'); if (!a) return;
  e.preventDefault();
  const u = new URL(a.href); const id = u.pathname.slice(1); const text = u.searchParams.get('text');
  window.open(`https://www.facebook.com/messages/t/${id}`, '_blank', 'noopener');
  if (text) navigator.clipboard?.writeText(text).then(() => toast('Đã sao chép tin nhắn. Mẹ dán vào khung chat là gửi được nhé.'), () => {});
});
