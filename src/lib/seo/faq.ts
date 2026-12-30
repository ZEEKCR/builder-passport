export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Preguntas frecuentes para la landing. Se muestran en pantalla y también
 * alimentan el JSON-LD de FAQPage (GEO).
 */
export function buildFaq(closeLabel: string | null): FaqItem[] {
  return [
    {
      question: "¿Qué es Builder Passport?",
      answer:
        "Builder Passport es la plataforma de ZEEK para el Builder Challenge IID 2026. Ahí cada participante crea su perfil, forma un equipo de 3 a 6 personas y entrega el proyecto del equipo.",
    },
    {
      question: "¿Quién organiza el Builder Challenge IID 2026?",
      answer:
        "Lo organiza ZEEK, una comunidad sin fines de lucro de Costa Rica que impulsa a builders con educación, comunidad y oportunidades. Su sitio oficial es https://www.zeek.es/.",
    },
    {
      question: "¿Cuándo cierra la entrega de proyectos?",
      answer: closeLabel
        ? `El cierre publicado es ${closeLabel}. Después de esa fecha no se puede crear, editar ni enviar un proyecto, ni entrar o salir de un equipo.`
        : "La fecha de cierre está por confirmar con ZEEK. Cuando se publique, después de esa fecha no se podrá crear, editar ni enviar un proyecto, ni entrar o salir de un equipo.",
    },
    {
      question: "¿Cómo participo en el Builder Challenge?",
      answer:
        "Creá tu cuenta en la página de registro, completá tu perfil y creá un equipo o unite con un código de invitación. Cuando el equipo tenga entre 3 y 6 personas, pueden enviar el proyecto.",
    },
    {
      question: "¿Cuántas personas puede tener un equipo?",
      answer:
        "Entre 3 y 6 para entregar. Un equipo de 1 o 2 puede existir mientras se arma, pero el máximo es 6. Cada persona puede estar en un solo equipo por evento.",
    },
    {
      question: "¿Qué necesita el proyecto para enviarse?",
      answer:
        "Nombre, problema, solución y una URL válida del repositorio. La demo, el video y las diapositivas son links opcionales. Cada equipo entrega un solo proyecto.",
    },
    {
      question: "¿Dónde es el evento?",
      answer:
        "El Builder Challenge se realiza en el marco del Innovation & Impact Day en Costa Rica. La plataforma es online y las fechas del Demo Day se publican en la página principal.",
    },
  ];
}
