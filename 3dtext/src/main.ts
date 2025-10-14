import { FontLoader, OrbitControls } from "three/examples/jsm/Addons.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import "./style.css";
import * as THREE from "three";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("white");

const fontLoader = new FontLoader();
fontLoader.load("/Roboto_Regular.json", (font) => {
  const geometry = new TextGeometry("ONEACCORD", {
    font: font,
    size: 1,
    depth: 0.2,
    curveSegments: 5,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelOffset: 0,
    bevelSegments: 2,
  });

  geometry.center();

  const material = new THREE.MeshBasicMaterial({ color: "black" });
  const text = new THREE.Mesh(geometry, material);
  scene.add(text);
});

const doughnutGeometry = new THREE.TorusGeometry(0.3, 0.2, 20, 45);
const material = new THREE.MeshBasicMaterial({ color: "black" });

const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height);
camera.position.z = 20;
scene.add(camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

// Load font
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(window.devicePixelRatio);

for (let i = 0; i <= 500; i++) {
  const torus = new THREE.Mesh(doughnutGeometry, material);
  torus.position.x = (Math.random() - 0.5) * 40;
  torus.position.y = (Math.random() - 0.5) * 40;
  torus.position.z = (Math.random() - 0.5) * 40;

  torus.rotation.x = Math.random() * Math.PI;
  torus.rotation.z = Math.random() * Math.PI;

  const scale = Math.random();
  torus.scale.set(scale, scale, scale);
  scene.add(torus);
}

function animate() {
  renderer.render(scene, camera);
  controls.update();
  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
  ((sizes.width = window.innerWidth), (sizes.height = window.innerHeight));

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  renderer.setSize(sizes.width, sizes.height);
});
