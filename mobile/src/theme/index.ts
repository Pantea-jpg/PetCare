// تم یاسی PetCare (بخش Styling — AI مجاز)
//
// پلت اصلی: #FFFFFF, #E5D0FF, #DABCFF, #CCA3FF, #BF8BFF
// همه‌ی رنگ‌های دیگه (متن، حاشیه، پس‌زمینه) از همین طیف یاسی ساخته شدن،
// فقط تیره‌تر یا روشن‌تر، تا کل اپ یه خانواده‌ی رنگی باشه.
//
// قانون کنتراست: #BF8BFF با متن سفید خوانا نیست (۲.۵ به ۱)، پس روی دکمه‌ها
// متن تیره (onAccent) می‌آد و برای متن و آیکونِ بنفش، primary تیره‌تر استفاده می‌شه.
export const palette = {
  white: "#FFFFFF",
  lilac100: "#E5D0FF",
  lilac200: "#DABCFF",
  lilac300: "#CCA3FF",
  lilac400: "#BF8BFF",
};

export const colors = {
  // --- رنگ تأکید ---
  accent: palette.lilac400, // پر کردن دکمه‌ی اصلی و FAB
  accentPressed: "#AE74F5", // وقتی دکمه فشار داده می‌شه
  onAccent: "#2B1A47", // متن و آیکون روی دکمه‌ی یاسی (کنتراست ۶.۲)
  primary: "#6B42B8", // متن و آیکون بنفش: لینک، تب فعال، چیپ (روی سفید ۶.۸، روی #E5D0FF ۴.۸)
  primaryDark: "#55349A",
  primarySoft: palette.lilac100, // چیپ‌ها و دایره‌ی پشت آیکون‌ها

  // --- یاسی برای تزئین (پنجه‌ها، خط‌چین) ---
  lilac: palette.lilac200,
  lilacSoft: palette.lilac100,
  lilacDeep: palette.lilac300,

  // --- سطح‌ها ---
  background: "#FBF7FF", // پس‌زمینه‌ی صفحه، یه پله یاسی‌تر از سفید
  surface: palette.white, // کارت‌ها
  field: "#FDFAFF", // داخل فیلدها
  tint: "#F6EEFF", // سطرهای داخل کارت، فیلد فعال

  // --- متن (سه نقش) ---
  text: "#2B1A47", // متن اصلی
  textSecondary: "#5E4B7A", // متن دوم
  textMuted: "#7D6E96", // توضیح کوچیک و متا (روی سفید ۴.۶)
  placeholder: "#A897C2",

  // --- خط‌ها ---
  border: "#EBDDFF", // حاشیه‌ی کارت‌ها
  borderStrong: palette.lilac100, // حاشیه‌ی فیلدها و چیپ‌ها

  // --- رنگ‌های معنادار، ملایم شده تا کنار یاسی بنشینن ---
  error: "#C2385E",
  errorSoft: "#FDECF2",
  errorBorder: "#F5CAD7",
  warning: "#A2561E",
  warningSoft: "#FFEEDD",
  success: "#2F8F68",
  successSoft: "#E4F5EC",

  white: palette.white,
};

// همه‌ی فاصله‌ها مضرب ۴ هستن
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// گوشه‌ها گرد و نرم، ولی با حساب: گوشه‌ی داخلی = گوشه‌ی بیرونی − فاصله‌ی بینشون
export const radius = {
  xs: 8, // چیز خیلی کوچیک داخل کارت
  sm: 12, // سطرهای داخل کارت
  md: 16, // دکمه و فیلد
  lg: 24, // کارت
  full: 999, // چیپ، آواتار و FAB
};

// سایه‌ها خنثی و کوچیک (رنگ متن با شفافیت کم)، هیچ‌کدوم رنگی یا درخشان نیست
export const shadows = {
  card: {
    shadowColor: "#2B1A47",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  float: {
    shadowColor: "#2B1A47",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
};
