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
    menuBtn.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mainNav.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var form = document.getElementById('reviewForm');
  var msg = document.getElementById('reviewMessage');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var wa = form.getAttribute('data-wa') || '';
      var picked = form.querySelector('input[name=rating]:checked');
      var rating = picked && picked.parentNode ? picked.parentNode.textContent.trim() : '';
      var text = 'دیدگاه/پرسش از سایت شیراز ارت' +
        (rating ? '\nامتیاز: ' + rating : '') +
        '\nمتن: ' + form.message.value +
        (form.fullname.value ? '\nنام: ' + form.fullname.value : '') +
        (form.contact.value ? '\nراه تماس: ' + form.contact.value : '');
      if (window.seTrack) window.seTrack('generate_lead', { lead_source: 'home_feedback' });
      window.open('https://wa.me/' + wa + '?text=' + encodeURIComponent(text), '_blank');
      msg.textContent = 'واتساپ برای ارسال پیام شما باز شد.';
      msg.style.color = '#047857';
      form.reset();
    });
  }
});
