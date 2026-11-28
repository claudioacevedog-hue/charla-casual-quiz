import { useEffect, useState } from "react";

const steps = [
  "Analizando tus respuestas",
  "Comparando con perfiles similares",
  "Armando tu plan personalizado",
];

interface LoadingProps {
  onDone: () => void;
}

export default function Loading({ onDone }: LoadingProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((s) => Math.min(s + 1, steps.length));
    }, 900);
    const timeout = setTimeout(onDone, steps.length * 900 + 600);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-[var(--color-primary)]/20 border-t-[var(--color-primary)]" />
      <h2 className="mt-8 text-2xl font-semibold text-[var(--color-primary)]">
        Armando tu plan...
      </h2>
      <div className="mt-6 flex flex-col gap-3 text-left">
        {steps.map((label, i) => (
          <div
            key={label}
            className={`flex items-center gap-3 transition-opacity ${
              i < activeStep ? "opacity-100" : "opacity-30"
            }`}
          >
            <span className="text-xl">{i < activeStep ? "✅" : "⏳"}</span>
            <span className="text-gray-600">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
