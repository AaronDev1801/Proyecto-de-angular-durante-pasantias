import * as THREE from 'three';

import { removeSkinTrianglesUnderGarment } from './skin-garment-mask';

describe('removeSkinTrianglesUnderGarment', () => {
  it('removes covered triangles in the uncentered model frame and preserves uncovered groups', () => {
    const covered = [
      0, 780, 20,
      10, 780, 20,
      0, 790, 20
    ];
    const uncovered = [
      60, 780, 20,
      70, 780, 20,
      60, 790, 20
    ];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([...covered, ...uncovered], 3)
    );
    geometry.setIndex([0, 1, 2, 3, 4, 5]);
    geometry.addGroup(0, 3, 1);
    geometry.addGroup(3, 3, 0);

    const model = new THREE.Group();
    model.position.y = -850;
    const mesh = new THREE.Mesh(geometry, [
      new THREE.MeshBasicMaterial(),
      new THREE.MeshBasicMaterial()
    ]);
    model.add(mesh);

    const removed = removeSkinTrianglesUnderGarment(
      model,
      new THREE.Vector3(0, -850, 0)
    );

    expect(removed).toBe(1);
    expect(Array.from(geometry.getIndex()!.array)).toEqual([3, 4, 5]);
    expect(geometry.groups).toEqual([{ start: 0, count: 3, materialIndex: 0 }]);
  });

  it('keeps a triangle that crosses the boundary of the covered region', () => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([
        0, 780, 20,
        10, 780, 20,
        36, 790, 20
      ], 3)
    );
    geometry.setIndex([0, 1, 2]);
    const model = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial());

    const removed = removeSkinTrianglesUnderGarment(model, new THREE.Vector3());

    expect(removed).toBe(0);
    expect(Array.from(geometry.getIndex()!.array)).toEqual([0, 1, 2]);
  });
});
