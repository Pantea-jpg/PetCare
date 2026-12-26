//این نسخه سه کار انجام می‌دهد:
// - تبدیل تاریخ محلی به متن YYYY-MM-DD
// - تبدیل متن به شیء Date
// - نمایش تاریخ به شکل خوانا

export const getLocalDate = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const parseLocalDate = (value: string): Date => {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
};

export const formatDiaryDate = (value: string): string => {
  if (!value) return "";

  const date = parseLocalDate(value);

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
