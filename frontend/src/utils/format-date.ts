export function apiDateToInput(date: string): string {
  const parts = date.split("-");
  if (parts.length === 3 && parts[0].length === 2 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return date;
}

export function inputDateToApi(date: string): string {
  const parts = date.split("-");
  if (parts.length === 3 && parts[0].length === 4 && parts[2].length === 2) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return date;
}

export function formatDate(date: string): string {
  const iso = apiDateToInput(date);
  const parts = iso.split("-").map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    const [year, month, day] = parts;
    return new Date(year, month - 1, day).toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  return date;
}
