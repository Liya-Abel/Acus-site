// Cloudflare Worker "acus-form": присылает заявку с acusdom.ru в Telegram-группу.
// Переменные в Cloudflare (Settings -> Variables and Secrets):
//   TG_TOKEN   — токен бота @acusdom_zakaz_bot (секрет, тип Secret)
//   TG_CHAT_ID — номер группы «Заказы с сайта АКУС»
// Письмо на почту сайт отправляет сам через FormSubmit, параллельно.

const ALLOWED = ['https://acusdom.ru', 'https://www.acusdom.ru'];

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    };
    const reply = (body, status) => new Response(JSON.stringify(body), {
      status: status || 200,
      headers: Object.assign({ 'Content-Type': 'application/json' }, cors),
    });

    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return reply({ ok: false }, 405);

    try {
      const fd = await request.formData();
      if (fd.get('_honey')) return reply({ ok: true });

      const field = (name) => String(fd.get(name) || '').trim().slice(0, 1500);
      const lines = [
        'Новая заявка с сайта acusdom.ru',
        '',
        'Имя: ' + (field('Имя') || '—'),
        'Контакт: ' + (field('Контакт') || '—'),
        'Услуга: ' + (field('Услуга') || '—'),
      ];
      if (field('Комментарий')) lines.push('Задача: ' + field('Комментарий'));
      if (field('Расчёт из калькулятора')) lines.push('', 'Расчёт: ' + field('Расчёт из калькулятора'));

      const tg = await fetch('https://api.telegram.org/bot' + env.TG_TOKEN + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text: lines.join('\n') }),
      });
      if (!tg.ok) return reply({ ok: false, error: 'telegram ' + tg.status }, 502);
      return reply({ ok: true });
    } catch (err) {
      return reply({ ok: false, error: String(err && err.message || err) }, 500);
    }
  },
};
