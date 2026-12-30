export const EXPERIENCE_LEVELS = [
  {
    value: "first_hack",
    label: "Es mi primera hack",
    description: "Estoy empezando y quiero aprender haciendo.",
  },
  {
    value: "some_hackathon",
    label: "Ya tengo experiencia en hacks",
    description: "He participado, aunque todavía no domino todo.",
  },
  {
    value: "agentic_builder",
    label: "Programación agéntica y hackatones",
    description: "Construyo con IA, agentes y ya pasé por varias hacks.",
  },
  {
    value: "expert",
    label: "Soy un desarrollador experto",
    description: "Tengo experiencia sólida construyendo productos.",
  },
] as const;

export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number]["value"];

export function experienceLevelLabel(value: string | null | undefined): string {
  switch (value) {
    case "first_hack":
      return "New Dev";
    case "some_hackathon":
      return "Developer";
    case "agentic_builder":
      return "Experienced Dev";
    case "expert":
      return "Expert Dev";
    default:
      return "Sin nivel definido";
  }
}

export type DevQuestionId = "boolean" | "loop" | "hello";

export type DevQuestion = {
  id: DevQuestionId;
  question: string;
  placeholder: string;
  keywords: string[];
};

export const DEV_QUESTIONS: DevQuestion[] = [
  {
    id: "boolean",
    question: "¿Qué es TRUE/FALSE?",
    placeholder: "Respuesta corta",
    keywords: [
      "booleano",
      "boolean",
      "verdadero o falso",
      "verdadero y falso",
      "valor logico",
      "true o false",
    ],
  },
  {
    id: "loop",
    question: "¿Qué es for i in range(n)?",
    placeholder: "Respuesta corta",
    keywords: ["loop", "bucle"],
  },
  {
    id: "hello",
    question: "¿Qué es “Hello World”?",
    placeholder: "Respuesta corta",
    keywords: ["string", "cadena"],
  },
];

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isDevAnswerCorrect(id: DevQuestionId, answer: string): boolean {
  const value = normalize(answer);
  if (value.length < 2) return false;

  const question = DEV_QUESTIONS.find((item) => item.id === id);
  if (!question) return false;

  return question.keywords.some((keyword) =>
    value.includes(normalize(keyword)),
  );
}

export function isDevQuizCorrect(
  answers: Partial<Record<DevQuestionId, string>>,
): boolean {
  return DEV_QUESTIONS.every((question) =>
    isDevAnswerCorrect(question.id, answers[question.id] ?? ""),
  );
}
