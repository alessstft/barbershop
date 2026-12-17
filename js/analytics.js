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
  function track(name, params, callback) {
    var eventName = snake(name);
    if (!EVENT_RE.test(eventName)) return;
    var out = {};
    var source = params || {};
    Object.keys(source).forEach(function (key) {
      if (key === 'event_callback' || key === 'event_timeout') {
        out[key] = source[key];
        return;
      }
      var paramName = snake(key);
      if (!EVENT_RE.test(paramName)) return;
      out[paramName] = clean(source[key]);
    });
    if (typeof callback === 'function') {
      out.event_callback = callback;
      if (out.event_timeout == null) out.event_timeout = 1000;
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, out);
    } else if (typeof callback === 'function') {
      callback();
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
        var params = paramsFromDataset(el);
        var href = el.getAttribute('href') || '';
        var isInternalLink = el.tagName === 'A' && href && href.charAt(0) !== '#' &&
          !el.target && !el.hasAttribute('download') &&
          el.origin === window.location.origin &&
          event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
        if (!isInternalLink) {
          track(el.dataset.event, params);
          return;
        }
        /* Ждём отправку события перед переходом, чтобы GA4 не потерял его
           при переходе на другую страницу. */
        event.preventDefault();
        var destination = el.href;
        var navigated = false;
        function navigate() {
          if (navigated) return;
          navigated = true;
          window.location.href = destination;
        }
        track(el.dataset.event, params, navigate);
        setTimeout(navigate, 800);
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
