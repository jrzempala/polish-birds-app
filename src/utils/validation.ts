export function isValidDate(date: string): boolean {
  if (!date) return false;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return false;
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return parsed <= today;
}

export function isValidPlace(place: string): boolean {
  return place.trim().length >= 2;
}

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}
