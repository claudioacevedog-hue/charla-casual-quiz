import { useMemo, useState } from "react";
import InterstitialCard from "./components/InterstitialCard";
import Landing from "./components/Landing";
import Loading from "./components/Loading";
import ProgressBar from "./components/ProgressBar";
import QuestionCard from "./components/QuestionCard";
import Result from "./components/Result";
import { flow, totalQuestions } from "./data/questions";
import { buildResult } from "./lib/result";
import type { Answers } from "./types";

type Stage = "landing" | "quiz" | "loading" | "result";

export default function App() {
  const [stage, setStage] = useState<Stage>("landing");
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const currentStep = flow[stepIndex];
  const questionsSeen = useMemo(
    () => flow.slice(0, stepIndex + 1).filter((s) => !("kind" in s)).length,
    [stepIndex],
  );

  function goToStep(nextIndex: number) {
    if (nextIndex >= flow.length) {
      setStage("loading");
      return;
    }
    setStepIndex(nextIndex);
  }

  function handleSelect(questionId: string, value: string, multi: boolean) {
    setAnswers((prev) => {
      const current = prev[questionId] ?? [];
      if (multi) {
        const next = current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value];
        return { ...prev, [questionId]: next };
      }
      return { ...prev, [questionId]: [value] };
    });

    if (!multi) {
      // single-select auto-advances
      setTimeout(() => goToStep(stepIndex + 1), 250);
    }
  }

  const result = useMemo(() => buildResult(answers), [answers]);

  if (stage === "landing") {
    return <Landing onStart={() => setStage("quiz")} />;
  }

  if (stage === "loading") {
    return <Loading onDone={() => setStage("result")} />;
  }

  if (stage === "result") {
    return <Result result={result} />;
  }

  // stage === "quiz"
  return (
    <div className="mx-auto flex min-h-svh max-w-lg flex-col">
      <ProgressBar
        current={questionsSeen}
        total={totalQuestions}
        onBack={stepIndex > 0 ? () => setStepIndex((i) => i - 1) : undefined}
      />

      {"kind" in currentStep ? (
        <InterstitialCard
          step={currentStep}
          onContinue={() => goToStep(stepIndex + 1)}
        />
      ) : (
        <QuestionCard
          question={currentStep}
          selected={answers[currentStep.id] ?? []}
          onSelect={(value) =>
            handleSelect(currentStep.id, value, currentStep.type === "multi")
          }
          onContinue={() => goToStep(stepIndex + 1)}
        />
      )}
    </div>
  );
}
