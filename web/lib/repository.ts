import { halls, performances, seedBookings, sessions } from "./mockData";
import type { Booking, NewBooking, Seat } from "./types";

const KEY = "theatre-bookings";

function loadBookings(): Booking[] {
  if (typeof window === "undefined") return seedBookings;
  try {
    const saved: Booking[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return [...seedBookings, ...saved];
  } catch { return seedBookings; }
}

export async function getPerformances() { return performances; }
export async function getPerformance(id: string) {
  return performances.find((p) => p.id === id);
}
export async function getSessions(performanceId: string) {
  return sessions.filter((s) => s.performanceId === performanceId);
}
export async function getSession(id: string) {
  return sessions.find((s) => s.id === id);
}
export async function getHall(id: string) {
  return halls.find((h) => h.id === id);
}
export async function getSeats(hallId: string): Promise<Seat[]> {
  const hall = await getHall(hallId);
  if (!hall) return [];
  const seats: Seat[] = [];
  for (let row = 1; row <= hall.rows; row++) {
    for (let number = 1; number <= hall.seatsPerRow; number++) {
      seats.push({ id: `${hallId}-r${row}-s${number}`, hallId, row, number });
    }
  }
  return seats;
}
export async function getTakenSeatIds(sessionId: string) {
  return loadBookings().filter((b) => b.sessionId === sessionId).map((b) => b.seatId);
}
export async function createBooking(data: NewBooking): Promise<Booking> {
  const all = loadBookings();
  if (all.some((b) => b.sessionId === data.sessionId && b.seatId === data.seatId)) {
    throw new Error("Это место уже занято");
  }
  let code = "";
  do { code = "TH-" + Math.random().toString(36).slice(2, 8).toUpperCase(); }
  while (all.some((b) => b.code === code));
  const booking: Booking = {
    ...data, id: code, code, status: "confirmed", createdAt: new Date().toISOString(),
  };
  const saved = all.filter((b) => !b.id.startsWith("seed-"));
  localStorage.setItem(KEY, JSON.stringify([...saved, booking]));
  return booking;
}
