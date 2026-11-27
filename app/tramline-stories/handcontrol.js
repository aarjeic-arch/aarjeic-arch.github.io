// handcontrol.js — تحكّم اليد عبر الكاميرا لـ«حكايات الترام»
// نظام كامل: قيادة + قوائم + إعدادات — كله عبر الكاميرا، دون لمس لوحة المفاتيح.
// المحرّك: MediaPipe Tasks HandLandmarker (مُضمّن محلياً، يعمل دون إنترنت).
//
// وضع القيادة (يَدان): إمالة المقود = توجيه · رفع اليدين = غاز/نيترو · خفضهما = كبح/رجوع · قبضتان = فرملة يد.
// وضع الأوامر (يد واحدة في الطريق): عدّ الأصابع يفتح القوائم:
//   1 إصبع=المهام · إصبعان(V)=الخريطة · 3=الكراج · كفّ مفتوح=إيقاف/قائمة · قبضة=استرداد · إبهام=بوق.
// وضع القائمة (قائمة مفتوحة): السبّابة تحرّك المؤشّر، والقَرصة (إبهام+سبّابة) = نقر. كفّ مفتوح=إغلاق.
(() => {
  'use strict';
  const SELFTEST = false; // اختبار إشعال مؤقّت: دفعة «w» بعد التحميل للتأكد من وصول المفاتيح. يُطفأ قبل التسليم.

  const TV = './assets-vision/tasks-vision/';
  const CONN = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];

  // ---------- الملف الشخصي (معايرة Glory، قابل للاستبدال عبر handprofile.json) ----------
  const PROFILE = {
    centerY: 0.6769,     // ارتفاع اليدين المحايد (يُعاير تلقائياً أثناء اللعب)
    steerDegMax: 48,     // زاوية المقود التي تعطي توجيهاً كاملاً
    gasVert: -0.045,     // ارتفاع اليدين عن المحايد ⇐ غاز
    boostVert: -0.14,    // ارتفاع أكبر ⇐ غاز + نيترو
    brakeVert: 0.06,     // خفض اليدين ⇐ كبح/رجوع
    sensitivity: 1.0,
    invertSteer: false,
    deadzone: 0.07,      // منطقة ميتة للتوجيه
    neutralCoast: true,  // في المنتصف: زحف لطيف للأمام (true) أو توقّف (false)
    adapt: true          // معايرة المحايد تلقائياً
  };

  const KEY = { left:'a', right:'d', fwd:'w', back:'s', nitro:'shift', hand:' ' };
  const CODE = { a:'KeyA', d:'KeyD', w:'KeyW', s:'KeyS', shift:'ShiftLeft', ' ':'Space',
    arrowup:'ArrowUp', arrowdown:'ArrowDown', arrowleft:'ArrowLeft', arrowright:'ArrowRight',
    enter:'Enter', escape:'Escape', m:'KeyM', j:'KeyJ', g:'KeyG', c:'KeyC', e:'KeyE', r:'KeyR', h:'KeyH', q:'KeyQ' };
  const DISP = { arrowup:'ArrowUp', arrowdown:'ArrowDown', arrowleft:'ArrowLeft', arrowright:'ArrowRight', enter:'Enter', escape:'Escape', shift:'Shift' };
  const SW = 120; // نافذة PWM للتوجيه (مللي)

  let landmarker=null, video=null, stream=null, raf=0, running=false, deviceId='';
  let swStart=0, hintHands=[], mode='idle';
  const held = new Set();
  // أدوات القَصّ الزمني للأوامر (إطلاق مرّة واحدة لكل إيماءة)
  let cmdActive=null, cmdSince=0, cmdFired=false, lastGestureGap=0;
  // مؤشّر القائمة
  let curX=0.5, curY=0.5, pinching=false, lastClick=0;

  // ---------- مرشّح One-Euro (نعومة عالية مع استجابة سريعة) ----------
  function OneEuro(minCut, beta, dCut){
    let xp=null, dxp=0, tp=null;
    const a=(c,dt)=>{ const r=2*Math.PI*c*dt; return r/(r+1); };
    return (x,t)=>{
      if(tp==null){ tp=t; xp=x; return x; }
      const dt=Math.max(1e-3,(t-tp)/1000);
      const dx=(x-xp)/dt, ad=a(dCut,dt); dxp=dxp+ad*(dx-dxp);
      const cut=minCut+beta*Math.abs(dxp), al=a(cut,dt), xf=xp+al*(x-xp);
      xp=xf; tp=t; return xf;
    };
  }
  const fAng=OneEuro(1.2,0.015,1.0), fVert=OneEuro(1.0,0.01,1.0),
        fCx=OneEuro(1.4,0.02,1.0), fCy=OneEuro(1.4,0.02,1.0),
        fPx=OneEuro(2.2,0.03,1.0), fPy=OneEuro(2.2,0.03,1.0);

  // ---------- الواجهة ----------
  const toggle = document.createElement('button');
  toggle.id='hc-toggle'; toggle.title='تحكّم اليد عبر الكاميرا'; toggle.textContent='✋';
  const panel = document.createElement('div'); panel.id='hc-panel';
  panel.innerHTML = '<canvas class="hc-cv" width="220" height="165"></canvas>'
    + '<div class="hc-st">التحكّم باليد متوقف</div>'
    + '<div class="hc-row"><div class="hc-chip">توجيه<b class="hc-steer">0</b></div>'
    + '<div class="hc-chip">غاز<b class="hc-thr">—</b></div>'
    + '<div class="hc-chip">كبح<b class="hc-brk">—</b></div></div>'
    + '<div class="hc-mode">—</div>'
    + '<div class="hc-ctrls"><label>حساسية<input type="range" class="hc-sens" min="0.5" max="2" step="0.1" value="1"></label>'
    + '<label><input type="checkbox" class="hc-inv">عكس التوجيه</label>'
    + '<button class="hc-cal" title="التقط وضع اليدين المحايد">معايرة</button></div>'
    + '<button class="hc-help" title="دليل الإيماءات">؟ دليل الإيماءات</button>';
  const cursor = document.createElement('div'); cursor.id='hc-cursor';
  const legend = document.createElement('div'); legend.id='hc-legend'; legend.style.display='none';
  legend.innerHTML = '<h4>دليل التحكّم بالكاميرا</h4>'
    + '<div class="hc-lg"><b>القيادة — يَدان على المقود</b>'
    + '<span>إمالة المقود ← توجيه يمين/يسار</span>'
    + '<span>ارفع يديك ← غاز · ارفعهما أعلى ← نيترو</span>'
    + '<span>اخفض يديك ← كبح / رجوع</span>'
    + '<span>اقبض يديك معاً ← فرملة يد</span></div>'
    + '<div class="hc-lg"><b>الأوامر — يد واحدة في الهواء</b>'
    + '<span>☝️ إصبع واحد ← المهام</span>'
    + '<span>✌️ إصبعان ← الخريطة</span>'
    + '<span>🤟 ثلاثة ← الكراج</span>'
    + '<span>🖐️ كفّ مفتوح ← قائمة/إيقاف</span>'
    + '<span>✊ قبضة ← استرداد السيارة</span>'
    + '<span>👍 إبهام ← بوق</span></div>'
    + '<div class="hc-lg"><b>داخل القوائم</b>'
    + '<span>السبّابة ← تحريك المؤشّر</span>'
    + '<span>قَرصة (إبهام+سبّابة) ← نقر/اختيار</span>'
    + '<span>كفّ مفتوح ← إغلاق القائمة</span></div>'
    + '<button class="hc-lg-close">إغلاق</button>';
  document.body.appendChild(panel); document.body.appendChild(toggle);
  document.body.appendChild(cursor); document.body.appendChild(legend);

  const cv=panel.querySelector('.hc-cv'), ctx=cv.getContext('2d');
  const stEl=panel.querySelector('.hc-st'), steerEl=panel.querySelector('.hc-steer'),
        thrEl=panel.querySelector('.hc-thr'), brkEl=panel.querySelector('.hc-brk'),
        modeEl=panel.querySelector('.hc-mode');
  panel.querySelector('.hc-sens').oninput=(e)=>{ PROFILE.sensitivity=+e.target.value; };
  panel.querySelector('.hc-inv').onchange=(e)=>{ PROFILE.invertSteer=e.target.checked; };
  panel.querySelector('.hc-cal').onclick=()=>{ calibrateNow=true; stEl.textContent='أمسك المقود بثبات… جارِ المعايرة'; };
  panel.querySelector('.hc-help').onclick=()=>{ legend.style.display='block'; };
  legend.querySelector('.hc-lg-close').onclick=()=>{ legend.style.display='none'; };
  toggle.onclick=async()=>{ if(running) stop(); else await start(); };
  let calibrateNow=false, calSamples=[];

  // ---------- إرسال المفاتيح ----------
  // الهدف: عنصر القائمة النشط إن وُجد، وإلا جسم الصفحة (ليس window — لأن window.matches غير معرّف فيتعطّل مُعالج اللعبة).
  function evtTarget(){
    const dlg=document.querySelector('.game-panel, [role="dialog"]');
    if(dlg) return document.activeElement && dlg.contains(document.activeElement) ? document.activeElement : dlg;
    return document.body || document.documentElement;
  }
  function kd(key){ if(held.has(key))return; held.add(key);
    evtTarget().dispatchEvent(new KeyboardEvent('keydown',{key:DISP[key]||key,code:CODE[key]||'',bubbles:true,cancelable:true})); }
  function ku(key){ if(!held.has(key))return; held.delete(key);
    evtTarget().dispatchEvent(new KeyboardEvent('keyup',{key:DISP[key]||key,code:CODE[key]||'',bubbles:true,cancelable:true})); }
  function setKey(key,on){ if(on) kd(key); else ku(key); }
  function tap(key){ // ضغطة مفردة
    const t=evtTarget();
    t.dispatchEvent(new KeyboardEvent('keydown',{key:DISP[key]||key,code:CODE[key]||'',bubbles:true,cancelable:true}));
    setTimeout(()=>t.dispatchEvent(new KeyboardEvent('keyup',{key:DISP[key]||key,code:CODE[key]||'',bubbles:true,cancelable:true})),40);
  }
  function releaseAll(){ [...held].forEach(ku); }

  // ---------- النموذج والكاميرا ----------
  async function loadModel(){
    const base=document.baseURI;
    const mod=await import(new URL(TV+'vision_bundle.mjs',base).href);
    const { HandLandmarker, FilesetResolver }=mod;
    const fileset=await FilesetResolver.forVisionTasks(new URL(TV+'wasm',base).href);
    const opts=(del)=>({baseOptions:{modelAssetPath:new URL(TV+'hand_landmarker.task',base).href,delegate:del},
      numHands:2,runningMode:'VIDEO',minHandDetectionConfidence:0.5,minHandPresenceConfidence:0.5,minTrackingConfidence:0.5});
    try{ landmarker=await HandLandmarker.createFromOptions(fileset,opts('GPU')); }
    catch(e){ landmarker=await HandLandmarker.createFromOptions(fileset,opts('CPU')); }
  }
  async function openStream(){
    if(stream){ stream.getTracks().forEach(t=>t.stop()); stream=null; }
    const vc=deviceId?{deviceId:{exact:deviceId},width:{ideal:640},height:{ideal:480}}
                     :{facingMode:'user',width:{ideal:640},height:{ideal:480}};
    stream=await navigator.mediaDevices.getUserMedia({audio:false,video:vc});
    if(!video){ video=document.createElement('video'); video.playsInline=true; video.muted=true; video.autoplay=true; }
    video.srcObject=stream; await video.play().catch(()=>{});
    const t0=performance.now(); while(video.videoWidth===0 && performance.now()-t0<3000){ await new Promise(r=>setTimeout(r,50)); }
  }
  async function start(){
    if(running)return; stEl.textContent='جارِ تحميل متتبّع اليد…'; panel.classList.add('show');
    try{ if(!landmarker) await loadModel(); await openStream(); running=true; swStart=performance.now();
      toggle.classList.add('on'); stEl.textContent='أظهر يديك — أمسك المقود'; pump();
    }catch(e){ stEl.textContent='تعذّر تشغيل الكاميرا: '+(e&&e.name==='NotAllowedError'?'الإذن مرفوض':(e&&e.message||e)); toggle.classList.remove('on'); }
  }
  function stop(){ running=false; cancelAnimationFrame(raf); releaseAll(); cursor.style.display='none';
    if(stream){ stream.getTracks().forEach(t=>t.stop()); stream=null; } if(video) video.srcObject=null;
    toggle.classList.remove('on'); panel.classList.remove('show'); }

  // ---------- حساب اليد ----------
  function computeHand(lms){
    const cx=1-(lms[0].x+lms[5].x+lms[17].x)/3, cy=(lms[0].y+lms[5].y+lms[17].y)/3;
    const d=(a,b)=>Math.hypot(lms[a].x-lms[b].x, lms[a].y-lms[b].y);
    const palm=Math.max(1e-4,(d(0,5)+d(0,17)+d(5,17))/3);
    // أصابع ممدودة: الطرف أبعد عن المعصم من مفصل PIP
    const tips=[8,12,16,20], pips=[6,10,14,18]; let up=0, bits=0;
    for(let i=0;i<4;i++){ const ext=d(tips[i],0) > d(pips[i],0)*1.12; if(ext){ up++; bits|=(1<<i); } }
    const thumb = d(4,0) > d(2,0)*1.08; // إبهام ممدود
    // قَرصة: طرف الإبهام قرب طرف السبّابة
    const pinch = d(4,8) < palm*0.55;
    // السبّابة في إحداثيات الشاشة (معكوسة أفقياً)
    const ix=1-lms[8].x, iy=lms[8].y;
    return { cx, cy, up, bits, thumb, pinch, ix, iy, isFist: up===0 && !thumb, lms };
  }

  let lastTs=-1;
  function pump(){
    if(!running||!video)return;
    if(landmarker && video.readyState>=2 && video.videoWidth>0){
      let ts=performance.now(); if(ts<=lastTs)ts=lastTs+1; lastTs=ts;
      try{ const r=landmarker.detectForVideo(video,ts); onResults((r&&r.landmarks)||[], ts); }catch(e){}
    }
    raf=requestAnimationFrame(pump);
  }

  function menuOpen(){ return !!document.querySelector('.game-panel, [role="dialog"], .panel-backdrop'); }

  function onResults(raw, ts){
    const hs=raw.map(computeHand); hintHands=hs;

    // ===== وضع القائمة: مؤشّر + قَرصة =====
    if(menuOpen()){
      mode='menu'; releaseDrive();
      handleMenu(hs, ts);
      updateHud(0,false,false,'قائمة');
      return;
    }
    cursor.style.display='none';

    if(hs.length>=2){ mode='drive'; driveTwoHands(hs, ts); }
    else if(hs.length===1){ mode='command'; commandOneHand(hs[0], ts); }
    else { mode='idle'; releaseDrive(); cmdActive=null; cmdFired=false; updateHud(0,false,false,'أظهر يديك'); }
    draw();
  }

  function releaseDrive(){ ['left','right','fwd','back','nitro','hand'].forEach(k=>ku(KEY[k])); }

  // ===== القيادة بيَدين =====
  function driveTwoHands(hs, ts){
    cmdActive=null; cmdFired=false;
    const s2=[...hs].sort((a,b)=>a.cx-b.cx), L=s2[0], R=s2[1];
    let angle=fAng(Math.atan2(R.cy-L.cy,R.cx-L.cx)*180/Math.PI, ts);
    const midY=(L.cy+R.cy)/2;
    // معايرة المحايد
    if(calibrateNow){ calSamples.push(midY); if(calSamples.length>=18){ PROFILE.centerY=calSamples.reduce((a,b)=>a+b,0)/calSamples.length; calSamples=[]; calibrateNow=false; stEl.textContent='تمّت المعايرة ✓'; } }
    else if(PROFILE.adapt && Math.abs(angle)<6){ PROFILE.centerY=PROFILE.centerY*0.995 + midY*0.005; }
    let steer=angle/PROFILE.steerDegMax;
    if(PROFILE.invertSteer) steer=-steer;
    steer=Math.max(-1,Math.min(1,steer*PROFILE.sensitivity));
    const vert=fVert(midY-PROFILE.centerY, ts);

    // التوجيه PWM
    const mag=Math.abs(steer), dz=PROFILE.deadzone;
    const duty = mag>dz ? Math.min(1,(mag-dz)/(1-dz)) : 0;
    const now=performance.now(); let el=now-swStart; if(el>=SW){ swStart=now; el=0; }
    const steerDown = duty>0 && (el < duty*SW);
    setKey(KEY.left,  steerDown && steer<0);
    setKey(KEY.right, steerDown && steer>0);

    // الغاز/الكبح/النيترو (مناطق بهيستيريزيس)
    let fwd=false, back=false, nitro=false;
    if(vert < PROFILE.boostVert){ fwd=true; nitro=true; }
    else if(vert < PROFILE.gasVert){ fwd=true; }
    else if(vert > PROFILE.brakeVert){ back=true; }
    else { fwd=PROFILE.neutralCoast; } // محايد: زحف لطيف أو توقّف
    setKey(KEY.fwd,fwd); setKey(KEY.back,back); setKey(KEY.nitro,nitro);

    // قبضتان = فرملة يد
    setKey(KEY.hand, L.isFist && R.isFist);
    updateHud(steer, fwd, back, nitro?'نيترو ●●':'يدان ●●');
  }

  // ===== الأوامر بيد واحدة =====
  // الإيماءات تُطلق مرّة واحدة بعد ثباتها ~450مللي، ويجب رفع اليد (أو لا يد) بين أمرين.
  function commandOneHand(h, ts){
    releaseDrive();
    let g=null;
    if(h.up===0 && h.thumb) g='thumb';       // إبهام فقط = بوق
    else if(h.up===0) g='fist';              // قبضة = استرداد
    else if(h.up>=5 || (h.up>=4 && h.thumb)) g='palm'; // كفّ = قائمة/إيقاف
    else if(h.up===1 && (h.bits&1)) g='one'; // سبّابة = مهام
    else if(h.up===2 && (h.bits&3)===3) g='two'; // سبّابة+وسطى = خريطة
    else if(h.up===3) g='three';             // ثلاثة = كراج

    if(g!==cmdActive){ cmdActive=g; cmdSince=ts; cmdFired=false; }
    let label='يد واحدة';
    if(g){
      const ok = (ts-cmdSince)>=450 && !cmdFired;
      label = {thumb:'بوق 👍',fist:'استرداد ✊',palm:'قائمة 🖐️',one:'المهام ☝️',two:'الخريطة ✌️',three:'الكراج 🤟'}[g] + (cmdFired?' ✓':' …');
      if(ok){ cmdFired=true;
        if(g==='thumb') tap('h');
        else if(g==='fist') tap('r');
        else if(g==='palm') tap('escape');
        else if(g==='one') tap('j');
        else if(g==='two') tap('m');
        else if(g==='three') tap('g');
      }
    }
    updateHud(0,false,false,label);
  }

  // ===== وضع القائمة: مؤشّر + قَرصة =====
  function handleMenu(hs, ts){
    if(!hs.length){ cursor.style.display='none'; return; }
    // اختر اليد الأبرز (أكبر كفّ)
    const h=hs[0];
    // كفّ مفتوح = إغلاق القائمة
    if(h.up>=5 || (h.up>=4 && h.thumb)){ if((ts-lastClick)>700){ tap('escape'); lastClick=ts; } cursor.style.display='none'; return; }
    const px=fPx(h.ix,ts), py=fPy(h.iy,ts);
    curX=px; curY=py;
    const sx=px*window.innerWidth, sy=py*window.innerHeight;
    cursor.style.display='block'; cursor.style.left=sx+'px'; cursor.style.top=sy+'px';
    const nowPinch=h.pinch; cursor.classList.toggle('pinch',nowPinch);
    if(nowPinch && !pinching && (ts-lastClick)>350){ clickAt(sx,sy); lastClick=ts; }
    pinching=nowPinch;
  }
  function clickAt(x,y){
    cursor.style.pointerEvents='none';
    const el=document.elementFromPoint(x,y); if(!el)return;
    const opt={bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:1,pointerType:'touch',button:0,isPrimary:true};
    el.dispatchEvent(new PointerEvent('pointerdown',opt));
    el.dispatchEvent(new MouseEvent('mousedown',opt));
    el.dispatchEvent(new PointerEvent('pointerup',opt));
    el.dispatchEvent(new MouseEvent('mouseup',opt));
    el.dispatchEvent(new MouseEvent('click',opt));
    if(typeof el.focus==='function'){ try{el.focus();}catch(e){} }
    cursor.classList.add('flash'); setTimeout(()=>cursor.classList.remove('flash'),180);
  }

  function updateHud(steer, fwd, back, label){
    const mag=Math.round(Math.abs(steer)*100);
    steerEl.textContent=(steer>0.08?'يمين ':steer<-0.08?'يسار ':'')+mag;
    thrEl.textContent = fwd?'●':'—';
    brkEl.textContent = back?'●':'—';
    modeEl.textContent = (mode==='drive'?'🚗 قيادة':mode==='command'?'✋ أوامر':mode==='menu'?'📋 قائمة':'⏸️ خمول')+' — '+label;
    stEl.textContent = label;
  }

  function draw(){
    const W=cv.width,H=cv.height; ctx.clearRect(0,0,W,H);
    if(video&&video.videoWidth>0){ ctx.save(); ctx.translate(W,0); ctx.scale(-1,1); try{ctx.drawImage(video,0,0,W,H);}catch(e){} ctx.restore();
      ctx.fillStyle='rgba(6,11,20,0.32)'; ctx.fillRect(0,0,W,H); }
    const firing=mode==='drive';
    const accent=firing?'#ffcf4a':'#9fd4ff';
    for(const hand of hintHands){
      ctx.strokeStyle=firing?'rgba(255,207,74,.9)':'rgba(159,212,255,.85)'; ctx.lineWidth=2;
      for(const [a,b] of CONN){ const la=hand.lms[a],lb=hand.lms[b]; ctx.beginPath(); ctx.moveTo((1-la.x)*W,la.y*H); ctx.lineTo((1-lb.x)*W,lb.y*H); ctx.stroke(); }
    }
    if(hintHands.length>=2){
      const sr=[...hintHands].sort((a,b)=>a.cx-b.cx),L=sr[0],R=sr[1];
      const Lx=L.cx*W,Ly=L.cy*H,Rx=R.cx*W,Ry=R.cy*H,mx=(Lx+Rx)/2,my=(Ly+Ry)/2;
      const rad=Math.max(16,Math.hypot(Rx-Lx,Ry-Ly)/2),ang=Math.atan2(Ry-Ly,Rx-Lx);
      ctx.save(); ctx.translate(mx,my); ctx.rotate(ang); ctx.strokeStyle=accent; ctx.lineWidth=2.5; ctx.shadowColor=accent; ctx.shadowBlur=8;
      ctx.beginPath(); ctx.arc(0,0,rad,0,6.28); ctx.stroke(); ctx.shadowBlur=0; ctx.beginPath(); ctx.moveTo(-rad,0); ctx.lineTo(rad,0); ctx.stroke(); ctx.restore();
    }
  }

  // تحميل ملف شخصي خارجي إن وُجد
  fetch('./handprofile.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(p=>{ if(p&&typeof p==='object') Object.assign(PROFILE,p); }).catch(()=>{});
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) releaseAll(); });

  // ---------- اختبار الإشعال المؤقّت ----------
  if(SELFTEST){
    setTimeout(()=>{
      try{
        const t=document.body;
        t.dispatchEvent(new KeyboardEvent('keydown',{key:'w',code:'KeyW',bubbles:true,cancelable:true}));
        stEl.textContent='SELFTEST: دفعة W مُرسَلة'; panel.classList.add('show');
        setTimeout(()=>{ t.dispatchEvent(new KeyboardEvent('keyup',{key:'w',code:'KeyW',bubbles:true,cancelable:true})); }, 1600);
      }catch(e){ stEl.textContent='SELFTEST error: '+e; }
    }, 2500);
  }
})();
