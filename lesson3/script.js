const sizes = {
  width: document.body.clientWidth,
  height: document.body.clientHeight,
};

const canvas = document.getElementById("canvas");

const scene = new THREE.Scene();

const geometry = new THREE.CylinderGeometry(5, 5, 20, 32);
const material = new THREE.MeshBasicMaterial({ color: "red" });

const cylinder = new THREE.Mesh(geometry, material);

scene.add(cylinder);

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 30;
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(sizes.width, sizes.height);
renderer.render(scene, camera);
