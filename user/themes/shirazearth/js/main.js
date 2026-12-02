document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.getElementById('menuToggle');
  var mainNav = document.getElementById('mainNav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
      mainNav.classList.toggle('open');
    });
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
