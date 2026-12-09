/* ديوان نوما — الفلك الشعري (Three.js). A faithful port of the native Android OpenGL engine:
   360° sky dome, twinkle starfield, holo-fresnel gems, central 5/7 astrolabe, constellation spine,
   chapter orbital rings, corona halos, and rhyme/meter/5·7/chapter beam constellations. */
'use strict';

/* ---- exact palette (Color.kt) ---- */
const CHAPTER_ACCENTS = [
  0xE7C873,0x8FB6FF,0xB98CFF,0xFF8A7A,0xFF9FC6,0x7FE0C6,0x9DE07F,
  0x7AD1FF,0xF4C24E,0xCBA6FF,0xFF4D6D,0xFF7A95,0x7A8CFF,0x6FE0A0
];
function meterColorHex(m){
  if(!m) return 0x8BE0B0;
  if(m.indexOf('المجد السرمدي')!==-1 || m.indexOf('المجد السَّرمَدي')!==-1) return 0xFF4D6D;
  if(m.indexOf('نثر')===0 || m.indexOf('نَثر')===0) return 0x7A8CFF;
  if(m.indexOf('عامّي')!==-1 || m.indexOf('عامي')!==-1 || m.indexOf('العاميّة')!==-1) return 0x6FE0A0;
  if(m.indexOf('الكامل')===0 || m.indexOf('مجزوء الكامل')!==-1) return 0xE7C873;
  if(m.indexOf('البسيط')===0) return 0x6FB0FF;
  if(m.indexOf('نظم')===0) return 0xC9B6FF;
  if(m.indexOf('الوافر')===0 || m.indexOf('مجزوء الوافر')!==-1) return 0xFF9F6F;
  if(m.indexOf('المتقارب')===0) return 0x7FE0C6;
  if(m.indexOf('المتدار')===0 || m.indexOf('الخَبَب')===0 || m.indexOf('الخبب')===0) return 0xFFD36F;
  if(m.indexOf('الطويل')===0) return 0x9DB4FF;
  return 0x8BE0B0;
}
function famName(m){
  m=m||'';
  if(m.indexOf('المجد السرمدي')!==-1) return 'المجد السرمدي';
  if(m.indexOf('نثر')===0) return 'نثر';
  if(m.indexOf('عامي')!==-1||m.indexOf('عامّي')!==-1||m.indexOf('العاميّة')!==-1) return 'عامي';
  if(m.indexOf('نظم')===0||m.indexOf('تفعيل')!==-1||m.indexOf('حرّ')!==-1) return 'تفعيلي';
  if(m.indexOf('البسيط')===0) return 'البسيط';
  return 'الكامل';
}
function arNum(n){ return String(n); }
function getData(){ try{ if(window.NoumaBridge&&window.NoumaBridge.getDiwanJson) return JSON.parse(window.NoumaBridge.getDiwanJson()); }catch(e){} return null; }

let scene,camera,renderer,controls,raycaster,pointer,clock;
let diwan=null, skyMesh=null, starPoints=null;
let poemNodes=[], chapterNodes=[], gemMats=[];
let astro={}, chapterRings=[], spineLine=null, coronaSprites=[], coreHalo=null;
let laserLine=null, laserIdx=[];
let paused=false, labelsOn=true, orbitsOn=true, autoRot=true;
let curTab='rhyme', activeBeam=null;      // {type, key}
let selected=null, elapsed=0, orbitTime=0;

/* ================= shaders (ported from ShaderLibrary.kt) ================= */
const GEM_VERT = `
varying vec3 vWorldPos; varying vec3 vWorldNormal;
void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vWorldPos=wp.xyz;
  vWorldNormal=normalize((modelMatrix*vec4(normal,0.0)).xyz);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const GEM_FRAG = `
precision mediump float; uniform vec3 uColor; uniform float uAlpha; uniform float uTime; uniform float uEmissive;
varying vec3 vWorldPos; varying vec3 vWorldNormal;
void main(){
  vec3 N=normalize(vWorldNormal); vec3 V=normalize(cameraPosition-vWorldPos);
  vec3 L1=normalize(vec3(0.45,0.85,0.55)); vec3 L2=normalize(-vWorldPos+vec3(0.001));
  float d1=max(dot(N,L1),0.0); float d2=max(dot(N,L2),0.0)*0.45;
  vec3 H=normalize(L1+V); float spec=pow(max(dot(N,H),0.0),28.0);
  float fres=pow(1.0-max(dot(N,V),0.0),2.4);
  float plasma=0.92+0.08*sin(uTime*3.2+vWorldPos.x*0.25+vWorldPos.y*0.25);
  vec3 base=uColor*(0.42+d1*0.65+d2)*plasma;
  vec3 rim=mix(uColor,vec3(1.0,0.96,0.84),0.55)*fres*(0.85+uEmissive*0.65);
  vec3 cg=uColor*uEmissive*0.55;
  vec3 col=base+rim+cg+vec3(1.0,0.97,0.90)*spec*0.55;
  gl_FragColor=vec4(col,uAlpha); }`;
const LINE_VERT = `
attribute float aProgress; varying float vP;
void main(){ vP=aProgress; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const LINE_FRAG = `
precision mediump float; uniform vec3 uColor; uniform float uAlpha; uniform float uTime; uniform float uPulse;
varying float vP;
void main(){ float wave=0.5+0.5*sin(vP*18.0-uTime*5.2); float packet=pow(wave,4.0);
  vec3 glow=mix(uColor,vec3(1.0,0.96,0.80),packet*uPulse*0.65);
  float a=uAlpha*(0.68+0.32*packet*uPulse); gl_FragColor=vec4(glow,a); }`;
const STAR_VERT = `
uniform float uTime; uniform float uPointScale;
attribute float aSize; attribute float aPhase; attribute vec3 aColor;
varying vec3 vColor; varying float vTw;
void main(){ vColor=aColor; vTw=0.65+0.35*sin(uTime*1.9+aPhase);
  vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv;
  float dist=max(-mv.z,12.0); gl_PointSize=clamp((aSize*uPointScale)/(dist*0.0042+0.55),1.5,22.0); }`;
const STAR_FRAG = `
precision mediump float; varying vec3 vColor; varying float vTw;
void main(){ vec2 c=gl_PointCoord-vec2(0.5); float d=length(c); if(d>0.5) discard;
  float core=smoothstep(0.5,0.05,d); float sp=pow(core,2.1);
  vec3 col=mix(vColor,vec3(1.0,0.99,0.95),sp*0.55); gl_FragColor=vec4(col,sp*vTw); }`;

function gemMat(hex,emis){
  const m=new THREE.ShaderMaterial({uniforms:{uColor:{value:new THREE.Color(hex)},uAlpha:{value:1},uTime:{value:0},uEmissive:{value:emis}},
    vertexShader:GEM_VERT,fragmentShader:GEM_FRAG,transparent:true});
  gemMats.push(m); return m;
}
function lineMat(hex,alpha,pulse){
  return new THREE.ShaderMaterial({uniforms:{uColor:{value:new THREE.Color(hex)},uAlpha:{value:alpha},uTime:{value:0},uPulse:{value:pulse}},
    vertexShader:LINE_VERT,fragmentShader:LINE_FRAG,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
}

/* smooth icosphere (normals = normalized position, like the native icosphere) */
function smoothIco(detail){
  const g=new THREE.IcosahedronGeometry(1,detail), p=g.attributes.position, n=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.hypot(x,y,z)||1; n[i*3]=x/l;n[i*3+1]=y/l;n[i*3+2]=z/l; }
  g.setAttribute('normal',new THREE.BufferAttribute(n,3)); return g;
}
function ringGeom(seg){
  const pos=new Float32Array((seg+1)*3), pr=new Float32Array(seg+1);
  for(let i=0;i<=seg;i++){ const a=i/seg*Math.PI*2; pos[i*3]=Math.cos(a); pos[i*3+1]=0; pos[i*3+2]=Math.sin(a); pr[i]=i/seg; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('aProgress',new THREE.BufferAttribute(pr,1)); return g;
}
function octagramGeom(){ // two squares (0,90,180,270,0)+(45..)
  const angs=[0,90,180,270,0, 45,135,225,315,45], pos=new Float32Array(10*3), pr=new Float32Array(10);
  angs.forEach((d,i)=>{ const r=d*Math.PI/180; pos[i*3]=Math.cos(r); pos[i*3+1]=0; pos[i*3+2]=Math.sin(r); pr[i]=i/9; });
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('aProgress',new THREE.BufferAttribute(pr,1)); return g;
}
function coronaTex(){
  const cv=document.createElement('canvas'); cv.width=cv.height=128; const x=cv.getContext('2d');
  const g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(0.22,'rgba(255,250,240,0.70)');
  g.addColorStop(0.56,'rgba(255,240,210,0.25)'); g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g; x.fillRect(0,0,128,128); const t=new THREE.CanvasTexture(cv); return t;
}
let CORONA=null;

/* label card sprite (title + "N قصيدة" + accent border) */
function labelSprite(title, sub, accent){
  const pad=34, cv=document.createElement('canvas'), x=cv.getContext('2d');
  x.font='44px Aref, Amiri, serif'; const tw=x.measureText(title).width;
  x.font='24px Amiri, serif'; const sw=x.measureText(sub).width;
  const W=Math.min(Math.max(tw,sw)+pad*2,960), H=112; cv.width=W; cv.height=H;
  const c=cv.getContext('2d');
  c.fillStyle='rgba(8,12,32,0.48)'; roundRect(c,6,8,W-12,H-16,26); c.fill();
  c.strokeStyle='#'+((accent)>>>0).toString(16).padStart(6,'0'); c.globalAlpha=0.47; c.lineWidth=2.2; roundRect(c,6,8,W-12,H-16,26); c.stroke(); c.globalAlpha=1;
  c.textAlign='center'; c.shadowColor='rgba(3,5,16,0.92)'; c.shadowBlur=10;
  c.font='44px Aref, Amiri, serif'; c.fillStyle='#'+((accent)>>>0).toString(16).padStart(6,'0'); c.fillText(title,W/2,54);
  c.font='24px Amiri, serif'; c.fillStyle='rgba(226,234,255,0.85)'; c.shadowBlur=6; c.fillText(sub,W/2,90);
  const tex=new THREE.CanvasTexture(cv); tex.minFilter=THREE.LinearFilter;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  sp.scale.set(11.5*(W/H),11.5,1); return sp;
}
function roundRect(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }

/* ================= scene ================= */
function initScene(){
  scene=new THREE.Scene();
  scene.fog=new THREE.FogExp2(0x05060f,0.0017);
  camera=new THREE.PerspectiveCamera(52, innerWidth/innerHeight, 1, 2200);
  camera.position.set(0,66,250);
  renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight);
  renderer.setClearColor(0x04060f,1);
  controls=new THREE.OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true; controls.dampingFactor=0.09; controls.rotateSpeed=0.55; controls.zoomSpeed=0.9;
  controls.enablePan=false; controls.autoRotate=true; controls.autoRotateSpeed=0.34; controls.minDistance=36; controls.maxDistance=480;
  raycaster=new THREE.Raycaster(); pointer=new THREE.Vector2(); clock=new THREE.Clock();
  CORONA=coronaTex();
  addSky(); addStarfield(); addAstrolabe();
}

function addSky(){
  const tex=new THREE.TextureLoader().load(window.__COSMOS||'cosmos360.jpg');
  tex.wrapS=THREE.RepeatWrapping; tex.repeat.x=-1;   // mirror like the native u=1-u
  const g=new THREE.SphereGeometry(960,48,32);
  const m=new THREE.MeshBasicMaterial({map:tex,side:THREE.BackSide,color:new THREE.Color(0.78,0.78,0.78),depthWrite:false,fog:false});
  skyMesh=new THREE.Mesh(g,m); scene.add(skyMesh);
}

function addStarfield(){
  const N=2600, pos=new Float32Array(N*3), col=new Float32Array(N*3), sz=new Float32Array(N), ph=new Float32Array(N);
  const pal=[[0.75,0.84,1.0],[0.98,0.88,0.65],[0.65,0.88,1.0],[0.84,0.76,1.0],[1.0,0.62,0.72]];
  let s=5757; const rnd=()=>{ s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff; };
  for(let i=0;i<N;i++){ const r=420+rnd()*480, th=rnd()*Math.PI*2, phi=Math.acos(2*rnd()-1), sp=Math.sin(phi);
    pos[i*3]=r*sp*Math.cos(th); pos[i*3+1]=r*Math.cos(phi); pos[i*3+2]=r*sp*Math.sin(th);
    const c=pal[(rnd()*pal.length)|0]; col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];
    sz[i]=1.6+rnd()*3.8; ph[i]=rnd()*6.283; }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('aColor',new THREE.BufferAttribute(col,3));
  g.setAttribute('aSize',new THREE.BufferAttribute(sz,1)); g.setAttribute('aPhase',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({uniforms:{uTime:{value:0},uPointScale:{value:innerHeight*0.0042}},
    vertexShader:STAR_VERT,fragmentShader:STAR_FRAG,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
  starPoints=new THREE.Points(g,m); starPoints.frustumCulled=false; scene.add(starPoints);
}

function addAstrolabe(){
  const rg=ringGeom(64);
  astro.r1=new THREE.LineLoop(rg,lineMat(0xE8C773,0.42,0.9)); astro.r1.scale.setScalar(34);
  astro.r2=new THREE.LineLoop(rg,lineMat(0x5CE1E6,0.38,0.9)); astro.r2.scale.setScalar(25);
  astro.r3=new THREE.LineLoop(rg,lineMat(0xFF4D6E,0.48,0.9)); astro.r3.scale.setScalar(16);
  const og=octagramGeom();
  astro.star1=new THREE.Line(og,lineMat(0xF7E094,0.52,0.9));
  astro.star1.geometry.setDrawRange(0,5);
  astro.star2=new THREE.Line(og.clone(),lineMat(0xF7E094,0.52,0.9));
  astro.star2.geometry.setDrawRange(5,5);
  astro.star1.scale.setScalar(22); astro.star2.scale.setScalar(22);
  [astro.r1,astro.r2,astro.r3,astro.star1,astro.star2].forEach(o=>scene.add(o));
  // central singularity gem
  astro.core=new THREE.Mesh(smoothIco(2),gemMat(0xF5D780,1.15)); astro.core.scale.setScalar(4.2); scene.add(astro.core);
  // core corona
  coreHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:CORONA,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:new THREE.Color(0.96,0.80,0.45),opacity:0.55}));
  coreHalo.scale.setScalar(68); scene.add(coreHalo);
}

function buildDiwan(){
  const chapters=diwan.chapters, rc=132, N=chapters.length, off=2/N, ga=Math.PI*(3-Math.sqrt(5));
  let s=202657; const rnd=()=>{ s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff; };
  const chSphere=smoothIco(2), pmSphere=smoothIco(1), rg=ringGeom(64);
  const spinePos=[];
  chapters.forEach((chap,ci)=>{
    const y=ci*off-1+off/2, r=Math.sqrt(Math.max(0,1-y*y)), phi=ci*ga;
    const cx=Math.cos(phi)*r*rc, cy=y*rc, cz=Math.sin(phi)*r*rc;
    const accent=CHAPTER_ACCENTS[ci%CHAPTER_ACCENTS.length];
    spinePos.push(cx,cy,cz);
    // core gem
    const core=new THREE.Mesh(chSphere,gemMat(accent,0.85)); core.position.set(cx,cy,cz); core.scale.setScalar(5.2);
    scene.add(core);
    // corona
    const hc=new THREE.Color(((accent>>16)&255)/255,((accent>>8)&255)/255,(accent&255)/255);
    const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:CORONA,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:hc,opacity:0.62}));
    halo.position.set(cx,cy,cz); halo.scale.setScalar(62); scene.add(halo); coronaSprites.push({sp:halo,base:62,ph:ci});
    // label
    const lbl=labelSprite(chap.title, chap.poems.length+' قصيدة', accent); lbl.position.set(cx,cy+12.8,cz); scene.add(lbl);
    // orbital rings (inner 14 + outer 26)
    const tiltX=(-35+rnd()*70), tiltZ=(-35+rnd()*70);
    const ri=new THREE.LineLoop(rg,lineMat(accent,0.20,0.45)); ri.position.set(cx,cy,cz); ri.scale.setScalar(14);
    const ro=new THREE.LineLoop(rg,lineMat(accent,0.13,0.45)); ro.position.set(cx,cy,cz); ro.scale.setScalar(26);
    scene.add(ri); scene.add(ro);
    chapterRings.push({ri,ro,tiltX,tiltZ,ci});
    const chNode={ci,cx,cy,cz,core,accent}; chapterNodes.push(chNode);
    // poems
    chap.poems.forEach((poem,pi)=>{
      const hex=meterColorHex(poem.meter);
      const orbitR=13+(pi%9)*2.35+rnd()*2.8;
      const b=basis(rnd), dir=rnd()<0.5?1:-1;
      const mesh=new THREE.Mesh(pmSphere,gemMat(hex,0.65));
      const baseScale=1.15+rnd()*0.55; mesh.scale.setScalar(baseScale);
      scene.add(mesh);
      const node={ci,pi,meter:poem.meter||'',rhyme:poem.rhyme,five:poem.fiveSeven?poem.fiveSeven.five:-1,seven:poem.fiveSeven?poem.fiveSeven.seven:-1,
        cx,cy,cz,R:orbitR,ux:b[0],uy:b[1],uz:b[2],vx:b[3],vy:b[4],vz:b[5],phase:rnd()*6.283,speed:(0.14+rnd()*0.22)*dir,
        baseScale,hex,mesh,sarmad:(poem.meter||'').indexOf('المجد السرمدي')!==-1,x:cx,y:cy,z:cz};
      poemNodes.push(node);
      if(node.sarmad){ const h=new THREE.Sprite(new THREE.SpriteMaterial({map:CORONA,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:new THREE.Color(1,0.30,0.43),opacity:0.56})); h.scale.setScalar(16); scene.add(h); node.halo=h; }
    });
  });
  // spine
  const sp=new Float32Array(spinePos), spr=new Float32Array(chapters.length);
  for(let i=0;i<chapters.length;i++) spr[i]=i/Math.max(1,chapters.length-1);
  const sg=new THREE.BufferGeometry(); sg.setAttribute('position',new THREE.BufferAttribute(sp,3)); sg.setAttribute('aProgress',new THREE.BufferAttribute(spr,1));
  spineLine=new THREE.Line(sg,lineMat(0x8CA6FA,0.22,0.65)); scene.add(spineLine);
  updateOrbits();
}
function basis(rnd){
  let nx=rnd()*2-1,ny=rnd()*2-1,nz=rnd()*2-1; const nl=Math.hypot(nx,ny,nz)||1; nx/=nl;ny/=nl;nz/=nl;
  const ax=Math.abs(ny)>0.88?1:0, ay=Math.abs(ny)>0.88?0:1, az=0, dot=ax*nx+ay*ny+az*nz;
  let ux=ax-nx*dot,uy=ay-ny*dot,uz=az-nz*dot; const ul=Math.hypot(ux,uy,uz)||1; ux/=ul;uy/=ul;uz/=ul;
  const vx=ny*uz-nz*uy,vy=nz*ux-nx*uz,vz=nx*uy-ny*ux; return [ux,uy,uz,vx,vy,vz];
}
function updateOrbits(){
  const t=orbitTime;
  for(const p of poemNodes){ const a=p.phase+t*p.speed, ca=Math.cos(a)*p.R, sa=Math.sin(a)*p.R;
    p.x=p.cx+p.ux*ca+p.vx*sa; p.y=p.cy+p.uy*ca+p.vy*sa; p.z=p.cz+p.uz*ca+p.vz*sa;
    p.mesh.position.set(p.x,p.y,p.z); if(p.halo) p.halo.position.set(p.x,p.y,p.z); }
}

/* ================= HUD: legend + tabs + toolbar ================= */
function buildLegend(){
  document.querySelectorAll('#legend .lg').forEach(el=>{ el.onclick=()=>setBeam('family', el.getAttribute('data-fam'), el); });
}
function buildTabs(){
  document.querySelectorAll('#ftabs .ftab').forEach(t=>t.onclick=()=>{ document.querySelectorAll('#ftabs .ftab').forEach(x=>x.classList.remove('active')); t.classList.add('active'); curTab=t.getAttribute('data-tab'); buildChips(); });
  buildChips();
}
function chipEl(label,count,mono){ const e=document.createElement('div'); e.className='rpill'+(mono?' mp':''); e.innerHTML='<span>'+label+'</span>'+(count!=null?'<span class="cnt">'+arNum(count)+'</span>':''); return e; }
function buildChips(){
  const row=document.getElementById('chiprow'); row.innerHTML='';
  if(curTab==='rhyme'){ const c={}; poemNodes.forEach(p=>{const r=p.rhyme||'—'; if(r!=='—'&&r!=='')c[r]=(c[r]||0)+1;});
    Object.keys(c).sort((a,b)=>c[b]-c[a]).forEach(l=>{const e=chipEl(l,c[l]); e.onclick=()=>setBeam('rhyme',l,e); row.appendChild(e);}); }
  else if(curTab==='meter'){ const c={}; poemNodes.forEach(p=>{const k=p.meter||'—';c[k]=(c[k]||0)+1;});
    Object.keys(c).sort((a,b)=>c[b]-c[a]).forEach(m=>{const e=chipEl(m,c[m],true); e.onclick=()=>setBeam('meter',m,e); row.appendChild(e);}); }
  else if(curTab==='fp'){ const c={}; poemNodes.forEach(p=>{ if(p.five>=0){const k=p.five+'·'+p.seven; c[k]=(c[k]||0)+1;}});
    Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,24).forEach(k=>{const e=chipEl(k,c[k]); e.onclick=()=>setBeam('fp',k,e); row.appendChild(e);}); }
  else { diwan.chapters.forEach((ch,ci)=>{const e=chipEl((ci+1)+'. '+ch.title,ch.poems.length,true); e.onclick=()=>setBeam('chapter',ci,e); row.appendChild(e);}); }
}
function matchBeam(p){
  if(!activeBeam) return true;
  if(activeBeam.type==='rhyme') return p.rhyme===activeBeam.key;
  if(activeBeam.type==='meter') return p.meter===activeBeam.key;
  if(activeBeam.type==='family') return famName(p.meter)===activeBeam.key;
  if(activeBeam.type==='fp') return (p.five+'·'+p.seven)===activeBeam.key;
  if(activeBeam.type==='chapter') return p.ci===activeBeam.key;
  return true;
}
function setBeam(type,key,el){
  const same=activeBeam&&activeBeam.type===type&&String(activeBeam.key)===String(key);
  document.querySelectorAll('#chiprow .rpill.active,#legend .lg.solo').forEach(e=>e.classList.remove('active','solo'));
  document.querySelectorAll('#legend .lg').forEach(e=>e.classList.remove('off'));
  if(same){ activeBeam=null; applyBeam(); buildLaser(); setBanner(''); return; }
  activeBeam={type,key};
  if(el) el.classList.add(el.classList.contains('lg')?'solo':'active');
  if(type==='family'){ document.querySelectorAll('#legend .lg').forEach(e=>{ const on=e.getAttribute('data-fam')===key; e.classList.toggle('solo',on); e.classList.toggle('off',!on); }); }
  applyBeam();
  const famLabel={'الكامل':'الكامل','البسيط':'البسيط','تفعيلي':'تفعيليّ حرّ','المجد السرمدي':'المجد السرمدي','نثر':'نثر موزون','عامي':'عاميّة'};
  const labels={rhyme:'القافية «'+key+'»',meter:key,family:(famLabel[key]||key),fp:'بصمة 5/7: '+key,chapter:(typeof key==='number'?diwan.chapters[key].title:key)};
  const cnt=poemNodes.filter(matchBeam).length;
  setBanner(labels[type]+' — '+arNum(cnt)+' قصيدة');
  buildLaser();
}
function applyBeam(){
  const has=!!activeBeam;
  poemNodes.forEach(p=>{
    const sel = selected&&selected.ci===p.ci&&selected.pi===p.pi;
    const m=p.mesh.material.uniforms;
    if(sel){ m.uColor.value.setRGB(1,0.96,0.78); m.uEmissive.value=1.6; m.uAlpha.value=1; p.mesh.scale.setScalar(p.baseScale*2.2); }
    else if(has&&matchBeam(p)){ m.uColor.value.setRGB(1,0.92,0.66); m.uEmissive.value=1.25; m.uAlpha.value=1; p.mesh.scale.setScalar(p.baseScale*1.65); }
    else if(has){ m.uColor.value.setHex(p.hex); m.uEmissive.value=0.15; m.uAlpha.value=0.14; p.mesh.scale.setScalar(p.baseScale*0.58); }
    else { m.uColor.value.setHex(p.hex); m.uEmissive.value=0.65; m.uAlpha.value=0.94; p.mesh.scale.setScalar(p.baseScale); }
  });
}
function buildLaser(){
  if(laserLine){ scene.remove(laserLine); laserLine.geometry.dispose(); laserLine=null; }
  laserIdx=[];
  if(!activeBeam) return;
  poemNodes.forEach((p,i)=>{ if(matchBeam(p)) laserIdx.push(i); });
  if(laserIdx.length<2) return;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(laserIdx.length*3),3));
  g.setAttribute('aProgress',new THREE.BufferAttribute(new Float32Array(laserIdx.length),1));
  let col=0xFFDE70; if(activeBeam.type==='meter') col=meterColorHex(activeBeam.key); if(activeBeam.type==='chapter') col=CHAPTER_ACCENTS[activeBeam.key%CHAPTER_ACCENTS.length]; if(activeBeam.type==='fp') col=0x5CE1E6;
  laserLine=new THREE.Line(g,lineMat(col,0.82,1.0)); laserLine.frustumCulled=false; scene.add(laserLine);
}
function updateLaser(){
  if(!laserLine) return;
  const pos=laserLine.geometry.attributes.position.array, pr=laserLine.geometry.attributes.aProgress.array, n=laserIdx.length;
  for(let i=0;i<n;i++){ const p=poemNodes[laserIdx[i]]; pos[i*3]=p.x;pos[i*3+1]=p.y;pos[i*3+2]=p.z; pr[i]=i/Math.max(1,n-1); }
  laserLine.geometry.attributes.position.needsUpdate=true; laserLine.geometry.attributes.aProgress.needsUpdate=true;
}
function setBanner(msg){ const b=document.getElementById('banner'),t=document.getElementById('bannerTxt'); if(!b||!t)return; t.textContent=msg||''; b.style.display=msg?'flex':'none'; }

/* ================= selection card ================= */
function selectPoem(p){
  selected={ci:p.ci,pi:p.pi};
  const chap=diwan.chapters[p.ci], poem=chap.poems[p.pi];
  document.getElementById('iTitle').textContent=poem.title;
  document.getElementById('iChapter').textContent=(chap.numLabel||'')+' — '+chap.title;
  const chips=[];
  if(poem.meter) chips.push('<span class="chip m">'+poem.meter+'</span>');
  if(poem.rhyme) chips.push('<span class="chip">القافية: '+poem.rhyme+'</span>');
  if(poem.lineCount) chips.push('<span class="chip">'+arNum(poem.lineCount)+' سطراً</span>');
  if(poem.abjad!=null) chips.push('<span class="chip">الجُمّل: '+arNum(poem.abjad)+'</span>');
  if(poem.fiveSeven) chips.push('<span class="chip fp">بصمة 5/7: '+arNum(poem.fiveSeven.five)+'·'+arNum(poem.fiveSeven.seven)+' (جذر '+arNum(poem.fiveSeven.root)+')</span>');
  document.getElementById('iChips').innerHTML=chips.join('');
  document.getElementById('iRead').onclick=()=>{ if(window.NoumaBridge&&window.NoumaBridge.openPoem) window.NoumaBridge.openPoem(p.ci,p.pi); };
  document.getElementById('info').classList.add('show');
  applyBeam();
}
function clearSelection(){ selected=null; document.getElementById('info').classList.remove('show'); applyBeam(); }

/* ================= toolbar ================= */
function wireHud(){
  const sideMenus=['legend','filters','navbar','info','bannerWrap'];
  document.getElementById('btnRandom').onclick=()=>{ const p=poemNodes[(Math.random()*poemNodes.length)|0]; controls.target.set(p.x,p.y,p.z); selectPoem(p); };
  document.getElementById('btnOrbit').onclick=(e)=>{ paused=!paused; e.currentTarget.classList.toggle('on',paused);
    e.currentTarget.querySelector('svg').innerHTML=paused?'<path d="M7 5l12 7-12 7V5z"/>':'<rect x="7" y="6" width="3.4" height="12" rx="1"/><rect x="13.6" y="6" width="3.4" height="12" rx="1"/>'; };
  document.getElementById('btnLayers').onclick=(e)=>{ const pop=document.getElementById('layerPop'); const show=pop.classList.toggle('show'); e.currentTarget.classList.toggle('on',show); };
  document.getElementById('btnFocus').onclick=()=>{ controls.target.set(0,0,0); camera.position.set(0,66,250); clearSelection(); };
  document.getElementById('btnHide').onclick=(e)=>{ const hidden=document.getElementById('legend').classList.toggle('hidden');
    sideMenus.forEach(id=>{const el=document.getElementById(id); if(el) el.classList.toggle('hidden',hidden);});
    document.getElementById('layerPop').classList.remove('show'); document.getElementById('btnLayers').classList.remove('on');
    e.currentTarget.classList.toggle('on',hidden); };
  // layer toggles
  document.getElementById('lgRot').onclick=(e)=>{ autoRot=!autoRot; controls.autoRotate=autoRot; e.currentTarget.classList.toggle('on',autoRot); };
  document.getElementById('lgLabels').onclick=(e)=>{ labelsOn=!labelsOn; e.currentTarget.classList.toggle('on',labelsOn); };
  document.getElementById('lgOrbits').onclick=(e)=>{ orbitsOn=!orbitsOn; e.currentTarget.classList.toggle('on',orbitsOn); };
  document.getElementById('iClose').onclick=clearSelection;
  document.getElementById('bannerX').onclick=()=>{ activeBeam=null; document.querySelectorAll('#chiprow .rpill.active,#legend .lg.solo,#legend .lg.off').forEach(e=>e.classList.remove('active','solo','off')); applyBeam(); buildLaser(); setBanner(''); };
  document.querySelectorAll('#navbar .nav').forEach(n=>{ n.onclick=()=>{ const a=n.getAttribute('data-act'); const fn={inspector:'openInspector',search:'openSearch',favorites:'openFavorites',stats:'openStats',about:'openAbout'}[a]; if(window.NoumaBridge&&window.NoumaBridge[fn]) window.NoumaBridge[fn](); }; });
}

/* ================= loop ================= */
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),0.05); elapsed+=dt; if(!paused) orbitTime+=dt;
  if(!paused) updateOrbits();
  // sky slow spin
  if(skyMesh) skyMesh.rotation.y=elapsed*0.0079;
  // astrolabe
  const E=elapsed, d2r=Math.PI/180;
  astro.r1.rotation.set(28*d2r,(E*14)*d2r,0);
  astro.r2.rotation.set(0,0,68*d2r); astro.r2.rotateOnAxis(new THREE.Vector3(0.3,1,0.2).normalize(),-E*0.38);
  astro.r3.rotation.set(0,0,0); astro.r3.rotateOnAxis(new THREE.Vector3(1,0.4,0).normalize(),E*0.52);
  astro.star1.rotation.set(22*d2r,(-E*12)*d2r,0);
  astro.star2.rotation.copy(astro.star1.rotation);
  const cs=4.2+0.35*Math.sin(E*2.4); astro.core.scale.setScalar(cs); astro.core.rotation.y=E*0.43;
  if(coreHalo) coreHalo.scale.setScalar(68+8*Math.sin(E*2.2));
  [astro.r1,astro.r2,astro.r3].forEach(o=>o.visible=orbitsOn);
  // chapter cores spin + corona pulse
  chapterNodes.forEach((c,i)=>{ c.core.rotation.y=E*0.31+i*0.4; });
  coronaSprites.forEach(h=>h.sp.scale.setScalar(h.base+6*Math.sin(E*1.8+h.ph)));
  // chapter rings
  chapterRings.forEach(r=>{ r.ri.visible=orbitsOn; r.ro.visible=orbitsOn;
    r.ri.rotation.set(r.tiltX*d2r,(r.tiltZ+E*9)*d2r,0);
    r.ro.rotation.set((-r.tiltX*0.8)*d2r,(-E*5)*d2r,0); });
  if(spineLine) spineLine.visible=orbitsOn;
  // labels
  chapterLabelsVisible(labelsOn);
  // shader time
  for(const m of gemMats) m.uniforms.uTime.value=E;
  if(starPoints) starPoints.material.uniforms.uTime.value=E;
  [astro.r1,astro.r2,astro.r3,astro.star1,astro.star2].forEach(o=>o.material.uniforms.uTime.value=E);
  chapterRings.forEach(r=>{ r.ri.material.uniforms.uTime.value=E; r.ro.material.uniforms.uTime.value=E; });
  if(spineLine) spineLine.material.uniforms.uTime.value=E*0.6;
  if(laserLine){ updateLaser(); laserLine.material.uniforms.uTime.value=E; }
  controls.update();
  renderer.render(scene,camera);
}
let _labels=null;
function chapterLabelsVisible(v){ if(!_labels){ _labels=[]; scene.children.forEach(o=>{ if(o.isSprite&&o.material.map&&o!==coreHalo&&coronaSprites.every(h=>h.sp!==o)&&poemNodes.every(p=>p.halo!==o)) _labels.push(o); }); } _labels.forEach(l=>l.visible=v); }

/* ================= input ================= */
let dx0=0,dy0=0,dt0=0;
function onDown(e){ const p=e.touches?e.touches[0]:e; dx0=p.clientX;dy0=p.clientY;dt0=Date.now(); }
function onUp(e){ const p=e.changedTouches?e.changedTouches[0]:e; const mx=Math.abs(p.clientX-dx0),my=Math.abs(p.clientY-dy0),dt=Date.now()-dt0;
  if(mx>10||my>10||dt>450) return;
  pointer.x=(p.clientX/innerWidth)*2-1; pointer.y=-(p.clientY/innerHeight)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects(poemNodes.map(p=>p.mesh),false);
  if(hits.length){ const n=poemNodes.find(p=>p.mesh===hits[0].object); if(n) selectPoem(n); }
  else clearSelection();
}
function onResize(){ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); if(starPoints) starPoints.material.uniforms.uPointScale.value=innerHeight*0.0042; }

function boot(){
  try{
    diwan=getData(); initScene();
    if(!diwan||!diwan.chapters){ document.getElementById('loader').innerHTML='<div style="color:#e0668b;padding:24px">تعذّر تحميل البيانات</div>'; return; }
    buildDiwan(); buildLegend(); buildTabs(); wireHud();
    document.getElementById('falakSub').textContent='ديوان نوما — '+arNum(diwan.chapters.length)+' فصلاً · '+arNum(poemNodes.length)+' قصيدة';
    const el=renderer.domElement;
    el.addEventListener('pointerdown',onDown,{passive:true}); el.addEventListener('pointerup',onUp,{passive:true});
    addEventListener('resize',onResize);
    document.getElementById('loader').style.display='none';
    setTimeout(()=>{const h=document.getElementById('hint'); if(h)h.style.opacity='0';},6000);
    animate();
  }catch(err){ document.getElementById('loader').innerHTML='<div style="color:#e0668b;padding:24px">خطأ: '+(err&&err.message?err.message:err)+'</div>'; }
}
boot();
