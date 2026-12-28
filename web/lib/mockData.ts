import type { Booking, Hall, Performance, Session } from "./types";

export const halls: Hall[] = [
  { id: "main", name: "Большой зал", rows: 6, seatsPerRow: 10 },
];

const show = (
  id: string, title: string, shortDescription: string, description: string,
  duration: number, ageLimit: number
): Performance => ({
  id, title, shortDescription, description, duration, ageLimit, imageUrl: "",
});

export const performances: Performance[] = [
  show("lantern", "Последний фонарь", "Сказка о городе без света.",
    "Юный фонарщик пытается вернуть городу свет и находит друзей.", 90, 6),
  show("letters", "Письма у моря", "История о письмах, опоздавших на годы.",
    "Смотритель маяка находит письма и решает доставить их адресатам.", 120, 12),
  show("clock", "Часовщик", "Что, если время можно остановить?",
    "Мастер чинит часы, способные вернуть один прожитый день.", 110, 12),
  show("masks", "Маски", "Комедия о закулисной путанице.",
    "За час до премьеры труппа теряет главного актёра.", 100, 16),
  show("garden", "Зимний сад", "Семейная драма о возвращении домой.",
    "Трое взрослых детей встречаются в доме, где выросли.", 130, 16),
];

function dateOf(day: number): string {
  return new Date(Date.UTC(2027, 0, day)).toISOString().slice(0, 10);
}

export const sessions: Session[] = performances.flatMap((p, i) => [
  { id: `${p.id}-1`, performanceId: p.id, date: dateOf(10 + i * 3), time: "18:00", hallId: "main" },
  { id: `${p.id}-2`, performanceId: p.id, date: dateOf(17 + i * 3), time: "19:00", hallId: "main" },
]);

export const seedBookings: Booking[] = [4, 5, 6].map((n) => ({
  id: `seed-lantern-1-r3-s${n}`,
  sessionId: "lantern-1",
  seatId: `main-r3-s${n}`,
  customerName: "Демо",
  contact: "demo@example.com",
  code: `TH-DEMO${n}`,
  status: "confirmed",
  createdAt: "2026-12-28T00:00:00.000Z",
}));
