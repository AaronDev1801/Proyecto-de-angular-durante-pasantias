import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  input,
  output,
  signal
} from '@angular/core';

import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { AcupunctureDataset } from '../../models/acupuncture-data.model';
import { AcupuncturePointInfo } from '../../models/anatomy-point.model';
import { AnatomySelectionHit, Vector3Coordinates } from '../../models/anatomy-selection.model';
import { AcupunctureDataService } from '../../services/acupuncture-data.service';
import { createAcupointsLayer, createMeridiansLayer } from '../../three/acupuncture-layers';
import { removeSkinTrianglesUnderGarment } from '../../three/skin-garment-mask';
import { AnatomyInfoPanel } from '../anatomy-info-panel/anatomy-info-panel';

export type AnatomicalView = 'front' | 'back' | 'left' | 'right';

const CLICK_DRAG_THRESHOLD_PX = 5;

const VIEW_DIRECTIONS: Record<AnatomicalView, THREE.Vector3> = {
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
  left: new THREE.Vector3(1, 0, 0),
  right: new THREE.Vector3(-1, 0, 0)
};

@Component({
  selector: 'app-anatomy-viewer',
  standalone: true,
  imports: [AnatomyInfoPanel],
  templateUrl: './anatomy-viewer.html',
  styleUrl: './anatomy-viewer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnatomyViewer implements AfterViewInit, OnDestroy {

  @ViewChild('viewerContainer', { static: true })
  private viewerContainer!: ElementRef<HTMLDivElement>;

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly acupunctureError = signal<string | null>(null);
  readonly garmentError = signal<string | null>(null);
  readonly skinMaskError = signal<string | null>(null);
  readonly activeView = signal<AnatomicalView | null>('front');
  readonly selectedHit = signal<AnatomySelectionHit | null>(null);
  readonly selectedPoint = signal<AcupuncturePointInfo | null>(null);
  readonly isPanelOpen = signal(true);
  readonly showAcupoints = signal(true);
  readonly showMeridians = signal(true);

  readonly chrome = input(true);

  readonly selectionChange = output<AnatomySelectionHit | null>();
  readonly pointPicked = output<string>();

  readonly viewOptions: readonly { id: AnatomicalView; label: string; ariaLabel: string }[] = [
    { id: 'front', label: 'Frontal', ariaLabel: 'Vista anatómica frontal' },
    { id: 'back', label: 'Posterior', ariaLabel: 'Vista anatómica posterior' },
    { id: 'left', label: 'Lateral izq.', ariaLabel: 'Vista anatómica lateral izquierda' },
    { id: 'right', label: 'Lateral der.', ariaLabel: 'Vista anatómica lateral derecha' }
  ];

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private controls!: OrbitControls;

  private animationId: number | null = null;
  private resizeObserver?: ResizeObserver;
  private isDestroyed = false;

  private readonly modelCenter = new THREE.Vector3(0, 0, 0);
  private defaultCameraDistance = 0;
  private targetCameraPosition: THREE.Vector3 | null = null;
  private targetControlsCenter: THREE.Vector3 | null = null;

  private loadedModel: THREE.Object3D | null = null;
  private garmentModel: THREE.Object3D | null = null;
  private selectionMarker: THREE.Mesh | null = null;
  private readonly modelOffset = new THREE.Vector3();
  private acupunctureDataset: AcupunctureDataset | null = null;
  private acupointsGroup: THREE.Group | null = null;
  private acupointsMesh: THREE.InstancedMesh | null = null;
  private meridiansGroup: THREE.Group | null = null;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private pointerDownPos: { x: number; y: number } | null = null;

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0) {
      this.pointerDownPos = null;
      return;
    }

    this.pointerDownPos = { x: event.clientX, y: event.clientY };
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (event.button !== 0 || !this.pointerDownPos) {
      return;
    }

    const dragDistance = Math.hypot(
      event.clientX - this.pointerDownPos.x,
      event.clientY - this.pointerDownPos.y
    );
    this.pointerDownPos = null;

    if (dragDistance <= CLICK_DRAG_THRESHOLD_PX) {
      this.pickModelAtPointer(event.clientX, event.clientY);
    }
  };

  private readonly onPointerCancel = (): void => {
    this.pointerDownPos = null;
  };

  private readonly onControlsStart = (): void => {
    this.targetCameraPosition = null;
    this.targetControlsCenter = null;

    if (this.activeView() !== null) {
      this.ngZone.run(() => {
        this.activeView.set(null);
      });
    }
  };

  constructor(
    private readonly ngZone: NgZone,
    private readonly acupunctureData: AcupunctureDataService
  ) { }

  ngAfterViewInit(): void {
    this.initializeViewer();
  }

  private initializeViewer(): void {
    const container = this.viewerContainer.nativeElement;
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;

    try {
      // 1. Crear escena
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xf4f5f7);

      // 2. Crear cámara
      this.camera = new THREE.PerspectiveCamera(
        35,
        width / height,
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

      this.renderer.setSize(width, height);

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
      this.controls.addEventListener('start', this.onControlsStart);

      this.registerPointerListeners();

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
        if (this.isDestroyed) return;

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
          this.error.set('El modelo 3D no tiene dimensiones válidas.');
          this.loading.set(false);
          return;
        }

        // Centrar el modelo respecto al origen
        model.position.sub(center);
        model.updateMatrixWorld(true);
        this.modelOffset.copy(model.position);
        try {
          const removedTriangles = removeSkinTrianglesUnderGarment(
            model,
            this.modelOffset
          );
          this.skinMaskError.set(
            removedTriangles > 0
              ? null
              : 'No se encontró piel en la zona cubierta esperada; el recorte no se aplicó.'
          );
        } catch (error) {
          console.error('Error trimming skin under garment:', error);
          this.skinMaskError.set(
            'No se pudo recortar la piel bajo la prenda. El modelo original se mantiene visible.'
          );
        }
        this.loadedModel = model;
        this.createSelectionMarker(maxDimension);
        void this.loadAcupunctureLayers();
        void this.loadGarment();

        // Ajustar cámara automáticamente
        const fov = THREE.MathUtils.degToRad(
          this.camera.fov
        );

        const distance = (
          maxDimension / 2
        ) / Math.tan(fov / 2);

        const cameraDistance = distance * 1.5;
        this.defaultCameraDistance = cameraDistance;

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

        this.controls.minDistance = Math.max(maxDimension * 0.25, 0.05);
        this.controls.maxDistance = cameraDistance * 6;

        // Centrar controles
        this.controls.target.copy(this.modelCenter);
        this.controls.update();

        this.activeView.set('front');
      },

      undefined,

      (error) => {
        if (this.isDestroyed) return;

        console.error('Error loading GLB:', error);

        this.error.set(
          'No se pudo cargar el modelo anatómico. Verifica la ubicación de skin.glb.'
        );

        this.loading.set(false);
      }
    );
  }

  private loadGarment(): void {
    const loader = new GLTFLoader();

    loader.load(
      '/models/anatomy/male/garment.glb',
      (gltf) => {
        if (this.isDestroyed) return;

        const garment = gltf.scene;
        const box = new THREE.Box3().setFromObject(garment);
        const size = box.getSize(new THREE.Vector3());
        const maxDimension = Math.max(size.x, size.y, size.z);

        if (maxDimension <= 0) {
          this.garmentError.set('La prenda anatómica no tiene dimensiones válidas.');
          this.loading.set(false);
          return;
        }

        const garmentMaterial = new THREE.MeshStandardMaterial({
          color: 0xb5a58a,
          roughness: 0.88,
          metalness: 0,
          side: THREE.DoubleSide
        });

        garment.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return;

          const previousMaterials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          previousMaterials.forEach((material) => this.disposeMaterial(material));
          object.material = garmentMaterial;
          object.renderOrder = 1;
        });

        garment.position.copy(this.modelOffset);
        garment.updateMatrixWorld(true);
        this.scene.add(garment);
        this.garmentModel = garment;
        this.garmentError.set(null);
        this.loading.set(false);
      },
      undefined,
      (error) => {
        if (this.isDestroyed) return;

        console.error('Error loading garment GLB:', error);
        this.garmentError.set(
          'No se pudo cargar la prenda anatómica. Verifica la ubicación de garment.glb.'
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

  setView(view: AnatomicalView): void {
    if (this.loading() || this.error() || this.defaultCameraDistance <= 0) {
      return;
    }

    const direction = VIEW_DIRECTIONS[view];
    this.targetCameraPosition = direction
      .clone()
      .multiplyScalar(this.defaultCameraDistance)
      .add(this.modelCenter);
    this.targetControlsCenter = this.modelCenter.clone();
    this.activeView.set(view);
  }

  resetView(): void {
    this.setView('front');
  }

  zoomBy(factor: number): void {
    if (this.loading() || this.error()) {
      return;
    }

    const offset = this.camera.position.clone().sub(this.controls.target);
    const distance = THREE.MathUtils.clamp(
      offset.length() * factor,
      this.controls.minDistance,
      this.controls.maxDistance
    );
    offset.setLength(distance);
    this.targetControlsCenter = this.controls.target.clone();
    this.targetCameraPosition = this.controls.target.clone().add(offset);
  }

  focusPoint(code: string): void {
    const dataset = this.acupunctureDataset;
    if (!dataset || this.loading() || this.error()) {
      return;
    }

    const point = dataset.points.find((p) => p.code === code);
    if (!point) {
      return;
    }

    const worldPoint = new THREE.Vector3(
      point.position.x,
      point.position.y,
      point.position.z
    ).add(this.modelOffset);

    if (this.selectionMarker) {
      this.selectionMarker.position.copy(worldPoint);
      this.selectionMarker.visible = true;
    }

    const offset = this.camera.position.clone().sub(this.controls.target);
    offset.setLength(Math.min(offset.length(), this.defaultCameraDistance * 0.6));
    this.targetControlsCenter = worldPoint.clone();
    this.targetCameraPosition = worldPoint.clone().add(offset);
  }

  clearSelection(): void {
    if (this.selectionMarker) {
      this.selectionMarker.visible = false;
    }
    this.selectedHit.set(null);
    this.selectedPoint.set(null);
    this.selectionChange.emit(null);
  }

  togglePanel(): void {
    this.isPanelOpen.update((open) => !open);
  }

  closePanel(): void {
    this.isPanelOpen.set(false);
  }

  toggleAcupoints(): void {
    const next = !this.showAcupoints();
    this.showAcupoints.set(next);
    if (this.acupointsGroup) {
      this.acupointsGroup.visible = next;
    }
  }

  toggleMeridians(): void {
    const next = !this.showMeridians();
    this.showMeridians.set(next);
    if (this.meridiansGroup) {
      this.meridiansGroup.visible = next;
    }
  }

  private async loadAcupunctureLayers(): Promise<void> {
    try {
      const dataset = await this.acupunctureData.loadDataset();
      if (this.isDestroyed) return;

      this.acupunctureDataset = dataset;

      const { group: acupointsGroup, instancedMesh } = createAcupointsLayer(
        dataset.points,
        dataset.meridiansByCode,
        this.modelOffset
      );
      acupointsGroup.visible = this.showAcupoints();
      this.scene.add(acupointsGroup);
      this.acupointsGroup = acupointsGroup;
      this.acupointsMesh = instancedMesh;

      const meridiansGroup = createMeridiansLayer(dataset.meridians, this.modelOffset);
      meridiansGroup.visible = this.showMeridians();
      this.scene.add(meridiansGroup);
      this.meridiansGroup = meridiansGroup;
    } catch (error) {
      if (this.isDestroyed) return;
      console.error('Error loading acupuncture data:', error);
      this.ngZone.run(() => {
        this.acupunctureError.set(
          'No se pudieron cargar los datos de acupuntura y meridianos.'
        );
      });
    }
  }

  private registerPointerListeners(): void {
    const domElement = this.renderer.domElement;
    this.ngZone.runOutsideAngular(() => {
      domElement.addEventListener('pointerdown', this.onPointerDown);
      domElement.addEventListener('pointerup', this.onPointerUp);
      domElement.addEventListener('pointercancel', this.onPointerCancel);
    });
  }

  private createSelectionMarker(maxDimension: number): void {
    const radius = Math.max(maxDimension * 0.008, 0.002);
    const geometry = new THREE.SphereGeometry(radius, 16, 16);
    const material = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const marker = new THREE.Mesh(geometry, material);
    marker.name = 'selection-marker';
    marker.visible = false;
    this.scene.add(marker);
    this.selectionMarker = marker;
  }

  private pickModelAtPointer(clientX: number, clientY: number): void {
    if (!this.loadedModel || this.loading() || this.error()) {
      return;
    }

    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    this.pointerNdc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    if (this.acupointsMesh && this.showAcupoints() && this.acupunctureDataset) {
      const pointHits = this.raycaster.intersectObject(this.acupointsMesh, false);
      if (pointHits.length > 0 && pointHits[0].instanceId !== undefined) {
        const point = this.acupunctureDataset.points[pointHits[0].instanceId];
        if (point) {
          const worldPoint = new THREE.Vector3(
            point.position.x,
            point.position.y,
            point.position.z
          ).add(this.modelOffset);

          if (this.selectionMarker) {
            this.selectionMarker.position.copy(worldPoint);
            this.selectionMarker.visible = true;
          }

          const result: AnatomySelectionHit = {
            meshName: `acupoint:${point.id}`,
            localPoint: point.position,
            worldPoint: this.toVector3Coordinates(worldPoint),
            distance: pointHits[0].distance,
            faceIndex: null
          };
          const pointInfo = this.acupunctureData.toPointInfo(
            point,
            this.acupunctureDataset
          );

          this.ngZone.run(() => {
            this.selectedHit.set(result);
            this.selectedPoint.set(pointInfo);
            this.isPanelOpen.set(true);
            this.selectionChange.emit(result);
            this.pointPicked.emit(point.code);
          });
          return;
        }
      }
    }

    const intersections = this.raycaster.intersectObject(this.loadedModel, true);

    if (intersections.length === 0) {
      this.ngZone.run(() => {
        this.clearSelection();
      });
      return;
    }

    const hit = intersections[0];
    const worldPoint = hit.point.clone();
    const localPoint = this.loadedModel.worldToLocal(hit.point.clone());

    if (this.selectionMarker) {
      this.selectionMarker.position.copy(worldPoint);
      this.selectionMarker.visible = true;
    }

    const result: AnatomySelectionHit = {
      meshName: hit.object.name || 'sin-nombre',
      localPoint: this.toVector3Coordinates(localPoint),
      worldPoint: this.toVector3Coordinates(worldPoint),
      distance: hit.distance,
      faceIndex: hit.faceIndex ?? null
    };

    this.ngZone.run(() => {
      this.selectedHit.set(result);
      this.selectedPoint.set(null);
      this.isPanelOpen.set(true);
      this.selectionChange.emit(result);
    });
  }

  private toVector3Coordinates(vector: THREE.Vector3): Vector3Coordinates {
    return {
      x: vector.x,
      y: vector.y,
      z: vector.z
    };
  }

  private startRendering(): void {
    this.ngZone.runOutsideAngular(() => {

      const animate = () => {
        this.animationId = requestAnimationFrame(animate);

        if (this.targetCameraPosition && this.targetControlsCenter) {
          this.camera.position.lerp(this.targetCameraPosition, 0.14);
          this.controls.target.lerp(this.targetControlsCenter, 0.14);

          const threshold = Math.max(this.defaultCameraDistance * 0.001, 0.001);
          if (
            this.camera.position.distanceTo(this.targetCameraPosition) < threshold &&
            this.controls.target.distanceTo(this.targetControlsCenter) < threshold
          ) {
            this.camera.position.copy(this.targetCameraPosition);
            this.controls.target.copy(this.targetControlsCenter);
            this.targetCameraPosition = null;
            this.targetControlsCenter = null;
          }
        }

        this.controls.update();
        this.renderer.render(
          this.scene,
          this.camera
        );
      };

      animate();
    });
  }

  private disposeMaterial(material: THREE.Material): void {
    for (const value of Object.values(material)) {
      if (value instanceof THREE.Texture) {
        value.dispose();
      }
    }
    material.dispose();
  }

  ngOnDestroy(): void {
    this.isDestroyed = true;

    // Detener animación
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }

    // Desconectar observador
    this.resizeObserver?.disconnect();

    // Liberar controles y listeners de puntero
    if (this.renderer?.domElement) {
      this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDown);
      this.renderer.domElement.removeEventListener('pointerup', this.onPointerUp);
      this.renderer.domElement.removeEventListener('pointercancel', this.onPointerCancel);
    }
    this.controls?.removeEventListener('start', this.onControlsStart);
    this.controls?.dispose();
    this.loadedModel = null;
    this.garmentModel = null;
    this.selectionMarker = null;
    this.acupointsGroup = null;
    this.acupointsMesh = null;
    this.meridiansGroup = null;
    this.acupunctureDataset = null;

    // Liberar recursos de GPU
    if (this.scene) {
      const disposedMaterials = new Set<THREE.Material>();

      this.scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            if (!disposedMaterials.has(material)) {
              disposedMaterials.add(material);
              this.disposeMaterial(material);
            }
          });
        }
      });
    }

    this.renderer?.dispose();
    this.renderer?.domElement.remove();
  }
}
