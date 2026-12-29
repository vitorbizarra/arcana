import type { CivilDate } from "./calc.ts";

const compact = ({ day, month, year }: CivilDate) =>
  `${year}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`;

function dayAfter({ day, month, year }: CivilDate): CivilDate {
  const next = new Date(Date.UTC(year, month - 1, day + 1));
  return { day: next.getUTCDate(), month: next.getUTCMonth() + 1, year: next.getUTCFullYear() };
}

const escape = (text: string) => text.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");

/** O formato limita cada linha a 75 bytes; a continuação começa com um espaço. */
function fold(line: string) {
  const size = (text: string) => new TextEncoder().encode(text).length;
  const lines = [""];
  for (const char of line) {
    if (size(lines[lines.length - 1] + char) > 75) lines.push(" ");
    lines[lines.length - 1] += char;
  }
  return lines.join("\r\n");
}

type Event = { date: CivilDate; title: string; description: string; url: string };

/** Arquivo de calendário (.ics) com um evento de dia inteiro e aviso às 9h. */
export function calendarFile({ date, title, description, url }: Event, now = new Date()) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Arcana//Arcano anual//PT",
    "BEGIN:VEVENT",
    `UID:arcano-anual-${compact(date)}@arcana`,
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;VALUE=DATE:${compact(date)}`,
    `DTEND;VALUE=DATE:${compact(dayAfter(date))}`,
    `SUMMARY:${escape(title)}`,
    `DESCRIPTION:${escape(description)}`,
    `URL:${url}`,
    "TRANSP:TRANSPARENT",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escape(title)}`,
    "TRIGGER:PT9H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
}
