export const STACK_GROUPS = [
  {
    name: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
      "Tailwind",
      "Vue",
      "Flutter",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Python",
      "Go",
      "Rust",
      "Java",
      "PostgreSQL",
      "MongoDB",
      "APIs",
      "Supabase",
      "Firebase",
    ],
  },
  {
    name: "IA y datos",
    skills: [
      "LLMs",
      "Agentes",
      "Prompting",
      "RAG",
      "PyTorch",
      "TensorFlow",
      "Data Science",
    ],
  },
  {
    name: "Producto y diseño",
    skills: ["Figma", "UX/UI", "Producto", "Diseño gráfico", "Investigación"],
  },
  {
    name: "Blockchain",
    skills: ["Solidity", "Ethereum", "Stellar", "Soroban", "Web3"],
  },
  {
    name: "Herramientas",
    skills: ["Git/GitHub", "Docker", "AWS", "Vercel", "Testing", "DevOps"],
  },
] as const;

export const MAX_STACK = 15;

export const ALL_STACK_SKILLS = STACK_GROUPS.flatMap((group) => group.skills);
