import * as THREE from "three";
import "./style.css";

const sizes = {
  width: document.body.clientWidth,
  height: document.body.clientHeight,
};

const canvas = document.getElementById("canvas") as HTMLCanvasElement;

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(3, 3, 3);
const mesh = new THREE.MeshBasicMaterial({ color: "cyan", wireframe: true });
const cube = new THREE.Mesh(geometry, mesh);

cube.rotateX(20);
cube.rotateY(20);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 30;

scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(sizes.width, sizes.height);

renderer.render(scene, camera);
