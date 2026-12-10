import { Vector3Coordinates } from './anatomy-selection.model';

/**
 * Códigos estándar de los 14 meridianos (OMS 2008).
 */
export type MeridianCode =
  | 'LU'
  | 'LI'
  | 'ST'
  | 'SP'
  | 'HT'
  | 'SI'
  | 'BL'
  | 'KI'
  | 'PC'
  | 'TE'
  | 'GB'
  | 'LR'
  | 'GV'
  | 'CV';

export type AcupointSide = 'L' | 'R' | 'M';

export interface Acu361CoordinateFrame {
  units: 'mm';
  x: string;
  y: string;
  z: string;
  handedness: string;
  origin: string;
  body: string;
}

/**
 * Representación cruda de un punto en `public/data/acupuncture/points.json`.
 */
export interface Acu361RawPoint {
  id: string;
  code: string;
  side: AcupointSide;
  meridian: MeridianCode;
  index: number;
  name_pinyin: string;
  name_zh: string;
  pos: [number, number, number];
  nearest_bone: string;
  bone_distance_mm: number;
}

export interface Acu361PointsDataset {
  dataset: string;
  version: string;
  license: string;
  description: string;
  nomenclature: string;
  frame: Acu361CoordinateFrame;
  points: readonly Acu361RawPoint[];
}

/**
 * Representación cruda de un segmento de meridiano en `public/data/acupuncture/meridians.json`.
 */
export interface Acu361RawMeridianSegment {
  id: string;
  codes: readonly string[];
  via: readonly string[];
  knots: readonly number[];
  points: readonly [number, number, number][];
}

export interface Acu361RawMeridian {
  name_en: string;
  lines: Partial<Record<AcupointSide, readonly Acu361RawMeridianSegment[]>>;
}

export interface Acu361MeridiansDataset {
  dataset: string;
  version: string;
  license: string;
  description: string;
  frame: Acu361CoordinateFrame;
  step_mm: number;
  lift_mm: number;
  meridians: Record<MeridianCode, Acu361RawMeridian>;
}

/**
 * Punto de acupuntura normalizado para el dominio de la aplicación (independiente de Three.js y Angular).
 */
export interface AcupuncturePoint {
  id: string;
  code: string;
  side: AcupointSide;
  meridian: MeridianCode;
  index: number;
  namePinyin: string;
  nameZh: string;
  position: Vector3Coordinates;
  nearestBone: string;
  boneDistanceMm: number;
}

export interface MeridianSegment {
  id: string;
  side: AcupointSide;
  codes: readonly string[];
  points: readonly Vector3Coordinates[];
}

export interface MeridianPath {
  code: MeridianCode;
  nameEn: string;
  nameEs: string;
  color: string;
  segments: readonly MeridianSegment[];
}

export interface AcupunctureDatasetMetadata {
  dataset: string;
  version: string;
  license: string;
  units: 'mm';
  nomenclature: string;
}

export interface AcupunctureDataset {
  metadata: AcupunctureDatasetMetadata;
  points: readonly AcupuncturePoint[];
  pointsById: ReadonlyMap<string, AcupuncturePoint>;
  meridians: readonly MeridianPath[];
  meridiansByCode: ReadonlyMap<MeridianCode, MeridianPath>;
}
