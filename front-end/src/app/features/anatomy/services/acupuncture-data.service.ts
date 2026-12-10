import { Injectable } from '@angular/core';

import {
  Acu361MeridiansDataset,
  Acu361PointsDataset,
  Acu361RawPoint,
  AcupointSide,
  AcupunctureDataset,
  AcupuncturePoint,
  MeridianCode,
  MeridianPath,
  MeridianSegment
} from '../models/acupuncture-data.model';
import { AcupuncturePointInfo } from '../models/anatomy-point.model';
import { Vector3Coordinates } from '../models/anatomy-selection.model';

const POINTS_URL = '/data/acupuncture/points.json';
const MERIDIANS_URL = '/data/acupuncture/meridians.json';

const MERIDIAN_CATALOG: Record<MeridianCode, { nameEs: string; color: string }> = {
  LU: { nameEs: 'Pulmón', color: '#0284c7' },
  LI: { nameEs: 'Intestino Grueso', color: '#2563eb' },
  ST: { nameEs: 'Estómago', color: '#d97706' },
  SP: { nameEs: 'Bazo', color: '#ca8a04' },
  HT: { nameEs: 'Corazón', color: '#dc2626' },
  SI: { nameEs: 'Intestino Delgado', color: '#ea580c' },
  BL: { nameEs: 'Vejiga', color: '#0d9488' },
  KI: { nameEs: 'Riñón', color: '#0f766e' },
  PC: { nameEs: 'Pericardio', color: '#db2777' },
  TE: { nameEs: 'Triple Recalentador', color: '#e11d48' },
  GB: { nameEs: 'Vesícula Biliar', color: '#16a34a' },
  LR: { nameEs: 'Hígado', color: '#65a30d' },
  GV: { nameEs: 'Vaso Gobernador (Du Mai)', color: '#7c3aed' },
  CV: { nameEs: 'Vaso Concepción (Ren Mai)', color: '#9333ea' }
};

const SIDE_LABELS: Record<AcupointSide, string> = {
  L: 'Izquierdo',
  R: 'Derecho',
  M: 'Línea media'
};

@Injectable({
  providedIn: 'root'
})
export class AcupunctureDataService {
  private datasetPromise: Promise<AcupunctureDataset> | null = null;

  /**
   * Carga y normaliza los archivos JSON de Acu361. Reutiliza la promesa en memoria tras la primera carga.
   */
  loadDataset(): Promise<AcupunctureDataset> {
    if (!this.datasetPromise) {
      this.datasetPromise = this.fetchAndNormalize().catch((error) => {
        this.datasetPromise = null;
        throw error;
      });
    }
    return this.datasetPromise;
  }

  /**
   * Convierte un punto normalizado del dataset en la ficha mostrada por el panel informativo.
   */
  toPointInfo(point: AcupuncturePoint, dataset: AcupunctureDataset): AcupuncturePointInfo {
    const meridian = dataset.meridiansByCode.get(point.meridian);
    const meridianLabel = meridian
      ? `${meridian.nameEs} (${point.meridian})`
      : point.meridian;
    const sideLabel = SIDE_LABELS[point.side];

    return {
      code: point.code,
      name: `${point.namePinyin} (${point.nameZh})`,
      meridian: meridianLabel,
      anatomicalLocation: `Lado: ${sideLabel}. Referencia ósea cercana: ${point.nearestBone} (${point.boneDistanceMm} mm).`,
      description: `Punto #${point.index} del meridiano ${point.meridian}. Coordenadas Acu361 (mm): [${point.position.x}, ${point.position.y}, ${point.position.z}].`,
      indications: [],
      source: `${dataset.metadata.dataset} v${dataset.metadata.version} (${dataset.metadata.license}) — Nomenclatura OMS 2008`,
      validationStatus: 'pending_review'
    };
  }

  private async fetchAndNormalize(): Promise<AcupunctureDataset> {
    const [pointsRaw, meridiansRaw] = await Promise.all([
      this.fetchJson<Acu361PointsDataset>(POINTS_URL),
      this.fetchJson<Acu361MeridiansDataset>(MERIDIANS_URL)
    ]);

    if (!Array.isArray(pointsRaw.points) || !meridiansRaw.meridians) {
      throw new Error('Formato inválido en los archivos de datos de acupuntura.');
    }

    const points = pointsRaw.points.map((raw) => this.normalizePoint(raw));
    const pointsById = new Map<string, AcupuncturePoint>(
      points.map((point) => [point.id, point])
    );

    const meridians: MeridianPath[] = (
      Object.entries(meridiansRaw.meridians) as [MeridianCode, Acu361MeridiansDataset['meridians'][MeridianCode]][]
    ).map(([code, rawMeridian]) => {
      const catalogEntry = MERIDIAN_CATALOG[code] ?? {
        nameEs: rawMeridian.name_en,
        color: '#0284c7'
      };

      const segments: MeridianSegment[] = [];
      for (const side of ['L', 'R', 'M'] as const) {
        const sideSegments = rawMeridian.lines[side];
        if (!sideSegments) continue;

        for (const seg of sideSegments) {
          segments.push({
            id: seg.id,
            side,
            codes: seg.codes,
            points: seg.points.map((coords) => this.toVector3(coords))
          });
        }
      }

      return {
        code,
        nameEn: rawMeridian.name_en,
        nameEs: catalogEntry.nameEs,
        color: catalogEntry.color,
        segments
      };
    });

    const meridiansByCode = new Map<MeridianCode, MeridianPath>(
      meridians.map((meridian) => [meridian.code, meridian])
    );

    return {
      metadata: {
        dataset: pointsRaw.dataset,
        version: pointsRaw.version,
        license: pointsRaw.license,
        units: pointsRaw.frame.units,
        nomenclature: pointsRaw.nomenclature
      },
      points,
      pointsById,
      meridians,
      meridiansByCode
    };
  }

  private normalizePoint(raw: Acu361RawPoint): AcupuncturePoint {
    return {
      id: raw.id,
      code: raw.code,
      side: raw.side,
      meridian: raw.meridian,
      index: raw.index,
      namePinyin: raw.name_pinyin,
      nameZh: raw.name_zh,
      position: this.toVector3(raw.pos),
      nearestBone: raw.nearest_bone,
      boneDistanceMm: raw.bone_distance_mm
    };
  }

  private toVector3([x, y, z]: readonly [number, number, number]): Vector3Coordinates {
    return { x, y, z };
  }

  private async fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`No se pudo cargar ${url} (HTTP ${response.status}).`);
    }
    return (await response.json()) as T;
  }
}
