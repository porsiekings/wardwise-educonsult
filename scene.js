// The 3D scene behind the page: a graduation cap with faculty "books" orbiting it.
// It reacts to scrolling and to the mouse. If 3D can't run, the page still works without it.
import * as THREE from "three";

const canvas = document.getElementById("scene");
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = navigator.connection && navigator.connection.saveData;

if (!saveData) {
  try { start(); } catch (e) { /* no 3D: the soft background stays */ }
}

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: devicePixelRatio < 2, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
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
  const rim = new THREE.DirectionalLight(0x7fd1b0, 1.4);
  rim.position.set(-5, -2, -4);
  scene.add(rim);

  // ----- Graduation cap -----
  const green = new THREE.MeshStandardMaterial({ color: 0x123b34, roughness: 0.55, metalness: 0.08 });
  const greenDeep = new THREE.MeshStandardMaterial({ color: 0x0b2723, roughness: 0.75 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf3c94b, roughness: 0.32, metalness: 0.6 });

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
  const topCord = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0.52, 0), new THREE.Vector3(cornerX, 0.5, 0)), 8, 0.025, 8),
    gold
  );
  cap.add(topCord);

  const tassel = new THREE.Group();          // swings from the board's corner
  tassel.position.set(cornerX, 0.5, 0);
  const hang = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 8), gold);
  hang.position.y = -0.42;
  tassel.add(hang);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), gold);
  knot.position.y = -0.86;
  tassel.add(knot);
  const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 0.5, 20), gold);
  fringe.position.y = -1.15;
  tassel.add(fringe);
  cap.add(tassel);

  // ----- Faculty books orbiting the cap -----
  const pages = new THREE.MeshStandardMaterial({ color: 0xf3efe3, roughness: 0.9 });
  const groups = (window.COURSE_GROUPS || []).slice(1);
  const orbit = new THREE.Group();
  const books = [];
  const bookGeo = new THREE.BoxGeometry(0.62, 0.86, 0.16);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  groups.forEach((g, i) => {
    const cover = new THREE.MeshStandardMaterial({ color: new THREE.Color(g.color), roughness: 0.6 });
    // faces: +x pages, -x spine, +y pages, -y pages, +z cover, -z cover
    const mesh = new THREE.Mesh(bookGeo, [pages, cover, pages, pages, cover, cover]);
    const a = (i / groups.length) * Math.PI * 2;
    const b = {
      mesh,
      angle: a,
      radius: 3.1 + rand() * 0.9,
      y: (rand() - 0.5) * 3.2,
      spin: 0.2 + rand() * 0.4,
      phase: rand() * Math.PI * 2,
    };
    mesh.rotation.set(rand() * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.8);
    books.push(b);
    orbit.add(mesh);
  });

  const world = new THREE.Group();
  world.add(cap, orbit);
  scene.add(world);

  // ----- Floating specks for depth -----
  const count = 180;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rand() - 0.5) * 18;
    pos[i * 3 + 1] = (rand() - 0.5) * 12;
    pos[i * 3 + 2] = -6 + rand() * 8;
  }
  const speckGeo = new THREE.BufferGeometry();
  speckGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const specks = new THREE.Points(speckGeo, new THREE.PointsMaterial({ color: 0xd9a92a, size: 0.06, transparent: true, opacity: 0.75, depthWrite: false }));
  scene.add(specks);

  // ----- Layout, scroll and pointer -----
  let wide = false, base = { x: 0, y: 0, s: 1 }, halfH = 1, halfW = 1;
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
    wide = w >= 900;
    base = wide
      ? { x: halfW * 0.5, y: 0.1, s: Math.min(0.95, halfW / 7.2) }
      : { x: 0, y: halfH * 0.44, s: THREE.MathUtils.clamp(halfW / 3.4, 0.5, 0.9) };
  }
  resize();
  addEventListener("resize", resize);

  const pointer = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    pointer.x = e.clientX / innerWidth - 0.5;
    pointer.y = e.clientY / innerHeight - 0.5;
  }, { passive: true });

  const now = { x: base.x, y: base.y, z: 0, s: base.s, spread: 1, turn: 0, px: 0, py: 0 };
  const lerp = (a, b, k) => a + (b - a) * k;
  const clock = new THREE.Clock();
  let t = 0;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduceMotion) t += dt;

    const vh = innerHeight;
    const heroP = THREE.MathUtils.clamp(scrollY / vh, 0, 1);
    const pageP = THREE.MathUtils.clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - vh), 0, 1);
    const k = reduceMotion ? 1 : 0.08;

    // As you leave the hero, the cap rises and drifts back; the books spread out around you
    now.x = lerp(now.x, wide ? base.x - heroP * halfW * 0.25 : base.x, k);
    now.y = lerp(now.y, base.y + heroP * (wide ? 0.8 : 1.2), k);
    now.z = lerp(now.z, -heroP * 3.5, k);
    now.s = lerp(now.s, base.s, k);
    now.spread = lerp(now.spread, 1 + heroP * 0.9, k);
    now.turn = lerp(now.turn, pageP * Math.PI * 2.5, k);
    now.px = lerp(now.px, reduceMotion ? 0 : pointer.x, 0.05);
    now.py = lerp(now.py, reduceMotion ? 0 : pointer.y, 0.05);

    world.position.set(now.x, now.y, now.z);
    world.scale.setScalar(now.s);

    cap.rotation.set(0.42 + now.py * 0.25 + Math.sin(t * 0.8) * 0.04, t * 0.22 + now.turn, -0.12 + now.px * 0.2);
    cap.position.y = Math.sin(t * 1.1) * 0.08;
    tassel.rotation.z = Math.sin(t * 1.6) * 0.12 + now.px * 0.3;
    tassel.rotation.x = Math.cos(t * 1.3) * 0.08;

    orbit.rotation.y = t * 0.12 + now.turn * 0.6;
    books.forEach((b) => {
      const r = b.radius * now.spread;
      b.mesh.position.set(Math.cos(b.angle) * r, b.y + Math.sin(t * 0.9 + b.phase) * 0.15, Math.sin(b.angle) * r);
      b.mesh.rotation.y += reduceMotion ? 0 : dt * b.spin;
    });

    specks.position.set(-now.px * 0.6, -now.py * 0.4 + heroP * 1.5, 0);
    specks.rotation.y = t * 0.01;
    camera.position.x = now.px * 0.5;
    camera.position.y = -now.py * 0.3;
    camera.lookAt(0, 0, 0);

    root.style.setProperty("--scene-opacity", (1 - heroP * (wide ? 0.62 : 0.8)).toFixed(3));
    renderer.render(scene, camera);
  }

  if (reduceMotion) {
    // Still picture: draw on load, scroll and resize only
    const draw = () => requestAnimationFrame(frame);
    addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", draw);
    frame();
  } else {
    renderer.setAnimationLoop(frame);
  }
  root.classList.add("has-3d");
}
