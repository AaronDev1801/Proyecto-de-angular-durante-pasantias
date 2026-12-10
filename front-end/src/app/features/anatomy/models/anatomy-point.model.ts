export type PointValidationStatus = 'unverified' | 'pending_review' | 'validated';

export interface AcupuncturePointInfo {
  code: string;
  name: string;
  meridian: string;
  anatomicalLocation: string;
  description: string;
  indications: readonly string[];
  source: string;
  validationStatus: PointValidationStatus;
}
