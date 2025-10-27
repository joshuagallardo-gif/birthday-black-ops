import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/loaders/GLTFLoader.js';

const container = document.getElementById('skull-scene');
if (!container) {
  throw new Error('Skull container missing from DOM');
}

let offlineNotice;
if (window.location.protocol === 'file:') {
  offlineNotice = document.createElement('div');
  offlineNotice.className = 'skull-notice';
  offlineNotice.textContent =
    'Deploy a local http server to activate the code skull. File protocol blocks 3D asset retrieval.';
  container.appendChild(offlineNotice);
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
camera.position.set(0, 0.3, 4);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.autoClear = true;
if ('outputColorSpace' in renderer) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
} else {
  renderer.outputEncoding = THREE.sRGBEncoding;
}
container.appendChild(renderer.domElement);

const ambient = new THREE.AmbientLight(0x0c2210, 0.9);
scene.add(ambient);

const keyLight = new THREE.PointLight(0x2fff8f, 1.6, 20, 2);
keyLight.position.set(4, 5, 6);
scene.add(keyLight);

const rimLight = new THREE.PointLight(0x13ff70, 1.2, 18, 2);
rimLight.position.set(-6, 2, 2);
scene.add(rimLight);

const digitTexture = createDigitTexture();
digitTexture.wrapS = THREE.RepeatWrapping;
digitTexture.wrapT = THREE.RepeatWrapping;
digitTexture.repeat.set(3, 3);
digitTexture.offset.set(0, 0);

const loader = new GLTFLoader();
let skullGroup;
const baseYaw = 0;
const basePitch = -1.4;
const targetRotation = { x: basePitch, y: baseYaw };
const currentRotation = { x: basePitch, y: baseYaw };
const skullState = {
  colorOn: new THREE.Color(0x10ff7a),
  colorAlert: new THREE.Color(0xff4040),
  currentColor: new THREE.Color(0x10ff7a),
};
window.addEventListener('skull-alert', (event) => {
  if (!skullGroup) return;
  const active = event.detail?.active;
  skullState.currentColor.copy(active ? skullState.colorAlert : skullState.colorOn);
  skullGroup.traverse((child) => {
    if (child.isMesh && child.material && child.material.color) {
      child.material.color.copy(skullState.currentColor);
      child.material.emissive.copy(skullState.currentColor);
    }
  });
});
document.addEventListener('mousemove', (event) => {
  if (!skullGroup) return;
  const x = (event.clientX / window.innerWidth) * 2 - 1;
  const y = (event.clientY / window.innerHeight) * 2 - 1;
  targetRotation.y = baseYaw + x * 0.5;
  targetRotation.x = basePitch + y * 0.2;
});

console.info('[skull] initializing loader…');
loader.load(
  'assets/skull.glb',
  (gltf) => {
    console.info('[skull] glb loaded', gltf);
    skullGroup = gltf.scene || gltf.scenes[0];
    if (offlineNotice) {
      offlineNotice.remove();
      offlineNotice = undefined;
    }
    let meshCount = 0;
    skullGroup.traverse((child) => {
      if (child.isMesh) {
        meshCount += 1;
        child.material = new THREE.MeshStandardMaterial({
          map: digitTexture,
          emissiveMap: digitTexture,
          emissive: new THREE.Color(0x10ff7a),
          emissiveIntensity: 0.6,
          metalness: 0.15,
          roughness: 0.6,
          color: skullState.currentColor.clone(),
        });
        applyCavityShading(child.material);
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });
    console.info('[skull] mesh count', meshCount);

    const targetScale = 3.2;
    skullGroup.scale.setScalar(targetScale);
    skullGroup.rotation.order = 'YXZ';
    skullGroup.rotation.set(basePitch, baseYaw, 0, 'YXZ');
    const bounds = new THREE.Box3().setFromObject(skullGroup);
    console.info('[skull] bounds', bounds);
    const center = bounds.getCenter(new THREE.Vector3());
    skullGroup.position.sub(center);
    skullGroup.position.y += 12.5; // raise skull higher within frame
    console.info('[skull] recentered by', center);
    const size = bounds.getSize(new THREE.Vector3());
    fitCameraToBounds(size);
    scene.add(skullGroup);
  },
  (event) => {
    if (event && event.total) {
      const pct = ((event.loaded / event.total) * 100).toFixed(1);
      console.info(`[skull] loading ${pct}%`);
    }
  },
  (error) => {
    console.error('Failed to load skull.glb', error);
    fallbackToAscii(
      'Skull load aborted. Confirm local server is active and assets/skull.glb is reachable.',
    );
  },
);

const resizeObserver = new ResizeObserver(() => {
  fitToContainer();
});
resizeObserver.observe(container);
fitToContainer();

let isActive = true;
const clock = new THREE.Clock();
let lastTextureRefresh = 0;
animate();

function animate() {
  requestAnimationFrame(animate);
  if (!isActive) {
    return;
  }
  const elapsed = clock.getElapsedTime();
  digitTexture.offset.y = (digitTexture.offset.y - 0.0005) % 1;
  if (elapsed - lastTextureRefresh > 5) {
    refreshDigitTexture();
    lastTextureRefresh = elapsed;
  }

  if (skullGroup) {
    currentRotation.x = THREE.MathUtils.lerp(currentRotation.x, targetRotation.x, 0.08);
    currentRotation.y = THREE.MathUtils.lerp(currentRotation.y, targetRotation.y, 0.08);
    skullGroup.rotation.set(currentRotation.x, currentRotation.y, 0, 'YXZ');
  }

  renderer.render(scene, camera);
}

function fitToContainer() {
  const width = container.clientWidth;
  const height = container.clientHeight;
  if (!width || !height) {
    console.warn('[skull] container has zero size', { width, height });
    return;
  }
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

function fitCameraToBounds(sizeVec) {
  const maxDim = Math.max(sizeVec.x, sizeVec.y, sizeVec.z);
  if (!isFinite(maxDim) || maxDim === 0) {
    console.warn('[skull] invalid bounds size', sizeVec);
    return;
  }
  const fitDistance = maxDim / (2 * Math.tan((Math.PI * camera.fov) / 360));
  const distance = fitDistance * 1.2;
  camera.position.set(0, sizeVec.y * 0.08, distance);
  camera.near = Math.max(0.01, distance / 100);
  camera.far = distance * 100;
  camera.updateProjectionMatrix();
  camera.lookAt(0, sizeVec.y * 0.05, 0);
  console.info('[skull] camera positioned at', camera.position);
}

function createDigitTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(0, 0, 0, 0.92)';
  ctx.fillRect(0, 0, size, size);
  ctx.font = '700 28px "Share Tech Mono", "Courier New", monospace';
  ctx.textBaseline = 'top';

  for (let y = 0; y < size; y += 30) {
    for (let x = 0; x < size; x += 26) {
      const digit = Math.floor(Math.random() * 10).toString();
      const jitterX = Math.random() * 6 - 3;
      const jitterY = Math.random() * 6 - 3;

      const gradient = ctx.createLinearGradient(0, y, 0, y + 30);
      gradient.addColorStop(0, 'rgba(50, 255, 160, 0.4)');
      gradient.addColorStop(0.5, 'rgba(24, 255, 110, 1)');
      gradient.addColorStop(1, 'rgba(20, 140, 80, 0.6)');

      ctx.fillStyle = gradient;
      ctx.fillText(digit, x + jitterX, y + jitterY);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function refreshDigitTexture() {
  const canvas = digitTexture.image;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(0, 0, 0, 0.96)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = '700 28px "Share Tech Mono", "Courier New", monospace';
  ctx.textBaseline = 'top';

  for (let y = 0; y < canvas.height; y += 30) {
    for (let x = 0; x < canvas.width; x += 26) {
      const digit = Math.floor(Math.random() * 10).toString();
      const jitterX = Math.random() * 6 - 3;
      const jitterY = Math.random() * 6 - 3;
      const gradient = ctx.createLinearGradient(0, y, 0, y + 30);
      gradient.addColorStop(0, 'rgba(40, 255, 150, 0.3)');
      gradient.addColorStop(0.5, 'rgba(20, 255, 110, 1)');
      gradient.addColorStop(1, 'rgba(10, 140, 80, 0.7)');
      ctx.fillStyle = gradient;
      ctx.fillText(digit, x + jitterX, y + jitterY);
    }
  }
  digitTexture.needsUpdate = true;
}

function fallbackToAscii(message) {
  isActive = false;
  resizeObserver.disconnect();
  renderer.dispose();
  container.innerHTML = `
    <div class="skull-notice">${message || 'Skull deployment failed.'}</div>
    <pre class="skull-ascii">
0000000000000000000000000000000000000000000000000000000000000000
0000000000000000000011111111111111111100000000000000000000000000
0000000000000000111111111111111111111111100000000000000000000000
0000000000000011111111111111111111111111111000000000000000000000
0000000000001111111111111111111111111111111110000000000000000000
0000000000011111111111111111111111111111111111000000000000000000
0000000000111111111111110000000000011111111111100000000000000000
0000000001111111111111000000000000001111111111110000000000000000
0000000011111111111100000111111110000011111111111000000000000000
0000000011111111111000111111111111100011111111111000000000000000
0000000111111111110001111111111111110001111111111100000000000000
0000001111111111100011111100000011111000111111111110000000000000
0000001111111111000111111000000001111100011111111110000000000000
0000011111111110000111110000000000111110001111111111000000000000
0000011111111100001111110000000000111111000111111111000000000000
0000111111111000001111110000000000111111000011111111100000000000
0000111111110000001111110000000000111111000001111111100000000000
0000111111110000001111110000000000111111000001111111100000000000
0001111111100000001111111000000001111111100000111111110000000000
0001111111000000000111111110000111111111000000011111110000000000
0001111111000000000011111111111111111110000000011111110000000000
0001111111000000000001111111111111111100000000011111110000000000
0001111111000000000000111111111111111000000000011111110000000000
0001111111100000000000011111111111110000000000111111110000000000
0000111111110000000000001111111111100000000001111111100000000000
0000111111111000000000000111111111000000000011111111100000000000
0000011111111100000000000011111110000000000111111111000000000000
0000011111111110000000000001111100000000001111111111000000000000
0000001111111111000000000000111000000000011111111110000000000000
0000001111111111100000000000010000000000111111111110000000000000
0000000111111111110000000000000000000001111111111100000000000000
0000000011111111111000000000000000000011111111111000000000000000
0000000001111111111100000000000000000111111111110000000000000000
0000000000111111111110000000000000001111111111100000000000000000
0000000000011111111111000000000000011111111111000000000000000000
0000000000001111111111100000000000111111111110000000000000000000
0000000000000111111111110000000001111111111100000000000000000000
0000000000000011111111111000000011111111111000000000000000000000
0000000000000001111111111100000111111111110000000000000000000000
0000000000000000111111111110001111111111100000000000000000000000
0000000000000000011111111111011111111111000000000000000000000000
0000000000000000001111111111111111111110000000000000000000000000
0000000000000000000111111111111111111100000000000000000000000000
0000000000000000000011111111111111111000000000000000000000000000
0000000000000000000001111111111111110000000000000000000000000000
0000000000000000000000111111111111100000000000000000000000000000
0000000000000000000000011111111111000000000000000000000000000000
0000000000000000000000001111111110000000000000000000000000000000
0000000000000000000000000111111100000000000000000000000000000000
0000000000000000000000000011111000000000000000000000000000000000
0000000000000000000000000001110000000000000000000000000000000000
0000000000000000000000000000100000000000000000000000000000000000
0000000000000000000000000000000000000000000000000000000000000000
    </pre>
  `;
}

function applyCavityShading(material) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `
        float viewFacing = dot(normalize(vNormal), normalize(vViewPosition));
        float cavity = smoothstep(-0.35, 0.35, -viewFacing);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.05, cavity * 1.2);
        #include <dithering_fragment>
      `,
    );
  };
  material.needsUpdate = true;
}
