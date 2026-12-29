/* 3D objects for The Missing P homepage: program objects and the Day 1 to Day 2 bars. Needs three.js. */
(function () {
  var T = window.THREE; if (!T) return; T.ColorManagement.enabled = true;
  var C = { navy: 0x0d2a78, blue: 0x1546c8, sky: 0x8fb8ff, white: 0xffffff, gold: 0xffa000, coral: 0xff6a45, ice: 0xdfe9ff };
  function studio(canvas, z, y) {
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches, r = new T.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.outputEncoding = T.sRGBEncoding; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    var s = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 80); cam.position.set(0, y || 0, z); cam.lookAt(0, 0, 0);
    var env = new T.Scene(); env.background = new T.Color(0x5f7ec8);
    [[0, 6, 0, 9, .2, 9, 2.4], [-7, 1, 2, .2, 8, 4, 2], [7, 2, 3, .2, 5, 3, 1.6], [0, 0, 9, 5, 2, .2, 1.2]].forEach(function (b) { var m = new T.Mesh(new T.BoxGeometry(b[3], b[4], b[5]), new T.MeshBasicMaterial()); m.material.color.setScalar(b[6]); m.position.set(b[0], b[1], b[2]); env.add(m); });
    s.environment = new T.PMREMGenerator(r).fromScene(env, .04).texture;
    var k = new T.DirectionalLight(0xffffff, .9); k.position.set(-4, 8, 7); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.radius = 7; var sc = k.shadow.camera; sc.left = sc.bottom = -7; sc.right = sc.top = 7; s.add(k);
    var o = { r: r, s: s, cam: cam, still: still, mx: 0, my: 0, tx: 0, ty: 0, on: true };
    o.size = function () { var w = canvas.clientWidth || 400, h = canvas.clientHeight || 400; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.setSize(w, h, false); cam.aspect = w / h; if (o.fit) o.fit(w / h); cam.updateProjectionMatrix(); };
    o.start = function (f) {
      var draw = function (t) { o.mx += (o.tx - o.mx) * .07; o.my += (o.ty - o.my) * .07; f(still ? 1.2 : t / 1000); r.render(s, cam); };
      o.draw = function () { draw(performance.now()); }; o.size(); o.draw();
      var ro = new ResizeObserver(function () { o.size(); o.draw(); }); ro.observe(canvas);
      var io = new IntersectionObserver(function (e) { o.on = e[0].isIntersecting; }); io.observe(canvas);
      window.addEventListener('pointermove', function (e) { var b = canvas.getBoundingClientRect(); o.tx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / b.width)); o.ty = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / b.height)); });
      if (!still) { var loop = function (t) { if (o.on) draw(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
    };
    return o;
  }
  function mat(c, m, rough, flat) { return new T.MeshPhysicalMaterial({ color: c, metalness: m || 0, roughness: rough === undefined ? .32 : rough, clearcoat: m ? 0 : .8, clearcoatRoughness: .15, envMapIntensity: m ? 1 : .5, flatShading: !!flat }); }
  function add(g, geo, mt, x, y, z) { var m = new T.Mesh(geo, mt); m.position.set(x || 0, y || 0, z || 0); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
  function rr(w, h, r) { var s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }
  function slab(w, h, r, d, b) { var g = new T.ExtrudeGeometry(rr(w, h, r), { depth: d, bevelEnabled: true, bevelSize: b || .04, bevelThickness: b || .04, bevelSegments: 6, curveSegments: 24 }); g.center(); return g; }
  function clay(c, rough) { return new T.MeshPhysicalMaterial({ color: c, roughness: rough || .42, clearcoat: .3, clearcoatRoughness: .3, envMapIntensity: .34 }); }
  var W = 0xf7f9fd, INK = 0x0b1c4f, STEEL = 0xc6cedd, GOLD = 0xf2a516, BLU = 0x1f55d6;
  function steel() { return new T.MeshStandardMaterial({ color: STEEL, metalness: .95, roughness: .28, envMapIntensity: .9 }); }
  function disc(g, r, y) { add(g, new T.CylinderGeometry(r, r, .12, 96), clay(W, .5), 0, y); add(g, new T.CylinderGeometry(r + .03, r + .03, .04, 96), clay(GOLD), 0, y - .06); }
  function pawn(g, c, x, y, z, k) { var p = new T.Group(); p.position.set(x, y, z); p.scale.setScalar(k || 1); g.add(p); var m = clay(c, .34);
    var v = [[0, 0], [.3, 0], [.33, .05], [.3, .13], [.2, .3], [.155, .55], [.2, .74], [.17, .8], [0, .82]].map(function (q) { return new T.Vector2(q[0], q[1]); });
    add(p, new T.LatheGeometry(new T.SplineCurve(v).getPoints(60), 48), m); add(p, new T.SphereGeometry(.2, 40, 28), m, 0, .97); return p; }
  function letterP(d) { var q = new T.Shape(); q.moveTo(-.72, -1.15); q.lineTo(-.72, 1.15); q.absarc(.12, .42, .73, Math.PI / 2, -Math.PI / 2, true); q.lineTo(-.2, -.31); q.lineTo(-.2, -1.15); q.lineTo(-.72, -1.15); var h = new T.Path(); h.moveTo(-.2, .72); h.absarc(.1, .42, .3, Math.PI / 2, -Math.PI / 2, true); h.lineTo(-.2, .12); h.lineTo(-.2, .72); q.holes.push(h); var e = new T.ExtrudeGeometry(q, { depth: d, bevelEnabled: true, bevelSize: .06, bevelThickness: .08, bevelSegments: 10, curveSegments: 64 }); e.center(); return e; }
  function board(g, w, h, x, y, z) { var f = add(g, slab(w, h, .1, .07, .03), clay(INK), x, y, z); add(g, slab(w - .16, h - .16, .06, .03, .01), clay(W, .6), x, y, z + .075); return f; }
  var make = {
    /* a speaker's rostrum with a microphone, beside a presentation screen */
    podium: function () { var g = new T.Group(); disc(g, 2.25, -1.62);
      board(g, 2.5, 1.62, -.8, .8, -.75); [.3, .48, .68, .95].forEach(function (h, i) { add(g, slab(.27, h, .05, .06, .015), clay(i === 3 ? GOLD : BLU), -1.54 + i * .48, .2 + h / 2, -.62); });
      [-1.55, -.1].forEach(function (x) { add(g, new T.CylinderGeometry(.035, .035, 1.5, 20), steel(), x, -.85, -.78); });
      var L = new T.Group(); L.position.set(.92, -1.56, .55); L.rotation.y = -.05; L.scale.setScalar(1.28); g.add(L);
      var q = new T.Shape(); q.moveTo(-.34, 0); q.lineTo(.34, 0); q.lineTo(.42, 1.5); q.lineTo(-.42, 1.22); q.lineTo(-.34, 0); var e = new T.ExtrudeGeometry(q, { depth: 1.05, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 5 }); e.center(); var bd = add(L, e, clay(INK), 0, .76, 0); bd.rotation.y = -Math.PI / 2;
      var tp = add(L, slab(1.36, 1.02, .07, .07, .025), clay(W, .5), 0, 1.44, 0); tp.rotation.x = -Math.PI / 2 - .32; add(L, slab(1.2, .13, .05, .1, .02), clay(INK), 0, 0, 0);
      var em = add(L, new T.CylinderGeometry(.27, .27, .05, 64), clay(GOLD), 0, .82, .43); em.rotation.x = Math.PI / 2 - .05; var lp = add(L, letterP(.2), clay(W), 0, .82, .47); lp.scale.setScalar(.135);
      var c = new T.CatmullRomCurve3([new T.Vector3(.3, 1.45, .12), new T.Vector3(.32, 1.8, .16), new T.Vector3(.2, 2.02, .14), new T.Vector3(.02, 2.06, .08)]); add(L, new T.TubeGeometry(c, 40, .03, 14), clay(0x20263a, .5)); var hd = add(L, new T.CapsuleGeometry(.1, .19, 12, 28), clay(0x20263a, .7), -.12, 2.06, .04); hd.rotation.set(0, .3, Math.PI / 2 - .12); var rg = add(L, new T.CylinderGeometry(.05, .04, .06, 24), clay(GOLD), .02, 2.06, .08); rg.scale.setScalar(1.9); rg.rotation.set(0, .3, Math.PI / 2 - .12); return g; },
    /* a team in one circle */
    circle: function () { var g = new T.Group(); disc(g, 2.25, -1.2); for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2 + .2; pawn(g, i % 2 ? BLU : 0x7ea8f3, Math.cos(a) * 1.62, -1.14, Math.sin(a) * 1.62, 1.05); } pawn(g, GOLD, 0, -1.14, 0, 1.5); return g; },
    /* one person climbing, step by step */
    steps: function () { var g = new T.Group(); disc(g, 2.25, -1.45); [.5, .95, 1.4, 1.85].forEach(function (h, i) { add(g, slab(.78, h, .07, 1.25, .025), clay([0xc9dafb, 0x8db1f5, 0x4f82ea, BLU][i]), -1.2 + i * .8, -1.4 + h / 2, 0); }); pawn(g, GOLD, 1.2, .48, 0, 1.25); return g; },
    /* a trainer at the board with learners */
    teach: function () { var g = new T.Group(); disc(g, 2.25, -1.45); board(g, 2.7, 1.62, 0, .62, -1); [[-.5, .95, 1.3, BLU], [-.64, .68, 1.02, 0xa9c2f2], [-.42, .41, 1.46, 0xa9c2f2]].forEach(function (l) { add(g, slab(l[2], .1, .04, .04, .01), clay(l[3]), l[0], l[1], -.87); }); add(g, new T.TorusGeometry(.26, .07, 20, 60), clay(GOLD), .8, .66, -.86);
      [-1.05, 1.05].forEach(function (x) { add(g, new T.CylinderGeometry(.035, .035, 1.5, 20), steel(), x, -.8, -1.03); }); pawn(g, GOLD, 1.1, -1.39, -.1, 1.5); [-1.25, -.45, .35].forEach(function (x, i) { pawn(g, i % 2 ? 0x7ea8f3 : BLU, x, -1.39, 1.15 + (i === 1 ? .22 : 0), 1); }); return g; },
    /* the frontline safety helmet */
    helmet: function () { var g = new T.Group(); disc(g, 2.05, -1.2); var h = new T.Group(); h.position.y = -.62; h.rotation.set(.06, .5, 0); g.add(h); var m = clay(GOLD, .3);
      var d = add(h, new T.SphereGeometry(1.32, 72, 40, 0, Math.PI * 2, 0, Math.PI / 2), m); d.scale.set(1, .98, 1.16); var br = add(h, new T.CylinderGeometry(1.5, 1.56, .09, 96), m, 0, -.02, .1); br.scale.set(1, 1, 1.18); var pk = add(h, new T.CylinderGeometry(1.12, 1.16, .08, 72), m, 0, -.03, .98); pk.scale.set(1, 1, .92);
      [-.42, 0, .42].forEach(function (x, i) { var t = new T.TorusGeometry(i === 1 ? 1.33 : 1.25, i === 1 ? .085 : .055, 18, 80, Math.PI); var r = add(h, t, m, x, 0, 0); r.rotation.y = Math.PI / 2; r.scale.set(1.16, .98, 1); }); var b = add(h, new T.CylinderGeometry(.27, .27, .06, 48), clay(W), 0, .5, 1.52); b.rotation.x = Math.PI / 2 - .42; var lp = add(h, letterP(.2), clay(BLU), 0, .52, 1.57); lp.scale.setScalar(.14); lp.rotation.x = -.42; return g; }
  };
  window.TMPOrbit = function (canvas, chips) {
    /* the P stays in the middle; client logos (HTML chips) travel round it in depth */
    var o = studio(canvas, 15, 0), g = new T.Group(); o.s.add(g); var P = add(g, letterP(.62), new T.MeshPhysicalMaterial({ color: 0x0b44dd, roughness: .22, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .5 })); P.scale.setScalar(1.5);
    var R = [{ r: 2.55, s: .2, x: -.98, z: -.2 }, { r: 3.62, s: -.13, x: -.92, z: .16 }], cnt = [5, 9], k = 0, V = new T.Vector3(), it = [];
    R.forEach(function (q, i) { var w = new T.Group(); w.rotation.set(q.x, 0, 0); var t = new T.Mesh(new T.TorusGeometry(q.r, .013, 10, 220), new T.MeshBasicMaterial({ color: 0xf4b63f, transparent: true, opacity: .75 })); w.add(t); var ou = new T.Group(); ou.rotation.z = q.z; ou.add(w); o.s.add(ou); q.w = w; q.o = ou; q.t = t; for (var j = 0; j < cnt[i] && k < chips.length; j++, k++) it.push({ e: chips[k], q: q, a: j / cnt[i] * Math.PI * 2 + i }); });
    for (; k < chips.length; k++) chips[k].style.display = 'none';
    var sp = 0, vel = 0, drag = null, w0 = 0; canvas.parentElement.addEventListener('pointerdown', function (e) { if (e.target.closest('a')) return; drag = e.clientX; }); window.addEventListener('pointermove', function (e) { if (drag !== null) { vel = (e.clientX - drag) * .006; sp += vel; drag = e.clientX; } }); ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function () { drag = null; }); });
    var asp = 1; o.fit = function (a) { asp = a; var nar = a < 1.4; var cw = canvas.clientWidth, ch = canvas.clientHeight; o.cam.position.set(0, 0, nar ? 18.5 : 17); o.cam.lookAt(0, 0, 0); if (nar) o.cam.clearViewOffset(); else o.cam.setViewOffset(cw, ch, -cw * .205, ch * .03, cw, ch); P.scale.setScalar(nar ? 1.4 : 1.55); R.forEach(function (q, i) { q.k = nar ? 1 : Math.min(1, a / 1.5); q.v = true; q.t.scale.setScalar(q.k); q.t.visible = q.v; q.dx = nar ? .1 : 0; }); it.forEach(function (m) { m.e.style.display = m.q.v ? '' : 'none'; }); };
    var last = 0;
    o.start(function (t) { var dt = Math.min(.05, Math.max(0, t - last)); last = t; if (drag === null) { sp += vel; vel *= .94; }
      P.rotation.set(.04 + o.my * .3, -.35 + Math.sin(t * .6) * .3 + o.mx * .6, 0); g.position.y = Math.sin(t * .9) * .07;
      var W2 = canvas.clientWidth, H2 = canvas.clientHeight; R.forEach(function (q) { q.w.rotation.x = q.x + q.dx + o.my * .12; q.o.rotation.z = q.z + o.mx * .06; q.o.updateMatrixWorld(true); });
      it.forEach(function (m) { var a = m.a + (o.still ? 0 : t * m.q.s) + sp * (m.q.s > 0 ? 1 : -1); V.set(Math.cos(a) * m.q.r * m.q.k, Math.sin(a) * m.q.r * m.q.k, 0); m.q.w.localToWorld(V); var z = V.z; V.project(o.cam); var d = Math.max(0, Math.min(1, (z + 6) / 12)), sc = .6 + d * .52; m.e.style.transform = 'translate(-50%,-50%) translate(' + ((V.x + 1) / 2 * W2).toFixed(1) + 'px,' + ((1 - V.y) / 2 * H2).toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')'; m.e.style.zIndex = z > 0 ? 20 + Math.round(z * 5) : 5 + Math.round(z); m.e.style.opacity = Math.max(.42, Math.min(1, .5 + d * .7)).toFixed(2); }); });
  };
  window.TMPMake = make; window.TMPStudio = studio;
  window.TMPProgram = function (canvas) {
    var o = studio(canvas, 9.3, 2.7), items = ['podium', 'circle', 'steps', 'teach', 'helmet'].map(function (n) { var g = make[n](); g.visible = false; o.s.add(g); return g; }), cur = 0, p = 1, last = 0; items[0].visible = true;
    o.start(function (t) { var dt = Math.min(.05, Math.max(0, t - last)); last = t; p = Math.min(1, p + dt * 1.7); var e = o.still ? 1 : 1 - Math.pow(1 - p, 3), g = items[cur]; g.scale.setScalar(.35 + .65 * e + 0); g.rotation.set(o.my * .12, -.3 + Math.sin(t * .6) * .28 + o.mx * .6 + (1 - e) * 2.4, 0); g.position.y = .34; });
    return function (i) { items[cur].visible = false; cur = i; items[i].visible = true; p = 0; if (o.still) o.draw(); };
  };
  window.TMPBars = function (canvas) {
    var o = studio(canvas, 15, 5.4), g = new T.Group(); o.s.add(g); var N = 15, bars = [], c0 = new T.Color(0x7fa9f5), c1 = new T.Color(C.gold);
    var pl = add(g, slab(11.6, 2.4, .5, .35, .09), mat(C.white, 0, .4), 0, -2.35); pl.rotation.x = -Math.PI / 2;
    for (var i = 0; i < N; i++) { var m = mat(0xffffff, 0, .26), b = new T.Group(); g.add(b); var y = add(b, new T.CylinderGeometry(.29, .29, 1, 36), m), c = add(b, new T.SphereGeometry(.29, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), m), k = add(b, new T.TorusGeometry(.36, .045, 12, 48), mat(C.blue)); k.rotation.x = Math.PI / 2; bars.push({ b: b, y: y, c: c, k: k, m: m, h: .1 }); }
    var data = [], tt = 0; o.fit = function (a) { o.cam.position.set(0, 4.6, a < 1.25 ? 22 : a < 1.7 ? 16.5 : 12.2); o.cam.lookAt(0, -.1, 0); };
    function H(v) { return .12 + v / 100 * 4.1; }
    o.start(function (t) { g.rotation.y = -.16 + Math.sin(t * .4) * .06 + o.mx * .22;
      bars.forEach(function (q, i) { var d = data[i]; q.b.visible = !!d; if (!d) return; q.b.position.x = (i - (data.length - 1) / 2) * .73; var k = o.still ? tt : Math.max(0, Math.min(1, tt * 1.35 - i / data.length * .35)), v = H(d[0] + (d[1] - d[0]) * k); q.h += (v - q.h) * (o.still ? 1 : .14); q.y.scale.y = q.h; q.y.position.y = -2.1 + q.h / 2; q.c.position.y = -2.1 + q.h; q.k.position.y = -2.1 + H(d[0]); q.m.color.copy(c0).lerp(c1, k); }); });
    return function (d, t) { data = d; tt = t; if (o.still) o.draw(); };
  };
})();
