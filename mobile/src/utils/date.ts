// Convert a local Date to YYYY-MM-DD
export const getLocalDate = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Convert YYYY-MM-DD to a local Date
export const parseLocalDate = (value: string): Date => {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
};

// Format YYYY-MM-DD for display
export const formatDiaryDate = (value: string): string => {
  if (!value) return "";

  const date = parseLocalDate(value);

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// Calculate remaining days until a date
export const calculateDaysRemaining = (date: string): number => {
  const [year, month, day] = date.split("-").map(Number);

  const dueDate = Date.UTC(year, month - 1, day);

  const today = new Date();

  const todayDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  return Math.round((dueDate - todayDate) / (1000 * 60 * 60 * 24));
};
