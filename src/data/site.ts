// Cấu hình chung. Điền link thật khi Trang gửi.
export const SITE = {
  name: 'Mama Sound Corner',
  tagline: 'Mẹ tự tin đồng hành tiếng Anh cùng con',
  // Tên trang Facebook dùng trong link m.me, ví dụ 'mamasoundcorner'. Để trống: nút Messenger hiện thông báo thay vì mở link.
  fanpage: '61570196709078',
  sentenceApp: 'https://practice.mamasoundcorner.com', // link web app luyện mẫu câu
  game: 'https://emworld.mamasoundcorner.com', // game Emworld, nút ở trang /emworld và footer
  facebookGroup: '', // link nhóm Góc Đọc Của Mẹ
  facebook: 'https://www.facebook.com/profile.php?id=61570196709078', // Fanpage, nút ở footer
  youtube: 'https://www.youtube.com/@mamasoundcorner', // link kênh YouTube This is Trang, nút ở footer (để trống thì ẩn)
  // Google Apps Script web app nhận form, lưu vào Google Sheet "Khách nhận quà" của Trang và báo email. Để trống: form chỉ hiện thông báo thành công.
  leadEndpoint: 'https://script.google.com/macros/s/AKfycbzfrxbZv1RQ38KKqQXJZRfhZI9izNvWthcr-V-ALVvNHUtCPtfzfAnLr6uBNhHgeYBm/exec',
  comboDeadline: '2026-12-31T23:59:59+07:00',
};

export const messenger = (text?: string) =>
  SITE.fanpage ? `https://m.me/${SITE.fanpage}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '#messenger';

export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
