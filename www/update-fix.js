/* ConLearn: уведомление об обновлении один раз + строка в настройках.
   Подключается отдельным файлом после основного скрипта. */
(function conlearnUpdateNotice() {
  'use strict';
  // ПРИ КАЖДОМ РЕЛИЗЕ меняйте на номер этой версии (как тег на GitHub)
  var CURRENT = '21.0.1';
  var API = 'https://api.github.com/repos/azelixe/ConLearn/releases/latest';
  var PAGE = 'https://github.com/azelixe/ConLearn/releases/latest';
  var KEY_LATEST = 'conlearn_latest_version', KEY_SEEN = 'conlearn_update_notified';

  var L = {
    ru: ['У вас старая версия. Обновитесь до новой на GitHub!', 'Скачать'],
    en: ['Your version is outdated. Get the new one on GitHub!', 'Download'],
    es: ['Tu versión está desactualizada. ¡Descarga la nueva en GitHub!', 'Descargar'],
    de: ['Deine Version ist veraltet. Hol dir die neue auf GitHub!', 'Herunterladen'],
    ua: ['У вас стара версія. Оновіться до нової на GitHub!', 'Завантажити'],
    pl: ['Masz starą wersję. Pobierz nową z GitHuba!', 'Pobierz'],
    fr: ['Votre version est ancienne. Téléchargez la nouvelle sur GitHub !', 'Télécharger'],
    it: ['La tua versione è vecchia. Scarica la nuova da GitHub!', 'Scarica'],
    zh: ['当前版本较旧，请到 GitHub 下载新版本！', '下载'],
    tr: ['Sürümünüz eski. Yenisini GitHub’dan indirin!', 'İndir']
  };
  L.uk = L.ua;
  function tx() { return L[typeof appLang !== 'undefined' ? appLang : 'ru'] || L.en; }

  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function newer(a, b) {
    var x = a.split('.'), y = b.split('.');
    for (var i = 0; i < 3; i++) {
      var d = (parseInt(x[i], 10) || 0) - (parseInt(y[i], 10) || 0);
      if (d) return d > 0;
    }
    return false;
  }
  function outdated() { var v = get(KEY_LATEST); return v && newer(v, CURRENT) ? v : ''; }

  // прячем старую плашку, которая появлялась при каждом запуске
  var style = document.createElement('style');
  style.textContent = '#p1-gh-banner{display:none!important}' +
    '.cl-upd{background:#fef3c7;color:#422006;border-radius:10px;padding:10px 12px;margin:8px 0;font-weight:700;font-size:13px}' +
    '.cl-upd a{margin-right:8px}' +
    '.cl-upd-pop{position:fixed;left:12px;right:12px;bottom:20px;z-index:2147483500;box-shadow:0 4px 16px rgba(0,0,0,.4)}';
  document.head.appendChild(style);

  function box(version, popup) {
    var el = document.createElement('div');
    el.className = 'cl-upd' + (popup ? ' cl-upd-pop' : '');
    var text = document.createElement('div');
    text.textContent = tx()[0] + ' (v' + version + ')';
    var a = document.createElement('a');
    a.href = PAGE;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = 'btn btn-sm';
    a.textContent = tx()[1];
    el.append(text, a);
    if (popup) {
      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'btn btn-outline btn-sm';
      x.textContent = '✕';
      x.onclick = function () { el.remove(); };
      el.appendChild(x);
    }
    return el;
  }

  function notifyOnce() {
    var v = outdated();
    if (!v || get(KEY_SEEN) === v) return;
    set(KEY_SEEN, v);
    document.body.appendChild(box(v, true));
  }

  var openSettings = window.openAppSettingsModal;
  if (typeof openSettings === 'function') {
    window.openAppSettingsModal = function () {
      var res = openSettings.apply(this, arguments);
      var v = outdated(), content = document.getElementById('auth-modal-content');
      if (v && content) content.prepend(box(v, false));
      return res;
    };
  }

  /* ---------- одноразовое восстановление курсов из резервной копии ---------- */
  function rescue() {
    if (get('conlearn_rescue_v1') || !window.indexedDB) return;
    var open = indexedDB.open('conlearn_persist_db', 1);
    open.onupgradeneeded = function () { open.result.createObjectStore('state'); };
    open.onsuccess = function () {
      var db = open.result;
      var req = db.transaction('state').objectStore('state').get('main');
      req.onsuccess = function () {
        db.close();
        var data = null;
        try { data = JSON.parse(req.result || 'null'); } catch (e) {}
        // ждём, пока persist-fix закончит загрузку
        setTimeout(function () {
          set('conlearn_rescue_v1', '1');
          if (!data || !Array.isArray(data.courses)) return;
          var have = courses.map(function (c) { return c.id; });
          var lost = data.courses.filter(function (c) { return have.indexOf(c.id) === -1; });
          if (!lost.length) return;
          courses = courses.concat(lost.map(function (c) { return normalizeCourseObject(c); }));
          (data.folders || []).forEach(function (f) {
            if (!folders.some(function (x) { return x.id === f.id; })) folders.push(f);
          });
          appLang = data.lang || appLang;
          document.documentElement.setAttribute('data-theme', data.theme || 'light');
          updateThemeButtons();
          applyTranslations();
          var auth = document.getElementById('auth-screen');
          if (auth && !auth.classList.contains('hidden')) renderAuthScreen();
          window.saveAll();
        }, 1000);
      };
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rescue);
  else rescue();

  fetch(API, { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || !data.tag_name) return;
      set(KEY_LATEST, String(data.tag_name).replace(/^v/i, '').trim());
      notifyOnce();
    })
    .catch(function () {});
})();
