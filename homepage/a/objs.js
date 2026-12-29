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
  var make = {
    mic: function () { var g = new T.Group(), h = new T.Group(); g.add(h); h.rotation.z = -.55;
      add(h, new T.SphereGeometry(.78, 48, 32), mat(0xc9d4ea, .85, .35), 0, 1.15); var w = new T.Mesh(new T.SphereGeometry(.795, 26, 18), new T.MeshBasicMaterial({ color: 0x5b6c96, wireframe: true })); w.position.y = 1.15; h.add(w);
      add(h, new T.CylinderGeometry(.62, .62, .2, 48), mat(C.gold), 0, .58); add(h, new T.CylinderGeometry(.54, .34, 2.1, 48), mat(C.navy), 0, -.56); add(h, new T.CylinderGeometry(.34, .3, .16, 48), mat(0xc9d4ea, .9, .2), 0, -1.68); add(h, new T.BoxGeometry(.16, .4, .1), mat(C.gold), 0, -.2, .47); return g; },
    peak: function () { var g = new T.Group(); [[-.85, -.35, -.2, 1.05, 1.9, C.sky], [.95, -.5, -.1, .9, 1.6, C.sky], [.1, 0, .25, 1.35, 2.6, C.blue]].forEach(function (p) { add(g, new T.ConeGeometry(p[3], p[4], 6), mat(p[5], 0, .5, true), p[0], p[1] - (2.6 - p[4]) / 2 + .1, p[2]); var c = add(g, new T.ConeGeometry(p[3] * .36, p[4] * .36, 6), mat(C.white, 0, .5, true), p[0], p[1] - (2.6 - p[4]) / 2 + .1 + p[4] * .325, p[2]); c.scale.setScalar(1.04); });
      add(g, new T.CylinderGeometry(2, 2.05, .22, 64), mat(C.ice), 0, -1.35); add(g, new T.CylinderGeometry(.035, .035, 1, 12), mat(C.white), .1, 1.8, .25); add(g, slab(.6, .38, .05, .05, .02), mat(C.gold), .43, 2.08, .25); return g; },
    goal: function () { var g = new T.Group(), d = new T.Group(); g.add(d); d.rotation.x = Math.PI / 2; [[1.65, C.blue, .3], [1.25, C.white, .38], [.84, C.blue, .46], [.42, C.gold, .54]].forEach(function (p) { add(d, new T.CylinderGeometry(p[0], p[0], p[2], 72), mat(p[1])); });
      var a = new T.Group(); a.position.z = .28; a.rotation.set(-.5, .55, 0); g.add(a); var s = add(a, new T.CylinderGeometry(.05, .05, 2, 16), mat(0xe6ecf8, .8, .25), 0, 0, 1); s.rotation.x = Math.PI / 2; for (var i = 0; i < 4; i++) { var f = add(a, new T.BoxGeometry(.03, .34, .55), mat(C.coral), 0, 0, 1.85); f.rotation.z = i * Math.PI / 4 * 2; f.position.set(Math.sin(i * Math.PI / 2) * .19, Math.cos(i * Math.PI / 2) * .19, 1.85); } return g; },
    cap: function () { var g = new T.Group(); add(g, new T.CylinderGeometry(.92, 1.02, .85, 64), mat(C.navy), 0, -.35); var b = add(g, slab(2.7, 2.7, .1, .12, .05), mat(C.blue), 0, .2); b.rotation.set(-Math.PI / 2, 0, Math.PI / 4); add(g, new T.SphereGeometry(.13, 24, 16), mat(C.gold), 0, .36);
      var c = new T.CatmullRomCurve3([new T.Vector3(0, .36, 0), new T.Vector3(.8, .36, .45), new T.Vector3(1.32, .28, .72), new T.Vector3(1.4, -.4, .76)]); add(g, new T.TubeGeometry(c, 40, .035, 10), mat(C.gold)); add(g, new T.CylinderGeometry(.06, .17, .6, 24), mat(C.gold), 1.4, -.66, .76); g.children.forEach(function (m) { m.position.y -= .05; }); return g; },
    badge: function () { var g = new T.Group(); add(g, slab(2, 2.6, .22, .14, .05), mat(C.white), 0, -.45); add(g, slab(2.02, .62, .2, .16, .05), mat(C.blue), 0, .56); add(g, new T.SphereGeometry(.34, 40, 28), mat(C.gold), 0, -.08, .2); var h = add(g, new T.SphereGeometry(.62, 40, 28, 0, Math.PI * 2, 0, Math.PI / 2), mat(C.gold), 0, -.98, .12); h.scale.set(1, .85, .5);
      add(g, slab(1.2, .13, .06, .04, .02), mat(C.navy), 0, -1.24, .12); add(g, slab(.8, .1, .05, .04, .02), mat(C.sky), 0, -1.48, .12); add(g, new T.BoxGeometry(.42, .2, .2), mat(0xc9d4ea, .9, .2), 0, 1.0);
      [-1, 1].forEach(function (s) { var c = new T.CatmullRomCurve3([new T.Vector3(0, 1.05, 0), new T.Vector3(.45 * s, 1.7, -.1), new T.Vector3(.85 * s, 2.4, -.4)]); add(g, new T.TubeGeometry(c, 30, .07, 10), mat(C.blue)); }); return g; },
    bubble: function () { var g = new T.Group(), s = rr(3, 2.1, .6); add(g, slab(3, 2.1, .6, .5, .12), mat(C.gold)); var t = new T.Shape(); t.moveTo(-.9, -.9); t.lineTo(-.1, -.9); t.lineTo(-.95, -1.75); t.lineTo(-.9, -.9); add(g, new T.ExtrudeGeometry(t, { depth: .4, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 5 }), mat(C.gold), 0, 0, -.2); [-.75, 0, .75].forEach(function (x) { add(g, new T.SphereGeometry(.23, 32, 24), mat(C.white), x, 0, .36); }); return g; },
    plane: function () { var g = new T.Group(), v = [[0, 0, 2], [-1.5, .35, -1.3], [-.18, .05, -1.1], [.18, .05, -1.1], [1.5, .35, -1.3], [0, -.62, -1.15]]; function tri(a, c) { var b = new T.BufferGeometry(), p = []; a.forEach(function (i) { p.push.apply(p, v[i]); }); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); b.computeVertexNormals(); var m = mat(c, 0, .45); m.side = T.DoubleSide; add(g, b, m); } tri([0, 1, 2], C.white); tri([0, 3, 4], C.white); tri([0, 2, 5], C.sky); tri([0, 5, 3], 0x6d9bf5); return g; }
  };
  window.TMPMake = make; window.TMPStudio = studio;
  window.TMPProgram = function (canvas) {
    var o = studio(canvas, 11.5, .6), items = ['mic', 'peak', 'goal', 'cap', 'badge'].map(function (n) { var g = make[n](); g.visible = false; o.s.add(g); return g; }), cur = 0, p = 1, last = 0; items[0].visible = true;
    o.start(function (t) { var dt = Math.min(.05, Math.max(0, t - last)); last = t; p = Math.min(1, p + dt * 1.7); var e = o.still ? 1 : 1 - Math.pow(1 - p, 3), g = items[cur]; g.scale.setScalar(.35 + .65 * e + Math.sin(e * Math.PI) * .12); g.rotation.set(.12 + o.my * .3, -.45 + Math.sin(t * .8) * .22 + o.mx * .6 + (1 - e) * 5, 0); g.position.y = Math.sin(t * 1.3) * .1 - .05; });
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
