/*
 * 3D room for the study (three.js r128, global THREE).
 * Builds the room, the places, the objects and the robots, shows the help display
 * (environment-centric labels or robot-centric sheets) and reports robot clicks.
 */
(function () {
  "use strict";

  const COLORS = {
    floor: 0xe9e6df, wall: 0xd9d4ca, wood: 0xb08a5a, darkWood: 0x7d5f3d,
    metal: 0x9aa3ab, darkMetal: 0x5f6870, glass: 0xbfe3ee, red: 0xc0392b,
    platform: 0xc9c2b4, highlight: 0xffc21a, cardboard: 0xc49a63, plastic: 0x3f88c5,
    ceramic: 0xf2efe8, terracotta: 0xb5653a, leaf: 0x4f8a3c, water: 0x5aa9d6, paint: 0xd35400
  };

  // Positions of places (x, z) and the height of the drop point.
  const PLACE_LAYOUT = {
    table:    { x: -6.6, z: 0.6,  y: 0.95 },
    cart:     { x: -6.6, z: 4.2,  y: 0.85 },
    floor:    { x: 6.6,  z: 4.4,  y: 0.02 },
    shelf:    { x: -1.8, z: -6.25, y: 2.75 },
    passage:  { x: 7.0,  z: -3.0, y: 0.02 },
    redzone:  { x: -6.4, z: -4.4, y: 0.02 },
    platform: { x: 2.6,  z: -4.6, y: 1.22 }
  };

  function mat(color, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.8, metalness: 0.0 }, opts || {}));
  }
  function box(w, h, d, material) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.y = h / 2;
    return m;
  }
  function cyl(rt, rb, h, material, seg) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 24), material);
    m.position.y = h / 2;
    return m;
  }

  // ---------------------------------------------------------------------------
  // Object models. Each returns a Group standing on y = 0, with userData.height.
  // ---------------------------------------------------------------------------
  const SHAPES = {
    vase() {
      const g = new THREE.Group();
      const pts = [];
      [[0.16, 0], [0.22, 0.12], [0.26, 0.3], [0.2, 0.5], [0.12, 0.62], [0.15, 0.72]].forEach(p => pts.push(new THREE.Vector2(p[0], p[1])));
      const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), mat(COLORS.glass, { transparent: true, opacity: 0.6, roughness: 0.1, metalness: 0.1, side: THREE.DoubleSide }));
      g.add(m); g.userData.height = 0.72; return g;
    },
    bowl() {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(COLORS.ceramic, { side: THREE.DoubleSide, roughness: 0.4 }));
      m.position.y = 0.3; g.add(m); g.userData.height = 0.32; return g;
    },
    toolbox() {
      const g = new THREE.Group();
      g.add(box(0.7, 0.32, 0.34, mat(COLORS.metal, { metalness: 0.6, roughness: 0.35 })));
      const h = box(0.36, 0.06, 0.06, mat(COLORS.darkMetal, { metalness: 0.6 })); h.position.y = 0.38; g.add(h);
      g.userData.height = 0.42; return g;
    },
    pipe() {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.3, 16), mat(COLORS.metal, { metalness: 0.7, roughness: 0.3 }));
      m.rotation.z = Math.PI / 2; m.position.y = 0.08; g.add(m); g.userData.height = 0.18; return g;
    },
    jug() {
      const g = new THREE.Group();
      g.add(cyl(0.18, 0.2, 0.5, mat(COLORS.water, { transparent: true, opacity: 0.75, roughness: 0.2 })));
      const cap = cyl(0.07, 0.07, 0.08, mat(0x1f4e79)); cap.position.y = 0.54; g.add(cap);
      g.userData.height = 0.58; return g;
    },
    paint() {
      const g = new THREE.Group();
      g.add(cyl(0.2, 0.2, 0.38, mat(COLORS.metal, { metalness: 0.6, roughness: 0.35 })));
      const band = cyl(0.205, 0.205, 0.14, mat(COLORS.paint)); band.position.y = 0.2; g.add(band);
      g.userData.height = 0.4; return g;
    },
    crate() {
      const g = new THREE.Group();
      g.add(box(1.1, 0.9, 1.1, mat(COLORS.wood)));
      g.userData.height = 0.9; return g;
    },
    plant() {
      const g = new THREE.Group();
      g.add(cyl(0.45, 0.35, 0.7, mat(COLORS.terracotta)));
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 12), mat(COLORS.leaf));
      leaves.position.y = 1.15; g.add(leaves);
      g.userData.height = 1.7; return g;
    },
    lamp() {
      const g = new THREE.Group();
      g.add(cyl(0.18, 0.2, 0.06, mat(COLORS.darkMetal, { metalness: 0.6 })));
      const pole = cyl(0.03, 0.03, 0.75, mat(COLORS.metal, { metalness: 0.7 })); pole.position.y = 0.42; g.add(pole);
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 0.28, 24, 1, true), mat(COLORS.glass, { transparent: true, opacity: 0.6, roughness: 0.1, side: THREE.DoubleSide }));
      shade.position.y = 0.88; g.add(shade);
      g.userData.height = 1.02; return g;
    },
    bottle() {
      const g = new THREE.Group();
      g.add(cyl(0.11, 0.11, 0.42, mat(0xd8a43a, { transparent: true, opacity: 0.7, roughness: 0.1 })));
      const neck = cyl(0.04, 0.08, 0.16, mat(0xd8a43a, { transparent: true, opacity: 0.7 })); neck.position.y = 0.5; g.add(neck);
      g.userData.height = 0.58; return g;
    },
    cabinet() {
      const g = new THREE.Group();
      g.add(box(0.8, 1.6, 0.6, mat(COLORS.darkMetal, { metalness: 0.5, roughness: 0.4 })));
      for (let i = 0; i < 3; i++) {
        const h = box(0.3, 0.04, 0.04, mat(COLORS.metal, { metalness: 0.7 }));
        h.position.set(0, 0.35 + i * 0.5, 0.31); g.add(h);
      }
      g.userData.height = 1.6; return g;
    },
    barrel() {
      const g = new THREE.Group();
      g.add(cyl(0.42, 0.42, 1.05, mat(0x46607a, { metalness: 0.5, roughness: 0.4 })));
      [0.25, 0.8].forEach(y => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.025, 8, 32), mat(COLORS.darkMetal, { metalness: 0.6 })); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); });
      g.userData.height = 1.05; return g;
    },
    mirror() {
      const g = new THREE.Group();
      const frame = box(1.0, 1.7, 0.08, mat(COLORS.darkWood)); g.add(frame);
      const glass = box(0.86, 1.56, 0.02, mat(0xcfe6ef, { metalness: 0.2, roughness: 0.1 })); glass.position.set(0, 0.85, 0.05); g.add(glass);
      const foot = box(0.6, 0.06, 0.4, mat(COLORS.darkWood)); g.add(foot);
      g.userData.height = 1.7; return g;
    },
    showcase() {
      const g = new THREE.Group();
      g.add(box(1.1, 0.5, 0.7, mat(COLORS.darkWood)));
      const glass = box(1.06, 0.8, 0.66, mat(COLORS.glass, { transparent: true, opacity: 0.35, roughness: 0.05 })); glass.position.y = 0.9; g.add(glass);
      g.userData.height = 1.3; return g;
    },
    carton() {
      const g = new THREE.Group();
      g.add(box(0.6, 0.45, 0.5, mat(COLORS.cardboard)));
      const tape = box(0.62, 0.02, 0.1, mat(0xd9c8a0)); tape.position.y = 0.46; g.add(tape);
      g.userData.height = 0.47; return g;
    },
    books() {
      const g = new THREE.Group();
      const cols = [0x8e3b46, 0x2f5d62, 0xc9a227, 0x4a4e69];
      cols.forEach((c, i) => { const b = box(0.5 - i * 0.03, 0.08, 0.36, mat(c)); b.position.y = 0.04 + i * 0.085; b.rotation.y = (i % 2 ? 0.12 : -0.08); g.add(b); });
      g.userData.height = 0.36; return g;
    },
    bin() {
      const g = new THREE.Group();
      g.add(cyl(0.3, 0.24, 0.5, mat(COLORS.plastic, { roughness: 0.5 })));
      g.userData.height = 0.5; return g;
    }
  };

  // ---------------------------------------------------------------------------
  // Scene
  // ---------------------------------------------------------------------------
  function createScene(container, overlay, config, i18n) {
    // i18n.tr(value) picks the current language of a {fr, en} value; i18n.t(key, vars) gives an interface string.
    const tr = (i18n && i18n.tr) || (x => (x && typeof x === "object" ? (x.en || x.fr) : x));
    const t = (i18n && i18n.t) || ((k, v) => k);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-label", t("sceneAria"));

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3f1ec);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a5, 0.85));
    const sun = new THREE.DirectionalLight(0xffffff, 0.75);
    sun.position.set(6, 14, 8); scene.add(sun);

    // Room
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(19, 15), mat(COLORS.floor));
    floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const grid = new THREE.GridHelper(19, 19, 0xd3cec4, 0xdedad1); grid.position.y = 0.002; scene.add(grid);
    const wallMat = mat(COLORS.wall);
    const back = box(19, 3.6, 0.2, wallMat); back.position.set(0, 1.8, -7.5); scene.add(back);
    const left = box(0.2, 3.6, 15, wallMat); left.position.set(-9.5, 1.8, 0); scene.add(left);
    const right = box(0.2, 3.6, 15, wallMat); right.position.set(9.5, 1.8, 0); scene.add(right);

    // Places --------------------------------------------------------------
    const placeAnchors = {};
    function anchor(id, x, y, z) { const v = new THREE.Vector3(x, y, z); placeAnchors[id] = v; return v; }

    // Work table
    (function () {
      const p = PLACE_LAYOUT.table, g = new THREE.Group();
      const top = box(2.4, 0.08, 1.2, mat(COLORS.wood)); top.position.y = 0.88; g.add(top);
      [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]].forEach(l => { const leg = box(0.08, 0.88, 0.08, mat(COLORS.darkWood)); leg.position.set(l[0], 0.44, l[1]); g.add(leg); });
      g.position.set(p.x, 0, p.z); scene.add(g); anchor("table", p.x, p.y, p.z);
    })();
    // Delivery cart
    (function () {
      const p = PLACE_LAYOUT.cart, g = new THREE.Group();
      const top = box(1.6, 0.1, 1.0, mat(0x5b7083, { metalness: 0.4 })); top.position.y = 0.75; g.add(top);
      const handle = box(0.06, 0.7, 1.0, mat(COLORS.darkMetal)); handle.position.set(-0.8, 1.1, 0); g.add(handle);
      [[-0.65, -0.4], [0.65, -0.4], [-0.65, 0.4], [0.65, 0.4]].forEach(w => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 16), mat(0x222222)); wh.rotation.x = Math.PI / 2; wh.position.set(w[0], 0.12, w[1]); g.add(wh); });
      const post = box(1.4, 0.55, 0.06, mat(COLORS.darkMetal)); post.position.set(0, 0.45, 0); post.scale.y = 0.2; g.add(post);
      g.position.set(p.x, 0, p.z); scene.add(g); anchor("cart", p.x, p.y, p.z);
    })();
    // Floor area (dashed outline)
    (function () {
      const p = PLACE_LAYOUT.floor;
      const pts = [[-1.3, -1], [1.3, -1], [1.3, 1], [-1.3, 1], [-1.3, -1]].map(a => new THREE.Vector3(p.x + a[0], 0.01, p.z + a[1]));
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: 0x6b6b6b, dashSize: 0.25, gapSize: 0.15 }));
      line.computeLineDistances(); scene.add(line); anchor("floor", p.x, p.y, p.z);
    })();
    // High shelf
    (function () {
      const p = PLACE_LAYOUT.shelf, g = new THREE.Group();
      [-1.4, 1.4].forEach(x => { const up = box(0.08, 3.0, 0.6, mat(COLORS.darkMetal, { metalness: 0.4 })); up.position.x = x; up.position.y = 1.5; g.add(up); });
      [0.4, 1.2, 2.0, 2.7].forEach((y, i) => { const s = box(2.9, 0.06, 0.6, mat(i === 3 ? 0x9c8b6e : COLORS.wood)); s.position.y = y; g.add(s); });
      g.position.set(p.x, 0, p.z); scene.add(g); anchor("shelf", p.x, p.y, p.z);
    })();
    // Narrow passage: a partition with a narrow gap, small room behind it
    (function () {
      const p = PLACE_LAYOUT.passage;
      const w1 = box(0.25, 2.6, 4.2, wallMat); w1.position.set(5.6, 1.3, -5.4); scene.add(w1);
      const w2 = box(0.25, 2.6, 4.0, wallMat); w2.position.set(5.6, 1.3, -0.6); scene.add(w2);
      const w3 = box(3.9, 2.6, 0.25, wallMat); w3.position.set(7.55, 1.3, 1.4); scene.add(w3);
      // gap between z = -3.3 and z = -2.6
      const lintel = box(0.25, 0.3, 0.7, mat(0x9e968a)); lintel.position.set(5.6, 2.45, -2.95); scene.add(lintel);
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.4), mat(0x9ab0bf));
      mark.rotation.x = -Math.PI / 2; mark.position.set(5.6, 0.006, -2.95); scene.add(mark);
      anchor("passage", p.x, p.y, p.z);
    })();
    // Red zone
    (function () {
      const p = PLACE_LAYOUT.redzone;
      const zone = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.4), mat(COLORS.red, { transparent: true, opacity: 0.75 }));
      zone.rotation.x = -Math.PI / 2; zone.position.set(p.x, 0.008, p.z); scene.add(zone);
      anchor("redzone", p.x, p.y, p.z);
    })();
    // Upper platform with stairs
    (function () {
      const p = PLACE_LAYOUT.platform, g = new THREE.Group();
      g.add(box(3.0, 1.2, 2.4, mat(COLORS.platform)));
      for (let i = 0; i < 4; i++) { const st = box(1.0, 0.3 * (i + 1), 0.35, mat(0xb3ab9c)); st.position.set(-0.6, 0.15 * (i + 1), 1.2 + 0.35 * (4 - i) - 0.17); g.add(st); }
      const rail = box(3.0, 0.5, 0.05, mat(COLORS.darkMetal)); rail.position.set(0, 1.45, -1.18); g.add(rail);
      g.position.set(p.x, 0, p.z); scene.add(g); anchor("platform", p.x, p.y, p.z);
    })();

    // Objects ---------------------------------------------------------------
    // Laid out on a grid in the middle of the room ("incoming items").
    const objectNodes = {};
    const objs = config.objects;
    const perRow = 6, dx = 1.55, dz = 1.65;
    objs.forEach((o, i) => {
      const row = Math.floor(i / perRow), col = i % perRow;
      const n = Math.min(perRow, objs.length - row * perRow);
      const x = (col - (n - 1) / 2) * dx;
      const z = -1.9 + row * dz;
      const make = SHAPES[o.shape] || SHAPES.carton;
      const g = make();
      g.position.set(x, 0, z);
      if (o.shape === "mirror") g.rotation.y = 0.35;
      scene.add(g);
      objectNodes[o.id] = { group: g, top: new THREE.Vector3(x, g.userData.height + 0.15, z), base: new THREE.Vector3(x, 0, z) };
    });

    // Robots ---------------------------------------------------------------
    const robotNodes = {};
    const pickables = [];
    config.robots.forEach((r, i) => {
      const g = new THREE.Group();
      const bodyMat = mat(new THREE.Color(r.color), { roughness: 0.55 });
      const base = cyl(0.55, 0.6, 0.35, mat(0x3a3d40)); g.add(base);
      const body = cyl(0.42, 0.5, 0.9, bodyMat); body.position.y = 0.35 + 0.45; g.add(body);
      const head = box(0.6, 0.38, 0.5, bodyMat); head.position.y = 1.25 + 0.19; g.add(head);
      const eye = box(0.4, 0.1, 0.02, mat(0x111111)); eye.position.set(0, 1.47, 0.26); g.add(eye);
      const armL = box(0.12, 0.6, 0.12, bodyMat); armL.position.set(-0.55, 0.85, 0); g.add(armL);
      const armR = armL.clone(); armR.position.x = 0.55; g.add(armR);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.05, 8, 48), mat(COLORS.highlight, { emissive: 0x6b5200 }));
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.03; ring.visible = false; g.add(ring);
      const x = (i - 1) * 3.8;
      g.position.set(x, 0, 5.3);
      g.userData.robotId = r.id;
      g.traverse(c => { if (c.isMesh) { c.userData.robotId = r.id; pickables.push(c); } });
      scene.add(g);
      robotNodes[r.id] = { group: g, ring: ring, body: body, head: head, top: new THREE.Vector3(x, 2.0, 5.3), baseColor: new THREE.Color(r.color) };
    });

    // Highlights ------------------------------------------------------------
    const objRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.05, 8, 48), mat(COLORS.highlight, { emissive: 0x8a6a00 }));
    objRing.rotation.x = Math.PI / 2; objRing.visible = false; scene.add(objRing);
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.6, 32, 1, true), new THREE.MeshBasicMaterial({ color: COLORS.highlight, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
    beacon.visible = false; scene.add(beacon);
    const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 48), mat(COLORS.highlight, { emissive: 0x8a6a00 }));
    beaconRing.rotation.x = Math.PI / 2; beaconRing.visible = false; scene.add(beaconRing);
    const pathMat = new THREE.LineDashedMaterial({ color: 0xc28f00, dashSize: 0.3, gapSize: 0.2 });
    let pathLine = null;

    // HTML overlay labels ------------------------------------------------------
    const labels = []; // {el, pos: Vector3, offsetY}
    function addLabel(className, pos, html) {
      const el = document.createElement("div");
      el.className = "lbl " + className;
      if (typeof html === "string") el.textContent = html; else el.appendChild(html);
      overlay.appendChild(el);
      const l = { el: el, pos: pos };
      labels.push(l);
      return l;
    }
    function removeLabels(filter) {
      for (let i = labels.length - 1; i >= 0; i--) {
        if (!filter || filter(labels[i])) { labels[i].el.remove(); labels.splice(i, 1); }
      }
    }
    // Robot letters, always visible
    config.robots.forEach(r => {
      const l = addLabel("robot-letter", robotNodes[r.id].top.clone().setY(1.95), r.id);
      l.el.style.setProperty("--robot", r.color);
      l.permanent = true;
    });

    // Camera control (orbit) -----------------------------------------------
    const target = new THREE.Vector3(0, 0.3, -0.4);
    const home = { theta: 0, phi: 0.95, radius: 22 };
    const view = Object.assign({}, home);
    let interactions = 0;
    function applyCamera() {
      view.phi = Math.max(0.35, Math.min(1.35, view.phi));
      view.radius = Math.max(8, Math.min(45, view.radius));
      camera.position.set(
        target.x + view.radius * Math.sin(view.phi) * Math.sin(view.theta),
        target.y + view.radius * Math.cos(view.phi),
        target.z + view.radius * Math.sin(view.phi) * Math.cos(view.theta));
      camera.lookAt(target);
    }
    applyCamera();

    const canvas = renderer.domElement;
    let drag = null;
    canvas.addEventListener("pointerdown", e => {
      drag = { x: e.clientX, y: e.clientY, moved: false, theta: view.theta, phi: view.phi };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", e => {
      if (drag) {
        const ddx = e.clientX - drag.x, ddy = e.clientY - drag.y;
        if (Math.abs(ddx) + Math.abs(ddy) > 4) drag.moved = true;
        view.theta = drag.theta - ddx * 0.006;
        view.phi = drag.phi - ddy * 0.005;
        applyCamera();
      } else {
        const id = pick(e);
        canvas.style.cursor = (id && robotsEnabled) ? "pointer" : "grab";
        setHover(robotsEnabled ? id : null);
      }
    });
    canvas.addEventListener("pointerup", e => {
      if (drag && drag.moved) { interactions++; }
      else if (drag) {
        const id = pick(e);
        if (id && robotsEnabled && onRobot) onRobot(id, "scene");
      }
      drag = null;
    });
    canvas.addEventListener("wheel", e => {
      e.preventDefault();
      view.radius *= (e.deltaY > 0 ? 1.08 : 0.93);
      applyCamera(); interactions++;
    }, { passive: false });

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    function pick(e) {
      const r = canvas.getBoundingClientRect();
      ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(pickables, false)[0];
      return hit ? hit.object.userData.robotId : null;
    }
    let hovered = null;
    function setHover(id) {
      if (hovered === id) return;
      hovered = id;
      config.robots.forEach(r => { robotNodes[r.id].ring.visible = (r.id === id); });
    }

    // State ----------------------------------------------------------------
    let onRobot = null;
    let robotsEnabled = false;
    let current = { task: null, display: null };

    function propsOf(list) { return list.map(k => Object.assign({ key: k }, config.properties[k])); }

    function envLabelContent(title, props) {
      const wrap = document.createElement("div");
      props.forEach(p => {
        const row = document.createElement("div");
        row.className = "env-row";
        const name = document.createElement("span");
        name.className = "env-prop";
        name.textContent = tr(p.label);
        row.appendChild(name);
        p.cannot.forEach(rid => {
          const b = document.createElement("span");
          b.className = "no-badge";
          b.textContent = rid + " ✕";
          const rob = config.robots.find(r => r.id === rid);
          b.style.setProperty("--robot", rob ? rob.color : "#555");
          b.title = t("badgeTitle", { r: tr(rob ? rob.name : rid) });
          row.appendChild(b);
        });
        wrap.appendChild(row);
      });
      return wrap;
    }

    function robotSheetContent(robot) {
      const wrap = document.createElement("div");
      const h = document.createElement("div");
      h.className = "sheet-title";
      h.textContent = t("sheetTitle", { r: tr(robot.name) });
      wrap.appendChild(h);
      const ul = document.createElement("ul");
      Object.keys(config.properties).forEach(k => {
        const p = config.properties[k];
        if (p.cannot.indexOf(robot.id) >= 0) {
          const li = document.createElement("li");
          li.textContent = tr(p.robotText);
          ul.appendChild(li);
        }
      });
      wrap.appendChild(ul);
      return wrap;
    }

    function rebuildLabels() {
      removeLabels(l => !l.permanent);
      const task = current.task, d = current.display;
      if (task) {
        const o = config.objects.find(x => x.id === task.objectId);
        const p = config.places.find(x => x.id === task.placeId);
        addLabel("name-tag", objectNodes[o.id].top.clone().add(new THREE.Vector3(0, 0.25, 0)), tr(o.name));
        addLabel("name-tag dest", placeAnchors[p.id].clone().add(new THREE.Vector3(0, 1.0, 0)), "→ " + tr(p.name));
      }
      if (!d) return;
      if (d.mode === "environment") {
        const scopeAll = d.scope === "all";
        config.objects.forEach(o => {
          if (!o.props.length) return;
          if (!scopeAll && !(task && task.objectId === o.id)) return;
          const l = addLabel("env-label", objectNodes[o.id].top.clone().add(new THREE.Vector3(0, task && task.objectId === o.id ? 0.85 : 0.2, 0)), envLabelContent(tr(o.name), propsOf(o.props)));
          if (task && task.objectId === o.id) l.el.classList.add("is-task");
        });
        config.places.forEach(p => {
          if (!p.props.length) return;
          if (!scopeAll && !(task && task.placeId === p.id)) return;
          const l = addLabel("env-label", placeAnchors[p.id].clone().add(new THREE.Vector3(0, task && task.placeId === p.id ? 1.75 : 0.9, 0)), envLabelContent(tr(p.name), propsOf(p.props)));
          if (task && task.placeId === p.id) l.el.classList.add("is-task");
        });
      } else if (d.mode === "robot") {
        config.robots.forEach(r => {
          const n = robotNodes[r.id].group.position;
          const l = addLabel("robot-sheet", new THREE.Vector3(n.x, 0, n.z + 0.9), robotSheetContent(r));
          l.below = true;
          l.el.style.setProperty("--robot", r.color);
        });
      }
    }

    function setTask(task) {
      current.task = task;
      if (pathLine) { scene.remove(pathLine); pathLine.geometry.dispose(); pathLine = null; }
      if (!task) {
        objRing.visible = beacon.visible = beaconRing.visible = false;
      } else {
        const on = objectNodes[task.objectId];
        objRing.position.set(on.base.x, 0.03, on.base.z); objRing.visible = true;
        const a = placeAnchors[task.placeId];
        beacon.position.set(a.x, a.y + 0.8, a.z); beacon.visible = true;
        beaconRing.position.set(a.x, a.y + 0.03, a.z); beaconRing.visible = true;
        const mid = new THREE.Vector3((on.base.x + a.x) / 2, Math.max(on.top.y, a.y) + 1.6, (on.base.z + a.z) / 2);
        const curve = new THREE.QuadraticBezierCurve3(on.top.clone(), mid, new THREE.Vector3(a.x, a.y + 0.2, a.z));
        pathLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), pathMat);
        pathLine.computeLineDistances(); scene.add(pathLine);
      }
      rebuildLabels();
    }
    function setDisplay(d) { current.display = d; rebuildLabels(); }

    function flashRobot(id, ok) {
      const n = robotNodes[id]; if (!n) return;
      const c = new THREE.Color(ok ? 0x2e9d57 : 0xc0392b);
      n.body.material.emissive = c; n.head.material.emissive = c;
      n.body.material.emissiveIntensity = 0.55;
      setTimeout(() => { n.body.material.emissive = new THREE.Color(0x000000); n.head.material.emissive = new THREE.Color(0x000000); }, 900);
    }

    // Render loop ------------------------------------------------------------
    let w = 0, h = 0, raf = 0;
    const tmp = new THREE.Vector3();
    function resize() {
      const r = container.getBoundingClientRect();
      if (r.width === w && r.height === h) return;
      w = r.width; h = r.height;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = w + "px";
      renderer.domElement.style.height = h + "px";
      camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
      // Narrow screens: move the default camera back so the whole room fits.
      const fit = 22 * Math.max(1, 1.45 / camera.aspect);
      if (view.radius === home.radius) { home.radius = fit; view.radius = fit; applyCamera(); } else { home.radius = fit; }
    }
    function frame(t) {
      resize();
      const s = 1 + Math.sin(t / 300) * 0.06;
      objRing.scale.set(s, s, s); beaconRing.scale.set(s, s, s);
      renderer.render(scene, camera);
      for (const l of labels) {
        tmp.copy(l.pos).project(camera);
        if (tmp.z > 1) { l.el.style.display = "none"; continue; }
        l.el.style.display = "";
        l.el.style.transform = (l.below ? "translate(-50%, 6px)" : "translate(-50%, -100%)") + " translate(" + ((tmp.x + 1) / 2 * w).toFixed(1) + "px," + ((1 - tmp.y) / 2 * h).toFixed(1) + "px)";
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return {
      refreshText() { renderer.domElement.setAttribute("aria-label", t("sceneAria")); rebuildLabels(); },
      setTask: setTask,
      setDisplay: setDisplay,
      onRobotClick(cb) { onRobot = cb; },
      setRobotsEnabled(v) { robotsEnabled = !!v; if (!v) setHover(null); },
      flashRobot: flashRobot,
      resetView() { Object.assign(view, home); applyCamera(); },
      takeInteractions() { const n = interactions; interactions = 0; return n; },
      renderOnce() { resize(); renderer.render(scene, camera); }
    };
  }

  window.StudyScene = { createScene: createScene };
})();
