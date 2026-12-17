/* ФЕЙД КЛАБ · единственный файл с вызовами gtag('event', ...) · раздел 4.3 ТЗ-09/2026
   События из разметки: элементы с data-event и data-* параметрами.
   Программные события (generate_lead, form_error, slot_select, face_quiz_complete,
   promo_copy) вызывает form.js через window.FadeAnalytics.track().
   Имя, телефон и e-mail в параметры не передаются. */
(function () {
  'use strict';

  var EVENT_RE = /^[a-z][a-z0-9_]{0,39}$/;
  var MAX_VALUE = 100;

  function snake(key) {
    return String(key || '').replace(/[A-Z]/g, function (c) {
      return '_' + c.toLowerCase();
    }).replace(/[^a-z0-9_]/g, '_');
  }

  function clean(value) {
    return String(value == null ? '' : value).slice(0, MAX_VALUE);
  }

  /* Единственное место в проекте, где вызывается gtag('event', ...). */
  function track(name, params) {
    var eventName = snake(name);
    if (!EVENT_RE.test(eventName)) return;
    var out = {};
    var source = params || {};
    Object.keys(source).forEach(function (key) {
      var paramName = snake(key);
      if (!EVENT_RE.test(paramName)) return;
      out[paramName] = clean(source[key]);
    });
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, out);
    }
  }

  /* Превращает data-атрибуты элемента в параметры события. */
  function paramsFromDataset(el) {
    var params = {};
    Object.keys(el.dataset).forEach(function (key) {
      if (key === 'event' || key === 'analyticsBound') return;
      params[snake(key)] = el.dataset[key];
    });
    return params;
  }

  function bind(root) {
    var scope = root || document;
    scope.querySelectorAll('[data-event]').forEach(function (el) {
      if (el.dataset.analyticsBound === '1') return;
      el.dataset.analyticsBound = '1';
      el.addEventListener('click', function (event) {
        /* Если клик пришёлся на вложенный элемент со своим data-event,
           срабатывает только он, без двойной отправки. */
        var trigger = event.target.closest ? event.target.closest('[data-event]') : el;
        if (trigger && trigger !== el) return;
        track(el.dataset.event, paramsFromDataset(el));
      });
    });
  }

  window.FadeAnalytics = { track: track, bind: bind };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { bind(document); });
  } else {
    bind(document);
  }
})();
