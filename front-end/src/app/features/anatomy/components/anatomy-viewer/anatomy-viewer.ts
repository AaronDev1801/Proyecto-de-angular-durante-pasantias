
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  signal
} from '@angular/core';

import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

@Component({
  selector: 'app-anatomy-viewer',
  standalone: true,
  templateUrl: './anatomy-viewer.html',
  styleUrl: './anatomy-viewer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnatomyViewer implements AfterViewInit, OnDestroy {

  @ViewChild('viewerContainer', { static: true })
  private viewerContainer!: ElementRef<HTMLDivElement>;

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private controls!: OrbitControls;

  private animationId: number | null = null;
  private resizeObserver?: ResizeObserver;

  constructor(private readonly ngZone: NgZone) { }

  ngAfterViewInit(): void {
    this.initializeViewer();
  }

  private initializeViewer(): void {
    const container = this.viewerContainer.nativeElement;

    try {
      // 1. Crear escena
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xf4f5f7);

      // 2. Crear cámara
      this.camera = new THREE.PerspectiveCamera(
        35,
        container.clientWidth / container.clientHeight,
        0.01,
        10000
      );

      // 3. Crear renderizador
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false
      });

      this.renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
      );

      this.renderer.setSize(
        container.clientWidth,
        container.clientHeight
      );

      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.0;

      container.appendChild(this.renderer.domElement);

      // 4. Configurar cámara y controles
      this.controls = new OrbitControls(
        this.camera,
        this.renderer.domElement
      );

      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;

      this.controls.minDistance = 0.1;
      this.controls.maxDistance = 10000;

      this.controls.enablePan = true;
      this.controls.target.set(0, 0, 0);

      // 5. Iluminación
      this.addLights();

      // 6. Cargar modelo
      this.loadModel();

      // 7. Adaptar visualizador al tamaño del contenedor
      this.observeResize();

      // 8. Iniciar renderizado
      this.startRendering();

    } catch (error) {
      console.error('Error initializing 3D viewer:', error);
      this.error.set('No se pudo inicializar el visualizador 3D.');
      this.loading.set(false);
    }
  }

  private addLights(): void {
    const ambientLight = new THREE.HemisphereLight(
      0xffffff,
      0x777777,
      2.0
    );

    this.scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(
      0xffffff,
      2.5
    );

    mainLight.position.set(5, 10, 7);
    this.scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(
      0xffffff,
      1.0
    );

    fillLight.position.set(-5, 3, -5);
    this.scene.add(fillLight);
  }

  private loadModel(): void {
    const loader = new GLTFLoader();

    loader.load(
      '/models/anatomy/male/skin.glb',

      (gltf) => {
        const model = gltf.scene;

        this.scene.add(model);

        // Calcular dimensiones y centro del modelo
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        const maxDimension = Math.max(
          size.x,
          size.y,
          size.z
        );

        if (maxDimension <= 0) {
          throw new Error('El modelo 3D no tiene dimensiones válidas.');
        }

        // Centrar el modelo respecto al origen
        model.position.sub(center);

        // Ajustar cámara automáticamente
        const fov = THREE.MathUtils.degToRad(
          this.camera.fov
        );

        const distance = (
          maxDimension / 2
        ) / Math.tan(fov / 2);

        const cameraDistance = distance * 1.5;

        this.camera.position.set(
          0,
          0,
          cameraDistance
        );

        this.camera.near = Math.max(
          maxDimension / 1000,
          0.001
        );

        this.camera.far = cameraDistance * 20;
        this.camera.updateProjectionMatrix();

        // Centrar controles
        this.controls.target.set(0, 0, 0);
        this.controls.update();

        console.log('Modelo cargado correctamente:', {
          center,
          size,
          maxDimension
        });

        this.loading.set(false);
      },

      undefined,

      (error) => {
        console.error('Error loading GLB:', error);

        this.error.set(
          'No se pudo cargar el modelo anatómico. Verifica la ubicación de skin.glb.'
        );

        this.loading.set(false);
      }
    );
  }

  private observeResize(): void {
    const container = this.viewerContainer.nativeElement;

    this.resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(width, height);
    });

    this.resizeObserver.observe(container);
  }

  private startRendering(): void {
    this.ngZone.runOutsideAngular(() => {

      const animate = () => {
        this.animationId = requestAnimationFrame(animate);

        this.controls.update();
        this.renderer.render(
          this.scene,
          this.camera
        );
      };

      animate();
    });
  }

  ngOnDestroy(): void {
    // Detener animación
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }

    // Desconectar observador
    this.resizeObserver?.disconnect();

    // Liberar controles
    this.controls?.dispose();

    // Liberar recursos de GPU
    if (this.scene) {
      this.scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            material.dispose();
          });
        }
      });
    }

    this.renderer?.dispose();
    this.renderer?.domElement.remove();
  }
}
