
export enum SystemCategory {
  CARDIOLOGY = 'Cardiology',
  RESPIRATORY = 'Respiratory',
  GASTROINTESTINAL = 'Gastrointestinal',
  NEUROLOGY = 'Neurology',
  DERMATOLOGY = 'Dermatology',
  ENDOCRINOLOGY = 'Endocrinology',
  PEDIATRICS = 'Pediatrics',
  INFECTIOUS = 'Infectious Diseases',
  ENT = 'ENT',
  HEMATOLOGY = 'Hematology',
  PSYCHIATRY = 'Psychiatry',
  UROLOGY = 'Urology & Nephrology',
  GYNECOLOGY = 'Gynecology & Obstetrics',
  OPHTHALMOLOGY = 'Ophthalmology',
  EMERGENCY = 'Emergency & Toxicology',
  RHEUMATOLOGY = 'Rheumatology & Orthopedics',
  SURGERY = 'General Surgery'
}

export interface Disease {
  id: string;
  name: string;
  system: SystemCategory;
  symptoms: string[];
  diagnosisCriteria: string;
  differentialDiagnosis: string[];
  treatmentPlan: string;
  drugOfChoice: string;
  prophylaxis?: string;
  investigations?: string;
  // New Fields
  definition?: string;
  pathophysiology?: string;
  prognosis?: string;
}

export interface Drug {
  id: string;
  genericName: string;
  brandNames: string[];
  class: string;
  indications: string;
  contraindications: string;
  sideEffects: string;
  adultDosage: string;
  pediatricDosage: string;
}

export interface PrescriptionItem {
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
}

export interface Prescription {
  id: string;
  date: string;
  patientName: string;
  age: string;
  sex: 'Male' | 'Female' | 'Other';
  bp: string;
  history?: string;
  chiefComplaint?: string;
  investigations?: string; 
  diagnosis: string;
  medications: PrescriptionItem[];
  notes?: string;
}

export interface SavedTemplate {
  name: string;
  medications: PrescriptionItem[];
}

// Frequencies for Dropdowns
export const FREQUENCIES = [
  'OD (Once daily)',
  'BD (Twice daily)',
  'TDS (Thrice daily)',
  'QID (4 times daily)',
  'SOS (As needed)',
  'HS (At bedtime)',
  'Alt Day (Alternate days)',
  'Weekly',
  'Stat (Immediately)'
];

export const DURATIONS = [
  '3 days',
  '5 days',
  '7 days',
  '10 days',
  '14 days',
  '1 month',
  '3 months',
  'Continue'
];
