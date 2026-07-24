const DOW_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function formatDayLabel(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round((d.getTime() - today.getTime()) / 86_400_000);
  if (diffDays === 0) return "Hoje";
  if (diffDays === 1) return "Amanhã";
  return DOW_SHORT[d.getDay()];
}

export function formatShortDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

export function formatUpdated(isoTimestamp: string | undefined): string {
  if (!isoTimestamp) return "";
  return "Atualizado " + isoTimestamp.replace("T", " às ");
}

export function round(value: string | number): number {
  return Math.round(Number(value));
}

// Open-Meteo returns local timestamps like "2026-07-23T14:00" (no timezone
// suffix; already adjusted for the location's local time when timezone=auto).
export function formatHourLabel(isoLocal: string): string {
  const [, timePart] = isoLocal.split("T");
  return timePart ? timePart.slice(0, 5) : isoLocal;
}

export function isHourToday(isoLocal: string): boolean {
  const datePart = isoLocal.split("T")[0];
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate(),
  ).padStart(2, "0")}`;
  return datePart === todayStr;
}

export function formatHourDayLabel(isoLocal: string): string {
  return isHourToday(isoLocal) ? "Hoje" : formatDayLabel(isoLocal.split("T")[0]);
}
