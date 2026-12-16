import * as THREE from 'three';

const COVERED_REGION = {
  minX: -35,
  maxX: 35,
  minY: 720,
  maxY: 840,
  minZ: -3,
  maxZ: 115
};

function isCovered(vertex: THREE.Vector3): boolean {
  return vertex.x > COVERED_REGION.minX &&
    vertex.x < COVERED_REGION.maxX &&
    vertex.y > COVERED_REGION.minY &&
    vertex.y < COVERED_REGION.maxY &&
    vertex.z > COVERED_REGION.minZ &&
    vertex.z < COVERED_REGION.maxZ;
}

/**
 * Removes covered skin triangles from the in-memory presentation mesh.
 * The region uses Acu361's uncentered millimetre coordinate frame.
 */
export function removeSkinTrianglesUnderGarment(
  model: THREE.Object3D,
  modelOffset: THREE.Vector3
): number {
  model.updateMatrixWorld(true);

  let removedTriangles = 0;
  const worldVertex = new THREE.Vector3();

  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;

    const geometry = object.geometry;
    const positions = geometry.getAttribute('position');
    if (!positions) {
      throw new Error(`Skin mesh "${object.name}" has no position attribute.`);
    }

    const index = geometry.getIndex();
    const indexCount = index?.count ?? positions.count;
    if (indexCount % 3 !== 0) {
      throw new Error(`Skin mesh "${object.name}" has an invalid triangle index count.`);
    }

    const originalGroups = geometry.groups;
    let groupIndex = 0;
    let removedFromMesh = 0;
    const keptIndices: number[] = [];
    const keptGroups: { start: number; count: number; materialIndex: number }[] = [];
    let activeMaterialIndex: number | undefined;
    let activeGroupStart = 0;

    for (let offset = 0; offset < indexCount; offset += 3) {
      let materialIndex: number | undefined;
      if (originalGroups.length > 0) {
        while (
          groupIndex < originalGroups.length &&
          originalGroups[groupIndex].start + originalGroups[groupIndex].count <= offset
        ) {
          groupIndex++;
        }

        const group = originalGroups[groupIndex];
        if (!group || offset < group.start || offset + 3 > group.start + group.count) {
          throw new Error(`Skin mesh "${object.name}" has a gap in its material groups.`);
        }
        materialIndex = group.materialIndex;
      }

      const triangle = [
        index?.getX(offset) ?? offset,
        index?.getX(offset + 1) ?? offset + 1,
        index?.getX(offset + 2) ?? offset + 2
      ];
      const allVerticesCovered = triangle.every((vertexIndex) => {
        worldVertex
          .fromBufferAttribute(positions, vertexIndex)
          .applyMatrix4(object.matrixWorld)
          .sub(modelOffset);
        return isCovered(worldVertex);
      });

      if (allVerticesCovered) {
        removedTriangles++;
        removedFromMesh++;
        continue;
      }

      if (originalGroups.length > 0 && materialIndex !== activeMaterialIndex) {
        if (activeMaterialIndex !== undefined) {
          keptGroups.push({
            start: activeGroupStart,
            count: keptIndices.length - activeGroupStart,
            materialIndex: activeMaterialIndex
          });
        }
        activeMaterialIndex = materialIndex;
        activeGroupStart = keptIndices.length;
      }

      keptIndices.push(...triangle);
    }

    if (removedFromMesh === 0) return;

    if (originalGroups.length > 0 && activeMaterialIndex !== undefined) {
      keptGroups.push({
        start: activeGroupStart,
        count: keptIndices.length - activeGroupStart,
        materialIndex: activeMaterialIndex
      });
    }

    geometry.setIndex(keptIndices);
    geometry.clearGroups();
    for (const group of keptGroups) {
      if (group.count > 0) {
        geometry.addGroup(group.start, group.count, group.materialIndex);
      }
    }
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
  });

  return removedTriangles;
}
