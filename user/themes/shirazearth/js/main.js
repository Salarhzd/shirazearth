window.seTrack = function (name, params) {
  params = params || {};
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(Object.assign({ event: name }, params));
  if (window.gtag) { window.gtag('event', name, params); }
};

document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  var h = a.getAttribute('href') || '', ev = null;
  if (h.indexOf('wa.me') > -1) ev = 'click_whatsapp';
  else if (h.indexOf('tel:') === 0) ev = 'click_call';
  else if (a.dataset && a.dataset.track) ev = 'cta_' + a.dataset.track;
  if (ev) window.seTrack(ev, { link_url: h, page_path: location.pathname });
});

document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.getElementById('menuToggle');
  var mainNav = document.getElementById('mainNav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () { mainNav.classList.toggle('open'); });
  }

  var form = document.getElementById('reviewForm');
  var msg = document.getElementById('reviewMessage');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.textContent = 'دیدگاه شما با موفقیت ثبت شد. سپاس از همراهی شما با شیراز ارت.';
      msg.style.color = '#059669';
      form.reset();
    });
  }
});
