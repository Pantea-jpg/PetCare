
export const SPECIES = ["dog", "cat", "rabbit", "bird", "hamster", "other"] as const;
export const GENDERS = ["male", "female", "unknown"] as const;

// از روی آرایه‌ها تایپ می‌سازیم: "dog" | "cat" | ... (این‌طوری لیست فقط یه جا نوشته می‌شه)
export type Species = (typeof SPECIES)[number];
export type Gender = (typeof GENDERS)[number];


export type Pet = {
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
};

// چیزی که موقع ساختن پت جدید می‌فرستیم.
// id، user_id و created_at رو دیتابیس خودش پر می‌کنه، پس اینجا نیستن.
// فقط name و species اجباری‌ان؛ بقیه رو می‌شه نفرستاد (Partial یعنی همه اختیاری).
export type NewPet = Pick<Pet, "name" | "species"> &
  Partial<Omit<Pet, "id" | "user_id" | "created_at" | "name" | "species">>;

// برای ویرایش: هر ستونی رو که خواستی عوض کنی بفرست (همه اختیاری).
export type PetUpdate = Partial<Omit<Pet, "id" | "user_id" | "created_at">>;
