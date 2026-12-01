import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { CameraType } from '../data/cameras';

export interface LoadedCameraModel {
  group: THREE.Group;
  source: 'glb' | 'procedural';
}

const loader = new GLTFLoader();

function makeMaterials() {
  const body = new THREE.MeshStandardMaterial({
    color: 0x1e2024,
    roughness: 0.62,
    metalness: 0.25
  });
  const grip = new THREE.MeshStandardMaterial({
    color: 0x151619,
    roughness: 0.9,
    metalness: 0.05
  });
  const metal = new THREE.MeshStandardMaterial({
    color: 0x7c828d,
    roughness: 0.28,
    metalness: 0.85
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x2a2d33,
    roughness: 0.42,
    metalness: 0.72
  });
  const redRing = new THREE.MeshStandardMaterial({
    color: 0xd93829,
    roughness: 0.35,
    metalness: 0.3
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x112233,
    roughness: 0.08,
    metalness: 0.1,
    transmission: 0.45,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const screen = new THREE.MeshStandardMaterial({
    color: 0x121820,
    roughness: 0.2,
    metalness: 0.1,
    emissive: 0x0b1520,
    emissiveIntensity: 0.5
  });
  return { body, grip, metal, darkMetal, redRing, glass, screen };
}

function buildDslrModel(): THREE.Group {
  const m = makeMaterials();
  const root = new THREE.Group();

  // Main body
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.32, 0.92), m.body);
  root.add(bodyMesh);

  // Right-hand grip
  const gripMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 1.26, 20), m.grip);
  gripMesh.position.set(0.92, -0.02, 0.22);
  root.add(gripMesh);

  // Pentaprism hump
  const hump = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.44, 0.86), m.body);
  hump.position.set(0, 0.84, -0.02);
  root.add(hump);

  // Hot shoe
  const hotShoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.34), m.metal);
  hotShoe.position.set(0, 1.08, 0.02);
  root.add(hotShoe);

  // Optical viewfinder eyepiece
  const ovf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.18), m.grip);
  ovf.position.set(0, 0.78, -0.52);
  root.add(ovf);

  // Mode dial (left top)
  const modeDial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24), m.darkMetal);
  modeDial.position.set(-0.82, 0.73, 0.05);
  root.add(modeDial);

  // Shutter button (right grip top)
  const shutter = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), m.darkMetal);
  shutter.position.set(0.94, 0.67, 0.38);
  shutter.rotation.x = 0.25;
  root.add(shutter);

  // Lens mount ring
  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.08, 32), m.metal);
  mount.rotation.x = Math.PI / 2;
  mount.position.set(0, -0.04, 0.49);
  root.add(mount);

  // Lens barrel
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 1.08, 32), m.darkMetal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, -0.04, 1.02);
  root.add(barrel);

  // Zoom rubber ring
  const zoomRing = new THREE.Mesh(new THREE.CylinderGeometry(0.515, 0.515, 0.36, 32), m.grip);
  zoomRing.rotation.x = Math.PI / 2;
  zoomRing.position.set(0, -0.04, 0.94);
  root.add(zoomRing);

  // Red L-series ring
  const redRingMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.04, 32), m.redRing);
  redRingMesh.rotation.x = Math.PI / 2;
  redRingMesh.position.set(0, -0.04, 1.44);
  root.add(redRingMesh);

  // Front glass element
  const frontGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 32), m.glass);
  frontGlass.rotation.x = Math.PI / 2;
  frontGlass.position.set(0, -0.04, 1.55);
  root.add(frontGlass);

  // AF/MF & Stabilizer switch block
  const switchBlock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.32), m.grip);
  switchBlock.position.set(-0.5, 0.06, 0.92);
  root.add(switchBlock);

  // Lens release button
  const releaseBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16), m.metal);
  releaseBtn.rotation.x = Math.PI / 2;
  releaseBtn.position.set(-0.56, -0.1, 0.48);
  root.add(releaseBtn);

  // Rear LCD screen
  const lcd = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.72, 0.04), m.screen);
  lcd.position.set(-0.12, -0.12, -0.47);
  root.add(lcd);

  // Rear Quick Control Dial
  const rearDial = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 24), m.darkMetal);
  rearDial.rotation.x = Math.PI / 2;
  rearDial.position.set(0.68, -0.16, -0.47);
  root.add(rearDial);

  return root;
}

function buildMirrorlessModel(): THREE.Group {
  const m = makeMaterials();
  const root = new THREE.Group();

  // Slimmer rectangular body
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.12, 0.64), m.body);
  root.add(bodyMesh);

  // Compact grip
  const gripMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 1.08, 20), m.grip);
  gripMesh.position.set(0.84, -0.02, 0.16);
  root.add(gripMesh);

  // Lower EVF housing
  const evf = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 0.68), m.body);
  evf.position.set(-0.08, 0.68, -0.04);
  root.add(evf);

  // Hot shoe
  const hotShoe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.3), m.metal);
  hotShoe.position.set(-0.08, 0.84, 0.02);
  root.add(hotShoe);

  // Mode dial (right top)
  const modeDial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 24), m.metal);
  modeDial.position.set(0.46, 0.62, -0.04);
  root.add(modeDial);

  // Shutter button
  const shutter = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 20), m.darkMetal);
  shutter.position.set(0.85, 0.59, 0.28);
  root.add(shutter);

  // Lens mount
  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.07, 32), m.metal);
  mount.rotation.x = Math.PI / 2;
  mount.position.set(0, -0.04, 0.35);
  root.add(mount);

  // Shorter prime lens barrel
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.68, 32), m.darkMetal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, -0.04, 0.72);
  root.add(barrel);

  // Focus ring
  const focusRing = new THREE.Mesh(new THREE.CylinderGeometry(0.435, 0.435, 0.24, 32), m.grip);
  focusRing.rotation.x = Math.PI / 2;
  focusRing.position.set(0, -0.04, 0.76);
  root.add(focusRing);

  // Front glass
  const frontGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.04, 32), m.glass);
  frontGlass.rotation.x = Math.PI / 2;
  frontGlass.position.set(0, -0.04, 1.06);
  root.add(frontGlass);

  // Lens release
  const releaseBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), m.metal);
  releaseBtn.rotation.x = Math.PI / 2;
  releaseBtn.position.set(-0.48, -0.08, 0.34);
  root.add(releaseBtn);

  // Rear LCD
  const lcd = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.72, 0.04), m.screen);
  lcd.position.set(-0.08, -0.08, -0.34);
  root.add(lcd);

  return root;
}

function buildCompactModel(): THREE.Group {
  const m = makeMaterials();
  const root = new THREE.Group();

  // Pocket body
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.94, 0.44), m.body);
  root.add(bodyMesh);

  // Subtle front grip strip
  const gripStrip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.86, 0.06), m.grip);
  gripStrip.position.set(0.6, -0.02, 0.24);
  root.add(gripStrip);

  // Built-in flash window
  const flash = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.04), m.metal);
  flash.position.set(-0.58, 0.32, 0.23);
  root.add(flash);

  // Mode dial
  const modeDial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 20), m.darkMetal);
  modeDial.position.set(0.34, 0.5, -0.04);
  root.add(modeDial);

  // Shutter + zoom lever
  const shutter = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 20), m.metal);
  shutter.position.set(0.66, 0.5, 0.08);
  root.add(shutter);

  // Retractable lens
  const outerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.28, 32), m.darkMetal);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(-0.04, -0.02, 0.34);
  root.add(outerRing);

  const innerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.22, 32), m.metal);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.set(-0.04, -0.02, 0.48);
  root.add(innerRing);

  const frontGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 28), m.glass);
  frontGlass.rotation.x = Math.PI / 2;
  frontGlass.position.set(-0.04, -0.02, 0.59);
  root.add(frontGlass);

  // Rear LCD
  const lcd = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.66, 0.03), m.screen);
  lcd.position.set(-0.18, -0.04, -0.23);
  root.add(lcd);

  // Rear navigation cluster
  const navPad = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 20), m.darkMetal);
  navPad.rotation.x = Math.PI / 2;
  navPad.position.set(0.56, -0.08, -0.23);
  root.add(navPad);

  return root;
}

export function buildProceduralCamera(type: CameraType): THREE.Group {
  if (type === 'dslr') return buildDslrModel();
  if (type === 'mirrorless') return buildMirrorlessModel();
  return buildCompactModel();
}

export async function loadCameraModel(type: CameraType): Promise<LoadedCameraModel> {
  try {
    const gltf = await loader.loadAsync(`/models/${type}.glb`);
    const group = gltf.scene;
    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.2 / maxDim;
    group.scale.setScalar(scale);
    const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
    group.position.sub(center);
    return { group, source: 'glb' };
  } catch {
    return { group: buildProceduralCamera(type), source: 'procedural' };
  }
}
