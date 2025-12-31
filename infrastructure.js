// --- CONFIGURATION ---
const scene = new THREE.Scene();
// Add fog to create depth and the "infinite" look (Deep Black fog)
scene.fog = new THREE.FogExp2(0x050505, 0.0025);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById("canvas-container").appendChild(renderer.domElement);

// --- LIGHTING ---
// A clinical blue ambient light
const ambientLight = new THREE.AmbientLight(0x00f0ff, 0.2);
scene.add(ambientLight);

// A spotlight that follows the "drone/camera"
const spotLight = new THREE.SpotLight(0xffffff, 1);
spotLight.position.set(0, 10, 0);
spotLight.angle = 0.5;
spotLight.penumbra = 0.5;
scene.add(spotLight);

// --- BUILD THE WAREHOUSE (Procedural Generation) ---
const shelfGeometry = new THREE.BoxGeometry(1, 10, 20);
// Using Wireframe for that "Schematic/Blueprint" look
const shelfMaterial = new THREE.MeshBasicMaterial({
  color: 0x00f0ff, // Lab54 Bio-Blue
  wireframe: true,
  transparent: true,
  opacity: 0.15,
});

const shelfGroup = new THREE.Group();

// Create 100 rows of shelves
for (let i = 0; i < 100; i++) {
  // Left Shelf
  const shelfL = new THREE.Mesh(shelfGeometry, shelfMaterial);
  shelfL.position.set(-8, 0, -i * 15); // x, y, z
  shelfGroup.add(shelfL);

  // Right Shelf
  const shelfR = new THREE.Mesh(shelfGeometry, shelfMaterial);
  shelfR.position.set(8, 0, -i * 15);
  shelfGroup.add(shelfR);

  // Floor Markers (The path)
  const lineGeo = new THREE.PlaneGeometry(2, 0.5);
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0x333333,
    side: THREE.DoubleSide,
  });
  const line = new THREE.Mesh(lineGeo, lineMat);
  line.rotation.x = Math.PI / 2;
  line.position.set(0, -4, -i * 15);
  shelfGroup.add(line);
}

scene.add(shelfGroup);

// --- ADD "FROST" PARTICLES (Floating data/cold air) ---
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
  // Random spread
  posArray[i] = (Math.random() - 0.5) * 100;
}

particlesGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(posArray, 3)
);
const particlesMaterial = new THREE.PointsMaterial({
  size: 0.05,
  color: 0x00f0ff,
  transparent: true,
  opacity: 0.8,
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// --- CAMERA SETUP ---
camera.position.z = 5;
camera.position.y = 0;

// --- SCROLL LOGIC (THE FLY THROUGH) ---
let scrollY = 0;

window.addEventListener("scroll", () => {
  scrollY = window.scrollY;

  // FADE IN TEXT SECTIONS BASED ON SCROLL
  const sections = document.querySelectorAll(".story-section");
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight / 1.5) {
      sec.classList.add("visible");
    } else {
      sec.classList.remove("visible");
    }
  });
});

// --- ANIMATION LOOP ---
const clock = new THREE.Clock();

function animate() {
  const elapsedTime = clock.getElapsedTime();

  // 1. Move Camera Forward based on Scroll
  // We divide by 5 to control the speed of the fly-through
  const targetZ = 5 - scrollY * 0.15;

  // Smooth camera movement (Linear Interpolation)
  camera.position.z += (targetZ - camera.position.z) * 0.1;

  // 2. Rotate Particles (Subtle atmospheric movement)
  particlesMesh.rotation.z = elapsedTime * 0.05;
  particlesMesh.position.z = camera.position.z; // Keep particles around the camera

  // 3. Move Light with Camera
  spotLight.position.z = camera.position.z + 5;
  spotLight.target.position.z = camera.position.z - 20;
  spotLight.target.updateMatrixWorld();

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

// --- RESIZE HANDLER ---
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// INSIDE infrastructure.html SCRIPT
renderer.setSize(window.innerWidth, window.innerHeight);

// Optimization: Limit pixel ratio on mobile to save battery/performance
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
