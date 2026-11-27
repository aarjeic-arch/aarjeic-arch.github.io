/*
 * AL-SIRAA (الصراع - ميزان النفس) — core game logic.
 * Pure functions, no DOM. Runs in the browser (window.SiraaCore)
 * and in Node (module.exports) for automated tests.
 */
(function (root, factory) {
  const core = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  else root.SiraaCore = core;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TRAITS = ['noor', 'thulma', 'ananiya'];

  // GDD mapping: choice A = the just/Noor path, B = Thulma (injustice), C = Ananiya (selfishness)
  const CHOICE_TO_TRAIT = { A: 'noor', B: 'thulma', C: 'ananiya' };

  const TRAIT_META = {
    noor:    { ar: 'النور',    effect: '+10 نور',    color: '#d4af37' },
    thulma:  { ar: 'الظلمة',  effect: '+10 ظلمة',  color: '#ef4444' },
    ananiya: { ar: 'الأنانية', effect: '+10 أنانية', color: '#94a3b8' },
  };

  const QUESTIONS_PER_STAGE = 10;
  const TOTAL_STAGES = 9;

  function createState() {
    return { answers: {} }; // answers: { [scenarioId]: 'A' | 'B' | 'C' }
  }

  function answer(state, scenarioId, choiceKey) {
    if (!CHOICE_TO_TRAIT[choiceKey]) throw new Error('invalid choice: ' + choiceKey);
    state.answers[String(scenarioId)] = choiceKey;
    return state;
  }

  function traitOf(state, scenarioId) {
    const key = state.answers[String(scenarioId)];
    return key ? CHOICE_TO_TRAIT[key] : null;
  }

  function emptyTally() { return { noor: 0, thulma: 0, ananiya: 0, answered: 0 }; }

  function stageStats(state, scenarios, stageId) {
    const t = emptyTally();
    for (const s of scenarios) {
      if (s.stage !== stageId) continue;
      const trait = traitOf(state, s.id);
      if (trait) { t[trait] += 1; t.answered += 1; }
    }
    return t;
  }

  function globalStats(state, scenarios) {
    const t = emptyTally();
    for (const s of scenarios) {
      const trait = traitOf(state, s.id);
      if (trait) { t[trait] += 1; t.answered += 1; }
    }
    return t;
  }

  function isStageComplete(state, scenarios, stageId) {
    return stageStats(state, scenarios, stageId).answered >= QUESTIONS_PER_STAGE;
  }

  function isStageUnlocked(state, scenarios, stageId) {
    if (stageId <= 1) return true;
    return isStageComplete(state, scenarios, stageId - 1);
  }

  function isGameComplete(state, scenarios) {
    return globalStats(state, scenarios).answered >= scenarios.length;
  }

  // First unanswered position, scanning stages in order.
  function nextPosition(state, scenarios) {
    for (let stage = 1; stage <= TOTAL_STAGES; stage++) {
      const list = scenarios.filter(s => s.stage === stage).sort((a, b) => a.id - b.id);
      for (let i = 0; i < list.length; i++) {
        if (!state.answers[String(list[i].id)]) return { stage, index: i, scenario: list[i] };
      }
    }
    return null;
  }

  function percent(part, total) {
    return total === 0 ? 0 : Math.round((part / total) * 100);
  }

  // Final verdict from the global tally.
  function verdict(stats) {
    const total = stats.answered;
    const pNoor = percent(stats.noor, total);
    const pThulma = percent(stats.thulma, total);
    const pAnaniya = percent(stats.ananiya, total);
    if (pNoor >= 80) return {
      key: 'mutmainna',
      title: 'النفس المطمئنة',
      desc: 'ميزانك مائل إلى النور بثبات. اخترت العدل حين كان الظلم أسهل، وأنصفت حين كان التحيز أرحم. ﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً﴾',
    };
    if (pNoor >= 60) return {
      key: 'nour-leaning',
      title: 'نفس تميل إلى النور',
      desc: 'أغلب اختياراتك كانت للعدل والإنصاف، مع لحظات ضعف بشرية. الصراع داخلك يميل لصالح النور، فاحرس مواضع الانكسار.',
    };
    if (pNoor >= 40 || (pThulma < 40 && pAnaniya < 40)) return {
      key: 'lawwama',
      title: 'النفس اللوّامة',
      desc: 'صراعك متكافئ: نور وظلمة يتقاسمانك. وعيك بخطئك بداية التوبة. ﴿وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ﴾',
    };
    if (pAnaniya >= pThulma) return {
      key: 'selfish',
      title: 'نفس أسرها الهوى',
      desc: 'اخترت نفسك في أغلب المواقف وتركت الآخرين. الأنانية ظلمة خفية لا تصنع ظالماً صريحاً، لكنها تمنع النور.',
    };
    return {
      key: 'ammara',
      title: 'النفس الأمّارة بالسوء',
      desc: 'مال ميزانك إلى الظلمة. التقرير ليس حكماً نهائياً بل مرآة: ﴿إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ إِلَّا مَا رَحِمَ رَبِّي﴾. والباب مفتوح لإعادة الاختبار.',
    };
  }

  // Deterministic shuffle (Fisher–Yates with seed) so choice order varies but is stable per scenario.
  function shuffledChoices(scenario) {
    const keys = ['A', 'B', 'C'];
    let seed = scenario.id * 2654435761 % 2147483647;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    return keys.map(k => ({ key: k, trait: CHOICE_TO_TRAIT[k], text: scenario.choices[k] }));
  }

  // Per-scale score 0..100 (noor=+1, ananiya=0, thulma=-1, normalized).
  function stageScore(state, scenarios, stageId) {
    const t = stageStats(state, scenarios, stageId);
    if (!t.answered) return null;
    const net = t.noor - t.thulma;
    return Math.round((((net / t.answered) + 1) / 2) * 100);
  }

  // Overall purity score 0..100 from the global tally.
  function purityScore(stats) {
    if (!stats.answered) return 0;
    const net = stats.noor - stats.thulma;
    return Math.round((((net / stats.answered) + 1) / 2) * 100);
  }

  // Strongest / weakest scale (by score) once at least one scale is answered.
  function scaleInsights(state, scenarios, stages) {
    const scored = stages
      .map(function (st) { return { st: st, score: stageScore(state, scenarios, st.id) }; })
      .filter(function (x) { return x.score != null; });
    if (!scored.length) return null;
    var strongest = scored[0], weakest = scored[0];
    for (var i = 1; i < scored.length; i++) {
      if (scored[i].score > strongest.score) strongest = scored[i];
      if (scored[i].score < weakest.score) weakest = scored[i];
    }
    return { strongest: strongest, weakest: weakest };
  }

  function serialize(state) { return JSON.stringify(state); }
  function deserialize(raw) {
    try {
      const s = JSON.parse(raw);
      if (s && typeof s === 'object' && s.answers && typeof s.answers === 'object') return s;
    } catch (e) { /* fall through */ }
    return createState();
  }

  return {
    TRAITS, CHOICE_TO_TRAIT, TRAIT_META, QUESTIONS_PER_STAGE, TOTAL_STAGES,
    createState, answer, traitOf, stageStats, globalStats,
    isStageComplete, isStageUnlocked, isGameComplete, nextPosition,
    percent, verdict, shuffledChoices, serialize, deserialize,
    stageScore, purityScore, scaleInsights,
  };
});
