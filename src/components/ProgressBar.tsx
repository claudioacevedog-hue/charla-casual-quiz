interface ProgressBarProps {
  current: number;
  total: number;
  onBack?: () => void;
}

export default function ProgressBar({ current, total, onBack }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="flex items-center gap-3 px-6 pt-6">
      {onBack ? (
        <button
          onClick={onBack}
          aria-label="Volver"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          ←
        </button>
      ) : (
        <span className="w-8 shrink-0" />
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-10 shrink-0 text-right text-xs font-medium text-gray-400">
        {current}/{total}
      </span>
    </div>
  );
}
