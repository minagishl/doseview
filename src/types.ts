export type MedicineType =
  | 'capsule'
  | 'tablet'
  | 'liquid'
  | 'external'
  | 'cream'
  | 'gel'
  | 'spray'
  | 'device'
  | 'patch'
  | 'foam'
  | 'lotion'
  | 'inhaler'
  | 'suppository'
  | 'injection'
  | 'drop'
  | 'powder'
  | 'ointment';

export type MedicineUnit = 'mg' | 'μg' | 'g' | 'mL' | '%';

export type MedicineShape = 'round' | 'oval' | 'capsule' | 'square' | 'other';

export interface Medicine {
  id: string;
  name: string;
  type: MedicineType;
  dosage: number;
  unit: MedicineUnit;
  times: string[];
  shape: MedicineShape;
  color: string;
}

export interface TimeSlot {
  time: string;
  medicines: Medicine[];
}
