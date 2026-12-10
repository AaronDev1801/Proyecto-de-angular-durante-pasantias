import * as THREE from 'three';

import {
  AcupuncturePoint,
  MeridianCode,
  MeridianPath
} from '../models/acupuncture-data.model';

export interface AcupointsLayerResult {
  group: THREE.Group;
  instancedMesh: THREE.InstancedMesh;
}

const ACUPOINT_RADIUS_MM = 4.5;
const DEFAULT_ACUPOINT_COLOR = '#0284c7';

/**
 * Construye una capa independiente de Three.js con los 670 puntos de acupuntura usando InstancedMesh.
 */
export function createAcupointsLayer(
  points: readonly AcupuncturePoint[],
  meridiansByCode: ReadonlyMap<MeridianCode, MeridianPath>,
  modelOffset: THREE.Vector3
): AcupointsLayerResult {
  const group = new THREE.Group();
  group.name = 'acupoints-layer';
  group.position.copy(modelOffset);

  const geometry = new THREE.SphereGeometry(ACUPOINT_RADIUS_MM, 10, 10);
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.4,
    metalness: 0.1
  });

  const instancedMesh = new THREE.InstancedMesh(geometry, material, points.length);
  instancedMesh.name = 'acupoints-instanced-mesh';

  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();

  points.forEach((point, index) => {
    matrix.makeTranslation(point.position.x, point.position.y, point.position.z);
    instancedMesh.setMatrixAt(index, matrix);

    const meridianColor = meridiansByCode.get(point.meridian)?.color ?? DEFAULT_ACUPOINT_COLOR;
    color.set(meridianColor);
    instancedMesh.setColorAt(index, color);
  });

  instancedMesh.instanceMatrix.needsUpdate = true;
  if (instancedMesh.instanceColor) {
    instancedMesh.instanceColor.needsUpdate = true;
  }
  instancedMesh.computeBoundingSphere();

  group.add(instancedMesh);

  return { group, instancedMesh };
}

/**
 * Construye una capa independiente de Three.js con las trayectorias superficiales de los meridianos.
 */
export function createMeridiansLayer(
  meridians: readonly MeridianPath[],
  modelOffset: THREE.Vector3
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'meridians-layer';
  group.position.copy(modelOffset);

  for (const meridian of meridians) {
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color(meridian.color)
    });

    for (const segment of meridian.segments) {
      if (segment.points.length < 2) continue;

      const vertices = segment.points.map(
        (pt) => new THREE.Vector3(pt.x, pt.y, pt.z)
      );
      const geometry = new THREE.BufferGeometry().setFromPoints(vertices);
      const line = new THREE.Line(geometry, material);
      line.name = `meridian-${meridian.code}-${segment.side}-${segment.id}`;
      group.add(line);
    }
  }

  return group;
}
