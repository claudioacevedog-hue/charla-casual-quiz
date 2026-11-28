import type { Question } from "../types";

interface QuestionCardProps {
  question: Question;
  selected: string[];
  onSelect: (value: string) => void;
  onContinue: () => void;
}

export default function QuestionCard({
  question,
  selected,
  onSelect,
  onContinue,
}: QuestionCardProps) {
  return (
    <div className="flex flex-1 flex-col px-6 py-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        {question.section}
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-[var(--color-primary)] sm:text-3xl">
        {question.title}
      </h2>
      {question.subtitle && (
        <p className="mt-2 text-gray-500">{question.subtitle}</p>
      )}

      <div className="mt-8 flex flex-col gap-3">
        {question.options.map((opt) => {
          const isSelected = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              onClick={() => onSelect(opt.value)}
              className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left text-lg transition ${
                isSelected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <span className="text-2xl">{opt.icon}</span>
              <span className="font-medium text-gray-800">{opt.label}</span>
              {isSelected && (
                <span className="ml-auto text-xl text-[var(--color-primary)]">✓</span>
              )}
            </button>
          );
        })}
      </div>

      {question.type === "multi" && (
        <button
          onClick={onContinue}
          disabled={selected.length === 0}
          className="mt-8 rounded-full bg-[var(--color-primary)] px-6 py-4 text-lg font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-30"
        >
          Continuar
        </button>
      )}
    </div>
  );
}
