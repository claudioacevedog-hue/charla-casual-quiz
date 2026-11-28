interface LandingProps {
  onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-6 flex flex-wrap items-center justify-center gap-3 text-sm text-[var(--color-primary)]">
        <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 font-medium">
          +1.000 personas ya respondieron
        </span>
        <span className="rounded-full bg-[var(--color-accent)]/15 px-3 py-1 font-medium text-[#8a5a10]">
          ⭐ 4.7 de satisfacción
        </span>
      </div>

      <h1 className="max-w-xl text-4xl font-semibold leading-tight text-[var(--color-primary)] sm:text-5xl">
        Descubre tu estilo para iniciar conversaciones
      </h1>
      <p className="mt-4 max-w-md text-balance text-lg text-gray-600">
        Responde un cuestionario de 2 minutos y recibe un plan simple y
        personalizado para sentirte más cómodo hablando con quien sea.
      </p>

      <button
        onClick={onStart}
        className="mt-10 rounded-full bg-[var(--color-primary)] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-[var(--color-primary)]/20 transition hover:scale-[1.02] hover:bg-[#4b2a78] active:scale-95"
      >
        Comenzar cuestionario →
      </button>

      <p className="mt-4 text-sm text-gray-400">
        Gratis · Sin crear cuenta · Toma 2 minutos
      </p>
    </div>
  );
}
