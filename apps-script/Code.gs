/**
 * Приёмник заявок ТЗ-09/2026 · ООО «Фейд Клаб» · Google Таблица «FadeClub — Bookings».
 * Расширения → Apps Script → вставить этот файл в Code.gs.
 * Лист: leads. Первая строка — ровно 13 заголовков HEADERS (раздел 6.1 ТЗ).
 * Развернуть как веб-приложение (Execute as: Me; Who has access: Anyone),
 * скопировать URL, оканчивающийся на /exec, и вставить его в data-endpoint
 * формы contacts.html. Пароли и ключи в коде не хранятся.
 *
 * Подтверждение записи в Telegram: в свойствах скрипта (Настройки проекта →
 * Свойства скрипта) добавьте TELEGRAM_BOT_TOKEN = токен бота из BotFather.
 * После изменения кода разверните новую версию веб-приложения (тот же /exec).
 */

const SHEET_NAME = 'leads';
const HEADERS = [
  'request_id', 'created_at', 'name', 'phone', 'email', 'service',
  'master_level', 'slot', 'utm_source', 'utm_medium', 'utm_campaign',
  'utm_content', 'status'
];
const SERVICES = ['haircut', 'beard', 'combo', 'kids', 'father_son', 'gift_card'];
const MASTER_LEVELS = ['any', 'barber', 'top', 'brand'];
const STATUSES = ['new', 'confirmed', 'reminded', 'visited', 'no_show'];
const MAX_TEXT = 200;
const SERVICE_LABELS = {
  haircut: 'Стрижка',
  beard: 'Моделирование бороды',
  combo: 'Стрижка + борода',
  kids: 'Детская стрижка (до 12 лет)',
  father_son: '«Отец + сын»',
  gift_card: 'Сертификат'
};
const MASTER_LABELS = {
  any: 'Любой мастер',
  barber: 'Барбер',
  top: 'Топ-барбер',
  brand: 'Бренд-барбер'
};
const SITE_URL = 'https://tz-09-barbershop-feyd-klab-nine.vercel.app/';

function json(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatSlotRu(slot) {
  var m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})$/.exec(String(slot || ''));
  return m ? m[3] + '.' + m[2] + '.' + m[1] + ', ' + m[4] : String(slot || '');
}

/** Отправляет клиенту подтверждение записи в Telegram (токен — в свойствах скрипта). */
function notifyTelegramBooking(chatId, booking) {
  var id = String(chatId || '').trim();
  if (!/^\d{5,20}$/.test(id)) return false;
  var token = String(PropertiesService.getScriptProperties().getProperty('TELEGRAM_BOT_TOKEN') || '').trim();
  if (!token) return false;
  var serviceLabel = SERVICE_LABELS[booking.service] || booking.service;
  var masterLabel = MASTER_LABELS[booking.masterLevel] || booking.masterLevel;
  var text = '✅ Вы успешно записаны в барбершоп «Фейд Клаб»!\n\n' +
    'Здравствуйте, ' + booking.name + '!\n' +
    'Номер записи: ' + booking.requestId + '\n' +
    'Услуга: ' + serviceLabel + '\n' +
    'Мастер: ' + masterLabel + '\n' +
    'Дата и время: ' + formatSlotRu(booking.slot) + '\n' +
    'Адрес: 614 111, г. Новоозёрск, ул. Кузнечная, д. 5\n' +
    'Телефон: +7 (900) 909-09-90\n' +
    'Сайт: ' + SITE_URL;
  try {
    var response = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ chat_id: id, text: text, disable_web_page_preview: true }),
      muteHttpExceptions: true
    });
    var parsed = null;
    try { parsed = JSON.parse(response.getContentText()); } catch (e) { parsed = null; }
    return response.getResponseCode() === 200 && !!parsed && parsed.ok === true;
  } catch (err) {
    return false;
  }
}

/** Однократная подготовка листа: заголовки, проверка status, условное форматирование. */
function setupLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Europe/Moscow');
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  const maxDataRows = Math.max(sheet.getMaxRows() - 1, 1);
  // Телефон — текст («+7» и 10 цифр), иначе Google Таблицы превращают его в число без плюса.
  sheet.getRange(2, 4, maxDataRows, 1).setNumberFormat('@');
  // created_at — единый формат даты и времени (МСК).
  sheet.getRange(2, 2, maxDataRows, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');

  // status — только значения из списка; неверный ввод отклоняется проверкой данных.
  const statusRange = sheet.getRange(2, 13, Math.max(sheet.getMaxRows() - 1, 1), 1);
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUSES, true)
    .setAllowInvalid(false)
    .build();
  statusRange.setDataValidation(statusRule);

  // Пустые обязательные ячейки (email необязателен) и дубли request_id подсвечиваются.
  const maxRows = Math.max(sheet.getMaxRows() - 1, 1);
  const blankRanges = [
    sheet.getRange(2, 1, maxRows, 1), // request_id
    sheet.getRange(2, 2, maxRows, 3), // created_at, name, phone
    sheet.getRange(2, 6, maxRows, 8)  // service, master_level, slot, utm_*, status
  ];
  const rules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenCellEmpty()
      .setRanges(blankRanges)
      .setBackground('#F4CCCC')
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=AND($A2<>"",COUNTIF($A$2:$A,$A2)>1)')
      .setRanges([sheet.getRange(2, 1, maxRows, HEADERS.length)])
      .setBackground('#FCE5CD')
      .build()
  ];
  sheet.setConditionalFormatRules(rules);

  // Если строки уже были записаны до форматирования, возвращаем «+» к телефону.
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    const phoneRange = sheet.getRange(2, 4, lastRow - 1, 1);
    const phones = phoneRange.getValues();
    let changed = false;
    const fixed = phones.map(function (row) {
      const value = row[0];
      if (typeof value === 'number' && /^7\d{10}$/.test(String(value))) {
        changed = true;
        return ['+' + String(value)];
      }
      if (typeof value === 'string' && /^7\d{10}$/.test(value.trim())) {
        changed = true;
        return ['+' + value.trim()];
      }
      return [value];
    });
    if (changed) {
      phoneRange.setNumberFormat('@');
      phoneRange.setValues(fixed);
    }
  }
  return 'Лист leads готов: ' + HEADERS.length + ' столбцов, статусы ' + STATUSES.join(', ');
}

function normalizePhone(value) {
  const digits = String(value || '').trim().replace(/[\s().-]/g, '');
  if (/^\+7\d{10}$/.test(digits)) return digits;
  if (/^7\d{10}$/.test(digits)) return '+' + digits;
  if (/^8\d{10}$/.test(digits)) return '+7' + digits.slice(1);
  return '';
}

function parseParams(e) {
  let p = {};
  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (key) { p[key] = e.parameter[key]; });
  }
  const raw = e && e.postData && e.postData.contents ? String(e.postData.contents) : '';
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.keys(parsed).forEach(function (key) {
          if (p[key] === undefined) p[key] = parsed[key];
        });
      }
    } catch (err) {
      const search = raw.split('&');
      search.forEach(function (pair) {
        const parts = pair.split('=');
        if (parts.length < 2) return;
        try {
          const key = decodeURIComponent(parts[0].replace(/\+/g, ' '));
          const val = decodeURIComponent(parts[1].replace(/\+/g, ' '));
          if (p[key] === undefined) p[key] = val;
        } catch (err2) { /* пропускаем некорректную пару */ }
      });
    }
  }
  return p || {};
}

function doGet() {
  return json({ ok: true, service: 'fadeclub-leads', sheet: SHEET_NAME, columns: HEADERS.length });
}

function doPost(e) {
  try {
    const p = parseParams(e);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) return json({ ok: false, error: 'sheet_not_found' });

    const header = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    if (header.join(',') !== HEADERS.join(',')) {
      return json({ ok: false, error: 'invalid_sheet_schema' });
    }

    const requestId = String(p.request_id || '').trim();
    const name = String(p.name || '').trim();
    const phone = normalizePhone(p.phone);
    const email = String(p.email || '').trim();
    const service = String(p.service || '').trim();
    const masterLevel = String(p.master_level || '').trim();
    const slot = String(p.slot || '').trim();
    const consent = String(p.consent || '').trim();
    const utmSource = String(p.utm_source || '').trim() || 'direct';
    const utmMedium = String(p.utm_medium || '').trim() || 'none';
    const utmCampaign = String(p.utm_campaign || '').trim() || 'not_set';
    const utmContent = String(p.utm_content || '').trim() || 'not_set';

    if (!requestId || !/^REQ-[A-Za-z0-9-]{8,}$/.test(requestId)) {
      return json({ ok: false, error: 'missing_required', field: 'request_id' });
    }
    if (name.length < 2 || name.length > 60) {
      return json({ ok: false, error: 'invalid_name', field: 'name' });
    }
    if (!phone) return json({ ok: false, error: 'invalid_phone', field: 'phone' });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: 'invalid_email', field: 'email' });
    }
    if (SERVICES.indexOf(service) === -1) {
      return json({ ok: false, error: 'invalid_service', field: 'service' });
    }
    if (MASTER_LEVELS.indexOf(masterLevel) === -1) {
      return json({ ok: false, error: 'invalid_master_level', field: 'master_level' });
    }
    if (!/^\d{4}-\d{2}-\d{2} \d{2}:00$/.test(slot)) {
      return json({ ok: false, error: 'invalid_slot', field: 'slot' });
    }
    const slotDate = new Date(slot.slice(0, 4) + '-' + slot.slice(5, 7) + '-' + slot.slice(8, 10) + 'T' + slot.slice(11, 16) + ':00+03:00');
    if (isNaN(slotDate.getTime())) return json({ ok: false, error: 'invalid_slot', field: 'slot' });
    const slotHour = Number(slot.slice(11, 13));
    if (slotHour < 10 || slotHour > 21) return json({ ok: false, error: 'invalid_slot', field: 'slot' });
    if (service === 'combo' && slotHour === 21) return json({ ok: false, error: 'invalid_slot', field: 'slot' });
    const nowMoscow = Utilities.formatDate(new Date(), 'Europe/Moscow', 'yyyy-MM-dd HH:mm');
    if (slot <= nowMoscow) return json({ ok: false, error: 'slot_in_past', field: 'slot' });
    if (consent !== 'on' && consent !== 'true' && consent !== '1') {
      return json({ ok: false, error: 'missing_consent', field: 'consent' });
    }

    const textFields = [name, email, utmSource, utmMedium, utmCampaign, utmContent];
    if (textFields.some(function (value) { return value.length > MAX_TEXT; })) {
      return json({ ok: false, error: 'field_too_long' });
    }
    const utmValues = [utmSource, utmMedium, utmCampaign, utmContent];
    if (utmValues.some(function (value) { return !/^[a-z0-9_]+$/.test(value); })) {
      return json({ ok: false, error: 'invalid_utm' });
    }

    // Повторная отправка с тем же request_id не создаёт вторую строку.
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]).trim() === requestId) {
          return json({ ok: false, error: 'duplicate_request_id' });
        }
      }
    }

    // created_at и status = new ставит приёмник; status из браузера игнорируется.
    const createdAt = Utilities.formatDate(new Date(), 'Europe/Moscow', 'yyyy-MM-dd HH:mm:ss');
    const nextRow = sheet.getLastRow() + 1;
    // Формат ячеек задаём до записи, чтобы телефон с «+» и created_at не искажались.
    sheet.getRange(nextRow, 2).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.getRange(nextRow, 4).setNumberFormat('@');
    sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([[
      requestId, createdAt, name, phone, email, service, masterLevel, slot,
      utmSource, utmMedium, utmCampaign, utmContent, 'new'
    ]]);

    // Если клиент пришёл из Telegram-бота, отправляем ему подтверждение в чат.
    const telegramChatId = String(p.telegram_chat_id || '').trim();
    let telegramNotified = false;
    if (/^\d{5,20}$/.test(telegramChatId)) {
      telegramNotified = notifyTelegramBooking(telegramChatId, {
        requestId: requestId,
        name: name,
        service: service,
        masterLevel: masterLevel,
        slot: slot
      });
    }

    return json({ ok: true, request_id: requestId, telegram_notified: telegramNotified });
  } catch (err) {
    return json({ ok: false, error: 'server_error', message: String(err) });
  }
}
