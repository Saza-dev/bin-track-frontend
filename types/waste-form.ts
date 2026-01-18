
export type WasteType = 'Food' | 'Papper' | 'Polyethene' | 'E-Waste' | 'Medical Waste';

export interface WasteWeights {
  food: number;
  papper: number; 
  polyethene: number;
  eWaste: number;
  medicalWaste: number;
}

export interface WasteFormData {
  date: string;
  location: string;
  weights: WasteWeights;
}