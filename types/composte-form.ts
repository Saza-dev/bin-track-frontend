export type ComposteCategory = "Food"

export interface ComposteEntry {
  date: string;
  location: string;
  wasteType: ComposteCategory;
  weight: number;
}
