/* القرآن صدقة جارية — Quran Sadaqa | Nuoma OS sovereign web build
   Full mushaf (114 surahs / 6236 ayat, Uthmani), verse-by-verse Husary audio
   from everyayah.com, tasbih counter, khatma resume, separated reflections. */
(function () {
  'use strict';

  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('qsadaqa.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('qsadaqa.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var $ = function (id) { return document.getElementById(id); };
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function arNum(n) { return String(n).split('').map(function (d) { return /[0-9]/.test(d) ? AR_DIGITS[+d] : d; }).join(''); }

  var RECITERS = [
    { id: 'Husary_64kbps', name: 'الحصري' },
    { id: 'Minshawy_Murattal_128kbps', name: 'المنشاوي' },
    { id: 'Abdul_Basit_Murattal_64kbps', name: 'عبد الباسط' }
  ];

  var QURAN = null, LIB = null;
  var cur = { s: 0, a: 0 };      // surah index (0-based), ayah index (0-based)
  var playing = false, reciterIdx = 0;
  var player = $('player');

  /* ---------- load data ---------- */
  Promise.all([
    fetch('quran.json').then(function (r) { return r.json(); }),
    fetch('library.json').then(function (r) { return r.json(); })
  ]).then(function (res) {
    QURAN = res[0]; LIB = res[1];
    reciterIdx = LS.get('reciter', 0);
    var last = LS.get('last', { s: 0, a: 0 });
    cur.s = Math.min(Math.max(0, last.s | 0), QURAN.surahs.length - 1);
    cur.a = 0;
    boot();
  }).catch(function (e) {
    $('loader').innerHTML = '<div style="padding:24px;text-align:center;line-height:1.8">تعذّر تحميل المصحف.<br><small style="color:#9aa">' + (e && e.message || e) + '</small></div>';
  });

  function boot() {
    buildSurahList();
    buildTasbih();
    buildReflections();
    renderSurah(cur.s);
    bindUI();
    updateReciterBtn();
    $('loader').style.display = 'none';
    $('app').style.visibility = 'visible';
  }

  /* ---------- reader ---------- */
  function surah(i) { return QURAN.surahs[i]; }

  function renderSurah(i, scrollToAyah) {
    cur.s = i;
    cur.a = 0; // reset ayah pointer on surah change; playAyah sets it again after
    var s = surah(i);
    // Tawbah (id 9) has no basmala; Fatiha (id 1) includes basmala as ayah 1.
    var showBismi = s.id !== 9 && s.id !== 1;
    $('bismi').style.display = showBismi ? 'block' : 'none';
    $('shName').textContent = s.name;
    $('shSub').textContent = (s.type === 'مكية' ? 'سورة مكية' : 'سورة مدنية') + ' · ' + arNum(s.count) + ' آية';
    $('curSurah').querySelector('.nm').textContent = s.name;
    $('curSurah').querySelector('.meta').textContent = (s.type || '') + ' · ' + arNum(s.count) + ' آيات';

    var furthest = LS.get('khatma', {}); // {surahId: maxAyahReadIdx}
    var readUpto = (furthest[s.id] != null) ? furthest[s.id] : -1;
    var html = '';
    for (var a = 0; a < s.ayahs.length; a++) {
      var cls = 'ayah' + (a <= readUpto ? ' read' : '');
      html += '<span class="' + cls + '" data-a="' + a + '">' + s.ayahs[a] +
        ' <span class="anum">﴿' + arNum(a + 1) + '﴾</span></span> ';
    }
    var box = $('ayat');
    box.innerHTML = html;
    Array.prototype.forEach.call(box.children, function (el) {
      if (el.classList.contains('ayah')) el.addEventListener('click', function () { playAyah(cur.s, +el.getAttribute('data-a')); });
    });
    LS.set('last', { s: i, a: 0 });
    updatePos();
    highlight();
    $('reader').scrollTop = 0;
    if (scrollToAyah != null) scrollAyahIntoView(scrollToAyah);
  }

  function highlight() {
    var box = $('ayat');
    Array.prototype.forEach.call(box.querySelectorAll('.ayah'), function (el) {
      el.classList.toggle('active', +el.getAttribute('data-a') === cur.a && playing);
    });
  }
  function scrollAyahIntoView(a) {
    var el = $('ayat').querySelector('.ayah[data-a="' + a + '"]');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ---------- audio ---------- */
  function audioUrl(sIdx, aIdx) {
    var sid = surah(sIdx).id;
    var pad = function (n) { return ('00' + n).slice(-3); };
    return 'https://everyayah.com/data/' + RECITERS[reciterIdx].id + '/' + pad(sid) + pad(aIdx + 1) + '.mp3';
  }

  function playAyah(sIdx, aIdx) {
    if (sIdx !== cur.s) renderSurah(sIdx);
    cur.a = aIdx;
    player.src = audioUrl(sIdx, aIdx);
    var pr = player.play();
    if (pr && pr.catch) pr.catch(function () {});
    playing = true;
    setPlayIcon();
    markKhatma(sIdx, aIdx);
    updatePos(); highlight(); scrollAyahIntoView(aIdx);
  }

  function togglePlay() {
    if (!player.src) { playAyah(cur.s, cur.a); return; }
    if (playing) { player.pause(); playing = false; }
    else { var p = player.play(); if (p && p.catch) p.catch(function () {}); playing = true; }
    setPlayIcon(); highlight();
  }
  function setPlayIcon() { $('playBtn').textContent = playing ? '❚❚' : '▶'; }

  function nextAyah(auto) {
    var s = surah(cur.s);
    if (cur.a + 1 < s.ayahs.length) { playAyah(cur.s, cur.a + 1); }
    else if (cur.s + 1 < QURAN.surahs.length) { playAyah(cur.s + 1, 0); }
    else { playing = false; setPlayIcon(); highlight(); }
  }
  function prevAyah() {
    if (cur.a > 0) playAyah(cur.s, cur.a - 1);
    else if (cur.s > 0) { var ps = surah(cur.s - 1); playAyah(cur.s - 1, ps.ayahs.length - 1); }
  }

  player.addEventListener('ended', function () { nextAyah(true); });
  player.addEventListener('timeupdate', function () {
    if (player.duration) $('aprog').style.width = (player.currentTime / player.duration * 100) + '%';
  });
  player.addEventListener('error', function () {
    if (playing) $('apos').textContent = 'تعذّر الاتصال — تحقّق من الإنترنت';
  });

  function updatePos() {
    var s = surah(cur.s);
    $('apos').textContent = 'آية ' + arNum(cur.a + 1) + ' / ' + arNum(s.ayahs.length);
  }

  /* khatma: remember furthest ayah reached per surah */
  function markKhatma(sIdx, aIdx) {
    var k = LS.get('khatma', {}), sid = surah(sIdx).id;
    if (k[sid] == null || aIdx > k[sid]) { k[sid] = aIdx; LS.set('khatma', k); }
    var el = $('ayat').querySelector('.ayah[data-a="' + aIdx + '"]');
    if (el) el.classList.add('read');
  }

  function updateReciterBtn() { $('recBtn').textContent = RECITERS[reciterIdx].name; }
  function cycleReciter() {
    reciterIdx = (reciterIdx + 1) % RECITERS.length;
    LS.set('reciter', reciterIdx); updateReciterBtn();
    if (player.src) { var wasPlaying = playing; player.src = audioUrl(cur.s, cur.a); if (wasPlaying) { player.play().catch(function () {}); } }
  }

  /* ---------- surah drawer ---------- */
  function buildSurahList() {
    var html = '';
    QURAN.surahs.forEach(function (s, i) {
      html += '<button class="srow" data-i="' + i + '">' +
        '<span class="num">' + arNum(s.id) + '</span>' +
        '<span class="sn"><span class="a">' + s.name + '</span>' +
        '<span class="b">' + s.en + ' · ' + arNum(s.count) + ' آية</span></span>' +
        '<span class="tp">' + (s.type === 'مكية' ? 'مكية' : 'مدنية') + '</span></button>';
    });
    $('surahList').innerHTML = html;
    Array.prototype.forEach.call($('surahList').children, function (el) {
      el.addEventListener('click', function () {
        var i = +el.getAttribute('data-i');
        closeDrawer(); renderSurah(i);
      });
    });
  }
  function filterSurahs(q) {
    q = (q || '').trim();
    var qn = q.replace(/[٠-٩]/g, function (d) { return AR_DIGITS.indexOf(d); });
    Array.prototype.forEach.call($('surahList').children, function (el) {
      var i = +el.getAttribute('data-i'), s = surah(i);
      var hit = !q || s.name.indexOf(q) >= 0 || s.en.toLowerCase().indexOf(q.toLowerCase()) >= 0 ||
        String(s.id) === qn || arNum(s.id).indexOf(q) >= 0;
      el.style.display = hit ? '' : 'none';
    });
  }
  function openDrawer() {
    $('drawer').classList.add('show');
    Array.prototype.forEach.call($('surahList').children, function (el) {
      el.classList.toggle('cur', +el.getAttribute('data-i') === cur.s);
    });
    var c = $('surahList').querySelector('.srow.cur'); if (c) c.scrollIntoView({ block: 'center' });
  }
  function closeDrawer() { $('drawer').classList.remove('show'); }

  /* ---------- tasbih ---------- */
  var PHRASES = [
    { t: 'سُبْحَانَ ٱللَّهِ', k: 's' },
    { t: 'ٱلْحَمْدُ لِلَّهِ', k: 'h' },
    { t: 'ٱللَّهُ أَكْبَرُ', k: 'k' },
    { t: 'لَا إِلَٰهَ إِلَّا ٱللَّهُ', k: 'l' },
    { t: 'أَسْتَغْفِرُ ٱللَّهَ', k: 'a' }
  ];
  var tIdx = 0;
  function buildTasbih() {
    tIdx = LS.get('tphrase', 0);
    var html = '';
    PHRASES.forEach(function (p, i) { html += '<button class="chip' + (i === tIdx ? ' on' : '') + '" data-i="' + i + '">' + p.t + '</button>'; });
    $('tchips').innerHTML = html;
    Array.prototype.forEach.call($('tchips').children, function (el) {
      el.addEventListener('click', function () {
        tIdx = +el.getAttribute('data-i'); LS.set('tphrase', tIdx);
        Array.prototype.forEach.call($('tchips').children, function (c) { c.classList.toggle('on', c === el); });
        $('tphrase').textContent = PHRASES[tIdx].t; renderTasbih();
      });
    });
    $('tphrase').textContent = PHRASES[tIdx].t;
    renderTasbih();
  }
  function tcounts() { return LS.get('tcounts', { s: 0, h: 0, k: 0, l: 0, a: 0, total: 0 }); }
  function renderTasbih() {
    var c = tcounts();
    $('tcount').textContent = arNum(c[PHRASES[tIdx].k] || 0);
    $('tTotal').textContent = 'المجموع الكلي: ' + arNum(c.total || 0);
  }
  function tapTasbih() {
    var c = tcounts(); var k = PHRASES[tIdx].k;
    c[k] = (c[k] || 0) + 1; c.total = (c.total || 0) + 1;
    LS.set('tcounts', c);
    $('tcount').textContent = arNum(c[k]);
    $('tTotal').textContent = 'المجموع الكلي: ' + arNum(c.total);
    if (c[k] % 33 === 0 && navigator.vibrate) navigator.vibrate(30);
    else if (navigator.vibrate) navigator.vibrate(8);
  }

  /* ---------- reflections (separated) ---------- */
  function buildReflections() {
    $('lauthor').textContent = LIB.author || '';
    var html = '';
    (LIB.items || []).forEach(function (it, i) {
      var chars = it.chars || it.body.length;
      html += '<button class="rcard" data-i="' + i + '"><div class="rt">' + it.title + '</div>' +
        '<div class="rx">قراءة · ' + arNum(Math.max(1, Math.round(chars / 900))) + ' دقيقة تقريباً</div></button>';
    });
    $('rlist').innerHTML = html;
    Array.prototype.forEach.call($('rlist').children, function (el) {
      el.addEventListener('click', function () { openReflection(+el.getAttribute('data-i')); });
    });
  }
  function openReflection(i) {
    var it = LIB.items[i];
    $('rreadTitle').textContent = it.title;
    $('rbody').textContent = it.body;
    $('rbody').scrollTop = 0;
    $('rread').classList.add('show');
  }

  /* ---------- views + bindings ---------- */
  function showView(v) {
    ['reader', 'tasbih', 'reflect'].forEach(function (id) { $(id).classList.toggle('hide', id !== v); });
    Array.prototype.forEach.call($('nav').children, function (b) { b.classList.toggle('on', b.getAttribute('data-v') === v); });
    $('audiobar').style.display = v === 'reader' ? 'flex' : 'none';
  }

  function bindUI() {
    $('playBtn').addEventListener('click', togglePlay);
    $('nextBtn').addEventListener('click', function () { nextAyah(false); });
    $('prevBtn').addEventListener('click', prevAyah);
    $('recBtn').addEventListener('click', cycleReciter);
    $('menuBtn').addEventListener('click', openDrawer);
    $('curSurah').addEventListener('click', openDrawer);
    $('drawerClose').addEventListener('click', closeDrawer);
    $('drawer').addEventListener('click', function (e) { if (e.target === $('drawer')) closeDrawer(); });
    $('surahSearch').addEventListener('input', function () { filterSurahs(this.value); });
    $('rreadClose').addEventListener('click', function () { $('rread').classList.remove('show'); });
    $('tapzone').addEventListener('click', tapTasbih);
    $('tReset').addEventListener('click', function () {
      var c = tcounts(); c[PHRASES[tIdx].k] = 0; LS.set('tcounts', c); renderTasbih();
    });
    Array.prototype.forEach.call($('nav').children, function (b) {
      b.addEventListener('click', function () { showView(b.getAttribute('data-v')); });
    });
    var focused = false;
    $('focusBtn').addEventListener('click', function () {
      focused = !focused;
      document.body.classList.toggle('focusHide', focused);
      this.textContent = focused ? '◆' : '◇';
      this.style.opacity = '1'; this.style.pointerEvents = 'auto';
    });
    // tapping the reader while focused restores chrome
    $('reader').addEventListener('click', function () {
      if (focused) { focused = false; document.body.classList.remove('focusHide'); $('focusBtn').textContent = '◇'; }
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === ' ' && $('reader') && !$('reader').classList.contains('hide')) { e.preventDefault(); togglePlay(); }
      else if (e.key === 'ArrowLeft') nextAyah(false);
      else if (e.key === 'ArrowRight') prevAyah();
    });
    showView('reader');
  }
})();
