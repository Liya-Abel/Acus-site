(function () {
  document.querySelectorAll('.review-text.clamped').forEach(function (text) {
    var btn = text.parentElement.querySelector('.review-more');
    if (!btn) return;
    if (text.scrollHeight <= text.clientHeight + 2) { btn.hidden = true; return; }
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var open = text.classList.toggle('clamped') === false;
      btn.textContent = open ? 'Свернуть' : 'Читать полностью';
    });
  });

  document.querySelectorAll('.reviews-carousel').forEach(function (track) {
    var nav = track.nextElementSibling;
    if (!nav || !nav.classList.contains('reviews-nav')) return;
    var prev = nav.querySelector('[data-dir="-1"]');
    var next = nav.querySelector('[data-dir="1"]');
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      nav.hidden = max <= 2;
    }
    function go(dir) {
      var card = track.querySelector('.review-card');
      var step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  var view = document.createElement('div');
  view.className = 'review-shot-view';
  view.innerHTML = '<img alt=""/>';
  document.body.appendChild(view);
  var img = view.querySelector('img');
  view.addEventListener('click', function () { view.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') view.classList.remove('open'); });

  document.querySelectorAll('.review-shot').forEach(function (btn) {
    btn.addEventListener('click', function () {
      img.src = btn.dataset.src;
      img.alt = btn.dataset.alt || '';
      view.classList.add('open');
    });
  });
})();
