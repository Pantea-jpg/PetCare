import { AppState } from "react-native";
import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase env vars are missing. Check mobile/.env");
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

//سه وضعیت مهم برای اپلیکیشن دارد React Native 
// active	اپلیکیشن باز و در حال استفاده است
// background	اپلیکیشن به پس‌زمینه رفته
// inactive	اپلیکیشن موقتاً غیرفعال شده


AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();  // سیستم تمدید خودکار توکن فعال می‌شود.
  } else {
    supabase.auth.stopAutoRefresh(); // سیستم تمدید خودکار متوقف می‌شود تا در پس‌زمینه بی‌دلیل فعالیت نکند.
  }
});
