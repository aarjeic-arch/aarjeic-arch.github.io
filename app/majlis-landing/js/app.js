/**
 * تسلسل أحداث يوم القيامة — منطق العرض
 * عرض المراحل والآيات · شريط تقدم · تنقل · بحث فوري
 * Vanilla JS — بلا اعتماديات — يعمل دون اتصال
 */
'use strict';

(function () {
  const AR_ORDINAL = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة', 'الحادية عشر'];

  const $ = (sel, root) => (root || document).querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  /* ---------- تطبيع عربي للبحث ---------- */
  function normalize(s) {
    return (s || '')
      .replace(/[ً-ٰٟۖ-ۭ]/g, '')   // التشكيل
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[«»()\[\]{}،؛:.!؟?\-–—]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ---------- بناء شريط التنقل ---------- */
  function buildNav() {
    const nav = $('#stageNav');
    STAGES.forEach((stage) => {
      const chip = el('button', 'nav-chip');
      chip.type = 'button';
      chip.style.setProperty('--chip-color', colorOf(stage));
      chip.dataset.target = 'stage-' + stage.n;
      chip.append(el('span', 'dot'));
      chip.append(el('span', null, stage.n + ' · ' + shortTitle(stage)));
      chip.addEventListener('click', () => {
        document.getElementById('stage-' + stage.n)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      nav.append(chip);
    });
  }

  function shortTitle(stage) {
    return stage.title.split(' - ')[0].split(' و')[0];
  }

  function colorOf(stage) {
    return { gold: '#ffd700', blue: '#5ec8f8', emerald: '#00e687' }[stage.color] || '#ffd700';
  }

  /* ---------- بناء المراحل والآيات ---------- */
  function buildStages() {
    const main = $('#stages');
    STAGES.forEach((stage, idx) => {
      const section = el('section', 'stage reveal');
      section.id = 'stage-' + stage.n;
      section.dataset.color = stage.color;

      // البانر
      const banner = el('div', 'stage-banner');
      const img = el('img');
      img.src = stage.image;
      img.alt = stage.title;
      img.loading = idx < 2 ? 'eager' : 'lazy';
      img.decoding = 'async';
      banner.append(img);

      const count = el('div', 'stage-count', stage.ayahs.length + ' آية');
      banner.append(count);

      const inner = el('div', 'stage-banner-inner');
      inner.append(el('div', 'stage-no', 'المرحلة ' + (AR_ORDINAL[idx] || stage.n)));
      inner.append(el('h2', null, stage.title));
      inner.append(el('div', 'sub', stage.subtitle));
      if (stage.desc) inner.append(el('div', 'desc', stage.desc));
      banner.append(inner);
      section.append(banner);

      // الآيات
      const list = el('div', 'ayah-list');
      stage.ayahs.forEach((ayah) => list.append(buildAyahCard(stage, ayah)));
      section.append(list);
      main.append(section);
    });
  }

  function buildAyahCard(stage, ayah) {
    const card = el('article', 'ayah-card');
    card.dataset.search = normalize(ayah.text + ' ' + ayah.surah + ' ' + ayah.hint);

    const head = el('div', 'ayah-head');
    const ref = el('div', 'ayah-ref');
    ref.append(el('span', 'surah-chip', 'سورة ' + ayah.surah));
    ref.append(el('span', null, 'الآية ' + ayah.ayahNo));
    head.append(ref);
    head.append(el('span', 'ayah-time', ayah.time));
    card.append(head);

    const text = el('p', 'ayah-text', ayah.text);
    card.append(text);

    if (ayah.hint) card.append(el('div', 'ayah-hint', ayah.hint));
    return card;
  }

  /* ---------- شريط التقدم + زر الأعلى + المرحلة النشطة ---------- */
  function setupScroll() {
    const bar = $('#progressBar');
    const toTop = $('#toTop');
    const chips = Array.from(document.querySelectorAll('.nav-chip'));
    const sections = STAGES.map((s) => document.getElementById('stage-' + s.n));
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.width = (ratio * 100).toFixed(2) + '%';
        toTop.classList.toggle('show', window.scrollY > 700);

        let active = 0;
        sections.forEach((sec, i) => {
          if (sec && sec.getBoundingClientRect().top <= 160) active = i;
        });
        chips.forEach((c, i) => c.classList.toggle('active', i === active));
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- البحث الفوري ---------- */
  function setupSearch() {
    const input = $('#searchInput');
    const meta = $('#searchMeta');
    const noRes = $('#noResults');
    const cards = Array.from(document.querySelectorAll('.ayah-card'));
    const sections = Array.from(document.querySelectorAll('.stage'));

    input.addEventListener('input', () => {
      const q = normalize(input.value);
      if (!q) {
        cards.forEach((c) => { c.style.display = ''; stripMarks(c); });
        sections.forEach((s) => { s.style.display = ''; });
        meta.textContent = '';
        noRes.style.display = 'none';
        return;
      }
      let hits = 0;
      cards.forEach((c) => {
        const found = c.dataset.search.includes(q);
        c.style.display = found ? '' : 'none';
        stripMarks(c);
        if (found) { hits++; highlight(c, q); }
      });
      sections.forEach((s) => {
        const anyVisible = Array.from(s.querySelectorAll('.ayah-card'))
          .some((c) => c.style.display !== 'none');
        s.style.display = anyVisible ? '' : 'none';
      });
      meta.textContent = hits ? ('النتائج: ' + hits + ' آية') : '';
      noRes.style.display = hits ? 'none' : 'block';
    });
  }

  function stripMarks(card) {
    const p = card.querySelector('.ayah-text');
    if (p.dataset.raw) p.textContent = p.dataset.raw;
  }

  function highlight(card, qNorm) {
    const p = card.querySelector('.ayah-text');
    if (!p.dataset.raw) p.dataset.raw = p.textContent;
    const raw = p.dataset.raw;
    const norm = normalize(raw);
    const idx = norm.indexOf(qNorm);
    if (idx < 0) return;
    // قصّ تقريبي على النص الأصلي بطول مطابق (التطبيع حذف/وحّد حروفاً)
    const before = raw.slice(0, idx);
    const mid = raw.slice(idx, idx + qNorm.length);
    const after = raw.slice(idx + qNorm.length);
    p.textContent = '';
    p.append(document.createTextNode(before));
    const mark = el('mark', null, mid);
    p.append(mark);
    p.append(document.createTextNode(after));
  }

  /* ---------- الظهور التدريجي ---------- */
  function setupReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((n) => n.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach((n) => io.observe(n));
  }

  /* ---------- إحصاءات الترويسة ---------- */
  function fillStats() {
    const total = STAGES.reduce((sum, s) => sum + s.ayahs.length, 0);
    $('#statStages').textContent = STAGES.length;
    $('#statAyahs').textContent = total;
  }

  document.addEventListener('DOMContentLoaded', () => {
    fillStats();
    buildNav();
    buildStages();
    setupScroll();
    setupSearch();
    setupReveal();
  });
})();
