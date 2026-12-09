export const SPECIES = [
  "dog",
  "cat",
  "rabbit",
  "bird",
  "hamster",
  "other",
] as const;
export const GENDERS = ["male", "female", "unknown"] as const;

export type Species = (typeof SPECIES)[number];
export type Gender = (typeof GENDERS)[number];

export interface Pet {
  id: string;
  user_id: string;
  name: string;
  species: Species;
  breed: string | null;
  gender: Gender | null;
  birth_date: string | null;
  weight_kg: number | null;
  color: string | null;
  microchip_id: string | null;
  allergies: string | null;
  notes: string | null;
  image_path: string | null;
  created_at: string;
}

export interface NewPet {
  name: string;
  species: Species;
  breed?: string | null;
  gender?: Gender | null;
  birth_date?: string | null;
  weight_kg?: number | null;
  color?: string | null;
  microchip_id?: string | null;
  allergies?: string | null;
  notes?: string | null;
  image_path?: string | null;
}

export interface PetUpdate {
  name?: string;
  species?: Species;
  breed?: string | null;
  gender?: Gender | null;
  birth_date?: string | null;
  weight_kg?: number | null;
  color?: string | null;
  microchip_id?: string | null;
  allergies?: string | null;
  notes?: string | null;
  image_path?: string | null;
}

export interface Vaccination {
  id: string;
  pet_id: string;
  name: string;
  date_given: string;
  next_due_date: string | null;
}

export interface NewVaccination {
  pet_id: string;
  name: string;
  date_given: string;
  next_due_date: string | null;
}

export interface Reminder {
  id: string;
  name: string;
  petName: string;
  nextDueDate: string;
  daysRemaining: number;
}