export interface Vector3Coordinates {
  x: number;
  y: number;
  z: number;
}

export interface AnatomySelectionHit {
  meshName: string;
  localPoint: Vector3Coordinates;
  worldPoint: Vector3Coordinates;
  distance: number;
  faceIndex: number | null;
}
