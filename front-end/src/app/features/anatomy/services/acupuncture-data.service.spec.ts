import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  Acu361MeridiansDataset,
  Acu361PointsDataset
} from '../models/acupuncture-data.model';
import { AcupunctureDataService } from './acupuncture-data.service';

const MOCK_POINTS_DATASET: Acu361PointsDataset = {
  dataset: 'Acu361',
  version: '1.0.1',
  license: 'CC-BY-SA-4.0',
  description: 'Test dataset',
  nomenclature: 'WHO 2008',
  frame: {
    units: 'mm',
    x: 'left',
    y: 'up',
    z: 'anterior',
    handedness: 'right-handed',
    origin: 'soles',
    body: 'skin.glb'
  },
  points: [
    {
      id: 'LU1_L',
      code: 'LU1',
      side: 'L',
      meridian: 'LU',
      index: 1,
      name_pinyin: 'Zhongfu',
      name_zh: '中府',
      pos: [116.68, 1390.99, 36.84],
      nearest_bone: 'Second rib.l',
      bone_distance_mm: 36.4
    }
  ]
};

const MOCK_MERIDIANS_DATASET: Acu361MeridiansDataset = {
  dataset: 'Acu361',
  version: '1.0.1',
  license: 'CC-BY-SA-4.0',
  description: 'Test meridians',
  frame: MOCK_POINTS_DATASET.frame,
  step_mm: 4.0,
  lift_mm: 1.2,
  meridians: {
    LU: {
      name_en: 'Lung Meridian',
      lines: {
        L: [
          {
            id: 'main',
            codes: ['LU1', 'LU2'],
            via: [],
            knots: [0, 1],
            points: [
              [117.24, 1391.9, 37.37],
              [105.34, 1408.05, 23.25]
            ]
          }
        ]
      }
    }
  } as unknown as Acu361MeridiansDataset['meridians']
};

describe('AcupunctureDataService', () => {
  let service: AcupunctureDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcupunctureDataService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('carga y normaliza puntos, meridianos y metadatos', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      const body = url.includes('points.json') ? MOCK_POINTS_DATASET : MOCK_MERIDIANS_DATASET;
      return new Response(JSON.stringify(body), { status: 200 });
    });

    const dataset = await service.loadDataset();

    expect(dataset.metadata.dataset).toBe('Acu361');
    expect(dataset.metadata.version).toBe('1.0.1');
    expect(dataset.metadata.units).toBe('mm');
    expect(dataset.points).toHaveLength(1);
    expect(dataset.pointsById.get('LU1_L')?.position).toEqual({
      x: 116.68,
      y: 1390.99,
      z: 36.84
    });

    const lungMeridian = dataset.meridiansByCode.get('LU');
    expect(lungMeridian?.nameEs).toBe('Pulmón');
    expect(lungMeridian?.segments).toHaveLength(1);
    expect(lungMeridian?.segments[0].points).toHaveLength(2);
  });

  it('mapea un punto a AcupuncturePointInfo sin inventar indicaciones clínicas', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      const body = url.includes('points.json') ? MOCK_POINTS_DATASET : MOCK_MERIDIANS_DATASET;
      return new Response(JSON.stringify(body), { status: 200 });
    });

    const dataset = await service.loadDataset();
    const point = dataset.points[0];
    const info = service.toPointInfo(point, dataset);

    expect(info.code).toBe('LU1');
    expect(info.name).toBe('Zhongfu (中府)');
    expect(info.meridian).toBe('Pulmón (LU)');
    expect(info.anatomicalLocation).toContain('Second rib.l');
    expect(info.indications).toEqual([]);
    expect(info.validationStatus).toBe('pending_review');
    expect(info.source).toContain('Acu361 v1.0.1');
  });

  it('propaga error si falla la carga HTTP', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 404 }));

    await expect(service.loadDataset()).rejects.toThrow('HTTP 404');
  });
});
