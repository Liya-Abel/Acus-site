(function () {
  var KEY = 'acus-cookie-ok';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  var bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Уведомление о cookie');
  bar.innerHTML =
    '<p>Сайт использует cookie и Яндекс Метрику, чтобы понимать, как им пользуются. ' +
    'Подробнее — в <a href="policy">политике обработки персональных данных</a>.</p>' +
    '<button type="button">Ок</button>';
  bar.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    bar.remove();
  });
  document.body.appendChild(bar);
})();
