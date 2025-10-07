import { OrbitControls } from "three/examples/jsm/Addons.js";
import GUI from "lil-gui";
import gsap from "gsap";
import "./style.css";

import * as THREE from "three";

const sizes = {
  width: window.innerWidth,
  height: window.innerWidth,
};

const parameters = {
  color: "red",
  spinY: () => {
    gsap.to(cube.rotation, { duration: 2, y: cube.rotation.y + 5 });
  },
  spinX: () => {
    gsap.to(cube.rotation, { duration: 2, x: cube.rotation.x + 5 });
  },
};

const canvas = document.getElementById("canvas") as HTMLCanvasElement;

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: parameters.color });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height);
camera.position.z = 5;

scene.add(camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const animate = () => {
  renderer.render(scene, camera);
  controls.update();
  window.requestAnimationFrame(animate);
};

window.addEventListener("resize", () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
});

animate();

const debug = new GUI();

debug.add(cube.position, "y").min(-1).max(1).step(0.1).name("elevation");
debug.add(cube.position, "x").min(-1).max(1).step(0.1).name("position");
debug.add(cube.material, "wireframe");
debug.addColor(parameters, "color").onChange(() => {
  cube.material.color.set(parameters.color);
});
debug.add(parameters, "spinY");
debug.add(parameters, "spinX");
