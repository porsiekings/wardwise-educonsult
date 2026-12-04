// The 3D scene: a graduation cap with faculty "books" orbiting it.
// It sits in the hero, travels with you as you scroll, and lands beside the form.
// On phones it still runs (lighter), and it tilts with the phone. If 3D can't load, the page works without it.

const canvas = document.getElementById("scene");
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = matchMedia("(max-width: 700px)").matches;
const lowPower = small || (navigator.connection && navigator.connection.saveData) || (navigator.deviceMemory && navigator.deviceMemory <= 2);

async function loadThree() {
  const sources = [
    "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js",
    "https://unpkg.com/three@0.170.0/build/three.module.min.js",
  ];
  for (const src of sources) {
    try { return await import(src); } catch (e) { /* try the next one */ }
  }
  return null;
}

const THREE = await loadThree();
if (THREE) {
  try { start(THREE); } catch (e) { /* no 3D: the soft background stays */ }
}

function start(THREE) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: devicePixelRatio < 2, powerPreference: lowPower ? "low-power" : "default" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfe3d8, 1.5));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.8);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x7fd1b0, 1.6);
  rim.position.set(-5, -2, -4);
  scene.add(rim);

  // ----- Graduation cap -----
  const green = new THREE.MeshStandardMaterial({ color: 0x123b34, roughness: 0.5, metalness: 0.1 });
  const greenDeep = new THREE.MeshStandardMaterial({ color: 0x0b2723, roughness: 0.75 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf3c94b, roughness: 0.3, metalness: 0.65 });

  const cap = new THREE.Group();
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.09, 2.6), green);
  board.position.y = 0.45;
  board.rotation.y = Math.PI / 4;
  cap.add(board);
  const skull = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.85, 48), greenDeep);
  cap.add(skull);
  const button = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 16), gold);
  button.position.y = 0.53;
  cap.add(button);
  const cornerX = 1.3 * Math.SQRT2 - 0.04;
  cap.add(new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0.52, 0), new THREE.Vector3(cornerX, 0.5, 0)), 8, 0.025, 8),
    gold
  ));
  const tassel = new THREE.Group();
  tassel.position.set(cornerX, 0.5, 0);
  const hang = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 8), gold);
  hang.position.y = -0.42;
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), gold);
  knot.position.y = -0.86;
  const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 0.5, 20), gold);
  fringe.position.y = -1.15;
  tassel.add(hang, knot, fringe);
  cap.add(tassel);

  // Soft glowing disc under the cap, for depth
  const glowTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(18,59,52,0.45)");
    grd.addColorStop(1, "rgba(18,59,52,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.9;

  // ----- Faculty books -----
  const pages = new THREE.MeshStandardMaterial({ color: 0xf3efe3, roughness: 0.9 });
  const groups = (window.COURSE_GROUPS || []).slice(1);
  const orbit = new THREE.Group();
  const books = [];
  const bookGeo = new THREE.BoxGeometry(0.62, 0.86, 0.16);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  groups.forEach((g, i) => {
    const cover = new THREE.MeshStandardMaterial({ color: new THREE.Color(g.color), roughness: 0.55 });
    const mesh = new THREE.Mesh(bookGeo, [pages, cover, pages, pages, cover, cover]);
    mesh.rotation.set(rand() * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.8);
    books.push({
      mesh,
      angle: (i / groups.length) * Math.PI * 2,
      radius: 2.7 + rand() * 0.8,
      y: (rand() - 0.5) * 2.8,
      spin: 0.25 + rand() * 0.45,
      phase: rand() * Math.PI * 2,
    });
    orbit.add(mesh);
  });

  const world = new THREE.Group();
  world.add(cap, shadow, orbit);
  scene.add(world);

  // ----- Floating specks for depth -----
  const count = lowPower ? 90 : 180;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rand() - 0.5) * 18;
    pos[i * 3 + 1] = (rand() - 0.5) * 14;
    pos[i * 3 + 2] = -6 + rand() * 8;
  }
  const speckGeo = new THREE.BufferGeometry();
  speckGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const specks = new THREE.Points(speckGeo, new THREE.PointsMaterial({ color: 0xd9a92a, size: lowPower ? 0.08 : 0.06, transparent: true, opacity: 0.7, depthWrite: false }));
  scene.add(specks);

  // ----- Layout -----
  let W = 1, H = 1, halfH = 1, halfW = 1;
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
  }
  resize();
  addEventListener("resize", resize);

  // Where the scene should sit: the hero "stage", then a small travelling spot, then the register "stage"
  const stageHero = document.getElementById("stage-hero");
  const stageReg = document.getElementById("stage-reg");
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t, o: a.o + (b.o - a.o) * t, sp: a.sp + (b.sp - a.sp) * t });
  function stageTarget(el, spread) {
    const r = el.getBoundingClientRect();
    // fade out as the stage leaves the screen, so the cap never sits behind text
    const seen = Math.max(0, Math.min(1, Math.min(r.bottom, H - r.top) / (r.height * 0.55)));
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: Math.min(r.width, r.height * 0.85), o: seen, sp: spread };
  }
  function target() {
    const h = stageHero.getBoundingClientRect();
    const g = stageReg.getBoundingClientRect();
    const heroT = stageTarget(stageHero, 1);
    const regT = stageTarget(stageReg, 0.72);
    const travel = { x: W * (small ? 0.84 : 0.9), y: H * 0.5, s: small ? 150 : 200, o: 0.32, sp: 0.55 };
    const span = Math.max(1, g.top - h.bottom);
    const u = (H * 0.45 - h.bottom) / span;
    let t = mix(heroT, travel, smooth(-0.02, 0.22, u));
    t = mix(t, regT, smooth(0.78, 1, u));
    return t;
  }

  // ----- Input: mouse on laptops, tilt on phones -----
  const pointer = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX / W - 0.5;
    pointer.y = e.clientY / H - 0.5;
  }, { passive: true });
  addEventListener("deviceorientation", (e) => {
    if (e.gamma == null) return;
    pointer.x = Math.max(-0.5, Math.min(0.5, e.gamma / 50));
    pointer.y = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
  }, { passive: true });

  // Celebrate a successful registration: the cap is tossed in the air
  let tossAt = -10;
  addEventListener("educonsult:registered", () => { tossAt = clock.elapsedTime; });

  const now = { x: W * 0.7, y: H * 0.4, s: 300, o: 0, sp: 1, px: 0, py: 0 };
  const clock = new THREE.Clock();
  let t = 0, first = true;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduceMotion) t += dt;

    const T = target();
    const k = reduceMotion || first ? 1 : 0.1;
    now.x += (T.x - now.x) * k;
    now.y += (T.y - now.y) * k;
    now.s += (T.s - now.s) * k;
    now.o += (T.o - now.o) * k;
    now.sp += (T.sp - now.sp) * k;
    now.px += ((reduceMotion ? 0 : pointer.x) - now.px) * 0.05;
    now.py += ((reduceMotion ? 0 : pointer.y) - now.py) * 0.05;
    first = false;

    // screen pixels -> world units at z = 0
    const unit = (2 * halfH) / H;
    world.position.set((now.x / W * 2 - 1) * halfW, -(now.y / H * 2 - 1) * halfH, 0);
    world.scale.setScalar((now.s * unit) / 7.2);

    // Toss: a jump and a full flip over 1.4 seconds
    const since = clock.elapsedTime - tossAt;
    const toss = since >= 0 && since < 1.4 ? since / 1.4 : -1;
    const jump = toss >= 0 ? Math.sin(toss * Math.PI) * 2.4 : 0;
    const flip = toss >= 0 ? toss * Math.PI * 2 : 0;

    const scrollTurn = scrollY * 0.0016;
    cap.rotation.set(0.42 + now.py * 0.35 + Math.sin(t * 0.8) * 0.05 + flip, t * 0.25 + scrollTurn, -0.12 + now.px * 0.3);
    cap.position.y = Math.sin(t * 1.1) * 0.1 + jump;
    shadow.material.opacity = 1 - Math.min(0.8, jump / 2.4);
    tassel.rotation.z = Math.sin(t * 1.6) * 0.14 + now.px * 0.4;
    tassel.rotation.x = Math.cos(t * 1.3) * 0.08;

    orbit.rotation.y = t * 0.14 + scrollTurn * 0.6 + (toss >= 0 ? toss * 2 : 0);
    books.forEach((b) => {
      const r = b.radius * now.sp;
      b.mesh.position.set(Math.cos(b.angle) * r, b.y * (0.6 + now.sp * 0.4) + Math.sin(t * 0.9 + b.phase) * 0.15, Math.sin(b.angle) * r);
      b.mesh.rotation.y += reduceMotion ? 0 : dt * b.spin;
    });

    specks.position.set(-now.px * 0.8, -now.py * 0.5 + scrollY * 0.0012, 0);
    specks.rotation.y = t * 0.012;
    camera.position.x = now.px * 0.6;
    camera.position.y = -now.py * 0.4;
    camera.lookAt(0, 0, 0);

    root.style.setProperty("--scene-opacity", now.o.toFixed(3));
    renderer.render(scene, camera);
  }

  if (reduceMotion) {
    const draw = () => requestAnimationFrame(frame);
    addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", draw);
    addEventListener("educonsult:registered", draw);
    frame();
  } else {
    renderer.setAnimationLoop(frame);
  }
  root.classList.add("has-3d");
}
