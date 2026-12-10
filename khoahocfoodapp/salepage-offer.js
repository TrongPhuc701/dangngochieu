/* Ưu đãi Combo 3 khóa 699.000đ đến 23:59:59 ngày 31/12/2026 (giờ Việt Nam).
   Sau hạn (anh Hiếu chốt 10/12/2026): KHÔNG còn combo, quay về giá lẻ từng khóa
   (199.000đ · 1.399.000đ · 49.000đ). Chữ thay thế nằm trong thuộc tính data-after của từng chỗ trên trang;
   [data-offer-only] bị ẩn; giá lẻ <s class="retail"> bỏ gạch (CSS html.offer-over). Bản 599K cũ: salepage-offer-backup-599k.js */
(() => {
  const deadline = Date.parse('2027-01-01T00:00:00+07:00');
  const EXPIRED_SHORT = '';
  const EXPIRED_PRICE = 'giá lẻ từng khóa';
  let lastExpired;
  function renderOffer() {
    const remaining = Math.max(0, deadline - Date.now());
    const seconds = Math.floor(remaining / 1000);
    const values = { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
    for (const [unit, value] of Object.entries(values)) {
      document.querySelectorAll(`[data-clock="${unit}"]`).forEach(el => { el.textContent = String(value).padStart(2, '0'); });
    }
    const expired = remaining === 0;
    if (expired === lastExpired) return;
    lastExpired = expired;
    const set = (selector, text) => document.querySelectorAll(selector).forEach(el => { el.textContent = text; });
    set('[data-offer-short]', expired ? EXPIRED_SHORT : '699K');
    set('[data-offer-inline], [data-offer-price]', expired ? EXPIRED_PRICE : '699.000đ');
    set('[data-offer-tag]', expired ? 'ƯU ĐÃI COMBO ĐÃ KẾT THÚC' : 'ƯU ĐÃI COMBO ĐẾN 23:59 NGÀY 31/12/2026');
    set('[data-offer-next]', expired ? 'Ưu đãi combo 699K đã kết thúc.' : 'Giá lẻ 3 khóa 1.647.000đ · tiết kiệm 948.000đ.');
    set('[data-offer-ribbon]', expired ? 'ƯU ĐÃI COMBO 699K ĐÃ KẾT THÚC · HIỆN MUA LẺ TỪNG KHÓA' : 'COMBO 3 KHÓA 699K · ƯU ĐÃI ĐẾN 31/12');
    document.querySelectorAll('[data-offer-saving], [data-offer-only], .deal-timer').forEach(el => { el.hidden = expired; });
    document.querySelectorAll('[data-offer-ended]').forEach(el => { el.hidden = !expired; });
    document.querySelectorAll('[data-after]').forEach(el => {
      if (el.dataset.before === undefined) el.dataset.before = el.innerHTML;
      el.innerHTML = expired ? el.dataset.after : el.dataset.before;
    });
    document.querySelectorAll('[data-after-value]').forEach(el => {
      if (el.dataset.beforeValue === undefined) el.dataset.beforeValue = el.value;
      el.value = expired ? el.dataset.afterValue : el.dataset.beforeValue;
    });
    document.documentElement.classList.toggle('offer-over', expired);
    document.title = expired ? '3 khóa FoodApp · 56 bài · Học phí từng khóa | Đặng Ngọc Hiếu' : 'Combo 3 khóa FoodApp · 56 bài · Ưu đãi 699K | Đặng Ngọc Hiếu';
  }
  renderOffer();
  window.setInterval(renderOffer, 1000);
})();
