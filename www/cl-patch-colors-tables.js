/* ConLearn: выравнивание таблиц + единый круговой выбор цвета с историей.
   Подключается отдельным файлом после основного скрипта. */
(function conlearnColorsAndTables() {
  'use strict';
  var HIST_KEY = 'conlearn_color_history', LAST_KEY = 'conlearn_text_color';

  var L = {
    ru: ['Цвет', 'Готово', 'Отмена', 'Таблица слева', 'Таблица по центру', 'Таблица справа', 'Сначала нажмите на ячейку таблицы'],
    en: ['Color', 'Done', 'Cancel', 'Table left', 'Table center', 'Table right', 'Tap a table cell first'],
    es: ['Color', 'Listo', 'Cancelar', 'Tabla a la izquierda', 'Tabla al centro', 'Tabla a la derecha', 'Primero toca una celda'],
    de: ['Farbe', 'Fertig', 'Abbrechen', 'Tabelle links', 'Tabelle mittig', 'Tabelle rechts', 'Zuerst eine Zelle antippen'],
    ua: ['Колір', 'Готово', 'Скасувати', 'Таблиця ліворуч', 'Таблиця по центру', 'Таблиця праворуч', 'Спершу натисніть на клітинку'],
    pl: ['Kolor', 'Gotowe', 'Anuluj', 'Tabela w lewo', 'Tabela na środku', 'Tabela w prawo', 'Najpierw dotknij komórki'],
    fr: ['Couleur', 'OK', 'Annuler', 'Tableau à gauche', 'Tableau au centre', 'Tableau à droite', 'Touchez d’abord une cellule'],
    it: ['Colore', 'Fatto', 'Annulla', 'Tabella a sinistra', 'Tabella al centro', 'Tabella a destra', 'Tocca prima una cella'],
    zh: ['颜色', '完成', '取消', '表格靠左', '表格居中', '表格靠右', '请先点击表格单元格'],
    tr: ['Renk', 'Tamam', 'İptal', 'Tablo sola', 'Tablo ortaya', 'Tablo sağa', 'Önce bir hücreye dokunun']
  };
  L.uk = L.ua;
  function tx(i) { return (L[typeof appLang !== 'undefined' ? appLang : 'ru'] || L.en)[i]; }

  var style = document.createElement('style');
  style.textContent =
    'table[data-cl-align]{display:block!important;width:max-content!important;min-width:0!important;max-width:100%!important}' +
    'table[data-cl-align="left"]{margin-left:0!important;margin-right:auto!important}' +
    'table[data-cl-align="center"]{margin-left:auto!important;margin-right:auto!important}' +
    'table[data-cl-align="right"]{margin-left:auto!important;margin-right:0!important}' +
    '.cl-cc{width:30px;height:30px;min-width:30px;border-radius:50%;border:2px solid var(--border);padding:0;cursor:pointer;vertical-align:middle}' +
    '.cl-hist{display:inline-flex;gap:4px;align-items:center}' +
    '.cl-hist .cl-cc{width:22px;height:22px;min-width:22px}' +
    '.cl-ov{position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.cl-box{background:#2b2b2b;color:#fff;border-radius:14px;padding:14px;width:268px;max-height:95vh;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px}' +
    '.cl-wheel{position:relative;width:240px;height:240px;touch-action:none;user-select:none;flex:none}' +
    '.cl-ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);-webkit-mask:radial-gradient(circle,transparent 87px,#000 88px);mask:radial-gradient(circle,transparent 87px,#000 88px)}' +
    '.cl-sq{position:absolute;left:61px;top:61px;width:118px;height:118px}' +
    '.cl-knob{position:absolute;width:18px;height:18px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 4px #000;transform:translate(-50%,-50%);pointer-events:none}' +
    '.cl-btns{display:flex;gap:8px;width:100%}.cl-btns button{flex:1;padding:9px;border-radius:8px;border:0;font-weight:700;cursor:pointer}';
  document.head.appendChild(style);

  /* ---------- цвета и история ---------- */
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  }
  function write(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  var history = read(HIST_KEY, []);
  var textColor = read(LAST_KEY, '#e11d48');

  function remember(hex) {
    history = [hex].concat(history.filter(function (c) { return c !== hex; })).slice(0, 8);
    write(HIST_KEY, history);
  }
  function hsvToHex(h, s, v) {
    function f(n) {
      var k = (n + h / 60) % 6;
      var x = Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))));
      return (x < 16 ? '0' : '') + x.toString(16);
    }
    return '#' + f(5) + f(3) + f(1);
  }
  function hexToHsv(hex) {
    var n = parseInt(String(hex).slice(1), 16) || 0;
    var r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    var max = Math.max(r, g, b), d = max - Math.min(r, g, b), h = 0;
    if (d) h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, max ? d / max : 0, max];
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  function dot(hex, parent, onPick) {
    var b = el('button', 'cl-cc', parent);
    b.type = 'button';
    b.title = hex;
    b.style.background = hex;
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); onPick(hex); });
    return b;
  }

  function openPicker(initial, done) {
    if (document.querySelector('.cl-ov')) return;
    var hsv = hexToHsv(initial), changed = false, mode = null;
    var ov = el('div', 'cl-ov', document.body), box = el('div', 'cl-box', ov);
    el('b', '', box).textContent = tx(0);
    var wheel = el('div', 'cl-wheel', box);
    el('div', 'cl-ring', wheel);
    var sq = el('div', 'cl-sq', wheel), hk = el('div', 'cl-knob', wheel), sk = el('div', 'cl-knob', wheel);
    var code = el('span', '', box);
    var hist = el('div', 'cl-hist', box);
    history.forEach(function (c) {
      dot(c, hist, function (hex) { hsv = hexToHsv(hex); changed = true; draw(); });
    });
    var btns = el('div', 'cl-btns', box);

    function current() { return hsvToHex(hsv[0], hsv[1], hsv[2]); }
    function draw() {
      var hue = hsvToHex(hsv[0], 1, 1), rad = hsv[0] * Math.PI / 180;
      sq.style.background = 'linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,' + hue + ')';
      hk.style.left = 120 + Math.cos(rad) * 104 + 'px';
      hk.style.top = 120 + Math.sin(rad) * 104 + 'px';
      hk.style.background = hue;
      sk.style.left = 61 + hsv[1] * 118 + 'px';
      sk.style.top = 61 + (1 - hsv[2]) * 118 + 'px';
      sk.style.background = code.textContent = current();
      code.style.background = 'none';
    }
    function move(e) {
      var r = wheel.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (mode === 'ring') hsv[0] = (Math.atan2(y - 120, x - 120) * 180 / Math.PI + 360) % 360;
      else {
        hsv[1] = Math.max(0, Math.min(1, (x - 61) / 118));
        hsv[2] = Math.max(0, Math.min(1, 1 - (y - 61) / 118));
      }
      changed = true;
      draw();
    }
    wheel.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var r = wheel.getBoundingClientRect();
      mode = Math.hypot(e.clientX - r.left - 120, e.clientY - r.top - 120) > 86 ? 'ring' : 'sq';
      wheel.setPointerCapture(e.pointerId);
      move(e);
    });
    wheel.addEventListener('pointermove', function (e) { if (mode) move(e); });
    wheel.addEventListener('pointerup', function () { mode = null; });
    wheel.addEventListener('pointercancel', function () { mode = null; });

    function close(save) {
      var hex = current();
      ov.remove();
      if (save) { remember(hex); done(hex); refresh(); }
    }
    var no = el('button', '', btns), ok = el('button', '', btns);
    no.type = ok.type = 'button';
    no.textContent = tx(2);
    ok.textContent = tx(1);
    no.onclick = function () { close(false); };
    ok.onclick = function () { close(true); };
    // нажатие мимо окна тоже сохраняет выбранный цвет
    ov.addEventListener('click', function (e) { if (e.target === ov) close(changed); });
    draw();
  }

  /* ---------- цвет текста ---------- */
  var range = null;
  document.addEventListener('selectionchange', function () {
    var s = window.getSelection();
    if (!s.rangeCount) return;
    var n = s.anchorNode, host = n && (n.nodeType === 1 ? n : n.parentElement);
    if (host && host.closest('[contenteditable="true"]')) range = s.getRangeAt(0).cloneRange();
  });

  function colorText(hex) {
    textColor = hex;
    write(LAST_KEY, hex);
    if (!range || !range.startContainer.isConnected) return;
    var n = range.startContainer;
    var ed = (n.nodeType === 1 ? n : n.parentElement).closest('[contenteditable="true"]');
    if (!ed) return;
    ed.focus({ preventScroll: true });
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(range);
    document.execCommand('styleWithCSS', false, false);
    document.execCommand('foreColor', false, hex);
    ed.dispatchEvent(new Event('input', { bubbles: true }));
  }
  window.openColorWheelModal = function () {
    openPicker(textColor, colorText);
  };

  /* ---------- все поля выбора цвета ---------- */
  function refresh() {
    // кнопки W- / W+ больше не нужны: есть поля с точным размером
    document.querySelectorAll('.rte-toolbar button').forEach(function (b) {
      if (b.textContent === 'W-' || b.textContent === 'W+') b.remove();
    });
    // панели редакторов: один кружок + история рядом
    document.querySelectorAll('.rte-toolbar').forEach(function (tb) {
      tb.querySelectorAll('input[type="color"], button[onclick^="applyRteColor"]').forEach(function (x) { x.style.display = 'none'; });
      var btn = tb.querySelector('.cl-p13-color-btn');
      if (!btn) return;
      btn.querySelector('.cl-p13-color-dot').style.backgroundColor = textColor;
      var h = tb.querySelector('.cl-hist');
      if (!h) {
        h = document.createElement('span');
        h.className = 'cl-hist';
        btn.after(h);
      }
      var key = history.slice(0, 5).join();
      if (h.dataset.key !== key) {
        h.dataset.key = key;
        h.textContent = '';
        history.slice(0, 5).forEach(function (c) {
          dot(c, h, function (hex) { remember(hex); colorText(hex); refresh(); });
        });
      }
      addAlignButtons(tb);
    });
    // цвета разделов, уроков, курса
    document.querySelectorAll('input[type="color"]').forEach(function (inp) {
      if (inp.closest('.rte-toolbar')) return;
      if (!inp.clDot) {
        inp.style.display = 'none';
        inp.clDot = dot(inp.value, null, function () {
          openPicker(inp.value, function (hex) {
            inp.value = hex;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
          });
        });
        inp.after(inp.clDot);
      }
      inp.clDot.style.background = inp.value;
    });
  }

  /* ---------- выравнивание таблиц ---------- */
  var table = null;
  document.addEventListener('pointerdown', function (e) {
    var cell = e.target.closest && e.target.closest('td, th');
    if (cell && cell.closest('[contenteditable="true"]')) table = cell.closest('table');
  }, true);

  function addAlignButtons(tb) {
    if (tb.querySelector('[data-cl-tbl]')) return;
    var toggle = tb.querySelector('.p1-rte-toggle');
    [['left', '▦⇤', 3], ['center', '▦↔', 4], ['right', '▦⇥', 5]].forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-outline btn-sm';
      b.dataset.clTbl = a[0];
      b.textContent = a[1];
      b.title = tx(a[2]);
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function (e) {
        e.preventDefault();
        // только таблица из редактора этой панели
        var ed = tb.nextElementSibling;
        while (ed && !ed.matches('[contenteditable="true"]')) ed = ed.nextElementSibling;
        if (!table || !table.isConnected || !(ed || tb.parentElement).contains(table)) return alert(tx(6));
        table.setAttribute('data-cl-align', a[0]);
        (table.closest('[contenteditable="true"]')).dispatchEvent(new Event('input', { bubbles: true }));
      });
      tb.insertBefore(b, toggle);
    });
  }

  /* ---------- чтобы оформление таблиц и текста не терялось при сохранении ---------- */
  var BLOCKS = 'td,th,div,p';
  var sanitize = window.sanitizeRichHtml;
  window.sanitizeRichHtml = function (html) {
    var src = document.createElement('template');
    src.innerHTML = String(html == null ? '' : html);
    // старые обёртки прокрутки убираем: приложение создаёт их заново
    src.content.querySelectorAll('div.p1-tbl-scroll').forEach(function (w) {
      w.replaceWith.apply(w, Array.prototype.slice.call(w.childNodes));
    });
    var tables = Array.prototype.map.call(src.content.querySelectorAll('table'), function (t) {
      return { align: t.getAttribute('data-cl-align'), layout: t.style.tableLayout };
    });
    var rows = Array.prototype.map.call(src.content.querySelectorAll('tr'), function (r) { return r.style.height; });
    var blocks = Array.prototype.map.call(src.content.querySelectorAll(BLOCKS), function (n) {
      return {
        text: n.style.textAlign || n.getAttribute('align') || '',
        col: n.colSpan, row: n.rowSpan,
        w: n.style.width, mw: n.style.minWidth, h: n.style.height
      };
    });
    // цвет, записанный не в span (b, i, div, td), переносим в span
    src.content.querySelectorAll('[style]').forEach(function (n) {
      if (!n.style.color || /^(SPAN|TABLE|TBODY|TR)$/.test(n.tagName)) return;
      var span = document.createElement('span');
      span.style.color = n.style.color;
      while (n.firstChild) span.appendChild(n.firstChild);
      n.appendChild(span);
    });

    var out = document.createElement('template');
    out.innerHTML = sanitize.call(this, src.innerHTML);
    var len = /^\d+(\.\d+)?(px|%)$/;
    function size(node, prop, v) { if (len.test(v || '')) node.style[prop] = v; }

    out.content.querySelectorAll(BLOCKS.replace('div', 'div:not(.p1-tbl-scroll)')).forEach(function (n, i) {
      var d = blocks[i];
      if (!d) return;
      if (/^(left|center|right|justify)$/.test(d.text)) n.style.textAlign = d.text;
      if (n.tagName !== 'TD' && n.tagName !== 'TH') return;
      if (d.col > 1) n.setAttribute('colspan', d.col);
      if (d.row > 1) n.setAttribute('rowspan', d.row);
      size(n, 'width', d.w);
      size(n, 'minWidth', d.mw);
      size(n, 'height', d.h);
    });
    out.content.querySelectorAll('tr').forEach(function (r, i) { size(r, 'height', rows[i]); });
    out.content.querySelectorAll('table').forEach(function (t, i) {
      var d = tables[i] || {};
      if (/^(left|center|right)$/.test(d.align)) t.setAttribute('data-cl-align', d.align);
      if (d.layout === 'fixed') t.style.tableLayout = 'fixed';
      repairTitleRows(t);
    });
    return out.innerHTML;
  };

  // в уже сохранённых уроках объединение стёрто: строка из одной ячейки растягивается на всю ширину
  function repairTitleRows(t) {
    if (t.querySelector('[rowspan]')) return;
    var cols = 0;
    function width(r) {
      return Array.prototype.reduce.call(r.cells, function (sum, c) { return sum + c.colSpan; }, 0);
    }
    Array.prototype.forEach.call(t.rows, function (r) { cols = Math.max(cols, width(r)); });
    Array.prototype.forEach.call(t.rows, function (r) {
      if (cols > 1 && r.cells.length === 1 && r.cells[0].colSpan === 1) r.cells[0].setAttribute('colspan', cols);
    });
  }

  refresh();
  setInterval(refresh, 400);
})();
