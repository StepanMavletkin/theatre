import { notFound } from "next/navigation";
import SeatPicker from "@/components/SeatPicker";
import Steps from "@/components/Steps";
import { getSeats, getSession } from "@/lib/repository";

export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession(id);
  if (!session) notFound();
  return (
    <>
      <Steps step={3} />
      <SeatPicker sessionId={id} seats={await getSeats(session.hallId)} />
    </>
  );
}
