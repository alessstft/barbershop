/* ФЕЙД КЛАБ · интерфейс, UTM, календарь и форма · раздел 6 ТЗ-09/2026
   События аналитики здесь не отправляются напрямую: только через FadeAnalytics.track(). */
(function () {
  'use strict';

  var UTM_KEY = 'fadeclub_utm';
  var BOOKING_KEY = 'fadeclub_booking';
  var TG_KEY = 'fadeclub_tg_chat_id';
  var TG_RELAY_URL = 'https://ntfy.sh/fadeclub_book_9c4e7a1d2b6f8e3a5d0c4b7f9e1a6c2d';
  var UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  var UTM_DEFAULTS = {
    utm_source: 'direct',
    utm_medium: 'none',
    utm_campaign: 'not_set',
    utm_content: 'not_set'
  };
  var SERVICE_LABELS = {
    haircut: 'Стрижка',
    beard: 'Моделирование бороды',
    combo: 'Стрижка + борода',
    kids: 'Детская стрижка (до 12 лет)',
    father_son: '«Отец + сын»',
    gift_card: 'Сертификат'
  };
  var MASTER_LABELS = {
    any: 'Любой мастер',
    barber: 'Барбер',
    top: 'Топ-барбер',
    brand: 'Бренд-барбер'
  };
  var WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  var WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  var MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

  function track(name, params, callback) {
    if (window.FadeAnalytics && typeof window.FadeAnalytics.track === 'function') {
      window.FadeAnalytics.track(name, params, callback);
    } else if (typeof callback === 'function') {
      callback();
    }
  }

  /* ---------- Мобильное меню ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  function closeNav() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Открыть меню');
  }
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    });
    siteNav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) closeNav();
    });
  }

  /* ---------- UTM: читаем из адреса и храним в sessionStorage на всех страницах ---------- */
  function loadUtm() {
    var query = new URLSearchParams(window.location.search);
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}') || {}; } catch (e) { saved = {}; }
    UTM_FIELDS.forEach(function (key) {
      if (query.has(key)) {
        var value = String(query.get(key) || '').trim();
        if (value) saved[key] = value.slice(0, 100);
      }
    });
    UTM_FIELDS.forEach(function (key) {
      if (!saved[key]) saved[key] = UTM_DEFAULTS[key];
    });
    try { sessionStorage.setItem(UTM_KEY, JSON.stringify(saved)); } catch (e) { /* приватный режим */ }
    return saved;
  }
  var savedUtm = loadUtm();

  function fillUtmHidden() {
    UTM_FIELDS.forEach(function (key) {
      var field = document.querySelector('[name="' + key + '"]');
      if (field) field.value = savedUtm[key];
    });
    var line = document.getElementById('utm-line');
    if (line) {
      line.textContent = 'Метки визита: utm_source=' + savedUtm.utm_source +
        ', utm_medium=' + savedUtm.utm_medium +
        ', utm_campaign=' + savedUtm.utm_campaign +
        ', utm_content=' + savedUtm.utm_content;
    }
  }
  fillUtmHidden();

  /* ---------- Telegram chat_id: бот передаёт его в ссылке «Записаться на сайте» ---------- */
  function loadTelegramChatId() {
    var query = new URLSearchParams(window.location.search);
    var saved = '';
    try { saved = String(sessionStorage.getItem(TG_KEY) || ''); } catch (e) { saved = ''; }
    var fromQuery = String(query.get('tg_id') || '').trim();
    if (/^\d{5,20}$/.test(fromQuery)) {
      saved = fromQuery;
      try { sessionStorage.setItem(TG_KEY, saved); } catch (e) { /* приватный режим */ }
    }
    return /^\d{5,20}$/.test(saved) ? saved : '';
  }
  var telegramChatId = loadTelegramChatId();
  function fillTelegramHidden() {
    var field = document.getElementById('telegram_chat_id');
    if (field && telegramChatId) field.value = telegramChatId;
    var note = document.getElementById('telegram-note');
    if (note && telegramChatId) {
      note.textContent = 'Подтверждение записи придёт вам в Telegram после отправки формы.';
    }
  }
  fillTelegramHidden();

  /* ---------- Доступность кликабельных карточек мастеров ---------- */
  document.querySelectorAll('.master-card[tabindex="0"]').forEach(function (card) {
    card.addEventListener('keydown', function (event) {
      if (event.target !== card) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      track('master_view', {
        master_level: card.dataset.masterLevel,
        master_id: card.dataset.masterId
      });
    });
  });

  /* ---------- Фильтр мастеров на masters.html ---------- */
  var masterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-master-filter]'));
  if (masterButtons.length) {
    masterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var level = button.dataset.masterFilter;
        masterButtons.forEach(function (other) {
          other.setAttribute('aria-pressed', String(other === button));
        });
        document.querySelectorAll('.master-card').forEach(function (card) {
          var show = level === 'all' || card.dataset.level === level;
          card.hidden = !show;
        });
      });
    });
  }

  /* ---------- Фильтр работ на index.html и works.html ---------- */
  var workButtons = Array.prototype.slice.call(document.querySelectorAll('[data-work-filter]'));
  if (workButtons.length) {
    workButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var category = button.dataset.workFilter;
        var wasActive = button.getAttribute('aria-pressed') === 'true';
        var next = wasActive ? '' : category;
        workButtons.forEach(function (other) {
          other.setAttribute('aria-pressed', String(next !== '' && other === button));
        });
        document.querySelectorAll('.work-card').forEach(function (card) {
          card.hidden = next !== '' && card.dataset.category !== next;
        });
      });
    });
  }

  /* ---------- Подбор стрижки: тест «Форма лица», 4 вопроса ---------- */
  var quizForm = document.getElementById('face-quiz');
  if (quizForm) {
    var quizResult = document.getElementById('quiz-result');
    var quizStatus = document.getElementById('quiz-status');
    var shapeLabel = document.getElementById('face-shape-label');
    var recGrid = document.getElementById('quiz-recs');
    var shapeNames = {
      oval: 'Овал',
      round: 'Круг',
      square: 'Квадрат',
      oblong: 'Вытянутое'
    };
    var recommendations = {
      oval: [
        { title: 'Фейд', img: 'img/works/work-01.webp', alt: 'Стрижка фейд с плавным переходом', text: 'Подчёркивает ровные пропорции овала.' },
        { title: 'Кроп', img: 'img/works/work-07.webp', alt: 'Текстурный кроп с короткой чёлкой', text: 'Добавляет объём сверху без лишней длины.' },
        { title: 'Классика', img: 'img/works/work-13.webp', alt: 'Классическая мужская стрижка с укладкой', text: 'Аккуратная форма на каждый день.' }
      ],
      round: [
        { title: 'Кроп', img: 'img/works/work-08.webp', alt: 'Короткий кроп с чёткой чёлкой', text: 'Вытягивает форму лица за счёт объёма сверху.' },
        { title: 'Фейд', img: 'img/works/work-02.webp', alt: 'Высокий фейд с текстом сверху', text: 'Чистые виски делают лицо визуально уже.' },
        { title: 'Классика', img: 'img/works/work-15.webp', alt: 'Классическая короткая стрижка', text: 'Строгий силуэт без округлых линий.' }
      ],
      square: [
        { title: 'Фейд', img: 'img/works/work-03.webp', alt: 'Фейд с плавным переходом', text: 'Смягчает углы и подчёркивает линию челюсти.' },
        { title: 'Классика', img: 'img/works/work-14.webp', alt: 'Классическая стрижка с пробором', text: 'Уравновешивает широкие скулы.' },
        { title: 'Кроп', img: 'img/works/work-09.webp', alt: 'Кроп с аккуратными висками', text: 'Добавляет мягкости строгому квадрату.' }
      ],
      oblong: [
        { title: 'Кроп', img: 'img/works/work-10.webp', alt: 'Кроп на средние волосы', text: 'Чёлка визуально укорачивает лицо.' },
        { title: 'Классика', img: 'img/works/work-16.webp', alt: 'Классическая деловая стрижка', text: 'Боковой объём балансирует вытянутые пропорции.' },
        { title: 'Фейд', img: 'img/works/work-05.webp', alt: 'Короткий фейд с текстом сверху', text: 'Умеренная длина по бокам без лишней высоты.' }
      ]
    };

    quizForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var answers = ['q1', 'q2', 'q3', 'q4'].map(function (name) {
        var checked = quizForm.querySelector('input[name="' + name + '"]:checked');
        return checked ? checked.value : '';
      });
      if (answers.some(function (value) { return !value; })) {
        quizStatus.textContent = 'Ответьте на все 4 вопроса, чтобы увидеть рекомендации.';
        quizResult.hidden = true;
        return;
      }
      quizStatus.textContent = '';
      var counts = { oval: 0, round: 0, square: 0, oblong: 0 };
      answers.forEach(function (value) { counts[value] = (counts[value] || 0) + 1; });
      var bestShape = 'oval';
      var bestCount = -1;
      ['oval', 'round', 'square', 'oblong'].forEach(function (shape) {
        if (counts[shape] > bestCount) { bestCount = counts[shape]; bestShape = shape; }
      });

      shapeLabel.textContent = shapeNames[bestShape];
      recGrid.replaceChildren();
      recommendations[bestShape].forEach(function (rec) {
        var article = document.createElement('article');
        article.className = 'quiz-rec';
        var img = document.createElement('img');
        img.src = rec.img;
        img.alt = rec.alt;
        img.width = 700;
        img.height = 700;
        img.loading = 'lazy';
        var body = document.createElement('div');
        var title = document.createElement('h4');
        title.textContent = rec.title;
        var text = document.createElement('p');
        text.className = 'muted';
        text.textContent = rec.text;
        body.append(title, text);
        article.append(img, body);
        recGrid.append(article);
      });

      quizResult.hidden = false;
      track('face_quiz_complete', { face_shape: bestShape });
      if (quizResult.scrollIntoView) quizResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- Копирование промокода FIRST20 ---------- */
  var promoButton = document.getElementById('promo-copy');
  if (promoButton) {
    promoButton.addEventListener('click', function () {
      var code = 'FIRST20';
      function done(text) {
        promoButton.textContent = text;
        var status = document.getElementById('promo-status');
        if (status) status.textContent = 'Промокод FIRST20 скопирован.';
      }
      function fallbackCopy() {
        var area = document.createElement('textarea');
        area.value = code;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); done('Скопировано'); }
        catch (e) { done('Скопируйте код вручную'); }
        area.remove();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () { done('Скопировано'); }).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      track('promo_copy', { promo_code: code });
    });
  }

  /* ---------- Контакты: календарь на 14 дней, слоты 60 минут, занятые слоты ---------- */
  var leadForm = document.getElementById('lead-form');
  var dateGrid = document.getElementById('day-grid');
  var slotGrid = document.getElementById('slot-grid');
  var slotInput = document.getElementById('slot');
  var chosenText = document.getElementById('slot-chosen');
  var serviceSelect = document.getElementById('service');
  var masterSelect = document.getElementById('master_level');
  var masterNote = document.getElementById('master-note');
  var DAYS_AHEAD = 14;
  var SLOT_START = 10;
  var SLOT_END = 21;
  /* Занятые слоты: массив из ТЗ; завтрашний слот 18:00 свободен для И-13. */
  var BUSY_SLOTS = [
    { dayOffset: 1, time: '12:00' },
    { dayOffset: 1, time: '16:00' },
    { dayOffset: 2, time: '11:00' },
    { dayOffset: 2, time: '19:00' },
    { dayOffset: 3, time: '15:00' },
    { dayOffset: 4, time: '10:00' },
    { dayOffset: 5, time: '18:00' },
    { dayOffset: 6, time: '13:00' },
    { dayOffset: 7, time: '20:00' },
    { dayOffset: 9, time: '12:00' },
    { dayOffset: 11, time: '17:00' },
    { dayOffset: 13, time: '19:00' }
  ];
  var days = [];
  var selectedDay = null;
  var selectedTime = '';

  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function dateKey(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }
  function buildDays() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    for (var offset = 1; offset <= DAYS_AHEAD; offset++) {
      var date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
      days.push({
        offset: offset,
        date: date,
        key: dateKey(date),
        weekday: WEEKDAYS[date.getDay()],
        weekdayShort: WEEKDAYS_SHORT[date.getDay()],
        day: pad2(date.getDate()),
        month: pad2(date.getMonth() + 1),
        monthGen: MONTHS_GEN[date.getMonth()]
      });
    }
  }
  function isBusy(day, time) {
    return BUSY_SLOTS.some(function (item) {
      return item.dayOffset === day.offset && item.time === time;
    });
  }
  function updateChosen() {
    if (!chosenText) return;
    if (selectedDay && selectedTime) {
      chosenText.textContent = 'Вы выбрали: ' + selectedDay.weekday + ', ' + selectedDay.day + '.' +
        selectedDay.month + '.' + selectedDay.date.getFullYear() + ', ' + selectedTime;
    } else {
      chosenText.textContent = 'Выберите дату и время.';
    }
  }
  function clearSlotSelection() {
    selectedTime = '';
    if (slotInput) slotInput.value = '';
    updateChosen();
  }
  function renderDays() {
    if (!dateGrid) return;
    dateGrid.replaceChildren();
    days.forEach(function (day) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'day-btn';
      button.dataset.date = day.key;
      button.setAttribute('aria-pressed', String(selectedDay && selectedDay.key === day.key));
      button.setAttribute('aria-label', day.weekday + ', ' + Number(day.day) + ' ' + day.monthGen);
      var b = document.createElement('b');
      b.textContent = day.weekdayShort;
      var small = document.createElement('small');
      small.textContent = day.day + '.' + day.month;
      button.append(b, small);
      button.addEventListener('click', function () {
        selectedDay = day;
        clearSlotSelection();
        Array.prototype.forEach.call(dateGrid.querySelectorAll('.day-btn'), function (other) {
          other.setAttribute('aria-pressed', String(other.dataset.date === day.key));
        });
        renderSlots();
      });
      dateGrid.append(button);
    });
  }
  function renderSlots() {
    if (!slotGrid || !selectedDay) return;
    slotGrid.replaceChildren();
    var service = serviceSelect ? serviceSelect.value : 'haircut';
    for (var hour = SLOT_START; hour <= SLOT_END; hour++) {
      (function (h) {
        var time = pad2(h) + ':00';
        var busy = isBusy(selectedDay, time);
        var tooLong = service === 'combo' && h === 21;
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'slot-btn';
        button.dataset.time = time;
        button.textContent = time;
        button.disabled = busy || tooLong;
        button.setAttribute('aria-pressed', String(selectedTime === time));
        if (busy) button.title = 'Слот занят';
        else if (tooLong) button.title = 'Стрижка + борода занимает 90 минут — до закрытия в 22:00 слот не помещается';
        button.addEventListener('click', function () {
          if (button.disabled) return;
          selectedTime = time;
          if (slotInput) slotInput.value = selectedDay.key + ' ' + time;
          Array.prototype.forEach.call(slotGrid.querySelectorAll('.slot-btn'), function (other) {
            other.setAttribute('aria-pressed', String(other.dataset.time === time));
          });
          updateChosen();
          track('slot_select', {
            slot_date: selectedDay.key,
            slot_time: time,
            weekday: selectedDay.weekday
          });
        });
        slotGrid.append(button);
      })(hour);
    }
  }

  if (leadForm && dateGrid && slotGrid) {
    buildDays();
    var query = new URLSearchParams(window.location.search);
    var queryService = query.get('service');
    if (queryService && serviceSelect && Object.prototype.hasOwnProperty.call(SERVICE_LABELS, queryService)) {
      serviceSelect.value = queryService;
    }
    var queryMasterLevel = query.get('master_level');
    if (queryMasterLevel && masterSelect && Object.prototype.hasOwnProperty.call(MASTER_LABELS, queryMasterLevel)) {
      masterSelect.value = queryMasterLevel;
    }
    if (masterNote && query.get('master_id')) {
      masterNote.textContent = 'Выбран мастер: ' + query.get('master_id') + '. Уровень мастера уже подставлен в форму.';
      masterNote.hidden = false;
    }
    if (serviceSelect) {
      serviceSelect.addEventListener('change', function () {
        if (selectedTime && serviceSelect.value === 'combo' && selectedTime === '21:00') {
          clearSlotSelection();
        }
        renderSlots();
        updateChosen();
      });
    }
    selectedDay = days[0];
    renderDays();
    renderSlots();
    updateChosen();
  }

  /* ---------- Форма записи: валидация, fetch, generate_lead после ok:true ---------- */
  function uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID().toUpperCase();
    }
    var bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (var i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    var hex = Array.prototype.map.call(bytes, function (b) { return pad2(b.toString(16)); }).join('');
    return (hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20)).toUpperCase();
  }

  if (leadForm) {
    var status = document.getElementById('form-status');
    var submitButton = leadForm.querySelector('[type="submit"]');
    var requestIdField = leadForm.querySelector('[name="request_id"]');
    if (requestIdField && !requestIdField.value) requestIdField.value = 'REQ-' + uuid();
    var inFlight = false;

    function clearErrors() {
      ['name', 'phone', 'email', 'slot', 'service', 'master_level', 'consent'].forEach(function (field) {
        var input = leadForm.elements[field];
        if (input && input.classList) input.classList.remove('is-invalid');
        var hint = document.getElementById('error-' + field);
        if (hint) hint.textContent = '';
      });
      if (status) {
        status.textContent = '';
        status.classList.remove('is-error', 'is-ok');
      }
    }
    function fieldError(field, type, message) {
      var input = leadForm.elements[field];
      if (input && input.classList) input.classList.add('is-invalid');
      var hint = document.getElementById('error-' + field);
      if (hint) hint.textContent = message;
      if (status) {
        status.textContent = message;
        status.classList.add('is-error');
      }
      track('form_error', { field_name: field, error_type: type });
    }
    function serverError(message) {
      if (status) {
        status.textContent = message;
        status.classList.add('is-error');
      }
      track('form_error', { field_name: 'form', error_type: 'server' });
    }
    function normalizePhone(value) {
      return String(value || '').trim().replace(/[\s().-]/g, '');
    }
    function isSlotValid(value) {
      if (!/^\d{4}-\d{2}-\d{2} \d{2}:00$/.test(value || '')) return false;
      var parts = value.split(/[- :]/).map(Number);
      var dt = new Date(parts[0], parts[1] - 1, parts[2], parts[3], 0, 0, 0);
      if (isNaN(dt.getTime())) return false;
      if (dt.getTime() <= Date.now()) return false;
      var hour = parts[3];
      if (hour < SLOT_START || hour > SLOT_END) return false;
      var service = serviceSelect ? serviceSelect.value : '';
      if (service === 'combo' && hour === 21) return false;
      if (selectedDay && selectedTime) {
        if (value !== selectedDay.key + ' ' + selectedTime) return false;
        if (isBusy(selectedDay, selectedTime)) return false;
      }
      return true;
    }

    leadForm.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (inFlight) return;
      clearErrors();
      track('form_submit', { form_id: 'lead-form' });

      var name = String(leadForm.elements.name.value || '').trim();
      var phone = normalizePhone(leadForm.elements.phone.value);
      var email = String(leadForm.elements.email.value || '').trim();
      var service = String(leadForm.elements.service.value || '');
      var masterLevel = String(leadForm.elements.master_level.value || '');
      var slot = String(slotInput ? slotInput.value : '').trim();

      if (!name) return fieldError('name', 'required', 'Укажите имя.');
      if (name.length < 2 || name.length > 60) return fieldError('name', 'format', 'Имя должно быть от 2 до 60 символов.');
      if (!phone) return fieldError('phone', 'required', 'Укажите телефон в формате +7 и 10 цифр.');
      if (!/^\+7\d{10}$/.test(phone)) return fieldError('phone', 'format', 'Телефон в формате +7 и 10 цифр, например +7 (900) 000-00-00.');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fieldError('email', 'format', 'Проверьте адрес электронной почты.');
      if (!Object.prototype.hasOwnProperty.call(SERVICE_LABELS, service)) return fieldError('service', 'format', 'Выберите услугу из списка.');
      if (!Object.prototype.hasOwnProperty.call(MASTER_LABELS, masterLevel)) return fieldError('master_level', 'format', 'Выберите уровень мастера.');
      if (!slot) return fieldError('slot', 'required', 'Выберите дату и свободное время.');
      if (!isSlotValid(slot)) return fieldError('slot', 'format', 'Этот слот недоступен. Выберите другую дату или время.');
      if (!leadForm.elements.consent.checked) return fieldError('consent', 'required', 'Нужно согласие на обработку персональных данных.');

      var endpoint = String(leadForm.dataset.endpoint || '').trim();
      if (!endpoint) {
        return serverError('Приёмник заявок пока не подключён: укажите URL веб-приложения Apps Script в data-endpoint формы.');
      }

      var payload = {};
      new FormData(leadForm).forEach(function (value, key) {
        payload[key] = String(value);
      });
      payload.phone = phone;
      if (telegramChatId) payload.telegram_chat_id = telegramChatId;
      else delete payload.telegram_chat_id;
      if (!payload.request_id) {
        payload.request_id = 'REQ-' + uuid();
        if (requestIdField) requestIdField.value = payload.request_id;
      }

      inFlight = true;
      if (submitButton) submitButton.disabled = true;
      if (status) {
        status.textContent = 'Отправляем заявку…';
        status.classList.remove('is-error', 'is-ok');
      }

      try {
        var body = new URLSearchParams();
        Object.keys(payload).forEach(function (key) { body.append(key, payload[key]); });
        var response = await fetch(endpoint, { method: 'POST', body: body });
        var answer = null;
        try { answer = await response.json(); } catch (e) { answer = null; }
        if (!response.ok || !answer || answer.ok !== true) {
          var errorText = answer && answer.error ? String(answer.error) : 'server_error';
          throw new Error(errorText);
        }

        var telegramNotified = answer && answer.telegram_notified === true;
        if (telegramChatId && !telegramNotified) {
          try {
            var relayResponse = await fetch(TG_RELAY_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
              body: JSON.stringify({
                chat_id: telegramChatId,
                request_id: payload.request_id,
                name: payload.name,
                service: payload.service,
                master_level: payload.master_level,
                slot: payload.slot
              })
            });
            telegramNotified = relayResponse.ok;
          } catch (e) {
            telegramNotified = false;
          }
        }

        var booking = {
          request_id: payload.request_id,
          service: payload.service,
          master_level: payload.master_level,
          slot: payload.slot,
          utm_source: payload.utm_source,
          telegram_notified: telegramNotified
        };
        try { sessionStorage.setItem(BOOKING_KEY, JSON.stringify(booking)); } catch (e) { /* ignore */ }
        var redirecting = false;
        function goToThanks() {
          if (redirecting) return;
          redirecting = true;
          window.location.href = 'thanks.html';
        }
        track('generate_lead', {
          lead_service: payload.service,
          lead_master_level: payload.master_level,
          lead_source: payload.utm_source
        }, goToThanks);
        setTimeout(goToThanks, 1000);
        if (status) {
          status.textContent = 'Заявка принята. Номер ' + payload.request_id + '.';
          status.classList.add('is-ok');
        }
      } catch (error) {
        serverError('Приёмник не принял заявку (' + error.message + '). Попробуйте ещё раз.');
      } finally {
        inFlight = false;
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  /* ---------- Страница thanks.html: номер записи, дата/время и .ics ---------- */
  var thanksDetails = document.getElementById('thanks-details');
  if (thanksDetails) {
    var thanksEmpty = document.getElementById('thanks-empty');
    var bookingFromStorage = null;
    try { bookingFromStorage = JSON.parse(sessionStorage.getItem(BOOKING_KEY) || 'null'); } catch (e) { bookingFromStorage = null; }
    var icsButton = document.getElementById('ics-download');
    var tgNote = document.getElementById('booking-tg-note');
    if (bookingFromStorage && bookingFromStorage.request_id && bookingFromStorage.slot) {
      thanksDetails.hidden = false;
      if (thanksEmpty) thanksEmpty.hidden = true;
      if (tgNote) tgNote.hidden = bookingFromStorage.telegram_notified !== true;
      var idEl = document.getElementById('booking-id');
      var serviceEl = document.getElementById('booking-service');
      var masterEl = document.getElementById('booking-master');
      var slotEl = document.getElementById('booking-slot');
      if (idEl) idEl.textContent = bookingFromStorage.request_id;
      if (serviceEl) serviceEl.textContent = SERVICE_LABELS[bookingFromStorage.service] || bookingFromStorage.service;
      if (masterEl) masterEl.textContent = MASTER_LABELS[bookingFromStorage.master_level] || bookingFromStorage.master_level;
      var slotParts = bookingFromStorage.slot.split(' ');
      var slotDateParts = (slotParts[0] || '').split('-');
      if (slotEl) {
        slotEl.textContent = slotDateParts.length === 3
          ? slotDateParts[2] + '.' + slotDateParts[1] + '.' + slotDateParts[0] + ', ' + (slotParts[1] || '')
          : bookingFromStorage.slot;
      }
      if (icsButton) {
        icsButton.addEventListener('click', function () {
          var dateParts = (slotParts[0] || '').split('-').map(Number);
          var timeParts = (slotParts[1] || '10:00').split(':').map(Number);
          if (dateParts.length !== 3 || timeParts.length !== 2) return;
          var start = new Date(dateParts[0], dateParts[1] - 1, dateParts[2], timeParts[0], timeParts[1], 0, 0);
          var durationMinutes = bookingFromStorage.service === 'combo' ? 90 : 60;
          var end = new Date(start.getTime() + durationMinutes * 60000);
          function icsLocal(d) {
            return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + 'T' +
              pad2(d.getHours()) + pad2(d.getMinutes()) + '00';
          }
          function icsEscape(text) {
            return String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
          }
          var now = new Date();
          var stamp = now.getUTCFullYear() + pad2(now.getUTCMonth() + 1) + pad2(now.getUTCDate()) + 'T' +
            pad2(now.getUTCHours()) + pad2(now.getUTCMinutes()) + pad2(now.getUTCSeconds()) + 'Z';
          var summary = 'ФЕЙД КЛАБ — ' + (SERVICE_LABELS[bookingFromStorage.service] || 'запись');
          var ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Fade Club//Barbershop Booking//RU',
            'CALSCALE:GREGORIAN',
            'BEGIN:VEVENT',
            'UID:' + icsEscape(bookingFromStorage.request_id) + '@fadeclub.example',
            'DTSTAMP:' + stamp,
            'DTSTART:' + icsLocal(start),
            'DTEND:' + icsLocal(end),
            'SUMMARY:' + icsEscape(summary),
            'LOCATION:' + icsEscape('614 111, г. Новоозёрск, ул. Кузнечная, д. 5'),
            'DESCRIPTION:' + icsEscape('Номер записи: ' + bookingFromStorage.request_id + '. ФЕЙД КЛАБ, +7 (900) 909-09-90.'),
            'END:VEVENT',
            'END:VCALENDAR'
          ].join('\r\n');
          var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var link = document.createElement('a');
          link.href = url;
          link.download = 'fade-klab-booking.ics';
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        });
      }
    } else {
      thanksDetails.hidden = true;
      if (thanksEmpty) thanksEmpty.hidden = false;
      if (icsButton) icsButton.disabled = true;
    }
  }
})();
