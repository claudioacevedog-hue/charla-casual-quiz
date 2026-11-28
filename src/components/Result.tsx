import { WHATSAPP_NUMBER } from "../config";
import { buildWhatsAppMessage, type PlanResult } from "../lib/result";

interface ResultProps {
  result: PlanResult;
}

export default function Result({ result }: ResultProps) {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildWhatsAppMessage(result),
  )}`;

  return (
    <div className="mx-auto flex min-h-svh max-w-lg flex-col items-center px-6 py-12 text-center">
      <span className="rounded-full bg-[var(--color-accent)]/15 px-4 py-1 text-sm font-medium text-[#8a5a10]">
        Tu resultado está listo
      </span>

      <h1 className="mt-4 text-3xl font-semibold text-[var(--color-primary)]">
        {result.archetype}
      </h1>
      <p className="mt-3 text-gray-600">{result.description}</p>

      {result.mainBlocker && (
        <p className="mt-4 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-500">
          Lo que más parece frenarte hoy es{" "}
          <span className="font-medium text-gray-700">{result.mainBlocker}</span>.
          Tu plan empieza justo por ahí.
        </p>
      )}

      <div className="mt-8 w-full rounded-2xl border border-gray-200 p-6 text-left">
        <h2 className="text-lg font-semibold text-[var(--color-primary)]">
          Tu plan sugerido
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {result.focusAreas.map((area) => (
            <li key={area} className="flex items-start gap-3 text-gray-700">
              <span className="mt-0.5 text-[var(--color-primary)]">✓</span>
              <span>{area}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="mt-10 w-full rounded-full bg-[#25D366] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-[#25D366]/20 transition hover:scale-[1.02] active:scale-95"
      >
        Quiero mi plan completo →
      </a>
      <p className="mt-3 text-sm text-gray-400">
        Te contactamos por WhatsApp para armar tu plan a tu medida
      </p>
    </div>
  );
}
