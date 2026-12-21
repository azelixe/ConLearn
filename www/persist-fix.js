/* ConLearn: исправление сохранения курсов, папок, темы и языка.
   Подключается отдельным файлом ПОСЛЕ основного скрипта. */
(function fixConLearnPersistence() {
  'use strict';
  var KEY = 'conlearn_v21_full_data';
  var DB = 'conlearn_persist_db';
  var ready = false; // пока данные не загружены, ничего не пишем

  function idb(mode, value) {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error('No IndexedDB'));
      var open = indexedDB.open(DB, 1);
      open.onupgradeneeded = function () { open.result.createObjectStore('state'); };
      open.onerror = function () { reject(open.error); };
      open.onsuccess = function () {
        var db = open.result;
        var tx = db.transaction('state', mode);
        var store = tx.objectStore('state');
        var req = mode === 'readwrite' ? store.put(value, 'main') : store.get('main');
        tx.oncomplete = function () { db.close(); resolve(req.result); };
        tx.onerror = tx.onabort = function () { db.close(); reject(tx.error); };
      };
    });
  }

  function snapshot() {
    return {
      courses: courses,
      folders: folders,
      theme: document.documentElement.getAttribute('data-theme') || 'light',
      lang: appLang,
      savedAt: Date.now()
    };
  }

  // Заменяет сломанный saveAll, который записывал пустой список курсов
  window.saveAll = function () {
    if (!ready) return;
    var json = JSON.stringify(snapshot());
    var localOk = true;
    try { localStorage.setItem(KEY, json); } catch (e) { localOk = false; }
    idb('readwrite', json).catch(function (e) {
      console.warn('ConLearn backup:', e);
      if (!localOk) alert('ConLearn: не удалось сохранить данные. Сделайте резервную копию в .json.');
    });
  };

  async function boot() {
    var local = null, backup = null;
    try { local = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    try { backup = JSON.parse((await idb('readonly')) || 'null'); } catch (e) {}
    // копия новее, если в localStorage не хватило места или он очищен
    if (backup && (!local || (backup.savedAt || 0) > (local.savedAt || 0))) {
      courses = backup.courses.map(function (c) { return normalizeCourseObject(c); });
      folders = backup.folders || [];
      appLang = backup.lang || appLang;
      document.documentElement.setAttribute('data-theme', backup.theme || 'light');
      updateThemeButtons();
      applyTranslations();
      var auth = document.getElementById('auth-screen');
      if (auth && !auth.classList.contains('hidden')) renderAuthScreen();
    }
    ready = true;
  }

  // этот обработчик выполняется после штатного loadAll()
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') window.saveAll();
  });
})();
