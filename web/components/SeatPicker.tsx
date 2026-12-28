"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getTakenSeatIds } from "@/lib/repository";
import type { Seat } from "@/lib/types";

export default function SeatPicker({ sessionId, seats }: { sessionId: string; seats: Seat[] }) {
  const router = useRouter();
  const [taken, setTaken] = useState<string[]>([]);
  const [selected, setSelected] = useState<Seat>();
  useEffect(() => { getTakenSeatIds(sessionId).then(setTaken); }, [sessionId]);
  const rows = [...new Set(seats.map((s) => s.row))];
  return (
    <div className="space-y-2">
      <p className="border-b-4 border-gold text-center text-muted">СЦЕНА</p>
      {rows.map((row) => (
        <div key={row} className="flex items-center justify-center gap-1">
          <span className="w-5 text-muted">{row}</span>
          {seats.filter((s) => s.row === row).map((seat) => {
            const busy = taken.includes(seat.id);
            const active = selected?.id === seat.id;
            return (
              <button key={seat.id} disabled={busy} onClick={() => setSelected(seat)}
                aria-label={`Ряд ${seat.row}, место ${seat.number}`}
                className={`aspect-square max-w-10 flex-1 rounded border border-wine text-xs ${
                  busy ? "bg-muted text-white" : active ? "bg-wine text-white" : "bg-white"
                }`}>{seat.number}</button>
            );
          })}
        </div>
      ))}
      <p className="text-sm text-muted">Белые свободны, серые заняты, бордовое выбрано.</p>
      <button disabled={!selected}
        onClick={() => selected && router.push(`/booking?sessionId=${sessionId}&seatId=${selected.id}`)}
        className="w-full rounded-lg bg-wine p-3 text-cream disabled:opacity-40">
        {selected ? `Ряд ${selected.row}, место ${selected.number}: далее` : "Выберите место"}
      </button>
    </div>
  );
}
