/* ديوان نوما — Web twin. Full reading UI + bridge shim so orbital.js runs unchanged. */
'use strict';

const AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
const arN = n => String(n).split('').map(d => (d>='0'&&d<='9')?AR[+d]:d).join('');

let D = null;            // diwan object
const FAV_KEY = 'nouma_favs_v1';

/* ---------- favorites (localStorage, guarded) ---------- */
function favs(){ try{ return JSON.parse(localStorage.getItem(FAV_KEY)||'[]'); }catch(e){ return []; } }
function isFav(k){ return favs().indexOf(k)!==-1; }
function toggleFav(k){
  try{ let f=favs(); const i=f.indexOf(k); if(i===-1)f.push(k); else f.splice(i,1);
    localStorage.setItem(FAV_KEY,JSON.stringify(f)); return i===-1; }catch(e){ return false; }
}

/* ---------- meter color (mirror of orbital) ---------- */
function meterHex(m){
  if(!m) return '#8be0b0';
  if(m.indexOf('المجد السرمدي')!==-1) return '#ff4d6d';
  if(m.indexOf('نثر')===0) return '#7a8cff';
  if(m.indexOf('عامي')!==-1) return '#6fe0a0';
  if(m.indexOf('الكامل')===0) return '#e7c873';
  if(m.indexOf('البسيط')===0) return '#6fb0ff';
  if(m.indexOf('نظم')===0) return '#c9b6ff';
  if(m.indexOf('الوافر')===0) return '#ff9f6f';
  if(m.indexOf('المتقارب')===0) return '#7fe0c6';
  if(m.indexOf('المتدار')===0||m.indexOf('الخَبَب')===0||m.indexOf('الخبب')===0) return '#ffd36f';
  if(m.indexOf('الطويل')===0) return '#9db4ff';
  return '#9de07f';
}

/* ---------- helpers to get poems ---------- */
function poemAt(ci,pi){ return D.chapters[ci] && D.chapters[ci].poems[pi]; }
function allPoems(){ const a=[]; D.chapters.forEach((c,ci)=>c.poems.forEach((p,pi)=>a.push({p,ci,pi,ch:c}))); return a; }
function keyOf(ci,pi){ return ci+':'+pi; }

/* parse a verse line "N. صدر ... عجز" -> {sadr,ajuz} */
function splitBayt(line){
  let s = line.replace(/^\s*\d+[\.\-:]\s*/,'').trim();
  const parts = s.split(/\s*\.\.\.\s*|\s+…\s+/);
  if(parts.length>=2) return {sadr:parts[0].trim(), ajuz:parts.slice(1).join(' … ').trim()};
  return {sadr:s, ajuz:null};
}

/* ---------- screen stack ---------- */
const scr = document.getElementById('screen');
const scrBody = document.getElementById('screenBody');
const scrTitle = document.getElementById('screenTitle');
let stack = [];
function openScreenView(title, html, onMount){
  scrTitle.textContent = title;
  scrBody.innerHTML = html;
  scr.classList.add('show');
  scrBody.scrollTop = 0;
  if(onMount) onMount();
}
function pushScreen(render){ stack.push(render); render(); }
function closeScreen(){ stopTTS(); stack=[]; scr.classList.remove('show'); }
function backScreen(){
  stopTTS();
  stack.pop();
  if(stack.length===0){ scr.classList.remove('show'); }
  else stack[stack.length-1]();
}
document.getElementById('screenBack').onclick = backScreen;

/* ---------- poem card ---------- */
function poemCardHtml(p,ci,pi){
  const col = meterHex(p.meter);
  const chips = [];
  if(p.meter) chips.push(`<span class="mchip" style="color:${col};border-color:${col}66">${p.meter}</span>`);
  if(p.rhyme) chips.push(`<span class="mchip">رويّ: ${p.rhyme}</span>`);
  if(p.lineCount) chips.push(`<span class="mchip faint">${arN(p.lineCount)} سطرًا</span>`);
  return `<div class="pcard" data-ci="${ci}" data-pi="${pi}">
    <div class="num" style="color:${col};background:${col}22;border:1px solid ${col}88">${p.num||arN(pi+1)}</div>
    <div class="body"><div class="t">${p.title}</div><div class="chips">${chips.join('')}</div></div>
  </div>`;
}
function wireCards(container){
  container.querySelectorAll('.pcard').forEach(el=>{
    el.onclick=()=>openReader(+el.dataset.ci,+el.dataset.pi);
  });
}

/* ---------- Reader ---------- */
function openReader(ci,pi){
  pushScreen(()=>renderReader(ci,pi));
}
function renderReader(ci,pi){
  const c=D.chapters[ci], p=c.poems[pi];
  const col=meterHex(p.meter);
  const chips=[];
  if(p.meter) chips.push(`<span class="mchip" style="color:${col};border-color:${col}66">${p.meter}</span>`);
  if(p.rhyme) chips.push(`<span class="mchip">القافية: ${p.rhyme}</span>`);
  if(p.lineCount) chips.push(`<span class="mchip">${arN(p.lineCount)} سطرًا</span>`);
  if(p.abjad!=null) chips.push(`<span class="mchip">الجُمّل: ${arN(p.abjad)}</span>`);
  if(p.fiveSeven) chips.push(`<span class="mchip">بصمة ٥/٧: ${arN(p.fiveSeven.five)}·${arN(p.fiveSeven.seven)} (جذر ${arN(p.fiveSeven.root)})</span>`);

  let body='';
  p.stanzas.forEach(st=>{
    st.forEach(line=>{
      const b=splitBayt(line);
      if(b.ajuz) body+=`<div class="bayt"><div class="hemi">${b.sadr}</div><div class="hemi">${b.ajuz}</div></div>`;
      else body+=`<div class="bayt"><div class="hemi solo">${b.sadr}</div></div>`;
    });
    body+=`<div class="divider">۩</div>`;
  });

  const fav=isFav(keyOf(ci,pi));
  const hasPrev = pi>0 || ci>0;
  const hasNext = pi<c.poems.length-1 || ci<D.chapters.length-1;

  openScreenView(c.numLabel||'قراءة', `
    <div class="panel" style="border-color:${col}55">
      <div class="rd-title">${p.title}</div>
      <div class="rd-ch">${c.numLabel} — ${c.title}</div>
      <div class="rd-chips">${chips.join('')}</div>
    </div>
    <div class="panel">${body}</div>
    <div class="rd-controls">
      <button class="btn" id="rdPrev" ${hasPrev?'':'disabled'}>▶ السابقة</button>
      <button class="btn primary" id="rdRecite">🔊 إلقاء</button>
      <button class="btn ${fav?'active':''}" id="rdFav">${fav?'★ في المفضّلة':'☆ أضِف للمفضّلة'}</button>
      <button class="btn" id="rdNext" ${hasNext?'':'disabled'}>التالية ◀</button>
    </div>
  `, ()=>{
    document.getElementById('rdFav').onclick=(e)=>{
      const now=toggleFav(keyOf(ci,pi));
      e.target.textContent=now?'★ في المفضّلة':'☆ أضِف للمفضّلة';
      e.target.classList.toggle('active',now);
    };
    document.getElementById('rdRecite').onclick=(e)=>reciteToggle(p,e.target);
    document.getElementById('rdPrev').onclick=()=>{ let n=prevPoem(ci,pi); if(n) openReader(n.ci,n.pi); };
    document.getElementById('rdNext').onclick=()=>{ let n=nextPoem(ci,pi); if(n) openReader(n.ci,n.pi); };
  });
}
function prevPoem(ci,pi){ if(pi>0)return{ci,pi:pi-1}; for(let c=ci-1;c>=0;c--){ if(D.chapters[c].poems.length)return{ci:c,pi:D.chapters[c].poems.length-1};} return null; }
function nextPoem(ci,pi){ if(pi<D.chapters[ci].poems.length-1)return{ci,pi:pi+1}; for(let c=ci+1;c<D.chapters.length;c++){ if(D.chapters[c].poems.length)return{ci:c,pi:0};} return null; }

/* ---------- TTS recitation (Web Speech API) ---------- */
let ttsBtn=null;
function stopTTS(){ try{ window.speechSynthesis.cancel(); }catch(e){} if(ttsBtn){ ttsBtn.textContent='🔊 إلقاء'; ttsBtn.classList.remove('active'); ttsBtn=null; } }
function reciteToggle(p,btn){
  if(!('speechSynthesis' in window)){ btn.textContent='غير مدعوم'; return; }
  if(ttsBtn===btn){ stopTTS(); return; }
  stopTTS();
  const text = p.stanzas.flat().map(l=>l.replace(/^\s*\d+[\.\-:]\s*/,'').replace(/\s*\.\.\.\s*|…/g,' ، ')).join(' . ');
  const u=new SpeechSynthesisUtterance(text);
  u.lang='ar-SA'; u.rate=0.82; u.pitch=0.8;
  const vs=window.speechSynthesis.getVoices().filter(v=>/ar/i.test(v.lang));
  if(vs.length) u.voice=vs.find(v=>/male|رجل|majed|hamed/i.test(v.name))||vs[0];
  u.onend=()=>stopTTS();
  ttsBtn=btn; btn.textContent='⏹ إيقاف'; btn.classList.add('active');
  window.speechSynthesis.speak(u);
}

/* ---------- Search ---------- */
function norm(s){ return (s||'').replace(/[ً-ْـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[ىئ]/g,'ي').replace(/ؤ/g,'و').toLowerCase().trim(); }
function openSearch(){ pushScreen(renderSearch); }
function renderSearch(){
  openScreenView('بحث في الديوان', `
    <input class="searchbox" id="sq" placeholder="ابحث في العناوين والأبيات والبحور…" autocomplete="off">
    <div id="sres"></div>
  `, ()=>{
    const q=document.getElementById('sq'), res=document.getElementById('sres');
    const run=()=>{
      const n=norm(q.value);
      if(n.length<1){ res.innerHTML=`<div class="empty">اكتب كلمةً للبحث في ${arN(D.totalPoems||allPoems().length)} قصيدة</div>`; return; }
      const hits=allPoems().filter(({p})=> norm(p.title).includes(n) || norm(p.meter).includes(n) || p.rhyme===q.value.trim() || p.stanzas.flat().some(l=>norm(l).includes(n))).slice(0,80);
      if(!hits.length){ res.innerHTML=`<div class="empty">لا نتائج لـ «${q.value}»</div>`; return; }
      res.innerHTML=`<div class="faint" style="margin-bottom:10px">${arN(hits.length)} نتيجة</div>`+hits.map(h=>poemCardHtml(h.p,h.ci,h.pi)).join('');
      wireCards(res);
    };
    q.oninput=run; run(); q.focus();
  });
}

/* ---------- Indexes (الفهارس): meters / rhymes / jummal ---------- */
function openInspector(){ pushScreen(()=>renderIndexes('meters')); }
function renderIndexes(tab){
  openScreenView('الفهارس', `
    <div class="tabs">
      <div class="tab ${tab==='meters'?'active':''}" data-t="meters">البحور</div>
      <div class="tab ${tab==='rhymes'?'active':''}" data-t="rhymes">القوافي</div>
      <div class="tab ${tab==='jummal'?'active':''}" data-t="jummal">الجُمّل</div>
      <div class="tab ${tab==='sections'?'active':''}" data-t="sections">الأقسام</div>
    </div>
    <div id="ixbody"></div>
  `, ()=>{
    document.querySelectorAll('.tab').forEach(el=>el.onclick=()=>renderIndexes(el.dataset.t));
    const b=document.getElementById('ixbody');
    if(tab==='meters') renderGroup(b,'meter');
    else if(tab==='rhymes') renderGroup(b,'rhyme');
    else if(tab==='jummal') renderJummal(b);
    else renderSections(b);
  });
}
function renderGroup(b, field){
  const map={};
  allPoems().forEach(h=>{ const k=(h.p[field]||'—'); (map[k]=map[k]||[]).push(h); });
  const keys=Object.keys(map).sort((a,c)=>map[c].length-map[a].length);
  b.innerHTML=keys.map(k=>{
    const col=field==='meter'?meterHex(k):'#b9c6ff';
    return `<div class="panel"><div class="h-aref" style="color:${col};font-size:19px;margin-bottom:10px">${k} <span class="faint" style="font-size:14px">(${arN(map[k].length)})</span></div>${map[k].map(h=>poemCardHtml(h.p,h.ci,h.pi)).join('')}</div>`;
  }).join('');
  wireCards(b);
}
function renderSections(b){
  let html='';
  (D.sections||[]).forEach(sec=>{
    const chs=sec.chapters.map(ci=>({ci,c:D.chapters[ci]})).filter(x=>x.c);
    const total=chs.reduce((s,x)=>s+x.c.poems.length,0);
    html+=`<div class="panel"><div class="h-aref gold" style="font-size:22px;text-align:center;margin-bottom:6px">${sec.title}</div><div class="center faint" style="margin-bottom:12px">${arN(chs.length)} فصلًا · ${arN(total)} قصيدة</div>`;
    chs.forEach(({ci,c})=>{
      html+=`<div class="pcard" data-ci="${ci}" data-pi="0"><div class="num" style="color:var(--gold);background:#e7c87322;border:1px solid #e7c87388">${c.numLabel||arN(ci+1)}</div><div class="body"><div class="t">${c.title}</div><div class="chips"><span class="mchip faint">${arN(c.poems.length)} قصيدة</span></div></div></div>`;
    });
    html+='</div>';
  });
  b.innerHTML=html;
  // open chapter -> first poem
  b.querySelectorAll('.pcard').forEach(el=>el.onclick=()=>openChapter(+el.dataset.ci));
}
function openChapter(ci){
  pushScreen(()=>{
    const c=D.chapters[ci];
    let head='';
    if(c.doc){ head=sarmadDocHtml(c.doc,'crimson'); }
    openScreenView(c.numLabel||'الفصل', `
      <div class="panel" style="text-align:center"><div class="h-aref gold" style="font-size:24px">${c.title}</div>${c.subtitle?`<div class="ink2" style="margin-top:6px">${c.subtitle}</div>`:''}${c.epigraph?`<div class="divider">۩</div><div class="ink2 center">${c.epigraph.replace(/^۩\s*/,'')}</div>`:''}</div>
      ${head}
      ${c.poems.map((p,pi)=>poemCardHtml(p,ci,pi)).join('')}
    `, ()=>wireCards(scrBody));
  });
}

/* ---------- Jummal ---------- */
const ABJAD={ا:1,ب:2,ج:3,د:4,ه:5,و:6,ز:7,ح:8,ط:9,ي:10,ك:20,ل:30,م:40,ن:50,س:60,ع:70,ف:80,ص:90,ق:100,ر:200,ش:300,ت:400,ث:500,خ:600,ذ:700,ض:800,ظ:900,غ:1000};
function jummal(s){
  let t=0; const nn=s.replace(/[ً-ْـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
  for(const ch of nn){ if(ABJAD[ch]) t+=ABJAD[ch]; }
  return t;
}
function digitalRoot(n){ while(n>9){ n=String(n).split('').reduce((s,d)=>s+ +d,0); } return n; }
function renderJummal(b){
  b.innerHTML=`
    <div class="panel"><input class="jin" id="jq" placeholder="اكتب كلمةً أو بيتًا…" value="بحر المجد السرمدي">
      <div class="jout" id="jout"></div>
    </div>
    <div class="panel"><div class="ink2 just" style="line-height:2">حسابُ الجُمّل يُسقِط كلَّ حرفٍ على قيمته الأبجديّة (أبجد هوّز حطّي كلمن…)، ثم تُستخرَج «البصمة الكونيّة ٥/٧»: باقي القسمة على ٥ وعلى ٧، والجذرُ الرقميّ (جمع الأرقام حتى تصير رقمًا واحدًا) — مِفتاحٌ رمزيٌّ يربط العدد بالمعنى في ديوان نوما.</div></div>`;
  const q=document.getElementById('jq'), out=document.getElementById('jout');
  const run=()=>{ const t=jummal(q.value); out.innerHTML=`<div class="big">${arN(t)}</div><div class="ink2" style="margin-top:8px">البصمة ٥/٧: <b class="goldsoft">${arN(t%5)} · ${arN(t%7)}</b> &nbsp;•&nbsp; الجذر الرقميّ: <b class="goldsoft">${arN(digitalRoot(t))}</b></div>`; };
  q.oninput=run; run();
}

/* ---------- Favorites ---------- */
function openFavorites(){ pushScreen(renderFavorites); }
function renderFavorites(){
  const f=favs().map(k=>{ const [ci,pi]=k.split(':').map(Number); const p=poemAt(ci,pi); return p?{p,ci,pi}:null; }).filter(Boolean);
  openScreenView('المفضّلة', f.length? f.map(h=>poemCardHtml(h.p,h.ci,h.pi)).join('') : `<div class="empty">لا قصائد في المفضّلة بعد.<br>افتح قصيدةً واضغط «أضِف للمفضّلة».</div>`, ()=>wireCards(scrBody));
}

/* ---------- Stats ---------- */
function openStats(){ pushScreen(renderStats); }
function renderStats(){
  const ps=allPoems();
  const meterMap={}, rhymeMap={};
  ps.forEach(h=>{ meterMap[h.p.meter||'—']=(meterMap[h.p.meter||'—']||0)+1; rhymeMap[h.p.rhyme||'—']=(rhymeMap[h.p.rhyme||'—']||0)+1; });
  const totalLines=ps.reduce((s,h)=>s+(h.p.lineCount||0),0);
  const secCounts=(D.sections||[]).map(sec=>({title:sec.title,n:sec.chapters.reduce((s,ci)=>s+(D.chapters[ci]?D.chapters[ci].poems.length:0),0)}));
  const topMeters=Object.entries(meterMap).sort((a,b)=>b[1]-a[1]);
  const maxM=topMeters[0][1];
  const topRhymes=Object.entries(rhymeMap).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const maxR=topRhymes[0][1];
  openScreenView('أرقام الديوان', `
    <div class="big-stats">
      <div class="bstat"><div class="v">${arN(ps.length)}</div><div class="l">قصيدة</div></div>
      <div class="bstat"><div class="v">${arN(D.chapters.length)}</div><div class="l">فصلًا</div></div>
      <div class="bstat"><div class="v">${arN(totalLines)}</div><div class="l">بيتًا</div></div>
      <div class="bstat"><div class="v">${arN(Object.keys(meterMap).length)}</div><div class="l">بحرًا</div></div>
    </div>
    ${secCounts.length?`<div class="panel"><div class="h-aref gold center" style="font-size:19px;margin-bottom:12px">الشعر والنثر</div>${secCounts.map(s=>`<div class="stat-row"><div class="stat-label">${s.title}</div><div class="stat-bar"><div class="stat-fill" style="width:${Math.round(s.n/ps.length*100)}%"></div></div><div class="stat-num">${arN(s.n)}</div></div>`).join('')}</div>`:''}
    <div class="panel"><div class="h-aref gold center" style="font-size:19px;margin-bottom:12px">توزيع البحور</div>
      ${topMeters.map(([m,n])=>`<div class="stat-row"><div class="stat-label" style="color:${meterHex(m)}">${m}</div><div class="stat-bar"><div class="stat-fill" style="width:${Math.round(n/maxM*100)}%;background:linear-gradient(90deg,${meterHex(m)},${meterHex(m)}88)"></div></div><div class="stat-num">${arN(n)}</div></div>`).join('')}
    </div>
    <div class="panel"><div class="h-aref gold center" style="font-size:19px;margin-bottom:12px">أبرز القوافي</div>
      ${topRhymes.map(([r,n])=>`<div class="stat-row"><div class="stat-label">القافية «${r}»</div><div class="stat-bar"><div class="stat-fill" style="width:${Math.round(n/maxR*100)}%"></div></div><div class="stat-num">${arN(n)}</div></div>`).join('')}
    </div>
  `);
}

/* ---------- About (+ Sarmad doc) ---------- */
function sarmadDocHtml(doc, cls){
  let blocks='';
  (doc.blocks||[]).forEach((bl,i)=>{
    if(i>0) blocks+='<div style="height:14px"></div>';
    if(bl.h) blocks+=`<div class="h-aref goldsoft center" style="font-size:18px;margin-bottom:4px">${bl.h}</div>`;
    if(bl.p) blocks+=`<div class="ink2 just" style="line-height:2;font-size:16px">${bl.p}</div>`;
  });
  return `<div class="panel ${cls==='crimson'?'crimson':''}">
    <div class="h-aref crimson-t center" style="font-size:24px">${doc.title}</div>
    ${doc.subtitle?`<div class="ink2 center" style="margin-top:6px;line-height:1.8">${doc.subtitle}</div>`:''}
    <div class="divider">۩</div>${blocks}</div>`;
}
function openAbout(){ pushScreen(renderAbout); }
function renderAbout(){
  const fw=(D.frontMatter&&D.frontMatter.foreword)||[];
  openScreenView('عن الديوان', `
    <div class="panel center">
      <div style="font-size:40px;color:var(--gold)">۞</div>
      <div class="h-aref" style="font-size:34px;margin-top:6px">${D.title}</div>
      <div class="ink2" style="margin-top:4px">${D.subtitle||''}</div>
      <div class="goldsoft" style="margin-top:6px;font-size:14px">بقلم ${D.author} • بصوت «${D.persona}»</div>
    </div>
    ${D.sarmad?sarmadDocHtml(D.sarmad,'crimson'):''}
    <div class="panel"><div class="h-aref gold" style="font-size:20px;margin-bottom:8px">عن التطبيق</div>
      <div class="ink2 just" style="line-height:2">تطبيقٌ تفاعليٌّ لقراءة ديوان نوما بروحٍ كونيّة: تصفّحُ الفصول كمجرّاتٍ سابحة في فلكٍ ثلاثيّ الأبعاد، إلقاءٌ صوتيّ، بحثٌ شامل، فهارسُ للبحور والقوافي، ومِحسبةُ الجُمّل. نسخةُ الويب توأمٌ لتطبيق أندرويد بالبيانات نفسها.</div>
    </div>
  `);
}

/* ---------- Bridge shim: lets vendor/orbital.js run unchanged ---------- */
window.NoumaBridge = {
  getDiwanJson: ()=> window.__DIWAN_JSON,
  openPoem: (ci,pi)=> openReader(ci,pi),
  openSearch: ()=> openSearch(),
  openInspector: ()=> openInspector(),
  openFavorites: ()=> openFavorites(),
  openStats: ()=> openStats(),
  openAbout: ()=> openAbout(),
};

/* ---------- boot: fetch data, then load orbital ---------- */
(async function(){
  try{
    const r = await fetch('data/diwan.json');
    const txt = await r.text();
    window.__DIWAN_JSON = txt;
    D = JSON.parse(txt);
    window.__DIWAN = D;
    D.totalPoems = allPoems().length;
    // load orbital.js now that bridge + data are ready
    const s=document.createElement('script');
    s.src='assets/orbital.js';
    s.onerror=()=>{ document.getElementById('loader').innerHTML='<div style="color:#ff4d6d">تعذّر تحميل محرّك الفلك</div>'; };
    document.body.appendChild(s);
  }catch(e){
    document.getElementById('loader').innerHTML='<div style="color:#ff4d6d;text-align:center;padding:24px">تعذّر تحميل بيانات الديوان<br><small>'+(e&&e.message||e)+'</small></div>';
  }
})();
