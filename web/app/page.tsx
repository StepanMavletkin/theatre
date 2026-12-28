import Link from "next/link";
import Steps from "@/components/Steps";
import { formatDate } from "@/lib/format";
import { getPerformances, getSessions } from "@/lib/repository";

export default async function HomePage() {
  const list = await getPerformances();
  const items = await Promise.all(
    list.map(async (p) => ({ ...p, next: (await getSessions(p.id))[0] }))
  );
  return (
    <>
      <Steps step={1} />
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((p) => (
          <Link key={p.id} href={`/performances/${p.id}`} className="rounded-xl bg-white p-4">
            <h2 className="text-xl font-bold text-wine">{p.title}</h2>
            <p className="text-sm text-muted">{formatDate(p.next.date)}, {p.next.time}</p>
            <p>{p.shortDescription}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
