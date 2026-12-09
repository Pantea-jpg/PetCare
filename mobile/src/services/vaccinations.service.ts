// سرویس واکسن‌ها — ارتباط با جدول vaccinations توی Supabase (بخش Supabase — AI مجاز)
// همون الگوی pets.service: خطا رو throw نمی‌کنه، برمی‌گردونه → { data, error }
//
// ⚠️ interface های Vaccination و NewVaccination رو خودت باید توی types/models.ts بنویسی و export کنی:
//   Vaccination:    id, user_id, pet_id, name, date_given, next_due_date (string | null), notes (string | null), created_at
//   NewVaccination: pet_id, name, date_given, next_due_date?, notes?
import type { NewVaccination, Vaccination } from "../types/models";
import { supabase } from "./supabase";

// واکسن‌های یه پت، جدیدترین اول
export const getVaccinations = async (
  petId: string,
): Promise<{ data: Vaccination[]; error: string | null }> => {
  const { data, error } = await supabase
    .from("vaccinations")
    .select("*")
    .eq("pet_id", petId)
    .order("date_given", { ascending: false })
    .overrideTypes<Vaccination[], { merge: false }>();

  if (error) {
    console.error("getVaccinations Error:", error.message);
    return { data: [], error: "Couldn't load vaccinations. Please try again." };
  }
  return { data, error: null };
};

// همه‌ی واکسن‌های کاربر (همه‌ی پت‌ها) با یه درخواست، به ترتیب نزدیک‌ترین نوبت بعدی.
// برای تب Reminders: به‌جای یه درخواست برای هر پت.
// RLS خودش فقط واکسن‌های همین کاربر رو برمی‌گردونه.
export const getAllVaccinations = async (): Promise<{
  data: Vaccination[];
  error: string | null;
}> => {
  const { data, error } = await supabase
    .from("vaccinations")
    .select("*")
    .order("next_due_date", { ascending: true, nullsFirst: false })
    .overrideTypes<Vaccination[], { merge: false }>();

  if (error) {
    console.error("getAllVaccinations Error:", error.message);
    return { data: [], error: "Couldn't load reminders. Please try again." };
  }
  return { data, error: null };
};

export const createVaccination = async (
  vaccination: NewVaccination,
): Promise<{ data: Vaccination | null; error: string | null }> => {
  const { data, error } = await supabase
    .from("vaccinations")
    .insert(vaccination)
    .select()
    .single<Vaccination>();

  if (error) {
    console.error("createVaccination Error:", error.message);
    // 22007/22008 = تاریخ نامعتبر، 23514 = یکی از check ها رد شد (مثلاً نوبت بعدی قبل از تاریخ زدن)
    if (error.code === "22007" || error.code === "22008") {
      return { data: null, error: "Please enter dates as YYYY-MM-DD." };
    }
    if (error.code === "23514") {
      return {
        data: null,
        error: "The next due date can't be before the date given.",
      };
    }
    return {
      data: null,
      error: "Couldn't save the vaccination. Please try again.",
    };
  }
  return { data, error: null };
};

export const deleteVaccination = async (
  id: string,
): Promise<{ error: string | null }> => {
  const { error } = await supabase.from("vaccinations").delete().eq("id", id);

  if (error) {
    console.error("deleteVaccination Error:", error.message);
    return { error: "Couldn't delete the vaccination. Please try again." };
  }
  return { error: null };
};
