import type { Answers } from "../types";

const COMFORT_LABEL: Record<string, string> = {
  muy_incomodo: "Iniciador en pausa",
  algo_incomodo: "Conversador cauteloso",
  neutral: "Conversador equilibrado",
  comodo: "Conversador fluido",
  muy_comodo: "Conversador natural",
};

const COMFORT_DESC: Record<string, string> = {
  muy_incomodo:
    "Hoy evitas iniciar conversaciones casi siempre. Tu plan se enfoca en dar el primer paso sin presión.",
  algo_incomodo:
    "Puedes iniciar una charla, pero te cuesta sostenerla o te genera ansiedad. Tu plan trabaja la soltura.",
  neutral:
    "No te paraliza, pero tampoco te sale natural. Tu plan busca que dejes de pensarlo tanto.",
  comodo:
    "Ya tienes una base sólida. Tu plan se enfoca en pulir detalles y ganar más profundidad en tus charlas.",
  muy_comodo:
    "Partes con mucha confianza. Tu plan se enfoca en llevar tus conversaciones a un nivel más memorable.",
};

const BLOCKER_LABEL: Record<string, string> = {
  rechazo: "el miedo al rechazo",
  no_saber_que_decir: "no saber qué decir",
  en_blanco: "quedarte en blanco",
  pensar_de_mas: "pensar demasiado antes de hablar",
  comparacion: "compararte con otros",
};

const GOAL_FOCUS: Record<string, string> = {
  soltura: "Frases de apertura simples para distintos contextos",
  conocer_gente: "Ejercicios para abrir conversación con desconocidos",
  seguridad: "Rutinas cortas para bajar la ansiedad social",
  trabajo: "Guiones para presentarte y hacer networking",
  timidez: "Pasos pequeños y progresivos para perder el miedo escénico",
};

export interface PlanResult {
  archetype: string;
  description: string;
  mainBlocker: string | null;
  focusAreas: string[];
}

export function buildWhatsAppMessage(result: PlanResult): string {
  let msg = `Hola, hice el cuestionario de Charla Casual y mi resultado fue "${result.archetype}"`;
  if (result.mainBlocker) {
    msg += `. Lo que más me frena es ${result.mainBlocker}`;
  }
  if (result.focusAreas[0]) {
    msg += `. Me gustaría trabajar en: ${result.focusAreas[0].toLowerCase()}`;
  }
  msg += ". Quiero mi plan completo.";
  return msg;
}

export function buildResult(answers: Answers): PlanResult {
  const comfort = answers.comodidad?.[0] ?? "neutral";
  const blockers = answers.bloqueos ?? [];
  const goals = answers.objetivo ?? [];

  const focusAreas = goals
    .map((g) => GOAL_FOCUS[g])
    .filter(Boolean)
    .slice(0, 3);

  if (focusAreas.length === 0) {
    focusAreas.push(
      "Frases de apertura simples para distintos contextos",
      "Ejercicios para abrir conversación con desconocidos",
    );
  }

  return {
    archetype: COMFORT_LABEL[comfort] ?? "Conversador en desarrollo",
    description: COMFORT_DESC[comfort] ?? COMFORT_DESC.neutral,
    mainBlocker: blockers[0] ? BLOCKER_LABEL[blockers[0]] : null,
    focusAreas,
  };
}
