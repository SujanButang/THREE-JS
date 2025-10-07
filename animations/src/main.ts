import * as THREE from "three";
import "./style.css";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const sizes = {
  width: document.body.clientWidth,
  height: document.body.clientHeight,
};

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(2, 2, 2);
const meshMaterial = new THREE.MeshBasicMaterial({
  color: "cyan",
  wireframe: true,
});
const cube = new THREE.Mesh(geometry, meshMaterial);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height);
camera.position.z = 10;
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(sizes.width, sizes.height);

const clock = new THREE.Clock();

const animate = () => {
  const elapsedTime = clock.getElapsedTime();
  camera.position.y = Math.sin(elapsedTime) * 5;
  camera.position.x = Math.cos(elapsedTime) * 5;
  camera.lookAt(cube.position);
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();
