export function calculateAge(birthDate: string): string {
  const birth = new Date(birthDate);
  const today = new Date();

  if (Number.isNaN(birth.getTime()) || birth > today) {
    return "—";
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();

  if (today.getDate() < birth.getDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years > 0) {
    return `${years} ${years === 1 ? "year" : "years"}`;
  }

  if (months > 0) {
    return `${months} ${months === 1 ? "month" : "months"}`;
  }

  return "Less than a month";
}
