/* ConLearn v22: тулбар, шрифт курса, картинки и аудио в тексте, спецсимволы,
   сортировка словаря, материалы уроков в грамматике, автосохранение, iPhone. */
(function conLearnV22() {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var TR = {"Paragraph":["Párrafo","Absatz","Абзац","Akapit","Paragraphe","Paragrafo","段落","Paragraf"],"Language alphabet":["Alfabeto de la lengua","Alphabet der Sprache","Алфавіт мови","Alfabet języka","Alphabet de la langue","Alfabeto della lingua","语言字母表","Dil alfabesi"],"Section audio":["Audio de la sección","Audio zum Abschnitt","Аудіо до розділу","Audio do działu","Audio de la section","Audio della sezione","章节音频","Bölüm sesi"],"A→Z: translation":["A→Z: traducción","A→Z: Übersetzung","А→Я: переклад","A→Z: tłumaczenie","A→Z : traduction","A→Z: traduzione","按译文排序","A→Z: çeviri"],"A→Z: course language":["A→Z: lengua del curso","A→Z: Kurssprache","А→Я: мова курсу","A→Z: język kursu","A→Z : langue du cours","A→Z: lingua del corso","按课程语言排序","A→Z: kurs dili"],"The browser could not load the font “":["El navegador no pudo abrir la fuente «","Der Browser konnte die Schriftart nicht laden: „","Браузер не зміг відкрити шрифт «","Przeglądarka nie mogła otworzyć czcionki „","Le navigateur n’a pas pu charger la police «","Il browser non ha potuto caricare il font «","浏览器无法加载字体“","Tarayıcı yazı tipini yükleyemedi: “"],"Back to the lesson":["Volver a la lección","Zurück zur Lektion","Повернутися до уроку","Wróć do lekcji","Retour à la leçon","Torna alla lezione","返回课程","Derse dön"],"Type the letters in order, separated by spaces. The dictionary will be sorted this way.":["Escribe las letras en orden, separadas por espacios. El diccionario se ordenará así.","Gib die Buchstaben der Reihe nach mit Leerzeichen ein. So wird das Wörterbuch sortiert.","Впишіть літери по порядку через пробіл. Словник буде відсортовано в цій послідовності.","Wpisz litery po kolei, oddzielając spacjami. Słownik zostanie tak posortowany.","Saisissez les lettres dans l’ordre, séparées par des espaces. Le dictionnaire sera trié ainsi.","Scrivi le lettere in ordine, separate da spazi. Il dizionario sarà ordinato così.","按顺序输入字母，用空格分隔。词典将按此顺序排列。","Harfleri sırayla, boşlukla ayırarak yazın. Sözlük bu sıraya göre dizilir."],"Insert":["Insertar","Einfügen","Вставити","Wstaw","Insérer","Inserisci","插入","Ekle"],"Done":["Listo","Fertig","Готово","Gotowe","Terminé","Fatto","完成","Tamam"],"Add alphabet":["Añadir alfabeto","Alphabet hinzufügen","Додати алфавіт","Dodaj alfabet","Ajouter l’alphabet","Aggiungi alfabeto","添加字母表","Alfabe ekle"],"Add word":["Añadir palabra","Wort hinzufügen","Додати слово","Dodaj słowo","Ajouter un mot","Aggiungi parola","添加单词","Kelime ekle"],"Close":["Cerrar","Schließen","Закрити","Zamknij","Fermer","Chiudi","关闭","Kapat"],"Word audio":["Audio de la palabra","Wortaudio","Звучання слова","Dźwięk słowa","Audio du mot","Audio della parola","单词发音","Kelime sesi"],"Edit alphabet":["Editar alfabeto","Alphabet bearbeiten","Змінити алфавіт","Edytuj alfabet","Modifier l’alphabet","Modifica alfabeto","编辑字母表","Alfabeyi düzenle"],"Image":["Imagen","Bild","Зображення","Obraz","Image","Immagine","图片","Resim"],"IPA":["AFI","IPA","МФА","IPA","API","IPA","国际音标","IPA"],"Section material":["Material de la sección","Material zum Abschnitt","Матеріал розділу","Materiał działu","Contenu de la section","Materiale della sezione","章节资料","Bölüm materyali"],"Tap a text field first":["Primero toca un campo de texto","Tippe zuerst in ein Textfeld","Спочатку натисніть на поле","Najpierw dotknij pola tekstowego","Touchez d’abord un champ de texte","Tocca prima un campo di testo","请先点击一个输入框","Önce bir metin alanına dokunun"],"Back":["Atrás","Zurück","Назад","Wstecz","Retour","Indietro","返回","Geri"],"Playback failed. On iPhone use in-app recording or .mp3 / .m4a.":["No se pudo reproducir. En iPhone graba en la app o usa .mp3 / .m4a.","Wiedergabe fehlgeschlagen. Auf dem iPhone in der App aufnehmen oder .mp3 / .m4a nutzen.","Не вдалося відтворити. На iPhone записуйте в застосунку або завантажуйте .mp3 / .m4a.","Nie udało się odtworzyć. Na iPhonie nagrywaj w aplikacji lub użyj .mp3 / .m4a.","Lecture impossible. Sur iPhone, enregistrez dans l’application ou utilisez .mp3 / .m4a.","Riproduzione non riuscita. Su iPhone registra nell’app o usa .mp3 / .m4a.","无法播放。在 iPhone 上请在应用内录音或使用 .mp3 / .m4a。","Oynatılamadı. iPhone’da uygulama içinde kaydedin veya .mp3 / .m4a kullanın."],"Could not read the file":["No se pudo leer el archivo","Datei konnte nicht gelesen werden","Не вдалося прочитати файл","Nie udało się odczytać pliku","Impossible de lire le fichier","Impossibile leggere il file","无法读取文件","Dosya okunamadı"],"New table":["Nueva tabla","Neue Tabelle","Нова таблиця","Nowa tabela","Nouveau tableau","Nuova tabella","新建表格","Yeni tablo"],"Merge cells":["Combinar celdas","Zellen verbinden","Об’єднати комірки","Scal komórki","Fusionner les cellules","Unisci celle","合并单元格","Hücreleri birleştir"],"Default":["Predeterminada","Standard","Звичайний","Domyślna","Par défaut","Predefinito","默认","Varsayılan"],"Cancel":["Cancelar","Abbrechen","Скасувати","Anuluj","Annuler","Annulla","取消","İptal"],"Clear material":["Vaciar material","Material leeren","Очистити матеріал","Wyczyść materiał","Effacer le contenu","Svuota materiale","清空资料","Materyali temizle"],"Centre":["Al centro","Zentriert","По центру","Na środku","Au centre","Al centro","居中","Ortala"],"Take the lesson":["Hacer la lección","Lektion starten","Пройти урок","Rozpocznij lekcję","Faire la leçon","Svolgi la lezione","开始课程","Derse başla"],"Split cell":["Dividir celda","Zelle teilen","Розділити комірку","Podziel komórkę","Scinder la cellule","Dividi cella","拆分单元格","Hücreyi böl"],"Clear":["Limpiar","Zurücksetzen","Скинути","Wyczyść","Effacer","Pulisci","清除","Temizle"],"Clear formatting":["Quitar formato","Formatierung entfernen","Скинути формат","Usuń formatowanie","Effacer la mise en forme","Rimuovi formattazione","清除格式","Biçimi temizle"],"Hide form":["Ocultar formulario","Formular ausblenden","Згорнути форму","Zwiń formularz","Masquer le formulaire","Nascondi modulo","收起表单","Formu gizle"],"Select a word first":["Primero selecciona una palabra","Markiere zuerst ein Wort","Спочатку виділіть слово","Najpierw zaznacz słowo","Sélectionnez d’abord un mot","Seleziona prima una parola","请先选中单词","Önce bir kelime seçin"],"Tap a table cell first":["Primero toca una celda","Tippe zuerst in eine Zelle","Спочатку натисніть у комірку таблиці","Najpierw dotknij komórki","Touchez d’abord une cellule","Tocca prima una cella","请先点击表格单元格","Önce bir hücreye dokunun"],"Save":["Guardar","Speichern","Зберегти","Zapisz","Enregistrer","Salva","保存","Kaydet"],"Set special characters in course settings":["Los caracteres especiales se definen en los ajustes del curso","Sonderzeichen werden in den Kurseinstellungen festgelegt","Спецсимволи задаються в налаштуваннях курсу","Znaki specjalne ustawia się w ustawieniach kursu","Les caractères spéciaux se définissent dans les réglages du cours","I caratteri speciali si impostano nel corso","请在课程设置中添加特殊字符","Özel karakterler kurs ayarlarında belirlenir"],"Right":["Derecha","Rechts","Праворуч","Po prawej","À droite","A destra","靠右","Sağa"],"Narrower":["Más estrecha","Schmaler","Вужче","Węziej","Plus étroit","Più stretta","缩窄","Daralt"],"Wider":["Más ancha","Breiter","Ширше","Szerzej","Plus large","Più larga","加宽","Genişlet"],"Column":["Columna","Spalte","Стовпець","Kolumna","Colonne","Colonna","列","Sütun"],"Row":["Fila","Zeile","Рядок","Wiersz","Ligne","Riga","行","Satır"],"Table left":["Tabla a la izquierda","Tabelle links","Таблиця ліворуч","Tabela po lewej","Tableau à gauche","Tabella a sinistra","表格靠左","Tablo solda"],"Table":["Tabla","Tabelle","Таблиця","Tabela","Tableau","Tabella","表格","Tablo"],"Text":["Texto","Text","Текст","Tekst","Texte","Testo","文字","Metin"],"Notebook is full, changes are not saved: remove some images or audio.":["El cuaderno está lleno y no se guardan los cambios: borra imágenes o audio.","Das Heft ist voll, Änderungen werden nicht gespeichert: Entferne Bilder oder Audio.","Зошит переповнений, зміни не збережено: видаліть частину зображень або аудіо.","Zeszyt jest pełny, zmiany nie są zapisywane: usuń część obrazów lub audio.","Le cahier est plein, les changements ne sont pas enregistrés : supprimez des images ou de l’audio.","Il quaderno è pieno, le modifiche non vengono salvate: rimuovi immagini o audio.","笔记本已满，更改未保存：请删除部分图片或音频。","Defter dolu, değişiklikler kaydedilmedi: bazı resim veya sesleri silin."],"Remove audio":["Quitar audio","Audio entfernen","Видалити аудіо","Usuń audio","Supprimer l’audio","Rimuovi audio","删除音频","Sesi sil"],"Delete table":["Eliminar tabla","Tabelle löschen","Видалити таблицю","Usuń tabelę","Supprimer le tableau","Elimina tabella","删除表格","Tabloyu sil"],"Delete":["Eliminar","Löschen","Видалити","Usuń","Supprimer","Elimina","删除","Sil"],"Text colour":["Color del texto","Textfarbe","Колір тексту","Kolor tekstu","Couleur du texte","Colore del testo","文字颜色","Metin rengi"],"Font…":["Fuente…","Schriftart…","Шрифт…","Czcionka…","Police…","Font…","字体…","Yazı tipi…"],"Unsupported image format":["Formato de imagen no compatible","Bildformat wird nicht unterstützt","Цей формат зображення не підтримується","Nieobsługiwany format obrazu","Format d’image non pris en charge","Formato immagine non supportato","不支持此图片格式","Desteklenmeyen resim biçimi"],"＋ Upload font…":["＋ Subir fuente…","＋ Schriftart hochladen…","＋ Завантажити шрифт…","＋ Wgraj czcionkę…","＋ Importer une police…","＋ Carica font…","＋ 上传字体…","＋ Yazı tipi yükle…"],"Bold":["Negrita","Fett","Жирний","Pogrubienie","Gras","Grassetto","加粗","Kalın"],"Italic":["Cursiva","Kursiv","Курсив","Kursywa","Italique","Corsivo","斜体","İtalik"],"Underline":["Subrayado","Unterstrichen","Підкреслений","Podkreślenie","Souligné","Sottolineato","下划线","Altı çizili"],"Strikethrough":["Tachado","Durchgestrichen","Закреслений","Przekreślenie","Barré","Barrato","删除线","Üstü çizili"],"Left":["Izquierda","Linksbündig","Ліворуч","Do lewej","À gauche","A sinistra","左对齐","Sola"],"Justify":["Justificar","Blocksatz","За шириною","Wyjustuj","Justifier","Giustifica","两端对齐","İki yana yasla"],"Serif":["Con serifa","Mit Serifen","Із зарубками","Szeryfowa","Avec empattements","Con grazie","衬线体","Serifli"],"Monospace":["Monoespaciada","Monospace","Моноширинний","O stałej szerokości","Chasse fixe","Monospazio","等宽","Eş aralıklı"],"Phonetic":["Fonética","Phonetisch","Фонетичний","Fonetyczna","Phonétique","Fonetico","音标字体","Fonetik"],"Handwritten":["Manuscrita","Handschrift","Рукописний","Odręczna","Manuscrite","Manoscritto","手写体","El yazısı"],"Alphabet order, separated by spaces":["Orden del alfabeto, separado por espacios","Alphabetreihenfolge, mit Leerzeichen","Алфавіт по порядку, через пробіл","Kolejność alfabetu, oddzielona spacjami","Ordre de l’alphabet, séparé par des espaces","Ordine dell’alfabeto, separato da spazi","字母顺序（用空格分隔）","Alfabe sırası, boşlukla ayrılmış"],"Course font (.ttf .otf .woff)":["Fuente del curso (.ttf .otf .woff)","Kursschrift (.ttf .otf .woff)","Шрифт курсу (.ttf .otf .woff)","Czcionka kursu (.ttf .otf .woff)","Police du cours (.ttf .otf .woff)","Font del corso (.ttf .otf .woff)","课程字体 (.ttf .otf .woff)","Kurs yazı tipi (.ttf .otf .woff)"],"Font":["Fuente","Schriftart","Шрифт","Czcionka","Police","Font","字体","Yazı tipi"],"Not a font file. Use .ttf, .otf, .woff or .woff2":["No es un archivo de fuente. Usa .ttf, .otf, .woff o .woff2","Keine Schriftdatei. Nutze .ttf, .otf, .woff oder .woff2","Це не файл шрифту. Потрібен .ttf, .otf, .woff або .woff2","To nie plik czcionki. Użyj .ttf, .otf, .woff lub .woff2","Ce n’est pas une police. Utilisez .ttf, .otf, .woff ou .woff2","Non è un font. Usa .ttf, .otf, .woff o .woff2","这不是字体文件。请使用 .ttf、.otf、.woff 或 .woff2","Yazı tipi dosyası değil. .ttf, .otf, .woff veya .woff2 kullanın"]};
  var L = function (ru, en) {
    if (appLang === 'ru') return ru;
    var row = TR[en], i = ['es', 'de', 'ua', 'pl', 'fr', 'it', 'zh', 'tr'].indexOf(appLang);
    return (row && row[i]) || en;
  };
  var isT = function () { return role === 'teacher'; };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(label, title, fn) {
    var b = el('button', 'btn btn-outline btn-sm', label); b.type = 'button'; b.title = title; b.setAttribute('aria-label', title);
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function (e) { e.preventDefault(); fn(b); });
    return b;
  }
  function readUrl(file, cb) { var r = new FileReader(); r.onload = function () { cb(r.result); }; r.onerror = function () { alert(L('Не удалось прочитать файл', 'Could not read the file')); }; r.readAsDataURL(file); }
  function pickFile(accept, cb) {
    var i = el('input'); i.type = 'file'; if (accept) i.accept = accept; i.style.display = 'none';
    i.addEventListener('change', function () { if (i.files[0]) cb(i.files[0]); i.remove(); });
    document.body.appendChild(i); i.click();
  }
  function changed(ed) { ed.dispatchEvent(new Event('input', { bubbles: true })); }

  /* ================= выделение ================= */
  var ranges = new WeakMap(), lastField = null;
  document.addEventListener('selectionchange', function () {
    var s = window.getSelection(); if (!s.rangeCount) return;
    var n = s.anchorNode; n = n && (n.nodeType === 1 ? n : n.parentElement);
    var ed = n && n.closest('.rte-editor'); if (ed) ranges.set(ed, s.getRangeAt(0).cloneRange());
  });
  document.addEventListener('focusin', function (e) {
    var t = e.target;
    if (t.isContentEditable || t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && /^(text|search|)$/.test(t.type))) lastField = t;
  });
  function restore(ed) {
    var r = ranges.get(ed); ed.focus({ preventScroll: true });
    var s = window.getSelection();
    if (!r || !ed.contains(r.commonAncestorContainer)) { r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); }
    s.removeAllRanges(); s.addRange(r); return r;
  }
  function cmd(ed, name, val) { restore(ed); document.execCommand('styleWithCSS', false, false); document.execCommand(name, false, val || null); changed(ed); }
  function insertNode(ed, node) {
    var r = restore(ed); r.deleteContents(); r.insertNode(node); r.setStartAfter(node); r.collapse(true);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); ranges.set(ed, r.cloneRange()); changed(ed);
  }

  /* ================= шрифты ================= */
  var SYS = ['Arial', 'Georgia', 'Times New Roman', 'Courier New', 'Verdana'];
  var loaded = {}, deviceFonts = [];
  function register(f) {
    var fam = 'CLF_' + f.id;
    if (!loaded[fam] && window.FontFace) {
      loaded[fam] = true;
      new FontFace(fam, 'url("' + f.dataUrl + '")').load().then(function (x) { document.fonts.add(x); })
        .catch(function () { loaded[fam] = false; alert(L('Браузер не смог открыть шрифт «', 'The browser could not load the font “') + f.name + '»'); });
    }
    return fam;
  }
  function addCourseFont(c, rec) {
    c.fonts = c.fonts || [];
    var f = c.fonts.find(function (x) { return x.dataUrl === rec.dataUrl; });
    if (!f) { f = { id: rec.id, name: rec.name, dataUrl: rec.dataUrl }; c.fonts.push(f); }
    register(f); return f;
  }
  function refreshDeviceFonts() {
    var db = window.ConLearnMediaDB; if (!db) return Promise.resolve();
    return db.getAllFonts().then(function (l) { deviceFonts = l || []; });
  }
  function applyCourseFont() {
    var auth = $('#auth-screen'), c = auth && !auth.classList.contains('hidden') ? null : getActiveCourse();
    var root = document.documentElement, f = null;
    if (c) { (c.fonts || []).forEach(register); f = (c.fonts || []).find(function (x) { return x.id === c.fontMain; }); }
    root.classList.toggle('cl22-cf', !!f);
    var mine = ''; try { mine = localStorage.getItem('conlearn_v21_main_font') || ''; } catch (e) {}
    /* если человек сам выбрал шрифт в настройках — он первый, а шрифт курса дорисовывает свои буквы */
    if (f) root.style.setProperty('--cl-course-font', mine && mine !== 'sans' ? 'var(--cl-font-main), "CLF_' + f.id + '"' : '"CLF_' + f.id + '", var(--cl-font-main)');
  }
  /* учитель выбрал свой шрифт «в системе», а в курсе его нет — вкладываем в курс */
  function adoptDeviceFont() {
    var c = getActiveCourse(); if (!c || !isT() || c.fontMain !== undefined) return;
    var key = ''; try { key = localStorage.getItem('conlearn_v21_main_font') || ''; } catch (e) {}
    if (key.indexOf('custom:') !== 0) return;
    refreshDeviceFonts().then(function () {
      var rec = deviceFonts.find(function (x) { return x.id === key.slice(7); }); if (!rec) return;
      c.fontMain = addCourseFont(c, rec).id; saveAll(); applyCourseFont();
    });
  }
  /* выбор файла: без accept — Android не знает тип .ttf и не даёт выбрать файл; проверяем сами */
  function loadFontFile(file, done) {
    var fail = function () { alert(L('Это не файл шрифта. Нужен .ttf, .otf, .woff или .woff2', 'Not a font file. Use .ttf, .otf, .woff or .woff2')); };
    readUrl(file, function (url) {
      var head = ''; try { head = atob(url.slice(url.indexOf(',') + 1, url.indexOf(',') + 9)).slice(0, 4); } catch (e) {}
      if (['\u0000\u0001\u0000\u0000', 'OTTO', 'true', 'wOFF', 'wOF2'].indexOf(head) < 0) return fail();
      var c = getActiveCourse(); if (!c) return;
      var f = addCourseFont(c, { id: 'f' + Date.now(), name: file.name.replace(/\.\w+$/, ''), dataUrl: url });
      /* первый шрифт курса сразу действует везде: в уроках, словаре и заданиях */
      if (!c.fontMain) c.fontMain = f.id;
      saveAll(); applyCourseFont(); courseFontSettings(); done(f);
    });
  }
  var installed = {};
  function has(name) {
    if (!(name in installed)) {
      var x = document.createElement('canvas').getContext('2d'), t = 'mmmwwwiiilll@#0123Жя';
      installed[name] = ['monospace', 'serif'].some(function (base) {
        x.font = '40px ' + base; var w = x.measureText(t).width;
        x.font = '40px "' + name + '",' + base; return x.measureText(t).width !== w;
      });
    }
    return installed[name];
  }
  function fontList() {
    var c = getActiveCourse(), seen = {}, out = [];
    ((c && c.fonts) || []).forEach(function (f) { seen[f.dataUrl] = 1; out.push({ label: '★ ' + f.name, css: '"' + register(f) + '"' }); });
    deviceFonts.forEach(function (f) { if (!seen[f.dataUrl]) out.push({ label: '★ ' + f.name, css: '"CLF_' + f.id + '"', device: f }); });
    out.push({ label: L('Обычный', 'Default'), css: 'var(--cl-font-sans)' }, { label: L('С засечками', 'Serif'), css: 'var(--cl-font-serif)' }, { label: L('Моноширинный', 'Monospace'), css: 'var(--cl-font-mono)' });
    (window.CL_FONTS || []).forEach(function (f) { out.push({ label: f[1], css: '"CLX_' + f[0] + '"' }); });
    SYS.concat(['Comic Sans MS', 'Doulos SIL', 'Charis SIL']).forEach(function (n) { if (has(n)) out.push({ label: n, css: '"' + n + '"' }); });
    return out;
  }
  function setFont(ed, css) {
    var r = restore(ed), s = window.getSelection();
    if (r.collapsed) {
      /* только курсор: всё, что печатают дальше, идёт выбранным шрифтом; старый текст не трогаем */
      var typing = el('span'), mark = document.createTextNode('\u200B');
      typing.style.fontFamily = css; typing.appendChild(mark); r.insertNode(typing);
      r.setStart(mark, 1); r.collapse(true); s.removeAllRanges(); s.addRange(r); ranges.set(ed, r.cloneRange());
      return;
    }
    document.execCommand('styleWithCSS', false, false); document.execCommand('fontName', false, 'CLPICK');
    ed.querySelectorAll('font[face="CLPICK"], [style*="CLPICK"]').forEach(function (n) {
      var span = el('span'); span.style.fontFamily = css;
      while (n.firstChild) span.appendChild(n.firstChild);
      span.querySelectorAll('[style], font[face]').forEach(function (x) { x.style.fontFamily = ''; x.removeAttribute('face'); });
      n.replaceWith(span);
    });
    changed(ed);
  }
  /* служебный невидимый символ в сохранённый текст не попадает */
  var origSanitize = window.sanitizeRichHtml;
  window.sanitizeRichHtml = function () { return origSanitize.apply(this, arguments).replace(/\u200B/g, ''); };
  function fontPanel(host, ed) {
    refreshDeviceFonts().then(function () {
      host.innerHTML = '';
      fontList().forEach(function (f) {
        var b = btn(f.label, f.label, function () {
          if (f.device) { var c = getActiveCourse(); addCourseFont(c, f.device); saveAll(); }
          setFont(ed, f.css); host.hidden = true;
        });
        b.className += ' cl22-fontitem'; b.style.setProperty('font-family', f.css + ', sans-serif', 'important'); host.appendChild(b);
      });
      var up = el('label', 'btn btn-sm cl22-fontitem', L('＋ Загрузить шрифт…', '＋ Upload font…')), inp = el('input');
      inp.type = 'file'; inp.style.display = 'none';
      inp.addEventListener('change', function () { if (inp.files[0]) loadFontFile(inp.files[0], function (f) { setFont(ed, '"CLF_' + f.id + '"'); host.hidden = true; }); });
      up.appendChild(inp); host.appendChild(up);
    });
  }

  /* ================= картинки ================= */
  function shrink(file, cb) {
    readUrl(file, function (url) {
      if (/gif|svg/.test(file.type)) return cb(url);
      var img = new Image();
      img.onload = function () {
        var k = Math.min(1, 1200 / Math.max(img.width, img.height));
        if (k === 1 && file.size < 250000) return cb(url);
        var cv = el('canvas'); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        cb(/png|webp/.test(file.type) ? cv.toDataURL('image/png') : cv.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { alert(L('Этот формат картинки не поддерживается', 'Unsupported image format')); };
      img.src = url;
    });
  }
  function insertImage(ed, file) {
    shrink(file, function (url) { var i = el('img', 'cl-rt-img'); i.src = url; i.alt = ''; i.style.width = '100%'; insertNode(ed, i); });
  }
  function imageMenu(img, ed) {
    openModal('<h3>🖼️ ' + L('Картинка', 'Image') + '</h3><div id="cl22-m" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"></div>');
    var m = $('#cl22-m');
    [25, 50, 75, 100].forEach(function (w) { m.appendChild(btn(w + '%', w + '%', function () { img.style.width = w + '%'; changed(ed); closeModal(); })); });
    m.appendChild(btn('🗑️', L('Удалить', 'Delete'), function () { img.remove(); changed(ed); closeModal(); }));
    m.appendChild(btn('✕', L('Закрыть', 'Close'), closeModal));
  }
  ['paste', 'drop'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      var ed = e.target.closest && e.target.closest('.rte-editor'); if (!ed) return;
      var dt = e.clipboardData || e.dataTransfer; if (!dt) return;
      var f = Array.prototype.find.call(dt.files || [], function (x) { return /^image\//.test(x.type); });
      if (!f) return;
      e.preventDefault(); e.stopPropagation();
      if (type === 'drop' && document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(e.clientX, e.clientY); if (r) ranges.set(ed, r); }
      insertImage(ed, f);
    }, true);
  });

  /* ================= аудио в словах ================= */
  var playing = null;
  function play(src) {
    if (playing) playing.pause();
    playing = new Audio(src);
    playing.play().catch(function () { alert(L('Не удалось воспроизвести. На iPhone лучше записывать в приложении или загружать .mp3 / .m4a.', 'Playback failed. On iPhone use in-app recording or .mp3 / .m4a.')); });
  }
  function audioModal(get, set) {
    openModal('<h3>🔊 ' + L('Звучание слова', 'Word audio') + '</h3><div id="cl22-m" style="margin-top:10px"></div>');
    var m = $('#cl22-m');
    if (window.ConLearnV19 && window.ConLearnV19.audioBox) m.appendChild(window.ConLearnV19.audioBox(get, set));
    else m.appendChild(btn('📁 mp3 / m4a', 'audio', function () { pickFile('audio/*', function (f) { readUrl(f, function (u) { set(u, f.name); }); }); }));
    m.appendChild(btn(L('Готово', 'Done'), 'ok', closeModal));
  }
  function audioWord(ed) {
    var r = ranges.get(ed);
    if (!r || r.collapsed || !ed.contains(r.commonAncestorContainer)) return alert(L('Сначала выделите слово', 'Select a word first'));
    var range = r.cloneRange(), span = null;
    audioModal(function () { return span ? span.getAttribute('data-audio') || '' : ''; }, function (data) {
      if (!data) { if (span) { span.replaceWith.apply(span, Array.from(span.childNodes)); span = null; changed(ed); } return; }
      if (!span) { span = el('span', 'cl-aw'); span.appendChild(range.extractContents()); range.insertNode(span); }
      span.setAttribute('data-audio', data); changed(ed);
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var ed = t.closest('.rte-editor[contenteditable="true"]');
    var w = t.closest('.cl-aw');
    if (w && !ed) { e.preventDefault(); e.stopPropagation(); return play(w.getAttribute('data-audio')); }
    if (w && ed) {
      return audioModal(function () { return w.getAttribute('data-audio') || ''; }, function (d) {
        if (d) w.setAttribute('data-audio', d); else w.replaceWith.apply(w, Array.from(w.childNodes));
        changed(ed);
      });
    }
    if (ed && t.tagName === 'IMG') imageMenu(t, ed);
  }, true);

  /* ================= тулбар: вкладки, одна строка кнопок ================= */
  function cellAt(ed) {
    var r = ranges.get(ed); if (!r) return null;
    var n = r.startContainer; n = n.nodeType === 1 ? n : n.parentElement;
    var c = n && n.closest('td,th'); return c && ed.contains(c) ? c : null;
  }
  function hidden(old, ed, test) {
    var b = Array.prototype.find.call(old.querySelectorAll('button'), test);
    if (!b) return false;
    restore(ed);
    b.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true })); b.click(); changed(ed); return true;
  }
  function byText(t) { return function (b) { return b.textContent === t; }; }
  function colWidth(ed, d) {
    var c = cellAt(ed); if (!c) return alert(L('Сначала нажмите в ячейку таблицы', 'Tap a table cell first'));
    var w = Math.max(40, c.offsetWidth + d) + 'px', i = c.cellIndex;
    Array.prototype.forEach.call(c.closest('table').rows, function (row) { var x = row.cells[i]; if (x) { x.style.width = w; x.style.minWidth = w; } });
    changed(ed);
  }
  function tableItems(old, ed) {
    function old_(label, t) { return [label, function () { hidden(old, ed, byText(t)); }]; }
    function align(label, side) { return [label, function () { if (!hidden(old, ed, function (b) { return b.dataset.clTbl === side; })) alert(L('Сначала нажмите в ячейку таблицы', 'Tap a table cell first')); }]; }
    return [
      old_(L('Новая таблица', 'New table'), '▦'),
      old_('+ ' + L('Строка', 'Row'), '＋↓'), old_('+ ' + L('Столбец', 'Column'), '＋→'),
      old_('− ' + L('Строка', 'Row'), '－↓'), old_('− ' + L('Столбец', 'Column'), '－→'),
      old_(L('Объединить ячейки', 'Merge cells'), '⊞'), old_(L('Разделить ячейку', 'Split cell'), '⊟'),
      [L('Столбец уже', 'Narrower'), function () { colWidth(ed, -20); }], [L('Столбец шире', 'Wider'), function () { colWidth(ed, 20); }],
      align(L('Таблица слева', 'Table left'), 'left'), align(L('По центру', 'Centre'), 'center'), align(L('Справа', 'Right'), 'right'),
      old_(L('Удалить таблицу', 'Delete table'), '🗑▦')
    ];
  }
  function icon(d) { return '<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" fill="none"><path d="' + d + '"/></svg>'; }
  function buildBar(old, ed) {
    var bar = el('div', 'cl22-bar'), tabs = el('div', 'cl22-tabs'), panes = el('div'); bar.appendChild(tabs); bar.appendChild(panes);
    var all = [];
    function pane(name) {
      var p = el('div', 'cl22-pane'), t = btn(name, name, function () { show(p); });
      t.className = 'cl22-tab'; tabs.appendChild(t); panes.appendChild(p); all.push([t, p]); return p;
    }
    function show(p) { var f = bar.querySelector('.cl22-fonts'); if (f) f.hidden = true; all.forEach(function (x) { x[0].classList.toggle('on', x[1] === p); x[1].hidden = x[1] !== p; }); }
    function add(p, label, title, fn, html) { var b = btn(label, title, fn); if (html) b.innerHTML = html; p.appendChild(b); return b; }

    var text = pane(L('Текст', 'Text'));
    [['bold', '<b>Ж</b>', 'Жирный', 'Bold'], ['italic', '<i>К</i>', 'Курсив', 'Italic'], ['underline', '<u>Ч</u>', 'Подчёркнутый', 'Underline'], ['strikeThrough', '<s>З</s>', 'Зачёркнутый', 'Strikethrough']].forEach(function (a) {
      add(text, '', L(a[2], a[3]), function () { cmd(ed, a[0]); }, appLang === 'ru' || appLang === 'ua' ? a[1] : a[1].replace(/[ЖКЧЗ]/, function (x) { return { 'Ж': 'B', 'К': 'I', 'Ч': 'U', 'З': 'S' }[x]; }));
    });
    add(text, '🎨', L('Цвет текста', 'Text colour'), function () { restore(ed); window.openColorWheelModal ? window.openColorWheelModal() : cmd(ed, 'foreColor', '#e11d48'); });
    var fonts = el('div', 'cl22-fonts'); fonts.hidden = true;
    add(text, 'Aa ' + L('Шрифт', 'Font'), 'font', function () { fonts.hidden = !fonts.hidden; if (!fonts.hidden) fontPanel(fonts, ed); });
    text.appendChild(fonts);
    add(text, '✕ ' + L('Сброс', 'Clear'), L('Сбросить формат', 'Clear formatting'), function () { cmd(ed, 'removeFormat'); });

    var par = pane(L('Абзац', 'Paragraph'));
    [['justifyLeft', 'M3 5h18M3 10h11M3 15h18M3 20h11', 'По левому краю', 'Left'], ['justifyCenter', 'M3 5h18M7 10h10M3 15h18M7 20h10', 'По центру', 'Centre'], ['justifyRight', 'M3 5h18M10 10h11M3 15h18M10 20h11', 'По правому краю', 'Right'], ['justifyFull', 'M3 5h18M3 10h18M3 15h18M3 20h18', 'По ширине', 'Justify']].forEach(function (a) {
      add(par, '', L(a[2], a[3]), function () { cmd(ed, a[0]); }, icon(a[1]));
    });

    var ins = pane(L('Вставить', 'Insert'));
    add(ins, '🖼️ ' + L('Картинка', 'Image'), 'img', function () { pickFile('image/*', function (f) { insertImage(ed, f); }); });
    add(ins, '🔊 ' + L('Звук слова', 'Word audio'), 'audio', function () { audioWord(ed); });
    add(ins, L('МФА', 'IPA'), 'IPA', function () { var b = $('.cl-v19-ipa-btn', old); restore(ed); if (b) b.click(); });

    var tbl = pane(L('Таблица', 'Table'));
    var G = '#58cc02', R = '#ef4444', B = '#1cb0f6';
    var grid = function (x, y, w, h, c, r) {
      var d = 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z', k;
      for (k = 1; k < c; k++) d += 'M' + (x + w * k / c) + ' ' + y + 'v' + h;
      for (k = 1; k < r; k++) d += 'M' + x + ' ' + (y + h * k / r) + 'h' + w;
      return '<path d="' + d + '"/>';
    };
    var mark = function (d, color) { return '<path d="' + d + '" stroke="' + color + '" stroke-width="2.6"/>'; };
    var icons = [
      grid(3, 4, 18, 16, 3, 3),
      grid(3, 3, 18, 9, 3, 2) + mark('M12 15v7M8.5 18.5h7', G),
      grid(3, 3, 9, 18, 2, 3) + mark('M18.500 8.500v7M15 12h7', G),
      grid(3, 3, 18, 9, 3, 2) + mark('M8 18h8', R),
      grid(3, 3, 9, 18, 2, 3) + mark('M15 12h7', R),
      grid(2, 5, 20, 14, 1, 1) + mark('M5 12h5M8 9l3 3-3 3M19 12h-5M16 9l-3 3 3 3', B),
      grid(2, 5, 20, 14, 2, 1) + mark('M9 12H4M6 9l-3 3 3 3M15 12h5M18 9l3 3-3 3', B),
      mark('M2 12h7M6 8l4 4-4 4M22 12h-7M18 8l-4 4 4 4', B),
      mark('M10 12H3M6 8l-4 4 4 4M14 12h7M18 8l4 4-4 4', B),
      mark('M3 2v20', B) + grid(6, 6, 11, 12, 2, 2),
      mark('M12 2v3M12 19v3', B) + grid(5, 7, 14, 10, 2, 2),
      mark('M21 2v20', B) + grid(7, 6, 11, 12, 2, 2),
      mark('M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7', R)
    ];
    tableItems(old, ed).forEach(function (x, n) {
      var b = add(tbl, '', x[0], x[1], '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + icons[n] + '</svg><span>' + x[0] + '</span>');
      b.className += ' cl22-tb';
    });
    tbl.classList.add('cl22-grid');
    show(text);
    return bar;
  }
  function decorateBars() {
    document.querySelectorAll('input[onchange^="handleCustomFontUpload"]').forEach(function (i) { i.removeAttribute('accept'); });
    document.querySelectorAll('.rte-toolbar').forEach(function (old) {
      if (old.dataset.cl22) return;
      var ed = old.nextElementSibling; if (!ed || !ed.classList.contains('rte-editor')) return;
      old.dataset.cl22 = '1';
      old.parentNode.insertBefore(buildBar(old, ed), old);
    });
    var h = $('#main-hotbar');
    if (h && /sticky|fixed/.test(getComputedStyle(h).position)) document.documentElement.style.setProperty('--cl22-top', h.offsetHeight + 'px');
  }

  /* МФА: пока открыта панель символов, системная клавиатура не выезжает */
  var muted = new Set();
  function ipaOpen() { var s = $('#cl-v19-ipa'); return !!s && s.classList.contains('open'); }
  function mute(t) {
    if (!t || !t.matches || !t.matches('textarea,input[type="text"],input[type="search"],input:not([type]),[contenteditable="true"]')) return;
    if (!muted.has(t)) { muted.add(t); t.setAttribute('inputmode', 'none'); }
  }
  var wasOpen = false;
  function syncKeyboard() {
    var open = ipaOpen(); if (open === wasOpen) return; wasOpen = open;
    if (open) { var a = document.activeElement; mute(a); mute(lastField); if (a && a.blur) a.blur(); }
    else { muted.forEach(function (t) { t.removeAttribute('inputmode'); }); muted.clear(); }
  }
  document.addEventListener('pointerdown', function (e) { if (ipaOpen()) mute(e.target.closest && e.target.closest('textarea,input,[contenteditable="true"]')); }, true);
  new MutationObserver(syncKeyboard).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });

  /* ================= спецсимволы в редакторе урока ================= */
  var upper = false;
  function insertText(ch) {
    var t = lastField; if (!t || !t.isConnected) return alert(L('Нажмите в поле, куда вставить букву', 'Tap a text field first'));
    if (t.isContentEditable) { var n = document.createTextNode(ch); insertNode(t, n); return; }
    var a = t.selectionStart, b = t.selectionEnd; t.setRangeText(ch, a, b, 'end'); t.focus(); changed(t);
  }
  function editorChars() {
    var card = $('#tab-editor .card'); if (!card) return;
    var bar = $('#cl22-chars'); if (!bar) { bar = el('div', 'special-chars-bar'); bar.id = 'cl22-chars'; var head = card.querySelector(':scope > div'); card.insertBefore(bar, head ? head.nextSibling : null); }
    bar.innerHTML = '';
    var c = getActiveCourse(), chars = String((c && c.specialChars) || '').split(/[\s,]+/).filter(Boolean);
    if (!chars.length) { bar.appendChild(el('small', null, L('Спецсимволы задаются в настройках курса', 'Set special characters in course settings'))); return; }
    bar.appendChild(btn(upper ? 'aa' : 'AA', 'Shift', function () { upper = !upper; editorChars(); }));
    chars.forEach(function (ch) { var v = upper ? ch.toUpperCase() : ch.toLowerCase(); var b = btn(v, v, function () { insertText(v); }); b.className = 'char-key'; bar.appendChild(b); });
  }

  /* ================= словарь: алфавит ================= */
  function parseAlphabet(text) {
    var l = String(text || '').normalize('NFC').toLowerCase().split(/[\s,;.]+/).filter(Boolean);
    if (l.length === 1) l = Array.from(l[0]);
    return l.filter(function (x, i) { return l.indexOf(x) === i; });
  }
  function alphabetModal() {
    var c = getActiveCourse(); if (!c) return;
    openModal('<h3>🔤 ' + L('Алфавит языка', 'Language alphabet') + '</h3><p style="font-size:13px;color:var(--muted)">' +
      L('Впишите буквы по порядку через пробел. Словарь отсортируется в этой последовательности.', 'Type the letters in order, separated by spaces. The dictionary will be sorted this way.') +
      '</p><textarea id="cl22-abc" rows="4" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="а б в г д …"></textarea><div id="cl22-m" style="display:flex;gap:8px;margin-top:10px"></div>');
    var t = $('#cl22-abc'); t.value = c.alphabet || '';
    var m = $('#cl22-m'), ok = btn(L('Сохранить', 'Save'), 'save', function () {
      c.alphabet = parseAlphabet(t.value).join(' ');
      var f = $('#cl22-alphabet'); if (f) f.value = c.alphabet;
      try { localStorage.setItem('cl22_sort', 'conlang'); } catch (e) {}
      saveAll(); closeModal(); renderGlossary();
    });
    ok.className = 'btn btn-sm'; m.appendChild(ok); m.appendChild(btn(L('Отмена', 'Cancel'), 'cancel', closeModal));
  }
  function alphaCompare(alphabet) {
    var letters = parseAlphabet(alphabet);
    var base = new Intl.Collator(undefined, { sensitivity: 'variant' });
    if (!letters.length) return base.compare;
    var rank = new Map(letters.map(function (l, i) { return [l, i]; }));
    var longest = letters.slice().sort(function (a, b) { return b.length - a.length; });
    function key(w) {
      w = String(w || '').normalize('NFC').toLowerCase(); var out = [], i = 0;
      /* латинские двойники кириллицы (i/і, o/о…) считаем той буквой, что есть в алфавите */
      w = w.replace(/[aeopcxyi]/g, function (ch) { var cyr = 'аеорсхуі'['aeopcxyi'.indexOf(ch)]; return !rank.has(ch) && rank.has(cyr) ? cyr : ch; });
      while (i < w.length) {
        var m = longest.find(function (l) { return w.startsWith(l, i); });
        if (m) { out.push(rank.get(m)); i += m.length; }
        else { var ch = String.fromCodePoint(w.codePointAt(i)); if (!/[\s\-'’]/.test(ch)) out.push(10000 + ch.codePointAt(0)); i += ch.length; }
      }
      return out;
    }
    return function (a, b) {
      var x = key(a), y = key(b);
      for (var i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i];
      return x.length - y.length;
    };
  }
  function sortMode() { try { return localStorage.getItem('cl22_sort') || 'conlang'; } catch (e) { return 'conlang'; } }
  var holdSort = false, origGlossary = window.renderGlossary;
  /* старый обработчик считает новое слово последним в списке — сортируем после него */
  var origAddWord = window.addGlossaryEntry;
  window.addGlossaryEntry = function () {
    holdSort = true;
    try { origAddWord.apply(this, arguments); } finally { holdSort = false; }
    renderGlossary();
  };
  window.renderGlossary = function () {
    var c = getActiveCourse(), mode = sortMode();
    if (c && c.glossary && !holdSort) {
      if (mode === 'ui') { var col = new Intl.Collator(appLang === 'ua' ? 'uk' : appLang); c.glossary.sort(function (a, b) { return col.compare(a.translation || '', b.translation || ''); }); }
      else { var cmp = alphaCompare(c.alphabet); c.glossary.sort(function (a, b) { return cmp(a.word, b.word); }); }
    }
    origGlossary.apply(this, arguments);
    var wrap = $('#glossary-table-wrap'), bar = $('#cl22-sort');
    if (!bar) { bar = el('div', 'cl22-group'); bar.id = 'cl22-sort'; wrap.parentNode.insertBefore(bar, wrap); }
    bar.innerHTML = '';
    [['conlang', L('А→Я: язык курса', 'A→Z: course language')], ['ui', L('А→Я: перевод', 'A→Z: translation')]].forEach(function (m) {
      var b = btn(m[1], m[1], function () { try { localStorage.setItem('cl22_sort', m[0]); } catch (e) {} renderGlossary(); });
      if (mode === m[0]) b.className = 'btn btn-secondary btn-sm'; bar.appendChild(b);
    });
    if (isT()) bar.appendChild(btn('🔤 ' + (c.alphabet ? L('Изменить алфавит', 'Edit alphabet') : L('Добавить алфавит', 'Add alphabet')), 'alphabet', alphabetModal));
  };

  /* ================= грамматика: материалы разделов и уроков ================= */
  var timers = {};
  function later(key, fn) { clearTimeout(timers[key] && timers[key].t); timers[key] = { fn: fn, t: setTimeout(flush1, 700, key) }; }
  function flush1(key) { var x = timers[key]; if (!x) return; clearTimeout(x.t); delete timers[key]; x.fn(); }
  function flushAll() { Object.keys(timers).forEach(flush1); }
  function legacyImgs(sec) { return (sec.grammarImages || []).map(function (s) { return '<img class="cl-rt-img" style="width:100%" src="' + escapeHtml(s) + '">'; }).join(''); }
  var page = null; /* открытая страница материала: {course, s, l} (l = -1 — материал раздела) */
  function go(p) { flushAll(); page = p; renderGrammar(); window.scrollTo(0, 0); }
  function row(list, label, has, p) {
    var b = btn('', label, function () { go(p); }); b.className = 'cl22-row';
    b.appendChild(el('span', null, label)); b.appendChild(el('span', 'cl22-mark', has ? '›' : '＋')); list.appendChild(b);
  }
  function renderList(c, list) {
    c.sections.forEach(function (sec, sIdx) {
      var color = sec.color || '#58cc02', box = el('div', 'cl22-sec'); box.style.borderColor = color;
      var head = el('div', 'cl22-head'), h = el('h3', null, formatSectionTitle(sec, sIdx)); h.style.color = color; head.appendChild(h);
      if (isT()) { var ci = el('input'); ci.type = 'color'; ci.value = color; ci.onchange = function () { updateSectionColor(sIdx, ci.value); renderGrammar(); }; head.appendChild(ci); }
      box.appendChild(head);
      var has = !!(sec.grammarHtml || (sec.grammarImages || []).length || sec.grammarAudio);
      if (isT() || has) row(box, '📘 ' + L('Материал раздела', 'Section material'), has, { course: c.id, s: sIdx, l: -1 });
      sec.lessons.forEach(function (les, lIdx) {
        if (isT() || les.grammarHtml) row(box, '📖 ' + formatLessonTitle(les, lIdx + 1), !!les.grammarHtml, { course: c.id, s: sIdx, l: lIdx });
      });
      list.appendChild(box);
    });
  }
  function renderPage(c, list, sec, obj) {
    var sIdx = page.s, lIdx = page.l, isSection = lIdx < 0, key = c.id + '-s' + sIdx + (isSection ? '' : 'l' + lIdx);
    var top = el('div', 'cl22-head'); top.appendChild(btn('← ' + L('Назад', 'Back'), 'back', function () { go(null); }));
    top.appendChild(el('h3', null, isSection ? formatSectionTitle(sec, sIdx) : formatLessonTitle(obj, lIdx + 1)));
    var state = el('small', 'cl22-saved'); top.appendChild(state); list.appendChild(top);
    var html = (obj.grammarHtml || '') + (isSection ? legacyImgs(obj) : '');
    if (isT()) {
      var tb = el('div', 'rte-toolbar'), ed = el('div', 'rte-editor cl22-page');
      ed.id = 'gram-editor-' + key; ed.contentEditable = 'true'; ed.innerHTML = sanitizeRichHtml(html);
      var chars = buildSpecialCharsHtml(ed.id);
      if (chars) { var cb = el('div', 'special-chars-bar'); cb.innerHTML = chars; list.appendChild(cb); }
      list.appendChild(tb); list.appendChild(ed);
      ed.addEventListener('input', function () {
        state.textContent = '…';
        later(key, function () { obj.grammarHtml = sanitizeRichHtml(ed.innerHTML); if (isSection) obj.grammarImages = []; saveAll(); state.textContent = '✓'; });
      });
    } else {
      var view = el('div', 'theory-box cl22-page'); view.innerHTML = html ? sanitizeRichHtml(html) : '—'; list.appendChild(view);
    }
    if (isSection) {
      if (obj.grammarAudio) { var a = el('audio'); a.controls = true; a.src = obj.grammarAudio; a.style.maxWidth = '100%'; list.appendChild(a); }
      if (isT()) {
        var acts = el('div', 'cl22-acts'), up = el('label', 'btn btn-outline btn-sm', '🔊 ' + L('Аудио к разделу', 'Section audio')), inp = el('input');
        inp.type = 'file'; inp.accept = 'audio/*'; inp.style.display = 'none'; inp.onchange = function (e) { handleGrammarAudio(e, sIdx); }; up.appendChild(inp); acts.appendChild(up);
        if (obj.grammarAudio) acts.appendChild(btn('🗑️ ' + L('Удалить аудио', 'Remove audio'), 'audio', function () { window.removeGrammarAudio(sIdx); }));
        acts.appendChild(btn('🗑️ ' + L('Очистить материал', 'Clear material'), 'clear', function () { window.clearSectionGrammar(sIdx); }));
        list.appendChild(acts);
      }
    } else if (!isT()) {
      var start = btn('▶ ' + L('Пройти урок', 'Take the lesson'), 'go', function () { openPlayer(sIdx, lIdx, false); }); start.className = 'btn btn-sm'; list.appendChild(start);
    }
    decorateBars();
  }
  window.renderGrammar = function () {
    var c = getActiveCourse(), list = $('#grammar-list'); if (!c || !list) return;
    flushAll(); list.innerHTML = '';
    var sec = page && page.course === c.id && c.sections[page.s], obj = sec && (page.l < 0 ? sec : sec.lessons[page.l]);
    $('#tab-grammar').classList.toggle('cl22-open', !!obj);
    if (obj) renderPage(c, list, sec, obj); else { page = null; renderList(c, list); }
  };

  /* ================= автосохранение редактора урока ================= */
  var edRef = null;
  function currentLesson() {
    var c = getActiveCourse(), s = c && c.sections[editorState.secIdx];
    return s && s.lessons[editorState.lesIdx];
  }
  function saveEditor() {
    var les = currentLesson(); if (!les || les !== edRef || !isT()) return;
    les.title = $('#editor-lesson-title').value.trim() || les.title;
    les.color = $('#editor-lesson-color').value || les.color;
    les.theory = sanitizeRichHtml($('#editor-lesson-theory').innerHTML);
    les.tasks = JSON.parse(JSON.stringify(editorState.tasks));
    saveAll();
  }
  function editorDirty() { if (edRef) later('editor', saveEditor); }
  var tab = 'map', resume = null;
  var origShow = window.showTab;
  window.showTab = function (name) {
    var prev = tab;
    flushAll();
    if (prev === 'settings' && name !== 'settings') saveSettingsSilently();
    origShow.apply(this, arguments);
    tab = name; applyCourseFont();
    if (name === 'editor') { edRef = currentLesson(); editorChars(); decorateBars(); }
    if (name === 'editor' || name === 'player') resume = null;
    else if (prev === 'editor' || prev === 'player') resume = { tab: prev, course: activeCourseId };
    drawResume();
  };
  function drawResume() {
    var b = $('#cl22-resume');
    var on = resume && resume.course === activeCourseId;
    if (!on) { if (b) b.remove(); return; }
    if (!b) { b = btn('', 'resume', function () { if (resume) showTab(resume.tab); }); b.id = 'cl22-resume'; b.className = 'btn btn-secondary btn-sm'; document.body.appendChild(b); }
    b.textContent = '↩ ' + L('Вернуться к уроку', 'Back to the lesson');
  }
  function saveSettingsSilently() {
    var c = getActiveCourse(); if (!c || !isT()) return;
    var v = function (id) { var n = document.getElementById(id); return n ? n.value.trim() : null; };
    if (v('course-name-input')) c.name = v('course-name-input');
    [['courseLanguage', 'course-lang-name-input'], ['author', 'course-author-input'], ['specialChars', 'course-special-chars-input'], ['alphabet', 'cl22-alphabet']].forEach(function (p) { var x = v(p[1]); if (x !== null) c[p[0]] = x; });
    saveAll();
  }

  /* ================= настройки: алфавит и шрифт курса ================= */
  function courseFontSettings() {
    var c = getActiveCourse(), sel = $('#cl22-course-font'); if (!c || !sel) return;
    refreshDeviceFonts().then(function () {
      sel.innerHTML = '';
      function opt(v, t) { var o = el('option', null, t); o.value = v; sel.appendChild(o); }
      opt('', L('Обычный', 'Default'));
      (c.fonts || []).forEach(function (f) { opt(f.id, f.name); });
      deviceFonts.forEach(function (f) { if (!(c.fonts || []).some(function (x) { return x.dataUrl === f.dataUrl; })) opt(f.id, f.name); });
      sel.value = c.fontMain || '';
    });
  }
  var origSettings = window.renderSettings;
  window.renderSettings = function () {
    origSettings.apply(this, arguments);
    var c = getActiveCourse(), a = $('#cl22-alphabet'); if (c && a) a.value = c.alphabet || '';
    courseFontSettings();
  };
  var origSaveSettings = window.saveCourseSettings;
  window.saveCourseSettings = function () {
    var c = getActiveCourse(), a = $('#cl22-alphabet'); if (c && a) c.alphabet = a.value.trim();
    return origSaveSettings.apply(this, arguments);
  };

  /* ================= запуск ================= */
  function relabel() {
    var a = document.getElementById('cl22-l-abc'), f = document.getElementById('cl22-l-font');
    if (a) a.textContent = L('Алфавит языка по порядку, через пробел', 'Alphabet order, separated by spaces');
    if (f) f.textContent = L('Шрифт курса (.ttf .otf .woff)', 'Course font (.ttf .otf .woff)');
  }
  var shownLang = null;
  var origTranslate = window.applyTranslations;
  window.applyTranslations = function () {
    origTranslate.apply(this, arguments);
    relabel();
    if (shownLang === null || shownLang === appLang) { shownLang = appLang; return; }
    shownLang = appLang;
    document.querySelectorAll('.cl22-bar').forEach(function (b) { b.remove(); });
    document.querySelectorAll('.rte-toolbar[data-cl22]').forEach(function (t) { delete t.dataset.cl22; });
    if (!getActiveCourse()) return;
    if (tab === 'grammar') renderGrammar(); else if (tab === 'glossary') renderGlossary(); else if (tab === 'editor') editorChars();
    decorateBars(); drawResume(); courseFontSettings();
  };

  /* встроенные шрифты доступны всегда, их не нужно класть в курс */
  var style = el('style');
  style.textContent = (window.CL_FONTS || []).map(function (f) { return '@font-face{font-family:"CLX_' + f[0] + '";src:url("' + f[3] + '") format("woff2");font-display:swap}'; }).join('');
  document.head.appendChild(style);

  function init() {
    relabel(); shownLang = appLang;
    var box = $('#glossary-editor-box');
    var toggle = btn('', 'add word', function () { box.classList.toggle('cl22-closed'); label(); });
    function label() { toggle.textContent = box.classList.contains('cl22-closed') ? '＋ ' + L('Добавить слово', 'Add word') : '▲ ' + L('Свернуть форму', 'Hide form'); }
    toggle.id = 'cl22-add-toggle'; toggle.className = 'btn btn-sm'; box.classList.add('cl22-closed'); box.parentNode.insertBefore(toggle, box);
    var prevGlossary = window.renderGlossary;
    window.renderGlossary = function () { prevGlossary.apply(this, arguments); toggle.hidden = !isT(); label(); };
    var s = $('#cl22-course-font');
    if (s) s.addEventListener('change', function () {
      var c = getActiveCourse(), rec = deviceFonts.find(function (f) { return f.id === s.value; });
      c.fontMain = rec ? addCourseFont(c, rec).id : s.value; saveAll(); applyCourseFont();
    });
    var u = $('#cl22-font-upload');
    if (u) u.addEventListener('click', function () { pickFile('', function (file) { loadFontFile(file, function (f) { getActiveCourse().fontMain = f.id; saveAll(); applyCourseFont(); courseFontSettings(); }); }); });
    var tabEd = $('#tab-editor');
    tabEd.addEventListener('input', editorDirty); tabEd.addEventListener('change', editorDirty);
    tabEd.addEventListener('click', function (e) { if (e.target.closest('button') && !e.target.closest('[onclick^="showTab"]')) editorDirty(); });
    new MutationObserver(editorDirty).observe($('#editor-tasks-list'), { childList: true, subtree: true });
    var origOpen = window.openLessonFromMap;
    window.openLessonFromMap = function () { flushAll(); edRef = null; return origOpen.apply(this, arguments); };
    var origEnter = window.enterCourseWorkspace;
    window.enterCourseWorkspace = function () { flushAll(); resume = null; edRef = null; var r = origEnter.apply(this, arguments); drawResume(); applyCourseFont(); adoptDeviceFont(); return r; };
    var origAuth = window.renderAuthScreen;
    window.renderAuthScreen = function () { flushAll(); resume = null; drawResume(); var r = origAuth.apply(this, arguments); applyCourseFont(); return r; };
    var origLogout = window.logout;
    window.logout = function () { flushAll(); resume = null; var r = origLogout.apply(this, arguments); drawResume(); applyCourseFont(); return r; };
    var origMain = window.applyMainFont;
    window.applyMainFont = function () { var r = origMain.apply(this, arguments); applyCourseFont(); return r; };
    var q = false;
    new MutationObserver(function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; decorateBars(); }); }).observe(document.body, { childList: true, subtree: true });
   
    decorateBars();
    if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  window.addEventListener('pagehide', flushAll);
  /* картинки и аудио в тетради могут не поместиться в память браузера — не молчим об этом */
  document.addEventListener('input', function (e) {
    var ed = e.target; if (!ed || ed.id !== 'notebook-rich-editor') return;
    try { localStorage.setItem(notebookStorageKey() + '_html', sanitizeRichHtml(ed.innerHTML)); }
    catch (x) { alert(L('Тетрадь переполнена, изменения не сохранены: удалите часть картинок или аудио.', 'Notebook is full, changes are not saved: remove some images or audio.')); }
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushAll(); });

  var css = el('style');
  css.textContent = [
    '.rte-toolbar,#cl-v19-ed-ipa{display:none!important}',
    '.cl22-bar{position:sticky;top:var(--cl22-top,0px);z-index:30;background:var(--surface);padding:4px 0;margin-bottom:4px;border-bottom:1px solid var(--border)}',
    '.cl22-tabs{display:flex;gap:2px;margin-bottom:4px}.cl22-tab{flex:1;border:0;background:none;color:var(--muted);font:inherit;font-weight:800;font-size:13px;padding:7px 2px;border-bottom:3px solid transparent}.cl22-tab.on{color:var(--text);border-bottom-color:var(--secondary)}',
    '.cl22-pane{display:flex;flex-wrap:wrap;gap:5px;padding-bottom:4px;align-items:center}.cl22-pane[hidden]{display:none}',
    '.cl22-pane .btn{flex:0 0 auto;width:auto;min-width:42px;height:38px;margin:0;padding:0 9px;font-size:13px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}',
    '.cl22-pane.cl22-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr))}.cl22-pane.cl22-grid[hidden]{display:none}',
    '.cl22-pane .btn.cl22-tb{flex-direction:column;gap:1px;height:auto;min-height:44px;padding:3px 1px;font-size:9.5px;line-height:1.1;white-space:normal;text-transform:none;min-width:0}',
    '.cl22-fonts{order:1;flex:1 0 100%;display:grid;grid-template-columns:1fr 1fr;gap:5px;max-height:40vh;overflow-y:auto}.cl22-fonts[hidden]{display:none}',
    '.cl22-pane .btn.cl22-fontitem{min-width:0;overflow:hidden;text-transform:none;font-size:15px}',
    '.cl22-font{flex:0 0 150px;width:150px!important;height:40px;margin:0!important;padding:0 6px!important}',
    '.cl22-sec{border-left:5px solid;border-radius:6px;padding-left:8px;margin:14px 0}',
    '.cl22-row{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:48px;padding:8px 12px;margin-top:6px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text);font:inherit;font-weight:700;text-align:left;cursor:pointer}',
    '.cl22-mark{color:var(--muted);font-size:20px}',
    '#tab-grammar.cl22-open .card>:not(#grammar-list){display:none}',
    '#grammar-list .cl22-page{min-height:55vh;width:100%;max-width:none;margin:0;box-sizing:border-box}',
    '.cl22-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}',
    '#glossary-editor-box.cl22-closed{display:none}#cl22-add-toggle{width:100%;margin-top:8px}#cl22-add-toggle[hidden]{display:none}',
    '@media (max-width:600px){',
    '.container{padding-left:4px;padding-right:4px}',
    '#tab-grammar .card,#tab-glossary .card,#tab-notebook .card,#tab-editor .card{padding:8px 6px;border-width:0;border-radius:8px;box-shadow:none}',
    '.glossary-table{font-size:13px}',
    '.glossary-table th,.glossary-table td{padding:6px 4px!important;overflow-wrap:anywhere;white-space:normal!important}',
    '.glossary-table td:has(>.cl-v19-play),.glossary-table td.cl-v19-snd{width:1%;padding:4px 2px!important}',
    '.glossary-table td:has(button[onclick^="editGlossary"]){width:1%;text-align:center}',
    '.glossary-table td button[onclick*="Glossary"]{display:block;margin:2px auto;padding:4px 6px;min-width:0}',
    '}',
    '.rte-editor img,.theory-box img,#player-theory img,.cl-rt-img{max-width:100%;height:auto;border-radius:8px;vertical-align:middle}',
    '.cl-aw{cursor:pointer;border-bottom:2px dotted var(--secondary)}.cl-aw::after{content:"🔊";font-size:.65em;vertical-align:super}',
    '.cl22-head{display:flex;align-items:center;gap:8px;margin-bottom:6px}.cl22-head h3{margin:0;flex:1;min-width:0;font-size:15.5px}',
    '.cl22-saved{color:var(--muted)}#cl22-sort{margin:8px 0}',
    '#cl22-chars{position:sticky;top:0;z-index:20;background:var(--surface);padding:6px 0}',
    '#cl22-resume{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:900}',
    'html.cl22-cf :is(.rte-editor,.theory-box,#player-theory,input[type="text"],textarea,.task-card,.task-card button,.glossary-table td,.char-key,.section-block,.section-block h3,h2){font-family:var(--cl-course-font)}',

    /* iPhone: без авто-зума при фокусе и без задержки двойного тапа */
    '@supports (-webkit-touch-callout:none){input,textarea,select{font-size:16px!important}button,label.btn,summary{touch-action:manipulation}}'
  ].join('\n');
  document.head.appendChild(css);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ---------- дополнительные темы и снег (только в зимней теме) ---------- */
(function () {
  'use strict';
  var LANGS = ['ru', 'en', 'es', 'de', 'ua', 'pl', 'fr', 'it', 'zh', 'tr'];
  var THEMES = [
    ['winter', '❄️', ['Зимняя', 'Winter', 'Invierno', 'Winter', 'Зимова', 'Zimowy', 'Hiver', 'Inverno', '冬季', 'Kış'],
      ['#0d1b2e', '#16294a', '#eef6ff', '#9db6d6', '#2c4a75', '#5ab8f0', '#2f86bd', '#8fa8ff', '#5f76c9', 'dark']],
    ['ocean', '🌊', ['Океан', 'Ocean', 'Océano', 'Ozean', 'Океан', 'Ocean', 'Océan', 'Oceano', '海洋', 'Okyanus'],
      ['#e6f4f8', '#ffffff', '#103542', '#5d7f8b', '#bcdde6', '#0e9aa7', '#0a6f78', '#2b78c2', '#1f598f', 'light']],
    ['sakura', '🌸', ['Сакура', 'Sakura', 'Sakura', 'Sakura', 'Сакура', 'Sakura', 'Sakura', 'Sakura', '樱花', 'Sakura'],
      ['#fdeef3', '#fffafc', '#4a2635', '#96677a', '#f3c9d8', '#e0618c', '#b3446a', '#8e6bb8', '#6b4f8e', 'light']],
    ['lavender', '💜', ['Лавандовая', 'Lavender', 'Lavanda', 'Lavendel', 'Лавандова', 'Lawendowy', 'Lavande', 'Lavanda', '薰衣草', 'Lavanta'],
      ['#f1eefb', '#fcfbff', '#2e2650', '#736b96', '#d8d1f0', '#7c5cd6', '#5a3fab', '#3f87c9', '#2d6598', 'light']],
    ['sunset', '🌇', ['Закат', 'Sunset', 'Atardecer', 'Sonnenuntergang', 'Захід сонця', 'Zachód słońca', 'Coucher de soleil', 'Tramonto', '日落', 'Gün batımı'],
      ['#2a1622', '#3d2030', '#ffeee2', '#d3a596', '#663448', '#ff8a4c', '#c85f27', '#e0569b', '#a93a72', 'dark']],
    ['midnight', '🌌', ['Полночь (чёрная)', 'Midnight (black)', 'Medianoche (negro)', 'Mitternacht (Schwarz)', 'Північ (чорна)', 'Północ (czarny)', 'Minuit (noir)', 'Mezzanotte (nero)', '午夜（纯黑）', 'Gece yarısı (siyah)'],
      ['#000000', '#0e0e12', '#ededf2', '#8e8e9c', '#27272f', '#58cc02', '#357d00', '#38bdf8', '#0284c7', 'dark']]
  ];

  var css = THEMES.map(function (t) {
    var c = t[3], dark = c[9] === 'dark';
    return '[data-theme="' + t[0] + '"]{color-scheme:' + c[9] + ';--bg:' + c[0] + ';--surface:' + c[1] + ';--card-bg:' + c[1] +
      ';--text:' + c[2] + ';--muted:' + c[3] + ';--border:' + c[4] +
      ';--primary:' + c[5] + ';--primary-depth:' + c[6] + ';--primary-hover:' + c[5] +
      ';--secondary:' + c[7] + ';--secondary-depth:' + c[8] + ';--secondary-hover:' + c[7] +
      ';--danger:#e5484d;--danger-depth:#b4282d;--danger-hover:#ef5b60' +
      (dark ? ';--ok-bg:#14452f;--ok-border:#2fbf71;--ok-text:#c4f5da;--err-bg:#5a1f26;--err-border:#f87171;--err-text:#fecaca'
            : ';--ok-bg:#dcf5e3;--ok-border:#38a860;--ok-text:#1d5c34;--err-bg:#fbe0e2;--err-border:#d9454f;--err-text:#8a1f27') +
      ';--match-sel-bg:' + c[4] + ';--match-conn-bg:' + (dark ? '#14452f' : '#dcf5e3') +
      ';--shadow:0 5px 0 rgba(0,0,0,' + (dark ? '.3' : '.06') + '),0 10px 22px rgba(0,0,0,' + (dark ? '.3' : '.07') + ')}';
  }).join('\n') + '\n#cl-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  window.clExtraThemes = function () {
    var i = LANGS.indexOf(typeof appLang === 'string' ? appLang : 'ru');
    return THEMES.map(function (t) { return [t[0], t[1] + ' ' + t[2][i < 0 ? 1 : i]]; });
  };

  var canvas = null, raf = 0, flakes = [], last = 0;
  function size() {
    if (!canvas) return;
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    var n = Math.min(140, Math.round(canvas.width * canvas.height / 7000));
    flakes = [];
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 1 + Math.random() * 2.4, p: Math.random() * 6.28 });
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    var g = canvas.getContext('2d');
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.fillStyle = 'rgba(255,255,255,.8)';
    g.beginPath();
    flakes.forEach(function (f) {
      f.y += (18 + f.r * 16) * dt; f.p += dt; f.x += Math.sin(f.p) * 12 * dt;
      if (f.y > canvas.height + 4) { f.y = -4; f.x = Math.random() * canvas.width; }
      g.moveTo(f.x + f.r, f.y); g.arc(f.x, f.y, f.r, 0, 6.2832);
    });
    g.fill();
  }
  function sync() {
    var on = document.documentElement.getAttribute('data-theme') === 'winter';
    if (on && !canvas) {
      canvas = document.createElement('canvas'); canvas.id = 'cl-snow'; canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas); size(); last = performance.now(); raf = requestAnimationFrame(frame);
    } else if (!on && canvas) {
      cancelAnimationFrame(raf); canvas.remove(); canvas = null; flakes = [];
    }
  }
  window.addEventListener('resize', size);
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  sync();
})();
