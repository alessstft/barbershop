// Vercel serverless relay: сайт -> ntfy.sh -> локальный Telegram-бот.
// Токен бота здесь не хранится; функция только пересылает событие заявки.
const NTFY_TOPIC = 'fadeclub_book_9c4e7a1d2b6f8e3a5d0c4b7f9e1a6c2d';
const NTFY_URL = 'https://ntfy.sh/' + NTFY_TOPIC;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  let data = req.body;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch (e) { data = null; }
  }
  if (!data || typeof data !== 'object') {
    return res.status(400).json({ ok: false, error: 'invalid_body' });
  }
  const chatId = String(data.chat_id || '').trim();
  if (!/^\d{5,20}$/.test(chatId)) {
    return res.status(400).json({ ok: false, error: 'invalid_chat_id' });
  }
  const payload = {
    chat_id: chatId,
    request_id: String(data.request_id || ''),
    name: String(data.name || '').slice(0, 100),
    service: String(data.service || ''),
    master_level: String(data.master_level || ''),
    slot: String(data.slot || '')
  };
  try {
    const response = await fetch(NTFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      return res.status(502).json({ ok: false, error: 'relay_failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'relay_unavailable' });
  }
};
