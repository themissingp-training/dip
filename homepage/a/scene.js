/* 3D magnifying glass with the letter P, for The Missing P homepage. Needs three.js (window.THREE). */
window.TMPScene = function (canvas, opts) {
  opts = opts || {};
  var T = window.THREE, still = (T.ColorManagement.enabled = true, opts.still) || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var r = new T.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.NoToneMapping;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  var s = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 60); cam.position.set(0, 0, 12.4);
  // soft studio reflections
  var env = new T.Scene(); env.background = new T.Color(0x2a4fb0);
  [[0, 6, 0, 9, .2, 9, 2.6], [-7, 1, 2, .2, 8, 4, 2.2], [7, 2, 3, .2, 5, 3, 1.8], [0, 0, 9, 5, 2, .2, 1.4], [0, -6, 0, 9, .2, 9, .1]].forEach(function (b) {
    var m = new T.Mesh(new T.BoxGeometry(b[3], b[4], b[5]), new T.MeshBasicMaterial()); m.material.color.setScalar(b[6]); m.position.set(b[0], b[1], b[2]); env.add(m);
  });
  var pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(env, 0.03).texture;
  var key = new T.DirectionalLight(0xffffff, .95); key.position.set(-4, 6, 8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.camera.left = key.shadow.camera.bottom = -5; key.shadow.camera.right = key.shadow.camera.top = 5; s.add(key);
  var g = new T.Group(); s.add(g);
  var chrome = new T.MeshStandardMaterial({ color: 0xf2f5fb, metalness: 1, roughness: .13 });
  var dark = new T.MeshPhysicalMaterial({ color: 0x0a1c4a, metalness: .2, roughness: .28, clearcoat: 1, clearcoatRoughness: .1 });
  var yellow = new T.MeshPhysicalMaterial({ color: 0xffa000, metalness: 0, roughness: .3, clearcoat: 1, clearcoatRoughness: .08 });
  function mesh(geo, mat, p, cast) { var m = new T.Mesh(geo, mat); m.castShadow = cast !== false; m.receiveShadow = true; (p || g).add(m); return m; }
  var lens = new T.Group(); lens.position.set(-.62, .66, 0); g.add(lens);
  mesh(new T.TorusGeometry(2.02, .2, 40, 140), chrome, lens);
  mesh(new T.TorusGeometry(1.83, .06, 24, 140), dark, lens);
  var back = mesh(new T.CircleGeometry(1.84, 90), new T.MeshStandardMaterial({ color: 0xcfe2ff, roughness: .35, metalness: 0, envMapIntensity: .35 }), lens, false); back.position.z = -.3;
  var glass = mesh(new T.SphereGeometry(4.1, 80, 40, 0, Math.PI * 2, 0, .464), new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .13, roughness: .02, metalness: 0, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false }), lens, false);
  glass.rotation.x = Math.PI / 2; glass.position.z = -3.66 + .5; glass.receiveShadow = false;
  // the letter P
  var sh = new T.Shape(); sh.moveTo(-.72, -1.15); sh.lineTo(-.72, 1.15); sh.absarc(.12, .42, .73, Math.PI / 2, -Math.PI / 2, true); sh.lineTo(-.2, -.31); sh.lineTo(-.2, -1.15); sh.lineTo(-.72, -1.15);
  var h = new T.Path(); h.moveTo(-.2, .72); h.absarc(.1, .42, .3, Math.PI / 2, -Math.PI / 2, true); h.lineTo(-.2, .12); h.lineTo(-.2, .72); sh.holes.push(h);
  var pg = new T.ExtrudeGeometry(sh, { depth: .42, bevelEnabled: true, bevelSize: .06, bevelThickness: .08, bevelSegments: 8, curveSegments: 48 }); pg.center();
  var P = mesh(pg, yellow, lens); P.position.z = .2; P.scale.setScalar(1.04);
  // handle
  var hd = new T.Group(); hd.position.copy(lens.position); hd.rotation.z = -Math.PI * .75 + Math.PI; hd.rotation.z = Math.PI / 4; g.add(hd);
  function cyl(a, b, len, y, mat) { var m = mesh(new T.CylinderGeometry(a, b, len, 48), mat, hd); m.position.y = y; return m; }
  cyl(.13, .13, .5, -2.4, chrome); cyl(.25, .25, .22, -2.68, chrome);
  var pts = [[0, 0], [.27, 0], [.3, .08], [.33, .9], [.36, 1.8], [.33, 2.1], [.2, 2.24], [0, 2.28]].map(function (p) { return new T.Vector2(p[0], p[1]); });
  var grip = mesh(new T.LatheGeometry(new T.SplineCurve(pts.slice(1)).getPoints(50), 64), dark, hd); grip.rotation.x = Math.PI; grip.position.y = -2.78;
  cyl(.37, .37, .1, -3.0, yellow);
  // five small spheres, one for each program
  var dots = [], cs = [0xffb300, 0xffffff, 0xff7a59, 0x7db4ff, 0xffffff];
  cs.forEach(function (c, i) { var m = mesh(new T.SphereGeometry([.2, .13, .17, .24, .1][i], 40, 40), new T.MeshPhysicalMaterial({ color: c, roughness: .25, clearcoat: 1 }), s, false); dots.push(m); });
  var tx = 0, ty = 0, mx = 0, my = 0, on = true, id;
  function size() { var w = canvas.clientWidth || 600, hh = canvas.clientHeight || 600; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix(); }
  function frame(t) {
    t = still ? 1.1 : t / 1000; mx += (tx - mx) * .06; my += (ty - my) * .06;
    g.rotation.set(.1 + Math.sin(t * .7) * .07 + my * .28, -.32 + Math.sin(t * .5) * .24 + mx * .5, Math.sin(t * .4) * .03); g.position.y = .1 + Math.sin(t * .9) * .09;
    P.rotation.y = Math.sin(t * .8) * .28;
    dots.forEach(function (d, i) { var a = t * .22 + i * 1.2566; d.position.set(Math.cos(a) * 3.1, Math.sin(a * 1.0) * 2.7, Math.sin(a + i) * 1.3); });
    r.render(s, cam);
  }
  function loop(t) { if (on) frame(t); id = requestAnimationFrame(loop); }
  function move(e) { var b = canvas.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / b.width)); ty = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / b.height)); }
  size(); frame(1100);
  var ro = new ResizeObserver(function () { size(); frame(performance.now()); }); ro.observe(canvas);
  var io = new IntersectionObserver(function (e) { on = e[0].isIntersecting; }); io.observe(canvas);
  if (!still) { window.addEventListener('pointermove', move); id = requestAnimationFrame(loop); }
  return function () { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); r.dispose(); };
};
