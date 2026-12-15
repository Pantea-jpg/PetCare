import { supabase } from "./supabase";

// عکس‌های پت‌ها توی Supabase Storage، bucket "pet-images" (جدول و policyها: supabase/schema.sql)
// هر کاربر فقط توی پوشه‌ی خودش می‌نویسه:  <user_id>/<اسم فایل>
// توی جدول pets فقط مسیر (image_path) ذخیره می‌شه، نه آدرس کامل.
const BUCKET = "pet-images";

// پسوند فایل از روی نوع عکس (image/png → png)
const getExtension = (mimeType: string): string => {
  const ext = mimeType.split("/")[1];
  return ext === "jpeg" ? "jpg" : ext;
};

// عکس رو آپلود می‌کنه و مسیرش رو برمی‌گردونه (همون چیزی که توی pets.image_path می‌ره)
//   uri:      آدرس عکس روی گوشی (asset.uri از expo-image-picker)
//   mimeType: نوع عکس (asset.mimeType)؛ اگه نبود، jpeg فرض می‌شه
export const uploadPetImage = async (
  uri: string,
  mimeType: string = "image/jpeg",
): Promise<{ data: string | null; error: string | null }> => {
  try {
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user.id;

    if (!userId) {
      return { data: null, error: "Please log in again to upload a photo." };
    }

    // توی React Native، Storage فایل رو به شکل ArrayBuffer می‌گیره (Blob اینجا قابل‌اعتماد نیست)
    const arrayBuffer = await fetch(uri).then((res) => res.arrayBuffer());

    // اسم یکتا: زمان + عدد تصادفی، تا دو تا عکس هیچ‌وقت روی هم نیفتن
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const path = `${userId}/${fileName}.${getExtension(mimeType)}`;

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .upload(path, arrayBuffer, { contentType: mimeType });

    if (error) {
      console.error("uploadPetImage Error:", error.message);
      return { data: null, error: "Couldn't upload the photo. Please try again." };
    }

    return { data: data.path, error: null };
  } catch (err) {
    console.error("uploadPetImage Error:", err);
    return { data: null, error: "Couldn't upload the photo. Please try again." };
  }
};

// آدرس قابل‌نمایش عکس، برای <Image source={{ uri }} />
// درخواست شبکه نمی‌زنه (bucket عمومیه)، پس async نیست و مستقیم توی کامپوننت قابل استفاده‌ست.
// اگه پت عکس نداشت null برمی‌گرده.
export const getPetImageUrl = (path: string | null): string | null => {
  if (!path) {
    return null;
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
};

// عکس رو از Storage پاک می‌کنه
// (وقتی پت حذف می‌شه یا عکسش عوض می‌شه، تا فایل‌های بی‌صاحب نمونن)
export const deletePetImage = async (
  path: string,
): Promise<{ error: string | null }> => {
  const { error } = await supabase.storage.from(BUCKET).remove([path]);

  if (error) {
    console.error("deletePetImage Error:", error.message);
    return { error: "Couldn't delete the photo." };
  }
  return { error: null };
};
