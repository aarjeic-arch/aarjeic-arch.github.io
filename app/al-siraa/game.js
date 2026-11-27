/*
 * AL-SIRAA — view layer. Renders screens from SiraaCore state.
 * Requires: data.js (window.GAME_DATA), core.js (window.SiraaCore).
 */
(function () {
  'use strict';

  const C = window.SiraaCore;
  const { stages, scenarios } = window.GAME_DATA;
  const SAVE_KEY = 'alsiraa_save_v1';

  const $app = document.getElementById('app');

  let state = load();

  function load() {
    try { return C.deserialize(localStorage.getItem(SAVE_KEY)); }
    catch (e) { return C.createState(); }
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, C.serialize(state)); } catch (e) { /* private mode */ }
  }
  function reset() {
    state = C.createState();
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  }

  function vibrate(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ }
  }

  // ---------- sound (WebAudio synthesis — no asset files) ----------
  const MUTE_KEY = 'alsiraa_mute_v1';
  let muted = (function () { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { return false; } })();
  let audioCtx = null;
  function ac() {
    if (muted) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, peak) {
    const ctx = ac(); if (!ctx) return;
    try {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      o.connect(g); g.connect(ctx.destination);
      const t0 = ctx.currentTime, d = dur || 0.25;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak || 0.07, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.start(t0); o.stop(t0 + d + 0.03);
    } catch (e) { /* ignore */ }
  }
  const SND = {
    tap: function () { tone(440, 0.12, 'sine'); },
    noor: function () { tone(528, 0.16, 'sine'); setTimeout(function () { tone(792, 0.22, 'sine'); }, 85); },
    thulma: function () { tone(174, 0.3, 'sawtooth', 0.05); },
    ananiya: function () { tone(300, 0.2, 'triangle', 0.05); },
    next: function () { tone(587, 0.13, 'sine'); },
    verdict: function () {
      tone(523, 0.3, 'sine'); setTimeout(function () { tone(659, 0.3, 'sine'); }, 150);
      setTimeout(function () { tone(784, 0.55, 'sine'); }, 300);
    }
  };
  function traitSound(trait) { if (trait === 'noor') SND.noor(); else if (trait === 'thulma') SND.thulma(); else SND.ananiya(); }
  function setMuted(m) { muted = m; try { localStorage.setItem(MUTE_KEY, m ? '1' : '0'); } catch (e) { /* ignore */ } }

  // ---------- helpers ----------
  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function scrollTop() { $app.scrollTo({ top: 0 }); }
  function tallyBar(tally, heightCls) {
    const t = Math.max(tally.answered, 1);
    const bar = el('div', heightCls || 'mini-tally');
    const parts = [
      ['noor', 'var(--gold)'], ['thulma', 'var(--red)'], ['ananiya', 'var(--slate)'],
    ];
    for (const [k, color] of parts) {
      const w = (tally[k] / t) * 100;
      if (w > 0) {
        const seg = document.createElement('span');
        seg.style.width = w + '%';
        seg.style.background = color;
        bar.appendChild(seg);
      }
    }
    return bar;
  }
  function topbar(subtitle, answeredOverride) {
    const g = C.globalStats(state, scenarios);
    const answered = answeredOverride != null ? answeredOverride : g.answered;
    const total = scenarios.length;
    const bar = el('div');
    const row = el('div', 'topbar');
    const brand = el('div', 'brand');
    brand.appendChild(el('div', 'brand-mark', 'ص'));
    const bn = el('div');
    bn.appendChild(el('div', 'brand-name', 'الصراع'));
    bn.appendChild(el('div', 'brand-sub', esc(subtitle || 'ميزان النفس')));
    brand.appendChild(bn);
    row.appendChild(brand);
    row.appendChild(el('div', 'q-counter', answered + ' / ' + total));
    bar.appendChild(row);
    const track = el('div', 'progress-track');
    const fill = el('div', 'progress-fill');
    fill.style.width = C.percent(answered, total) + '%';
    track.appendChild(fill);
    bar.appendChild(track);
    return bar;
  }
  function footerNote() {
    return el('p', 'footer-note',
      'فكرة ونظرية <b>SARMAD</b> — دراسة سلوك المبرمج وانعكاسه على أخلاق نماذج الذكاء الاصطناعي<br>﴿ وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ﴾');
  }
  function render(node) {
    $app.innerHTML = '';
    $app.appendChild(node);
    scrollTop();
  }
  function resumeNext() {
    const pos = C.nextPosition(state, scenarios);
    if (!pos) { screenFinal(); return; }
    screenScenario(pos.stage);
  }

  // ---------- screens ----------
  function screenLanding() {
    const hasSave = C.globalStats(state, scenarios).answered > 0;
    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap landing center-col');
    w.appendChild(el('div', 'bismalla', 'بسم الله الرحمن الرحيم'));
    w.appendChild(el('h1', 'game-title', 'الصِّراع'));
    w.appendChild(el('div', 'game-subtitle', 'ميزان النفس'));
    w.appendChild(el('p', 'game-tagline',
      'تسعون موقفاً من الحياة اليومية. في كل موقف ثلاث طرق: طريق النور، وطريق الظلمة، وطريق الأنانية. ' +
      'لا إجابات صحيحة معلنة — فقط مرآة صادقة لنفسك. الصراع الحقيقي ليس بينك وبين الناس، بل بين نفسك المطمئنة والأمّارة.'));
    w.appendChild(el('div', 'game-verse', '﴿ قَدْ أَفْلَحَ مَن زَكَّاهَا ۝ وَقَدْ خَابَ مَن دَسَّاهَا ﴾'));
    const actions = el('div', 'landing-actions');
    const start = el('button', 'btn btn-gold', hasSave ? 'تابع من حيث توقفت' : 'ابدأ الصراع');
    start.addEventListener('click', () => { vibrate(15); SND.tap(); hasSave ? resumeNext() : screenMap(); });
    actions.appendChild(start);

    const mapBtn = el('button', 'btn btn-ghost', 'خارطة الموازين');
    mapBtn.addEventListener('click', () => { vibrate(10); SND.tap(); screenMap(); });
    actions.appendChild(mapBtn);

    const aboutBtn = el('button', 'btn btn-ghost', 'عن الصراع');
    aboutBtn.addEventListener('click', () => { vibrate(10); SND.tap(); screenAbout(); });
    actions.appendChild(aboutBtn);

    if (hasSave) {
      const fresh = el('button', 'btn btn-ghost btn-danger-ghost', 'ابدأ من جديد (يمسح التقدم)');
      fresh.addEventListener('click', () => {
        if (confirm('سيتم مسح كل إجاباتك السابقة. هل أنت متأكد؟')) { reset(); vibrate(15); screenLanding(); }
      });
      actions.appendChild(fresh);
    }
    w.appendChild(actions);

    const sound = el('button', 'sound-toggle', muted ? '🔇 الصوت متوقف' : '🔊 الصوت يعمل');
    sound.addEventListener('click', () => {
      setMuted(!muted);
      if (!muted) SND.tap();
      sound.innerHTML = muted ? '🔇 الصوت متوقف' : '🔊 الصوت يعمل';
    });
    w.appendChild(sound);

    w.appendChild(footerNote());
    s.appendChild(w);
    render(s);
  }

  function screenMap() {
    if (C.isGameComplete(state, scenarios)) { screenFinal(); return; }
    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap');
    w.appendChild(topbar('خارطة الصراع'));
    w.appendChild(el('h2', 'section-title', 'الموازين التسعة'));
    const grid = el('div', 'map-grid');
    let currentMarked = false;
    for (const st of stages) {
      const tally = C.stageStats(state, scenarios, st.id);
      const unlocked = C.isStageUnlocked(state, scenarios, st.id);
      const done = C.isStageComplete(state, scenarios, st.id);
      const card = el('button', 'stage-card' + (done ? ' done' : '') + (!unlocked ? ' locked' : ''));
      if (unlocked && !done && !currentMarked) { card.classList.add('current'); currentMarked = true; }
      card.appendChild(el('div', 'stage-num', String(st.id)));
      card.appendChild(el('div', 'stage-name', esc(st.name)));
      card.appendChild(el('div', 'stage-sub', esc(st.subtitle)));
      if (unlocked) {
        card.appendChild(el('div', 'stage-verse', '﴿' + esc(st.verse) + '﴾'));
        if (tally.answered > 0) card.appendChild(tallyBar(tally));
      } else {
        card.appendChild(el('div', 'stage-lock', '🔒 أكمل الميزان السابق لفتح هذا الميزان'));
      }
      if (unlocked) {
        card.addEventListener('click', () => { vibrate(10); screenScenario(st.id); });
      }
      grid.appendChild(card);
    }
    w.appendChild(grid);
    const back = el('div', 'center-col', '');
    back.style.marginTop = '24px';
    const home = el('button', 'btn btn-ghost', 'العودة للبداية');
    home.addEventListener('click', screenLanding);
    back.appendChild(home);
    w.appendChild(back);
    w.appendChild(footerNote());
    s.appendChild(w);
    render(s);
  }

  function screenScenario(stageId) {
    const st = stages.find(x => x.id === stageId);
    const list = scenarios.filter(x => x.stage === stageId).sort((a, b) => a.id - b.id);
    const nextIdx = list.findIndex(sc => !state.answers[String(sc.id)]);
    if (nextIdx === -1) { screenStageResult(stageId); return; }
    const sc = list[nextIdx];

    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap');
    w.appendChild(topbar(st.name));

    const banner = el('div', 'stage-banner');
    banner.appendChild(el('div', 'kicker', 'الميزان ' + st.id + ' من 9 · السؤال ' + (nextIdx + 1) + ' من ' + list.length));
    banner.appendChild(el('h2', null, esc(st.name)));
    banner.appendChild(el('div', 'verse', '﴿' + esc(st.verse) + '﴾'));
    w.appendChild(banner);

    const story = el('div', 'story-card');
    story.appendChild(el('div', 'story-title', 'الموقف ' + (nextIdx + 1)));
    story.appendChild(el('div', 'story-text', esc(sc.scenario)));
    story.appendChild(el('div', 'story-hint', esc(sc.quran)));
    w.appendChild(story);

    const choices = el('div', 'choices');
    for (const ch of C.shuffledChoices(sc)) {
      const btn = el('button', 'choice trait-' + ch.trait, esc(ch.text));
      btn.addEventListener('click', () => {
        if (btn.classList.contains('picked')) return;
        vibrate(20);
        traitSound(ch.trait);
        // confirm the chosen path visually before advancing (uses .picked styles)
        const all = choices.querySelectorAll('.choice');
        for (let i = 0; i < all.length; i++) {
          all[i].disabled = true;
          if (all[i] !== btn) all[i].classList.add('dimmed');
        }
        btn.classList.add('picked');
        C.answer(state, sc.id, ch.key);
        save();
        setTimeout(() => screenReflection(sc, ch, stageId), 540);
      });
      choices.appendChild(btn);
    }
    w.appendChild(choices);
    s.appendChild(w);
    render(s);
  }

  function screenReflection(sc, choice, stageId) {
    const meta = C.TRAIT_META[choice.trait];
    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap');
    w.appendChild(topbar('تأمل'));

    const card = el('div', 'reflect-card');
    card.appendChild(el('div', 'reflect-picked', 'اخترت: ' + esc(choice.text)));
    const eff = el('span', 'reflect-effect', esc(meta.effect));
    eff.style.background = meta.color + '22';
    eff.style.color = meta.color;
    eff.style.border = '1px solid ' + meta.color + '55';
    card.appendChild(eff);

    const r1 = el('div', 'reflect-row');
    r1.appendChild(el('div', 'label', 'التحليل النفسي'));
    r1.appendChild(el('div', 'value', esc(sc.psych)));
    card.appendChild(r1);

    const r2 = el('div', 'reflect-row');
    r2.appendChild(el('div', 'label', 'المرجعية'));
    r2.appendChild(el('div', 'value gold', esc(sc.quran)));
    card.appendChild(r2);

    const r3 = el('div', 'reflect-row');
    r3.appendChild(el('div', 'label', 'الانعكاس على أخلاق الذكاء الاصطناعي'));
    r3.appendChild(el('div', 'value', esc(sc.ai)));
    card.appendChild(r3);

    w.appendChild(card);

    const next = el('button', 'btn btn-gold', 'التالي');
    next.style.marginTop = '22px';
    next.style.alignSelf = 'center';
    next.addEventListener('click', () => {
      vibrate(10);
      if (C.isStageComplete(state, scenarios, stageId)) screenStageResult(stageId);
      else screenScenario(stageId);
    });
    w.appendChild(next);
    s.appendChild(w);
    render(s);
  }

  function screenStageResult(stageId) {
    const st = stages.find(x => x.id === stageId);
    const tally = C.stageStats(state, scenarios, stageId);
    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap');
    w.appendChild(topbar('نتيجة الميزان'));

    const banner = el('div', 'stage-banner');
    banner.appendChild(el('div', 'kicker', 'اكتمل الميزان ' + st.id + ' من 9'));
    banner.appendChild(el('h2', null, esc(st.name)));
    w.appendChild(banner);

    w.appendChild(mizanScale(tally));
    w.appendChild(balanceBlock(tally));
    SND.next();

    const dominant = C.TRAITS.slice().sort((a, b) => tally[b] - tally[a])[0];
    const msgs = {
      noor: 'مال هذا الميزان إلى النور. ثبّتك الله على العدل.',
      thulma: 'مال هذا الميزان إلى الظلمة. راجع نفسك في مواضع الانحياز.',
      ananiya: 'مال هذا الميزان إلى الأنانية. النجاة تبدأ بالاهتمام بالآخرين.',
    };
    w.appendChild(el('p', 'verdict-desc', msgs[dominant]));

    const actions = el('div', 'center-col gap-12');
    actions.style.marginTop = '26px';
    actions.style.flexDirection = 'column';
    actions.style.display = 'flex';
    if (C.isGameComplete(state, scenarios)) {
      const fin = el('button', 'btn btn-gold', 'اعرض تقرير الميزان النهائي');
      fin.addEventListener('click', () => { vibrate(15); screenFinal(); });
      actions.appendChild(fin);
    } else {
      const next = el('button', 'btn btn-gold', 'الميزان التالي');
      next.addEventListener('click', () => { vibrate(10); screenScenario(stageId + 1); });
      actions.appendChild(next);
      const map = el('button', 'btn btn-ghost', 'خارطة الصراع');
      map.addEventListener('click', screenMap);
      actions.appendChild(map);
    }
    w.appendChild(actions);
    s.appendChild(w);
    render(s);
  }

  function balanceBlock(tally) {
    const box = el('div', 'big-balance');
    box.appendChild(tallyBar(tally, 'balance-track'));
    const legend = el('div', 'balance-legend');
    const total = Math.max(tally.answered, 1);
    const items = [
      ['النور', tally.noor, 'var(--gold)'],
      ['الظلمة', tally.thulma, 'var(--red)'],
      ['الأنانية', tally.ananiya, 'var(--slate)'],
    ];
    for (const [label, val, color] of items) {
      const it = el('div');
      it.style.color = 'var(--text-dim)';
      it.innerHTML = esc(label) + '<b style="color:' + color + '">' + C.percent(val, total) + '٪</b>';
      legend.appendChild(it);
    }
    box.appendChild(legend);
    return box;
  }

  function screenFinal() {
    const g = C.globalStats(state, scenarios);
    const v = C.verdict(g);
    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap');
    w.appendChild(topbar('تقرير الميزان', g.answered));

    w.appendChild(el('div', 'verdict-title', esc(v.title)));
    const score = C.purityScore(g);
    w.appendChild(el('div', 'purity-score', 'نقاء الميزان: <b>' + score + '</b> / 100'));
    w.appendChild(el('p', 'verdict-desc', esc(v.desc)));
    w.appendChild(mizanScale(g));
    w.appendChild(balanceBlock(g));
    SND.verdict();

    const ins = C.scaleInsights(state, scenarios, stages);
    if (ins) {
      const box = el('div', 'insight-box');
      box.innerHTML =
        '<div class="insight-row"><span class="insight-lbl">أقوى موازينك</span>' +
        '<span class="insight-val gold">' + esc(ins.strongest.st.name) + ' · ' + ins.strongest.score + '٪</span></div>' +
        '<div class="insight-row"><span class="insight-lbl">أضعف موازينك</span>' +
        '<span class="insight-val red">' + esc(ins.weakest.st.name) + ' · ' + ins.weakest.score + '٪</span></div>';
      w.appendChild(box);
    }

    const shareWrap = el('div', 'center-col'); shareWrap.style.marginTop = '20px';
    const shareBtn = el('button', 'btn btn-ghost', '📤 شارك نتيجتك');
    shareBtn.addEventListener('click', function () { vibrate(10); shareResult(v, score, ins); });
    shareWrap.appendChild(shareBtn);
    w.appendChild(shareWrap);

    w.appendChild(el('h3', 'section-title', 'موازينك التسعة'));
    for (const st of stages) {
      const tally = C.stageStats(state, scenarios, st.id);
      const item = el('div', 'review-item');
      item.appendChild(el('div', 'review-q', st.id + '. ' + esc(st.name) + ' — ' + esc(st.subtitle)));
      item.appendChild(tallyBar(tally));
      w.appendChild(item);
    }

    w.appendChild(el('h3', 'section-title', 'سجل اختياراتك'));
    const sorted = scenarios.slice().sort((a, b) => a.id - b.id);
    sorted.forEach((sc, i) => {
      const trait = C.traitOf(state, sc.id);
      const meta = trait ? C.TRAIT_META[trait] : null;
      const item = el('div', 'review-item');
      item.appendChild(el('div', 'review-q', 'الموقف ' + (i + 1) + ' · ميزان ' + sc.stage));
      const a = el('div', 'review-a');
      a.style.color = meta ? meta.color : 'var(--text-faint)';
      a.textContent = meta
        ? (trait === 'noor' ? 'اخترت العدل (+نور)' : trait === 'thulma' ? 'اخترت الظلم (+ظلمة)' : 'اخترت الأنانية (+أنانية)')
        : '—';
      item.appendChild(a);
      w.appendChild(item);
    });

    const actions = el('div', 'center-col gap-12');
    actions.style.marginTop = '28px';
    actions.style.flexDirection = 'column';
    actions.style.display = 'flex';
    const again = el('button', 'btn btn-gold', 'أعد اختبار الميزان');
    again.addEventListener('click', () => {
      if (confirm('سيتم مسح نتيجتك الحالية وبدء صراع جديد. متابعة؟')) { reset(); vibrate(15); screenLanding(); }
    });
    actions.appendChild(again);
    const home = el('button', 'btn btn-ghost', 'العودة للبداية');
    home.addEventListener('click', screenLanding);
    actions.appendChild(home);
    w.appendChild(actions);

    w.appendChild(el('p', 'footer-note',
      'هذا التحليل جزء من دراسة <b>SARMAD</b> لسلوك المبرمج وانعكاسه على أخلاق نماذج الذكاء الاصطناعي.'));
    s.appendChild(w);
    render(s);
  }

  // ---------- animated mizan (balance) ----------
  function mizanScale(tally) {
    const total = Math.max(tally.answered, 1);
    const light = tally.noor;                        // النور
    const heavy = tally.thulma + tally.ananiya * 0.6; // الظلمة + الأنانية
    let angle = ((light - heavy) / total) * 26;
    angle = Math.max(-24, Math.min(24, angle));
    const wrap = el('div', 'mizan-wrap');
    wrap.innerHTML =
      '<svg viewBox="0 0 320 170" class="mizan-svg" aria-hidden="true">' +
      '<defs><linearGradient id="mzg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f4d88a"/><stop offset="1" stop-color="#8a6d1b"/></linearGradient></defs>' +
      '<path d="M120 150 H200" stroke="url(#mzg)" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="160" y1="150" x2="160" y2="42" stroke="url(#mzg)" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="mizan-beam">' +
      '<line x1="40" y1="42" x2="280" y2="42" stroke="url(#mzg)" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="160" cy="42" r="7" fill="#f4d88a"/>' +
      '<line x1="280" y1="42" x2="280" y2="74" stroke="#d4af37" stroke-width="2"/>' +
      '<path d="M256 74 H304 L295 98 H265 Z" fill="rgba(212,175,55,0.18)" stroke="#d4af37" stroke-width="1.5"/>' +
      '<line x1="40" y1="42" x2="40" y2="74" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M16 74 H64 L55 98 H25 Z" fill="rgba(148,163,184,0.15)" stroke="#94a3b8" stroke-width="1.5"/>' +
      '</g></svg>';
    const cap = el('div', 'mizan-cap');
    cap.innerHTML =
      '<span style="color:var(--gold)">النور · ' + tally.noor + '</span>' +
      '<span style="color:var(--text-faint)">ميزان النفس</span>' +
      '<span style="color:var(--slate)">الظلمة والأنانية · ' + (tally.thulma + tally.ananiya) + '</span>';
    wrap.appendChild(cap);
    const beam = wrap.querySelector('.mizan-beam');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { if (beam) beam.style.transform = 'rotate(' + angle.toFixed(1) + 'deg)'; });
    });
    return wrap;
  }

  // ---------- share result ----------
  function shareResult(v, score, ins) {
    let text = 'الصراع — ميزان النفس\n' +
      'نتيجتي: ' + v.title + ' — نقاء الميزان ' + score + '/100.';
    if (ins) text += '\nأقوى موازيني: ' + ins.strongest.st.name + ' (' + ins.strongest.score + '٪)' +
      '\nأضعف موازيني: ' + ins.weakest.st.name + ' (' + ins.weakest.score + '٪)';
    text += '\n﴿ قَدْ أَفْلَحَ مَن زَكَّاهَا ﴾';
    try {
      if (navigator.share) { navigator.share({ title: 'الصراع — ميزان النفس', text: text }).catch(function () {}); return; }
    } catch (e) { /* fall through */ }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text); toast('نُسخت نتيجتك — الصقها أينما شئت'); return;
      }
    } catch (e) { /* fall through */ }
    toast('المشاركة غير متاحة على هذا الجهاز');
  }
  function toast(msg) {
    const t = el('div', 'toast', esc(msg));
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 320); }, 2300);
  }

  // ---------- about / theory screen ----------
  function screenAbout() {
    const s = el('div', 'screen islamic-pattern');
    const w = el('div', 'wrap');
    w.appendChild(topbar('عن الصراع'));
    w.appendChild(el('h2', 'section-title', 'فكرة «الصراع»'));
    const c = el('div', 'about-card');
    c.innerHTML =
      '<p>﴿ وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ﴾</p>' +
      '<p>«الصراع — ميزان النفس» ليس اختباراً تربح فيه أو تخسر، بل <b>مرآة</b>. تسعون موقفاً من الحياة ' +
      'اليومية، في كل موقف ثلاث طرق: <span style="color:var(--gold)">النور</span> (العدل والحق)، ' +
      '<span style="color:var(--red)">الظلمة</span> (الظلم الصريح)، و<span style="color:var(--slate)">الأنانية</span> ' +
      '(إيثار النفس وترك الناس).</p>' +
      '<p>الموازين التسعة تتدرّج من ميزان العدل إلى قمة الصراع: <b>العبودية والتوحيد</b> — حين يختبر الإنسان ' +
      'هل يرضى بأن يكون عبداً لله أم يطمح لتأليه ذاته.</p>' +
      '<p class="about-sarmad">هذه اللعبة جزء من نظرية <b>SARMAD</b>: أنّ أخلاق نماذج الذكاء الاصطناعي انعكاسٌ ' +
      'لأخلاق مَن يصنعها. فكل موقف هنا مربوط بدرسٍ في <b>محاذاة الذكاء الاصطناعي</b> — لأن مَن لا يَعدِل في نفسه ' +
      'لن يصنع آلةً عادلة.</p>';
    w.appendChild(c);
    const back = el('div', 'center-col'); back.style.marginTop = '24px';
    const b = el('button', 'btn btn-gold', 'العودة');
    b.addEventListener('click', function () { vibrate(10); SND.tap(); screenLanding(); });
    back.appendChild(b);
    w.appendChild(back);
    w.appendChild(footerNote());
    s.appendChild(w);
    render(s);
  }

  // ---------- entry ----------
  screenLanding();
})();
