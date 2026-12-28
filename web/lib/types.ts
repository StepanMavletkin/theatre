export interface Performance {
  id: string; title: string; shortDescription: string; description: string;
  duration: number; ageLimit: number; imageUrl: string;
}
export interface Session {
  id: string; performanceId: string; date: string; time: string; hallId: string;
}
export interface Hall { id: string; name: string; rows: number; seatsPerRow: number; }
export interface Seat { id: string; hallId: string; row: number; number: number; }
export interface Booking {
  id: string; sessionId: string; seatId: string;
  customerName: string; contact: string; code: string;
  status: "confirmed"; createdAt: string;
}
export type NewBooking = Pick<Booking, "sessionId" | "seatId" | "customerName" | "contact">;
