export interface SportEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  logo: string;
  location: string;
  category: string;
  image: string;
  linkText: string;
  linkUrl: string;
  platformLogo: string;
}

export const SPORT_EVENTS_SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTVO21mcn-j-JdYNDuGeIA_iMPz36SSuVZN0jrMHx8u8tpyDLlzkC771Gm5A1C5eGsmrDiocE4YFXR1/pub?output=csv";

const POLISH_MONTHS: Record<string, number> = {
  sty: 0,
  lut: 1,
  mar: 2,
  kwi: 3,
  maj: 4,
  cze: 5,
  lip: 6,
  sie: 7,
  wrz: 8,
  paz: 9,
  paź: 9,
  lis: 10,
  gru: 11,
};

function resolveAssetPath(value: string): string {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  return `${import.meta.env.BASE_URL}sportEventLogos/${value}`;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  result.push(current.trim());
  return result;
}

function parsePolishDate(dateStr: string): Date | null {
  const cleaned = dateStr.trim().toLowerCase().replace(/\s+/g, " ");
  const parts = cleaned.split(" ");
  if (parts.length !== 3) return null;

  const day = Number(parts[0]);
  const monthKey = parts[1].replace(/\.$/, "");
  const year = Number(parts[2]);

  const monthIndex = POLISH_MONTHS[monthKey];
  if (
    !Number.isInteger(day) ||
    !Number.isInteger(year) ||
    monthIndex === undefined ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }

  const parsed = new Date(year, monthIndex, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== monthIndex ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function getUpcomingSportEvents(
  events: SportEvent[],
  limit = 3
): SportEvent[] {
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const nowMs = todayStart.getTime();

  return events
    .map((event) => {
      const dateObj = parsePolishDate(event.date);
      return {
        event,
        time: dateObj ? dateObj.getTime() : Number.POSITIVE_INFINITY,
      };
    })
    .filter((item) => item.time >= nowMs && Number.isFinite(item.time))
    .sort((a, b) => a.time - b.time)
    .slice(0, limit)
    .map((item) => item.event);
}

export async function fetchSportEvents(): Promise<SportEvent[]> {
  try {
    const response = await fetch(SPORT_EVENTS_SHEET_CSV_URL);
    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const csvText = await response.text();
    const lines = csvText.split(/\r?\n/).filter((line) => line.trim() !== "");
    if (lines.length < 2) {
      return [];
    }

    const headers = parseCsvLine(lines[0]);

    return lines.slice(1).map((line) => {
      const values = parseCsvLine(line);
      const entry: Record<string, string> = {};

      headers.forEach((header, index) => {
        entry[header] = values[index] ?? "";
      });

      return {
        id: entry.id,
        title: entry.title,
        description: entry.description,
        date: entry.date,
        logo: resolveAssetPath(entry.logo),
        location: entry.location,
        category: entry.category,
        image: resolveAssetPath(entry.image),
        linkText: entry.linkText,
        linkUrl: entry.linkUrl,
        platformLogo: resolveAssetPath(entry.platformLogo),
      };
    });
  } catch (error) {
    console.error("Nie udało się pobrać wydarzeń z Google Sheets:", error);
    return [];
  }
}