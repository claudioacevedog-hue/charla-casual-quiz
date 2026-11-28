import type { Interstitial } from "../types";

interface InterstitialCardProps {
  step: Interstitial;
  onContinue: () => void;
}

export default function InterstitialCard({ step, onContinue }: InterstitialCardProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
      <span className="text-4xl">💬</span>
      <p className="mt-6 max-w-sm text-xl font-medium text-gray-700">
        “{step.quote}”
      </p>
      <p className="mt-3 text-sm text-gray-400">— {step.author}</p>

      <button
        onClick={onContinue}
        className="mt-10 rounded-full bg-[var(--color-primary)] px-8 py-4 text-lg font-semibold text-white"
      >
        Continuar
      </button>
    </div>
  );
}
