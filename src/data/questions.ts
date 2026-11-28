import type { FlowStep } from "../types";

export const flow: FlowStep[] = [
  {
    id: "genero",
    type: "single",
    section: "Perfil",
    title: "¿Con qué género te identificas?",
    options: [
      { value: "hombre", label: "Hombre", icon: "🙋‍♂️" },
      { value: "mujer", label: "Mujer", icon: "🙋‍♀️" },
      { value: "prefiero_no_decir", label: "Prefiero no decirlo", icon: "🤐" },
    ],
  },
  {
    id: "edad",
    type: "single",
    section: "Perfil",
    title: "¿Cuál es tu edad?",
    subtitle: "Nos ayuda a ajustar los ejemplos a tu etapa de vida",
    options: [
      { value: "18-24", label: "18 a 24", icon: "🎓" },
      { value: "25-34", label: "25 a 34", icon: "💼" },
      { value: "35-44", label: "35 a 44", icon: "🧑‍🍳" },
      { value: "45+", label: "45 o más", icon: "🌟" },
    ],
  },
  {
    id: "objetivo",
    type: "multi",
    section: "Objetivo",
    title: "¿Qué te gustaría lograr?",
    subtitle: "Elige todas las que apliquen",
    options: [
      { value: "soltura", label: "Hablar con más soltura", icon: "😄" },
      { value: "conocer_gente", label: "Conocer gente nueva", icon: "👥" },
      { value: "seguridad", label: "Sentirme más seguro/a", icon: "💪" },
      { value: "trabajo", label: "Mejorar en el trabajo", icon: "📈" },
      { value: "timidez", label: "Superar la timidez", icon: "🫣" },
    ],
  },
  {
    id: "testimonio-1",
    kind: "interstitial",
    section: "Objetivo",
    quote:
      "Antes me quedaba en blanco apenas tenía que hablar con alguien nuevo. Practicar con un plan simple me cambió la forma de acercarme a la gente.",
    author: "Usuario del cuestionario",
  },
  {
    id: "comodidad",
    type: "single",
    section: "Autoevaluación",
    title: "¿Qué tan cómodo te sientes iniciando una charla con un desconocido?",
    options: [
      { value: "muy_incomodo", label: "Muy incómodo/a", icon: "😬" },
      { value: "algo_incomodo", label: "Algo incómodo/a", icon: "😕" },
      { value: "neutral", label: "Ni cómodo ni incómodo", icon: "😐" },
      { value: "comodo", label: "Cómodo/a", icon: "🙂" },
      { value: "muy_comodo", label: "Muy cómodo/a", icon: "😎" },
    ],
  },
  {
    id: "contexto",
    type: "single",
    section: "Autoevaluación",
    title: "¿Dónde sueles sentir esto con más fuerza?",
    options: [
      { value: "trabajo_estudio", label: "Trabajo o estudio", icon: "🏢" },
      { value: "fiestas", label: "Fiestas o eventos", icon: "🎉" },
      { value: "citas", label: "Citas", icon: "❤️" },
      { value: "redes", label: "Redes sociales", icon: "📱" },
      { value: "todas", label: "En todas partes", icon: "🌍" },
    ],
  },
  {
    id: "bloqueos",
    type: "multi",
    section: "Autoevaluación",
    title: "¿Qué es lo que más te detiene?",
    subtitle: "Elige todas las que apliquen",
    options: [
      { value: "rechazo", label: "Miedo al rechazo", icon: "😟" },
      { value: "no_saber_que_decir", label: "No saber qué decir", icon: "🤷" },
      { value: "en_blanco", label: "Quedarme en blanco", icon: "💭" },
      { value: "pensar_de_mas", label: "Pensar demasiado antes de hablar", icon: "🧠" },
      { value: "comparacion", label: "Compararme con otros", icon: "📊" },
    ],
  },
  {
    id: "testimonio-2",
    kind: "interstitial",
    section: "Autoevaluación",
    quote:
      "Lo que más me sirvió fue tener pasos concretos en vez de solo 'sé más seguro'. Se siente más como un entrenamiento que como un consejo genérico.",
    author: "Usuario del cuestionario",
  },
  {
    id: "tiempo",
    type: "single",
    section: "Plan",
    title: "¿Cuánto tiempo puedes dedicar a esto por semana?",
    options: [
      { value: "15min", label: "15 minutos", icon: "⏱️" },
      { value: "30min", label: "30 minutos", icon: "⏳" },
      { value: "1h", label: "1 hora", icon: "🕐" },
      { value: "mas_1h", label: "Más de 1 hora", icon: "🚀" },
    ],
  },
];

export const totalQuestions = flow.filter((s) => !("kind" in s)).length;
