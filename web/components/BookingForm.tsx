"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createBooking } from "@/lib/repository";
import type { Seat } from "@/lib/types";

export default function BookingForm({ sessionId, seat }: { sessionId: string; seat: Seat }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [sending, setSending] = useState(false);
  const place = `Ряд ${seat.row}, место ${seat.number}`;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const value = contact.trim();
    const isEmail = /^\S+@\S+\.\S+$/.test(value);
    const isPhone = /^\+?[\d\s()-]+$/.test(value) && value.replace(/\D/g, "").length >= 10;
    if (!name.trim()) return setError("Введите имя");
    if (!isEmail && !isPhone) return setError("Введите телефон или email");
    setError(""); setSending(true);
    try {
      const booking = await createBooking({
        sessionId, seatId: seat.id, customerName: name.trim(), contact: value,
      });
      setCode(booking.code);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось забронировать");
    } finally { setSending(false); }
  }

  if (code) {
    return (
      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-wine">Бронь подтверждена</h2>
        <p>{place}</p>
        <p className="text-xl font-bold">Код: {code}</p>
        <Link href="/" className="underline">На афишу</Link>
      </div>
    );
  }

  const input = "w-full rounded-lg border border-muted bg-white p-3";
  return (
    <form onSubmit={submit} className="space-y-3">
      <h2 className="text-2xl font-bold text-wine">{place}</h2>
      <input className={input} placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} />
      <input className={input} placeholder="Телефон или email" value={contact} onChange={(e) => setContact(e.target.value)} />
      {error && <p className="text-error">{error}</p>}
      <button disabled={sending} className="w-full rounded-lg bg-wine p-3 text-cream disabled:opacity-40">
        {sending ? "Отправка…" : "Забронировать"}
      </button>
    </form>
  );
}
