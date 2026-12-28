import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import Steps from "@/components/Steps";
import { getSeats, getSession } from "@/lib/repository";

export default async function BookingPage(
  { searchParams }: { searchParams: Promise<{ sessionId?: string; seatId?: string }> }
) {
  const { sessionId = "", seatId } = await searchParams;
  const session = await getSession(sessionId);
  if (!session) notFound();
  const seat = (await getSeats(session.hallId)).find((s) => s.id === seatId);
  if (!seat) notFound();
  return (
    <>
      <Steps step={4} />
      <BookingForm sessionId={sessionId} seat={seat} />
    </>
  );
}
