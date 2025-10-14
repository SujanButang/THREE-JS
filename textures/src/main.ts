import { OrbitControls } from "three/examples/jsm/Addons.js";
import "./style.css";
import * as THREE from "three";
import GUI from "lil-gui";

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const params = {
  color: "red",
};

const canvas = document.getElementById("canvas") as HTMLCanvasElement;

const scene = new THREE.Scene();
const texture = new THREE.TextureLoader().load("wood-texture.jpg");
texture.wrapS = THREE.RepeatWrapping;
texture.wrapT = THREE.RepeatWrapping;
texture.repeat.set(4, 4);
texture.minFilter = THREE.NearestFilter;
texture.magFilter = THREE.NearestFilter;

const geometry = new THREE.BoxGeometry(1, 1, 1);
const mesh = new THREE.MeshBasicMaterial({ map: texture });
const cube = new THREE.Mesh(geometry, mesh);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height);
camera.position.z = 10;
scene.add(camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
renderer.setSize(sizes.width, sizes.height);

const animate = () => {
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(animate);
};

animate();

window.addEventListener("resize", () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
});

const debug = new GUI();

debug.add(cube.position, "y").min(-2).max(2).step(0.1).name("elevation");
debug.add(cube.position, "x").min(-2).max(2).step(0.1).name("position");
debug.addColor(params, "color").onChange(() => {
  cube.material.color.set(params.color);
});
