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
