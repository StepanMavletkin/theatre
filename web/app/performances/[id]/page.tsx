import Link from "next/link";
import { notFound } from "next/navigation";
import Steps from "@/components/Steps";
import { formatDate } from "@/lib/format";
import { getPerformance, getSessions } from "@/lib/repository";

export default async function PerformancePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const show = await getPerformance(id);
  if (!show) notFound();
  const sessions = await getSessions(id);
  return (
    <div className="space-y-4">
      <Steps step={2} />
      <div className="flex h-40 items-center justify-center rounded-xl bg-gold font-serif text-2xl">Театр</div>
      <h2 className="text-2xl font-bold text-wine">{show.title}</h2>
      <p className="text-muted">{show.duration} мин · {show.ageLimit}+</p>
      <p>{show.description}</p>
      <h2 className="text-xl font-bold">Сеансы</h2>
      <div className="flex flex-wrap gap-2">
        {sessions.map((s) => (
          <Link key={s.id} href={`/sessions/${s.id}`} className="rounded-lg bg-wine px-4 py-3 font-bold text-cream">
            {formatDate(s.date)}, {s.time}
          </Link>
        ))}
      </div>
    </div>
  );
}
