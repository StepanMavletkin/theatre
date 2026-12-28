import { screens } from "@/lib/theme";

export default function Steps({ step }: { step: number }) {
  return (
    <div className="mb-3">
      <p className="text-sm text-muted">Шаг {step} из 4</p>
      <h1 className="text-2xl font-bold text-wine">{screens[step - 1]}</h1>
    </div>
  );
}
