import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// 1. Scene Setup
const scene = new THREE.Scene();

// 2. Camera Setup
const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth / window.innerHeight, 
  0.1, 
  1000
);
camera.position.z = 5;

// 3. Renderer Setup (CRITICAL FOR HDRI)
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

//orbital controls 
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // Adds a smooth weight to the movement
controls.dampingFactor = 0.1;
controls.autoRotate=true;
controls.autoRotateSpeed=25; 
// Enable Tone Mapping so the HDRI doesn't look bad
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0; 
document.body.appendChild(renderer.domElement);





// 4. Load HDRI Environment
const hdrLoader = new HDRLoader();
hdrLoader.load('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/german_town_street_1k.hdr', (texture) => {
  
  texture.mapping = THREE.EquirectangularReflectionMapping;

  // Apply to scene background 
  //scene.background = texture;
  
  // Apply to scene environment (provides the lighting/reflections)
  scene.environment = texture;
});

// 5. Add an Object 
const loader = new GLTFLoader();
loader.load( './src/violin.glb', function ( gltf ) {
  const model = gltf.scene;

  
  // 1. Compute the bounding box of the model
  const box = new THREE.Box3().setFromObject(model);
  
  // 2. Calculate the center of that box
  const center = box.getCenter(new THREE.Vector3());
  
  // 3. Move the model so its center aligns with (0,0,0)
  // We subtract the center coordinates from the model's position
  model.position.x += (model.position.x - center.x);
  model.position.y += (model.position.y - center.y);
  model.position.z += (model.position.z - center.z);
  
  

  scene.add(model);

}, undefined, (error) => {
  console.error('An error happened loading the model:', error);
});






// 6. Handle Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 7. Animation Loop
function animate() {
  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
}

animate();