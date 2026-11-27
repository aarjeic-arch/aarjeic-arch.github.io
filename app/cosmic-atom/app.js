/* الذرة الكونية — بانِ الذرّات  |  Nuoma OS sovereign build
   Full-screen interactive 3D atom builder. THREE (UMD) + OrbitControls globals. */
(function () {
  'use strict';

  /* ---------- 118 elements: [symbol, arabic, english, roundedMass] ---------- */
  var EL = [
    ['H','الهيدروجين','Hydrogen',1],['He','الهيليوم','Helium',4],
    ['Li','الليثيوم','Lithium',7],['Be','البيريليوم','Beryllium',9],
    ['B','البورون','Boron',11],['C','الكربون','Carbon',12],
    ['N','النيتروجين','Nitrogen',14],['O','الأكسجين','Oxygen',16],
    ['F','الفلور','Fluorine',19],['Ne','النيون','Neon',20],
    ['Na','الصوديوم','Sodium',23],['Mg','المغنيسيوم','Magnesium',24],
    ['Al','الألومنيوم','Aluminium',27],['Si','السيليكون','Silicon',28],
    ['P','الفوسفور','Phosphorus',31],['S','الكبريت','Sulfur',32],
    ['Cl','الكلور','Chlorine',35],['Ar','الأرغون','Argon',40],
    ['K','البوتاسيوم','Potassium',39],['Ca','الكالسيوم','Calcium',40],
    ['Sc','الإسكانديوم','Scandium',45],['Ti','التيتانيوم','Titanium',48],
    ['V','الفاناديوم','Vanadium',51],['Cr','الكروم','Chromium',52],
    ['Mn','المنغنيز','Manganese',55],['Fe','الحديد','Iron',56],
    ['Co','الكوبالت','Cobalt',59],['Ni','النيكل','Nickel',58],
    ['Cu','النحاس','Copper',64],['Zn','الزنك','Zinc',65],
    ['Ga','الغاليوم','Gallium',70],['Ge','الجرمانيوم','Germanium',73],
    ['As','الزرنيخ','Arsenic',75],['Se','السيلينيوم','Selenium',79],
    ['Br','البروم','Bromine',80],['Kr','الكريبتون','Krypton',84],
    ['Rb','الروبيديوم','Rubidium',85],['Sr','السترونشيوم','Strontium',88],
    ['Y','الإتريوم','Yttrium',89],['Zr','الزركونيوم','Zirconium',91],
    ['Nb','النيوبيوم','Niobium',93],['Mo','الموليبدينوم','Molybdenum',96],
    ['Tc','التكنيشيوم','Technetium',98],['Ru','الروثينيوم','Ruthenium',101],
    ['Rh','الروديوم','Rhodium',103],['Pd','البلاديوم','Palladium',106],
    ['Ag','الفضة','Silver',108],['Cd','الكادميوم','Cadmium',112],
    ['In','الإنديوم','Indium',115],['Sn','القصدير','Tin',119],
    ['Sb','الأنتيمون','Antimony',122],['Te','التيلوريوم','Tellurium',128],
    ['I','اليود','Iodine',127],['Xe','الزينون','Xenon',131],
    ['Cs','السيزيوم','Caesium',133],['Ba','الباريوم','Barium',137],
    ['La','اللانثانوم','Lanthanum',139],['Ce','السيريوم','Cerium',140],
    ['Pr','البراسيوديميوم','Praseodymium',141],['Nd','النيوديميوم','Neodymium',144],
    ['Pm','البروميثيوم','Promethium',145],['Sm','الساماريوم','Samarium',150],
    ['Eu','اليوروبيوم','Europium',152],['Gd','الغادولينيوم','Gadolinium',157],
    ['Tb','التيربيوم','Terbium',159],['Dy','الديسبروسيوم','Dysprosium',163],
    ['Ho','الهولميوم','Holmium',165],['Er','الإربيوم','Erbium',167],
    ['Tm','الثوليوم','Thulium',169],['Yb','الإتيربيوم','Ytterbium',173],
    ['Lu','اللوتيشيوم','Lutetium',175],['Hf','الهافنيوم','Hafnium',178],
    ['Ta','التانتالوم','Tantalum',181],['W','التنغستن','Tungsten',184],
    ['Re','الرينيوم','Rhenium',186],['Os','الأوزميوم','Osmium',190],
    ['Ir','الإيريديوم','Iridium',192],['Pt','البلاتين','Platinum',195],
    ['Au','الذهب','Gold',197],['Hg','الزئبق','Mercury',201],
    ['Tl','الثاليوم','Thallium',204],['Pb','الرصاص','Lead',207],
    ['Bi','البزموت','Bismuth',209],['Po','البولونيوم','Polonium',209],
    ['At','الأستاتين','Astatine',210],['Rn','الرادون','Radon',222],
    ['Fr','الفرانسيوم','Francium',223],['Ra','الراديوم','Radium',226],
    ['Ac','الأكتينيوم','Actinium',227],['Th','الثوريوم','Thorium',232],
    ['Pa','البروتكتينيوم','Protactinium',231],['U','اليورانيوم','Uranium',238],
    ['Np','النبتونيوم','Neptunium',237],['Pu','البلوتونيوم','Plutonium',244],
    ['Am','الأمريسيوم','Americium',243],['Cm','الكوريوم','Curium',247],
    ['Bk','البركيليوم','Berkelium',247],['Cf','الكاليفورنيوم','Californium',251],
    ['Es','الأينشتاينيوم','Einsteinium',252],['Fm','الفرميوم','Fermium',257],
    ['Md','المندليفيوم','Mendelevium',258],['No','النوبليوم','Nobelium',259],
    ['Lr','اللورنسيوم','Lawrencium',262],['Rf','الرذرفورديوم','Rutherfordium',267],
    ['Db','الدوبنيوم','Dubnium',268],['Sg','السيبورجيوم','Seaborgium',269],
    ['Bh','البوريوم','Bohrium',270],['Hs','الهاسيوم','Hassium',269],
    ['Mt','الميتنريوم','Meitnerium',278],['Ds','الدارمشتاتيوم','Darmstadtium',281],
    ['Rg','الرونتجنيوم','Roentgenium',282],['Cn','الكوبرنيسيوم','Copernicium',285],
    ['Nh','النيهونيوم','Nihonium',286],['Fl','الفليروفيوم','Flerovium',289],
    ['Mc','الموسكوفيوم','Moscovium',290],['Lv','الليفرموريوم','Livermorium',293],
    ['Ts','التينيسين','Tennessine',294],['Og','الأوغانيسون','Oganesson',294]
  ];
  var SHELLS = [2, 8, 18, 32, 32, 18, 8];
  var SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

  /* grid [row,col] in 18-col periodic table (lanth row 9, actinide row 10) */
  function tablePos(z) {
    if (z === 1) return [1, 1];
    if (z === 2) return [1, 18];
    if (z === 3) return [2, 1]; if (z === 4) return [2, 2];
    if (z >= 5 && z <= 10) return [2, z + 8];
    if (z === 11) return [3, 1]; if (z === 12) return [3, 2];
    if (z >= 13 && z <= 18) return [3, z];
    if (z >= 19 && z <= 36) return [4, z - 18];
    if (z >= 37 && z <= 54) return [5, z - 36];
    if (z === 55) return [6, 1]; if (z === 56) return [6, 2];
    if (z >= 57 && z <= 71) return [9, z - 54];   // lanthanides
    if (z >= 72 && z <= 86) return [6, z - 68];
    if (z === 87) return [7, 1]; if (z === 88) return [7, 2];
    if (z >= 89 && z <= 103) return [10, z - 86]; // actinides
    if (z >= 104 && z <= 118) return [7, z - 100];
    return [7, 18];
  }

  /* ---------- state ---------- */
  var P = 1, N = 0, E = 1;   // protons, neutrons, electrons

  function shellFill(count) {
    var out = [], left = count;
    for (var i = 0; i < SHELLS.length && left > 0; i++) {
      var c = Math.min(left, SHELLS[i]); out.push(c); left -= c;
    }
    return out;
  }
  function cfgString(count) {
    var f = shellFill(count);
    if (!f.length) return '—';
    return f.map(function (c, i) { return SHELL_NAMES[i] + ':' + c; }).join('  ');
  }

  /* ---------- THREE scene ---------- */
  var THREE = window.THREE;
  var canvas = document.getElementById('c');
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(48, 1, 0.1, 2000);
  camera.position.set(0, 7, 34);

  var controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 10; controls.maxDistance = 140;
  controls.autoRotate = true; controls.autoRotateSpeed = 0.5;

  scene.add(new THREE.AmbientLight(0x8899cc, 0.75));
  var key = new THREE.PointLight(0xffffff, 1.1, 0, 2); key.position.set(18, 26, 30); scene.add(key);
  var rim = new THREE.PointLight(0x5ad1ff, 0.5, 0, 2); rim.position.set(-26, -14, -18); scene.add(rim);

  /* starfield */
  (function () {
    var g = new THREE.BufferGeometry(), n = 650, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var r = 180 + Math.random() * 500, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0x3a4d78, size: 1.1, transparent: true, opacity: 0.6 })));
  })();

  var atom = new THREE.Group(); scene.add(atom);
  var nucleusGroup = new THREE.Group(), shellsGroup = new THREE.Group();
  atom.add(nucleusGroup); atom.add(shellsGroup);

  var SG_P = new THREE.SphereGeometry(1, 20, 16);
  var SG_N = new THREE.SphereGeometry(1, 20, 16);
  var SG_E = new THREE.SphereGeometry(0.52, 16, 12);
  var MAT_P = new THREE.MeshStandardMaterial({ color: 0xff5a6a, emissive: 0x5a0b12, roughness: 0.4, metalness: 0.1 });
  var MAT_N = new THREE.MeshStandardMaterial({ color: 0x9aa3bf, emissive: 0x1a1f33, roughness: 0.55, metalness: 0.1 });
  var MAT_E = new THREE.MeshStandardMaterial({ color: 0x5ad1ff, emissive: 0x104a63, roughness: 0.3, metalness: 0.2 });
  var MAT_RING = new THREE.MeshBasicMaterial({ color: 0x5ad1ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide });

  var electrons = []; // {mesh, radius, speed, phase, tilt}

  /* deterministic cluster packing inside a sphere */
  function spherePack(k, scale) {
    var pts = [], gold = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < k; i++) {
      var y = k === 1 ? 0 : 1 - (i / (k - 1)) * 2;
      var rad = Math.sqrt(Math.max(0, 1 - y * y));
      var th = gold * i;
      var shrink = Math.pow((i + 0.5) / k, 1 / 3); // fill volume, not just surface
      pts.push(new THREE.Vector3(Math.cos(th) * rad, y, Math.sin(th) * rad).multiplyScalar(scale * shrink));
    }
    return pts;
  }

  function buildNucleus() {
    while (nucleusGroup.children.length) nucleusGroup.remove(nucleusGroup.children[0]);
    var A = P + N;
    var nucR = 1.15 + Math.cbrt(Math.max(1, A)) * 0.62;
    // interleave protons/neutrons so the two colours mix through the cluster
    var mixed = [], pLeft = P, nLeft = N;
    for (var m = 0; m < A; m++) {
      var wantP = (P - pLeft) * N <= (N - nLeft) * P; // keep running ratio ~ P:N
      if ((wantP && pLeft > 0) || nLeft === 0) { mixed.push('p'); pLeft--; }
      else { mixed.push('n'); nLeft--; }
    }
    var pts = spherePack(A, nucR);
    for (var t = 0; t < A; t++) {
      var isP = mixed[t] === 'p';
      var mesh = new THREE.Mesh(isP ? SG_P : SG_N, isP ? MAT_P : MAT_N);
      mesh.scale.setScalar(0.92);
      mesh.position.copy(pts[t] || new THREE.Vector3());
      nucleusGroup.add(mesh);
    }
    return nucR;
  }

  function buildShells(nucR) {
    while (shellsGroup.children.length) shellsGroup.remove(shellsGroup.children[0]);
    electrons = [];
    var fill = shellFill(E);
    var base = nucR + 3.4;
    for (var s = 0; s < fill.length; s++) {
      var radius = base + s * 3.6;
      var tilt = (s % 2 === 0 ? 1 : -1) * (0.3 + s * 0.12);
      // orbit ring
      var ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.045, 8, 96), MAT_RING);
      ring.rotation.x = Math.PI / 2 + tilt; ring.rotation.z = s * 0.5;
      shellsGroup.add(ring);
      var cnt = fill[s];
      for (var e = 0; e < cnt; e++) {
        var mesh = new THREE.Mesh(SG_E, MAT_E);
        shellsGroup.add(mesh);
        electrons.push({
          mesh: mesh, radius: radius,
          speed: 0.7 - s * 0.08 + e * 0.004,
          phase: (e / cnt) * Math.PI * 2,
          tiltX: Math.PI / 2 + tilt, tiltZ: s * 0.5
        });
      }
    }
  }

  function rebuild() {
    var nucR = buildNucleus();
    buildShells(nucR);
    updateHUD();
    frameCamera(nucR, shellFill(E).length);
  }

  var fitTarget = 34;
  function frameCamera(nucR, shells) {
    var span = nucR + 3.4 + Math.max(0, shells - 1) * 3.6 + 4;
    fitTarget = Math.max(16, span / Math.tan((camera.fov / 2) * Math.PI / 180) * 0.62);
    controls.maxDistance = Math.max(140, fitTarget * 2.2);
  }

  /* ---------- HUD ---------- */
  function byId(id) { return document.getElementById(id); }
  function matchElement() { return P >= 1 && P <= 118 ? EL[P - 1] : null; }

  function updateHUD() {
    var A = P + N, el = matchElement();
    byId('cP').textContent = P; byId('cN').textContent = N; byId('cE').textContent = E;
    byId('vP').textContent = P; byId('vN').textContent = N; byId('vE').textContent = E; byId('vA').textContent = A;
    var sym = byId('eSym'), ar = byId('eAr'), en = byId('eEn'), z = byId('eZ');
    if (el) {
      sym.textContent = el[0]; ar.textContent = el[1]; en.textContent = el[2];
      z.textContent = 'العدد الذرّي ' + P;
    } else {
      sym.textContent = '؟'; ar.textContent = 'لا توجد ذرّة'; en.textContent = '—'; z.textContent = 'أضِف بروتوناً';
    }
    byId('eCfg').textContent = cfgString(E);
    var ch = byId('eCharge'), q = P - E;
    ch.className = 'charge ' + (q === 0 ? 'neutral' : q > 0 ? 'cation' : 'anion');
    if (q === 0) ch.textContent = el ? 'ذرّة متعادلة' : 'فراغ';
    else if (q > 0) ch.textContent = 'أيون موجب  +' + q;
    else ch.textContent = 'أيون سالب  ' + q;
  }

  function change(type, d) {
    if (type === 'p') { P = Math.max(0, Math.min(118, P + d)); }
    else if (type === 'n') { N = Math.max(0, Math.min(200, N + d)); }
    else { E = Math.max(0, Math.min(118, E + d)); }
    rebuild();
  }

  /* bind +/- */
  Array.prototype.forEach.call(document.querySelectorAll('#ctrls button'), function (b) {
    b.addEventListener('click', function () {
      change(b.getAttribute('data-t'), parseInt(b.getAttribute('data-d'), 10));
    });
  });

  byId('navNeutral').addEventListener('click', function () { E = P; rebuild(); });
  byId('navStable').addEventListener('click', function () {
    var el = matchElement(); if (!el) return;
    N = Math.max(0, el[3] - P); rebuild();
  });
  byId('navAbout').addEventListener('click', function () {
    var el = matchElement();
    alert('الذرة الكونية — بانِ الذرّات\n\n' +
      (el ? el[1] + ' (' + el[0] + ')\nالعدد الذرّي ' + P + ' • العدد الكتلي ' + (P + N) + '\nالتوزيع: ' + cfgString(E) + '\n\n' : '') +
      'ابنِ أي عنصر من عناصر الجدول الدوري الـ118 ذرّةً ذرّة:\n• أضِف بروتونات لتغيير العنصر\n• أضِف نيوترونات لتكوين النظائر\n• أضِف أو انزِع إلكترونات لتكوين الأيونات\n\nجزءٌ من نظام نوما السيادي.');
  });
  byId('recenter').addEventListener('click', function () {
    controls.reset(); camera.position.set(0, 7, fitTarget); controls.update();
  });

  /* hide/show menus */
  var hudHidden = false;
  byId('toggleHud').addEventListener('click', function () {
    hudHidden = !hudHidden;
    Array.prototype.forEach.call(document.querySelectorAll('.hud'), function (h) {
      if (h.id === 'top') return; // keep top bar (holds the toggle)
      h.classList.toggle('hidden', hudHidden);
    });
    this.textContent = hudHidden ? '◰' : '◱';
    this.title = hudHidden ? 'إظهار القوائم' : 'إخفاء القوائم';
  });

  /* ---------- periodic table ---------- */
  var ptable = byId('ptable'), ptGrid = byId('ptGrid');
  function colorFor(z) {
    if (z === 1) return '#5ad1ff';
    if ([2, 10, 18, 36, 54, 86, 118].indexOf(z) >= 0) return '#b07cff';            // noble
    if ([3, 11, 19, 37, 55, 87].indexOf(z) >= 0) return '#ff7a5a';                 // alkali
    if ([4, 12, 20, 38, 56, 88].indexOf(z) >= 0) return '#ffb15a';                 // alkaline
    if (z >= 57 && z <= 71) return '#5ae0a8';                                       // lanthanide
    if (z >= 89 && z <= 103) return '#49c7c7';                                      // actinide
    if ((z >= 21 && z <= 30) || (z >= 39 && z <= 48) || (z >= 72 && z <= 80) || (z >= 104 && z <= 112)) return '#e7c873'; // transition
    if ([5, 14, 32, 33, 51, 52, 85].indexOf(z) >= 0) return '#9ad15a';             // metalloid
    if ([6, 7, 8, 9, 15, 16, 17, 34, 35, 53].indexOf(z) >= 0) return '#ff5a8a';    // nonmetal
    return '#8fa0c8';                                                              // post-transition / other
  }
  function buildTable() {
    ptGrid.innerHTML = '';
    for (var z = 1; z <= 118; z++) {
      var el = EL[z - 1], pos = tablePos(z);
      var cell = document.createElement('div');
      cell.className = 'cell';
      var col = colorFor(z);
      cell.style.gridRow = pos[0]; cell.style.gridColumn = pos[1];
      cell.style.background = 'linear-gradient(150deg,' + col + '2b,' + col + '12)';
      cell.style.borderColor = col + '66';
      cell.innerHTML = '<span class="cz">' + z + '</span><span class="cs" style="color:' + col + '">' +
        el[0] + '</span><span class="cn">' + el[1] + '</span>';
      (function (zz) {
        cell.addEventListener('click', function () {
          P = zz; E = zz; N = Math.max(0, EL[zz - 1][3] - zz);
          closeTable(); rebuild();
        });
      })(z);
      ptGrid.appendChild(cell);
    }
  }
  function openTable() { if (!ptGrid.children.length) buildTable(); ptable.classList.add('show'); }
  function closeTable() { ptable.classList.remove('show'); }
  byId('navTable').addEventListener('click', openTable);
  byId('ptClose').addEventListener('click', closeTable);

  /* ---------- resize + loop ---------- */
  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  var hint = byId('hint'), hintGone = false;
  function dropHint() { if (!hintGone) { hintGone = true; hint.style.opacity = '0'; } }
  canvas.addEventListener('pointerdown', dropHint);
  Array.prototype.forEach.call(document.querySelectorAll('#ctrls button,.nav'), function (b) {
    b.addEventListener('click', dropHint);
  });
  setTimeout(dropHint, 6500);

  var clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    var t = clock.getElapsedTime();
    for (var i = 0; i < electrons.length; i++) {
      var o = electrons[i], a = t * o.speed + o.phase;
      var x = Math.cos(a) * o.radius, zz = Math.sin(a) * o.radius;
      // apply ring tilt (rotate around X by tiltX offset, then Z)
      var cy = Math.cos(o.tiltX - Math.PI / 2), sy = Math.sin(o.tiltX - Math.PI / 2);
      var y2 = -zz * sy, z2 = zz * cy;
      var cz = Math.cos(o.tiltZ), sz = Math.sin(o.tiltZ);
      o.mesh.position.set(x * cz - y2 * sz, x * sz + y2 * cz, z2);
    }
    nucleusGroup.rotation.y += 0.004;
    controls.update();
    renderer.render(scene, camera);
  }

  rebuild();
  animate();
})();
