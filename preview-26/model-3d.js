/* ---------------------------------------------------------------------------
 * Preview 26 — interactive 3D machine viewer + model builders
 * ---------------------------------------------------------------------------
 * Classic script (no bundler, no ES modules) using the vendored three.js UMD
 * build. three.js is injected on demand the first time a viewer scrolls close
 * to the viewport, so product pages that are never scrolled stay light.
 *
 * Everything is modelled procedurally from the specification in
 * model-3d-specs.js: real overall dimensions in millimetres, a parametric
 * machine skeleton per family, and a per-family animation.
 * ------------------------------------------------------------------------- */
(function () {
  "use strict";

  var SPECS = window.SAHAND_MODEL3D_SPECS;
  var CATS = window.SAHAND_MODEL3D_CATS || { cutting: 1, welding: 1, marking: 1, cleaning: 1 };
  if (!SPECS) return;

  var THREE_URL = "assets/vendor/three.min.js?v=152";
  var THREE_BASE = "assets/vendor/";
  var LOGO_URL = "../preview-19/assets/logo-sahand-red.jpg";
  var MM = 0.001; /* 1 unit = 1 m ; models are authored in millimetres */

  /* ======================================================================
   * three.js loader
   * ==================================================================== */
  var threePromise = null;
  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threePromise) return threePromise;
    threePromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = THREE_URL;
      s.async = true;
      s.onload = function () {
        window.THREE ? resolve(window.THREE) : reject(new Error("three.js missing"));
      };
      s.onerror = function () {
        reject(new Error("three.js failed to load"));
      };
      document.head.appendChild(s);
    });
    return threePromise;
  }

  /* ======================================================================
   * small helpers
   * ==================================================================== */
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function smoothstep(t) {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  }
  function pingPong(t, period) {
    var p = (t % (period * 2)) / period;
    return p < 1 ? p : 2 - p;
  }

  /* ======================================================================
   * textures (procedural, no external files)
   * ==================================================================== */
  var texCache = {};

  function canvasTex(THREE, key, w, h, draw, opts) {
    if (texCache[key]) return texCache[key];
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    var t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    if (opts && opts.repeat) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(opts.repeat[0], opts.repeat[1]);
    }
    texCache[key] = t;
    return t;
  }

  function gridTexture(THREE) {
    return canvasTex(THREE, "grid", 256, 256, function (g, w, h) {
      g.fillStyle = "#7f8b9a";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(255,255,255,.16)";
      g.lineWidth = 2;
      for (var i = 0; i <= 4; i++) {
        g.beginPath();
        g.moveTo((i * w) / 4, 0);
        g.lineTo((i * w) / 4, h);
        g.stroke();
        g.beginPath();
        g.moveTo(0, (i * h) / 4);
        g.lineTo(w, (i * h) / 4);
        g.stroke();
      }
    }, { repeat: [8, 8] });
  }

  function metalTexture(THREE) {
    return canvasTex(THREE, "metal", 256, 256, function (g, w, h) {
      g.fillStyle = "#cfd6de";
      g.fillRect(0, 0, w, h);
      for (var i = 0; i < 2600; i++) {
        var x = Math.random() * w,
          y = Math.random() * h,
          v = 200 + Math.random() * 55;
        g.fillStyle = "rgba(" + v + "," + v + "," + (v + 6) + ",.35)";
        g.fillRect(x, y, 1 + Math.random() * 3, 1);
      }
    }, { repeat: [3, 3] });
  }

  function rustTexture(THREE) {
    return canvasTex(THREE, "rust", 256, 256, function (g, w, h) {
      g.fillStyle = "#6d5340";
      g.fillRect(0, 0, w, h);
      for (var i = 0; i < 900; i++) {
        var x = Math.random() * w,
          y = Math.random() * h,
          r = 3 + Math.random() * 16;
        var c = Math.random();
        g.fillStyle =
          c < 0.36 ? "rgba(120,74,42,.55)" : c < 0.7 ? "rgba(60,42,30,.5)" : "rgba(150,108,66,.4)";
        g.beginPath();
        g.arc(x, y, r, 0, 6.283);
        g.fill();
      }
    }, { repeat: [2, 2] });
  }

  function screenTexture(THREE, title, subtitle, accent) {
    return canvasTex(THREE, "screen:" + title + subtitle, 512, 320, function (g, w, h) {
      var grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#0d1a2b");
      grad.addColorStop(1, "#050b14");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = accent;
      g.fillRect(0, 0, w, 14);
      g.fillStyle = "rgba(98,226,229,.14)";
      for (var i = 0; i < h; i += 8) g.fillRect(0, i, w, 2);
      g.fillStyle = "#eaf3ff";
      g.font = "600 44px system-ui,Segoe UI,sans-serif";
      g.fillText("SAHAND LASER", 26, 92);
      g.fillStyle = accent;
      g.font = "700 34px system-ui,Segoe UI,sans-serif";
      g.fillText(subtitle, 26, 150);
      g.strokeStyle = "rgba(255,255,255,.22)";
      g.lineWidth = 3;
      g.strokeRect(26, 190, w - 52, 96);
      g.fillStyle = "rgba(98,226,229,.85)";
      g.fillRect(44, 214, 120 + Math.random() * 180, 12);
      g.fillRect(44, 240, 90 + Math.random() * 220, 12);
      g.fillStyle = "rgba(255,72,89,.9)";
      g.fillRect(44, 266, 70 + Math.random() * 120, 12);
    });
  }

  var logoPromise = null;
  function logoTexture(THREE) {
    if (logoPromise) return logoPromise;
    logoPromise = new Promise(function (resolve) {
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        var c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        var g = c.getContext("2d");
        g.drawImage(img, 0, 0);
        try {
          var d = g.getImageData(0, 0, c.width, c.height);
          var a = d.data;
          for (var i = 0; i < a.length; i += 4) {
            if (a[i] > 238 && a[i + 1] > 238 && a[i + 2] > 238) a[i + 3] = 0;
          }
          g.putImageData(d, 0, 0);
        } catch (e) {}
        var t = new THREE.CanvasTexture(c);
        t.anisotropy = 4;
        resolve(t);
      };
      img.onerror = function () {
        resolve(null);
      };
      img.src = LOGO_URL;
    });
    return logoPromise;
  }

  /* ======================================================================
   * model context: materials + primitive helpers + decal slots
   * ==================================================================== */
  function makeCtx(THREE, spec, code) {
    var accent = spec.accent || "#ff4859";
    var mats = {
      body: new THREE.MeshStandardMaterial({ color: 0x2b3543, metalness: 0.42, roughness: 0.48 }),
      body2: new THREE.MeshStandardMaterial({ color: 0x3a475a, metalness: 0.4, roughness: 0.52 }),
      light: new THREE.MeshStandardMaterial({ color: 0xe7ecf2, metalness: 0.22, roughness: 0.5 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x171d26, metalness: 0.5, roughness: 0.6 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xb9c3ce, metalness: 0.85, roughness: 0.32 }),
      rail: new THREE.MeshStandardMaterial({ color: 0x8e99a6, metalness: 0.9, roughness: 0.25 }),
      accent: new THREE.MeshStandardMaterial({
        color: new THREE.Color(accent),
        metalness: 0.35,
        roughness: 0.4
      }),
      accentSoft: new THREE.MeshStandardMaterial({
        color: new THREE.Color(accent),
        metalness: 0.2,
        roughness: 0.55,
        transparent: true,
        opacity: 0.55
      }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x23272e, metalness: 0.1, roughness: 0.9 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0xbfe6ff,
        metalness: 0,
        roughness: 0.06,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide
      }),
      panel: new THREE.MeshStandardMaterial({ color: 0xd8dee6, metalness: 0.55, roughness: 0.4 }),
      sheet: new THREE.MeshStandardMaterial({ color: 0xc6ced8, metalness: 0.75, roughness: 0.3 }),
      rust: new THREE.MeshStandardMaterial({ map: rustTexture(THREE), metalness: 0.35, roughness: 0.85 }),
      clean: new THREE.MeshStandardMaterial({ map: metalTexture(THREE), metalness: 0.9, roughness: 0.18 }),
      beam: new THREE.MeshBasicMaterial({
        color: new THREE.Color(accent),
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }),
      hot: new THREE.MeshBasicMaterial({
        color: 0xffe6b0,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    };

    var ctx = {
      THREE: THREE,
      spec: spec,
      code: code,
      accent: accent,
      mats: mats,
      group: new THREE.Group(),
      decals: [],
      updaters: [],
      screens: []
    };

    var edgeMat = new THREE.LineBasicMaterial({ color: 0x0b0f16, transparent: true, opacity: 0.32 });

    ctx.box = function (w, h, d, mat, x, yBase, z, opts) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x || 0, (yBase || 0) + h / 2, z || 0);
      if (!opts || opts.edges !== false) {
        var e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 32), edgeMat);
        m.add(e);
      }
      ctx.group.add(m);
      return m;
    };
    ctx.cyl = function (rTop, rBot, h, mat, x, yBase, z, seg, rotZ, rotX) {
      var m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg || 24, 1, false), mat);
      m.position.set(x || 0, (yBase || 0) + h / 2, z || 0);
      if (rotZ) m.rotation.z = rotZ;
      if (rotX) m.rotation.x = rotX;
      ctx.group.add(m);
      return m;
    };
    ctx.panel = function (w, h, mat, x, yBase, z, rx, ry, rz) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, h), mat);
      m.position.set(x || 0, (yBase || 0) + h / 2, z || 0);
      if (rx) m.rotation.x = rx;
      if (ry) m.rotation.y = ry;
      if (rz) m.rotation.z = rz;
      ctx.group.add(m);
      return m;
    };
    ctx.cone = function (r, h, mat, x, yBase, z) {
      var m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20), mat);
      m.position.set(x, yBase + h / 2, z);
      ctx.group.add(m);
      return m;
    };
    ctx.tube = function (points, r, mat, seg) {
      var curve = new THREE.CatmullRomCurve3(
        points.map(function (p) {
          return new THREE.Vector3(p[0], p[1], p[2]);
        })
      );
      var m = new THREE.Mesh(new THREE.TubeGeometry(curve, seg || 40, r, 10, false), mat);
      ctx.group.add(m);
      return m;
    };
    ctx.screen = function (w, h, x, y, z, ry, title) {
      var tex = screenTexture(THREE, code, title || spec.model || code, accent);
      var mat = new THREE.MeshBasicMaterial({ map: tex });
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.set(x, y, z);
      if (ry) m.rotation.y = ry;
      ctx.group.add(m);
      ctx.screens.push(m);
      return m;
    };
    ctx.addDecal = function (w, x, y, z, ry) {
      var mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 });
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w, (w * 153) / 437), mat);
      m.position.set(x, y, z);
      m.rotation.y = ry || 0;
      ctx.group.add(m);
      ctx.decals.push({ mesh: m, mat: mat });
      return m;
    };

    /* -- spark burst: a reusable Points puff --------------------------------- */
    ctx.sparks = function (count, color, size) {
      var n = count || 90;
      var pos = new Float32Array(n * 3);
      var life = new Float32Array(n);
      var vel = new Float32Array(n * 3);
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      var mat = new THREE.PointsMaterial({
        color: new THREE.Color(color || 0xffcf7a),
        size: size || 0.022,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
      });
      var pts = new THREE.Points(geo, mat);
      pts.frustumCulled = false;
      ctx.group.add(pts);
      var rate = 0;
      function spawn(i) {
        pos[i * 3] = (Math.random() - 0.5) * 0.05;
        pos[i * 3 + 1] = 0;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 0.05;
        vel[i * 3] = (Math.random() - 0.5) * 0.9;
        vel[i * 3 + 1] = -0.35 - Math.random() * 1.1;
        vel[i * 3 + 2] = (Math.random() - 0.5) * 0.9;
        life[i] = 0.28 + Math.random() * 0.42;
      }
      for (var i = 0; i < n; i++) {
        spawn(i);
        life[i] = Math.random() * 0.6;
      }
      pts.userData.step = function (dt) {
        rate += dt;
        for (var i = 0; i < n; i++) {
          life[i] -= dt;
          if (life[i] <= 0) spawn(i);
          pos[i * 3] += vel[i * 3] * dt;
          pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
          pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
          vel[i * 3 + 1] -= 3.4 * dt;
          if (pos[i * 3 + 1] < -0.02) {
            pos[i * 3 + 1] = -0.02;
            vel[i * 3 + 1] *= -0.25;
            vel[i * 3] *= 0.6;
            vel[i * 3 + 2] *= 0.6;
          }
        }
        geo.attributes.position.needsUpdate = true;
      };
      return pts;
    };

    /* -- sound-proof "process glow" point ------------------------------------ */
    ctx.glow = function (r, color) {
      var m = new THREE.Mesh(
        new THREE.SphereGeometry(r || 0.02, 14, 12),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(color || 0xffe8b8),
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      ctx.group.add(m);
      return m;
    };
    return ctx;
  }

  /* ======================================================================
   * shared sub-assemblies
   * ==================================================================== */
  function casters(ctx, w, d, y, mat) {
    var m = mat || ctx.mats.rubber;
    var x = w / 2 - 90,
      z = d / 2 - 90;
    [
      [-x, -z],
      [x, -z],
      [-x, z],
      [x, z]
    ].forEach(function (p) {
      ctx.cyl(52, 52, 26, m, p[0], y - 26, p[1], 16, Math.PI / 2);
      ctx.box(60, 30, 40, ctx.mats.dark, p[0], y - 8, p[1], { edges: false });
    });
  }

  function ventGrill(ctx, w, h, x, y, z, ry) {
    for (var i = 0; i < 6; i++) {
      var bar = ctx.box(w, h / 12, 6, ctx.mats.dark, 0, 0, 0, { edges: false });
      bar.position.set(x, y - h / 2 + ((i + 0.5) * h) / 6, z);
      if (ry) bar.rotation.y = ry;
    }
  }

  /* a stack of fins (heat exchanger / cooling unit look) */
  function fins(ctx, w, h, d, x, yBase, z, mat) {
    var n = Math.max(4, Math.round(w / 34));
    for (var i = 0; i < n; i++) {
      ctx.box(12, h, d * 0.92, mat || ctx.mats.steel, x - w / 2 + ((i + 0.5) * w) / n, yBase, z, {
        edges: false
      });
    }
  }

  /* handheld laser welding / cleaning gun */
  function laserGun(ctx, len, mat, accentMat) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CapsuleGeometry(38, len * 0.5, 8, 16), mat || ctx.mats.body);
    body.rotation.z = Math.PI / 2;
    body.position.set(len * 0.18, 0, 0);
    g.add(body);
    var collar = new THREE.Mesh(new THREE.CylinderGeometry(42, 42, 34, 20), accentMat || ctx.mats.accent);
    collar.rotation.z = Math.PI / 2;
    collar.position.set(-len * 0.16, 0, 0);
    g.add(collar);
    var barrel = new THREE.Mesh(new THREE.CylinderGeometry(26, 30, len * 0.34, 20), ctx.mats.steel);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(-len * 0.42, 0, 0);
    g.add(barrel);
    var nozzle = new THREE.Mesh(new THREE.ConeGeometry(20, 40, 18), ctx.mats.steel);
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.set(-len * 0.62, 0, 0);
    g.add(nozzle);
    var handle = new THREE.Mesh(new THREE.BoxGeometry(46, 90, 34), ctx.mats.rubber);
    handle.position.set(len * 0.06, -72, 0);
    handle.rotation.z = -0.22;
    g.add(handle);
    var trigger = new THREE.Mesh(new THREE.BoxGeometry(16, 26, 24), ctx.mats.accent);
    trigger.position.set(len * 0.02, -34, 0);
    g.add(trigger);
    ctx.group.add(g);
    return g;
  }

  /* ======================================================================
   * FAMILY BUILDERS  (each returns { group, update, focus })
   * ==================================================================== */
  var BUILDERS = {};

  /* ---------------------------------------------------------------- flatbed */
  BUILDERS.flatbed = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var spec = ctx.spec;
    var tables = spec.tables || 1;
    var enclosed = !!spec.enclosed;
    var baseH = Math.round(H * (enclosed ? 0.3 : 0.42));
    var wallT = 70;

    /* --- under-frame --- */
    ctx.box(L, baseH, W, ctx.mats.body, 0, 0, 0);
    ctx.box(L * 0.98, 26, W * 0.98, ctx.mats.accent, 0, baseH * 0.62, 0, { edges: false });
    /* levelling feet */
    var fx = L / 2 - 160,
      fz = W / 2 - 150;
    [
      [-fx, -fz],
      [fx, -fz],
      [-fx, fz],
      [fx, fz]
    ].forEach(function (p) {
      ctx.cyl(70, 90, 70, ctx.mats.dark, p[0], -70 + 70 * 0, p[1], 14);
    });

    /* --- table surface --- */
    var tableTop = baseH;
    ctx.box(L, 36, W, ctx.mats.steel, 0, tableTop, 0, { edges: false });
    /* honeycomb / slat grid */
    var slats = Math.max(12, Math.round(W / 130));
    for (var i = 0; i < slats; i++) {
      var zz = -W / 2 + ((i + 0.5) * W) / slats;
      ctx.box(L * 0.985, slatThk(), W / slats - 14, ctx.mats.rail, 0, tableTop + 8, zz, { edges: false });
    }
    function slatThk() {
      return 12;
    }

    /* --- gantry --- */
    var railY = tableTop + 40;
    var colH = Math.round(H * (enclosed ? 0.42 : 0.52));
    var gantry = new T.Group();
    var beamZ = -W / 2 + 120,
      beamZ2 = W / 2 - 120;
    var leftCol = ctx.box(230, colH, 210, ctx.mats.body2, 0, railY, beamZ);
    var rightCol = ctx.box(230, colH, 210, ctx.mats.body2, 0, railY, beamZ2);
    var beam = ctx.box(2 * 120 + 120, 180, W - 200, ctx.mats.body2, 0, railY + colH - 180, 0);
    [leftCol, rightCol, beam].forEach(function (m) {
      ctx.group.remove(m);
      gantry.add(m);
    });
    /* linear guides + rack on the beam */
    var guide = new T.Mesh(new T.BoxGeometry(70, 40, W - 260), ctx.mats.rail);
    guide.position.set(-120, railY + colH - 60, 0);
    gantry.add(guide);
    var guide2 = guide.clone();
    guide2.position.x = 120;
    gantry.add(guide2);

    /* Z carriage + cutting head */
    var head = new T.Group();
    var zBody = new T.Mesh(new T.BoxGeometry(230, 300, 260), ctx.mats.body2);
    head.add(zBody);
    var headAudit = new T.Mesh(new T.CylinderGeometry(90, 110, 150, 20), ctx.mats.body);
    headAudit.position.y = -210;
    head.add(headAudit);
    var headGlowRing = new T.Mesh(new T.CylinderGeometry(112, 112, 26, 20), ctx.mats.accent);
    headGlowRing.position.y = -282;
    head.add(headGlowRing);
    var nozzle = new T.Mesh(new T.ConeGeometry(26, 70, 18), ctx.mats.steel);
    nozzle.position.y = -350;
    nozzle.rotation.x = Math.PI;
    head.add(nozzle);
    head.position.set(0, railY + colH - 260, 0);
    gantry.add(head);
    ctx.group.add(gantry);

    var beamMesh = new T.Mesh(
      new T.CylinderGeometry(9, 3, 320, 12, 1, true),
      new T.MeshBasicMaterial({
        color: new T.Color(ctx.accent),
        transparent: true,
        opacity: 0.42,
        blending: T.AdditiveBlending,
        depthWrite: false
      })
    );
    beamMesh.position.y = -190;
    head.add(beamMesh);
    var focal = ctx.glow(22, 0xfff2c8);
    head.add(focal);
    focal.position.y = -352;
    var sparks = ctx.sparks(110, 0xffc27a, 0.02);
    head.add(sparks);
    sparks.position.y = -352;

    /* --- exchange tables (dual) --- */
    var bedL = spec.table ? spec.table[0] : L * 0.62;
    var bedW = spec.table ? spec.table[1] : W * 0.75;
    var sheets = [];
    function addSheet(cx, cz, w, d) {
      var plate = ctx.box(w, 16, d, ctx.mats.sheet, cx, tableTop + 22, cz);
      var cutLineMat = new T.MeshBasicMaterial({
        color: new T.Color(ctx.accent),
        transparent: true,
        opacity: 0.9,
        blending: T.AdditiveBlending,
        depthWrite: false
      });
      var cut = new T.Mesh(new T.BoxGeometry(w * 0.86, 4, 12), cutLineMat);
      cut.position.set(-w * 0.4, 12, 0);
      plate.add(cut);
      plate.children[plate.children.length - 1].matrixAutoUpdate = true;
      cut.userData.grow = true;
      cut.scale.x = 0.02;
      sheets.push(cut);
      return plate;
    }
    if (tables === 2) {
      addSheet(-L * 0.25, 0, bedL * 0.94, bedW);
      addSheet(L * 0.25, 0, bedL * 0.94, bedW);
      var divider = ctx.box(120, 420, W * 0.98, ctx.mats.body, 0, tableTop, 0);
      divider.position.y = tableTop + 210;
    } else {
      addSheet(0, 0, bedL * 0.94, bedW);
    }

    /* --- rotary attachment --- */
    if (spec.rotary) {
      var ry = tableTop + 40;
      var chuckG = new T.Group();
      var chuck = new T.Mesh(new T.CylinderGeometry(120, 120, 150, 24), ctx.mats.steel);
      chuck.rotation.z = Math.PI / 2;
      chuckG.add(chuck);
      for (var j = 0; j < 3; j++) {
        var jaw = new T.Mesh(new T.BoxGeometry(60, 46, 46), ctx.mats.dark);
        jaw.position.set(70, Math.cos((j * 2 * Math.PI) / 3) * 70, Math.sin((j * 2 * Math.PI) / 3) * 70);
        chuckG.add(jaw);
      }
      chuckG.position.set(-bedL * 0.34, ry + 150, 0);
      ctx.group.add(chuckG);
      var rotaryTube = ctx.cyl(45, 45, bedL * 0.72, ctx.mats.steel, bedL * 0.06, ry + 105, 0, 22, 0, Math.PI / 2);
      rotaryTube.rotation.z = Math.PI / 2;
      ctx.group.add(rotaryTube);
      ctx.updaters.push(function (t) {
        rotaryTube.rotation.x = t * 0.7;
      });
    }

    /* --- enclosure --- */
    if (enclosed) {
      var roofY = H - 40;
      var sideH = roofY - tableTop - 60;
      var back = ctx.box(L, sideH, wallT, ctx.mats.body2, 0, tableTop + 60, -W / 2 + wallT / 2);
      ctx.box(L, 40, W, ctx.mats.body, 0, roofY, 0);
      ctx.box(L * 0.999, 40, W * 0.999, ctx.mats.accent, 0, roofY + 18, 0, { edges: false });
      /* front sliding doors with windows */
      var doorW = L * 0.52,
        doorH = sideH * 0.94;
      [-1, 1].forEach(function (sgn) {
        var d = ctx.box(doorW, doorH, 50, ctx.mats.light, (sgn * doorW) / 2 + sgn * 20, tableTop + 70, W / 2 - 40);
        var win = ctx.box(doorW * 0.82, doorH * 0.62, 12, ctx.mats.glass, 0, doorH * 0.12, 20);
        d.add(win);
        win.position.set(0, 0, 26);
        var handle = ctx.box(60, 140, 34, ctx.mats.steel, sgn * (doorW / 2 - 40), doorH * 0.2, 30);
        d.add(handle);
        handle.position.set(sgn * (doorW / 2 - 46), 0, 32);
        d.position.x = (sgn * doorW) / 2 + sgn * 20;
      });
      /* side windows */
      [-1, 1].forEach(function (sgn) {
        var sw = ctx.box(20, sideH * 0.6, W * 0.6, ctx.mats.glass, (sgn * L) / 2 - 30, tableTop + 140, 0);
        sw.position.x = (sgn * L) / 2 - 26;
      });
      ctx.addDecal(560, -L * 0.28, tableTop + 60 + sideH * 0.72, -W / 2 + wallT + 2, 0);
    }

    /* --- laser source + chiller cabinets behind --- */
    var srcW = 620,
      srcH = 780,
      srcD = 700;
    var src = ctx.box(srcW, srcH, srcD, ctx.mats.light, -L / 2 + srcW / 2 + 220, 0, -W / 2 - srcD / 2 - 60);
    ctx.screen(300, 150, -L / 2 + srcW / 2 + 220, srcH * 0.62, -W / 2 - 60 - srcD / 2 + 4, 0, spec.power + "W");
    ctx.addDecal(340, -L / 2 + srcW / 2 + 220, srcH * 0.22, -W / 2 - 60 - srcD / 2 - 2, Math.PI);
    if (spec.power >= 3000) {
      var chW = 620,
        chH = 820,
        chD = 620;
      ctx.box(chW, chH, chD, ctx.mats.light, -L / 2 + srcW + chW / 2 + 320, 0, -W / 2 - chD / 2 - 60);
      ctx.box(chW * 0.8, chH * 0.5, 20, ctx.mats.dark, -L / 2 + srcW + chW / 2 + 320, chH * 0.3, -W / 2 - 60 - chD - 6, {
        edges: false
      });
      var fan = ctx.cyl(150, 150, 24, ctx.mats.rail, -L / 2 + srcW + chW / 2 + 320, chH * 0.55, -W / 2 - 60 - chD - 10, 24, 0, Math.PI / 2);
    }

    /* --- control console on an arm --- */
    var conX = L / 2 - 260,
      conZ = W / 2 + 320;
    ctx.cyl(70, 70, railY + colH - 300, ctx.mats.dark, conX, 0, conZ, 16);
    var con = ctx.box(620, 460, 180, ctx.mats.body2, 0, 0, 0);
    con.position.set(conX, railY + colH - 210, conZ);
    con.rotation.x = -0.35;
    ctx.screen(520, 280, conX, railY + colH - 210, conZ + 96, 0, (spec.model || "") + " | " + spec.power + "W");
    /* --- animation -------------------------------------------------------- */
    var gantrySpan = L - 1400;
    var sheet = sheets[0];
    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.16, 1);
      gantry.position.x = lerp(-gantrySpan / 2, gantrySpan / 2, p);
      head.position.z = Math.sin(t * 0.55) * (W * 0.3);
      var cutting = true;
      beamMesh.visible = cutting;
      beamMesh.material.opacity = 0.28 + 0.22 * Math.abs(Math.sin(t * 9));
      focal.material.opacity = 0.5 + 0.5 * Math.abs(Math.sin(t * 11));
      focal.scale.setScalar(0.85 + 0.3 * Math.abs(Math.sin(t * 13)));
      sparks.userData.step(dt);
      sheets.forEach(function (cut, i) {
        var localP = clamp((p - i * 0.5) * 2, 0, 1);
        cut.scale.x = 0.02 + localP * 0.98;
      });
    });

    return { group: ctx.group, focus: [1.15, 0.55, 0.95] };
  };

  /* ------------------------------------------------------------------- tube */
  BUILDERS.tube = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var bedH = Math.round(H * 0.34);
    var tubeY = bedH + 210;
    var tubeLen = ctx.spec.tube ? ctx.spec.tube[0] : L * 0.6;
    var tubeR = ctx.spec.tube ? ctx.spec.tube[1] / 2 : 80;

    /* bed + leveling feet */
    ctx.box(L, bedH, W, ctx.mats.body, 0, 0, 0);
    ctx.box(L * 0.99, 22, W * 0.98, ctx.mats.accent, 0, bedH * 0.7, 0, { edges: false });
    var fx = L / 2 - 200,
      fz = W / 2 - 130;
    [
      [-fx, -fz],
      [fx, -fz],
      [-fx, fz],
      [fx, fz]
    ].forEach(function (p) {
      ctx.cyl(60, 80, 90, ctx.mats.dark, p[0], -90, p[1], 14);
    });

    /* guide rails along the bed */
    ctx.box(L * 0.98, 60, 90, ctx.mats.rail, 0, bedH, -W / 2 + 90, { edges: false });
    ctx.box(L * 0.98, 60, 90, ctx.mats.rail, 0, bedH, W / 2 - 90, { edges: false });

    /* front chuck + steady rest + tail stock */
    var chuckX = -L / 2 + 600;
    var chuck = new T.Group();
    var chuckBody = new T.Mesh(new T.CylinderGeometry(200, 200, 220, 26), ctx.mats.steel);
    chuckBody.rotation.z = Math.PI / 2;
    chuck.add(chuckBody);
    var chuckFace = new T.Mesh(new T.CylinderGeometry(210, 210, 30, 26), ctx.mats.dark);
    chuckFace.rotation.z = Math.PI / 2;
    chuckFace.position.x = 110;
    chuck.add(chuckFace);
    for (var j = 0; j < 4; j++) {
      var jaw = new T.Mesh(new T.BoxGeometry(120, 60, 90), ctx.mats.accent);
      var ang = (j * 2 * Math.PI) / 4 + Math.PI / 4;
      jaw.position.set(0, Math.cos(ang) * 140, Math.sin(ang) * 140);
      jaw.rotation.x = -ang;
      chuck.add(jaw);
    }
    chuck.position.set(chuckX, tubeY, 0);
    ctx.group.add(chuck);
    ctx.box(700, 320, W * 0.8, ctx.mats.body2, chuckX - 200, 0, 0);

    var tail = ctx.box(420, 330, W * 0.7, ctx.mats.body2, L / 2 - 520, 0, 0);
    var tailCone = ctx.cyl(40, 150, 220, ctx.mats.steel, L / 2 - 520, tubeY - 90, 0, 20);
    tailCone.rotation.z = -Math.PI / 2;
    tailCone.position.set(L / 2 - 760, tubeY, 0);
    ctx.group.add(tailCone);

    /* two steady rests under the tube */
    [-L * 0.12, L * 0.24].forEach(function (x) {
      ctx.box(200, 260, W * 0.52, ctx.mats.body2, x, bedH + 60, 0);
      ctx.cyl(90, 90, 70, ctx.mats.rail, x, tubeY - 90, 0, 18);
    });

    /* the tube itself */
    var tube = ctx.cyl(tubeR, tubeR, tubeLen, ctx.mats.steel, 0, tubeY - tubeR, 0, 30);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(chuckX + 260 + tubeLen / 2, tubeY, 0);
    ctx.group.add(tube);
    ctx.updaters.push(function (t) {
      tube.rotation.x = t * 1.1;
    });

    /* flying cutting head on a linear carriage */
    var carriage = new T.Group();
    var cBody = new T.Mesh(new T.BoxGeometry(340, 260, 300), ctx.mats.body2);
    carriage.add(cBody);
    var boom = new T.Mesh(new T.BoxGeometry(180, 60, 140), ctx.mats.steel);
    boom.position.set(-190, 40, 0);
    carriage.add(boom);
    var headBox = new T.Mesh(new T.BoxGeometry(190, 200, 200), ctx.mats.body);
    headBox.position.set(-330, -40, 0);
    carriage.add(headBox);
    var nozzle = new T.Mesh(new T.ConeGeometry(24, 80, 16), ctx.mats.steel);
    nozzle.position.set(-330, -180, 0);
    nozzle.rotation.x = Math.PI;
    carriage.add(nozzle);
    var ring = new T.Mesh(new T.CylinderGeometry(72, 72, 20, 20), ctx.mats.accent);
    ring.position.set(-330, -130, 0);
    carriage.add(ring);
    carriage.position.set(0, tubeY + 250, 0);
    ctx.group.add(carriage);
    var sparks = ctx.sparks(90, 0xffc27a, 0.018);
    sparks.position.y = -220;
    carriage.add(sparks);
    var focal = ctx.glow(18, 0xfff2c8);
    focal.position.set(-330, -220, 0);
    carriage.add(focal);
    var beamMesh = new T.Mesh(
      new T.CylinderGeometry(6, 3, 210, 10, 1, true),
      new T.MeshBasicMaterial({
        color: new T.Color(ctx.accent),
        transparent: true,
        opacity: 0.4,
        blending: T.AdditiveBlending,
        depthWrite: false
      })
    );
    beamMesh.position.set(-330, -120, 0);
    carriage.add(beamMesh);

    /* control console */
    ctx.box(560, 900, 200, ctx.mats.body2, L / 2 - 260, 0, W / 2 + 150);
    ctx.screen(460, 260, L / 2 - 260, 620, W / 2 + 152, 0, "QG tube | " + ctx.spec.power + "W");
    ctx.addDecal(360, L / 2 - 260, 300, W / 2 + 152, 0);

    /* source cabinet at the head end */
    ctx.box(650, 800, 700, ctx.mats.light, -L / 2 + 300, 0, -W / 2 - 320);
    ctx.addDecal(360, -L / 2 + 300, 240, -W / 2 - 320 - 352, Math.PI);

    var span = tubeLen - 500;
    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.22, 1);
      carriage.position.x = lerp(-span / 2, span / 2, p);
      sparks.userData.step(dt);
      focal.material.opacity = 0.45 + 0.5 * Math.abs(Math.sin(t * 12));
      beamMesh.material.opacity = 0.25 + 0.2 * Math.abs(Math.sin(t * 10));
    });

    return { group: ctx.group, focus: [1.1, 0.6, 0.75] };
  };

  /* --------------------------------------------------------------- handheld */
  BUILDERS.handheld = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var spec = ctx.spec;
    var variant = spec.variant || "medium";
    var cabinetH = variant === "portable" ? H - 90 : H;
    var bright = variant === "4in1" || variant === "modern" || variant === "portable";
    var bodyMat = bright ? ctx.mats.light : ctx.mats.body;
    var hasChiller = variant === "medium" || variant === "hp" || variant === "spot";
    var gunHolder = null;

    /* main cabinet */
    var cab = ctx.box(L, cabinetH, W, bodyMat, 0, 90, 0);
    ctx.box(L * 0.995, 30, W * 0.99, ctx.mats.accent, 0, 90 + cabinetH * 0.66, 0, { edges: false });
    ctx.box(L, 90, W, ctx.mats.dark, 0, 0, 0);
    casters(ctx, L, W, 90);

    /* front door, handle, screen */
    var doorW = L * 0.62,
      doorH = cabinetH * 0.72;
    var door = ctx.box(doorW, doorH, 26, bright ? ctx.mats.light : ctx.mats.body2, 0, 150, W / 2 + 8);
    ctx.box(40, 260, 44, ctx.mats.steel, doorW / 2 - 60, 150 + doorH * 0.36, W / 2 + 26);
    ctx.screen(Math.min(420, L * 0.38), Math.min(240, cabinetH * 0.26), 0, 150 + doorH * 0.62, W / 2 + 22, 0, spec.power + "W");
    ventGrill(ctx, L * 0.3, cabinetH * 0.28, -L * 0.32, 150 + cabinetH * 0.3, W / 2 + 12);
    ctx.addDecal(Math.min(430, L * 0.42), 0, 120 + cabinetH * 0.18, W / 2 + 12, 0);

    /* reel / spool of fiber on the back + torch holder */
    ctx.cyl(Math.min(230, cabinetH * 0.24), Math.min(230, cabinetH * 0.24), 90, ctx.mats.dark, -L * 0.3, cabinetH + 90, W / 2 - 160, 22);
    ctx.cyl(Math.min(120, cabinetH * 0.13), Math.min(120, cabinetH * 0.13), 96, ctx.mats.accent, -L * 0.3, cabinetH + 90, W / 2 - 160, 20);

    /* chiller unit */
    var chillX = null;
    if (hasChiller) {
      var cL = Math.max(600, L * 0.55),
        cH = Math.max(700, cabinetH * 0.72),
        cW = Math.max(500, W * 0.78);
      chillX = L / 2 + cL / 2 + 120;
      ctx.box(cL, cH, cW, ctx.mats.light, chillX, 0, 0);
      ctx.box(cL * 0.9, 22, cW * 0.9, ctx.mats.accent, chillX, cH * 0.72, 0, { edges: false });
      ventGrill(ctx, cL * 0.6, cH * 0.34, chillX, cH * 0.62, cW / 2 + 6);
      ctx.addDecal(280, chillX, cH * 0.26, cW / 2 + 8, 0);
      /* water hoses */
      ctx.tube(
        [
          [L / 2 + 60, 300, -W / 4],
          [L / 2 + 140, 420, -W / 4],
          [chillX - cL / 2 + 40, 380, -cW / 4]
        ],
        26,
        ctx.mats.accent,
        24
      );
    }

    /* work table with a weld seam + the welded part */
    var tableH = 520;
    var tx = -(L / 2 + 900);
    ctx.box(1500, 90, 900, ctx.mats.body2, tx, tableH - 90, 300);
    ctx.box(1460, 22, 860, ctx.mats.steel, tx, tableH - 22, 300, { edges: false });
    [-1, 1].forEach(function (s) {
      ctx.cyl(36, 46, tableH - 90, ctx.mats.dark, tx + s * 620, 0, 300 + 380, 14);
      ctx.cyl(36, 46, tableH - 90, ctx.mats.dark, tx + s * 620, 0, 300 - 380, 14);
    });
    var w1 = ctx.box(700, 200, 260, ctx.mats.sheet, tx - 40, tableH, 220);
    var w2 = ctx.box(700, 200, 260, ctx.mats.sheet, tx - 40, tableH, 480);
    var seam = ctx.box(660, 8, 26, ctx.mats.sheet, tx - 40, tableH + 200, 350);
    seam.material = new T.MeshBasicMaterial({
      color: 0xffdca8,
      transparent: true,
      opacity: 0.9,
      blending: T.AdditiveBlending,
      depthWrite: false
    });
    seam.scale.x = 0.02;
    var sparks = ctx.sparks(120, 0xffc27a, 0.02);
    var focal = ctx.glow(26, 0xfff0c0);
    var gun = laserGun(ctx, 520, bright ? ctx.mats.body2 : ctx.mats.body, ctx.mats.accent);
    gun.position.set(tx, tableH + 470, 350);
    gun.rotation.y = 0;
    sparks.position.copy(gun.position);
    sparks.position.y = tableH + 210;
    focal.position.copy(sparks.position);

    /* fiber cable from the cabinet to the gun */
    ctx.tube(
      [
        [-L * 0.3, cabinetH + 90, W / 2 - 160],
        [-L * 0.05, cabinetH * 0.62 + 90, W / 2 + 260],
        [tx + 900, tableH + 520, 600],
        [tx + 200, tableH + 500, 380]
      ],
      30,
      ctx.mats.dark,
      60
    );

    /* variant specifics */
    if (variant === "portable") {
      /* suitcase: handle + gun clipped on top */
      ctx.box(360, 40, 70, ctx.mats.dark, 0, cabinetH + 90, -W / 2 + 80);
      ctx.box(60, 150, 60, ctx.mats.dark, -L / 2 + 90, cabinetH + 90, -W / 2 + 80);
      ctx.box(60, 150, 60, ctx.mats.dark, L / 2 - 90, cabinetH + 90, -W / 2 + 80);
      gun.position.set(0, cabinetH + 150, 0);
      gun.scale.setScalar(0.7);
      sparks.visible = false;
      focal.visible = false;
    }
    if (variant === "spot") {
      /* QCW spot welder: desktop with an eyepiece and a small chamber */
      ctx.box(L * 1.1, 260, W * 1.05, ctx.mats.body, 0, cabinetH + 90, 0);
      var scope = ctx.cyl(90, 90, 320, ctx.mats.body2, -180, cabinetH + 350, -140, 20);
      scope.rotation.x = 0.5;
      var lens = ctx.cyl(70, 70, 40, ctx.mats.glass, 0, 0, 0, 20);
      lens.position.set(-180 + 90, cabinetH + 350 + 190, -140 - 110);
      lens.rotation.x = 0.5;
      ctx.group.add(lens);
      ctx.screen(420, 240, 260, cabinetH + 420, -140, 0, "QCW spot");
    }
    if (variant === "aircooled") {
      /* no water chiller: big air-cooled fins on the side */
      fins(ctx, 60, cabinetH * 0.72, W * 0.8, -L / 2 - 40, 120, 0, ctx.mats.rail);
      ctx.box(360, 210, 30, ctx.mats.dark, L / 2 + 16, 150 + cabinetH * 0.4, 0, { edges: false });
    }
    if (variant === "4in1") {
      /* 4-in-1: cutting/welding/cleaning guns racked on the front */
      for (var gi = 0; gi < 3; gi++) {
        var rack = ctx.cyl(70, 70, 60, ctx.mats.dark, -L / 2 + 160 + gi * 200, 150 + cabinetH * 0.1, W / 2 + 40, 16);
        var g2 = laserGun(ctx, 300, gi === 0 ? ctx.mats.body : ctx.mats.body2, ctx.mats.accent);
        g2.position.set(-L / 2 + 160 + gi * 200, 150 + cabinetH * 0.28, W / 2 + 60);
        g2.scale.setScalar(0.62);
        g2.rotation.y = Math.PI;
      }
    }

    /* animation: torch travels along the seam */
    ctx.updaters.push(function (t, dt) {
      if (variant !== "portable") {
        var p = pingPong(t * 0.3, 1);
        var along = lerp(-300, 300, p);
        gun.position.x = tx - 40 + along;
        gun.position.y = tableH + 300 + 170 + Math.sin(t * 2) * 4;
        gun.rotation.z = -0.5 + Math.sin(t * 1.4) * 0.06;
        sparks.position.set(gun.position.x - 60, tableH + 214, gun.position.z);
        focal.position.copy(sparks.position);
        sparks.userData.step(dt);
        seam.scale.x = 0.03 + clamp((p - 0.06) / 0.9, 0, 1) * 0.97;
        focal.material.opacity = 0.45 + 0.55 * Math.abs(Math.sin(t * 14));
      }
    });

    return { group: ctx.group, focus: [1.1, 0.5, 1.0] };
  };

  /* ------------------------------------------------------------ robot cell */
  BUILDERS.robot = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    /* floor slab + safety fence (4 posts, 2 side panels, 1 back panel) */
    ctx.box(L, 60, W, ctx.mats.dark, 0, -60, 0, { edges: false });
    var postH = H * 0.78;
    var postMat = ctx.mats.accent;
    var halfW = W / 2 - 70,
      halfL = L / 2 - 70;
    [-1, 1].forEach(function (sz) {
      [-1, 1].forEach(function (sx) {
        ctx.box(90, postH, 90, postMat, sx * halfL, 0, sz * halfW);
      });
      ctx.box(L * 0.99, 18, 30, ctx.mats.steel, 0, postH - 26, sz * halfW, { edges: false });
      ctx.box(L * 0.99, 18, 30, ctx.mats.steel, 0, postH * 0.06, sz * halfW, { edges: false });
      for (var k = 1; k < 9; k++) {
        ctx.box(16, postH * 0.92, 22, ctx.mats.steel, -halfL + (k * 2 * halfL) / 9, 0, sz * halfW, { edges: false });
      }
    });
    ctx.box(30, 18, W * 0.99, ctx.mats.steel, halfL, postH - 26, 0, { edges: false });
    ctx.box(30, 18, W * 0.99, ctx.mats.steel, halfL, postH * 0.06, 0, { edges: false });
    for (var kb = 1; kb < 5; kb++) {
      ctx.box(22, postH * 0.92, 16, ctx.mats.steel, halfL, 0, -halfW + (kb * 2 * halfW) / 5, { edges: false });
    }
    /* robot base */
    var bx = -L * 0.18,
      bz = -W * 0.1;
    ctx.box(760, 320, 760, ctx.mats.body, bx, 0, bz);
    var shoulder = new T.Group();
    var column = new T.Mesh(new T.CylinderGeometry(240, 280, 420, 26), ctx.mats.body2);
    column.position.y = 210;
    shoulder.add(column);
    shoulder.position.set(bx, 320, bz);
    ctx.group.add(shoulder);

    var upper = new T.Group();
    var upperMesh = new T.Mesh(new T.BoxGeometry(220, 900, 260), ctx.mats.body2);
    upperMesh.position.y = 450;
    var upperTrim = new T.Mesh(new T.BoxGeometry(232, 60, 272), ctx.mats.accent);
    upperTrim.position.y = 700;
    upper.add(upperMesh, upperTrim);
    upper.position.y = 380;
    shoulder.add(upper);

    var fore = new T.Group();
    var foreMesh = new T.Mesh(new T.BoxGeometry(180, 800, 200), ctx.mats.body);
    foreMesh.position.y = 400;
    var foreTrim = new T.Mesh(new T.BoxGeometry(192, 50, 212), ctx.mats.accent);
    foreTrim.position.y = 620;
    fore.add(foreMesh, foreTrim);
    fore.position.y = 880;
    upper.add(fore);

    var wrist = new T.Group();
    var wristMesh = new T.Mesh(new T.CylinderGeometry(120, 120, 200, 20), ctx.mats.steel);
    wrist.add(wristMesh);
    var weldHead = new T.Mesh(new T.BoxGeometry(150, 300, 150), ctx.mats.body2);
    weldHead.position.y = 190;
    wrist.add(weldHead);
    var gunNozzle = new T.Mesh(new T.ConeGeometry(38, 120, 16), ctx.mats.steel);
    gunNozzle.position.y = 360;
    wrist.add(gunNozzle);
    wrist.position.y = 800;
    fore.add(wrist);
    var sparks = ctx.sparks(110, 0xffc27a, 0.02);
    sparks.position.y = 420;
    wrist.add(sparks);
    var focal = ctx.glow(24, 0xfff0c0);
    focal.position.y = 430;
    wrist.add(focal);

    /* part + fixture on the table */
    ctx.box(1400, 120, 900, ctx.mats.body2, L * 0.18, 320, W * 0.12);
    ctx.box(1340, 20, 840, ctx.mats.steel, L * 0.18, 440, W * 0.12, { edges: false });
    ctx.box(680, 160, 260, ctx.mats.sheet, L * 0.18 - 120, 460, W * 0.12 - 160);
    ctx.box(680, 160, 260, ctx.mats.sheet, L * 0.18 - 120, 460, W * 0.12 + 160);
    /* controller cabinet */
    ctx.box(620, 1500, 620, ctx.mats.light, -L / 2 + 420, 0, W / 2 - 420);
    ctx.screen(460, 260, -L / 2 + 420, 1180, W / 2 - 420 + 314, 0, "Robot cell");
    ctx.addDecal(330, -L / 2 + 420, 620, W / 2 - 420 + 314, 0);

    ctx.updaters.push(function (t, dt) {
      shoulder.rotation.y = Math.sin(t * 0.35) * 0.5 - 0.35;
      upper.rotation.x = -0.55 + Math.sin(t * 0.5) * 0.22;
      fore.rotation.x = 0.95 + Math.sin(t * 0.62 + 0.6) * 0.3;
      wrist.rotation.x = -0.5 + Math.sin(t * 0.8) * 0.2;
      wrist.rotation.z = Math.sin(t * 0.45) * 0.25;
      sparks.userData.step(dt);
      focal.material.opacity = 0.4 + 0.6 * Math.abs(Math.sin(t * 10));
    });

    return { group: ctx.group, focus: [1.15, 0.6, 1.05] };
  };

  /* ---------------------------------------------------------- jewelry welder */
  BUILDERS.jewelry = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    ctx.box(L, 120, W, ctx.mats.dark, 0, 0, 0);
    var bodyH = H - 260;
    ctx.box(L, bodyH, W, ctx.mats.light, 0, 120, 0);
    ctx.box(L * 0.99, 26, W * 0.99, ctx.mats.accent, 0, 120 + bodyH * 0.72, 0, { edges: false });
    /* chamber with a viewing window */
    var win = ctx.box(L * 0.7, bodyH * 0.42, 16, ctx.mats.glass, 0, 120 + bodyH * 0.2, W / 2 + 4);
    /* binocular eyepieces */
    [-1, 1].forEach(function (s) {
      var e = ctx.cyl(70, 90, 240, ctx.mats.body2, s * 150, 120 + bodyH, -W * 0.1, 20);
      e.rotation.x = -0.55;
    });
    ctx.box(120, 120, 90, ctx.mats.steel, 0, 120 + bodyH * 0.06, 0);
    /* stage + ring */
    var stage = ctx.box(520, 40, 420, ctx.mats.steel, 0, 120 + bodyH * 0.34, -40);
    var ring = new T.Mesh(new T.TorusGeometry(70, 16, 12, 30), ctx.mats.steel);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 120 + bodyH * 0.34 + 36, -40);
    ctx.group.add(ring);
    /* joystick + screen */
    ctx.cyl(24, 34, 150, ctx.mats.dark, -L * 0.34, 120 + bodyH * 0.87, W * 0.16, 12);
    ctx.screen(420, 240, L * 0.16, 120 + bodyH * 0.9, W * 0.2, -0.2, "Jewelry");
    ctx.addDecal(300, 0, 120 + bodyH * 0.06, W / 2 + 6, 0);
    var focal = ctx.glow(20, 0xfff2c8);
    focal.position.set(0, 120 + bodyH * 0.34 + 90, -40);
    var sparks = ctx.sparks(70, 0xffe0a0, 0.014);
    sparks.position.copy(focal.position);
    ctx.updaters.push(function (t, dt) {
      var pulse = Math.abs(Math.sin(t * 3.2));
      focal.material.opacity = 0.25 + 0.7 * pulse;
      focal.scale.setScalar(0.8 + 0.6 * pulse);
      ring.rotation.z = t * 0.6;
      sparks.userData.step(dt);
    });
    return { group: ctx.group, focus: [1.15, 0.65, 0.95] };
  };

  /* --------------------------------------------------- channel-letter gantry */
  BUILDERS.gantry = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var tableH = 620;
    ctx.box(L, tableH, W, ctx.mats.body, 0, 0, 0);
    ctx.box(L * 0.99, 24, W * 0.98, ctx.mats.accent, 0, tableH * 0.7, 0, { edges: false });
    ctx.box(L * 0.99, 36, W * 0.98, ctx.mats.steel, 0, tableH, 0, { edges: false });
    /* channel-letter profile on the table */
    var letters = ctx.box(L * 0.7, 120, 26, ctx.mats.sheet, 0, tableH + 36, -W * 0.12);
    ctx.box(L * 0.7, 26, 120, ctx.mats.sheet, 0, tableH + 36, -W * 0.12 + 40, { edges: false });
    ctx.box(L * 0.3, 26, 120, ctx.mats.sheet, -L * 0.2, tableH + 36, -W * 0.12 - 60, { edges: false });
    /* columns + beam */
    var colH = H - tableH;
    [-1, 1].forEach(function (s) {
      ctx.box(200, colH, 260, ctx.mats.body2, (s * L) / 2 - 200, tableH, -W / 2 + 200);
    });
    var gantry = new T.Group();
    var beam = new T.Mesh(new T.BoxGeometry(300, 220, W - 260), ctx.mats.body2);
    beam.position.set(0, colH - 160, 0);
    gantry.add(beam);
    var rail = new T.Mesh(new T.BoxGeometry(90, 40, W - 300), ctx.mats.rail);
    rail.position.set(0, colH - 260, 0);
    gantry.add(rail);
    var head = new T.Mesh(new T.BoxGeometry(240, 300, 240), ctx.mats.body);
    head.position.set(0, colH - 460, 0);
    gantry.add(head);
    var noz = new T.Mesh(new T.ConeGeometry(28, 90, 16), ctx.mats.steel);
    noz.position.set(0, colH - 650, 0);
    noz.rotation.x = Math.PI;
    gantry.add(noz);
    gantry.position.y = tableH;
    ctx.group.add(gantry);
    var focal = ctx.glow(22, 0xfff0c0);
    focal.position.set(0, tableH + colH - 660, 0);
    ctx.group.add(focal);
    var sparks = ctx.sparks(90, 0xffc27a, 0.018);
    sparks.position.copy(focal.position);
    ctx.box(600, 1200, 500, ctx.mats.light, -L / 2 + 320, 0, W / 2 + 60);
    ctx.screen(440, 250, -L / 2 + 320, 900, W / 2 + 314, 0, "Channel letter");
    ctx.addDecal(320, L / 2 - 340, 300, W / 2 + 6, 0);

    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.24, 1);
      gantry.position.x = lerp(-L * 0.34, L * 0.34, p);
      beam.position.z = Math.sin(t * 0.9) * (W * 0.2);
      head.position.z = beam.position.z;
      noz.position.z = beam.position.z;
      focal.position.set(gantry.position.x, tableH + colH - 660, beam.position.z);
      sparks.position.set(focal.position.x - 10, focal.position.y + 10, focal.position.z);
      sparks.userData.step(dt);
      focal.material.opacity = 0.4 + 0.55 * Math.abs(Math.sin(t * 11));
    });
    return { group: ctx.group, focus: [1.1, 0.6, 0.95] };
  };

  /* -------------------------------------------------------- marking: stand */
  BUILDERS.stand = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var spec = ctx.spec;
    var baseH = 700;
    var colH = H - baseH - 120;

    /* base cabinet */
    ctx.box(L, baseH, W, ctx.mats.light, 0, 0, 0);
    ctx.box(L * 0.995, 26, W * 0.99, ctx.mats.accent, 0, baseH * 0.72, 0, { edges: false });
    ctx.box(L, 70, W, ctx.mats.dark, 0, 0, 0);
    casters(ctx, L, W, 70);
    ctx.screen(Math.min(430, L * 0.45), Math.min(250, baseH * 0.3), 0, baseH * 0.6, W / 2 + 12, 0, spec.power + "W");
    ctx.addDecal(Math.min(400, L * 0.44), 0, baseH * 0.16, W / 2 + 12, 0);
    ventGrill(ctx, L * 0.3, baseH * 0.26, -L * 0.3, baseH * 0.34, W / 2 + 10);

    /* column + lift */
    ctx.box(240, colH, 220, ctx.mats.body2, -L * 0.3, baseH, -W * 0.12);
    ctx.box(300, 60, 280, ctx.mats.dark, -L * 0.3, baseH, -W * 0.12, { edges: false });
    /* hand wheel for Z */
    var wheel = ctx.cyl(90, 90, 40, ctx.mats.accent, -L * 0.3 - 150, baseH + colH * 0.28, -W * 0.12, 20, Math.PI / 2);
    wheel.rotation.z = Math.PI / 2;

    /* arm + galvo head */
    var armY = baseH + colH * 0.72;
    ctx.box(520, 150, 190, ctx.mats.body2, -L * 0.3 + 260, armY, -W * 0.12);
    var head = ctx.box(300, 300, 300, ctx.mats.body, -L * 0.3 + 470, armY - 250, -W * 0.12);
    var lens = ctx.cyl(110, 130, 150, ctx.mats.steel, -L * 0.3 + 470, armY - 400, -W * 0.12, 22);
    var lensGlass = ctx.cyl(96, 96, 20, ctx.mats.glass, -L * 0.3 + 470, armY - 405, -W * 0.12, 22);
    var ring = ctx.cyl(120, 120, 22, ctx.mats.accent, -L * 0.3 + 470, armY - 300, -W * 0.12, 22);

    /* work table + marked part */
    var tableY = baseH + 60;
    ctx.box(900, 60, W * 0.9, ctx.mats.body2, -L * 0.3 + 470, tableY, -W * 0.12);
    ctx.box(860, 20, W * 0.82, ctx.mats.steel, -L * 0.3 + 470, tableY + 60, -W * 0.12, { edges: false });
    var part = ctx.box(520, 90, 320, ctx.mats.sheet, -L * 0.3 + 470, tableY + 80, -W * 0.12);
    var markMat = new T.MeshBasicMaterial({
      color: new T.Color(ctx.accent),
      transparent: true,
      opacity: 0.95,
      blending: T.AdditiveBlending,
      depthWrite: false
    });
    var mark = new T.Mesh(new T.BoxGeometry(380, 3, 10), markMat);
    mark.position.set(0, 46, 0);
    mark.scale.x = 0.02;
    part.add(mark);
    var mark2 = new T.Mesh(new T.BoxGeometry(240, 3, 10), markMat.clone());
    mark2.position.set(-40, 46, 90);
    mark2.scale.x = 0.02;
    part.add(mark2);

    /* laser spot under the lens */
    var focal = ctx.glow(16, spec.mopa ? 0x9de6ff : 0xffd08a);
    focal.position.set(-L * 0.3 + 470, tableY + 175, -W * 0.12);
    ctx.group.add(focal);
    var beam = new T.Mesh(
      new T.CylinderGeometry(5, 12, 180, 10, 1, true),
      new T.MeshBasicMaterial({
        color: new T.Color(ctx.accent),
        transparent: true,
        opacity: 0.35,
        blending: T.AdditiveBlending,
        depthWrite: false
      })
    );
    beam.position.set(-L * 0.3 + 470, tableY + 265, -W * 0.12);
    ctx.group.add(beam);
    var sparks = ctx.sparks(60, 0xffc27a, 0.013);
    sparks.position.copy(focal.position);

    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.5, 1);
      mark.scale.x = 0.02 + clamp(p * 1.15, 0, 1) * 0.98;
      mark2.scale.x = 0.02 + clamp((p - 0.25) * 1.4, 0, 1) * 0.98;
      var scan = Math.sin(t * 26);
      focal.position.x = -L * 0.3 + 470 + scan * 160;
      focal.material.opacity = 0.4 + 0.6 * Math.abs(Math.sin(t * 18));
      beam.position.x = focal.position.x;
      sparks.position.set(focal.position.x, tableY + 176, focal.position.z);
      sparks.userData.step(dt);
      head.position.x = -L * 0.3 + 470 + scan * 12;
      lens.position.x = head.position.x;
      lensGlass.position.x = head.position.x;
      ring.position.x = head.position.x;
    });
    return { group: ctx.group, focus: [1.05, 0.5, 0.9] };
  };

  /* ------------------------------------------------------ marking: cabinet */
  BUILDERS.cabinet = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var bodyH = H - 120;
    ctx.box(L, 120, W, ctx.mats.dark, 0, 0, 0);
    casters(ctx, L, W, 120);
    ctx.box(L, bodyH, W, ctx.mats.light, 0, 120, 0);
    ctx.box(L * 0.995, 26, W * 0.99, ctx.mats.accent, 0, 120 + bodyH * 0.76, 0, { edges: false });
    /* sliding front door with a big window */
    var door = ctx.box(L * 0.96, bodyH * 0.66, 40, ctx.mats.body2, 0, 120 + bodyH * 0.06, W / 2 - 16);
    var win = ctx.box(L * 0.82, bodyH * 0.46, 14, ctx.mats.glass, 0, 0, 30);
    door.add(win);
    win.position.set(0, 0, 26);
    ctx.box(70, 180, 40, ctx.mats.steel, L * 0.42, 120 + bodyH * 0.4, W / 2 + 12);
    /* inside: XY stage + head */
    var stage = new T.Group();
    var stageX = new T.Mesh(new T.BoxGeometry(L * 0.7, 60, 420), ctx.mats.rail);
    stageX.position.set(0, 120 + bodyH * 0.3, -40);
    stage.add(stageX);
    var stageY = new T.Mesh(new T.BoxGeometry(420, 60, 460), ctx.mats.steel);
    stageY.position.set(0, 120 + bodyH * 0.3 + 60, -40);
    stage.add(stageY);
    ctx.group.add(stage);
    var part = ctx.box(340, 70, 260, ctx.mats.sheet, 0, 120 + bodyH * 0.3 + 120, -40);
    var head = ctx.box(300, 320, 300, ctx.mats.body, 0, 120 + bodyH * 0.6, -40);
    var lens = ctx.cyl(100, 120, 140, ctx.mats.steel, 0, 120 + bodyH * 0.6 - 140, -40, 22);
    var ring = ctx.cyl(112, 112, 20, ctx.mats.accent, 0, 120 + bodyH * 0.6 - 60, -40, 22);
    var conveyor = null;
    if (true) {
      /* belt running under the head */
      ctx.box(L * 0.98, 90, 300, ctx.mats.dark, 0, 120 + bodyH * 0.36 + 130, -40, { edges: false });
      var parts = [];
      for (var i = 0; i < 5; i++) {
        var pp = ctx.box(180, 46, 180, ctx.mats.sheet, -L * 0.4 + i * 220, 120 + bodyH * 0.36 + 220, -40, { edges: false });
        parts.push(pp);
      }
      conveyor = { min: -L * 0.42, span: L * 0.84, parts: parts };
    }
    var focal = ctx.glow(16, 0x9de6ff);
    focal.position.set(0, 120 + bodyH * 0.3 + 220, -40);
    ctx.group.add(focal);
    var sparks = ctx.sparks(60, 0xbfe6ff, 0.013);
    sparks.position.copy(focal.position);
    ctx.screen(480, 260, 0, 120 + bodyH * 0.86, W / 2 + 14, 0, "UV " + ctx.spec.power + "W");
    ctx.addDecal(360, -L * 0.34, 120 + bodyH * 0.12, W / 2 + 14, 0);

    ctx.updaters.push(function (t, dt) {
      var x = Math.sin(t * 1.5) * (L * 0.22);
      head.position.x = x;
      lens.position.x = x;
      ring.position.x = x;
      focal.position.x = x;
      sparks.position.set(x, focal.position.y, -40);
      sparks.userData.step(dt);
      focal.material.opacity = 0.35 + 0.6 * Math.abs(Math.sin(t * 16));
      stage.position.x = Math.sin(t * 0.8) * 60;
      if (conveyor) {
        conveyor.parts.forEach(function (pp, i) {
          var u = ((t * 180 + i * 220) % conveyor.span) - conveyor.span / 2;
          pp.position.x = u;
          pp.visible = Math.abs(u) < L * 0.45;
        });
      }
    });
    return { group: ctx.group, focus: [1.05, 0.55, 0.95] };
  };

  /* ------------------------------------------------------ marking: portable */
  BUILDERS.markpack = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    /* backpack unit */
    ctx.box(L, H, W, ctx.mats.body, 0, 140, 0);
    ctx.box(L * 0.99, 22, W * 0.99, ctx.mats.accent, 0, 140 + H * 0.7, 0, { edges: false });
    /* straps */
    [-1, 1].forEach(function (s) {
      ctx.box(80, H * 0.8, 26, ctx.mats.dark, s * L * 0.26, 140 + H * 0.1, -W / 2 - 14);
    });
    ctx.box(L * 0.7, 44, 34, ctx.mats.dark, 0, 140 + H, -W / 2 + 40);
    ctx.screen(300, 170, 0, 140 + H * 0.46, W / 2 + 10, 0, ctx.spec.power + "W");
    ventGrill(ctx, L * 0.5, H * 0.2, 0, 140 + H * 0.82, W / 2 + 8);

    /* marking gun on a coiled cable */
    var gun = laserGun(ctx, 380, ctx.mats.body2, ctx.mats.accent);
    gun.position.set(L * 1.5, 700, 320);
    gun.rotation.z = -0.35;
    ctx.tube(
      [
        [0, 140 + H * 0.5, W / 2],
        [L * 0.8, 620, 200],
        [L * 1.2, 760, 300],
        [L * 1.5, 720, 320]
      ],
      22,
      ctx.mats.dark,
      40
    );

    /* work piece on a small stand */
    ctx.box(700, 90, 500, ctx.mats.body2, L * 1.5, 480, 320 - 120);
    ctx.box(660, 18, 460, ctx.mats.steel, L * 1.5, 570, 320 - 120, { edges: false });
    var plate = ctx.box(560, 70, 380, ctx.mats.sheet, L * 1.5, 588, 320 - 120);
    var markMat = new T.MeshBasicMaterial({
      color: new T.Color(ctx.accent),
      transparent: true,
      opacity: 0.95,
      blending: T.AdditiveBlending,
      depthWrite: false
    });
    var mark = new T.Mesh(new T.BoxGeometry(420, 3, 12), markMat);
    mark.position.y = 36;
    mark.scale.x = 0.02;
    plate.add(mark);
    var focal = ctx.glow(14, 0xffd08a);
    focal.position.set(L * 1.5, 700, 320 - 120);
    ctx.group.add(focal);
    var sparks = ctx.sparks(45, 0xffc27a, 0.012);
    sparks.position.copy(focal.position);

    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.45, 1);
      var x = lerp(-210, 210, p);
      gun.position.x = L * 1.5 + x * 0.8;
      gun.position.y = 720 + Math.sin(t * 3) * 6;
      focal.position.set(L * 1.5 + x, 690, 200);
      sparks.position.set(focal.position.x, focal.position.y, focal.position.z);
      sparks.userData.step(dt);
      focal.material.opacity = 0.4 + 0.6 * Math.abs(Math.sin(t * 15));
      mark.scale.x = 0.02 + clamp(p, 0, 1) * 0.98;
    });
    return { group: ctx.group, focus: [1.1, 0.6, 1.0] };
  };

  /* -------------------------------------------------------- marking: inline */
  BUILDERS.inline = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var beltY = 620;
    /* conveyor frame + belt */
    ctx.box(L, 140, W * 0.8, ctx.mats.body, 0, beltY - 140, 0);
    var belt = ctx.box(L * 0.99, 30, W * 0.62, ctx.mats.dark, 0, beltY - 30, 0, { edges: false });
    ctx.box(L * 0.99, 26, 60, ctx.mats.accent, 0, beltY - 60, W * 0.31, { edges: false });
    [-1, 1].forEach(function (s) {
      ctx.box(120, beltY - 60, 140, ctx.mats.body2, (s * L) / 2 - 120, 0, 0);
    });
    /* parts riding the belt */
    var parts = [];
    for (var i = 0; i < 6; i++) {
      var pp = ctx.box(140, 60, 180, ctx.mats.sheet, -L * 0.4 + i * 320, beltY, 0, { edges: false });
      parts.push(pp);
    }
    /* gantry over the belt */
    var colH = H - beltY - 120;
    [-1, 1].forEach(function (s) {
      ctx.box(160, colH + 200, 200, ctx.mats.body2, s * L * 0.06, beltY - 130, 0);
    });
    var beam = ctx.box(300, 180, W * 0.9, ctx.mats.body2, 0, beltY + colH - 120, 0);
    var head = ctx.box(260, 300, 240, ctx.mats.body, 0, beltY + colH - 280, 0);
    var lens = ctx.cyl(90, 110, 130, ctx.mats.steel, 0, beltY + colH - 420, 0, 20);
    var ring = ctx.cyl(100, 100, 18, ctx.mats.accent, 0, beltY + colH - 350, 0, 20);
    var focal = ctx.glow(15, 0xffd08a);
    focal.position.set(0, beltY + 40, 0);
    ctx.group.add(focal);
    var sparks = ctx.sparks(50, 0xffc27a, 0.012);
    sparks.position.copy(focal.position);
    /* control cabinet + screen */
    ctx.box(620, 1300, 460, ctx.mats.light, -L / 2 + 420, 0, -W / 2 - 180);
    ctx.screen(460, 250, -L / 2 + 420, 1020, -W / 2 + 52, 0, "Inline " + ctx.spec.power + "W");
    ctx.addDecal(320, L / 2 - 380, 320, W * 0.4 + 6, 0);
    /* photo sensors */
    [-1, 1].forEach(function (s) {
      ctx.box(60, 300, 60, ctx.mats.dark, s * L * 0.3, beltY - 140, W * 0.3);
    });

    ctx.updaters.push(function (t, dt) {
      var span = L * 0.86;
      var firing = false;
      parts.forEach(function (pp, i) {
        var u = ((t * 260 + i * (span / parts.length)) % span) - span / 2;
        pp.position.x = u;
        if (Math.abs(u) < 90) {
          firing = true;
          focal.visible = true;
        }
      });
      focal.material.opacity = firing ? 0.45 + 0.55 * Math.abs(Math.sin(t * 18)) : 0.12;
      sparks.visible = firing;
      if (firing) sparks.userData.step(dt);
      head.position.z = Math.sin(t * 0.7) * (W * 0.2);
      lens.position.z = head.position.z;
      ring.position.z = head.position.z;
      focal.position.z = head.position.z;
      sparks.position.z = head.position.z;
    });
    return { group: ctx.group, focus: [1.1, 0.5, 0.9] };
  };

  /* ------------------------------------------------------- marking: desktop */
  BUILDERS.desktop = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var baseH = H * 0.12;
    ctx.box(L, baseH, W, ctx.mats.dark, 0, 0, 0);
    ctx.box(L, H - baseH * 2, W, ctx.mats.light, 0, baseH, 0);
    ctx.box(L * 0.995, 22, W * 0.99, ctx.mats.accent, 0, baseH + (H - baseH * 2) * 0.72, 0, { edges: false });
    /* front door with a viewing window */
    var doorH = (H - baseH * 2) * 0.72;
    var door = ctx.box(L * 0.94, doorH, 34, ctx.mats.body2, 0, baseH + 26, W / 2 - 12);
    var win = ctx.box(L * 0.72, doorH * 0.6, 12, ctx.mats.glass, 0, 0, 26);
    door.add(win);
    win.position.set(0, 0, 22);
    ctx.box(56, 150, 34, ctx.mats.steel, L * 0.4, baseH + doorH * 0.5, W / 2 + 10);
    /* interior: column, head, lens, work bed */
    ctx.box(160, (H - baseH * 2) * 0.8, 160, ctx.mats.body2, -L * 0.3, baseH + 40, -W * 0.18);
    var armY = baseH + (H - baseH * 2) * 0.74;
    ctx.box(420, 120, 150, ctx.mats.body2, -L * 0.3 + 210, armY, -W * 0.18);
    var head = ctx.box(240, 240, 240, ctx.mats.body, -L * 0.3 + 380, armY - 220, -W * 0.18);
    var lens = ctx.cyl(80, 96, 120, ctx.mats.steel, -L * 0.3 + 380, armY - 330, -W * 0.18, 20);
    var ring = ctx.cyl(92, 92, 18, ctx.mats.accent, -L * 0.3 + 380, armY - 250, -W * 0.18, 20);
    var bedY = baseH + 60;
    ctx.box(700, 60, W * 0.8, ctx.mats.body2, -L * 0.3 + 380, bedY, -W * 0.18);
    ctx.box(660, 18, W * 0.74, ctx.mats.steel, -L * 0.3 + 380, bedY + 60, -W * 0.18, { edges: false });
    var part = ctx.box(300, 60, 220, ctx.mats.sheet, -L * 0.3 + 380, bedY + 78, -W * 0.18);
    var markMat = new T.MeshBasicMaterial({
      color: new T.Color(ctx.accent),
      transparent: true,
      opacity: 0.95,
      blending: T.AdditiveBlending,
      depthWrite: false
    });
    var mark = new T.Mesh(new T.BoxGeometry(220, 3, 10), markMat);
    mark.position.y = 31;
    mark.scale.x = 0.02;
    part.add(mark);
    var focal = ctx.glow(14, 0xffd08a);
    focal.position.set(-L * 0.3 + 380, bedY + 150, -W * 0.18);
    ctx.group.add(focal);
    var sparks = ctx.sparks(45, 0xffc27a, 0.011);
    sparks.position.copy(focal.position);
    ctx.screen(Math.min(400, L * 0.42), Math.min(220, H * 0.26), 0, baseH + (H - baseH * 2) * 0.82, W / 2 + 12, 0, ctx.spec.power + "W");
    ctx.addDecal(Math.min(380, L * 0.38), 0, baseH + (H - baseH * 2) * 0.14, W / 2 + 12, 0);
    ventGrill(ctx, L * 0.28, (H - baseH * 2) * 0.2, L * 0.3, baseH + (H - baseH * 2) * 0.86, W / 2 + 10);

    ctx.updaters.push(function (t, dt) {
      var scan = Math.sin(t * 22);
      var p = pingPong(t * 0.4, 1);
      head.position.x = -L * 0.3 + 380 + scan * 30;
      lens.position.x = head.position.x;
      ring.position.x = head.position.x;
      focal.position.x = -L * 0.3 + 380 + scan * 90;
      focal.material.opacity = 0.35 + 0.6 * Math.abs(Math.sin(t * 17));
      sparks.position.set(focal.position.x, focal.position.y, focal.position.z);
      sparks.userData.step(dt);
      mark.scale.x = 0.02 + clamp(p * 1.1, 0, 1) * 0.98;
    });
    return { group: ctx.group, focus: [1.05, 0.5, 0.95] };
  };

  /* ---------------------------------------------------- cleaning: portable */
  BUILDERS.cleanportable = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    /* backpack unit */
    ctx.box(L, H, W, ctx.mats.body, 0, 160, 0);
    ctx.box(L * 0.99, 22, W * 0.99, ctx.mats.accent, 0, 160 + H * 0.68, 0, { edges: false });
    [-1, 1].forEach(function (s) {
      ctx.box(84, H * 0.82, 28, ctx.mats.dark, s * L * 0.26, 160 + H * 0.08, -W / 2 - 15);
    });
    ctx.box(L * 0.72, 46, 36, ctx.mats.dark, 0, 160 + H, -W / 2 + 44);
    ctx.screen(280, 160, 0, 160 + H * 0.44, W / 2 + 10, 0, ctx.spec.power + "W");
    ventGrill(ctx, L * 0.5, H * 0.2, 0, 160 + H * 0.82, W / 2 + 8);
    /* the cleaning gun */
    var gun = laserGun(ctx, 420, ctx.mats.body2, ctx.mats.accent);
    gun.position.set(L * 1.5, 620, 260);
    gun.rotation.z = -0.3;
    ctx.tube(
      [
        [0, 160 + H * 0.5, W / 2],
        [L * 0.9, 560, 160],
        [L * 1.3, 660, 240],
        [L * 1.5, 640, 260]
      ],
      22,
      ctx.mats.dark,
      40
    );
    /* rusty plate + a cleaned band that grows */
    ctx.box(900, 90, 620, ctx.mats.body2, L * 1.6, 430, 140);
    var rusty = ctx.box(860, 24, 560, ctx.mats.rust, L * 1.6, 520, 140, { edges: false });
    var cleaned = ctx.box(860, 14, 300, ctx.mats.clean, L * 1.6, 540, 140, { edges: false });
    cleaned.scale.x = 0.02;
    var sparks = ctx.sparks(120, 0xffd9a0, 0.02);
    sparks.position.set(L * 1.6, 640, 140);
    var dust = ctx.sparks(70, 0x9aa6b4, 0.03);
    dust.position.copy(sparks.position);
    var focal = ctx.glow(26, 0xcfd8ff);
    focal.position.copy(sparks.position);
    ctx.addDecal(240, 0, 160 + H * 0.1, W / 2 + 8, 0);

    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.42, 1);
      var x = lerp(-380, 380, p);
      gun.position.x = L * 1.5 + x * 0.8;
      gun.position.y = 640 + Math.sin(t * 3.4) * 8;
      focal.position.set(L * 1.6 + x, 600, 140);
      sparks.position.copy(focal.position);
      dust.position.copy(focal.position);
      sparks.userData.step(dt);
      dust.userData.step(dt);
      focal.material.opacity = 0.4 + 0.55 * Math.abs(Math.sin(t * 13));
      cleaned.scale.x = 0.02 + clamp(p, 0, 1) * 0.98;
    });
    return { group: ctx.group, focus: [1.1, 0.6, 1.0] };
  };

  /* -------------------------------------------------------- cleaning: cart */
  BUILDERS.cart = function (ctx) {
    var T = ctx.THREE,
      L = ctx.spec.dims[0],
      W = ctx.spec.dims[1],
      H = ctx.spec.dims[2];
    var spec = ctx.spec;
    var baseH = Math.round(H * 0.12);
    ctx.box(L, baseH, W, ctx.mats.dark, 0, 0, 0);
    casters(ctx, L, W, baseH);
    var bodyH = H - baseH - 80;
    ctx.box(L, bodyH, W, ctx.mats.body, 0, baseH, 0);
    ctx.box(L * 0.995, 26, W * 0.99, ctx.mats.accent, 0, baseH + bodyH * 0.7, 0, { edges: false });
    /* handles */
    [-1, 1].forEach(function (s) {
      ctx.box(70, 420, 70, ctx.mats.steel, s * (L / 2 - 90), baseH + bodyH * 0.55, W / 2 + 60);
      ctx.box(70, 70, 200, ctx.mats.steel, s * (L / 2 - 90), baseH + bodyH * 0.55 + 350, W / 2 + 60);
    });
    ctx.screen(Math.min(420, L * 0.44), Math.min(240, bodyH * 0.28), 0, baseH + bodyH * 0.5, W / 2 + 14, 0, spec.power + "W");
    ventGrill(ctx, L * 0.34, bodyH * 0.3, -L * 0.28, baseH + bodyH * 0.34, W / 2 + 10);
    ctx.addDecal(Math.min(360, L * 0.38), 0, baseH + bodyH * 0.12, W / 2 + 14, 0);
    /* chiller for water-cooled models */
    var chL = Math.max(560, L * 0.62),
      chH = Math.max(640, bodyH * 0.66),
      chW = Math.max(460, W * 0.72);
    ctx.box(chL, chH, chW, ctx.mats.light, L / 2 + chL / 2 + 140, 0, -W * 0.1);
    ctx.box(chL * 0.9, 20, chW * 0.9, ctx.mats.accent, L / 2 + chL / 2 + 140, chH * 0.7, -W * 0.1, { edges: false });
    ventGrill(ctx, chL * 0.6, chH * 0.3, L / 2 + chL / 2 + 140, chH * 0.6, -W * 0.1 + chW / 2 + 6);
    ctx.addDecal(250, L / 2 + chL / 2 + 140, chH * 0.22, -W * 0.1 + chW / 2 + 8, 0);
    ctx.tube(
      [
        [L / 2 + 40, baseH + bodyH * 0.5, -W * 0.3],
        [L / 2 + 120, baseH + bodyH * 0.7, -W * 0.35],
        [L / 2 + chL / 2, chH * 0.5, -W * 0.35]
      ],
      24,
      ctx.mats.accent,
      24
    );
    /* cleaning gun + hose */
    var gun = laserGun(ctx, 520, ctx.mats.body2, ctx.mats.accent);
    var gunRest = new T.Group();
    gunRest.position.set(-L / 2 - 420, 0, W / 2 - 60);
    gunRest.add(gun);
    ctx.group.add(gunRest);
    ctx.tube(
      [
        [-L * 0.35, baseH + bodyH * 0.75, W / 2],
        [-L / 2 - 120, baseH + bodyH * 0.75, W / 2 + 120],
        [-L / 2 - 420, baseH + bodyH * 0.62, W / 2 - 60]
      ],
      26,
      ctx.mats.dark,
      40
    );
    /* work piece being cleaned */
    var wx = -L / 2 - 1800;
    ctx.box(1100, 100, 800, ctx.mats.body2, wx, 560, 200);
    ctx.box(1060, 26, 760, ctx.mats.steel, wx, 660, 200, { edges: false });
    var plate = ctx.box(1000, 40, 700, ctx.mats.rust, wx, 686, 200, { edges: false });
    var cleaned = ctx.box(1000, 22, 380, ctx.mats.clean, wx, 700, 200, { edges: false });
    cleaned.scale.x = 0.02;
    var sparks = ctx.sparks(130, 0xffd9a0, 0.02);
    var dust = ctx.sparks(80, 0x9aa6b4, 0.03);
    var focal = ctx.glow(30, 0xcfd8ff);

    ctx.updaters.push(function (t, dt) {
      var p = pingPong(t * 0.38, 1);
      var x = lerp(-430, 430, p);
      gun.position.set(-L / 2 - 300 + x * 0.5, 1000 + Math.sin(t * 3.2) * 10, W / 2 - 60);
      gun.rotation.z = -0.25;
      gun.rotation.y = -0.5 + Math.sin(t * 0.6) * 0.15;
      focal.position.set(wx + x, 900, 200);
      sparks.position.copy(focal.position);
      dust.position.copy(focal.position);
      sparks.userData.step(dt);
      dust.userData.step(dt);
      focal.material.opacity = 0.4 + 0.55 * Math.abs(Math.sin(t * 12));
      cleaned.scale.x = 0.02 + clamp(p, 0, 1) * 0.98;
    });
    return { group: ctx.group, focus: [1.05, 0.55, 0.95] };
  };

  /* ======================================================================
   * scene / camera / lighting
   * ==================================================================== */
  function isDark() {
    return (document.documentElement.dataset.theme || "dark") === "dark";
  }

  function envTexture(THREE, renderer) {
    var c = document.createElement("canvas");
    c.width = 64;
    c.height = 32;
    var g = c.getContext("2d");
    var grad = g.createLinearGradient(0, 0, 0, 32);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.45, "#dfe8f2");
    grad.addColorStop(0.5, "#c9d4e0");
    grad.addColorStop(1, "#6d7b8b");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 32);
    var t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    try {
      var pmrem = new THREE.PMREMGenerator(renderer);
      var env = pmrem.fromEquirectangular(t).texture;
      pmrem.dispose();
      t.dispose();
      return env;
    } catch (e) {
      return null;
    }
  }

  function radialAlphaTexture(THREE, inner, outer, softness) {
    return canvasTex(THREE, "rad:" + inner + outer + softness, 256, 256, function (g, w, h) {
      var grad = g.createRadialGradient(w / 2, h / 2, w * 0.04, w / 2, h / 2, w / 2);
      grad.addColorStop(0, inner);
      grad.addColorStop(softness, outer);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    });
  }

  /* engineering floor: real-metre grid that fades out towards the frame edge */
  function floorTexture(THREE, dark, sizeMeters, cellMeters) {
    var cells = Math.max(6, Math.round(sizeMeters / cellMeters));
    return canvasTex(
      THREE,
      "floor:" + dark + ":" + cells,
      1024,
      1024,
      function (g, w, h) {
        g.clearRect(0, 0, w, h);
        var step = w / cells;
        g.lineWidth = 1.6;
        for (var i = 0; i <= cells; i++) {
          var major = i % 5 === 0;
          g.strokeStyle = dark
            ? major
              ? "rgba(120,200,240,.17)"
              : "rgba(120,175,220,.07)"
            : major
            ? "rgba(90,120,155,.18)"
            : "rgba(110,140,175,.08)";
          g.beginPath();
          g.moveTo(i * step, 0);
          g.lineTo(i * step, h);
          g.stroke();
          g.beginPath();
          g.moveTo(0, i * step);
          g.lineTo(w, i * step);
          g.stroke();
        }
        g.globalCompositeOperation = "destination-in";
        var rg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        rg.addColorStop(0, "rgba(0,0,0,1)");
        rg.addColorStop(0.26, "rgba(0,0,0,.72)");
        rg.addColorStop(0.42, "rgba(0,0,0,.3)");
        rg.addColorStop(0.56, "rgba(0,0,0,.06)");
        rg.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = rg;
        g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = "source-over";
      }
    );
  }

  function makeOrbit(THREE, host, camera, state, getRadius) {
    var dragging = false,
      lastX = 0,
      lastY = 0,
      pinch = 0;
    var target = { az: state.az, pol: state.pol, dist: state.dist };
    var cur = { az: state.az, pol: state.pol, dist: state.dist };

    function down(e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      host.setPointerCapture && host.setPointerCapture(e.pointerId);
      dist = state.dist;
    }
    var dist = state.dist;
    function move(e) {
      if (!dragging) return;
      var dx = e.clientX - lastX,
        dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      target.az -= dx * 0.0085;
      target.pol = clamp(target.pol - dy * 0.0065, 0.12, Math.PI / 2 - 0.02);
      state.userMoved = true;
    }
    function up(e) {
      dragging = false;
      host.releasePointerCapture && host.releasePointerCapture(e.pointerId);
    }
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);
    host.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        target.dist = clamp(target.dist * Math.exp(e.deltaY * 0.0011), state.dist * 0.32, state.dist * 3.2);
        state.userMoved = true;
      },
      { passive: false }
    );
    host.addEventListener(
      "touchmove",
      function (e) {
        if (e.touches.length === 2) {
          var d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (pinch) {
            target.dist = clamp(target.dist * (pinch / d), state.dist * 0.32, state.dist * 3.2);
            state.userMoved = true;
          }
          pinch = d;
          e.preventDefault();
        }
      },
      { passive: false }
    );
    host.addEventListener("touchend", function () {
      pinch = 0;
    });

    return {
      isDragging: function () {
        return dragging;
      },
      target: target,
      cur: cur,
      setAzimuth: function (a) {
        target.az = a;
      },
      setPolar: function (p) {
        target.pol = clamp(p, 0.12, Math.PI / 2 - 0.02);
      },
      setDist: function (d) {
        target.dist = d;
      },
      reset: function () {
        target.az = state.az0;
        target.pol = state.pol0;
        target.dist = state.dist;
      },
      step: function (dt, autoRotate) {
        if (autoRotate && !dragging) target.az += dt * 0.16;
        cur.az = lerp(cur.az, target.az, Math.min(1, dt * 9));
        cur.pol = lerp(cur.pol, target.pol, Math.min(1, dt * 9));
        cur.dist = lerp(cur.dist, target.dist, Math.min(1, dt * 7));
      },
      apply: function (target3) {
        var r = cur.dist,
          sp = Math.sin(cur.pol),
          cp = Math.cos(cur.pol);
        camera.position.set(
          target3.x + r * sp * Math.sin(cur.az),
          target3.y + r * cp,
          target3.z + r * sp * Math.cos(cur.az)
        );
        camera.lookAt(target3);
      },
      getDist: function () {
        return cur.dist;
      }
    };
  }

  /* ======================================================================
   * viewer
   * ==================================================================== */
  function buildScene(THREE, code, spec) {
    var ctx = makeCtx(THREE, spec, code);
    var builder = BUILDERS[spec.family] || BUILDERS.flatbed;
    var res = builder(ctx) || {};

    /* normalise: millimetres -> metres, centred on the origin, sitting on y=0 */
    ctx.group.scale.setScalar(MM);
    ctx.group.updateMatrixWorld(true);
    var box = new THREE.Box3().setFromObject(ctx.group);
    var c = box.getCenter(new THREE.Vector3());
    ctx.group.position.x -= c.x;
    ctx.group.position.z -= c.z;
    ctx.group.position.y -= box.min.y;
    ctx.group.updateMatrixWorld(true);
    var size = box.getSize(new THREE.Vector3());

    return {
      group: ctx.group,
      updaters: ctx.updaters,
      decals: ctx.decals,
      mats: ctx.mats,
      focus: res.focus || [1, 0.6, 1],
      size: { x: size.x, y: size.y, z: size.z }
    };
  }

  /* ======================================================================
   * minimal glTF 2.0 exporter (meshes + PBR base colours, no textures)
   * ----------------------------------------------------------------------
   * The models are small (1k-6k vertices), so one embedded base64 buffer
   * keeps the download a single self-contained .gltf file.
   * ==================================================================== */
  function exportGLTF(THREE, root, skip) {
    root.updateMatrixWorld(true);
    var parts = [],
      total = 0,
      bufferViews = [],
      accessors = [],
      meshes = [],
      materials = [],
      matIndex = {},
      nodes = [];
    var nm = new THREE.Matrix3(),
      v = new THREE.Vector3(),
      n = new THREE.Vector3();

    function addView(typed, target) {
      var p = (4 - (total % 4)) % 4;
      if (p) {
        parts.push(new Uint8Array(p));
        total += p;
      }
      var bytes = new Uint8Array(typed.buffer, typed.byteOffset, typed.byteLength);
      var copy = new Uint8Array(bytes.length);
      copy.set(bytes);
      bufferViews.push({ buffer: 0, byteOffset: total, byteLength: copy.length, target: target });
      parts.push(copy);
      total += copy.length;
      return bufferViews.length - 1;
    }

    root.traverse(function (o) {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes || !o.geometry.attributes.position) return;
      if (skip && skip.indexOf(o) !== -1) return;
      var g = o.geometry,
        pos = g.attributes.position,
        nor = g.attributes.normal,
        count = pos.count;
      if (!count) return;

      var positions = new Float32Array(count * 3);
      var min = [Infinity, Infinity, Infinity],
        max = [-Infinity, -Infinity, -Infinity];
      var i;
      for (i = 0; i < count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
        positions[i * 3] = v.x;
        positions[i * 3 + 1] = v.y;
        positions[i * 3 + 2] = v.z;
        if (v.x < min[0]) min[0] = v.x;
        if (v.x > max[0]) max[0] = v.x;
        if (v.y < min[1]) min[1] = v.y;
        if (v.y > max[1]) max[1] = v.y;
        if (v.z < min[2]) min[2] = v.z;
        if (v.z > max[2]) max[2] = v.z;
      }

      var normals = null;
      if (nor) {
        normals = new Float32Array(count * 3);
        nm.getNormalMatrix(o.matrixWorld);
        for (i = 0; i < count; i++) {
          n.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
          normals[i * 3] = n.x;
          normals[i * 3 + 1] = n.y;
          normals[i * 3 + 2] = n.z;
        }
      }

      var indices;
      if (g.index) {
        indices = new Uint32Array(g.index.count);
        for (i = 0; i < g.index.count; i++) indices[i] = g.index.getX(i);
      } else {
        indices = new Uint32Array(count);
        for (i = 0; i < count; i++) indices[i] = i;
      }

      var posView = addView(positions, 34962);
      accessors.push({ bufferView: posView, componentType: 5126, count: count, type: "VEC3", min: min, max: max });
      var attrs = { POSITION: accessors.length - 1 };
      if (normals) {
        var norView = addView(normals, 34962);
        accessors.push({ bufferView: norView, componentType: 5126, count: count, type: "VEC3" });
        attrs.NORMAL = accessors.length - 1;
      }
      var idxView = addView(indices, 34963);
      accessors.push({ bufferView: idxView, componentType: 5125, count: indices.length, type: "SCALAR" });
      var aIdx = accessors.length - 1;

      var mat = o.material;
      var matKey = mat && mat.uuid ? mat.uuid : "default";
      if (matIndex[matKey] === undefined) {
        var col = mat && mat.color ? mat.color : { r: 0.8, g: 0.82, b: 0.85 };
        var op = mat && typeof mat.opacity === "number" ? mat.opacity : 1;
        var m = {
          name: (mat && mat.name) || "mat" + materials.length,
          pbrMetallicRoughness: {
            baseColorFactor: [col.r, col.g, col.b, op],
            metallicFactor: mat && typeof mat.metalness === "number" ? mat.metalness : 0.2,
            roughnessFactor: mat && typeof mat.roughness === "number" ? mat.roughness : 0.6
          },
          doubleSided: true
        };
        if (mat && mat.emissive && (mat.emissive.r || mat.emissive.g || mat.emissive.b)) {
          m.emissiveFactor = [mat.emissive.r, mat.emissive.g, mat.emissive.b];
        }
        if (op < 1) m.alphaMode = "BLEND";
        materials.push(m);
        matIndex[matKey] = materials.length - 1;
      }

      meshes.push({
        name: o.name || "mesh" + meshes.length,
        primitives: [{ attributes: attrs, indices: aIdx, material: matIndex[matKey] }]
      });
      nodes.push({ mesh: meshes.length - 1, name: o.name || "node" + nodes.length });
    });

    if (!nodes.length) return null;

    var all = new Uint8Array(total),
      off = 0;
    for (var k = 0; k < parts.length; k++) {
      all.set(parts[k], off);
      off += parts[k].length;
    }
    var bin = "";
    for (var j = 0; j < all.length; j += 0x8000) {
      bin += String.fromCharCode.apply(null, all.subarray(j, Math.min(j + 0x8000, all.length)));
    }
    return {
      asset: { version: "2.0", generator: "Sahand Laser 3D viewer" },
      scene: 0,
      scenes: [{ nodes: nodes.map(function (_, i) { return i; }) }],
      nodes: nodes,
      meshes: meshes,
      materials: materials,
      accessors: accessors,
      bufferViews: bufferViews,
      buffers: [{ byteLength: total, uri: "data:application/octet-stream;base64," + btoa(bin) }]
    };
  }

  function createViewer(THREE, frame, code, spec) {
    var host = frame.querySelector(".model3d-canvas");
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var dark = isDark();
    scene.background = new THREE.Color(dark ? 0x0a1220 : 0xeef3f9);
    var env = envTexture(THREE, renderer);
    if (env) scene.environment = env;

    var camera = new THREE.PerspectiveCamera(38, host.clientWidth / Math.max(1, host.clientHeight), 0.05, 400);

    /* lights */
    var hemi = new THREE.HemisphereLight(dark ? 0xbcd6ff : 0xffffff, dark ? 0x1a2130 : 0x9aa6b4, dark ? 0.55 : 0.85);
    scene.add(hemi);
    var key = new THREE.DirectionalLight(0xffffff, dark ? 1.5 : 2.0);
    key.position.set(2.4, 3.4, 2.2);
    scene.add(key);
    var fill = new THREE.DirectionalLight(new THREE.Color(spec.accent || "#ff4859"), 0.5);
    fill.position.set(-2.6, 1.4, -1.8);
    scene.add(fill);
    var rim = new THREE.DirectionalLight(dark ? 0x9fd8ff : 0xffffff, 0.85);
    rim.position.set(-1.2, 2.2, -3.2);
    scene.add(rim);

    /* model */
    var built = buildScene(THREE, code, spec);
    scene.add(built.group);
    var R = Math.max(built.size.x, built.size.y, built.size.z) || 1;

    /* floor: metric engineering grid that fades into the background */
    var floorR = R * 2.6;
    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(floorR * 2, floorR * 2),
      new THREE.MeshBasicMaterial({
        map: floorTexture(THREE, dark, floorR * 2, Math.max(0.1, R / 12)),
        transparent: true,
        opacity: dark ? 0.9 : 0.85,
        depthWrite: false
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.001;
    scene.add(floor);

    var shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(R * 1.55, R * 1.55),
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: dark ? 0.42 : 0.2,
        alphaMap: radialAlphaTexture(THREE, "rgba(255,255,255,.95)", "rgba(255,255,255,.45)", 0.42),
        depthWrite: false
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.004, 0);
    scene.add(shadow);

    /* camera framing from the requested focus direction */
    var f = built.focus;
    var az0 = Math.atan2(f[0], f[2]);
    var pol0 = clamp(Math.atan2(Math.hypot(f[0], f[2]), f[1]), 0.2, Math.PI / 2 - 0.05);
    var look = new THREE.Vector3(0, built.size.y * 0.5, 0);

    /* ---- dimension annotations (toggleable) ------------------------------
     * Three dimension lines (length X, width Z, height Y) with arrow ticks and
     * mm labels, drawn just outside the machine's box.  Their points are fed
     * into the camera fit so turning them on never clips the frame. */
    var dimsOn = false;
    var dimPts = [];
    var dimGroup = new THREE.Group();
    dimGroup.visible = false;
    scene.add(dimGroup);
    (function buildDims() {
      var sx = built.size.x,
        sy = built.size.y,
        sz = built.size.z;
      var big = Math.max(sx, sy, sz);
      var off = big * 0.025;
      var tick = off * 0.5;
      var font = "600 44px system-ui,Segoe UI,sans-serif";
      var fmt = function (v) {
        return Math.round(v).toLocaleString("en-US") + " mm";
      };
      /* label height: generous by default, but capped so a label never spans
       * more than 70% of the machine's narrowest footprint axis (long, thin
       * machines such as the pipe cutter would otherwise be pushed far back
       * by their own annotations) */
      var mctx = document.createElement("canvas").getContext("2d");
      mctx.font = font;
      var maxAsp = 1;
      [spec.dims[0], spec.dims[1], spec.dims[2]].forEach(function (v) {
        maxAsp = Math.max(maxAsp, (Math.ceil(mctx.measureText(fmt(v)).width) + 44) / 64);
      });
      var lblH = Math.min(big * 0.058, (0.7 * Math.min(sx, sz)) / maxAsp);
      var lineMat = new THREE.LineBasicMaterial({
        color: 0x62e2e5,
        transparent: true,
        opacity: 0.95,
        toneMapped: false
      });
      function seg(a, b) {
        var g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(a[0], a[1], a[2]),
          new THREE.Vector3(b[0], b[1], b[2])
        ]);
        dimGroup.add(new THREE.Line(g, lineMat));
        dimPts.push(a[0], a[1] - look.y, a[2], b[0], b[1] - look.y, b[2]);
      }
      function label(text, x, y, z, axis) {
        var c = document.createElement("canvas");
        var g = c.getContext("2d");
        g.font = font;
        var tw = Math.ceil(g.measureText(text).width) + 44;
        c.width = tw;
        c.height = 64;
        g = c.getContext("2d");
        g.font = font;
        g.textAlign = "center";
        g.textBaseline = "middle";
        var r = 18,
          inset = 3;
        g.fillStyle = "rgba(8,16,28,.82)";
        g.beginPath();
        g.moveTo(inset + r, inset);
        g.lineTo(tw - inset - r, inset);
        g.quadraticCurveTo(tw - inset, inset, tw - inset, inset + r);
        g.lineTo(tw - inset, 64 - inset - r);
        g.quadraticCurveTo(tw - inset, 64 - inset, tw - inset - r, 64 - inset);
        g.lineTo(inset + r, 64 - inset);
        g.quadraticCurveTo(inset, 64 - inset, inset, 64 - inset - r);
        g.lineTo(inset, inset + r);
        g.quadraticCurveTo(inset, inset, inset + r, inset);
        g.closePath();
        g.fill();
        g.fillStyle = "#eaf6ff";
        g.fillText(text, tw / 2, 34);
        var tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        var sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: tex,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            toneMapped: false
          })
        );
        /* label sits beside its line, so only its thickness adds to the
         * framing box while the text stays large enough to read */
        var hh = lblH,
          ww = (hh * tw) / 64;
        sp.scale.set(ww, hh, 1);
        sp.position.set(x, y, z);
        sp.renderOrder = 10;
        dimGroup.add(sp);
        var hw = ww / 2,
          h2 = hh / 2;
        for (var da = -1; da <= 1; da += 2)
          for (var db = -1; db <= 1; db += 2) {
            if (axis === "x") dimPts.push(x + da * hw, y + db * h2 - look.y, z);
            else dimPts.push(x, y + db * h2 - look.y, z + da * hw);
          }
      }
      /* length (X) along the front edge */
      var zf = sz / 2 + off;
      seg([-sx / 2, 0, zf], [sx / 2, 0, zf]);
      seg([-sx / 2, 0, zf], [-sx / 2, 0, zf - tick]);
      seg([sx / 2, 0, zf], [sx / 2, 0, zf - tick]);
      var gap = lblH * 0.5 + off * 0.4;
      label(fmt(spec.dims[0]), 0, 0, zf + gap, "x");
      /* width (Z) along the right edge */
      var xr = sx / 2 + off;
      seg([xr, 0, -sz / 2], [xr, 0, sz / 2]);
      seg([xr, 0, -sz / 2], [xr - tick, 0, -sz / 2]);
      seg([xr, 0, sz / 2], [xr - tick, 0, sz / 2]);
      label(fmt(spec.dims[1]), xr + gap, 0, 0, "z");
      /* height (Y) rising from the middle of the width line */
      seg([xr, 0, 0], [xr, sy, 0]);
      seg([xr, 0, 0], [xr - tick, 0, 0]);
      seg([xr, sy, 0], [xr - tick, sy, 0]);
      label(fmt(spec.dims[2]), xr + gap, sy / 2, 0, "z");
    })();
    /* Rotation-safe framing: the machine's box is projected into the camera
     * (exact perspective solve per corner) for a whole turn of azimuths, and
     * the smallest distance that keeps every corner inside the frame at
     * *every* angle auto-rotate or a drag can reach is taken.  The result is
     * re-derived whenever the frame changes size, so the machine is never
     * clipped and still sits as large as it safely can. */
    /* sample the real geometry so the fit follows the machine's true
     * silhouette (the axis-aligned box is a loose bound for machines that
     * have a cabinet hanging off one side) */
    built.group.updateMatrixWorld(true);
    var pad = Math.max(built.size.x, built.size.y, built.size.z) * 0.03;
    var pts = [];
    var _v = new THREE.Vector3(),
      _p = new THREE.Vector3(),
      _q = new THREE.Quaternion(),
      _s = new THREE.Vector3(),
      _one = new THREE.Vector3(1, 1, 1),
      _m = new THREE.Matrix4();
    built.group.traverse(function (o) {
      var g = o.geometry;
      if (!g || !g.attributes || !g.attributes.position) return;
      if (!g.boundingBox) g.computeBoundingBox();
      var bb = g.boundingBox;
      /* the mesh's own transform *without* its scale, so parts that grow
       * during the animation (a cleaning pass, a widening cut) are framed at
       * their largest */
      o.matrixWorld.decompose(_p, _q, _s);
      _m.compose(_p, _q, built.group.getWorldScale(_one));
      [-1, 1].forEach(function (a) {
        [-1, 1].forEach(function (b) {
          [-1, 1].forEach(function (c) {
            _v
              .set(
                a > 0 ? bb.max.x : bb.min.x,
                b > 0 ? bb.max.y : bb.min.y,
                c > 0 ? bb.max.z : bb.min.z
              )
              .applyMatrix4(_m);
            pts.push(_v.x, _v.y - look.y, _v.z);
          });
        });
      });
    });
    if (!pts.length) pts = [0, 0, 0];
    var mFit = 0.95; /* keep the silhouette inside 95% of the half-frame */
    var up0 = new THREE.Vector3(0, 1, 0);
    var _r = new THREE.Vector3(),
      _u = new THREE.Vector3(),
      _d = new THREE.Vector3();
    function distFor(az, pol, tanH, tanV) {
      var sp = Math.sin(pol),
        cp = Math.cos(pol);
      _d.set(sp * Math.sin(az), cp, sp * Math.cos(az)).normalize();
      _r.crossVectors(up0, _d).normalize();
      _u.crossVectors(_d, _r).normalize();
      var need = 0;
      for (var pass = 0; pass < 2; pass++) {
        var arr = pass === 0 ? pts : dimsOn ? dimPts : null;
        if (!arr) continue;
        for (var i = 0; i < arr.length; i += 3) {
          var px = arr[i],
            py = arr[i + 1],
            pz = arr[i + 2];
          var s = px * _d.x + py * _d.y + pz * _d.z;
          var rx = px * _r.x + py * _r.y + pz * _r.z;
          var uy = px * _u.x + py * _u.y + pz * _u.z;
          var dd = s + Math.max(Math.abs(rx) / (mFit * tanH), Math.abs(uy) / (mFit * tanV));
          if (dd > need) need = dd;
        }
      }
      return need + pad;
    }
    function computeFit(aspect) {
      if (!aspect || !isFinite(aspect) || aspect <= 0) aspect = 1.6;
      var vFov = (camera.fov * Math.PI) / 180;
      var hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      var tanH = Math.tan(hFov / 2),
        tanV = Math.tan(vFov / 2);
      var d = 0;
      for (var i = 0; i < 24; i++) {
        var dn = distFor(az0 + (i / 24) * Math.PI * 2, pol0, tanH, tanV);
        if (dn > d) d = dn;
      }
      return clamp(d, R * 0.5, R * 12);
    }
    var dist0 = computeFit(camera.aspect);
    var state = { az: az0, pol: pol0, dist: dist0, az0: az0, pol0: pol0, userMoved: false };
    var orbit = makeOrbit(THREE, host, camera, state, function () {
      return R;
    });

    /* keyboard: the canvas is focusable; arrow keys orbit, +/- zoom and
     * Home/0 resets — the same orbit state the pointer drives */
    host.setAttribute("tabindex", "0");
    host.setAttribute("role", "img");
    host.setAttribute(
      "aria-label",
      "مدل سه‌بعدی " + code + " — چرخش با کلیدهای جهت‌دار، بزرگ‌نمایی با + و −، بازنشانی با Home"
    );
    host.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key;
      var handled = true;
      if (k === "ArrowLeft") orbit.target.az -= 0.15;
      else if (k === "ArrowRight") orbit.target.az += 0.15;
      else if (k === "ArrowUp") orbit.target.pol = clamp(orbit.target.pol - 0.1, 0.12, Math.PI / 2 - 0.02);
      else if (k === "ArrowDown") orbit.target.pol = clamp(orbit.target.pol + 0.1, 0.12, Math.PI / 2 - 0.02);
      else if (k === "+" || k === "=")
        orbit.target.dist = clamp(orbit.target.dist * 0.88, state.dist * 0.32, state.dist * 3.2);
      else if (k === "-" || k === "_")
        orbit.target.dist = clamp(orbit.target.dist * 1.14, state.dist * 0.32, state.dist * 3.2);
      else if (k === "Home" || k === "0") {
        orbit.reset();
        state.userMoved = false;
      } else handled = false;
      if (!handled) return;
      e.preventDefault();
      if (k !== "Home" && k !== "0") state.userMoved = true;
    });

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var auto = !reduce;
    function makeGLTF() {
      var skip = (built.decals || []).map(function (d) {
        return d.mesh;
      });
      return exportGLTF(THREE, built.group, skip);
    }

    /* toolbar */
    var bar = frame.querySelector(".model3d-toolbar");
    function btn(label, pressed, onClick) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "model3d-btn";
      b.textContent = label;
      if (typeof pressed === "boolean") b.setAttribute("aria-pressed", String(pressed));
      b.addEventListener("click", onClick);
      bar.appendChild(b);
      return b;
    }
    var bAuto = btn("چرخش خودکار", auto, function () {
      auto = !auto;
      bAuto.setAttribute("aria-pressed", String(auto));
    });
    if (!auto) bAuto.setAttribute("aria-pressed", "false");
    var wire = false;
    var wireMats = [];
    built.group.traverse(function (o) {
      if (o.isMesh && o.material && "wireframe" in o.material && wireMats.indexOf(o.material) === -1)
        wireMats.push(o.material);
    });
    var bWire = btn("نمای سیمی", false, function () {
      wire = !wire;
      wireMats.forEach(function (m) {
        m.wireframe = wire;
      });
      bWire.setAttribute("aria-pressed", String(wire));
    });
    btn("روبرو", null, function () {
      orbit.setAzimuth(0);
      orbit.setPolar(Math.PI / 2 - 0.12);
    });
    btn("کنار", null, function () {
      orbit.setAzimuth(Math.PI / 2);
      orbit.setPolar(Math.PI / 2 - 0.12);
    });
    btn("بالا", null, function () {
      orbit.setAzimuth(az0);
      orbit.setPolar(0.16);
    });
    btn("بازنشانی", null, function () {
      orbit.reset();
      state.userMoved = false;
    });
    var bDims = btn("ابعاد", false, function () {
      dimsOn = !dimsOn;
      dimGroup.visible = dimsOn;
      bDims.setAttribute("aria-pressed", String(dimsOn));
      if (!state.userMoved) {
        state.dist = computeFit(camera.aspect);
        orbit.setDist(state.dist);
      }
    });
    /* fullscreen: the frame itself goes fullscreen, the canvas resizes and the
     * fit is re-solved by resize() (state.userMoved is still false) */
    var fsEl = frame;
    var fsReq = fsEl.requestFullscreen || fsEl.webkitRequestFullscreen || fsEl.msRequestFullscreen;
    if (fsReq) {
      var bFull = btn("تمام‌صفحه", null, function () {
        var cur = document.fullscreenElement || document.webkitFullscreenElement;
        if (cur === fsEl) {
          var ex = document.exitFullscreen || document.webkitExitFullscreen;
          if (ex) {
            var pe = ex.call(document);
            if (pe && pe.catch) pe.catch(function () {});
          }
        } else {
          var pr = fsReq.call(fsEl);
          if (pr && pr.catch) pr.catch(function () {});
        }
      });
      var onFs = function () {
        var cur = document.fullscreenElement || document.webkitFullscreenElement;
        bFull.textContent = cur === fsEl ? "خروج از تمام‌صفحه" : "تمام‌صفحه";
        bFull.setAttribute("aria-pressed", String(cur === fsEl));
      };
      document.addEventListener("fullscreenchange", onFs);
      document.addEventListener("webkitfullscreenchange", onFs);
    }
    /* download the model as a self-contained glTF 2.0 file */
    btn("دانلود GLTF", null, function () {
      try {
        var gltf = makeGLTF();
        if (!gltf) return;
        var blob = new Blob([JSON.stringify(gltf)], { type: "model/gltf+json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = (code || "model") + ".gltf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 5000);
      } catch (e) {
        /* export is a bonus - never break the viewer */
      }
    });

    /* dimension badge */
    var badge = frame.querySelector(".model3d-badge");
    if (badge) {
      var src =
        spec.dimsSource === "confirmed"
          ? "ابعاد اعلام‌شده برای همین مدل"
          : spec.dimsSource === "catalog"
          ? "ابعاد کاتالوگ همین خانواده"
          : "ابعاد استاندارد این کلاس دستگاه";
      badge.innerHTML =
        "<b>" +
        code +
        "</b><br>طول × عرض × ارتفاع<br><span dir=\"ltr\">" +
        spec.dims[0].toLocaleString("en-US") +
        " × " +
        spec.dims[1].toLocaleString("en-US") +
        " × " +
        spec.dims[2].toLocaleString("en-US") +
        " mm</span><br><span style=\"opacity:.75\">" +
        src +
        "</span>";
    }

    /* logo decals (async) */
    logoTexture(THREE).then(function (tex) {
      if (!tex) return;
      built.decals.forEach(function (d) {
        d.mat.map = tex;
        d.mat.transparent = true;
        d.mat.opacity = 0.98;
        d.mat.needsUpdate = true;
      });
    });

    /* sizes */
    function resize() {
      var w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      /* a size change alters the frame's aspect: re-solve the framing unless
       * the visitor has already taken manual control of the camera */
      if (!state.userMoved) {
        state.dist = computeFit(camera.aspect);
        orbit.setDist(state.dist);
      }
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(host);
    else window.addEventListener("resize", resize);

    /* theme changes */
    var themeObs = new MutationObserver(function () {
      var d = isDark();
      scene.background = new THREE.Color(d ? 0x0a1220 : 0xeef3f9);
      hemi.intensity = d ? 0.55 : 0.85;
      key.intensity = d ? 1.5 : 2.0;
      floor.material.map = floorTexture(THREE, d, floorR * 2, Math.max(0.1, R / 12));
      floor.material.needsUpdate = true;
      shadow.material.opacity = d ? 0.42 : 0.2;
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    var visible = false;
    var clock = new THREE.Clock();
    var running = false;
    function loop() {
      if (!running) return;
      requestAnimationFrame(loop);
      var dt = Math.min(0.05, clock.getDelta());
      var t = clock.elapsedTime;
      orbit.step(dt, auto);
      orbit.apply(look);
      if (!reduce) built.updaters.forEach(function (u) { u(t, dt); });
      renderer.render(scene, camera);
    }
    function start() {
      resize();
      if (running) return;
      running = true;
      clock.start();
      loop();
    }
    function stop() {
      running = false;
    }
    frame.__model3d = {
      start: start,
      stop: stop,
      isRunning: function () {
        return running;
      },
      /* renders one frame and returns it as a PNG data URL (used by the QA tool) */
      snapshot: function () {
        orbit.step(0.016, auto);
        orbit.apply(look);
        built.updaters.forEach(function (u) { u(clock.elapsedTime, 0.016); });
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL("image/png");
      },
      spec: spec,
      size: built.size,
      _scene: scene,
      _camera: camera,
      toGLTF: makeGLTF,
      setAzimuth: function (a) {
        orbit.setAzimuth(a);
      },
      setPolar: function (p) {
        orbit.setPolar(p);
      },
      reset: function () {
        orbit.reset();
      },
      debug: function () {
        return {
          aspect: camera.aspect,
          dist: state.dist,
          az0: az0,
          pol0: pol0,
          size: built.size
        };
      }
    };
    frame.classList.add("is-ready");
    return frame.__model3d;
  }

  /* ======================================================================
   * bootstrap
   * ==================================================================== */
  function webglOK() {
    try {
      var c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch (e) {
      return false;
    }
  }

  var visibility = null;
  var lazyIO = null;
  function viewerObserver() {
    if (visibility || !window.IntersectionObserver) return visibility;
    visibility = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          var v = en.target.__model3d;
          if (!v) return;
          if (en.isIntersecting) v.start();
          else v.stop();
        });
      },
      { threshold: 0.02 }
    );
    return visibility;
  }

  function initFrame(frame) {
    var code = frame.getAttribute("data-model3d-code");
    var spec = SPECS[code];
    var loading = frame.querySelector(".model3d-loading");
    if (!spec) {
      if (loading) loading.textContent = "مدل سه‌بعدی برای این محصول ثبت نشده است.";
      return;
    }
    /* three.js is 633 KB: fetch it only when the viewer is about to scroll
     * into view, so the product page's first paint never waits for it */
    var started = false;
    function bootViewer() {
      if (started) return;
      started = true;
      if (!webglOK()) {
        frame.innerHTML = '<div class="model3d-fallback">مرورگر شما WebGL را پشتیبانی نمی‌کند؛ برای دیدن مدل سه‌بعدی از مرورگر به‌روز استفاده کنید.</div>';
        return;
      }
      loadThree()
        .then(function (THREE) {
          createViewer(THREE, frame, code, spec);
          addLegend(frame);
          var io = viewerObserver();
          if (io) io.observe(frame);
          else frame.__model3d.start();
        })
        .catch(function () {
          if (loading) loading.textContent = "بارگذاری موتور سه‌بعدی ناموفق بود. صفحه را دوباره باز کنید.";
        });
    }
    if (window.IntersectionObserver) {
      if (!lazyIO) {
        lazyIO = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (en) {
              if (!en.isIntersecting) return;
              lazyIO.unobserve(en.target);
              if (en.target.__boot3d) en.target.__boot3d();
            });
          },
          { rootMargin: "900px 0px" }
        );
      }
      frame.__boot3d = bootViewer;
      lazyIO.observe(frame);
    } else bootViewer();
  }

  function addLegend(frame) {
    if (frame.nextElementSibling && frame.nextElementSibling.className === "model3d-legend") return;
    var ul = document.createElement("ul");
    ul.className = "model3d-legend";
    ul.innerHTML =
      '<li><i style="background:#ff4859"></i>شاسی و رنگ برند</li>' +
      '<li><i style="background:#b9c3ce"></i>ریل، لوله و قطعات فلزی</li>' +
      '<li><i style="background:#ffd9a0"></i>پرتو و نقطهٔ فرآیند</li>' +
      '<li><i style="background:#62e2e5"></i>نور محیطی مدل</li>';
    frame.parentNode.insertBefore(ul, frame.nextSibling);
  }

  function scan() {
    var frames = document.querySelectorAll("[data-model3d-code]");
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (f.getAttribute("data-model3d-boot")) continue;
      f.setAttribute("data-model3d-boot", "1");
      initFrame(f);
    }
  }

  function boot() {
    scan();
    if (window.MutationObserver)
      new MutationObserver(function () {
        scan();
      }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.SAHAND_MODEL3D = {
    version: "26.1",
    codes: Object.keys(SPECS),
    families: Object.keys(BUILDERS),
    build: function (code) {
      var spec = SPECS[code];
      if (!spec) return null;
      return loadThree().then(function (THREE) {
        return buildScene(THREE, code, spec);
      });
    }
  };
})();
