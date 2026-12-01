import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { CameraComponent, CameraSpec } from '../data/cameras';
import { loadCameraModel } from './cameraModels';

export interface ViewerCallbacks {
  onSelectComponent: (componentId: string) => void;
  onModelLoaded: (source: 'glb' | 'procedural') => void;
  onError: (message: string) => void;
}

export class CameraViewer {
  private container: HTMLElement;
  private hotspotLayer: HTMLElement;
  private callbacks: ViewerCallbacks;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private controls: OrbitControls | null = null;
  private currentModel: THREE.Group | null = null;
  private currentSpec: CameraSpec | null = null;
  private hotspotButtons = new Map<string, HTMLButtonElement>();
  private activeComponentId: string | null = null;
  private showHotspots = true;
  private animFrameId = 0;
  private resizeObserver: ResizeObserver | null = null;
  private disposed = false;
  private loadToken = 0;

  // Smooth camera focus transition
  private desiredCamPos: THREE.Vector3 | null = null;
  private desiredTarget: THREE.Vector3 | null = null;
  private reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(container: HTMLElement, hotspotLayer: HTMLElement, callbacks: ViewerCallbacks) {
    this.container = container;
    this.hotspotLayer = hotspotLayer;
    this.callbacks = callbacks;
    this.init();
  }

  private init() {
    try {
      const canvasTest = document.createElement('canvas');
      const gl = canvasTest.getContext('webgl2') || canvasTest.getContext('webgl');
      if (!gl) {
        this.callbacks.onError('Browser atau perangkat Anda tidak mendukung WebGL untuk menampilkan model 3D.');
        return;
      }

      const width = this.container.clientWidth || 640;
      const height = this.container.clientHeight || 420;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      this.container.prepend(renderer.domElement);
      this.renderer = renderer;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pmrem.dispose();

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xdbe4ff, 0.7);
      rimLight.position.set(-4, 3, -5);
      scene.add(rimLight);

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
      camera.position.set(2.7, 1.5, 3.1);
      this.camera = camera;
      this.scene = scene;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 1.3;
      controls.maxDistance = 6.5;
      controls.maxPolarAngle = Math.PI * 0.85;
      controls.addEventListener('start', () => {
        // Cancel programmatic transition when user grabs the camera
        this.desiredCamPos = null;
        this.desiredTarget = null;
      });
      this.controls = controls;

      this.resizeObserver = new ResizeObserver(() => this.handleResize());
      this.resizeObserver.observe(this.container);

      this.animate();
    } catch {
      this.callbacks.onError('Gagal menginisialisasi kanvas 3D Three.js.');
    }
  }

  private handleResize() {
    if (!this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width === 0 || height === 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  async setCameraSpec(spec: CameraSpec) {
    if (!this.scene || !this.camera || !this.controls || this.disposed) return;
    const token = ++this.loadToken;
    this.currentSpec = spec;
    this.activeComponentId = null;
    this.clearHotspots();

    if (this.currentModel) {
      this.scene.remove(this.currentModel);
      this.disposeGroup(this.currentModel);
      this.currentModel = null;
    }

    const loaded = await loadCameraModel(spec.id);
    if (this.disposed || token !== this.loadToken || !this.scene) {
      this.disposeGroup(loaded.group);
      return;
    }
    this.currentModel = loaded.group;
    this.scene.add(loaded.group);

    this.buildHotspots(spec.components);
    this.resetView(true);
    this.controls.update();
    this.camera.updateMatrixWorld();
    this.projectHotspots();
    this.callbacks.onModelLoaded(loaded.source);
  }

  private disposeGroup(group: THREE.Group) {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((mat) => mat.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }

  private clearHotspots() {
    this.hotspotButtons.forEach((btn) => btn.remove());
    this.hotspotButtons.clear();
  }

  private buildHotspots(components: CameraComponent[]) {
    components.forEach((comp, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-pin';
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
      btn.textContent = String(idx + 1);
      btn.setAttribute('aria-label', `${idx + 1}. ${comp.label}`);
      btn.title = comp.label;
      btn.addEventListener('click', () => {
        this.focusComponent(comp.id);
        this.callbacks.onSelectComponent(comp.id);
      });
      this.hotspotLayer.appendChild(btn);
      this.hotspotButtons.set(comp.id, btn);
    });
    this.updateHotspotVisibility();
  }

  focusComponent(componentId: string) {
    if (!this.currentSpec || !this.camera || !this.controls) return;
    const comp = this.currentSpec.components.find((c) => c.id === componentId);
    if (!comp) return;

    this.activeComponentId = componentId;
    this.hotspotButtons.forEach((btn, id) => {
      btn.classList.toggle('is-active', id === componentId);
    });

    const nextCam = new THREE.Vector3(...comp.cameraPos);
    const nextTarget = new THREE.Vector3(...comp.targetPos);
    if (this.reducedMotion) {
      this.camera.position.copy(nextCam);
      this.controls.target.copy(nextTarget);
      this.desiredCamPos = null;
      this.desiredTarget = null;
    } else {
      this.desiredCamPos = nextCam;
      this.desiredTarget = nextTarget;
    }
  }

  resetView(immediate = false) {
    if (!this.currentSpec || !this.camera || !this.controls) return;
    const nextCam = new THREE.Vector3(...this.currentSpec.defaultCameraPos);
    const nextTarget = new THREE.Vector3(...this.currentSpec.defaultTarget);
    if (immediate || this.reducedMotion) {
      this.camera.position.copy(nextCam);
      this.controls.target.copy(nextTarget);
      this.desiredCamPos = null;
      this.desiredTarget = null;
    } else {
      this.desiredCamPos = nextCam;
      this.desiredTarget = nextTarget;
    }
  }

  setHotspotsVisible(visible: boolean) {
    this.showHotspots = visible;
    this.updateHotspotVisibility();
  }

  private updateHotspotVisibility() {
    this.hotspotLayer.classList.toggle('is-hidden', !this.showHotspots);
  }

  private projectHotspots() {
    if (!this.currentSpec || !this.camera || !this.renderer || !this.showHotspots) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width === 0 || height === 0) return;

    const proj = new THREE.Vector3();
    for (const comp of this.currentSpec.components) {
      const btn = this.hotspotButtons.get(comp.id);
      if (!btn) continue;

      proj.set(...comp.position).project(this.camera);
      const isBehind = proj.z > 1;
      const x = (proj.x * 0.5 + 0.5) * width;
      const y = (-proj.y * 0.5 + 0.5) * height;

      btn.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      btn.style.opacity = isBehind ? '0' : '1';
      btn.style.pointerEvents = isBehind ? 'none' : 'auto';
      btn.classList.toggle('is-active', comp.id === this.activeComponentId);
    }
  }

  private animate = () => {
    this.animFrameId = requestAnimationFrame(this.animate);
    if (!this.renderer || !this.scene || !this.camera || !this.controls) return;

    if (this.desiredCamPos && this.desiredTarget) {
      this.camera.position.lerp(this.desiredCamPos, 0.1);
      this.controls.target.lerp(this.desiredTarget, 0.1);
      if (
        this.camera.position.distanceTo(this.desiredCamPos) < 0.02 &&
        this.controls.target.distanceTo(this.desiredTarget) < 0.02
      ) {
        this.desiredCamPos = null;
        this.desiredTarget = null;
      }
    }

    this.controls.update();
    this.projectHotspots();
    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    this.disposed = true;
    this.loadToken++;
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver?.disconnect();
    this.clearHotspots();
    if (this.currentModel && this.scene) {
      this.scene.remove(this.currentModel);
      this.disposeGroup(this.currentModel);
      this.currentModel = null;
    }
    this.controls?.dispose();
    this.renderer?.domElement.remove();
    this.renderer?.dispose();
  }
}
