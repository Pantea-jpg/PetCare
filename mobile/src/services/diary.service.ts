// سرویس دفتر خاطرات — ارتباط با جدول diary_entries توی Supabase (بخش Supabase — AI مجاز)
// همون الگوی بقیه‌ی سرویس‌ها: خطا رو throw نمی‌کنه، برمی‌گردونه → { data, error }
//
// ⚠️ interface های DiaryEntry و NewDiaryEntry رو خودت باید توی types/models.ts بنویسی و export کنی:
//   DiaryEntry:    id, user_id, pet_id, title, description (string | null), entry_date,
//                  mood (یکی از حال‌ها | null), image_path (string | null), created_at
//   NewDiaryEntry: pet_id, title, entry_date, description?, mood?, image_path?
//   حال‌ها (همون check توی schema.sql): happy, playful, sleepy, hungry, sad, grumpy
import type { DiaryEntry, NewDiaryEntry } from "../types/models";
import { deletePetImage } from "./petImages.service";
import { supabase } from "./supabase";

// همه‌ی خاطره‌های کاربر (همه‌ی پت‌ها) با یه درخواست، جدیدترین اول. برای تب Diary.
// (اگه تاریخ دو تا یکی بود، اونی که دیرتر ثبت شده بالاتره)
// RLS خودش فقط خاطره‌های همین کاربر رو برمی‌گردونه.
export const getDiaryEntries = async (): Promise<{
  data: DiaryEntry[];
  error: string | null;
}> => {
  const { data, error } = await supabase
    .from("diary_entries")
    .select("*")
    .order("entry_date", { ascending: false })
    .order("created_at", { ascending: false })
    .overrideTypes<DiaryEntry[], { merge: false }>();

  if (error) {
    console.error("getDiaryEntries Error:", error.message);
    return { data: [], error: "Couldn't load the diary. Please try again." };
  }
  return { data, error: null };
};

// اگه خاطره عکس داره، اول uploadPetImage رو صدا بزن و مسیرش رو توی image_path بذار
export const createDiaryEntry = async (
  entry: NewDiaryEntry,
): Promise<{ data: DiaryEntry | null; error: string | null }> => {
  const { data, error } = await supabase
    .from("diary_entries")
    .insert(entry)
    .select()
    .single<DiaryEntry>();

  if (error) {
    console.error("createDiaryEntry Error:", error.message);
    // 22007/22008 = تاریخ نامعتبر
    if (error.code === "22007" || error.code === "22008") {
      return { data: null, error: "Please enter the date as YYYY-MM-DD." };
    }
    return { data: null, error: "Couldn't save the memory. Please try again." };
  }
  return { data, error: null };
};

// خاطره رو پاک می‌کنه و بعد عکسش رو هم از Storage برمی‌داره.
// اگه فقط پاک کردن عکس خطا بده، خود خاطره پاک شده، پس خطا برنمی‌گردونیم
// (deletePetImage خودش توی کنسول می‌نویسه).
export const deleteDiaryEntry = async (
  id: string,
  imagePath: string | null,
): Promise<{ error: string | null }> => {
  const { error } = await supabase.from("diary_entries").delete().eq("id", id);

  if (error) {
    console.error("deleteDiaryEntry Error:", error.message);
    return { error: "Couldn't delete the memory. Please try again." };
  }

  if (imagePath) {
    await deletePetImage(imagePath);
  }
  return { error: null };
};
